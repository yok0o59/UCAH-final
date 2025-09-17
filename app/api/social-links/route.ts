import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/postgresql"

export async function GET() {
  try {
    console.log('🔍 Récupération des liens sociaux...')
    
    const result = await query(`
      SELECT key, value FROM site_config 
      WHERE key LIKE 'social_%' 
      ORDER BY key
    `)
    
    const socialLinks = {}
    result.rows.forEach(row => {
      socialLinks[row.key] = row.value
    })
    
    console.log(`✅ ${result.rows.length} liens sociaux récupérés`)
    return NextResponse.json(socialLinks)
  } catch (error) {
    console.error("Erreur récupération liens sociaux:", error)
    return NextResponse.json({ error: "Erreur interne du serveur" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const socialData = await request.json()
    console.log('📝 Mise à jour des liens sociaux...')
    
    // Mettre à jour chaque lien social
    for (const [key, value] of Object.entries(socialData)) {
      if (key.startsWith('social_')) {
        await query(`
          INSERT INTO site_config (key, value, updated_at)
          VALUES ($1, $2, NOW())
          ON CONFLICT (key) 
          DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
        `, [key, value])
      }
    }
    
    console.log('✅ Liens sociaux mis à jour')
    return NextResponse.json({ message: "Liens sociaux mis à jour avec succès" })
  } catch (error) {
    console.error("Erreur mise à jour liens sociaux:", error)
    return NextResponse.json({ error: "Erreur interne du serveur" }, { status: 500 })
  }
}
