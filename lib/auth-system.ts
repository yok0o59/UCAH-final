import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { query } from '@/lib/postgresql'

const JWT_SECRET = process.env.JWT_SECRET || 'hzb-commerce-secret-key-2024'
const JWT_EXPIRES_IN = '7d'

export interface User {
  id: string
  email: string
  full_name: string
  role: string
  is_active: boolean
  created_at: string
  updated_at: string
  last_login?: string
}

export interface AuthResponse {
  success: boolean
  user?: User
  token?: string
  error?: string
}

export async function authenticateUser(email: string, password: string): Promise<AuthResponse> {
  try {
    console.log('🔐 Tentative de connexion pour:', email)

    // Récupérer l'utilisateur
    const result = await query(
      'SELECT * FROM users WHERE email = $1 AND is_active = true',
      [email]
    )

    if (result.rows.length === 0) {
      return { success: false, error: 'Utilisateur non trouvé ou inactif' }
    }

    const user = result.rows[0]

    // Vérifier le mot de passe
    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return { success: false, error: 'Mot de passe incorrect' }
    }

    // Mettre à jour la dernière connexion
    await query(
      'UPDATE users SET last_login = NOW() WHERE id = $1',
      [user.id]
    )

    // Générer le token JWT
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email, 
        role: user.role 
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    )

    // Retourner les données utilisateur (sans le mot de passe)
    const { password: _, ...userWithoutPassword } = user

    console.log('✅ Connexion réussie pour:', email)

    return {
      success: true,
      user: userWithoutPassword,
      token
    }
  } catch (error) {
    console.error('❌ Erreur lors de l\'authentification:', error)
    return { success: false, error: 'Erreur interne du serveur' }
  }
}

export async function verifyToken(token: string): Promise<User | null> {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any
    
    // Récupérer l'utilisateur actuel
    const result = await query(
      'SELECT id, email, full_name, role, is_active, created_at, updated_at, last_login FROM users WHERE id = $1 AND is_active = true',
      [decoded.userId]
    )

    if (result.rows.length === 0) {
      return null
    }

    return result.rows[0]
  } catch (error) {
    console.error('❌ Token invalide:', error)
    return null
  }
}

export async function createUser(userData: {
  email: string
  password: string
  full_name: string
  role?: string
  is_active?: boolean
}): Promise<AuthResponse> {
  try {
    const { email, password, full_name, role = 'admin', is_active = true } = userData

    // Vérifier si l'email existe déjà
    const existingUser = await query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    )

    if (existingUser.rows.length > 0) {
      return { success: false, error: 'Un utilisateur avec cette adresse email existe déjà' }
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10)

    // Créer l'utilisateur
    const result = await query(
      `INSERT INTO users (email, password, full_name, role, is_active, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
       RETURNING id, email, full_name, role, is_active, created_at, updated_at`,
      [email, hashedPassword, full_name, role, is_active]
    )

    console.log('✅ Utilisateur créé:', email)

    return {
      success: true,
      user: result.rows[0]
    }
  } catch (error) {
    console.error('❌ Erreur lors de la création de l\'utilisateur:', error)
    return { success: false, error: 'Erreur lors de la création de l\'utilisateur' }
  }
}

export async function updateUser(userId: string, updates: {
  email?: string
  password?: string
  full_name?: string
  role?: string
  is_active?: boolean
}): Promise<AuthResponse> {
  try {
    const updateFields: string[] = []
    const values: any[] = []
    let paramCount = 0

    if (updates.email) {
      updateFields.push(`email = $${++paramCount}`)
      values.push(updates.email)
    }
    if (updates.full_name) {
      updateFields.push(`full_name = $${++paramCount}`)
      values.push(updates.full_name)
    }
    if (updates.role) {
      updateFields.push(`role = $${++paramCount}`)
      values.push(updates.role)
    }
    if (typeof updates.is_active === 'boolean') {
      updateFields.push(`is_active = $${++paramCount}`)
      values.push(updates.is_active)
    }
    if (updates.password) {
      const hashedPassword = await bcrypt.hash(updates.password, 10)
      updateFields.push(`password = $${++paramCount}`)
      values.push(hashedPassword)
    }

    updateFields.push(`updated_at = NOW()`)
    values.push(userId)

    const result = await query(
      `UPDATE users SET ${updateFields.join(', ')} 
       WHERE id = $${++paramCount}
       RETURNING id, email, full_name, role, is_active, created_at, updated_at`,
      values
    )

    if (result.rows.length === 0) {
      return { success: false, error: 'Utilisateur non trouvé' }
    }

    console.log('✅ Utilisateur mis à jour:', userId)

    return {
      success: true,
      user: result.rows[0]
    }
  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour de l\'utilisateur:', error)
    return { success: false, error: 'Erreur lors de la mise à jour' }
  }
}

export async function deleteUser(userId: string): Promise<{ success: boolean, error?: string }> {
  try {
    // Vérifier qu'il ne s'agit pas du dernier admin actif
    const adminCount = await query(
      "SELECT COUNT(*) as count FROM users WHERE role = 'admin' AND is_active = true AND id != $1",
      [userId]
    )

    if (parseInt(adminCount.rows[0].count) === 0) {
      return { success: false, error: 'Impossible de supprimer le dernier administrateur actif' }
    }

    const result = await query(
      'DELETE FROM users WHERE id = $1 RETURNING email',
      [userId]
    )

    if (result.rows.length === 0) {
      return { success: false, error: 'Utilisateur non trouvé' }
    }

    console.log('✅ Utilisateur supprimé:', result.rows[0].email)

    return { success: true }
  } catch (error) {
    console.error('❌ Erreur lors de la suppression de l\'utilisateur:', error)
    return { success: false, error: 'Erreur lors de la suppression' }
  }
}
