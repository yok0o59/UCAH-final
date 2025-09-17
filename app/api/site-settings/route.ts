import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/postgresql"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')

    console.log("🔍 Récupération des paramètres du site...")

    let queryText = "SELECT * FROM site_settings WHERE is_active = true"
    const queryParams: any[] = []

    if (category) {
      queryText += " AND category = $1"
      queryParams.push(category)
    }

    queryText += " ORDER BY category, key"

    const result = await query(queryText, queryParams)

    console.log(`✅ ${result.rows.length} paramètres récupérés`)

    // Organiser par catégorie
    const settings = result.rows.reduce((acc: any, row: any) => {
      if (!acc[row.category]) {
        acc[row.category] = {}
      }
      acc[row.category][row.key] = {
        id: row.id,
        value: row.value,
        label: row.label,
        type: row.type,
        updated_at: row.updated_at
      }
      return acc
    }, {})

    return NextResponse.json(category ? settings[category] || {} : settings)
  } catch (error) {
    console.error("❌ Erreur lors de la récupération des paramètres:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la récupération des paramètres" 
    }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { category, updates } = data // { key: value, key2: value2, ... }

    console.log(`🔄 Mise à jour des paramètres ${category}:`, Object.keys(updates))

    const updatePromises = Object.entries(updates).map(([key, value]) => 
      query(
        `UPDATE site_settings 
         SET value = $1, updated_at = NOW()
         WHERE category = $2 AND key = $3
         RETURNING *`,
        [value, category, key]
      )
    )

    await Promise.all(updatePromises)

    console.log(`✅ Paramètres ${category} mis à jour`)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("❌ Erreur lors de la mise à jour des paramètres:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la mise à jour" 
    }, { status: 500 })
  }
}
