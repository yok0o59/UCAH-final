"use client"

import type React from "react"
import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import Papa from "papaparse"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, CheckCircle, XCircle, AlertTriangle, FileText, Settings, Play, Pause } from "lucide-react"
import { toast } from "sonner"

interface CSVData {
  [key: string]: string
}

interface ProcessedRow extends CSVData {
  _status: "valid" | "incomplete" | "duplicate" | "error"
  _issues: string[]
  _mappedData?: any
}

interface CSVImportAdvancedProps {
  requiredFields: string[]
  onDataParsed: (data: any[], options: ImportOptions) => Promise<void>
}

interface ImportOptions {
  includeIncomplete: boolean
  skipDuplicates: boolean
  categoryMapping: string
}

const CSVImportAdvanced: React.FC<CSVImportAdvancedProps> = ({ requiredFields, onDataParsed }) => {
  const [csvData, setCsvData] = useState<ProcessedRow[]>([])
  const [originalHeaders, setOriginalHeaders] = useState<string[]>([])
  const [fieldMapping, setFieldMapping] = useState<Record<string, string>>({})
  const [error, setError] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [importProgress, setImportProgress] = useState(0)
  const [importOptions, setImportOptions] = useState<ImportOptions>({
    includeIncomplete: false,
    skipDuplicates: true,
    categoryMapping: "Services",
  })
  const [stats, setStats] = useState({
    total: 0,
    valid: 0,
    incomplete: 0,
    duplicates: 0,
    errors: 0,
  })
  const [currentStep, setCurrentStep] = useState<"upload" | "mapping" | "preview" | "import">("upload")

  // Mapping automatique basé sur le schéma fourni
  const autoMapFields = useCallback((headers: string[]) => {
    const mapping: Record<string, string> = {}

    // Mapping intelligent basé sur le schéma Google Contacts
    const mappingRules = {
      name: ["Organization Name", "File As", "First Name", "Last Name"],
      email: ["E-mail 1 - Value", "E-mail 2 - Value", "E-mail 3 - Value"],
      phone: ["Phone 1 - Value", "Phone 2 - Value"],
      address: ["Address 1 - Formatted", "Address 1 - Street"],
      website: ["Website 1 - Value"],
      description: ["Notes", "Organization Title", "Organization Department"],
      category: ["Labels", "Organization Department"],
    }

    Object.entries(mappingRules).forEach(([field, possibleHeaders]) => {
      const foundHeader = possibleHeaders.find((h) => headers.includes(h))
      if (foundHeader) {
        mapping[field] = foundHeader
      }
    })

    return mapping
  }, [])

  const processRow = useCallback(
    (row: CSVData, index: number, allRows: CSVData[]): ProcessedRow => {
      const issues: string[] = []
      let status: ProcessedRow["_status"] = "valid"

      // Mapper les données selon le mapping défini
      const mappedData: any = {}
      Object.entries(fieldMapping).forEach(([targetField, sourceField]) => {
        if (sourceField && row[sourceField]) {
          let value = row[sourceField].trim()

          // Nettoyage spécifique selon le champ
          if (targetField === "email") {
            // Prendre le premier email si plusieurs sont séparés par :::
            value = value.split(":::")[0].trim()
          } else if (targetField === "phone") {
            // Nettoyer le numéro de téléphone
            value = value.replace(/[^\d\s+\-$$$$]/g, "").trim()
          } else if (targetField === "address") {
            // Nettoyer l'adresse (remplacer \n par des espaces)
            value = value.replace(/\\n/g, ", ").replace(/\n/g, ", ")
          } else if (targetField === "name") {
            // Si c'est vide, essayer de construire à partir d'autres champs
            if (!value && row["First Name"] && row["Last Name"]) {
              value = `${row["First Name"]} ${row["Last Name"]}`.trim()
            }
          }

          mappedData[targetField] = value
        }
      })

      // Vérifier les champs obligatoires
      const missingRequired = requiredFields.filter((field) => !mappedData[field])
      if (missingRequired.length > 0) {
        status = "incomplete"
        issues.push(`Champs manquants: ${missingRequired.join(", ")}`)
      }

      // Vérifier les doublons (basé sur email ou nom)
      const duplicateCheck = mappedData.email || mappedData.name
      if (duplicateCheck) {
        const isDuplicate = allRows.slice(0, index).some((otherRow) => {
          const otherMapped: any = {}
          Object.entries(fieldMapping).forEach(([targetField, sourceField]) => {
            if (sourceField && otherRow[sourceField]) {
              otherMapped[targetField] = otherRow[sourceField].trim()
            }
          })
          return otherMapped.email === mappedData.email || (otherMapped.name === mappedData.name && mappedData.name)
        })

        if (isDuplicate) {
          status = "duplicate"
          issues.push("Doublon détecté")
        }
      }

      // Validation email
      if (mappedData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mappedData.email)) {
        if (status === "valid") status = "incomplete"
        issues.push("Email invalide")
      }

      return {
        ...row,
        _status: status,
        _issues: issues,
        _mappedData: mappedData,
      }
    },
    [fieldMapping, requiredFields],
  )

  const handleParse = useCallback(
    (results: Papa.ParseResult<CSVData>) => {
      if (results.errors.length > 0) {
        setError("Erreur lors de la lecture du fichier CSV.")
        return
      }

      const data = results.data.filter((row) => Object.keys(row).length > 0)
      if (data.length === 0) {
        setError("Le fichier CSV est vide ou ne contient pas de données valides.")
        return
      }

      const headers = Object.keys(data[0])
      setOriginalHeaders(headers)

      // Auto-mapping
      const autoMapping = autoMapFields(headers)
      setFieldMapping(autoMapping)

      // Traitement des données
      const processedData = data.map((row, index) => processRow(row, index, data))
      setCsvData(processedData)

      // Calcul des statistiques
      const newStats = {
        total: processedData.length,
        valid: processedData.filter((r) => r._status === "valid").length,
        incomplete: processedData.filter((r) => r._status === "incomplete").length,
        duplicates: processedData.filter((r) => r._status === "duplicate").length,
        errors: processedData.filter((r) => r._status === "error").length,
      }
      setStats(newStats)

      setError(null)
      setCurrentStep("mapping")
    },
    [autoMapFields, processRow],
  )

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: handleParse,
        encoding: "UTF-8",
      })
    },
    [handleParse],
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
    setIsProcessing(true)
    setImportProgress(0)

    try {
      // Filtrer les données selon les options
      const dataToImport = csvData.filter((row) => {
        if (row._status === "valid") return true
        if (row._status === "incomplete" && importOptions.includeIncomplete) return true
        if (row._status === "duplicate" && !importOptions.skipDuplicates) return true
        return false
      })

      // Préparer les données finales
      const finalData = dataToImport.map((row) => ({
        ...row._mappedData,
        category: importOptions.categoryMapping || "Services",
      }))

      await onDataParsed(finalData, importOptions)

      setImportProgress(100)
      toast.success(`Import terminé: ${finalData.length} commerçants traités`)
    } catch (error) {
      console.error("Erreur import:", error)
      toast.error("Erreur lors de l'import")
    } finally {
      setIsProcessing(false)
    }
  }

  const getStatusIcon = (status: ProcessedRow["_status"]) => {
    switch (status) {
      case "valid":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "incomplete":
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case "duplicate":
        return <XCircle className="w-4 h-4 text-orange-500" />
      case "error":
        return <XCircle className="w-4 h-4 text-red-500" />
    }
  }

  const getStatusBadge = (status: ProcessedRow["_status"]) => {
    const variants = {
      valid: "default",
      incomplete: "secondary",
      duplicate: "outline",
      error: "destructive",
    } as const

    const labels = {
      valid: "Valide",
      incomplete: "Incomplet",
      duplicate: "Doublon",
      error: "Erreur",
    }

    return <Badge variant={variants[status]}>{labels[status]}</Badge>
  }

  if (currentStep === "upload") {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Import CSV Avancé
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-gray-400 transition-colors"
          >
            <input {...getInputProps()} />
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            {isDragActive ? (
              <p className="text-lg">Déposez le fichier CSV ici...</p>
            ) : (
              <div>
                <p className="text-lg mb-2">Glissez-déposez un fichier CSV ici, ou cliquez pour sélectionner</p>
                <p className="text-sm text-gray-500">Formats supportés: .csv (Google Contacts, etc.)</p>
              </div>
            )}
          </div>

          {error && (
            <Alert className="mt-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    )
  }

  if (currentStep === "mapping") {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Configuration du mapping
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {requiredFields.concat(["website", "description", "category"]).map((field) => (
              <div key={field} className="space-y-2">
                <label className="text-sm font-medium">
                  {field} {requiredFields.includes(field) && <span className="text-red-500">*</span>}
                </label>
                <Select
                  value={fieldMapping[field] || "__none__"}
                  onValueChange={(value) =>
                    setFieldMapping((prev) => ({
                      ...prev,
                      [field]: value === "__none__" ? "" : value,
                    }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une colonne" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__none__">-- Aucune --</SelectItem>
                    {originalHeaders.map((header) => (
                      <SelectItem key={header} value={header}>
                        {header}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <Button onClick={() => setCurrentStep("upload")} variant="outline">
              Retour
            </Button>
            <Button onClick={() => setCurrentStep("preview")}>Aperçu des données</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (currentStep === "preview") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Aperçu et options d'import</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="stats" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="stats">Statistiques</TabsTrigger>
              <TabsTrigger value="options">Options</TabsTrigger>
              <TabsTrigger value="preview">Aperçu</TabsTrigger>
            </TabsList>

            <TabsContent value="stats" className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold">{stats.total}</div>
                    <div className="text-sm text-gray-500">Total</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">{stats.valid}</div>
                    <div className="text-sm text-gray-500">Valides</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-600">{stats.incomplete}</div>
                    <div className="text-sm text-gray-500">Incomplets</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-orange-600">{stats.duplicates}</div>
                    <div className="text-sm text-gray-500">Doublons</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-red-600">{stats.errors}</div>
                    <div className="text-sm text-gray-500">Erreurs</div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="options" className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="includeIncomplete"
                    checked={importOptions.includeIncomplete}
                    onCheckedChange={(checked) =>
                      setImportOptions((prev) => ({ ...prev, includeIncomplete: checked as boolean }))
                    }
                  />
                  <label htmlFor="includeIncomplete" className="text-sm">
                    Inclure les commerçants incomplets ({stats.incomplete} éléments)
                  </label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="skipDuplicates"
                    checked={importOptions.skipDuplicates}
                    onCheckedChange={(checked) =>
                      setImportOptions((prev) => ({ ...prev, skipDuplicates: checked as boolean }))
                    }
                  />
                  <label htmlFor="skipDuplicates" className="text-sm">
                    Ignorer les doublons ({stats.duplicates} éléments)
                  </label>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Catégorie par défaut</label>
                  <Select
                    value={importOptions.categoryMapping}
                    onValueChange={(value) => setImportOptions((prev) => ({ ...prev, categoryMapping: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Services">Services</SelectItem>
                      <SelectItem value="Alimentation">Alimentation</SelectItem>
                      <SelectItem value="Mode">Mode</SelectItem>
                      <SelectItem value="Santé">Santé</SelectItem>
                      <SelectItem value="Restauration">Restauration</SelectItem>
                      <SelectItem value="Beauté">Beauté</SelectItem>
                      <SelectItem value="Culture">Culture</SelectItem>
                      <SelectItem value="Artisanat">Artisanat</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="preview">
              <div className="max-h-96 overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Statut</TableHead>
                      <TableHead>Nom</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Téléphone</TableHead>
                      <TableHead>Problèmes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {csvData.slice(0, 50).map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(row._status)}
                            {getStatusBadge(row._status)}
                          </div>
                        </TableCell>
                        <TableCell>{row._mappedData?.name || "-"}</TableCell>
                        <TableCell>{row._mappedData?.email || "-"}</TableCell>
                        <TableCell>{row._mappedData?.phone || "-"}</TableCell>
                        <TableCell>
                          {row._issues.length > 0 && (
                            <div className="text-xs text-red-600">{row._issues.join(", ")}</div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {csvData.length > 50 && (
                  <div className="text-center text-sm text-gray-500 mt-2">
                    ... et {csvData.length - 50} autres lignes
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex gap-4 mt-6">
            <Button onClick={() => setCurrentStep("mapping")} variant="outline">
              Retour au mapping
            </Button>
            <Button onClick={handleImport} disabled={isProcessing}>
              {isProcessing ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Import en cours...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Lancer l'import
                </>
              )}
            </Button>
          </div>

          {isProcessing && (
            <div className="mt-4">
              <Progress value={importProgress} className="w-full" />
              <p className="text-sm text-gray-500 mt-2">Import en cours... {importProgress}%</p>
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  return null
}

export default CSVImportAdvanced
