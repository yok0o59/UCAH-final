import { NextResponse } from "next/server"
import { commercantsQueries } from "@/lib/postgresql"

export async function GET() {
  try {
    console.log('🔍 API: Récupération des commerçants depuis PostgreSQL...')
    
    const result = await commercantsQueries.getAll()
    const commercants = result.rows
    
    console.log(`✅ API: ${commercants.length} commerçants récupérés`)

    // Masquer les descriptions d'import automatique
    const cleanedCommercants =
      commercants?.map((commercant) => ({
        ...commercant,
        description: commercant.description?.startsWith("Importé") ? null : commercant.description,
      })) || []

    return NextResponse.json(cleanedCommercants)
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
