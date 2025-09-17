"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Card, CardContent } from "@/components/ui/card"
import { Search, ChevronDown } from "lucide-react"

// Liste d'icônes populaires avec leurs emojis
const ICON_LIST = [
  { id: "shop", emoji: "🏪", name: "Commerce" },
  { id: "heart", emoji: "❤️", name: "Cœur" },
  { id: "users", emoji: "👥", name: "Utilisateurs" },
  { id: "handshake", emoji: "🤝", name: "Partenariat" },
  { id: "star", emoji: "⭐", name: "Étoile" },
  { id: "home", emoji: "🏠", name: "Maison" },
  { id: "building", emoji: "🏢", name: "Bâtiment" },
  { id: "gift", emoji: "🎁", name: "Cadeau" },
  { id: "shield", emoji: "🛡️", name: "Protection" },
  { id: "trophy", emoji: "🏆", name: "Trophée" },
  { id: "lightbulb", emoji: "💡", name: "Idée" },
  { id: "rocket", emoji: "🚀", name: "Fusée" },
  { id: "target", emoji: "🎯", name: "Cible" },
  { id: "gem", emoji: "💎", name: "Diamant" },
  { id: "crown", emoji: "👑", name: "Couronne" },
  { id: "fire", emoji: "🔥", name: "Feu" },
  { id: "sun", emoji: "☀️", name: "Soleil" },
  { id: "tree", emoji: "🌳", name: "Arbre" },
  { id: "flower", emoji: "🌸", name: "Fleur" },
  { id: "globe", emoji: "🌍", name: "Globe" },
  { id: "phone", emoji: "📞", name: "Téléphone" },
  { id: "email", emoji: "📧", name: "Email" },
  { id: "clock", emoji: "⏰", name: "Horloge" },
  { id: "calendar", emoji: "📅", name: "Calendrier" },
  { id: "map", emoji: "🗺️", name: "Carte" },
  { id: "key", emoji: "🔑", name: "Clé" },
  { id: "lock", emoji: "🔒", name: "Cadenas" },
  { id: "thumbsup", emoji: "👍", name: "Pouce levé" },
  { id: "check", emoji: "✅", name: "Validation" },
  { id: "flag", emoji: "🏁", name: "Drapeau" },
  { id: "mountain", emoji: "⛰️", name: "Montagne" },
  { id: "bridge", emoji: "🌉", name: "Pont" },
  { id: "tools", emoji: "🔧", name: "Outils" },
  { id: "gear", emoji: "⚙️", name: "Engrenage" },
  { id: "magic", emoji: "✨", name: "Magie" },
  { id: "rainbow", emoji: "🌈", name: "Arc-en-ciel" },
  { id: "smile", emoji: "😊", name: "Sourire" },
  { id: "party", emoji: "🎉", name: "Fête" },
  { id: "music", emoji: "🎵", name: "Musique" },
  { id: "camera", emoji: "📷", name: "Appareil photo" },
  { id: "book", emoji: "📚", name: "Livre" },
  { id: "pencil", emoji: "✏️", name: "Crayon" },
  { id: "paint", emoji: "🎨", name: "Peinture" },
  { id: "scissors", emoji: "✂️", name: "Ciseaux" },
  { id: "hammer", emoji: "🔨", name: "Marteau" },
  { id: "wrench", emoji: "🔧", name: "Clé anglaise" },
  { id: "bread", emoji: "🍞", name: "Pain" },
  { id: "coffee", emoji: "☕", name: "Café" },
  { id: "cake", emoji: "🎂", name: "Gâteau" },
  { id: "pizza", emoji: "🍕", name: "Pizza" },
  { id: "car", emoji: "🚗", name: "Voiture" },
  { id: "bike", emoji: "🚲", name: "Vélo" },
  { id: "plane", emoji: "✈️", name: "Avion" },
  { id: "train", emoji: "🚂", name: "Train" }
]

interface IconSelectorProps {
  currentIcon?: string
  onIconChange: (icon: string) => void
  label?: string
  className?: string
}

export function IconSelector({ 
  currentIcon = "🏪", 
  onIconChange, 
  label = "Icône",
  className 
}: IconSelectorProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")

  const filteredIcons = ICON_LIST.filter(icon => 
    icon.name.toLowerCase().includes(search.toLowerCase()) ||
    icon.emoji.includes(search)
  )

  const currentIconData = ICON_LIST.find(icon => icon.emoji === currentIcon) || ICON_LIST[0]

  const handleIconSelect = (emoji: string) => {
    onIconChange(emoji)
    setOpen(false)
    setSearch("")
  }

  return (
    <div className={className}>
      <Label className="block mb-2">{label}</Label>
      
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between h-12"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{currentIconData.emoji}</span>
              <span className="text-sm text-gray-600">{currentIconData.name}</span>
            </div>
            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        
        <PopoverContent className="w-80 p-0" align="start">
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher une icône..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="max-h-64 overflow-y-auto p-2">
            <div className="grid grid-cols-4 gap-2">
              {filteredIcons.map((icon) => (
                <Card
                  key={icon.id}
                  className={`cursor-pointer transition-all hover:bg-gray-50 ${
                    currentIcon === icon.emoji ? 'ring-2 ring-emerald-500 bg-emerald-50' : ''
                  }`}
                  onClick={() => handleIconSelect(icon.emoji)}
                >
                  <CardContent className="p-3 text-center">
                    <div className="text-2xl mb-1">{icon.emoji}</div>
                    <div className="text-xs text-gray-600 truncate">{icon.name}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {filteredIcons.length === 0 && (
              <div className="text-center py-6 text-gray-500">
                <p>Aucune icône trouvée</p>
                <p className="text-xs mt-1">Essayez un autre terme de recherche</p>
              </div>
            )}
          </div>
          
          <div className="p-3 border-t bg-gray-50 text-xs text-gray-600">
            <p>💡 Conseil: Vous pouvez aussi saisir directement un emoji</p>
          </div>
        </PopoverContent>
      </Popover>

      {/* Input caché pour permettre la saisie directe d'emoji */}
      <div className="mt-2">
        <Label htmlFor="direct-emoji" className="text-xs text-gray-500">Ou saisissez directement un emoji :</Label>
        <Input
          id="direct-emoji"
          placeholder="🏪"
          value={currentIcon}
          onChange={(e) => onIconChange(e.target.value)}
          className="mt-1 text-center text-xl h-12"
          maxLength={4}
        />
      </div>
    </div>
  )
}
