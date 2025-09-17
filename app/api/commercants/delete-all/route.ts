import { NextResponse } from "next/server"
import { query } from "@/lib/postgresql"

export async function DELETE() {
  try {
    console.log('🗑️ Suppression de tous les commerçants...')
    
    // Supprimer tous les commerçants
    const result = await query('DELETE FROM commercants')
    
    console.log(`✅ ${result.rowCount} commerçants supprimés`)
    
    return NextResponse.json({
      success: true,
      deleted: result.rowCount || 0,
      message: `${result.rowCount || 0} commerçants supprimés avec succès`
    })
    
  } catch (error) {
    console.error("Erreur suppression tous commerçants:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la suppression de tous les commerçants",
      details: error instanceof Error ? error.message : 'Erreur inconnue'
    }, { status: 500 })
  }
}
