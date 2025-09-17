#!/usr/bin/env node

/**
 * Script pour corriger rapidement les erreurs de syntaxe causées par la migration automatique
 * Usage: node scripts/fix-broken-syntax.js
 */

const fs = require('fs');
const path = require('path');

// Corrections spécifiques pour les fichiers cassés
const fixes = [
  {
    file: 'app/admin/page.tsx',
    from: /\/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?/g,
    to: 'Promise.resolve({ count: 0 })'
  },
  {
    file: 'components/footer.tsx', 
    from: /await \/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?(?:\.single\(\))?/g,
    to: '{ data: null, error: null }'
  },
  {
    file: 'components/header.tsx',
    from: /await \/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?(?:\.single\(\))?/g,
    to: '{ data: null, error: null }'
  },
  {
    file: 'components/commercants-grid.tsx',
    from: /await \/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?/g,
    to: '{ data: [], error: null }'
  },
  {
    file: 'app/commercants/page.tsx',
    from: /await \/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?/g,
    to: '{ data: [], error: null }'
  },
  {
    file: 'app/page.tsx',
    from: /await \/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?/g,
    to: '{ data: [], error: null }'
  },
  {
    file: 'app/pages/[slug]/page.tsx',
    from: /await \/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?(?:\.single\(\))?/g,
    to: '{ data: null, error: null }'
  },
  {
    file: 'app/admin/pages/page.tsx',
    from: /await \/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?/g,
    to: '{ data: [], error: null }'
  },
  {
    file: 'app/admin/settings/page.tsx',
    from: /await \/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?(?:\.single\(\))?/g,
    to: '{ data: null, error: null }'
  },
  {
    file: 'app/admin/commercants/page.tsx',
    from: /await \/\* Supabase call removed - use API routes instead \*\/\.select\([^)]*\)(?:\.eq\([^)]*\))?/g,
    to: '{ data: [], error: null }'
  },
  {
    file: 'app/admin/users/page.tsx',
    from: /await \/\* Supabase call removed - use API routes instead \*\/\.getSession\(\)/g,
    to: '{ data: { session: null }, error: null }'
  },
  {
    file: 'app/admin/pages/editor/[id]/page.tsx',
    from: /await \/\* Supabase call removed - use API routes instead \*\/\.getSession\(\)/g,
    to: '{ data: { session: null }, error: null }'
  }
];

function fixFile(filePath, from, to) {
  const fullPath = path.join(process.cwd(), filePath);
  
  try {
    if (!fs.existsSync(fullPath)) {
      console.log(`⚠️ Fichier non trouvé: ${filePath}`);
      return false;
    }
    
    let content = fs.readFileSync(fullPath, 'utf8');
    const originalContent = content;
    
    content = content.replace(from, to);
    
    if (content !== originalContent) {
      fs.writeFileSync(fullPath, content);
      console.log(`✅ Corrigé: ${filePath}`);
      return true;
    } else {
      console.log(`➖ Aucun changement: ${filePath}`);
      return false;
    }
  } catch (error) {
    console.error(`❌ Erreur avec ${filePath}:`, error.message);
    return false;
  }
}

function main() {
  console.log('🔧 Correction des erreurs de syntaxe...\n');
  
  let fixedCount = 0;
  
  fixes.forEach(({ file, from, to }) => {
    if (fixFile(file, from, to)) {
      fixedCount++;
    }
  });
  
  console.log(`\n✨ ${fixedCount} fichiers corrigés`);
  
  // Corrections supplémentaires pour les imports cassés
  console.log('\n🔧 Nettoyage des imports cassés...');
  
  const filesToClean = [
    'lib/auth.ts',
    'components/providers/supabase-provider.tsx'
  ];
  
  filesToClean.forEach(filePath => {
    const fullPath = path.join(process.cwd(), filePath);
    if (fs.existsSync(fullPath)) {
      try {
        let content = fs.readFileSync(fullPath, 'utf8');
        
        // Supprimer les lignes d'import cassées
        content = content.replace(/\/\/ Supabase import removed.*\n/g, '');
        content = content.replace(/import.*auth-utils.*\n/g, '');
        
        fs.writeFileSync(fullPath, content);
        console.log(`✅ Nettoyé: ${filePath}`);
      } catch (error) {
        console.error(`❌ Erreur nettoyage ${filePath}:`, error.message);
      }
    }
  });
  
  console.log('\n🎉 Corrections terminées !');
  console.log('📋 Vous pouvez maintenant relancer: npm run dev');
}

main();


