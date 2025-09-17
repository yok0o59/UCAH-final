"use client"
import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import Papa from "papaparse"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, FileText, CheckCircle, XCircle, AlertTriangle, Users, Loader2 } from "lucide-react"

interface ContactData {
  [key: string]: string
}

interface ProcessedContact {
  name: string
  email: string
  phone: string
  address: string
  website?: string
  category: string
  isComplete: boolean
  isDuplicate: boolean
  originalData: ContactData
}

interface CSVImportContactsProps {
  onDataParsed: (data: ProcessedContact[], options: ImportOptions) => void
}

interface ImportOptions {
  includeIncomplete: boolean
  skipDuplicates: boolean
  defaultCategory: string
}

interface ImportStats {
  total: number
  processed: number
  success: number
  errors: number
  duplicates: number
  incomplete: number
}

const defaultCategories = [
  "Services",
  "Alimentation",
  "Mode",
  "Fleuriste",
  "Culture",
  "Santé",
  "Restauration",
  "Beauté",
  "Artisanat",
]

export default function CSVImportContacts({ onDataParsed }: CSVImportContactsProps) {
  const [csvData, setCsvData] = useState<ContactData[]>([])
  const [processedData, setProcessedData] = useState<ProcessedContact[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [importOptions, setImportOptions] = useState<ImportOptions>({
    includeIncomplete: false,
    skipDuplicates: true,
    defaultCategory: "Services",
  })
  const [importStats, setImportStats] = useState<ImportStats>({
    total: 0,
    processed: 0,
    success: 0,
    errors: 0,
    duplicates: 0,
    incomplete: 0,
  })
  const [isImporting, setIsImporting] = useState(false)

  // Fonction pour nettoyer et extraire les données des contacts Google
  const processContactData = useCallback(
    (rawData: ContactData[]): ProcessedContact[] => {
      const existingEmails = new Set<string>()
      const existingNames = new Set<string>()

      return rawData
        .map((row) => {
          // Extraction du nom
          let name = ""
          if (row["Organization Name"]) {
            name = row["Organization Name"].trim()
          } else if (row["File As"]) {
            name = row["File As"].trim()
          } else {
            const firstName = row["First Name"] || ""
            const lastName = row["Last Name"] || ""
            name = `${firstName} ${lastName}`.trim()
          }

          // Extraction de l'email (prendre le premier email valide)
          let email = ""
          const email1 = row["E-mail 1 - Value"]
          const email2 = row["E-mail 2 - Value"]
          const email3 = row["E-mail 3 - Value"]

          if (email1 && email1.includes("@")) {
            email = email1.split(":::")[0].trim()
          } else if (email2 && email2.includes("@")) {
            email = email2.split(":::")[0].trim()
          } else if (email3 && email3.includes("@")) {
            email = email3.split(":::")[0].trim()
          }

          // Extraction du téléphone
          let phone = ""
          const phone1 = row["Phone 1 - Value"]
          const phone2 = row["Phone 2 - Value"]

          if (phone1) {
            phone = phone1.trim()
          } else if (phone2) {
            phone = phone2.trim()
          }

          // Extraction de l'adresse
          let address = ""
          if (row["Address 1 - Formatted"]) {
            address = row["Address 1 - Formatted"].replace(/\n/g, ", ").trim()
          } else if (row["Address 1 - Street"] && row["Address 1 - City"]) {
            const street = row["Address 1 - Street"] || ""
            const city = row["Address 1 - City"] || ""
            const postalCode = row["Address 1 - Postal Code"] || ""
            address = `${street}, ${city} ${postalCode}`.trim()
          }

          // Extraction du site web
          const website = row["Website 1 - Value"] || ""

          // Déterminer la catégorie basée sur le nom ou l'organisation
          let category = importOptions.defaultCategory
          const orgName = (row["Organization Name"] || "").toLowerCase()
          const notes = (row["Notes"] || "").toLowerCase()

          if (orgName.includes("pharmacie") || notes.includes("pharmacie")) {
            category = "Santé"
          } else if (orgName.includes("restaurant") || orgName.includes("café") || notes.includes("restaurant")) {
            category = "Restauration"
          } else if (orgName.includes("coiffeur") || orgName.includes("beauté") || notes.includes("coiffeur")) {
            category = "Beauté"
          } else if (
            orgName.includes("boulangerie") ||
            orgName.includes("alimentation") ||
            notes.includes("boulangerie")
          ) {
            category = "Alimentation"
          } else if (orgName.includes("fleur") || notes.includes("fleur")) {
            category = "Fleuriste"
          } else if (orgName.includes("mode") || orgName.includes("vêtement") || notes.includes("mode")) {
            category = "Mode"
          }

          // Vérifier si les données sont complètes
          const isComplete = !!(name && email && phone && address)

          // Vérifier les doublons
          const emailLower = email.toLowerCase()
          const nameLower = name.toLowerCase()
          const isDuplicate = existingEmails.has(emailLower) || existingNames.has(nameLower)

          if (email) existingEmails.add(emailLower)
          if (name) existingNames.add(nameLower)

          return {
            name: name || "Nom non spécifié",
            email: email || `contact${Date.now()}@example.com`,
            phone: phone || "Téléphone non spécifié",
            address: address || "Adresse non spécifiée",
            website: website || undefined,
            category,
            isComplete,
            isDuplicate,
            originalData: row,
          }
        })
        .filter((contact) => contact.name !== "Nom non spécifié" || contact.email.includes("@"))
    },
    [importOptions.defaultCategory],
  )

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      setIsProcessing(true)
      setError(null)

      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        encoding: "UTF-8",
        complete: (results) => {
          if (results.errors.length > 0) {
            setError("Erreur lors de la lecture du fichier CSV.")
            setIsProcessing(false)
            return
          }

          const rawData = results.data as ContactData[]
          setCsvData(rawData)

          const processed = processContactData(rawData)
          setProcessedData(processed)

          // Calculer les statistiques
          const stats = {
            total: processed.length,
            processed: 0,
            success: 0,
            errors: 0,
            duplicates: processed.filter((c) => c.isDuplicate).length,
            incomplete: processed.filter((c) => !c.isComplete).length,
          }
          setImportStats(stats)
          setIsProcessing(false)
        },
        error: () => {
          setError("Impossible de lire le fichier CSV.")
          setIsProcessing(false)
        },
      })
    },
    [processContactData],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
      "application/vnd.ms-excel": [".csv"],
    },
    multiple: false,
  })

  const handleImport = async () => {
    setIsImporting(true)

    // Filtrer les données selon les options
    let dataToImport = processedData

    if (importOptions.skipDuplicates) {
      dataToImport = dataToImport.filter((c) => !c.isDuplicate)
    }

    if (!importOptions.includeIncomplete) {
      dataToImport = dataToImport.filter((c) => c.isComplete)
    }

    // Simuler la progression et appeler la fonction de callback
    const totalToImport = dataToImport.length
    setImportStats((prev) => ({ ...prev, total: totalToImport, processed: 0 }))

    // Appeler la fonction de callback avec les données filtrées
    await onDataParsed(dataToImport, importOptions)

    setIsImporting(false)
  }

  const getFilteredCount = () => {
    let count = processedData.length
    if (importOptions.skipDuplicates) {
      count -= importStats.duplicates
    }
    if (!importOptions.includeIncomplete) {
      count -= importStats.incomplete
    }
    return Math.max(0, count)
  }

  return (
    <div className="space-y-6">
      {/* Zone de drop */}
      <Card>
        <CardContent className="p-6">
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive ? "border-emerald-500 bg-emerald-50" : "border-gray-300 hover:border-emerald-400"
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            {isDragActive ? (
              <p className="text-emerald-600">Déposez le fichier CSV ici...</p>
            ) : (
              <div>
                <p className="text-gray-600 mb-2">
                  Glissez-déposez votre fichier CSV Google Contacts ici, ou cliquez pour sélectionner
                </p>
                <p className="text-sm text-gray-500">Formats supportés : CSV exporté depuis Google Contacts</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Erreur */}
      {error && (
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Traitement en cours */}
      {isProcessing && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Analyse du fichier CSV en cours...</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Aperçu et options */}
      {processedData.length > 0 && !isProcessing && (
        <div className="space-y-4">
          {/* Statistiques */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>Aperçu des données ({processedData.length} contacts trouvés)</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{processedData.length}</div>
                  <div className="text-sm text-gray-500">Total</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {processedData.filter((c) => c.isComplete).length}
                  </div>
                  <div className="text-sm text-gray-500">Complets</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{importStats.incomplete}</div>
                  <div className="text-sm text-gray-500">Incomplets</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{importStats.duplicates}</div>
                  <div className="text-sm text-gray-500">Doublons</div>
                </div>
              </div>

              {/* Options d'import */}
              <div className="space-y-4 border-t pt-4">
                <h4 className="font-semibold">Options d'import</h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="includeIncomplete"
                      checked={importOptions.includeIncomplete}
                      onCheckedChange={(checked) =>
                        setImportOptions((prev) => ({ ...prev, includeIncomplete: !!checked }))
                      }
                    />
                    <Label htmlFor="includeIncomplete">
                      Inclure les contacts avec infos manquantes ({importStats.incomplete})
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="skipDuplicates"
                      checked={importOptions.skipDuplicates}
                      onCheckedChange={(checked) =>
                        setImportOptions((prev) => ({ ...prev, skipDuplicates: !!checked }))
                      }
                    />
                    <Label htmlFor="skipDuplicates">Ignorer les doublons ({importStats.duplicates})</Label>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Label htmlFor="defaultCategory">Catégorie par défaut :</Label>
                  <Select
                    value={importOptions.defaultCategory}
                    onValueChange={(value) => setImportOptions((prev) => ({ ...prev, defaultCategory: value }))}
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {defaultCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Alert>
                  <Users className="h-4 w-4" />
                  <AlertDescription>
                    <strong>{getFilteredCount()} contacts</strong> seront importés avec les options actuelles.
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>

          {/* Aperçu des premiers contacts */}
          <Card>
            <CardHeader>
              <CardTitle>Aperçu des contacts (5 premiers)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {processedData.slice(0, 5).map((contact, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{contact.name}</div>
                      <div className="text-sm text-gray-500">
                        {contact.email} • {contact.phone}
                      </div>
                      <div className="text-xs text-gray-400">{contact.address}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{contact.category}</Badge>
                      {!contact.isComplete && (
                        <Badge variant="secondary">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          Incomplet
                        </Badge>
                      )}
                      {contact.isDuplicate && (
                        <Badge variant="destructive">
                          <XCircle className="w-3 h-3 mr-1" />
                          Doublon
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Bouton d'import */}
          <div className="flex justify-end">
            <Button
              onClick={handleImport}
              disabled={isImporting || getFilteredCount() === 0}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              {isImporting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Import en cours...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Importer {getFilteredCount()} contact(s)
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
