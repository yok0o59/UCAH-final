import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/postgresql"

export async function GET() {
  try {
    console.log("🔍 Récupération de la configuration du site...")

    const result = await query(
      "SELECT key, value FROM site_config ORDER BY key"
    )

    console.log(`✅ ${result.rows.length} paramètres récupérés`)

    // Transformer en objet simple
    const config = result.rows.reduce((acc: any, row: any) => {
      acc[row.key] = row.value
      return acc
    }, {})

    return NextResponse.json(config)
  } catch (error) {
    console.error("❌ Erreur lors de la récupération de la configuration:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la récupération de la configuration" 
    }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    console.log("🔄 Mise à jour de la configuration:", Object.keys(data))

    // Mettre à jour chaque paramètre
    const updatePromises = Object.entries(data).map(([key, value]) => 
      query(
        `INSERT INTO site_config (key, value, updated_at)
         VALUES ($1, $2, NOW())
         ON CONFLICT (key) 
         DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
        [key, value]
      )
    )

    await Promise.all(updatePromises)

    console.log("✅ Configuration mise à jour")

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("❌ Erreur lors de la mise à jour de la configuration:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la mise à jour" 
    }, { status: 500 })
  }
}
