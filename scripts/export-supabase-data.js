#!/usr/bin/env node

const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')

// Configuration Supabase depuis .env.local
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

console.log('🔧 Configuration Supabase:')
console.log('URL:', supabaseUrl)
console.log('Service Key:', supabaseServiceKey ? '✓ Présente' : '❌ Manquante')

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Variables d\'environnement Supabase manquantes!')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function exportTable(tableName) {
  console.log(`\n📊 Export de la table "${tableName}"...`)
  
  try {
    const { data, error } = await supabase
      .from(tableName)
      .select('*')
    
    if (error) {
      console.error(`❌ Erreur pour ${tableName}:`, error)
      return null
    }
    
    console.log(`✅ ${tableName}: ${data?.length || 0} enregistrements`)
    return data
  } catch (err) {
    console.error(`❌ Exception pour ${tableName}:`, err.message)
    return null
  }
}

async function main() {
  console.log('🚀 Début de l\'export des données Supabase...\n')
  
  const tables = ['commercants', 'pages', 'site_config', 'users']
  const exportedData = {}
  
  for (const table of tables) {
    const data = await exportTable(table)
    if (data !== null) {
      exportedData[table] = data
    }
  }
  
  // Sauvegarde dans un fichier JSON
  const exportFile = 'supabase-export.json'
  const exportData = {
    timestamp: new Date().toISOString(),
    tables: exportedData
  }
  
  fs.writeFileSync(exportFile, JSON.stringify(exportData, null, 2))
  
  console.log(`\n🎉 Export terminé!`)
  console.log(`📁 Fichier: ${exportFile}`)
  console.log(`📊 Résumé:`)
  
  let totalRecords = 0
  Object.keys(exportedData).forEach(table => {
    const count = exportedData[table]?.length || 0
    console.log(`   - ${table}: ${count} enregistrements`)
    totalRecords += count
  })
  
  console.log(`📈 Total: ${totalRecords} enregistrements exportés`)
  
  if (totalRecords === 0) {
    console.log('\n⚠️  Aucune donnée exportée. Vérifiez la connexion Supabase.')
  }
}

main().catch(console.error)