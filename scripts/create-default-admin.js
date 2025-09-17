const { Pool } = require('pg')
const bcrypt = require('bcryptjs')

const pool = new Pool({
  connectionString: 'postgresql://postgres:postgres@localhost:5432/hzb_commerce'
})

async function createDefaultAdmin() {
  try {
    console.log('👤 Création de l\'administrateur par défaut...')
    
    // Vérifier si un admin existe déjà
    const existingAdmin = await pool.query(
      "SELECT id FROM users WHERE email = 'admin@hazebrouck.com'"
    )
    
    if (existingAdmin.rows.length > 0) {
      console.log('ℹ️ L\'administrateur par défaut existe déjà - mise à jour du mot de passe')
      
      // Mettre à jour le mot de passe
      const hashedPassword = await bcrypt.hash('admin123', 10)
      await pool.query(
        'UPDATE users SET password = $1, updated_at = NOW() WHERE email = $2',
        [hashedPassword, 'admin@hazebrouck.com']
      )
      
      console.log('✅ Mot de passe mis à jour')
      return
    }
    
    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash('admin123', 10)
    
    // Créer l'utilisateur admin
    await pool.query(
      `INSERT INTO users (email, password, full_name, role, is_active, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, NOW(), NOW())`,
      ['admin@hazebrouck.com', hashedPassword, 'Admin HC', 'admin', true]
    )
    
    console.log('✅ Administrateur par défaut créé:')
    console.log('   Email: admin@hazebrouck.com')
    console.log('   Mot de passe: admin123')
    
  } catch (error) {
    console.error('❌ Erreur:', error.message)
  } finally {
    await pool.end()
  }
}

createDefaultAdmin()
