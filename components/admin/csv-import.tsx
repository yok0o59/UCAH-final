"use client"

import { useState, useRef } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, FileText, CheckCircle, AlertCircle, Users, Loader2, Camera } from "lucide-react"
import { toast } from "sonner"

interface ImportResult {
  success: boolean
  importedCount: number
  skippedCount: number
  errorCount: number
  photosImported?: number
  error?: string
}

interface CSVImportProps {
  onImportComplete?: (result: ImportResult) => void
}

export function CSVImport({ onImportComplete }: CSVImportProps) {
  const [isImporting, setIsImporting] = useState(false)
  const [importProgress, setImportProgress] = useState(0)
  const [importResult, setImportResult] = useState<ImportResult | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (file: File) => {
    if (!file.name.endsWith('.csv')) {
      toast.error("Veuillez sélectionner un fichier CSV")
      return
    }

    setIsImporting(true)
    setImportProgress(0)
    setImportResult(null)

    try {
      console.log('🚀 Début import CSV:', file.name)
      
      // Simulation du progrès
      const progressInterval = setInterval(() => {
        setImportProgress(prev => Math.min(prev + 10, 90))
      }, 200)

      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/commercants/import', {
        method: 'POST',
        body: formData
      })

      clearInterval(progressInterval)
      setImportProgress(100)

      const result = await response.json()

      if (response.ok) {
        console.log('✅ Import réussi:', result)
        setImportResult(result)
        toast.success(`${result.importedCount} commerçants importés avec succès !`)
        onImportComplete?.(result)
      } else {
        console.error('❌ Erreur import:', result)
        setImportResult({ 
          success: false, 
          importedCount: 0, 
          skippedCount: 0, 
          errorCount: 1,
          error: result.error || 'Erreur inconnue'
        })
        toast.error(result.error || "Erreur lors de l'import")
      }
    } catch (error) {
      console.error('❌ Exception import:', error)
      setImportResult({ 
        success: false, 
        importedCount: 0, 
        skippedCount: 0, 
        errorCount: 1,
        error: 'Erreur de connexion'
      })
      toast.error("Erreur lors de l'import CSV")
    } finally {
      setIsImporting(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const resetImport = () => {
    setImportResult(null)
    setImportProgress(0)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Import CSV Google Contacts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Zone de drop */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="flex flex-col items-center gap-4">
            <FileText className="h-12 w-12 text-gray-400" />
            <div>
              <p className="text-lg font-medium text-gray-900">
                Glissez-déposez votre fichier CSV ici
              </p>
              <p className="text-sm text-gray-500 mt-1">
                ou cliquez pour sélectionner un fichier
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={isImporting}
            >
              <Upload className="h-4 w-4 mr-2" />
              Sélectionner un fichier CSV
            </Button>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileInputChange}
          className="hidden"
        />

        {/* Instructions */}
        <Alert>
          <FileText className="h-4 w-4" />
          <AlertDescription>
            <strong>Format supporté :</strong> Export CSV Google Contacts
            <br />
            <strong>Détection automatique :</strong> Les doublons sont automatiquement écartés
            <br />
            <strong>Champs utilisés :</strong> Nom organisation, Email, Téléphone, Adresse, Catégorie
          </AlertDescription>
        </Alert>

        {/* Progrès d'import */}
        {isImporting && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-sm font-medium">Import en cours...</span>
            </div>
            <Progress value={importProgress} className="w-full" />
            <p className="text-sm text-gray-600 text-center">
              {importProgress}% - Traitement du fichier CSV
            </p>
          </div>
        )}

        {/* Résultats d'import */}
        {importResult && (
          <div className="space-y-4">
            {importResult.success ? (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  <strong>Import réussi !</strong>
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{importResult.importedCount} nouveaux commerçants ajoutés</span>
                    </div>
                         <div className="flex items-center gap-2">
                           <FileText className="h-4 w-4" />
                           <span>{importResult.skippedCount} doublons écartés</span>
                         </div>
                         {importResult.photosImported && importResult.photosImported > 0 && (
                           <div className="flex items-center gap-2">
                             <Camera className="h-4 w-4" />
                             <span>{importResult.photosImported} photos importées</span>
                           </div>
                         )}
                         <div className="text-sm text-gray-600">
                           Total traité : {importResult.importedCount + importResult.skippedCount + importResult.errorCount} entrées
                         </div>
                  </div>
                </AlertDescription>
              </Alert>
            ) : (
              <Alert className="border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  <strong>Erreur d'import :</strong> {importResult.error}
                </AlertDescription>
              </Alert>
            )}

            <div className="flex gap-2">
              <Button onClick={resetImport} variant="outline" size="sm">
                Importer un autre fichier
              </Button>
              {importResult.success && (
                <Button 
                  onClick={() => window.location.reload()} 
                  size="sm"
                >
                  Actualiser la liste
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Exemple de format */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Format CSV attendu (Google Contacts) :</h4>
          <div className="text-sm text-gray-600 space-y-1">
            <div><strong>Organization Name :</strong> Nom du commerçant</div>
            <div><strong>E-mail 1 - Value :</strong> Email de contact</div>
            <div><strong>Phone 1 - Value :</strong> Numéro de téléphone</div>
            <div><strong>Address 1 - Formatted :</strong> Adresse complète</div>
            <div><strong>Labels :</strong> Catégorie (ex: "ALIMENTATION", "SERVICES")</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
