#!/usr/bin/env node

const { Pool } = require('pg')
const fs = require('fs')
const bcrypt = require('bcryptjs')

// Configuration PostgreSQL
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'hzb_commerce',
  password: 'postgres',
  port: 5432,
})

async function testConnection() {
  try {
    console.log('🔌 Test de connexion PostgreSQL...')
    const client = await pool.connect()
    const result = await client.query('SELECT NOW()')
    client.release()
    console.log('✅ Connexion PostgreSQL réussie!')
    return true
  } catch (err) {
    console.error('❌ Erreur de connexion PostgreSQL:', err.message)
    return false
  }
}

async function setupDatabase() {
  try {
    console.log('🏗️  Configuration de la base de données...')
    
    // Lire le script SQL
    const setupSQL = fs.readFileSync('scripts/setup-postgresql.sql', 'utf8')
    
    const client = await pool.connect()
    await client.query(setupSQL)
    client.release()
    
    console.log('✅ Base de données configurée!')
    return true
  } catch (err) {
    console.error('❌ Erreur configuration base:', err.message)
    return false
  }
}

async function migrateData() {
  try {
    console.log('📊 Chargement des données exportées...')
    
    // Lire le fichier d'export
    const exportData = JSON.parse(fs.readFileSync('supabase-export.json', 'utf8'))
    const tables = exportData.tables
    
    console.log('📈 Données à migrer:')
    Object.keys(tables).forEach(table => {
      console.log(`   - ${table}: ${tables[table]?.length || 0} enregistrements`)
    })
    
    const client = await pool.connect()
    
    // Migration des commerçants
    if (tables.commercants && tables.commercants.length > 0) {
      console.log('\n🏪 Migration des commerçants...')
      
      for (const commercant of tables.commercants) {
        await client.query(`
          INSERT INTO commercants (
            id, nom, description, adresse, telephone, email, site_web,
            facebook, instagram, horaires, categories, image_url,
            is_featured, is_published, created_at, updated_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
          ON CONFLICT (id) DO UPDATE SET
            nom = EXCLUDED.nom,
            description = EXCLUDED.description,
            updated_at = EXCLUDED.updated_at
        `, [
          commercant.id,
          commercant.nom,
          commercant.description,
          commercant.adresse,
          commercant.telephone,
          commercant.email,
          commercant.site_web,
          commercant.facebook,
          commercant.instagram,
          commercant.horaires ? JSON.stringify(commercant.horaires) : null,
          commercant.categories ? JSON.stringify(commercant.categories) : null,
          commercant.image_url,
          commercant.is_featured || false,
          commercant.is_published !== false,
          commercant.created_at,
          commercant.updated_at
        ])
      }
      console.log(`✅ ${tables.commercants.length} commerçants migrés`)
    }
    
    // Migration des pages
    if (tables.pages && tables.pages.length > 0) {
      console.log('\n📄 Migration des pages...')
      
      for (const page of tables.pages) {
        await client.query(`
          INSERT INTO pages (
            id, title, slug, content, description, is_published, created_at, updated_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
          ON CONFLICT (slug) DO UPDATE SET
            title = EXCLUDED.title,
            content = EXCLUDED.content,
            updated_at = EXCLUDED.updated_at
        `, [
          page.id,
          page.title,
          page.slug,
          page.content,
          page.description,
          page.is_published !== false,
          page.created_at,
          page.updated_at
        ])
      }
      console.log(`✅ ${tables.pages.length} pages migrées`)
    }
    
    // Migration de la configuration
    if (tables.site_config && tables.site_config.length > 0) {
      console.log('\n⚙️  Migration de la configuration...')
      
      for (const config of tables.site_config) {
        // Convertir la structure Supabase en structure clé-valeur
        const configEntries = [
          { key: 'site_name', value: config.site_name || 'Hazebrouck Commerce' },
          { key: 'site_description', value: config.site_description || 'Plateforme de commerce local' },
          { key: 'header_logo_url', value: config.header_logo_url },
          { key: 'header_title', value: config.header_title },
          { key: 'header_subtitle', value: config.header_subtitle },
          { key: 'header_navigation', value: config.header_navigation },
          { key: 'footer_logo_url', value: config.footer_logo_url },
          { key: 'footer_title', value: config.footer_title },
          { key: 'footer_description', value: config.footer_description },
          { key: 'contact_email', value: config.contact_email },
          { key: 'contact_phone', value: config.contact_phone },
          { key: 'contact_address', value: config.contact_address },
          { key: 'social_links', value: config.social_links },
          { key: 'footer_links', value: config.footer_links },
          { key: 'footer_navigation', value: config.footer_navigation },
          { key: 'footer_copyright', value: config.footer_copyright }
        ]
        
        for (const entry of configEntries) {
          if (entry.value !== undefined && entry.value !== null) {
            await client.query(`
              INSERT INTO site_config (key, value, created_at, updated_at)
              VALUES ($1, $2, $3, $4)
              ON CONFLICT (key) DO UPDATE SET
                value = EXCLUDED.value,
                updated_at = EXCLUDED.updated_at
            `, [
              entry.key,
              typeof entry.value === 'object' ? JSON.stringify(entry.value) : JSON.stringify(entry.value),
              config.created_at || new Date().toISOString(),
              config.updated_at || new Date().toISOString()
            ])
          }
        }
      }
      console.log(`✅ Configuration du site migrée`)
    }
    
    // Migration des utilisateurs (avec hashage des mots de passe)
    if (tables.users && tables.users.length > 0) {
      console.log('\n👥 Migration des utilisateurs...')
      
      for (const user of tables.users) {
        // Hash du mot de passe si nécessaire
        let hashedPassword = user.encrypted_password
        if (user.password && !user.encrypted_password) {
          hashedPassword = await bcrypt.hash(user.password, 10)
        }
        
        await client.query(`
          INSERT INTO users (id, email, encrypted_password, role, created_at, updated_at)
          VALUES ($1, $2, $3, $4, $5, $6)
          ON CONFLICT (email) DO UPDATE SET
            encrypted_password = EXCLUDED.encrypted_password,
            role = EXCLUDED.role,
            updated_at = EXCLUDED.updated_at
        `, [
          user.id,
          user.email,
          hashedPassword,
          user.role || 'user',
          user.created_at,
          user.updated_at
        ])
      }
      console.log(`✅ ${tables.users.length} utilisateurs migrés`)
    }
    
    client.release()
    
    // Vérification finale
    console.log('\n🔍 Vérification des données migrées...')
    const verifyClient = await pool.connect()
    
    const commercantsCount = await verifyClient.query('SELECT COUNT(*) FROM commercants')
    const pagesCount = await verifyClient.query('SELECT COUNT(*) FROM pages')
    const usersCount = await verifyClient.query('SELECT COUNT(*) FROM users')
    const configCount = await verifyClient.query('SELECT COUNT(*) FROM site_config')
    
    verifyClient.release()
    
    console.log('📊 Résumé final:')
    console.log(`   - Commerçants: ${commercantsCount.rows[0].count}`)
    console.log(`   - Pages: ${pagesCount.rows[0].count}`)
    console.log(`   - Utilisateurs: ${usersCount.rows[0].count}`)
    console.log(`   - Configuration: ${configCount.rows[0].count}`)
    
    return true
  } catch (err) {
    console.error('❌ Erreur migration:', err.message)
    return false
  }
}

async function main() {
  console.log('🚀 Début de la migration vers PostgreSQL...\n')
  
  // Test de connexion
  if (!await testConnection()) {
    console.log('\n💡 Vérifiez que PostgreSQL est démarré et que la base "hzb_commerce" existe.')
    console.log('   Commandes à exécuter dans psql:')
    console.log('   CREATE DATABASE hzb_commerce;')
    process.exit(1)
  }
  
  // Configuration de la base
  if (!await setupDatabase()) {
    process.exit(1)
  }
  
  // Migration des données
  if (!await migrateData()) {
    process.exit(1)
  }
  
  console.log('\n🎉 Migration PostgreSQL terminée avec succès!')
  console.log('💾 Vos données Supabase sont maintenant dans PostgreSQL local.')
  
  await pool.end()
}

main().catch(console.error)
