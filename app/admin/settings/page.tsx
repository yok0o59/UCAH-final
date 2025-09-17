"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SimpleImageUpload } from "@/components/admin/simple-image-upload"
import { ArrowLeft, Save, Loader2, Settings } from "lucide-react"

export default function SettingsPage() {
  const router = useRouter()
  const [siteConfig, setSiteConfig] = useState<any>({})
  const [loading, setLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    fetchConfig()
  }, [])

  const fetchConfig = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/site-config")
      if (response.ok) {
        const data = await response.json()
        setSiteConfig(data)
      } else {
        toast.error("Erreur lors du chargement de la configuration")
      }
    } catch (error) {
      console.error("Erreur:", error)
      toast.error("Erreur lors du chargement de la configuration")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setSiteConfig(prev => ({
          ...prev,
      [field]: value
    }))
  }

  const handleSave = async () => {
    try {
      setIsSaving(true)
      
      const response = await fetch("/api/site-config", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(siteConfig)
      })

      if (response.ok) {
        toast.success("Paramètres sauvegardés avec succès !")
        fetchConfig() // Recharger la configuration
      } else {
        toast.error("Erreur lors de la sauvegarde")
      }
    } catch (error) {
      console.error("Erreur:", error)
      toast.error("Erreur lors de la sauvegarde")
    } finally {
      setIsSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Chargement de la configuration...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => router.push("/admin")}
            className="flex items-center gap-2 mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour au tableau de bord
          </Button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Paramètres du site</h1>
              <p className="text-gray-600 mt-1">
                Configurez l'apparence et les informations de votre site
              </p>
            </div>
            
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2"
            >
              {isSaving ? (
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
        </div>

        <div className="space-y-6">
          {/* Informations générales */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Informations générales
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="site_name">Nom du site</Label>
                <Input
                  id="site_name"
                  value={siteConfig.site_name}
                  onChange={(e) => handleChange('site_name', e.target.value)}
                  placeholder="Nom de votre site"
                />
              </div>
              
              <div>
                <Label htmlFor="site_description">Description du site</Label>
                <Textarea
                  id="site_description"
                  value={siteConfig.site_description}
                  onChange={(e) => handleChange('site_description', e.target.value)}
                  placeholder="Description de votre site"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Header */}
          <Card>
            <CardHeader>
              <CardTitle>Configuration du Header</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <SimpleImageUpload
                    currentImageUrl={siteConfig.logo_url}
                    onImageChange={(url) => handleChange('logo_url', url)}
                    uploadEndpoint="/api/upload/pages"
                    label="Logo du site"
                  />
                </div>
                <div>
                  <Label htmlFor="header_color">Couleur principale</Label>
                  <Input
                    id="header_color"
                    type="color"
                    value={siteConfig.header_color}
                    onChange={(e) => handleChange('header_color', e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <Label className="text-base font-medium">Liens de navigation</Label>
                <div className="space-y-3 mt-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <div key={num} className="grid grid-cols-2 gap-2">
                      <Input
                        placeholder={`Texte lien ${num}`}
                        value={siteConfig[`nav_link_${num}_text` as keyof typeof siteConfig]}
                        onChange={(e) => handleChange(`nav_link_${num}_text`, e.target.value)}
                      />
                      <Input
                        placeholder={`URL lien ${num}`}
                        value={siteConfig[`nav_link_${num}_url` as keyof typeof siteConfig]}
                        onChange={(e) => handleChange(`nav_link_${num}_url`, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Laissez vide pour ne pas afficher le lien
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <Card>
            <CardHeader>
              <CardTitle>Configuration du Footer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="footer_company">Nom de l'entreprise</Label>
                  <Input
                    id="footer_company"
                    value={siteConfig.footer_company || ""}
                    onChange={(e) => handleChange('footer_company', e.target.value)}
                    placeholder="Union Commerciale et Artisanale d'Hazebrouck"
                  />
                </div>
                <div>
                  <Label htmlFor="footer_phone">Téléphone</Label>
                  <Input
                    id="footer_phone"
                    value={siteConfig.footer_phone || ""}
                    onChange={(e) => handleChange('footer_phone', e.target.value)}
                    placeholder="03 28 41 41 41"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="footer_email">Email</Label>
                <Input
                  id="footer_email"
                  type="email"
                  value={siteConfig.footer_email || ""}
                  onChange={(e) => handleChange('footer_email', e.target.value)}
                  placeholder="contact@ucah.fr"
                />
              </div>
              
              <div>
                <Label htmlFor="footer_address">Adresse</Label>
                <Textarea
                  id="footer_address"
                  value={siteConfig.footer_address || ""}
                  onChange={(e) => handleChange('footer_address', e.target.value)}
                  placeholder="Place du Général de Gaulle, 59190 Hazebrouck, France"
                  rows={2}
                />
              </div>
              
              <div>
                <Label htmlFor="footer_description">Description</Label>
                <Textarea
                  id="footer_description"
                  value={siteConfig.footer_description || ""}
                  onChange={(e) => handleChange('footer_description', e.target.value)}
                  placeholder="Description de votre entreprise..."
                  rows={3}
                />
              </div>
              
              <div>
                <Label htmlFor="footer_copyright">Copyright</Label>
                <Input
                  id="footer_copyright"
                  value={siteConfig.footer_copyright || ""}
                  onChange={(e) => handleChange('footer_copyright', e.target.value)}
                  placeholder="© 2024 UCAH. Tous droits réservés."
                />
              </div>
            </CardContent>
          </Card>

          {/* Réseaux Sociaux */}
          <Card>
            <CardHeader>
              <CardTitle>Réseaux Sociaux</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="social_facebook">Facebook</Label>
                <Input
                  id="social_facebook"
                  value={siteConfig.social_facebook || ""}
                  onChange={(e) => handleChange('social_facebook', e.target.value)}
                  placeholder="https://facebook.com/votre-page"
                />
              </div>
              
              <div>
                <Label htmlFor="social_instagram">Instagram</Label>
                <Input
                  id="social_instagram"
                  value={siteConfig.social_instagram || ""}
                  onChange={(e) => handleChange('social_instagram', e.target.value)}
                  placeholder="https://instagram.com/votre-compte"
                />
              </div>
              
              <div>
                <Label htmlFor="social_linkedin">LinkedIn</Label>
                <Input
                  id="social_linkedin"
                  value={siteConfig.social_linkedin || ""}
                  onChange={(e) => handleChange('social_linkedin', e.target.value)}
                  placeholder="https://linkedin.com/company/votre-entreprise"
                />
              </div>
              
              <div>
                <Label htmlFor="social_twitter">Twitter / X</Label>
                <Input
                  id="social_twitter"
                  value={siteConfig.social_twitter || ""}
                  onChange={(e) => handleChange('social_twitter', e.target.value)}
                  placeholder="https://twitter.com/votre-compte"
                />
              </div>
              
              <div>
                <Label htmlFor="social_youtube">YouTube</Label>
                <Input
                  id="social_youtube"
                  value={siteConfig.social_youtube || ""}
                  onChange={(e) => handleChange('social_youtube', e.target.value)}
                  placeholder="https://youtube.com/@votre-chaine"
                />
              </div>
            </CardContent>
          </Card>

          {/* SEO */}
          <Card>
            <CardHeader>
              <CardTitle>Référencement (SEO)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="meta_title">Titre SEO</Label>
                <Input
                  id="meta_title"
                  placeholder="UCAH - Union Commerciale et Artisanale d'Hazebrouck"
                />
              </div>
              
              <div>
                <Label htmlFor="meta_description">Description SEO</Label>
                <Textarea
                  id="meta_description"
                  placeholder="Découvrez les commerçants et services d'Hazebrouck..."
                  rows={3}
                />
              </div>
              
              <div>
                <Label htmlFor="meta_keywords">Mots-clés SEO</Label>
                <Input
                  id="meta_keywords"
                  placeholder="Hazebrouck, commerce, artisans, UCAH"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}