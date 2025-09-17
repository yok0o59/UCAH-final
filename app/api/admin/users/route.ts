import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/postgresql"
import { createUser } from "@/lib/auth-system"

export async function GET() {
  try {
    console.log("🔍 Récupération des utilisateurs...")

    const result = await query(
      `SELECT id, email, full_name, role, is_active, created_at, updated_at, last_login
       FROM users 
       ORDER BY created_at DESC`
    )

    console.log(`✅ ${result.rows.length} utilisateurs récupérés`)

    return NextResponse.json(result.rows)
  } catch (error) {
    console.error("❌ Erreur lors de la récupération des utilisateurs:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la récupération des utilisateurs" 
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { email, password, full_name, role = 'admin', is_active = true } = data

    // Validation des données
    if (!email || !password || !full_name) {
      return NextResponse.json({ 
        error: "Email, mot de passe et nom complet sont requis" 
      }, { status: 400 })
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ 
        error: "Adresse email invalide" 
      }, { status: 400 })
    }

    console.log("👤 Création d'un nouvel utilisateur:", email)

    const result = await createUser({ email, password, full_name, role, is_active })

    if (!result.success) {
      return NextResponse.json({ 
        error: result.error 
      }, { status: 400 })
    }

    return NextResponse.json({ 
      success: true,
      user: result.user
    })
  } catch (error) {
    console.error("❌ Erreur lors de la création de l'utilisateur:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la création de l'utilisateur" 
    }, { status: 500 })
  }
}