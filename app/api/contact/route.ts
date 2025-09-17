import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/postgresql"

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { nom, email, telephone, sujet, message } = data

    // Validation des données
    if (!nom || !email || !sujet || !message) {
      return NextResponse.json({ 
        error: "Tous les champs obligatoires doivent être remplis" 
      }, { status: 400 })
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ 
        error: "Adresse email invalide" 
      }, { status: 400 })
    }

    console.log("📧 Nouveau message de contact de:", email)

    const result = await query(
      `INSERT INTO contact_messages (nom, email, telephone, sujet, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, created_at`,
      [nom, email, telephone || null, sujet, message]
    )

    console.log("✅ Message de contact enregistré:", result.rows[0].id)

    return NextResponse.json({ 
      success: true,
      message: "Votre message a été envoyé avec succès !",
      id: result.rows[0].id
    })
  } catch (error) {
    console.error("❌ Erreur lors de l'envoi du message:", error)
    return NextResponse.json({ 
      error: "Erreur lors de l'envoi du message" 
    }, { status: 500 })
  }
}

export async function GET() {
  try {
    console.log("📋 Récupération des messages de contact...")

    const result = await query(
      `SELECT id, nom, email, telephone, sujet, message, is_read, created_at, updated_at
       FROM contact_messages 
       ORDER BY created_at DESC`
    )

    console.log(`✅ ${result.rows.length} messages récupérés`)

    return NextResponse.json(result.rows)
  } catch (error) {
    console.error("❌ Erreur lors de la récupération des messages:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la récupération des messages" 
    }, { status: 500 })
  }
}
