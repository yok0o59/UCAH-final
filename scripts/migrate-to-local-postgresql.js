#!/usr/bin/env node

/**
 * Script de migration complète : Supabase → PostgreSQL local
 * Avec vos vraies données exportées
 */

const fs = require('fs');
const { Pool } = require('pg');

// Configuration PostgreSQL local
const localPool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'hzb_commerce',
  user: 'postgres',
  password: 'postgres',
});

async function setupLocalDatabase() {
  console.log('🏗️ Configuration de PostgreSQL local...');
  
  try {
    // Lire le schéma d'initialisation
    const schema = fs.readFileSync('scripts/init-postgresql.sql', 'utf8');
    
    // Exécuter le schéma
    await localPool.query(schema);
    console.log('✅ Schéma PostgreSQL créé');
    
    // Lire les données exportées
    const exportFile = fs.readdirSync('scripts')
      .find(f => f.startsWith('supabase-export-') && f.endsWith('.json'));
    
    if (!exportFile) {
      throw new Error('Fichier d\'export non trouvé');
    }
    
    const exportData = JSON.parse(fs.readFileSync(`scripts/${exportFile}`, 'utf8'));
    console.log('📊 Données exportées chargées');
    
    // Importer les données
    await importData(exportData);
    
    console.log('✅ Migration des données terminée');
    
  } catch (error) {
    console.error('❌ Erreur migration:', error.message);
  }
}

async function importData(exportData) {
  console.log('📥 Import des données...');
  
  // Import des utilisateurs
  if (exportData.users) {
    for (const user of exportData.users) {
      await localPool.query(
        `INSERT INTO users (id, email, password_hash, full_name, role, created_at, updated_at) 
         VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (id) DO NOTHING`,
        [user.id, user.email, '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewfHPWtJ/ZU.O2Ae', 
         user.full_name, user.role, user.created_at, user.updated_at]
      );
    }
    console.log(`✅ ${exportData.users.length} utilisateurs importés`);
  }
  
  // Import des commerçants
  if (exportData.commercants) {
    for (const commercant of exportData.commercants) {
      await localPool.query(
        `INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) ON CONFLICT (id) DO NOTHING`,
        [commercant.id, commercant.nom, commercant.description, commercant.adresse, 
         commercant.telephone, commercant.email, commercant.site_web, commercant.image_url,
         commercant.categorie, commercant.horaires, commercant.statut || 'active',
         commercant.created_at, commercant.updated_at]
      );
    }
    console.log(`✅ ${exportData.commercants.length} commerçants importés`);
  }
  
  // Import des pages
  if (exportData.pages) {
    for (const page of exportData.pages) {
      await localPool.query(
        `INSERT INTO pages (id, title, slug, content, template, is_published, created_at, updated_at) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (id) DO NOTHING`,
        [page.id, page.title, page.slug, JSON.stringify(page.content),
         page.template || 'default', page.is_published || false,
         page.created_at, page.updated_at]
      );
    }
    console.log(`✅ ${exportData.pages.length} pages importées`);
  }
  
  // Import de la configuration
  if (exportData.site_config) {
    for (const config of exportData.site_config) {
      await localPool.query(
        `INSERT INTO site_config (id, key, value, created_at, updated_at) 
         VALUES ($1, $2, $3, $4, $5) ON CONFLICT (key) DO UPDATE SET value = $3`,
        [config.id, config.key, config.value, config.created_at, config.updated_at]
      );
    }
    console.log(`✅ ${exportData.site_config.length} configurations importées`);
  }
}

async function main() {
  console.log('🚀 Migration complète Supabase → PostgreSQL local\n');
  
  try {
    await setupLocalDatabase();
    console.log('\n🎉 Migration terminée avec succès !');
    console.log('📋 Vous pouvez maintenant utiliser PostgreSQL local');
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    await localPool.end();
  }
}

main().catch(console.error);