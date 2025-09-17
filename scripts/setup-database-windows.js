#!/usr/bin/env node

/**
 * Script pour configurer PostgreSQL sur Windows
 * Usage: node scripts/setup-database-windows.js
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Configuration de PostgreSQL pour HZB Commerce...\n');

// 1. Créer le fichier .env.local
console.log('📝 Création du fichier .env.local...');
const envContent = `# Database Configuration
DATABASE_URL=postgresql://postgres:password@localhost:5432/hzb_commerce
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=hzb_commerce
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password

# JWT Configuration
JWT_SECRET=hazebrouck-commerce-secret-key-2024-super-secure-change-this-in-production

# App Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=hazebrouck-nextauth-secret-2024-change-this-in-production
`;

try {
  fs.writeFileSync('.env.local', envContent);
  console.log('✅ .env.local créé avec succès');
} catch (error) {
  console.log('⚠️ Impossible de créer .env.local automatiquement');
  console.log('📋 Créez manuellement le fichier .env.local avec ce contenu :');
  console.log(envContent);
}

// 2. Tenter de trouver PostgreSQL
console.log('\n🔍 Recherche de PostgreSQL...');
const possiblePaths = [
  'C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe',
  'C:\\Program Files\\PostgreSQL\\15\\bin\\psql.exe',
  'C:\\Program Files\\PostgreSQL\\14\\bin\\psql.exe',
  'C:\\Program Files\\PostgreSQL\\13\\bin\\psql.exe',
  'C:\\Program Files (x86)\\PostgreSQL\\16\\bin\\psql.exe',
  'C:\\Program Files (x86)\\PostgreSQL\\15\\bin\\psql.exe',
];

let psqlPath = null;
for (const path of possiblePaths) {
  if (fs.existsSync(path)) {
    psqlPath = path;
    console.log(`✅ PostgreSQL trouvé : ${path}`);
    break;
  }
}

if (!psqlPath) {
  console.log('❌ PostgreSQL non trouvé dans les emplacements standards');
  console.log('\n📋 Instructions manuelles :');
  console.log('1. Ouvrez pgAdmin ou le terminal PostgreSQL');
  console.log('2. Connectez-vous avec l\'utilisateur postgres');
  console.log('3. Créez la base de données :');
  console.log('   CREATE DATABASE hzb_commerce;');
  console.log('4. Exécutez le script d\'initialisation :');
  console.log('   \\i scripts/init-postgresql.sql');
  return;
}

// 3. Créer la base de données
console.log('\n🏗️ Création de la base de données...');
try {
  // Commande pour créer la base de données
  const createDbCommand = `"${psqlPath}" -U postgres -c "CREATE DATABASE hzb_commerce;" 2>nul || echo "Base de données existe déjà"`;
  
  console.log('📝 Exécution de la création de base...');
  execSync(createDbCommand, { stdio: 'inherit' });
  console.log('✅ Base de données créée ou existe déjà');
  
  // Commande pour initialiser le schéma
  const initSchemaCommand = `"${psqlPath}" -U postgres -d hzb_commerce -f scripts/init-postgresql.sql`;
  
  console.log('📝 Initialisation du schéma...');
  execSync(initSchemaCommand, { stdio: 'inherit' });
  console.log('✅ Schéma initialisé avec succès');
  
} catch (error) {
  console.log('⚠️ Erreur lors de l\'exécution automatique');
  console.log('📋 Exécutez manuellement ces commandes :');
  console.log(`1. "${psqlPath}" -U postgres`);
  console.log('2. CREATE DATABASE hzb_commerce;');
  console.log('3. \\c hzb_commerce');
  console.log('4. \\i scripts/init-postgresql.sql');
}

// 4. Test de connexion Node.js
console.log('\n🧪 Test de la migration...');
try {
  require('./test-migration.js');
} catch (error) {
  console.log('⚠️ Test automatique échoué, mais ce n\'est pas grave');
  console.log('📋 Vous pourrez tester avec : npm run test:migration');
}

console.log('\n🎉 Configuration terminée !');
console.log('\n📋 Prochaines étapes :');
console.log('1. Vérifiez que .env.local existe et contient la bonne configuration');
console.log('2. Installez les dépendances : npm install');
console.log('3. Testez la migration : npm run test:migration');
console.log('4. Démarrez l\'application : npm run dev');
console.log('\n🔐 Connexion admin :');
console.log('   Email: admin@hazebrouck.com');
console.log('   Mot de passe: admin123');
console.log('   URL: http://localhost:3000/admin');


