import { Pool, PoolClient } from 'pg'

// Configuration PostgreSQL
const pool = new Pool({
  user: process.env.POSTGRES_USER || 'postgres',
  host: process.env.POSTGRES_HOST || 'localhost',
  database: process.env.POSTGRES_DATABASE || 'hzb_commerce',
  password: process.env.POSTGRES_PASSWORD || 'postgres',
  port: parseInt(process.env.POSTGRES_PORT || '5432'),
  ssl: false, // Local PostgreSQL
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
})

// Interface pour les résultats de requête
export interface QueryResult<T = any> {
  rows: T[]
  rowCount: number
}

// Fonction de requête principale
export async function query<T = any>(
  text: string,
  params?: any[]
): Promise<QueryResult<T>> {
  const start = Date.now()
  let client: PoolClient | undefined

  try {
    client = await pool.connect()
    const result = await client.query(text, params)
    const duration = Date.now() - start
    
    console.log('🔍 PostgreSQL Query:', { text, duration, rows: result.rowCount })
    
    return {
      rows: result.rows,
      rowCount: result.rowCount || 0
    }
  } catch (error) {
    const duration = Date.now() - start
    console.error('❌ PostgreSQL Error:', { text, duration, error })
    throw error
  } finally {
    if (client) {
      client.release()
    }
  }
}

// Fonction pour tester la connexion
export async function testConnection(): Promise<boolean> {
  try {
    const result = await query('SELECT NOW() as current_time')
    console.log('✅ PostgreSQL connected:', result.rows[0]?.current_time)
    return true
  } catch (error) {
    console.error('❌ PostgreSQL connection failed:', error)
    return false
  }
}

// Fonctions utilitaires pour les commerçants
export const commercantsQueries = {
  async getAll() {
    return query(`
      SELECT * FROM commercants 
      WHERE statut = 'active' 
      ORDER BY nom ASC
    `)
  },

  async getById(id: string) {
    return query('SELECT * FROM commercants WHERE id = $1', [id])
  },

  async getByEmail(email: string) {
    return query('SELECT * FROM commercants WHERE email = $1', [email])
  },

  async create(commercant: any) {
    return query(`
      INSERT INTO commercants (
        nom, description, adresse, telephone, email, site_web,
        facebook, instagram, horaires, categories, image_url,
        is_featured, is_published
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
      RETURNING *
    `, [
      commercant.nom,
      commercant.description,
      commercant.adresse,
      commercant.telephone,
      commercant.email,
      commercant.site_web,
      commercant.facebook,
      commercant.instagram,
      JSON.stringify(commercant.horaires),
      JSON.stringify(commercant.categories),
      commercant.image_url,
      commercant.is_featured || false,
      commercant.is_published !== false
    ])
  },

  async insert(commercant: any) {
    return query(`
      INSERT INTO commercants (
        id, nom, description, adresse, telephone, email, site_web,
        image_url, categorie, horaires, statut, created_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
      RETURNING *
    `, [
      commercant.id,
      commercant.nom,
      commercant.description,
      commercant.adresse,
      commercant.telephone,
      commercant.email,
      commercant.site_web,
      commercant.image_url || commercant.logo_url, // Utiliser logo_url comme fallback
      commercant.categories && commercant.categories.length > 0 ? commercant.categories[0] : null, // Prendre la première catégorie
      JSON.stringify(commercant.horaires),
      'active', // Statut par défaut
      commercant.created_at,
      commercant.updated_at
    ])
  },

  async update(id: string, commercant: any) {
    return query(`
      UPDATE commercants SET
        nom = $2, description = $3, adresse = $4, telephone = $5,
        email = $6, site_web = $7, image_url = $8, categorie = $9,
        horaires = $10, statut = $11, updated_at = NOW()
      WHERE id = $1
      RETURNING *
    `, [
      id,
      commercant.nom,
      commercant.description,
      commercant.adresse,
      commercant.telephone,
      commercant.email,
      commercant.site_web,
      commercant.image_url,
      commercant.categorie,
      JSON.stringify(commercant.horaires),
      commercant.statut || 'active'
    ])
  },

  async delete(id: string) {
    return query('DELETE FROM commercants WHERE id = $1', [id])
  }
}

// Fonctions utilitaires pour les pages
export const pagesQueries = {
  async getAll() {
    return query('SELECT * FROM pages ORDER BY created_at DESC')
  },

  async getBySlug(slug: string) {
    return query('SELECT * FROM pages WHERE slug = $1 AND is_published = true', [slug])
  },

  async getById(id: string) {
    return query('SELECT * FROM pages WHERE id = $1', [id])
  },

  async create(page: any) {
    return query(`
      INSERT INTO pages (title, slug, content, description, is_published, image_url, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
      RETURNING *
    `, [
      page.title,
      page.slug,
      page.content || '',
      page.description || '',
      page.is_published !== false,
      page.image_url || null
    ])
  },

  async update(id: string, page: any) {
    return query(`
      UPDATE pages SET
        title = $2, 
        slug = $3, 
        content = $4, 
        description = $5,
        is_published = $6, 
        image_url = $7,
        updated_at = NOW()
      WHERE id = $1
      RETURNING *
    `, [
      id,
      page.title,
      page.slug,
      page.content || '',
      page.description || '',
      page.is_published !== false,
      page.image_url || null
    ])
  },

  async delete(id: string) {
    return query('DELETE FROM pages WHERE id = $1', [id])
  }
}

// Fonctions utilitaires pour les utilisateurs
export const usersQueries = {
  async getAll() {
    return query('SELECT id, email, role, created_at, updated_at FROM users ORDER BY created_at DESC')
  },

  async getByEmail(email: string) {
    return query('SELECT * FROM users WHERE email = $1', [email])
  },

  async getById(id: string) {
    return query('SELECT id, email, role, created_at, updated_at FROM users WHERE id = $1', [id])
  },

  async create(user: any) {
    return query(`
      INSERT INTO users (email, encrypted_password, role)
      VALUES ($1, $2, $3)
      RETURNING id, email, role, created_at, updated_at
    `, [
      user.email,
      user.encrypted_password,
      user.role || 'user'
    ])
  },

  async updatePassword(id: string, encrypted_password: string) {
    return query(`
      UPDATE users SET encrypted_password = $2, updated_at = NOW()
      WHERE id = $1
      RETURNING id, email, role, created_at, updated_at
    `, [id, encrypted_password])
  },

  async delete(id: string) {
    return query('DELETE FROM users WHERE id = $1', [id])
  }
}

// Fonctions utilitaires pour la configuration
export const configQueries = {
  async get(key: string) {
    const result = await query('SELECT value FROM site_config WHERE key = $1', [key])
    return result.rows[0]?.value || null
  },

  async getAll() {
    const result = await query('SELECT key, value FROM site_config')
    const config: Record<string, any> = {}
    result.rows.forEach(row => {
      config[row.key] = row.value
    })
    return config
  },

  async set(key: string, value: any) {
    return query(`
      INSERT INTO site_config (key, value, updated_at)
      VALUES ($1, $2, NOW())
      ON CONFLICT (key) DO UPDATE SET
        value = EXCLUDED.value,
        updated_at = EXCLUDED.updated_at
      RETURNING *
    `, [key, JSON.stringify(value)])
  }
}

// Nettoyage à la fermeture de l'application
process.on('SIGINT', () => {
  pool.end(() => {
    console.log('🔌 PostgreSQL pool closed')
    process.exit(0)
  })
})

export default pool
