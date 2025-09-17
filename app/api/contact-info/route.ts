import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/postgresql"

export async function GET() {
  try {
    console.log('🔍 Récupération des informations de contact...')

    const result = await query(
      "SELECT key, value FROM site_config WHERE key LIKE 'contact_%' ORDER BY key",
      []
    )

    const contactInfo: any = {
      address: "Place du Général de Gaulle\n59190 Hazebrouck\nFrance",
      phone: "03 01 02 03 04 05",
      email: "contact@ucah.fr",
      hours_monday_friday: "9h00 - 17h00",
      hours_saturday: "9h00 - 12h00",
      hours_sunday: "Fermé",
      description: "Nous sommes là pour vous aider. N'hésitez pas à nous contacter pour toute question ou demande d'information."
    }

    // Remplir avec les données de la base si elles existent
    result.rows.forEach(row => {
      const key = row.key.replace('contact_', '')
      contactInfo[key] = row.value
    })

    console.log(`✅ Informations de contact récupérées`)
    return NextResponse.json(contactInfo)

  } catch (error) {
    console.error("❌ Erreur lors de la récupération des informations de contact:", error)
    return NextResponse.json(
      { error: "Erreur lors de la récupération des informations de contact" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const contactInfo = await request.json()
    
    console.log('💾 Mise à jour des informations de contact...')

    // Mettre à jour chaque champ de contact
    const contactFields = [
      'address', 'phone', 'email', 'hours_monday_friday', 
      'hours_saturday', 'hours_sunday', 'description'
    ]

    for (const field of contactFields) {
      if (contactInfo[field] !== undefined) {
        await query(
          `INSERT INTO site_config (key, value) 
           VALUES ($1, $2) 
           ON CONFLICT (key) 
           DO UPDATE SET value = EXCLUDED.value`,
          [`contact_${field}`, contactInfo[field]]
        )
      }
    }

    console.log('✅ Informations de contact mises à jour')
    return NextResponse.json({ success: true })

  } catch (error) {
    console.error("❌ Erreur lors de la mise à jour des informations de contact:", error)
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour des informations de contact" },
      { status: 500 }
    )
  }
}