"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, Edit, Trash2, Building2, Upload, Trash } from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"
import { CSVImport } from "@/components/admin/csv-import"
import { PhotoUpload } from "@/components/admin/photo-upload"

interface Commercant {
  id: string
  nom: string
  description?: string
  adresse?: string
  telephone?: string
  email?: string
  site_web?: string
  image_url?: string
  categorie?: string
  horaires?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export default function CommercantsAdminPage() {
  const { user } = useAuth()
  const [commercants, setCommercants] = useState<Commercant[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingCommercant, setEditingCommercant] = useState<Commercant | null>(null)
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showDeleteAllDialog, setShowDeleteAllDialog] = useState(false)
  const [isDeletingAll, setIsDeletingAll] = useState(false)
  const [formData, setFormData] = useState({
    nom: "",
    description: "",
    adresse: "",
    telephone: "",
    email: "",
    site_web: "",
    categorie: "",
    horaires: "",
    image_url: "",
    is_active: true
  })

  const fetchCommercants = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/commercants")
      if (!response.ok) {
        throw new Error("Failed to fetch commercants")
      }
      const data = await response.json()
      setCommercants(data)
    } catch (error) {
      console.error("Error fetching commercants:", error)
      toast.error("Erreur lors du chargement des commerçants.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (user) {
      fetchCommercants()
    }
  }, [user, fetchCommercants])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      if (editingCommercant) {
        const { error } = await supabase
          .from("commercants")
          .update(formData)
          .eq("id", editingCommercant.id)

        if (error) throw error
      } else {
        const { error } = await supabase
          .from("commercants")
          .insert([formData])

        if (error) throw error
      }

      setDialogOpen(false)
      setEditingCommercant(null)
      resetForm()
      fetchCommercants()
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error)
    }
  }

  const handleEdit = (commercant: Commercant) => {
    setEditingCommercant(commercant)
    setFormData({
      nom: commercant.nom,
      description: commercant.description || "",
      adresse: commercant.adresse || "",
      telephone: commercant.telephone || "",
      email: commercant.email || "",
      site_web: commercant.site_web || "",
      categorie: commercant.categorie || "",
      horaires: commercant.horaires || "",
      image_url: commercant.image_url || "",
      is_active: commercant.is_active
    })
    setDialogOpen(true)
  }

  const handleDelete = async (commercant: Commercant) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer ${commercant.nom} ?`)) {
      return
    }

    try {
      const { error } = await supabase
        .from("commercants")
        .delete()
        .eq("id", commercant.id)

      if (error) throw error

      fetchCommercants()
    } catch (error) {
      console.error("Erreur lors de la suppression:", error)
    }
  }

  const resetForm = () => {
    setFormData({
      nom: "",
      description: "",
      adresse: "",
      telephone: "",
      email: "",
      site_web: "",
      categorie: "",
      horaires: "",
      image_url: "",
      is_active: true
    })
  }

  const handleNewCommercant = () => {
    setEditingCommercant(null)
    resetForm()
    setDialogOpen(true)
  }

  const handleDeleteAll = async () => {
    setIsDeletingAll(true)
    try {
      const response = await fetch('/api/commercants/delete-all', {
        method: 'DELETE'
      })
      
      const result = await response.json()
      
      if (response.ok) {
        console.log('✅ Tous les commerçants supprimés:', result)
        setCommercants([])
        setShowDeleteAllDialog(false)
        alert(`${result.deleted} commerçants supprimés avec succès !`)
      } else {
        console.error('❌ Erreur suppression:', result)
        alert(`Erreur: ${result.error}`)
      }
    } catch (error) {
      console.error('❌ Exception suppression:', error)
      alert('Erreur lors de la suppression de tous les commerçants')
    } finally {
      setIsDeletingAll(false)
    }
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Gestion des Commerçants</h1>
          <p className="text-gray-600">Gérez les commerçants de votre plateforme</p>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowImportDialog(true)}
          >
            <Upload className="w-4 h-4 mr-2" />
            Import CSV
          </Button>
          
          <Button
            variant="destructive"
            onClick={() => setShowDeleteAllDialog(true)}
            disabled={commercants.length === 0}
          >
            <Trash className="w-4 h-4 mr-2" />
            Supprimer tout
          </Button>
          
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleNewCommercant}>
                <Plus className="w-4 h-4 mr-2" />
                Nouveau Commerçant
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>
                  {editingCommercant ? "Modifier le commerçant" : "Nouveau commerçant"}
                </DialogTitle>
                <DialogDescription>
                  {editingCommercant 
                    ? "Modifiez les informations du commerçant" 
                    : "Ajoutez un nouveau commerçant à votre plateforme"
                  }
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nom">Nom *</Label>
                    <Input
                      id="nom"
                      value={formData.nom}
                      onChange={(e) => setFormData({...formData, nom: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="categorie">Catégorie</Label>
                    <Input
                      id="categorie"
                      value={formData.categorie}
                      onChange={(e) => setFormData({...formData, categorie: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="adresse">Adresse</Label>
                  <Textarea
                    id="adresse"
                    value={formData.adresse}
                    onChange={(e) => setFormData({...formData, adresse: e.target.value})}
                    rows={2}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="telephone">Téléphone</Label>
                    <Input
                      id="telephone"
                      value={formData.telephone}
                      onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                    />
                  </div>
                  {/* Email masqué - utilisé uniquement pour la détection de doublons */}
                  <div className="hidden">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="site_web">Site web</Label>
                  <Input
                    id="site_web"
                    value={formData.site_web}
                    onChange={(e) => setFormData({...formData, site_web: e.target.value})}
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <PhotoUpload
                    currentImageUrl={formData.image_url}
                    onImageChange={(imageUrl) => setFormData({...formData, image_url: imageUrl || ""})}
                  />
                </div>

                <div>
                  <Label htmlFor="horaires">Horaires</Label>
                  <Textarea
                    id="horaires"
                    value={formData.horaires}
                    onChange={(e) => setFormData({...formData, horaires: e.target.value})}
                    rows={2}
                    placeholder="Lun-Ven: 9h-18h, Sam: 9h-12h"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
                    className="rounded"
                  />
                  <Label htmlFor="is_active">Commerçant actif</Label>
                </div>

                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    Annuler
                  </Button>
                  <Button type="submit">
                    {editingCommercant ? "Modifier" : "Créer"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <Building2 className="w-8 h-8 animate-spin mx-auto mb-2" />
            <p>Chargement des commerçants...</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {commercants.map((commercant) => (
            <Card key={commercant.id} className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="truncate">{commercant.nom}</span>
                  <div className="flex space-x-1">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(commercant)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(commercant)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardTitle>
                {commercant.categorie && (
                  <CardDescription>{commercant.categorie}</CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p><strong>Téléphone:</strong> {commercant.telephone || "Non renseigné"}</p>
                    {/* Email masqué dans l'affichage */}
                  </div>
                  <div>
                    <p><strong>Site web:</strong> {commercant.site_web || "Non renseigné"}</p>
                    <p><strong>Statut:</strong> {commercant.is_active ? "Actif" : "Inactif"}</p>
                  </div>
                </div>
                {commercant.description && (
                  <p className="mt-2 text-sm text-gray-600">{commercant.description}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Dialog d'import CSV */}
      <Dialog open={showImportDialog} onOpenChange={setShowImportDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Import CSV - Google Contacts</DialogTitle>
            <DialogDescription>
              Importez vos commerçants depuis un export CSV Google Contacts.
              Les doublons seront automatiquement détectés et écartés.
            </DialogDescription>
          </DialogHeader>
          
          <CSVImport 
            onImportComplete={(result) => {
              if (result.success) {
                fetchCommercants() // Recharger la liste
                setTimeout(() => {
                  setShowImportDialog(false)
                }, 2000) // Fermer après 2 secondes
              }
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Dialog de confirmation suppression tous */}
      <Dialog open={showDeleteAllDialog} onOpenChange={setShowDeleteAllDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Supprimer tous les commerçants</DialogTitle>
            <DialogDescription>
              ⚠️ <strong>ATTENTION :</strong> Cette action est irréversible !
              <br />
              Vous êtes sur le point de supprimer <strong>{commercants.length} commerçants</strong> de votre base de données.
              <br />
              <br />
              Êtes-vous absolument sûr de vouloir continuer ?
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex justify-end space-x-2">
            <Button 
              variant="outline" 
              onClick={() => setShowDeleteAllDialog(false)}
              disabled={isDeletingAll}
            >
              Annuler
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDeleteAll}
              disabled={isDeletingAll}
            >
              {isDeletingAll ? (
                <>
                  <Building2 className="w-4 h-4 mr-2 animate-spin" />
                  Suppression...
                </>
              ) : (
                <>
                  <Trash className="w-4 h-4 mr-2" />
                  Supprimer tout
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}