import React, { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, Camera, X, Loader2, CheckCircle, AlertCircle } from "lucide-react"
import { toast } from "sonner"

interface PhotoUploadProps {
  currentImageUrl?: string | null
  onImageChange: (imageUrl: string | null) => void
  disabled?: boolean
}

export function PhotoUpload({ currentImageUrl, onImageChange, disabled = false }: PhotoUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentImageUrl || null)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Vérifier le type de fichier
    if (!file.type.startsWith("image/")) {
      setUploadError("Veuillez sélectionner un fichier image")
      return
    }

    // Vérifier la taille (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("La taille du fichier doit être inférieure à 5MB")
      return
    }

    setIsUploading(true)
    setUploadError(null)

    try {
      // Créer un aperçu local
      const localPreviewUrl = URL.createObjectURL(file)
      setPreviewUrl(localPreviewUrl)

      // Uploader le fichier
      const formData = new FormData()
      formData.append("photo", file)

      const response = await fetch("/api/upload/photo", {
        method: "POST",
        body: formData
      })

      const result = await response.json()

      if (response.ok) {
        // Remplacer l'aperçu local par l'URL publique
        setPreviewUrl(result.url)
        onImageChange(result.url)
        toast.success("Photo uploadée avec succès !")
        console.log(`📸 Photo uploadée: ${result.url}`)
      } else {
        setUploadError(result.error || "Erreur lors de l'upload")
        setPreviewUrl(currentImageUrl || null)
        toast.error(result.error || "Erreur lors de l'upload")
      }
    } catch (error) {
      console.error("Upload error:", error)
      setUploadError("Erreur de connexion")
      setPreviewUrl(currentImageUrl || null)
      toast.error("Erreur lors de l'upload")
    } finally {
      setIsUploading(false)
    }
  }

  const handleRemovePhoto = () => {
    setPreviewUrl(null)
    onImageChange(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
    setUploadError(null)
  }

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.stopPropagation()
  }

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.stopPropagation()
    
    const files = event.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      // Simuler un changement de fichier
      const fakeEvent = {
        target: { files: [file] }
      } as React.ChangeEvent<HTMLInputElement>
      handleFileSelect(fakeEvent)
    }
  }

  return (
    <div className="space-y-4">
      <Label htmlFor="photo-upload">Photo du commerçant</Label>
      
      {/* Zone de drop */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          isUploading 
            ? "border-blue-300 bg-blue-50" 
            : previewUrl 
            ? "border-green-300 bg-green-50" 
            : "border-gray-300 hover:border-gray-400"
        }`}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <Input
          ref={fileInputRef}
          id="photo-upload"
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
          disabled={disabled || isUploading}
        />

        {isUploading ? (
          <div className="space-y-2">
            <Loader2 className="w-8 h-8 mx-auto animate-spin text-blue-600" />
            <p className="text-blue-600 font-medium">Upload en cours...</p>
          </div>
        ) : previewUrl ? (
          <div className="space-y-4">
            <div className="relative inline-block">
              <img
                src={previewUrl}
                alt="Aperçu"
                className="w-32 h-32 object-cover rounded-lg border-2 border-white shadow-lg"
              />
              {!disabled && (
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleRemovePhoto()
                  }}
                >
                  <X className="w-3 h-3" />
                </Button>
              )}
            </div>
            <div className="flex items-center justify-center gap-2 text-green-600">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Photo uploadée</span>
            </div>
            {!disabled && (
              <p className="text-sm text-gray-500">
                Cliquez pour changer la photo
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <Camera className="w-8 h-8 mx-auto text-gray-400" />
            <div>
              <p className="text-gray-600 font-medium">
                {disabled ? "Aucune photo" : "Ajouter une photo"}
              </p>
              {!disabled && (
                <p className="text-sm text-gray-500">
                  Glissez-déposez ou cliquez pour sélectionner
                </p>
              )}
            </div>
            {!disabled && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-2"
                disabled={isUploading}
              >
                <Upload className="w-4 h-4 mr-2" />
                Choisir un fichier
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Messages d'erreur */}
      {uploadError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{uploadError}</AlertDescription>
        </Alert>
      )}

      {/* Informations sur les formats acceptés */}
      {!disabled && (
        <div className="text-xs text-gray-500">
          <p>Formats acceptés : JPG, PNG, GIF, WebP</p>
          <p>Taille maximale : 5MB</p>
        </div>
      )}
    </div>
  )
}


