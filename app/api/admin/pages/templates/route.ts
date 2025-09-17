import { type NextRequest, NextResponse } from "next/server"

export const dynamic = "force-dynamic" // Assure que la route est dynamique

const pageTemplates = [
  {
    id: "standard-styled",
    name: "Page Standard Stylisée",
    description: "Une page avec un titre stylisé personnalisable et un espace de contenu flexible.",
    thumbnail: "/placeholder.svg?height=180&width=320",
    blocks: [
      {
        id: Date.now().toString() + "st",
        type: "styledTitle",
        order: 0,
        content: {
          preTitle: "Votre Section",
          gradientTitle: "Titre Principal de la Page",
          subTitle: "Un sous-titre accrocheur pour introduire votre contenu.",
          alignment: "center",
        },
      },
      {
        id: Date.now().toString() + "ct",
        type: "text",
        order: 1,
        content: {
          text: '<p style="text-align: center;">Commencez à rédiger votre contenu ici. Vous pouvez remplacer ce bloc par une image, une vidéo, des colonnes, ou tout autre élément de votre choix pour structurer votre page comme vous le souhaitez.</p>',
        },
      },
    ],
  },
]

export async function GET(request: NextRequest) {
  return NextResponse.json({ templates: pageTemplates })
}
