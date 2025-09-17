"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Bold, Italic, Underline, Link as LinkIcon, 
  Image as ImageIcon, List, ListOrdered, 
  Heading1, Heading2, Quote, Code, Eye
} from "lucide-react"

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  label?: string
}

export function RichTextEditor({ value, onChange, placeholder, label }: RichTextEditorProps) {
  const [showPreview, setShowPreview] = useState(false)

  const insertText = (before: string, after: string = "") => {
    const textarea = document.getElementById('content') as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end)
    const newText = value.substring(0, start) + before + selectedText + after + value.substring(end)
    
    onChange(newText)
    
    // Restaurer la position du curseur
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + before.length, start + before.length + selectedText.length)
    }, 0)
  }

  const formatButtons = [
    { icon: Heading1, label: "Titre 1", action: () => insertText("<h1>", "</h1>") },
    { icon: Heading2, label: "Titre 2", action: () => insertText("<h2>", "</h2>") },
    { icon: Bold, label: "Gras", action: () => insertText("<strong>", "</strong>") },
    { icon: Italic, label: "Italique", action: () => insertText("<em>", "</em>") },
    { icon: Underline, label: "Souligné", action: () => insertText("<u>", "</u>") },
    { icon: LinkIcon, label: "Lien", action: () => insertText('<a href="URL">', "</a>") },
    { icon: ImageIcon, label: "Image", action: () => insertText('<img src="URL" alt="Description" class="w-full rounded-lg" />') },
    { icon: List, label: "Liste", action: () => insertText("<ul>\n<li>", "</li>\n</ul>") },
    { icon: ListOrdered, label: "Liste numérotée", action: () => insertText("<ol>\n<li>", "</li>\n</ol>") },
    { icon: Quote, label: "Citation", action: () => insertText("<blockquote>", "</blockquote>") },
    { icon: Code, label: "Code", action: () => insertText("<code>", "</code>") },
  ]

  return (
    <div className="space-y-4">
      {label && <Label>{label}</Label>}
      
      <Tabs value={showPreview ? "preview" : "edit"} onValueChange={(v) => setShowPreview(v === "preview")}>
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="edit">Édition</TabsTrigger>
            <TabsTrigger value="preview">Aperçu</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="edit" className="space-y-4">
          {/* Barre d'outils */}
          <div className="flex flex-wrap gap-1 p-3 bg-gray-50 rounded-lg border">
            {formatButtons.map((button, index) => (
              <Button
                key={index}
                type="button"
                variant="ghost"
                size="sm"
                onClick={button.action}
                className="h-8 w-8 p-0"
                title={button.label}
              >
                <button.icon className="h-4 w-4" />
              </Button>
            ))}
          </div>

          {/* Zone d'édition */}
          <Textarea
            id="content"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={15}
            className="font-mono text-sm"
          />

          {/* Aide rapide */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-medium text-blue-900 mb-2">💡 Aide rapide :</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-blue-800">
              <div>• &lt;h1&gt;Titre principal&lt;/h1&gt;</div>
              <div>• &lt;p&gt;Paragraphe&lt;/p&gt;</div>
              <div>• &lt;strong&gt;Texte gras&lt;/strong&gt;</div>
              <div>• &lt;em&gt;Texte italique&lt;/em&gt;</div>
              <div>• &lt;a href="/lien"&gt;Lien&lt;/a&gt;</div>
              <div>• &lt;img src="/image.jpg" alt="Description" /&gt;</div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="preview">
          <div className="min-h-[400px] p-6 bg-white border rounded-lg">
            <div 
              className="prose prose-lg max-w-none prose-emerald"
              dangerouslySetInnerHTML={{ __html: value || '<p class="text-gray-500">Aucun contenu à prévisualiser</p>' }}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
