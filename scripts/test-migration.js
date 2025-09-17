#!/usr/bin/env node

/**
 * Script de test pour vérifier la migration de Supabase vers PostgreSQL
 * Usage: node scripts/test-migration.js
 */

const { Pool } = require('pg');

// Configuration de la base de données
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/hzb_commerce',
});

async function testDatabaseConnection() {
  console.log('🔍 Test de connexion à PostgreSQL...');
  
  try {
    const client = await pool.connect();
    console.log('✅ Connexion PostgreSQL réussie');
    
    // Test des tables
    const tables = ['users', 'commercants', 'pages', 'site_config'];
    
    for (const table of tables) {
      try {
        const result = await client.query(`SELECT COUNT(*) FROM ${table}`);
        console.log(`✅ Table ${table}: ${result.rows[0].count} enregistrements`);
      } catch (error) {
        console.error(`❌ Erreur avec la table ${table}:`, error.message);
      }
    }
    
    // Test de l'utilisateur admin
    try {
      const adminResult = await client.query('SELECT email, role FROM users WHERE role = $1', ['admin']);
      if (adminResult.rows.length > 0) {
        console.log(`✅ Utilisateur admin trouvé: ${adminResult.rows[0].email}`);
      } else {
        console.log('⚠️ Aucun utilisateur admin trouvé');
      }
    } catch (error) {
      console.error('❌ Erreur lors de la vérification de l\'admin:', error.message);
    }
    
    client.release();
    
  } catch (error) {
    console.error('❌ Erreur de connexion PostgreSQL:', error.message);
    console.log('\n💡 Solutions possibles:');
    console.log('1. Vérifiez que PostgreSQL est démarré');
    console.log('2. Vérifiez la variable DATABASE_URL dans .env.local');
    console.log('3. Exécutez: psql -U postgres -d hzb_commerce -f scripts/init-postgresql.sql');
  }
}

async function testAuthSystem() {
  console.log('\n🔐 Test du système d\'authentification...');
  
  try {
    // Test de création d'utilisateur
    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash('testpassword', 12);
    console.log('✅ Hachage de mot de passe fonctionnel');
    
    // Test de vérification de mot de passe
    const isValid = await bcrypt.compare('testpassword', hashedPassword);
    if (isValid) {
      console.log('✅ Vérification de mot de passe fonctionnelle');
    } else {
      console.log('❌ Problème avec la vérification de mot de passe');
    }
    
    // Test JWT
    const { SignJWT, jwtVerify } = require('jose');
    const secret = new TextEncoder().encode('test-secret');
    
    const token = await new SignJWT({ test: 'data' })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('1h')
      .sign(secret);
    
    const { payload } = await jwtVerify(token, secret);
    if (payload.test === 'data') {
      console.log('✅ Génération et vérification JWT fonctionnelles');
    }
    
  } catch (error) {
    console.error('❌ Erreur du système d\'authentification:', error.message);
  }
}

async function main() {
  console.log('🚀 Test de migration Supabase → PostgreSQL\n');
  
  await testDatabaseConnection();
  await testAuthSystem();
  
  console.log('\n✨ Tests terminés');
  console.log('\n📋 Prochaines étapes:');
  console.log('1. Démarrez le serveur: npm run dev');
  console.log('2. Visitez: http://localhost:3000');
  console.log('3. Connectez-vous avec: admin@hazebrouck.com / admin123');
  console.log('4. Accédez à l\'admin: http://localhost:3000/admin');
  
  await pool.end();
}

main().catch(console.error);

