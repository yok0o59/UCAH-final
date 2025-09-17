"use client"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { 
  Mail, MailOpen, Trash2, Search, Filter, Calendar, 
  Phone, User, MessageSquare, ArrowLeft, Clock,
  Star, Archive, Reply, MoreVertical, Loader2
} from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"
import Link from "next/link"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

interface Message {
  id: string
  nom: string
  email: string
  telephone?: string
  sujet: string
  message: string
  is_read: boolean
  created_at: string
  updated_at: string
}

export default function MessagesAdminPage() {
  const { user } = useAuth()
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "read" | "unread">("all")

  const fetchMessages = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/contact")
      if (!response.ok) {
        throw new Error("Failed to fetch messages")
      }
      const data = await response.json()
      setMessages(data)
    } catch (error) {
      console.error("Error fetching messages:", error)
      toast.error("Erreur lors du chargement des messages.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (user) {
      fetchMessages()
    }
  }, [user, fetchMessages])

  const markAsRead = async (messageId: string, isRead: boolean) => {
    try {
      const response = await fetch(`/api/contact/${messageId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_read: isRead }),
      })

      if (!response.ok) {
        throw new Error("Failed to update message")
      }

      setMessages(prev => prev.map(msg => 
        msg.id === messageId ? { ...msg, is_read: isRead } : msg
      ))
      
      toast.success(isRead ? "Message marqué comme lu" : "Message marqué comme non lu")
    } catch (error) {
      console.error("Error updating message:", error)
      toast.error("Erreur lors de la mise à jour du message.")
    }
  }

  const deleteMessage = async (messageId: string) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce message ?")) {
      return
    }

    try {
      const response = await fetch(`/api/contact/${messageId}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Failed to delete message")
      }

      setMessages(prev => prev.filter(msg => msg.id !== messageId))
      setSelectedMessage(null)
      toast.success("Message supprimé avec succès !")
    } catch (error) {
      console.error("Error deleting message:", error)
      toast.error("Erreur lors de la suppression du message.")
    }
  }

  // Filtrer les messages
  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.sujet.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === "all" || 
                         (filterStatus === "read" && message.is_read) ||
                         (filterStatus === "unread" && !message.is_read)
    return matchesSearch && matchesFilter
  })

  const unreadCount = messages.filter(m => !m.is_read).length
  const todayCount = messages.filter(m => 
    new Date(m.created_at).toDateString() === new Date().toDateString()
  ).length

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
                <MessageSquare className="h-8 w-8 text-emerald-600" />
                Messages de Contact
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="animate-pulse">
                    {unreadCount} nouveau{unreadCount > 1 ? 'x' : ''}
                  </Badge>
                )}
              </h1>
              <p className="text-gray-600">
                Gérez les messages reçus via le formulaire de contact
              </p>
            </div>
          </div>
        </motion.div>

        {/* Statistiques des messages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          {[
            { label: "Total", value: messages.length, icon: MessageSquare, color: "blue" },
            { label: "Non lus", value: unreadCount, icon: Mail, color: "red" },
            { label: "Aujourd'hui", value: todayCount, icon: Calendar, color: "green" },
            { label: "Cette semaine", value: messages.filter(m => {
              const messageDate = new Date(m.created_at)
              const weekAgo = new Date()
              weekAgo.setDate(weekAgo.getDate() - 7)
              return messageDate >= weekAgo
            }).length, icon: Clock, color: "purple" }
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
                    <div className={`p-3 rounded-full bg-${stat.color}-100`}>
                      <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Filtres */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Rechercher par nom, email ou sujet..."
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
                    Tous ({messages.length})
                  </Button>
                  <Button
                    variant={filterStatus === "unread" ? "default" : "outline"}
                    onClick={() => setFilterStatus("unread")}
                    size="sm"
                    className="relative"
                  >
                    Non lus ({unreadCount})
                    {unreadCount > 0 && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                    )}
                  </Button>
                  <Button
                    variant={filterStatus === "read" ? "default" : "outline"}
                    onClick={() => setFilterStatus("read")}
                    size="sm"
                  >
                    Lus ({messages.length - unreadCount})
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Liste des messages */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
            <p className="ml-3 text-gray-600">Chargement des messages...</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            {filteredMessages.length === 0 ? (
              <Card className="text-center py-16">
                <CardContent>
                  <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <CardTitle className="text-2xl text-gray-700 mb-2">
                    {searchTerm || filterStatus !== "all" ? "Aucun message trouvé" : "Aucun message reçu"}
                  </CardTitle>
                  <p className="text-gray-500">
                    {searchTerm || filterStatus !== "all" 
                      ? "Essayez de modifier vos critères de recherche."
                      : "Les messages envoyés via le formulaire de contact apparaîtront ici."
                    }
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredMessages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card 
                      className={`group hover:shadow-lg transition-all duration-300 cursor-pointer ${
                        !message.is_read ? 'border-l-4 border-l-emerald-500 bg-emerald-50/30' : ''
                      }`}
                      onClick={() => setSelectedMessage(message)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div className={`p-2 rounded-full ${!message.is_read ? 'bg-emerald-100' : 'bg-gray-100'}`}>
                                {!message.is_read ? 
                                  <Mail className="h-4 w-4 text-emerald-600" /> : 
                                  <MailOpen className="h-4 w-4 text-gray-600" />
                                }
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900">{message.nom}</h3>
                                <p className="text-sm text-gray-500">{message.email}</p>
                              </div>
                              {!message.is_read && (
                                <Badge variant="default" className="bg-emerald-600">
                                  Nouveau
                                </Badge>
                              )}
                            </div>
                            
                            <h4 className="font-medium text-gray-900 mb-2">{message.sujet}</h4>
                            <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                              {message.message}
                            </p>
                            
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                <span>{format(new Date(message.created_at), 'dd MMMM yyyy', { locale: fr })}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{format(new Date(message.created_at), 'HH:mm')}</span>
                              </div>
                              {message.telephone && (
                                <div className="flex items-center gap-1">
                                  <Phone className="h-3 w-3" />
                                  <span>{message.telephone}</span>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                markAsRead(message.id, !message.is_read)
                              }}
                              className="h-8 w-8 p-0"
                            >
                              {message.is_read ? <Mail className="h-4 w-4" /> : <MailOpen className="h-4 w-4" />}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                deleteMessage(message.id)
                              }}
                              className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Dialog pour afficher le message complet */}
        <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
          <DialogContent className="sm:max-w-[700px]">
            {selectedMessage && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-emerald-600" />
                    Message de {selectedMessage.nom}
                  </DialogTitle>
                  <DialogDescription>
                    Reçu le {format(new Date(selectedMessage.created_at), 'dd MMMM yyyy à HH:mm', { locale: fr })}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-6 py-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Nom</Label>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="font-medium">{selectedMessage.nom}</p>
                      </div>
                    </div>
                    <div>
                      <Label>Email</Label>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <a 
                          href={`mailto:${selectedMessage.email}`}
                          className="text-emerald-600 hover:text-emerald-700 font-medium"
                        >
                          {selectedMessage.email}
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  {selectedMessage.telephone && (
                    <div>
                      <Label>Téléphone</Label>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <a 
                          href={`tel:${selectedMessage.telephone}`}
                          className="text-emerald-600 hover:text-emerald-700 font-medium"
                        >
                          {selectedMessage.telephone}
                        </a>
                      </div>
                    </div>
                  )}
                  
                  <div>
                    <Label>Sujet</Label>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="font-medium">{selectedMessage.sujet}</p>
                    </div>
                  </div>
                  
                  <div>
                    <Label>Message</Label>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="whitespace-pre-wrap leading-relaxed">{selectedMessage.message}</p>
                    </div>
                  </div>
                </div>

                <DialogFooter className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => markAsRead(selectedMessage.id, !selectedMessage.is_read)}
                  >
                    {selectedMessage.is_read ? <Mail className="h-4 w-4 mr-2" /> : <MailOpen className="h-4 w-4 mr-2" />}
                    Marquer comme {selectedMessage.is_read ? "non lu" : "lu"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => window.open(`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.sujet}`)}
                  >
                    <Reply className="h-4 w-4 mr-2" />
                    Répondre
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => deleteMessage(selectedMessage.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Supprimer
                  </Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}