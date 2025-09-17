// Migration: Composant image-upload simplifié pour PostgreSQL
"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Upload, X } from 'lucide-react'

interface ImageUploadProps {
  onImageSelect: (url: string) => void
  currentImage?: string
}

export function ImageUpload({ onImageSelect, currentImage }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [imageUrl, setImageUrl] = useState(currentImage || '')

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (imageUrl) {
      onImageSelect(imageUrl)
    }
  }

  const clearImage = () => {
    setImageUrl('')
    onImageSelect('')
  }

  return (
    <div className="space-y-4">
      <Label>Image URL</Label>
      <form onSubmit={handleUrlSubmit} className="space-y-2">
        <Input
          type="url"
          placeholder="https://example.com/image.jpg"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <div className="flex gap-2">
          <Button type="submit" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Utiliser cette URL
          </Button>
          {imageUrl && (
            <Button type="button" variant="outline" size="sm" onClick={clearImage}>
              <X className="w-4 h-4 mr-2" />
              Supprimer
            </Button>
          )}
        </div>
      </form>
      
      {imageUrl && (
        <div className="mt-4">
          <img
            src={imageUrl}
            alt="Preview"
            className="max-w-xs h-auto rounded border"
            onError={() => setImageUrl('')}
          />
        </div>
      )}
      
      <div className="text-sm text-muted-foreground">
        Note: Upload de fichiers désactivé après migration PostgreSQL. 
        Utilisez des URLs d'images externes.
      </div>
    </div>
  )
}
