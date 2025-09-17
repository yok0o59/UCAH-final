import { NextResponse } from "next/server"
import { commercantsQueries } from "@/lib/postgresql"

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id
    const body = await request.json()

    console.log(`🔧 Mise à jour commerçant ${id}:`, body)

    // Mettre à jour le commerçant
    const result = await commercantsQueries.update(id, body)

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Commerçant non trouvé" }, { status: 404 })
    }

    console.log(`✅ Commerçant ${id} mis à jour avec succès`)

    return NextResponse.json({
      success: true,
      commercant: result.rows[0]
    })

  } catch (error) {
    console.error("Erreur mise à jour commerçant:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la mise à jour du commerçant",
      details: error instanceof Error ? error.message : 'Erreur inconnue'
    }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id

    console.log(`🗑️ Suppression commerçant ${id}`)

    // Supprimer le commerçant
    const result = await commercantsQueries.delete(id)

    if (result.rowCount === 0) {
      return NextResponse.json({ error: "Commerçant non trouvé" }, { status: 404 })
    }

    console.log(`✅ Commerçant ${id} supprimé avec succès`)

    return NextResponse.json({
      success: true,
      message: "Commerçant supprimé avec succès"
    })

  } catch (error) {
    console.error("Erreur suppression commerçant:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la suppression du commerçant",
      details: error instanceof Error ? error.message : 'Erreur inconnue'
    }, { status: 500 })
  }
}


