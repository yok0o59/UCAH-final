"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { useAuth } from "@/components/providers/auth-provider"
import Link from "next/link"
import { ArrowLeft, Save, MapPin, Phone, Mail, Clock, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ContactInfo {
  address: string
  phone: string
  email: string
  hours_monday_friday: string
  hours_saturday: string
  hours_sunday: string
  description: string
}

export default function AdminContactInfoPage() {
  const { user, isLoading } = useAuth()
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    address: "",
    phone: "",
    email: "",
    hours_monday_friday: "",
    hours_saturday: "",
    hours_sunday: "",
    description: ""
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!isLoading && !user) {
      window.location.href = '/connexion'
      return
    }
    if (user) {
      fetchContactInfo()
    }
  }, [user, isLoading])

  const fetchContactInfo = async () => {
    try {
      const response = await fetch('/api/contact-info')
      if (response.ok) {
        const data = await response.json()
        setContactInfo(data)
      }
    } catch (error) {
      console.error('Erreur lors du chargement des informations de contact:', error)
      toast.error('Erreur lors du chargement des informations')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: keyof ContactInfo, value: string) => {
    setContactInfo(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch('/api/contact-info', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactInfo)
      })

      if (response.ok) {
        toast.success('Informations de contact sauvegardées!')
      } else {
        toast.error('Erreur lors de la sauvegarde')
      }
    } catch (error) {
      console.error('Erreur:', error)
      toast.error('Erreur lors de la sauvegarde')
    } finally {
      setSaving(false)
    }
  }

  if (isLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button asChild variant="outline" size="sm">
              <Link href="/admin">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Informations de Contact</h1>
              <p className="text-gray-600 mt-1">Gérez les informations affichées sur la page contact</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button asChild variant="outline">
              <Link href="/contact" target="_blank">
                Voir la page
              </Link>
            </Button>
            <Button
              onClick={handleSave}
              disabled={saving}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Sauvegarde...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Sauvegarder
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="grid gap-8">
          {/* Description générale */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-emerald-600" />
                  Description générale
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <Label htmlFor="description">Texte d'introduction</Label>
                  <Textarea
                    id="description"
                    value={contactInfo.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="Description affichée en haut de la page contact"
                    rows={3}
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Coordonnées */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-emerald-600" />
                  Coordonnées
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="address">Adresse complète</Label>
                  <Textarea
                    id="address"
                    value={contactInfo.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    placeholder="Place du Général de Gaulle&#10;59190 Hazebrouck&#10;France"
                    rows={3}
                    className="mt-1"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Utilisez des retours à la ligne pour séparer les lignes d'adresse
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={contactInfo.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="03 01 02 03 04 05"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={contactInfo.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="contact@ucah.fr"
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Horaires */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-emerald-600" />
                  Horaires d'ouverture
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="hours_monday_friday">Lundi - Vendredi</Label>
                  <Input
                    id="hours_monday_friday"
                    value={contactInfo.hours_monday_friday}
                    onChange={(e) => handleChange('hours_monday_friday', e.target.value)}
                    placeholder="9h00 - 17h00"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="hours_saturday">Samedi</Label>
                  <Input
                    id="hours_saturday"
                    value={contactInfo.hours_saturday}
                    onChange={(e) => handleChange('hours_saturday', e.target.value)}
                    placeholder="9h00 - 12h00"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="hours_sunday">Dimanche</Label>
                  <Input
                    id="hours_sunday"
                    value={contactInfo.hours_sunday}
                    onChange={(e) => handleChange('hours_sunday', e.target.value)}
                    placeholder="Fermé"
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}