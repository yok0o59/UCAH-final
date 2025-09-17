#!/usr/bin/env node

/**
 * Script de nettoyage pour supprimer les fichiers et dépendances Supabase
 * Usage: node scripts/cleanup-supabase.js
 */

const fs = require('fs');
const path = require('path');

// Fichiers à supprimer (anciens fichiers Supabase)
const filesToDelete = [
  'app/setup-supabase',
  'scripts/diagnose-supabase.js',
  'scripts/test-supabase-basic.js',
  'scripts/test-supabase-connection.js',
  'scripts/create-admin-direct.js',
  'scripts/create-admin-simple.js',
  'scripts/create-admin-user.js',
  'scripts/clean-localstorage.js'
];

// Fichiers SQL Supabase à déplacer dans un dossier archive
const sqlFilesToArchive = [
  '001-create-all-tables.sql',
  '002-fix-site-config-structure.sql',
  '003-ensure-admin-user.sql',
  '004-fix-users-profiles-rls.sql',
  '005-create-commercants-table.sql',
  '006-fix-commercants-table.sql',
  '007-fix-pages-table-structure.sql',
  '008-create-all-tables-complete.sql',
  '009-fix-rls-recursion.sql',
  '010-ensure-commercants-no-district-constraint.sql',
  '011-verify-and-fix-pages-table.sql',
  '012-fix-pages-rls-policies.sql',
  '013-complete-database-structure-check.sql',
  '014-debug-and-fix-pages-rls.sql',
  '015-add-missing-columns.sql',
  '016-rebuild-full-schema.sql',
  '018-clean-import-descriptions.sql',
  '019-ensure-homepage-exists.sql',
  '020-diagnostic-homepage.sql',
  '021-create-homepage-robust.sql',
  '022-check-rls-policies.sql',
  '023-simple-diagnostic.sql',
  '024-create-homepage-simple.sql',
  '029-ensure-homepage-exists-with-content.sql',
  '030-verify-homepage-setup.sql',
  '031-list-all-pages.sql',
  '032-debug-pages-and-ids.sql',
  '033-create-homepage-with-known-id.sql',
  '034-force-create-homepage.sql',
  '035-debug-delete-permissions.sql',
  '036-fix-pages-delete-permissions.sql',
  '037-optimize-auth-session.sql',
  '038-rework-pages-permissions.sql',
  '039-add-missing-publish-date-column.sql',
  '040-debug-page-publication.sql',
  '041-debug-test-page.sql',
  '042-fix-pages-rls-for-public-view.sql',
  '043-complete-diagnostic-and-fix.sql',
  '044-create-commercants-and-rejoindre-pages.sql'
];

function deleteFileOrDirectory(filePath) {
  const fullPath = path.join(process.cwd(), filePath);
  
  try {
    if (fs.existsSync(fullPath)) {
      const stats = fs.statSync(fullPath);
      
      if (stats.isDirectory()) {
        fs.rmSync(fullPath, { recursive: true, force: true });
        console.log(`🗑️  Dossier supprimé: ${filePath}`);
      } else {
        fs.unlinkSync(fullPath);
        console.log(`🗑️  Fichier supprimé: ${filePath}`);
      }
    } else {
      console.log(`⚠️  Fichier non trouvé: ${filePath}`);
    }
  } catch (error) {
    console.error(`❌ Erreur lors de la suppression de ${filePath}:`, error.message);
  }
}

function archiveSupabaseFiles() {
  const archiveDir = path.join(process.cwd(), 'scripts', 'supabase-archive');
  
  // Créer le dossier d'archive s'il n'existe pas
  if (!fs.existsSync(archiveDir)) {
    fs.mkdirSync(archiveDir, { recursive: true });
    console.log(`📁 Dossier d'archive créé: scripts/supabase-archive`);
  }
  
  // Déplacer les fichiers SQL Supabase
  sqlFilesToArchive.forEach(filename => {
    const sourcePath = path.join(process.cwd(), 'scripts', filename);
    const targetPath = path.join(archiveDir, filename);
    
    try {
      if (fs.existsSync(sourcePath)) {
        fs.renameSync(sourcePath, targetPath);
        console.log(`📦 Archivé: ${filename}`);
      }
    } catch (error) {
      console.error(`❌ Erreur lors de l'archivage de ${filename}:`, error.message);
    }
  });
}

function updatePackageJson() {
  const packageJsonPath = path.join(process.cwd(), 'package.json');
  
  try {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    
    // Supprimer les dépendances Supabase (déjà fait dans le fichier)
    console.log('✅ Dépendances Supabase déjà supprimées du package.json');
    
    // Ajouter un script de test
    if (!packageJson.scripts.test) {
      packageJson.scripts['test:migration'] = 'node scripts/test-migration.js';
      packageJson.scripts['db:init'] = 'psql -U postgres -d hzb_commerce -f scripts/init-postgresql.sql';
      
      fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
      console.log('✅ Scripts ajoutés au package.json');
    }
    
  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour du package.json:', error.message);
  }
}

function createMigrationSummary() {
  const summaryPath = path.join(process.cwd(), 'MIGRATION-SUPABASE-TO-POSTGRESQL.md');
  
  const summary = `# Migration Supabase → PostgreSQL - Résumé

## ✅ Migration terminée le ${new Date().toLocaleDateString('fr-FR')}

### Changements effectués :

#### 1. Base de données
- ❌ Supabase (cloud)
- ✅ PostgreSQL (local)
- 📄 Nouveau schéma : \`scripts/init-postgresql.sql\`

#### 2. Authentification
- ❌ Supabase Auth
- ✅ JWT + bcryptjs
- 📄 Nouveau système : \`lib/auth-utils.ts\`, \`lib/auth.ts\`

#### 3. Client de base de données
- ❌ \`@supabase/supabase-js\`
- ✅ \`pg\` (node-postgres)
- 📄 Nouveau client : \`lib/db.ts\`

#### 4. Routes API mises à jour
- \`app/api/auth/*\` - Nouvelles routes d'authentification
- \`app/api/admin/users/route.ts\` - PostgreSQL
- \`app/api/admin/commercants/route.ts\` - PostgreSQL  
- \`app/api/admin/pages/route.ts\` - PostgreSQL

#### 5. Fichiers archivés
- Anciens scripts Supabase → \`scripts/supabase-archive/\`
- Anciens fichiers JS → supprimés

### Installation :

1. **Installer PostgreSQL** :
   Suivez le guide dans \`scripts/install-postgresql.md\`

2. **Configurer l'environnement** :
   \`\`\`bash
   cp env.example .env.local
   # Modifier les variables DATABASE_URL, JWT_SECRET, etc.
   \`\`\`

3. **Initialiser la base de données** :
   \`\`\`bash
   npm run db:init
   \`\`\`

4. **Tester la migration** :
   \`\`\`bash
   npm run test:migration
   \`\`\`

5. **Démarrer l'application** :
   \`\`\`bash
   npm run dev
   \`\`\`

### Utilisateur admin par défaut :
- Email: admin@hazebrouck.com
- Mot de passe: admin123

### ⚠️ Important :
- Changez le mot de passe admin en production
- Configurez des clés JWT sécurisées
- Sauvegardez régulièrement votre base PostgreSQL

### 🆘 Support :
- Documentation : \`scripts/install-postgresql.md\`
- Test : \`scripts/test-migration.js\`
- Nettoyage : \`scripts/cleanup-supabase.js\`
`;

  try {
    fs.writeFileSync(summaryPath, summary);
    console.log('📄 Résumé de migration créé: MIGRATION-SUPABASE-TO-POSTGRESQL.md');
  } catch (error) {
    console.error('❌ Erreur lors de la création du résumé:', error.message);
  }
}

async function main() {
  console.log('🧹 Nettoyage des fichiers Supabase...\n');
  
  // Supprimer les fichiers obsolètes
  console.log('1. Suppression des fichiers obsolètes...');
  filesToDelete.forEach(deleteFileOrDirectory);
  
  // Archiver les anciens scripts SQL
  console.log('\n2. Archivage des scripts SQL Supabase...');
  archiveSupabaseFiles();
  
  // Mettre à jour package.json
  console.log('\n3. Mise à jour du package.json...');
  updatePackageJson();
  
  // Créer un résumé de migration
  console.log('\n4. Création du résumé de migration...');
  createMigrationSummary();
  
  console.log('\n✨ Nettoyage terminé !');
  console.log('\n📋 Prochaines étapes :');
  console.log('1. Installez PostgreSQL (voir scripts/install-postgresql.md)');
  console.log('2. Configurez .env.local');
  console.log('3. Initialisez la base : npm run db:init');
  console.log('4. Testez la migration : npm run test:migration');
  console.log('5. Démarrez l\'app : npm run dev');
}

main().catch(console.error);

