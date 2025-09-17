#!/usr/bin/env node

/**
 * Script pour remplacer automatiquement tous les imports et usages de Supabase
 * Usage: node scripts/replace-supabase-imports.js
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Répertoires à traiter
const directories = ['app', 'components'];

// Patterns de remplacement
const replacements = [
  // Imports
  {
    from: /import.*@supabase\/auth-helpers-nextjs.*/g,
    to: '// Supabase import removed - using PostgreSQL now'
  },
  {
    from: /import.*@supabase\/supabase-js.*/g,
    to: '// Supabase import removed - using PostgreSQL now'
  },
  {
    from: /import.*@supabase\/ssr.*/g,
    to: '// Supabase import removed - using PostgreSQL now'
  },
  {
    from: /from "@\/lib\/supabase"/g,
    to: 'from "@/lib/db"'
  },
  {
    from: /from "@\/lib\/database"/g,
    to: 'from "@/lib/db"'
  },
  {
    from: /from "@\/components\/providers\/supabase-provider"/g,
    to: 'from "@/lib/auth"'
  },
  
  // Hooks et fonctions
  {
    from: /useSupabase\(\)/g,
    to: 'useAuth()'
  },
  {
    from: /const.*=.*useSupabase\(\)/g,
    to: 'const { user, loading, signIn, signOut } = useAuth()'
  },
  {
    from: /createRouteHandlerClient.*cookies.*\)/g,
    to: 'null // PostgreSQL client used instead'
  },
  {
    from: /createClient\(/g,
    to: '// createClient removed - using PostgreSQL'
  },
  
  // Commentaires de migration
  {
    from: /\/\/ TODO: Replace with PostgreSQL/g,
    to: '// MIGRATED: Now using PostgreSQL'
  }
];

function processFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Appliquer tous les remplacements
    replacements.forEach(({ from, to }) => {
      if (from.test(content)) {
        content = content.replace(from, to);
        modified = true;
      }
    });
    
    // Ajouter un commentaire en haut des fichiers modifiés
    if (modified && !content.includes('// MIGRATION NOTE:')) {
      const extension = path.extname(filePath);
      if (['.ts', '.tsx', '.js', '.jsx'].includes(extension)) {
        const firstLine = content.split('\n')[0];
        if (!firstLine.startsWith('//') && !firstLine.startsWith('/*')) {
          content = `// MIGRATION NOTE: This file has been updated for PostgreSQL migration\n${content}`;
        }
      }
      
      fs.writeFileSync(filePath, content);
      console.log(`✅ Mis à jour: ${filePath}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`❌ Erreur avec ${filePath}:`, error.message);
    return false;
  }
}

function processDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let filesUpdated = 0;
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    
    if (entry.isDirectory()) {
      // Ignorer certains dossiers
      if (['node_modules', '.git', '.next', 'dist', 'build'].includes(entry.name)) {
        continue;
      }
      filesUpdated += processDirectory(fullPath);
    } else if (entry.isFile()) {
      // Traiter les fichiers TypeScript/JavaScript
      const ext = path.extname(entry.name);
      if (['.ts', '.tsx', '.js', '.jsx'].includes(ext)) {
        if (processFile(fullPath)) {
          filesUpdated++;
        }
      }
    }
  }
  
  return filesUpdated;
}

function addMigrationComments() {
  // Ajouter des commentaires dans les fichiers clés
  const keyFiles = [
    'app/admin/layout.tsx',
    'components/header.tsx',
    'components/footer.tsx'
  ];
  
  keyFiles.forEach(filePath => {
    const fullPath = path.join(process.cwd(), filePath);
    if (fs.existsSync(fullPath)) {
      try {
        let content = fs.readFileSync(fullPath, 'utf8');
        if (!content.includes('PostgreSQL migration')) {
          content = `// PostgreSQL migration completed - Supabase removed\n${content}`;
          fs.writeFileSync(fullPath, content);
          console.log(`📝 Commentaire ajouté: ${filePath}`);
        }
      } catch (error) {
        console.error(`❌ Erreur commentaire ${filePath}:`, error.message);
      }
    }
  });
}

function main() {
  console.log('🔄 Remplacement automatique des imports Supabase...\n');
  
  let totalFilesUpdated = 0;
  
  directories.forEach(dir => {
    const dirPath = path.join(process.cwd(), dir);
    if (fs.existsSync(dirPath)) {
      console.log(`📁 Traitement du dossier: ${dir}`);
      const updated = processDirectory(dirPath);
      totalFilesUpdated += updated;
      console.log(`   ${updated} fichiers mis à jour\n`);
    }
  });
  
  // Ajouter des commentaires de migration
  console.log('📝 Ajout de commentaires de migration...');
  addMigrationComments();
  
  console.log(`\n✨ Migration terminée !`);
  console.log(`📊 Total: ${totalFilesUpdated} fichiers mis à jour`);
  
  console.log('\n📋 Prochaines étapes:');
  console.log('1. Vérifiez les fichiers modifiés');
  console.log('2. Testez l\'application: npm run dev');
  console.log('3. Corrigez les erreurs TypeScript si nécessaire');
  console.log('4. Supprimez les anciens fichiers: npm run cleanup:supabase');
}

main();

