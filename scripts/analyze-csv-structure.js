// Analyser la structure du fichier CSV fourni
const csvUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/contacts-tixFU25X7CB25zZcBTqdlwPrSEtU5m.csv"

async function analyzeCsvStructure() {
  try {
    console.log("Récupération du fichier CSV...")
    const response = await fetch(csvUrl)
    const csvText = await response.text()

    console.log("Taille du fichier:", csvText.length, "caractères")

    // Analyser les premières lignes
    const lines = csvText.split("\n")
    console.log("Nombre de lignes:", lines.length)

    // En-têtes
    const headers = lines[0].split(",").map((h) => h.replace(/"/g, "").trim())
    console.log("En-têtes trouvés:", headers.length)
    console.log("Premiers en-têtes:", headers.slice(0, 10))

    // Analyser quelques lignes de données
    console.log("\n--- Analyse des données ---")
    for (let i = 1; i <= Math.min(5, lines.length - 1); i++) {
      const row = lines[i].split(",")
      console.log(`Ligne ${i}:`)
      console.log("- Organization Name:", row[headers.indexOf("Organization Name")] || "N/A")
      console.log("- E-mail 1 - Value:", row[headers.indexOf("E-mail 1 - Value")] || "N/A")
      console.log("- Phone 1 - Value:", row[headers.indexOf("Phone 1 - Value")] || "N/A")
      console.log("- Address 1 - Formatted:", row[headers.indexOf("Address 1 - Formatted")] || "N/A")
      console.log("---")
    }

    // Mapping suggéré
    console.log("\n--- Mapping suggéré ---")
    const mapping = {
      name: "Organization Name",
      email: "E-mail 1 - Value",
      phone: "Phone 1 - Value",
      address: "Address 1 - Formatted",
      website: "Website 1 - Value",
      description: "Notes",
    }

    console.log("Mapping recommandé:", mapping)
  } catch (error) {
    console.error("Erreur lors de l'analyse:", error)
  }
}

analyzeCsvStructure()
