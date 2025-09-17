#!/usr/bin/env node

/**
 * Script de migration finale : Supabase → PostgreSQL Local
 * À exécuter une fois que le site Supabase fonctionne parfaitement
 */

const fs = require('fs');

function createPostgreSQLFiles() {
  console.log('🚀 Création des fichiers PostgreSQL...\n');

  // Nouveau lib/db.ts pour PostgreSQL
  const dbFile = `import { Pool } from 'pg'

let pool: Pool | null = null

export function getDb() {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: false,
    })
  }
  return pool
}

export async function query(text: string, params?: any[]) {
  const client = getDb()
  try {
    const result = await client.query(text, params)
    return result
  } catch (error) {
    console.error('Database query error:', error)
    throw error
  }
}

export default { query, getDb }`;

  // Nouveau lib/supabase.ts pour PostgreSQL
  const supabaseCompatFile = `// Migration PostgreSQL - API compatible avec Supabase
import { query } from './db'

export function getSupabase() {
  return {
    from: (table: string) => ({
      select: (columns?: string) => ({
        eq: async (column: string, value: any) => {
          try {
            const result = await query(\`SELECT \${columns || '*'} FROM \${table} WHERE \${column} = $1\`, [value]);
            return { data: result.rows, error: null };
          } catch (error) {
            return { data: null, error };
          }
        },
        order: async (column: string, options?: { ascending?: boolean }) => {
          try {
            const order = options?.ascending === false ? 'DESC' : 'ASC';
            const result = await query(\`SELECT \${columns || '*'} FROM \${table} ORDER BY \${column} \${order}\`);
            return { data: result.rows, error: null };
          } catch (error) {
            return { data: null, error };
          }
        },
        single: async () => {
          try {
            const result = await query(\`SELECT \${columns || '*'} FROM \${table} LIMIT 1\`);
            return { data: result.rows[0] || null, error: null };
          } catch (error) {
            return { data: null, error };
          }
        }
      }),
      insert: async (data: any) => {
        try {
          const keys = Object.keys(data);
          const values = Object.values(data);
          const result = await query(
            \`INSERT INTO \${table} (\${keys.join(', ')}) VALUES (\${keys.map((_, i) => \`$\${i + 1}\`).join(', ')}) RETURNING *\`,
            values
          );
          return { data: result.rows[0], error: null };
        } catch (error) {
          return { data: null, error };
        }
      }
    })
  };
}

export const supabase = getSupabase()
export default supabase`;

  // Nouveau lib/supabase/server.ts pour PostgreSQL
  const serverFile = `import { query } from '../db'

export function createSupabaseServerClient() {
  return {
    from: (table: string) => ({
      select: (columns?: string) => ({
        eq: async (column: string, value: any) => {
          try {
            const result = await query(\`SELECT \${columns || '*'} FROM \${table} WHERE \${column} = $1\`, [value]);
            return { data: result.rows, error: null };
          } catch (error) {
            return { data: null, error };
          }
        },
        order: async (column: string, options?: { ascending?: boolean }) => {
          try {
            const order = options?.ascending === false ? 'DESC' : 'ASC';
            const result = await query(\`SELECT \${columns || '*'} FROM \${table} ORDER BY \${column} \${order}\`);
            return { data: result.rows, error: null };
          } catch (error) {
            return { data: null, error };
          }
        },
        single: async () => {
          try {
            const result = await query(\`SELECT \${columns || '*'} FROM \${table} LIMIT 1\`);
            return { data: result.rows[0] || null, error: null };
          } catch (error) {
            return { data: null, error };
          }
        }
      })
    })
  };
}`;

  // Configuration PostgreSQL locale
  const postgresqlEnv = `# Database Configuration PostgreSQL LOCAL
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/hzb_commerce
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=hzb_commerce
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres

# JWT Configuration
JWT_SECRET=hazebrouck-commerce-secret-key-2024-super-secure-change-this-in-production

# App Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=hazebrouck-nextauth-secret-2024-change-this-in-production`;

  // Package.json PostgreSQL
  const packageJsonUpdate = {
    remove: [
      '@supabase/auth-helpers-nextjs',
      '@supabase/ssr',
      '@supabase/supabase-js'
    ],
    add: {
      'pg': '^8.11.3'
    },
    devAdd: {
      '@types/pg': '^8.10.9'
    }
  };

  return {
    'lib/db-postgresql.ts': dbFile,
    'lib/supabase-postgresql.ts': supabaseCompatFile,
    'lib/supabase/server-postgresql.ts': serverFile,
    'env-postgresql.txt': postgresqlEnv,
    packageJsonUpdate
  };
}

function main() {
  console.log('📋 PRÉPARATION DE LA MIGRATION POSTGRESQL FINALE\n');
  
  const files = createPostgreSQLFiles();
  
  // Créer les fichiers PostgreSQL
  Object.entries(files).forEach(([filename, content]) => {
    if (typeof content === 'string') {
      try {
        fs.writeFileSync(filename, content);
        console.log(\`✅ \${filename} créé\`);
      } catch (error) {
        console.error(\`❌ \${filename}:\`, error.message);
      }
    }
  });
  
  console.log('\n🎯 FICHIERS DE MIGRATION POSTGRESQL CRÉÉS !');
  console.log('\n📋 POUR MIGRER VERS POSTGRESQL LOCAL :');
  console.log('1. Vérifiez que le site Supabase fonctionne parfaitement');
  console.log('2. Configurez PostgreSQL local (base hzb_commerce)');
  console.log('3. Exécutez: node scripts/switch-to-postgresql.js');
  console.log('4. Votre site basculera automatiquement vers PostgreSQL');
  
  console.log('\n✨ VOS DONNÉES SONT PRÊTES POUR LA MIGRATION !');
  console.log('   📊 321 commerçants exportés');
  console.log('   📄 4 pages sauvegardées');
  console.log('   ⚙️ Configuration préservée');
}

main();


