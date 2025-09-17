"use client"

import { useState, useRef } from "react"
import { toast } from "sonner"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload, X, Loader2, Image as ImageIcon } from "lucide-react"

interface SimpleImageUploadProps {
  currentImageUrl?: string
  onImageChange: (url: string) => void
  uploadEndpoint: string
  label?: string
  className?: string
}

export function SimpleImageUpload({ 
  currentImageUrl, 
  onImageChange, 
  uploadEndpoint,
  label = "Image",
  className 
}: SimpleImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string>(currentImageUrl || "")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validation côté client
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      toast.error("Type de fichier non autorisé. Formats acceptés: JPG, PNG, GIF, WebP")
      return
    }

    const maxSize = 5 * 1024 * 1024 // 5MB
    if (file.size > maxSize) {
      toast.error("Fichier trop volumineux. Taille maximum: 5MB")
      return
    }

    // Preview immédiat
    const objectUrl = URL.createObjectURL(file)
    setPreviewUrl(objectUrl)

    try {
      setUploading(true)
      
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch(uploadEndpoint, {
        method: 'POST',
        body: formData,
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setPreviewUrl(result.url)
        onImageChange(result.url)
        toast.success("Image uploadée avec succès !")
      } else {
        throw new Error(result.error || "Erreur lors de l'upload")
      }
    } catch (error) {
      console.error("Erreur upload:", error)
      toast.error("Erreur lors de l'upload de l'image")
      setPreviewUrl(currentImageUrl || "")
    } finally {
      setUploading(false)
      URL.revokeObjectURL(objectUrl)
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleRemove = () => {
    setPreviewUrl("")
    onImageChange("")
    toast.success("Image supprimée")
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className={className}>
      <Label className="block mb-2">{label}</Label>
      
      {previewUrl ? (
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="relative group">
              <div className="relative h-48 w-full">
                <Image
                  src={previewUrl}
                  alt="Aperçu"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleButtonClick}
                    disabled={uploading}
                  >
                    {uploading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Upload className="h-4 w-4" />
                    )}
                    Changer
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleRemove}
                    disabled={uploading}
                  >
                    <X className="h-4 w-4" />
                    Supprimer
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-6">
            <div
              className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors hover:border-gray-400"
              onClick={handleButtonClick}
            >
              <div className="flex flex-col items-center gap-4">
                {uploading ? (
                  <Loader2 className="h-12 w-12 text-gray-400 animate-spin" />
                ) : (
                  <ImageIcon className="h-12 w-12 text-gray-400" />
                )}
                <div>
                  <p className="text-lg font-medium text-gray-900">
                    {uploading ? "Upload en cours..." : "Télécharger une image"}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Cliquez pour sélectionner un fichier
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    JPG, PNG, GIF, WebP - Max 5MB
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  )
}
