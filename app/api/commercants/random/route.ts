import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/postgresql"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10')

    console.log(`🔍 API: Récupération de ${limit} commerçants aléatoires...`)

    const result = await query(
      `SELECT * FROM commercants 
       WHERE statut = 'active' 
       ORDER BY RANDOM() 
       LIMIT $1`,
      [limit]
    )

    console.log(`✅ API: ${result.rows.length} commerçants aléatoires récupérés`)

    return NextResponse.json(result.rows)
  } catch (error) {
    console.error("❌ API Error:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des commerçants" }, { status: 500 })
  }
}
