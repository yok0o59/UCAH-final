import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/postgresql"

export async function GET() {
  try {
    console.log("🔍 API: Récupération du contenu de la page d'accueil...")
    
    const result = await query(
      "SELECT * FROM homepage_content WHERE is_active = true ORDER BY order_index ASC"
    )
    
    console.log("✅ API: Contenu récupéré:", result.rows.length, "sections")
    
    // Transformer les données pour correspondre à la structure attendue par le composant
    const transformedSections = result.rows.map((row: any) => ({
      id: row.id,
      type: row.section, // section devient type
      order: row.order_index, // order_index devient order
      content: {
        title: row.title,
        subtitle: row.subtitle,
        text: row.content,
        imageUrl: row.image_url,
        ctaText: row.button_text,
        ctaLink: row.button_url,
        buttonText: row.button_text,
        buttonLink: row.button_url
      },
      is_active: row.is_active
    }))
    
    return NextResponse.json(transformedSections)
  } catch (error) {
    console.error("❌ API Error:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération du contenu" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, type, order, content, is_active } = data
    
    console.log("🔍 API: Mise à jour de la section:", type)
    
    // Extraire les données du content
    const { title, subtitle, text, imageUrl, ctaText, ctaLink, buttonText, buttonLink } = content || {}
    
    const result = await query(
      `UPDATE homepage_content 
       SET section = $1, title = $2, subtitle = $3, content = $4, image_url = $5, 
           button_text = $6, button_url = $7, order_index = $8, is_active = $9, updated_at = NOW()
       WHERE id = $10
       RETURNING *`,
      [type, title, subtitle, text, imageUrl, ctaText || buttonText, ctaLink || buttonLink, order, is_active, id]
    )
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Section non trouvée" }, { status: 404 })
    }
    
    console.log("✅ API: Section mise à jour:", type)
    
    // Retourner la structure transformée
    const row = result.rows[0]
    const transformedSection = {
      id: row.id,
      type: row.section,
      order: row.order_index,
      content: {
        title: row.title,
        subtitle: row.subtitle,
        text: row.content,
        imageUrl: row.image_url,
        ctaText: row.button_text,
        ctaLink: row.button_url,
        buttonText: row.button_text,
        buttonLink: row.button_url
      },
      is_active: row.is_active
    }
    
    return NextResponse.json(transformedSection)
  } catch (error) {
    console.error("❌ API Error:", error)
    return NextResponse.json({ error: "Erreur lors de la mise à jour" }, { status: 500 })
  }
}
