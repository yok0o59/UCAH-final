import { NextResponse } from "next/server"
import { pagesQueries } from "@/lib/postgresql"

export async function GET() {
  try {
    console.log('🔍 API: Récupération des pages depuis PostgreSQL...')
    
    const result = await pagesQueries.getAll()
    const pages = result.rows
    
    console.log(`✅ API: ${pages.length} pages récupérées`)
    
    return NextResponse.json(pages)
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const pageData = await request.json()
    console.log('📝 API: Création d\'une nouvelle page...')
    
    const result = await pagesQueries.create(pageData)
    const page = result.rows[0]
    
    console.log('✅ API: Page créée:', page?.title)
    
    return NextResponse.json(page)
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}


