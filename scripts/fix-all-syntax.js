#!/usr/bin/env node

/**
 * Script pour corriger TOUTES les erreurs de syntaxe d'un coup
 */

const fs = require('fs');
const path = require('path');

// Fichiers à corriger avec leur contenu de remplacement
const fileFixes = {
  'components/footer.tsx': {
    find: /const { data, error } = await \/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?(?:\.single\(\))?/g,
    replace: 'const data = null, error = null'
  },
  'components/header.tsx': {
    find: /const { data, error } = await \/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?(?:\.single\(\))?/g,
    replace: 'const data = null, error = null'
  },
  'app/admin/page.tsx': {
    find: /\/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?,?/g,
    replace: 'Promise.resolve({ count: 0 })'
  }
};

// Corrections génériques pour tous les fichiers
const globalFixes = [
  {
    find: /} = \/\* Supabase auth call removed - use new auth system \*\/ => {/g,
    replace: '// Supabase auth removed'
  },
  {
    find: /const { data, error } = await \/\* Supabase call removed[^}]*}/g,
    replace: 'const data = null, error = null'
  },
  {
    find: /await \/\* Supabase call removed[^}]*}[^;]*/g,
    replace: '{ data: null, error: null }'
  },
  {
    find: /\/\* Supabase call removed[^}]*}\.select\([^)]*\)(?:\.eq\([^)]*\))?(?:\.single\(\))?/g,
    replace: '{ data: null, error: null }'
  }
];

function fixFile(filePath) {
  const fullPath = path.join(process.cwd(), filePath);
  
  if (!fs.existsSync(fullPath)) {
    return false;
  }
  
  try {
    let content = fs.readFileSync(fullPath, 'utf8');
    let modified = false;
    
    // Appliquer les corrections spécifiques au fichier
    if (fileFixes[filePath]) {
      const { find, replace } = fileFixes[filePath];
      if (find.test(content)) {
        content = content.replace(find, replace);
        modified = true;
      }
    }
    
    // Appliquer les corrections globales
    globalFixes.forEach(({ find, replace }) => {
      if (find.test(content)) {
        content = content.replace(find, replace);
        modified = true;
      }
    });
    
    if (modified) {
      fs.writeFileSync(fullPath, content);
      console.log(`✅ Corrigé: ${filePath}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`❌ Erreur avec ${filePath}:`, error.message);
    return false;
  }
}

function scanAndFix(dir) {
  if (!fs.existsSync(dir)) return 0;
  
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let fixed = 0;
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    
    if (entry.isDirectory()) {
      if (!['node_modules', '.git', '.next'].includes(entry.name)) {
        fixed += scanAndFix(fullPath);
      }
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name);
      if (['.ts', '.tsx'].includes(ext)) {
        const relativePath = path.relative(process.cwd(), fullPath).replace(/\\/g, '/');
        if (fixFile(relativePath)) {
          fixed++;
        }
      }
    }
  }
  
  return fixed;
}

function main() {
  console.log('🔧 Correction de TOUTES les erreurs de syntaxe...\n');
  
  // Corriger les fichiers spécifiques
  console.log('📝 Fichiers spécifiques...');
  Object.keys(fileFixes).forEach(file => {
    fixFile(file);
  });
  
  // Scanner tous les dossiers
  console.log('\n🔍 Scan complet...');
  const dirs = ['app', 'components'];
  let totalFixed = 0;
  
  dirs.forEach(dir => {
    const fixed = scanAndFix(dir);
    totalFixed += fixed;
    console.log(`   ${dir}: ${fixed} fichiers corrigés`);
  });
  
  console.log(`\n✨ Total: ${totalFixed} fichiers corrigés`);
  console.log('\n📋 Vous pouvez maintenant relancer: npm run dev');
}

main();


