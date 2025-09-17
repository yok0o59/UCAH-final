import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/postgresql"

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params
    const { id } = resolvedParams
    const data = await request.json()
    const { is_read } = data

    console.log(`📧 Mise à jour du message ${id}: is_read = ${is_read}`)

    const result = await query(
      `UPDATE contact_messages 
       SET is_read = $1, updated_at = NOW()
       WHERE id = $2
       RETURNING *`,
      [is_read, id]
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Message non trouvé" }, { status: 404 })
    }

    console.log(`✅ Message ${id} mis à jour`)

    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error("❌ Erreur lors de la mise à jour du message:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la mise à jour" 
    }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params
    const { id } = resolvedParams

    console.log(`🗑️ Suppression du message ${id}`)

    const result = await query(
      `DELETE FROM contact_messages WHERE id = $1 RETURNING id`,
      [id]
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Message non trouvé" }, { status: 404 })
    }

    console.log(`✅ Message ${id} supprimé`)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("❌ Erreur lors de la suppression du message:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la suppression" 
    }, { status: 500 })
  }
}
