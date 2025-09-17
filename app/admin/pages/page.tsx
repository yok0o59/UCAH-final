"use client"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Plus, Edit, Trash2, FileText, Eye, EyeOff, Loader2, 
  Search, Calendar, Clock, ArrowLeft, Save, X, Globe,
  ExternalLink, Copy, Zap
} from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"
import { PageImageUpload } from "@/components/admin/page-image-upload"
import { RichTextEditor } from "@/components/admin/rich-text-editor"
import Link from "next/link"

interface Page {
  id: string
  title: string
  slug: string
  content: string
  description?: string
  template?: string
  is_published: boolean
  image_url?: string
  seo_title?: string
  seo_description?: string
  created_at: string
  updated_at: string
}

export default function PagesAdminPage() {
  const { user } = useAuth()
  const [pages, setPages] = useState<Page[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingPage, setEditingPage] = useState<Page | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "published" | "draft">("all")

  const defaultFormData = {
    title: "",
    slug: "",
    content: "",
    description: "",
    template: "default",
    is_published: true,
    seo_title: "",
    seo_description: "",
    image_url: "",
  }
  const [formData, setFormData] = useState<Partial<Page>>(defaultFormData)

  const fetchPages = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/pages")
      if (!response.ok) {
        throw new Error("Failed to fetch pages")
      }
      const data = await response.json()
      setPages(data)
    } catch (error) {
      console.error("Error fetching pages:", error)
      toast.error("Erreur lors du chargement des pages.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (user) {
      fetchPages()
    }
  }, [user, fetchPages])

  const resetForm = () => {
    setFormData(defaultFormData)
    setEditingPage(null)
  }

  const handleEdit = (page: Page) => {
    setEditingPage(page)
    setFormData({
      title: page.title,
      slug: page.slug,
      content: page.content,
      description: page.description || "",
      template: page.template || "default",
      is_published: page.is_published,
      seo_title: page.seo_title || "",
      seo_description: page.seo_description || "",
      image_url: page.image_url || "",
    })
    setDialogOpen(true)
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
  }

  const handleTitleChange = (title: string) => {
    setFormData(prev => ({
      ...prev,
      title,
      slug: !editingPage ? generateSlug(title) : prev.slug
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    if (!formData.title || !formData.slug) {
      toast.error("Le titre et le slug sont obligatoires.")
      setIsSaving(false)
      return
    }

    try {
      let response
      if (editingPage) {
        response = await fetch(`/api/pages/${editingPage.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })
      } else {
        response = await fetch("/api/pages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })
      }

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Erreur lors de la sauvegarde de la page.")
      }

      const savedPage = await response.json()
      toast.success(
        <div className="flex items-center gap-2">
          <span>Page {editingPage ? "mise à jour" : "créée"} avec succès !</span>
          <Button 
            size="sm" 
            variant="outline" 
            onClick={() => window.open(`/pages/${savedPage.slug}`, '_blank')}
          >
            <ExternalLink className="h-3 w-3 mr-1" />
            Voir
          </Button>
        </div>
      )
      
      setDialogOpen(false)
      resetForm()
      fetchPages()
    } catch (error: any) {
      console.error("Error saving page:", error)
      toast.error(error.message || "Erreur lors de la sauvegarde de la page.")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (page: Page) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer la page "${page.title}" ?\n\nCette action est irréversible.`)) {
      return
    }

    try {
      const response = await fetch(`/api/pages/${page.id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Erreur lors de la suppression de la page.")
      }

      toast.success("Page supprimée avec succès !")
      fetchPages()
    } catch (error: any) {
      console.error("Error deleting page:", error)
      toast.error(error.message || "Erreur lors de la suppression de la page.")
    }
  }

  const togglePublished = async (page: Page) => {
    try {
      const response = await fetch(`/api/pages/${page.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_published: !page.is_published }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Erreur lors de la mise à jour de la page.")
      }

      toast.success(`Page ${!page.is_published ? "publiée" : "dépubliée"} !`)
      fetchPages()
    } catch (error: any) {
      console.error("Error toggling page:", error)
      toast.error(error.message || "Erreur lors de la mise à jour de la page.")
    }
  }

  const copyPageUrl = (slug: string) => {
    const url = `${window.location.origin}/pages/${slug}`
    navigator.clipboard.writeText(url)
    toast.success("URL copiée dans le presse-papier !")
  }

  // Filtrer les pages
  const filteredPages = pages.filter(page => {
    const matchesSearch = page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         page.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (page.description && page.description.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesFilter = filterStatus === "all" || 
                         (filterStatus === "published" && page.is_published) ||
                         (filterStatus === "draft" && !page.is_published)
    return matchesSearch && matchesFilter
  })

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Accès refusé</CardTitle>
            <CardDescription>Vous devez être connecté pour accéder à cette page.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => window.location.href = "/connexion"}>Se connecter</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/admin" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Retour au dashboard
            </Link>
          </Button>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
                <FileText className="h-8 w-8 text-emerald-600" />
                Gestion des Pages
              </h1>
              <p className="text-gray-600">
                Créez et gérez le contenu de votre site web avec l'éditeur moderne
              </p>
            </div>
            
            <Button 
              onClick={() => { resetForm(); setDialogOpen(true) }} 
              className="bg-emerald-600 hover:bg-emerald-700 flex items-center gap-2 shadow-lg"
            >
              <Plus className="h-4 w-4" />
              Créer une page
            </Button>
          </div>
        </motion.div>

        {/* Statistiques rapides */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          {[
            { label: "Total", value: pages.length, color: "blue" },
            { label: "Publiées", value: pages.filter(p => p.is_published).length, color: "green" },
            { label: "Brouillons", value: pages.filter(p => !p.is_published).length, color: "orange" },
            { label: "Avec images", value: pages.filter(p => p.image_url).length, color: "purple" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={`w-3 h-3 rounded-full bg-${stat.color}-500`}></div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Filtres et recherche */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Rechercher par titre, slug ou description..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={filterStatus === "all" ? "default" : "outline"}
                    onClick={() => setFilterStatus("all")}
                    size="sm"
                  >
                    Toutes ({pages.length})
                  </Button>
                  <Button
                    variant={filterStatus === "published" ? "default" : "outline"}
                    onClick={() => setFilterStatus("published")}
                    size="sm"
                    className="relative"
                  >
                    Publiées ({pages.filter(p => p.is_published).length})
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"></div>
                  </Button>
                  <Button
                    variant={filterStatus === "draft" ? "default" : "outline"}
                    onClick={() => setFilterStatus("draft")}
                    size="sm"
                  >
                    Brouillons ({pages.filter(p => !p.is_published).length})
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Liste des pages */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
            <p className="ml-3 text-gray-600">Chargement des pages...</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {filteredPages.length === 0 ? (
              <Card className="text-center py-16">
                <CardContent>
                  <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <CardTitle className="text-2xl text-gray-700 mb-2">
                    {searchTerm || filterStatus !== "all" ? "Aucune page trouvée" : "Aucune page créée"}
                  </CardTitle>
                  <p className="text-gray-500 mb-6">
                    {searchTerm || filterStatus !== "all" 
                      ? "Essayez de modifier vos critères de recherche."
                      : "Commencez par créer votre première page personnalisée."
                    }
                  </p>
                  {(!searchTerm && filterStatus === "all") && (
                    <Button onClick={() => { resetForm(); setDialogOpen(true) }} className="bg-emerald-600 hover:bg-emerald-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Créer ma première page
                    </Button>
                  )}
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPages.map((page, index) => (
                  <motion.div
                    key={page.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden h-full flex flex-col">
                      {/* Image de la page */}
                      {page.image_url && (
                        <div className="relative h-48 overflow-hidden">
                          <img 
                            src={page.image_url} 
                            alt={page.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                          <Badge 
                            variant={page.is_published ? "default" : "secondary"}
                            className="absolute top-3 right-3"
                          >
                            {page.is_published ? "Publiée" : "Brouillon"}
                          </Badge>
                        </div>
                      )}
                      
                      <CardHeader className={`flex-1 ${!page.image_url ? "pb-3" : ""}`}>
                        {!page.image_url && (
                          <div className="flex items-center justify-between mb-2">
                            <div className="p-2 rounded-lg bg-emerald-100">
                              <FileText className="h-5 w-5 text-emerald-600" />
                            </div>
                            <Badge variant={page.is_published ? "default" : "secondary"}>
                              {page.is_published ? "Publiée" : "Brouillon"}
                            </Badge>
                          </div>
                        )}
                        
                        <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-2 mb-2">
                          {page.title}
                        </CardTitle>
                        
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                          <Globe className="h-4 w-4" />
                          <span className="font-mono">/{page.slug}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyPageUrl(page.slug)}
                            className="h-6 w-6 p-0 ml-auto"
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                        
                        {page.description && (
                          <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                            {page.description}
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{new Date(page.created_at).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{new Date(page.updated_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="pt-0">
                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => togglePublished(page)}
                            className="flex items-center gap-1"
                          >
                            {page.is_published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            {page.is_published ? "Dépublier" : "Publier"}
                          </Button>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.open(`/pages/${page.slug}`, '_blank')}
                            className="flex items-center gap-1"
                          >
                            <ExternalLink className="h-4 w-4" />
                            Voir
                          </Button>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleEdit(page)}
                            className="flex items-center gap-1"
                          >
                            <Edit className="h-4 w-4" />
                            Modifier
                          </Button>
                          <Button 
                            variant="destructive" 
                            size="sm" 
                            onClick={() => handleDelete(page)}
                            className="flex items-center gap-1"
                          >
                            <Trash2 className="h-4 w-4" />
                            Supprimer
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Dialog pour créer/modifier une page */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-[95vw] sm:max-h-[95vh] overflow-hidden">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-emerald-600" />
                {editingPage ? `Modifier "${editingPage.title}"` : "Créer une nouvelle page"}
              </DialogTitle>
              <DialogDescription>
                {editingPage ? "Modifiez le contenu et les paramètres de votre page." : "Créez une nouvelle page pour votre site web."}
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="content" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="content">📝 Contenu</TabsTrigger>
                <TabsTrigger value="seo">🔍 SEO</TabsTrigger>
                <TabsTrigger value="settings">⚙️ Paramètres</TabsTrigger>
              </TabsList>
              
              <form onSubmit={handleSubmit} className="space-y-6 py-4 max-h-[70vh] overflow-y-auto">
                <TabsContent value="content" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="title">Titre de la page *</Label>
                      <Input
                        id="title"
                        name="title"
                        value={formData.title || ""}
                        onChange={(e) => handleTitleChange(e.target.value)}
                        required
                        placeholder="Titre de votre page"
                      />
                    </div>
                    <div>
                      <Label htmlFor="slug">URL (slug) *</Label>
                      <Input
                        id="slug"
                        name="slug"
                        value={formData.slug || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                        required
                        placeholder="url-de-la-page"
                      />
                      <p className="text-xs text-emerald-600 mt-1 font-medium">
                        🌐 Accessible sur : /pages/{formData.slug || 'url-de-la-page'}
                      </p>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Description courte</Label>
                    <Input
                      id="description"
                      name="description"
                      value={formData.description || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Description courte pour les aperçus et le SEO"
                    />
                  </div>

                  <PageImageUpload
                    currentImageUrl={formData.image_url}
                    onImageChange={(url) => setFormData(prev => ({ ...prev, image_url: url }))}
                    className="mb-4"
                  />

                  <RichTextEditor
                    value={formData.content || ""}
                    onChange={(content) => setFormData(prev => ({ ...prev, content }))}
                    placeholder="Saisissez le contenu de votre page..."
                    label="Contenu de la page *"
                  />
                </TabsContent>

                <TabsContent value="seo" className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 mb-4">
                    <h4 className="font-medium text-blue-900 mb-2">🔍 Optimisation SEO</h4>
                    <p className="text-sm text-blue-800">
                      Optimisez votre page pour les moteurs de recherche et les réseaux sociaux.
                    </p>
                  </div>
                  
                  <div>
                    <Label htmlFor="seo_title">Titre SEO</Label>
                    <Input
                      id="seo_title"
                      name="seo_title"
                      value={formData.seo_title || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, seo_title: e.target.value }))}
                      placeholder="Titre optimisé pour les moteurs de recherche"
                      maxLength={60}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {(formData.seo_title || "").length}/60 caractères
                    </p>
                  </div>
                  
                  <div>
                    <Label htmlFor="seo_description">Description SEO</Label>
                    <Textarea
                      id="seo_description"
                      name="seo_description"
                      value={formData.seo_description || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, seo_description: e.target.value }))}
                      rows={3}
                      placeholder="Description pour les moteurs de recherche et réseaux sociaux"
                      maxLength={160}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {(formData.seo_description || "").length}/160 caractères
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="settings" className="space-y-4">
                  <div>
                    <Label htmlFor="template">Template de page</Label>
                    <Input
                      id="template"
                      name="template"
                      value={formData.template || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, template: e.target.value }))}
                      placeholder="default"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Template utilisé pour l'affichage de la page
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Switch
                        id="is_published"
                        checked={formData.is_published || false}
                        onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_published: checked }))}
                      />
                      <Label htmlFor="is_published" className="flex items-center gap-2">
                        {formData.is_published ? 
                          <Eye className="h-4 w-4 text-green-600" /> : 
                          <EyeOff className="h-4 w-4 text-gray-400" />
                        }
                        Publier la page
                      </Label>
                    </div>
                    
                    {formData.is_published ? (
                      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Zap className="h-4 w-4 text-green-600" />
                          <p className="text-sm font-medium text-green-800">Page publique</p>
                        </div>
                        <p className="text-sm text-green-700 mb-3">
                          Cette page sera visible sur votre site web.
                        </p>
                        <div className="flex items-center gap-2">
                          <code className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                            /pages/{formData.slug || 'url-de-la-page'}
                          </code>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => copyPageUrl(formData.slug || 'url-de-la-page')}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                        <p className="text-sm text-orange-800">
                          📝 Cette page est en brouillon et ne sera pas visible publiquement.
                        </p>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <DialogFooter className="flex gap-2 pt-6 border-t">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    <X className="h-4 w-4 mr-2" />
                    Annuler
                  </Button>
                  <Button type="submit" disabled={isSaving} className="bg-emerald-600 hover:bg-emerald-700">
                    {isSaving ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sauvegarde...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        {editingPage ? "Sauvegarder les modifications" : "Créer la page"}
                      </>
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}