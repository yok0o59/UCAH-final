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
import { ArrowLeft, Save, Eye, Loader2, Type, Settings, Image, Link, Plus, Trash2, Store } from "lucide-react"
import { SimpleImageUpload } from "@/components/admin/simple-image-upload"
import { IconSelector } from "@/components/admin/icon-selector"

interface HomepageSection {
  id: string
  section_key: string
  section_name: string
  section_order: number
  content: any
  is_active: boolean
  created_at: string
  updated_at: string
}

export default function HomepageEditorV2() {
  const router = useRouter()
  const [sections, setSections] = useState<HomepageSection[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const fetchSections = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/homepage-v2")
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
      setSaving(section.id)
      const response = await fetch("/api/homepage-v2", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(section)
      })
      
      if (!response.ok) throw new Error("Erreur lors de la sauvegarde")
      
      const updatedSection = await response.json()
      setSections(prev => prev.map(s => s.id === section.id ? updatedSection : s))
      toast.success(`Section "${section.section_name}" mise à jour`)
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

  const handleOrderChange = (sectionId: string, newOrder: number) => {
    setSections(prev => prev.map(s => 
      s.id === sectionId ? { 
        ...s, 
        section_order: newOrder
      } : s
    ))
  }

  const handleActiveChange = (sectionId: string, isActive: boolean) => {
    setSections(prev => prev.map(s => 
      s.id === sectionId ? { 
        ...s, 
        is_active: isActive
      } : s
    ))
  }

  const getSectionIcon = (sectionKey: string) => {
    switch (sectionKey) {
      case 'hero': return <Type className="h-4 w-4" />
      case 'features': return <Settings className="h-4 w-4" />
      case 'commercants': return <Image className="h-4 w-4" />
      case 'merchants': return <Store className="h-4 w-4" />
      case 'cta': return <Link className="h-4 w-4" />
      default: return <Settings className="h-4 w-4" />
    }
  }

  const getSectionTitle = (sectionKey: string) => {
    switch (sectionKey) {
      case 'hero': return 'Section Hero'
      case 'features': return 'Section Valeurs'
      case 'commercants': return 'Section Commerçants'
      case 'merchants': return 'Section Commerçants'
      case 'cta': return 'Section CTA'
      default: return 'Section'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Chargement des sections...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Erreur: {error}</p>
          <Button onClick={fetchSections}>Réessayer</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={() => router.push("/admin")}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour au tableau de bord
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => window.open("/", "_blank")}
              className="flex items-center gap-2"
            >
              <Eye className="h-4 w-4" />
              Voir la page d'accueil
            </Button>
          </div>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Éditeur de Page d'Accueil</h1>
          <p className="text-gray-600">Modifiez le contenu de votre page d'accueil</p>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          <AnimatePresence>
            {sections
              .sort((a, b) => a.section_order - b.section_order)
              .map((section, index) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2, delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getSectionIcon(section.section_key)}
                        <CardTitle className="text-lg">{getSectionTitle(section.section_key)}</CardTitle>
                        <Badge variant="outline">Ordre: {section.section_order}</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={section.is_active}
                          onCheckedChange={(checked) => handleActiveChange(section.id, checked)}
                        />
                        <Label>Actif</Label>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor={`${section.id}-title`}>Titre</Label>
                        <Input
                          id={`${section.id}-title`}
                          value={section.content.title || ""}
                          onChange={(e) => handleChange(section.id, 'title', e.target.value)}
                          placeholder="Titre de la section"
                        />
                      </div>
                      <div>
                        <Label htmlFor={`${section.id}-subtitle`}>Sous-titre</Label>
                        <Input
                          id={`${section.id}-subtitle`}
                          value={section.content.subtitle || ""}
                          onChange={(e) => handleChange(section.id, 'subtitle', e.target.value)}
                          placeholder="Sous-titre de la section"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor={`${section.id}-description`}>Description</Label>
                      <Textarea
                        id={`${section.id}-description`}
                        value={section.content.description || ""}
                        onChange={(e) => handleChange(section.id, 'description', e.target.value)}
                        placeholder="Description de la section"
                        rows={3}
                      />
                    </div>
                    
                    {/* Upload d'image seulement pour la section Hero */}
                    {section.section_key === 'hero' && (
                      <div>
                        <SimpleImageUpload
                          currentImageUrl={section.content.imageUrl || ""}
                          onImageChange={(url) => handleChange(section.id, 'imageUrl', url)}
                          uploadEndpoint="/api/upload/pages"
                          label="Image de fond de la section Hero"
                        />
                      </div>
                    )}
                    
                    <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                      <div>
                        <Label htmlFor={`${section.id}-order`}>Ordre d'affichage</Label>
                        <Input
                          id={`${section.id}-order`}
                          type="number"
                          value={section.section_order}
                          onChange={(e) => handleOrderChange(section.id, parseInt(e.target.value))}
                          placeholder="0"
                        />
                      </div>
                    </div>

                    {/* Gestion spéciale pour la section Features/Valeurs */}
                    {section.section_key === 'features' && (
                      <div className="mt-6 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                        <h4 className="font-medium text-emerald-900 mb-4 flex items-center gap-2">
                          <Settings className="h-4 w-4" />
                          Configuration des Valeurs
                        </h4>
                        <div className="space-y-4">
                          {(section.content.items || []).map((item: any, itemIndex: number) => (
                            <div key={itemIndex} className="p-4 bg-white rounded-lg border space-y-3">
                              <div className="flex items-center justify-between">
                                <h5 className="font-medium text-gray-900">Valeur {itemIndex + 1}</h5>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => {
                                    const newItems = [...(section.content.items || [])]
                                    newItems.splice(itemIndex, 1)
                                    handleChange(section.id, 'items', newItems)
                                  }}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div>
                                  <IconSelector
                                    currentIcon={item.icon || "🏪"}
                                    onIconChange={(icon) => {
                                      const newItems = [...(section.content.items || [])]
                                      newItems[itemIndex] = { ...item, icon }
                                      handleChange(section.id, 'items', newItems)
                                    }}
                                    label="Icône"
                                  />
                                </div>
                                <div>
                                  <Label>Titre</Label>
                                  <Input
                                    value={item.title || ""}
                                    onChange={(e) => {
                                      const newItems = [...(section.content.items || [])]
                                      newItems[itemIndex] = { ...item, title: e.target.value }
                                      handleChange(section.id, 'items', newItems)
                                    }}
                                    placeholder="Commerce"
                                  />
                                </div>
                                <div>
                                  <Label>Description</Label>
                                  <Input
                                    value={item.description || ""}
                                    onChange={(e) => {
                                      const newItems = [...(section.content.items || [])]
                                      newItems[itemIndex] = { ...item, description: e.target.value }
                                      handleChange(section.id, 'items', newItems)
                                    }}
                                    placeholder="Local & Dynamique"
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                          <Button
                            variant="outline"
                            onClick={() => {
                              const newItems = [
                                ...(section.content.items || []),
                                { icon: "🏪", title: "Nouvelle valeur", description: "Description" }
                              ]
                              handleChange(section.id, 'items', newItems)
                            }}
                            className="w-full"
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Ajouter une valeur
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Gestion spéciale pour la section Merchants */}
                    {section.section_key === 'merchants' && (
                      <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <h4 className="font-medium text-purple-900 mb-4 flex items-center gap-2">
                          <Settings className="h-4 w-4" />
                          Configuration du Carousel Commerçants
                        </h4>
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label>Nombre de commerçants à afficher</Label>
                              <Input
                                type="number"
                                min="3"
                                max="30"
                                value={section.content.limit || 15}
                                onChange={(e) => handleChange(section.id, 'limit', parseInt(e.target.value))}
                                placeholder="15"
                              />
                            </div>
                            <div className="flex items-center space-x-2 pt-6">
                              <Switch
                                checked={section.content.showViewAllButton !== false}
                                onCheckedChange={(checked) => handleChange(section.id, 'showViewAllButton', checked)}
                              />
                              <Label>Afficher le bouton "Voir tous"</Label>
                            </div>
                          </div>
                          
                          {section.content.showViewAllButton !== false && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <Label>Texte du bouton "Voir tous"</Label>
                                <Input
                                  value={section.content.viewAllButtonText || ""}
                                  onChange={(e) => handleChange(section.id, 'viewAllButtonText', e.target.value)}
                                  placeholder="Voir tous nos commerçants"
                                />
                              </div>
                              <div>
                                <Label>Lien du bouton "Voir tous"</Label>
                                <Input
                                  value={section.content.viewAllButtonUrl || ""}
                                  onChange={(e) => handleChange(section.id, 'viewAllButtonUrl', e.target.value)}
                                  placeholder="/commercants"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Gestion spéciale pour les sections avec boutons (Hero et CTA) */}
                    {(section.section_key === 'cta' || section.section_key === 'hero') && (
                      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h4 className="font-medium text-blue-900 mb-4 flex items-center gap-2">
                          <Link className="h-4 w-4" />
                          Configuration des Boutons
                        </h4>
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label>Texte du bouton principal</Label>
                              <Input
                                value={section.content.primary_button?.text || section.content.ctaText || ""}
                                onChange={(e) => {
                                  const newContent = {
                                    ...section.content,
                                    primary_button: {
                                      ...section.content.primary_button,
                                      text: e.target.value
                                    },
                                    ctaText: e.target.value // Rétrocompatibilité
                                  }
                                  setSections(prev => prev.map(s => 
                                    s.id === section.id ? { ...s, content: newContent } : s
                                  ))
                                }}
                                placeholder="Devenir membre"
                              />
                            </div>
                            <div>
                              <Label>Lien du bouton principal</Label>
                              <Input
                                value={section.content.primary_button?.url || section.content.ctaLink || ""}
                                onChange={(e) => {
                                  const newContent = {
                                    ...section.content,
                                    primary_button: {
                                      ...section.content.primary_button,
                                      url: e.target.value
                                    },
                                    ctaLink: e.target.value // Rétrocompatibilité
                                  }
                                  setSections(prev => prev.map(s => 
                                    s.id === section.id ? { ...s, content: newContent } : s
                                  ))
                                }}
                                placeholder="/contact"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label>Texte du bouton secondaire</Label>
                              <Input
                                value={section.content.secondary_button?.text || section.content.secondaryCtaText || ""}
                                onChange={(e) => {
                                  const newContent = {
                                    ...section.content,
                                    secondary_button: {
                                      ...section.content.secondary_button,
                                      text: e.target.value
                                    },
                                    secondaryCtaText: e.target.value // Rétrocompatibilité
                                  }
                                  setSections(prev => prev.map(s => 
                                    s.id === section.id ? { ...s, content: newContent } : s
                                  ))
                                }}
                                placeholder="Explorer les commerces"
                              />
                            </div>
                            <div>
                              <Label>Lien du bouton secondaire</Label>
                              <Input
                                value={section.content.secondary_button?.url || section.content.secondaryCtaLink || ""}
                                onChange={(e) => {
                                  const newContent = {
                                    ...section.content,
                                    secondary_button: {
                                      ...section.content.secondary_button,
                                      url: e.target.value
                                    },
                                    secondaryCtaLink: e.target.value // Rétrocompatibilité
                                  }
                                  setSections(prev => prev.map(s => 
                                    s.id === section.id ? { ...s, content: newContent } : s
                                  ))
                                }}
                                placeholder="/commercants"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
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


