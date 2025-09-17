#!/usr/bin/env node

/**
 * Script pour corriger tous les imports problématiques d'un coup
 */

const fs = require('fs');
const path = require('path');

// Corrections d'imports
const importFixes = [
  {
    from: 'import { getSupabase } from "@/lib/db"',
    to: 'import { getSupabase } from "@/lib/supabase"'
  },
  {
    from: 'import { useAuth } from "@/lib/auth"',
    to: 'import { useSupabase } from "@/components/providers/supabase-provider"'
  },
  {
    from: 'const { session, isLoading } = useAuth()',
    to: 'const { session, isLoading } = useSupabase()'
  },
  {
    from: 'const { user, signOut } = useAuth()',
    to: 'const { user, signOut } = useSupabase()'
  },
  {
    from: 'import { query } from "@/lib/db"',
    to: 'import { getSupabase } from "@/lib/supabase"'
  }
];

function fixFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return false;
  }
  
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    importFixes.forEach(({ from, to }) => {
      if (content.includes(from)) {
        content = content.replace(new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\\\$&'), 'g'), to);
        modified = true;
      }
    });
    
    if (modified) {
      fs.writeFileSync(filePath, content);
      console.log(`✅ Corrigé: ${filePath}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`❌ Erreur ${filePath}:`, error.message);
    return false;
  }
}

function scanDirectory(dir) {
  if (!fs.existsSync(dir)) return 0;
  
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let fixed = 0;
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    
    if (entry.isDirectory()) {
      if (!['node_modules', '.git', '.next'].includes(entry.name)) {
        fixed += scanDirectory(fullPath);
      }
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name);
      if (['.ts', '.tsx'].includes(ext)) {
        if (fixFile(fullPath)) {
          fixed++;
        }
      }
    }
  }
  
  return fixed;
}

function main() {
  console.log('🔧 Correction de tous les imports problématiques...\n');
  
  const directories = ['app', 'components'];
  let totalFixed = 0;
  
  directories.forEach(dir => {
    console.log(`📁 Scan du dossier: ${dir}`);
    const fixed = scanDirectory(dir);
    totalFixed += fixed;
    console.log(`   ${fixed} fichiers corrigés\n`);
  });
  
  console.log(`✨ Total: ${totalFixed} fichiers corrigés`);
  console.log('\n📋 L\'application devrait maintenant fonctionner !');
  console.log('🚀 Relancez: npm run dev');
}

main();


