"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Save, Eye, Loader2, Image, Type, Link, Settings } from "lucide-react"

interface HomepageSection {
  id: string
  type: string
  order: number
  content: {
    title?: string
    subtitle?: string
    text?: string
    imageUrl?: string
    ctaText?: string
    ctaLink?: string
    buttonText?: string
    buttonLink?: string
  }
  is_active: boolean
  created_at?: string
  updated_at?: string
}

export default function HomepageEditor() {
  const router = useRouter()
  const [sections, setSections] = useState<HomepageSection[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const fetchSections = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/homepage")
      if (!response.ok) throw new Error("Erreur lors du chargement")
      
      const data = await response.json()
      setSections(data)
    } catch (err: any) {
      console.error("Erreur:", err)
      setError(err.message)
      toast.error("Erreur lors du chargement des sections")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSections()
  }, [])

  const updateSection = async (section: HomepageSection) => {
    try {
      setSaving(section.type)
      const response = await fetch("/api/homepage", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(section)
      })
      
      if (!response.ok) throw new Error("Erreur lors de la sauvegarde")
      
      const updatedSection = await response.json()
      setSections(prev => prev.map(s => s.id === section.id ? updatedSection : s))
      toast.success(`Section "${section.type}" mise à jour`)
    } catch (err: any) {
      console.error("Erreur:", err)
      toast.error("Erreur lors de la sauvegarde")
    } finally {
      setSaving(null)
    }
  }

  const handleChange = (sectionId: string, field: string, value: any) => {
    setSections(prev => prev.map(s => 
      s.id === sectionId ? { 
        ...s, 
        content: { ...s.content, [field]: value }
      } : s
    ))
  }

  const getSectionIcon = (section: string) => {
    switch (section) {
      case 'hero': return <Type className="h-4 w-4" />
      case 'features': return <Settings className="h-4 w-4" />
      case 'commercants': return <Image className="h-4 w-4" />
      case 'cta': return <Link className="h-4 w-4" />
      default: return <Settings className="h-4 w-4" />
    }
  }

  const getSectionTitle = (section: string) => {
    switch (section) {
      case 'hero': return 'Section Hero'
      case 'features': return 'Section Valeurs'
      case 'commercants': return 'Section Commerçants'
      case 'cta': return 'Section CTA'
      default: return section
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Chargement du contenu...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Erreur</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-red-500">{error}</p>
            <Button onClick={fetchSections} className="mt-4">
              Réessayer
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/admin")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour au dashboard
            </Button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Éditeur de Page d'Accueil</h1>
              <p className="text-gray-600 mt-1">
                Modifiez le contenu, les textes et les images de votre page d'accueil
              </p>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => window.open("/", "_blank")}
                className="flex items-center gap-2"
              >
                <Eye className="h-4 w-4" />
                Voir la page
              </Button>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          <AnimatePresence>
            {sections.map((section, index) => (
              <motion.div
                key={section.id || section.type || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2, delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getSectionIcon(section.type)}
                        <CardTitle className="text-lg">{getSectionTitle(section.type)}</CardTitle>
                        <Badge variant="outline">Ordre: {section.order}</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={section.is_active}
                          onCheckedChange={(checked) => handleChange(section.id, 'is_active', checked)}
                        />
                        <Label>Actif</Label>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor={`${section.type}-title`}>Titre</Label>
                        <Input
                          id={`${section.type}-title`}
                          value={section.content.title || ""}
                          onChange={(e) => handleChange(section.id, 'title', e.target.value)}
                          placeholder="Titre de la section"
                        />
                      </div>
                      <div>
                        <Label htmlFor={`${section.type}-subtitle`}>Sous-titre</Label>
                        <Input
                          id={`${section.type}-subtitle`}
                          value={section.content.subtitle || ""}
                          onChange={(e) => handleChange(section.id, 'subtitle', e.target.value)}
                          placeholder="Sous-titre de la section"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor={`${section.type}-content`}>Contenu</Label>
                      <Textarea
                        id={`${section.type}-content`}
                        value={section.content.text || ""}
                        onChange={(e) => handleChange(section.id, 'text', e.target.value)}
                        placeholder="Contenu de la section"
                        rows={3}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor={`${section.type}-image`}>URL de l'image</Label>
                      <Input
                        id={`${section.type}-image`}
                        value={section.content.imageUrl || ""}
                        onChange={(e) => handleChange(section.id, 'imageUrl', e.target.value)}
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor={`${section.type}-button-text`}>Texte du bouton</Label>
                        <Input
                          id={`${section.type}-button-text`}
                          value={section.content.buttonText || section.content.ctaText || ""}
                          onChange={(e) => handleChange(section.id, 'buttonText', e.target.value)}
                          placeholder="Texte du bouton"
                        />
                      </div>
                      <div>
                        <Label htmlFor={`${section.type}-button-url`}>URL du bouton</Label>
                        <Input
                          id={`${section.type}-button-url`}
                          value={section.content.buttonLink || section.content.ctaLink || ""}
                          onChange={(e) => handleChange(section.id, 'buttonLink', e.target.value)}
                          placeholder="/commercants"
                        />
                      </div>
                      <div>
                        <Label htmlFor={`${section.type}-order`}>Ordre d'affichage</Label>
                        <Input
                          id={`${section.type}-order`}
                          type="number"
                          value={section.order}
                          onChange={(e) => handleChange(section.id, 'order', parseInt(e.target.value))}
                          placeholder="0"
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button
                        onClick={() => updateSection(section)}
                        disabled={saving === section.id}
                        className="flex items-center gap-2"
                      >
                        {saving === section.id ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sauvegarde...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4" />
                            Sauvegarder
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
