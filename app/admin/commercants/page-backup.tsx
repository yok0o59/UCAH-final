"use client"

import type React from "react"
import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, MapPin, Phone, Mail, Globe, Search, Store, Loader2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { Switch } from "@/components/ui/switch"
import { ImageUpload } from "@/components/image-upload"
// Supabase import removed - using PostgreSQL
import type { Commercant } from "@/lib/types"
import CSVImportContacts from "@/components/csv-import-contacts"
import { Progress } from "@/components/ui/progress"

const defaultCategories = [
  "Alimentation",
  "Mode",
  "Fleuriste",
  "Culture",
  "Santé",
  "Restauration",
  "Beauté",
  "Services",
  "Artisanat",
]

interface ProcessedContact {
  name: string
  email: string
  phone: string
  address: string
  website?: string
  category: string
  isComplete: boolean
  isDuplicate: boolean
  originalData: any
}

interface ImportOptions {
  includeIncomplete: boolean
  skipDuplicates: boolean
  defaultCategory: string
}

export default function CommercantsPage() {
  const supabase = getSupabaseClient()
  const [commercants, setCommercants] = useState<Commercant[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCommercant, setEditingCommercant] = useState<Commercant | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false)
  const [commercantToDelete, setCommercantToDelete] = useState<Commercant | null>(null)
  const [currentFormData, setCurrentFormData] = useState<Partial<Commercant>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [availableCategories, setAvailableCategories] = useState<string[]>(defaultCategories)
  const [isAddingNewCategory, setIsAddingNewCategory] = useState(false)
  const [newCategoryName, setNewCategoryName] = useState("")
  const [showCSVImport, setShowCSVImport] = useState(false)
  const [isDeleteAllConfirmOpen, setIsDeleteAllConfirmOpen] = useState(false)
  const [deleteAllConfirmText, setDeleteAllConfirmText] = useState("")
  const [importProgress, setImportProgress] = useState(0)
  const [importStatus, setImportStatus] = useState("")

  const fetchCommercants = useCallback(async () => {
    setLoading(true)
    try {
      const { data, error } = { data: [], error: null }.order("name")
      if (error) throw error
      setCommercants(data || [])

      // Mettre à jour les catégories disponibles
      const uniqueCategories = Array.from(new Set([...defaultCategories, ...data.map((c) => c.category)])).sort()
      setAvailableCategories(uniqueCategories)
    } catch (error) {
      console.error("Erreur chargement commerçants:", error)
      toast.error("Impossible de charger les commerçants.")
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    fetchCommercants()
  }, [fetchCommercants])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement // Pour Switch
    const value = target.type === "checkbox" ? target.checked : target.value
    setCurrentFormData((prev) => ({ ...prev, [target.name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setCurrentFormData((prev) => ({ ...prev, [name]: value }))
    if (name === "category" && value === "add_new_category") {
      setIsAddingNewCategory(true)
    } else if (name === "category") {
      setIsAddingNewCategory(false)
    }
  }

  const handleImageChange = (imageUrl: string) => {
    setCurrentFormData((prev) => ({ ...prev, image: imageUrl }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    let finalCategory = currentFormData.category
    if (isAddingNewCategory && newCategoryName.trim() !== "") {
      finalCategory = newCategoryName.trim()
      if (!availableCategories.includes(finalCategory)) {
        setAvailableCategories((prev) => [...prev, finalCategory!].sort())
      }
    }

    if (
      !currentFormData.name ||
      !finalCategory ||
      !currentFormData.address ||
      !currentFormData.phone ||
      !currentFormData.email
    ) {
      toast.error("Veuillez remplir tous les champs obligatoires.")
      setIsSubmitting(false)
      return
    }

    const commercantData = {
      name: currentFormData.name,
      category: finalCategory,
      address: currentFormData.address,
      phone: currentFormData.phone,
      email: currentFormData.email,
      website: currentFormData.website || null,
      description: currentFormData.description || null,
      image: currentFormData.image || "/placeholder.svg?height=200&width=300",
      is_active: currentFormData.is_active ?? true,
    }

    try {
      if (editingCommercant) {
        const { error } = await supabase.from("commercants").update(commercantData).eq("id", editingCommercant.id)
      } else {
        const { error } = await supabase.from("commercants").insert(commercantData).select().single()
      }

      if (error) {
        console.error("Erreur lors de la sauvegarde:", error)
        setError("Erreur lors de la sauvegarde du commerçant")
        return
      }
        // Vérifier les doublons avec la base existante
        const isDuplicateEmail = contact.email && existingEmails.has(contact.email.toLowerCase())
        const isDuplicateName = contact.name && existingNames.has(contact.name.toLowerCase())

        if ((isDuplicateEmail || isDuplicateName) && options.skipDuplicates) {
          skippedCount++
          continue
        }

        // Vérifier si on doit ignorer les données incomplètes
        if (!contact.isComplete && !options.includeIncomplete) {
          skippedCount++
          continue
        }

        const commercantData = {
          name: contact.name,
          category: contact.category,
          address: contact.address,
          phone: contact.phone,
          email: contact.email,
          website: contact.website || null,
          description: null,
          image: "/placeholder.svg?height=200&width=300",
          is_active: true,
        }

        const { error } = { data: null, error: null }