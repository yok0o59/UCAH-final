#!/usr/bin/env node

/**
 * Script pour restaurer le site original et faire la migration proprement
 * Usage: node scripts/restore-and-migrate.js
 */

const fs = require('fs');
const path = require('path');

// Restauration des fichiers originaux Supabase
const originalFiles = {
  'lib/supabase.ts': `import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"

// Instance unique globale
let supabaseInstance: ReturnType<typeof createClientComponentClient> | null = null

export function getSupabase() {
  if (!supabaseInstance) {
    supabaseInstance = createClientComponentClient()
  }
  return supabaseInstance
}

export const supabase = getSupabase()
export default supabase

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          role: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          full_name?: string | null
          role?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          role?: string
          created_at?: string
          updated_at?: string
        }
      }
      commercants: {
        Row: {
          id: string
          nom: string
          description: string | null
          adresse: string | null
          telephone: string | null
          email: string | null
          site_web: string | null
          image_url: string | null
          categorie: string | null
          horaires: string | null
          statut: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          nom: string
          description?: string | null
          adresse?: string | null
          telephone?: string | null
          email?: string | null
          site_web?: string | null
          image_url?: string | null
          categorie?: string | null
          horaires?: string | null
          statut?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          nom?: string
          description?: string | null
          adresse?: string | null
          telephone?: string | null
          email?: string | null
          site_web?: string | null
          image_url?: string | null
          categorie?: string | null
          horaires?: string | null
          statut?: string
          created_at?: string
          updated_at?: string
        }
      }
      pages: {
        Row: {
          id: string
          title: string
          slug: string
          content: any[] | null
          template: string
          meta_description: string | null
          published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          content?: any[] | null
          template?: string
          meta_description?: string | null
          published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          content?: any[] | null
          template?: string
          meta_description?: string | null
          published?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      site_config: {
        Row: {
          id: string
          key: string
          value: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          key: string
          value?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          key?: string
          value?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}`,

  'lib/supabase-client.ts': `import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import type { SupabaseClient } from "@supabase/supabase-js"

// Singleton pattern pour éviter les instances multiples
let supabaseInstance: SupabaseClient | null = null

export function getSupabaseClient(): SupabaseClient {
  if (!supabaseInstance) {
    supabaseInstance = createClientComponentClient()
  }
  return supabaseInstance
}

export const supabase = getSupabaseClient()`,

  'lib/database.ts': `import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Client pour les opérations serveur avec tous les privilèges
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

// Client pour les opérations côté client
export const supabase = createClient(supabaseUrl, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)`,

  'lib/supabase-admin.ts': `import { createClient } from "@supabase/supabase-js"

// Client admin avec la clé de service pour les opérations administratives
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  },
)`
};

function restoreFiles() {
  console.log('🔄 Restauration des fichiers Supabase originaux...\n');
  
  Object.entries(originalFiles).forEach(([filePath, content]) => {
    try {
      fs.writeFileSync(filePath, content);
      console.log(`✅ Restauré: ${filePath}`);
    } catch (error) {
      console.error(`❌ Erreur ${filePath}:`, error.message);
    }
  });
  
  console.log('\n✅ Fichiers Supabase restaurés');
}

function createMigrationScript() {
  console.log('\n📝 Création du script de migration complet...');
  
  const migrationScript = `#!/usr/bin/env node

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
      throw new Error('Fichier d\\'export non trouvé');
    }
    
    const exportData = JSON.parse(fs.readFileSync(\`scripts/\${exportFile}\`, 'utf8'));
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
        \`INSERT INTO users (id, email, password_hash, full_name, role, created_at, updated_at) 
         VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (id) DO NOTHING\`,
        [user.id, user.email, '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewfHPWtJ/ZU.O2Ae', 
         user.full_name, user.role, user.created_at, user.updated_at]
      );
    }
    console.log(\`✅ \${exportData.users.length} utilisateurs importés\`);
  }
  
  // Import des commerçants
  if (exportData.commercants) {
    for (const commercant of exportData.commercants) {
      await localPool.query(
        \`INSERT INTO commercants (id, nom, description, adresse, telephone, email, site_web, image_url, categorie, horaires, statut, created_at, updated_at) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) ON CONFLICT (id) DO NOTHING\`,
        [commercant.id, commercant.nom, commercant.description, commercant.adresse, 
         commercant.telephone, commercant.email, commercant.site_web, commercant.image_url,
         commercant.categorie, commercant.horaires, commercant.statut || 'active',
         commercant.created_at, commercant.updated_at]
      );
    }
    console.log(\`✅ \${exportData.commercants.length} commerçants importés\`);
  }
  
  // Import des pages
  if (exportData.pages) {
    for (const page of exportData.pages) {
      await localPool.query(
        \`INSERT INTO pages (id, title, slug, content, template, is_published, created_at, updated_at) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (id) DO NOTHING\`,
        [page.id, page.title, page.slug, JSON.stringify(page.content),
         page.template || 'default', page.is_published || false,
         page.created_at, page.updated_at]
      );
    }
    console.log(\`✅ \${exportData.pages.length} pages importées\`);
  }
  
  // Import de la configuration
  if (exportData.site_config) {
    for (const config of exportData.site_config) {
      await localPool.query(
        \`INSERT INTO site_config (id, key, value, created_at, updated_at) 
         VALUES ($1, $2, $3, $4, $5) ON CONFLICT (key) DO UPDATE SET value = $3\`,
        [config.id, config.key, config.value, config.created_at, config.updated_at]
      );
    }
    console.log(\`✅ \${exportData.site_config.length} configurations importées\`);
  }
}

async function main() {
  console.log('🚀 Migration complète Supabase → PostgreSQL local\\n');
  
  try {
    await setupLocalDatabase();
    console.log('\\n🎉 Migration terminée avec succès !');
    console.log('📋 Vous pouvez maintenant utiliser PostgreSQL local');
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    await localPool.end();
  }
}

main().catch(console.error);`;

  fs.writeFileSync('scripts/migrate-to-local-postgresql.js', migrationScript);
  console.log('✅ Script de migration créé: scripts/migrate-to-local-postgresql.js');
}

function main() {
  console.log('🚀 Restauration et préparation de la migration complète\n');
  
  restoreFiles();
  createMigrationScript();
  
  console.log('\n📋 PROCHAINES ÉTAPES:');
  console.log('1. Vérifiez que PostgreSQL local est démarré');
  console.log('2. Créez la base de données: CREATE DATABASE hzb_commerce;');
  console.log('3. Exécutez: node scripts/migrate-to-local-postgresql.js');
  console.log('4. Configurez .env.local pour PostgreSQL local');
  console.log('5. Testez l\'application avec vos vraies données');
  
  console.log('\n✨ Préparation terminée !');
}

main();


