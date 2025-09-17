import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/postgresql"

export async function GET() {
  try {
    console.log("🔍 API v2: Récupération des sections homepage...")

    const result = await query(
      "SELECT * FROM homepage_sections WHERE is_active = true ORDER BY section_order ASC"
    )

    console.log("✅ API v2: Sections récupérées:", result.rows.length)

    return NextResponse.json(result.rows)
  } catch (error) {
    console.error("❌ API v2 Error:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des sections" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, content, section_order, is_active } = data

    console.log("🔍 API v2: Mise à jour de la section:", id)

    const result = await query(
      `UPDATE homepage_sections
       SET content = $1, section_order = $2, is_active = $3, updated_at = NOW()
       WHERE id = $4
       RETURNING *`,
      [JSON.stringify(content), section_order, is_active, id]
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Section non trouvée" }, { status: 404 })
    }

    console.log("✅ API v2: Section mise à jour:", id)

    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error("❌ API v2 Error:", error)
    return NextResponse.json({ error: "Erreur lors de la mise à jour" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { section_key, section_name, section_order, content, is_active = true } = data

    console.log("🔍 API v2: Création de la section:", section_key)

    const result = await query(
      `INSERT INTO homepage_sections (section_key, section_name, section_order, content, is_active)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [section_key, section_name, section_order, JSON.stringify(content), is_active]
    )

    console.log("✅ API v2: Section créée:", section_key)

    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error("❌ API v2 Error:", error)
    return NextResponse.json({ error: "Erreur lors de la création" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const url = new URL(request.url)
    const id = url.searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: "ID manquant" }, { status: 400 })
    }

    console.log("🔍 API v2: Suppression de la section:", id)

    const result = await query(
      "DELETE FROM homepage_sections WHERE id = $1 RETURNING *",
      [id]
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Section non trouvée" }, { status: 404 })
    }

    console.log("✅ API v2: Section supprimée:", id)

    return NextResponse.json({ success: true, deleted: result.rows[0] })
  } catch (error) {
    console.error("❌ API v2 Error:", error)
    return NextResponse.json({ error: "Erreur lors de la suppression" }, { status: 500 })
  }
}


