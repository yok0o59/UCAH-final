import { NextRequest, NextResponse } from "next/server"
import { pagesQueries } from "@/lib/postgresql"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    console.log(`🔍 API: Récupération de la page ${id}...`)
    
    const result = await pagesQueries.getById(id)
    const page = result.rows[0]
    
    if (!page) {
      return NextResponse.json({ error: "Page non trouvée" }, { status: 404 })
    }
    
    console.log('✅ API: Page récupérée:', page.title)
    return NextResponse.json(page)
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const pageData = await request.json()
    console.log(`📝 API: Mise à jour de la page ${id}...`)
    
    const result = await pagesQueries.update(id, pageData)
    const page = result.rows[0]
    
    if (!page) {
      return NextResponse.json({ error: "Page non trouvée" }, { status: 404 })
    }
    
    console.log('✅ API: Page mise à jour:', page.title)
    return NextResponse.json(page)
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    console.log(`🗑️ API: Suppression de la page ${id}...`)
    
    const result = await pagesQueries.delete(id)
    
    if (result.rowCount === 0) {
      return NextResponse.json({ error: "Page non trouvée" }, { status: 404 })
    }
    
    console.log('✅ API: Page supprimée')
    return NextResponse.json({ message: "Page supprimée avec succès" })
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}