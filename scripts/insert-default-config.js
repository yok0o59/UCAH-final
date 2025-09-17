const { Pool } = require('pg')

const pool = new Pool({
  connectionString: 'postgresql://postgres:postgres@localhost:5432/hzb_commerce'
})

const defaultConfig = [
  ['site_name', 'HZB Commerce'],
  ['site_description', 'Union Commerciale et Artisanale d\'Hazebrouck'],
  ['logo_url', '/logo.png'],
  ['header_color', '#059669'],
  ['nav_link_1_text', 'Accueil'],
  ['nav_link_1_url', '/'],
  ['nav_link_2_text', 'Commerçants'],
  ['nav_link_2_url', '/commercants'],
  ['nav_link_3_text', 'Contact'],
  ['nav_link_3_url', '/contact'],
  ['nav_link_4_text', ''],
  ['nav_link_4_url', ''],
  ['nav_link_5_text', ''],
  ['nav_link_5_url', ''],
  ['footer_company', 'Union Commerciale et Artisanale d\'Hazebrouck'],
  ['footer_phone', '03 28 41 41 41'],
  ['footer_email', 'contact@ucah.fr'],
  ['footer_address', 'Place du Général de Gaulle, 59190 Hazebrouck, France'],
  ['footer_description', 'Découvrez les commerçants locaux d\'Hazebrouck et soutenez l\'économie locale.'],
  ['footer_copyright', '© 2024 UCAH. Tous droits réservés.'],
  ['meta_title', 'UCAH - Union Commerciale et Artisanale d\'Hazebrouck'],
  ['meta_description', 'Découvrez les commerçants et services d\'Hazebrouck avec l\'Union Commerciale.'],
  ['meta_keywords', 'Hazebrouck, commerce, artisans, UCAH']
]

async function insertConfig() {
  try {
    console.log('🔄 Insertion de la configuration par défaut...')
    
    for (const [key, value] of defaultConfig) {
      await pool.query(
        `INSERT INTO site_config (key, value) 
         VALUES ($1, $2) 
         ON CONFLICT (key) DO UPDATE SET 
         value = EXCLUDED.value`,
        [key, value]
      )
    }
    
    console.log('✅ Configuration par défaut insérée')
    
    // Vérifier les données
    const result = await pool.query('SELECT key, value FROM site_config ORDER BY key')
    console.log(`📋 ${result.rows.length} paramètres configurés`)
    
  } catch (error) {
    console.error('❌ Erreur:', error.message)
  } finally {
    await pool.end()
  }
}

insertConfig()
