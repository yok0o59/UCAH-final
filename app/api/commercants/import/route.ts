import { NextResponse } from "next/server"
import { commercantsQueries } from "@/lib/postgresql"
import { parse } from "csv-parse/sync"
import { v4 as uuidv4 } from "uuid"

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const csvString = buffer.toString("utf-8")

    console.log(`📁 Import CSV: ${file.name} ${buffer.length} bytes`)

    // Parser le CSV avec csv-parse (gère les enregistrements multi-lignes)
    const records = parse(csvString, {
      columns: true,
      skip_empty_lines: true,
      relax_column_count: true, // Permet des colonnes manquantes
      trim: true
    })

    console.log(`📊 ${records.length} enregistrements parsés depuis le CSV`)

    const importedCommercants = []
    const skippedCommercants = []
    const errors = []

    for (const record of records) {
      try {
        const email = record["E-mail 1 - Value"] || record["E-mail 2 - Value"] || record["E-mail 3 - Value"]
        const nom = record["Organization Name"] || `${record["First Name"]} ${record["Last Name"]}`.trim()

        if (!email || !nom) {
          skippedCommercants.push({ record, reason: "Missing email or name" })
          continue
        }

        // Check for duplicate by email
        const existingCommercant = await commercantsQueries.getByEmail(email)
        if (existingCommercant.rows.length > 0) {
          skippedCommercants.push({ record, reason: "Duplicate email" })
          continue
        }

        // Gestion des photos - plusieurs sources possibles
        let imageUrl = null
        if (record["Photo"] && record["Photo"].trim()) {
          imageUrl = record["Photo"].trim()
        } else if (record["Photo 1 - Value"] && record["Photo 1 - Value"].trim()) {
          imageUrl = record["Photo 1 - Value"].trim()
        } else if (record["Photo 2 - Value"] && record["Photo 2 - Value"].trim()) {
          imageUrl = record["Photo 2 - Value"].trim()
        }

        // Filtrer les téléphones pour ne garder que ceux avec le label "Work"
        let telephone = null
        if (record["Phone 1 - Label"] === "Work" && record["Phone 1 - Value"]) {
          telephone = record["Phone 1 - Value"]
        } else if (record["Phone 2 - Label"] === "Work" && record["Phone 2 - Value"]) {
          telephone = record["Phone 2 - Value"]
        } else if (record["Phone 3 - Label"] === "Work" && record["Phone 3 - Value"]) {
          telephone = record["Phone 3 - Value"]
        }

        const newCommercant = {
          id: uuidv4(),
          nom: nom,
          description: record["Notes"] || null,
          adresse: record["Address 1 - Formatted"] || null,
          telephone: telephone, // Seulement les téléphones "Work"
          email: email, // Garder l'email pour la détection de doublons mais ne pas l'afficher
          site_web: record["Website 1 - Value"] || null,
          image_url: imageUrl, // Photo importée depuis le CSV
          categories: [record["File As"] || "Services"], // Utiliser "File As" comme catégorie
          horaires: null, // Not in Google Contacts CSV by default
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }

        await commercantsQueries.insert(newCommercant)
        importedCommercants.push(newCommercant)
        
        // Log des photos importées
        if (imageUrl) {
          console.log(`📸 Photo importée pour ${nom}: ${imageUrl}`)
        }
      } catch (err: any) {
        console.error("Error processing record:", record, err)
        errors.push({ record, error: err.message })
      }
    }

    // Compter les photos importées
    const photosImported = importedCommercants.filter(c => c.image_url).length
    
    console.log(`🎉 ${importedCommercants.length} commerçants importés avec succès`)
    console.log(`📸 ${photosImported} photos importées`)

    return NextResponse.json({
      success: true,
      importedCount: importedCommercants.length,
      skippedCount: skippedCommercants.length,
      errorCount: errors.length,
      photosImported: photosImported,
      skippedDetails: skippedCommercants,
      errorDetails: errors,
    })
  } catch (error) {
    console.error("CSV Import API error:", error)
    return NextResponse.json({ error: "Internal server error during CSV import" }, { status: 500 })
  }
}