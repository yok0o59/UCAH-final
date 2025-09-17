import { NextRequest, NextResponse } from "next/server"
import { updateUser, deleteUser } from "@/lib/auth-system"

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params
    const { id } = resolvedParams
    const data = await request.json()

    console.log(`🔄 Mise à jour de l'utilisateur ${id}`)

    const result = await updateUser(id, data)

    if (!result.success) {
      return NextResponse.json({ 
        error: result.error 
      }, { status: 400 })
    }

    return NextResponse.json(result.user)
  } catch (error) {
    console.error("❌ Erreur lors de la mise à jour de l'utilisateur:", error)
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

    console.log(`🗑️ Suppression de l'utilisateur ${id}`)

    const result = await deleteUser(id)

    if (!result.success) {
      return NextResponse.json({ 
        error: result.error 
      }, { status: 400 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("❌ Erreur lors de la suppression de l'utilisateur:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la suppression" 
    }, { status: 500 })
  }
}