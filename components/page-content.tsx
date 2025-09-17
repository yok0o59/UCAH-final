"use client"

import React from "react"
import {
  FileText,
  VideoIcon,
  CalendarDays,
  MapPin,
  Newspaper,
  Briefcase,
  PartyPopper,
  SparklesIcon,
  ListChecks,
  Clock,
  AlertTriangle,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"
import { Hero } from "@/components/hero"
import { HomeStats } from "@/components/home-stats"
import { CommercantsCarousel } from "@/components/commercants-carousel"
import { Button } from "@/components/ui/button"
import type { ContentBlock as ContentBlockType, StyledTitleBlockContent } from "@/lib/types" // Importer StyledTitleBlockContent

// Types pour la compatibilité avec l'ancienne version
interface PageContentPropsOld {
  blocks: ContentBlockType[] | null
  isEditing?: boolean
  onContentChange?: (blockId: string, field: string, value: any) => void
  selectedBlockId?: string | null
  onSelectBlock?: (blockId: string) => void
}

// Types pour la nouvelle version
export interface BaseBlockContent {
  text?: string
  level?: number
  imageUrl?: string
  altText?: string
  caption?: string
  buttonText?: string
  buttonUrl?: string
  videoUrl?: string
  videoTitle?: string
  author?: string
  leftContent?: string
  rightContent?: string
  preTitle?: string
  gradientTitle?: string
  subTitle?: string
  eventDate?: string
  eventTime?: string
  eventLocation?: string
  mapEmbedUrl?: string
  title?: string
  alignment?: "left" | "center" | "right" // Ajouté pour styledTitle
}

export interface HeroHomeBlockContent extends BaseBlockContent {
  title: string
  subtitle: string
  imageUrl: string
  ctaText: string
  ctaLink: string
  secondaryCtaText?: string
  secondaryCtaLink?: string
}

export interface JoinUsCtaHomeBlockContent extends BaseBlockContent {
  title: string
  text: string
  buttonText: string
  buttonLink: string
}

export interface PageData {
  id: string
  slug: string
  title: string
  content: ContentBlockType[] | string | null
  is_published: boolean
  seo_title?: string
  seo_description?: string
  [key: string]: any
}

interface PageContentPropsNew {
  slug: string
  page: PageData | null
}

// Union type pour les props
type PageContentProps = PageContentPropsOld | PageContentPropsNew

const LucideIcon = ({ name, ...props }: { name?: string; [key: string]: any }) => {
  const icons: { [key: string]: React.ElementType } = {
    Sparkles: SparklesIcon,
    Newspaper,
    Briefcase,
    PartyPopper,
    ListChecks,
    CalendarDays,
    MapPin,
    Clock,
    AlertTriangle,
  }
  const IconComponent = name ? icons[name] : null
  return IconComponent ? <IconComponent {...props} /> : null
}

const RenderBlock: React.FC<{
  block: ContentBlockType
  isEditing?: boolean
  onContentChange?: (field: string, value: any) => void
  selectedBlockId?: string | null
  onSelectBlock?: (blockId: string) => void
}> = ({ block, isEditing, onContentChange, selectedBlockId, onSelectBlock }) => {
  if (!block || !block.type || !block.content) {
    return (
      <div className="my-4 p-3 bg-yellow-100 border border-yellow-300 rounded-md text-yellow-700">
        <AlertTriangle className="inline w-5 h-5 mr-2" /> Bloc invalide ou corrompu.
      </div>
    )
  }

  const content = block.content as any // Garder `any` pour la flexibilité du switch, caster à l'intérieur si besoin

  const wrapperClass = isEditing
    ? `block-wrapper p-1 border-2 ${
        selectedBlockId === block.id ? "border-blue-500" : "border-transparent hover:border-blue-300"
      } cursor-pointer transition-colors`
    : ""

  const handleClick = isEditing && onSelectBlock ? () => onSelectBlock(block.id) : undefined

  let blockComponent = null

  switch (block.type) {
    case "heading":
    case "title":
      const TitleTag = `h${content.level || 1}` as keyof JSX.IntrinsicElements
      blockComponent = (
        <TitleTag
          className={`font-bold my-6 text-gray-800 ${
            content.level === 1
              ? "text-4xl md:text-5xl"
              : content.level === 2
                ? "text-3xl md:text-4xl"
                : "text-2xl md:text-3xl"
          }`}
        >
          {content.text || content.title}
        </TitleTag>
      )
      break

    case "styledTitle": {
      const styledTitleContent = content as StyledTitleBlockContent
      const alignmentClass =
        styledTitleContent.alignment === "center"
          ? "text-center"
          : styledTitleContent.alignment === "right"
            ? "text-right"
            : "text-left"
      const maxWClass = styledTitleContent.alignment === "center" ? "max-w-3xl mx-auto" : "max-w-3xl"

      blockComponent = (
        <div className={`my-12 py-8 md:py-12 ${alignmentClass}`}>
          {styledTitleContent.preTitle && (
            <p className="text-md sm:text-lg font-semibold text-teal-600 mb-2 tracking-wide uppercase">
              {styledTitleContent.preTitle}
            </p>
          )}
          {styledTitleContent.gradientTitle && (
            <h1
              className={`text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight
                bg-gradient-to-r from-teal-500 to-lime-500 bg-clip-text text-transparent inline-block`}
            >
              {styledTitleContent.gradientTitle}
            </h1>
          )}
          {styledTitleContent.subTitle && (
            <p className={`text-lg md:text-xl text-gray-600 ${maxWClass} mt-4`}>{styledTitleContent.subTitle}</p>
          )}
        </div>
      )
      break
    }
    case "heroSimple": {
      const heroSimpleContent = content as { gradientTitle?: string; subTitle?: string }
      const alignmentClass = "text-center" // Hero simple toujours centré
      const maxWClass = "max-w-4xl mx-auto"

      blockComponent = (
        <div className={`my-16 py-12 md:py-16 ${alignmentClass}`}>
          <div className={maxWClass}>
            {heroSimpleContent.gradientTitle && (
              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight
              bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent inline-block`}
              >
                {heroSimpleContent.gradientTitle}
              </h1>
            )}
            {heroSimpleContent.subTitle && (
              <p className={`text-xl md:text-2xl text-gray-600 mt-6 leading-relaxed`}>{heroSimpleContent.subTitle}</p>
            )}
          </div>
        </div>
      )
      break
    }

    case "heroHome":
      const heroContent = content as HeroHomeBlockContent
      blockComponent = (
        <Hero
          title={heroContent.title}
          subtitle={heroContent.subtitle}
          imageUrl={heroContent.imageUrl}
          ctaText={heroContent.ctaText}
          ctaLink={heroContent.ctaLink}
          secondaryCtaText={heroContent.secondaryCtaText}
          secondaryCtaLink={heroContent.secondaryCtaLink}
        />
      )
      break

    case "paragraph":
    case "text":
      blockComponent = (
        <div
          className="prose prose-lg lg:prose-xl max-w-none my-6 text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: content.text?.replace(/\n/g, "<br />") || "" }}
        />
      )
      break

    case "image":
      blockComponent = (
        <div className="my-8 text-center">
          <img
            src={content.imageUrl || "/placeholder.svg?height=400&width=800&query=contenu+image"}
            alt={content.altText || "Image de la page"}
            className="max-w-full h-auto rounded-lg shadow-lg inline-block"
          />
          {content.caption && <p className="text-sm text-gray-600 mt-3 italic">{content.caption}</p>}
        </div>
      )
      break

    case "button":
      blockComponent = (
        <div className="my-8 text-center">
          <Link
            href={content.buttonUrl || "#"}
            target={content.buttonUrl?.startsWith("http") ? "_blank" : "_self"}
            rel={content.buttonUrl?.startsWith("http") ? "noopener noreferrer" : undefined}
            className="inline-block bg-gradient-to-r from-teal-600 to-lime-500 hover:from-teal-700 hover:to-lime-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            {content.buttonText || "Cliquez ici"}
          </Link>
        </div>
      )
      break

    case "video":
      const videoUrl = content.videoUrl || ""
      let embedUrl = ""
      if (videoUrl.includes("youtube.com/watch?v=")) {
        const videoId = videoUrl.split("v=")[1]?.split("&")[0]
        if (videoId) embedUrl = `https://www.youtube.com/embed/${videoId}`
      } else if (videoUrl.includes("youtu.be/")) {
        const videoId = videoUrl.split("youtu.be/")[1]?.split("?")[0]
        if (videoId) embedUrl = `https://www.youtube.com/embed/${videoId}`
      } else if (videoUrl.includes("vimeo.com/")) {
        const videoId = videoUrl.split("vimeo.com/")[1]?.split("?")[0]
        if (videoId) embedUrl = `https://player.vimeo.com/video/${videoId}`
      }

      if (embedUrl) {
        blockComponent = (
          <div className="my-8 aspect-video bg-gray-900 rounded-lg shadow-xl overflow-hidden">
            <iframe
              src={embedUrl}
              title={content.videoTitle || "Vidéo intégrée"}
              width="100%"
              height="100%"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="border-0"
            ></iframe>
          </div>
        )
      } else {
        blockComponent = (
          <div className="my-6 p-4 bg-red-100 border border-red-300 rounded-md text-red-700 flex items-center">
            <VideoIcon className="w-6 h-6 mr-3 flex-shrink-0" />
            <span>
              URL de vidéo non supportée ou invalide :{" "}
              <code className="text-sm bg-red-200 p-1 rounded">{videoUrl}</code>
            </span>
          </div>
        )
      }
      break

    case "quote":
      blockComponent = (
        <blockquote className="my-8 p-6 border-l-4 border-teal-500 bg-teal-50 rounded-r-lg shadow">
          <p className="text-xl italic text-gray-700 leading-relaxed">"{content.text}"</p>
          {content.author && <footer className="mt-4 text-md text-gray-600 font-medium">- {content.author}</footer>}
        </blockquote>
      )
      break

    case "separator":
      blockComponent = <hr className="my-10 border-gray-300 border-dashed" />
      break

    case "two_columns":
    case "columns":
      blockComponent = (
        <div className="my-8 grid md:grid-cols-2 gap-8">
          <div
            className="prose max-w-none text-gray-700"
            dangerouslySetInnerHTML={{ __html: content.leftContent?.replace(/\n/g, "<br />") || "" }}
          />
          <div
            className="prose max-w-none text-gray-700"
            dangerouslySetInnerHTML={{ __html: content.rightContent?.replace(/\n/g, "<br />") || "" }}
          />
        </div>
      )
      break

    case "statsHome":
      blockComponent = <HomeStats />
      break

    case "merchantsCarouselHome":
      blockComponent = <CommercantsCarousel />
      break

    case "joinUsCtaHome":
      const ctaContent = content as JoinUsCtaHomeBlockContent
      blockComponent = (
        <section className="py-12 md:py-20 bg-gradient-to-br from-emerald-50 to-green-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{ctaContent.title}</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto">{ctaContent.text}</p>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-700 hover:to-green-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <Link href={ctaContent.buttonLink}>
                {ctaContent.buttonText} <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      )
      break

    case "map":
      if (content.mapEmbedUrl) {
        blockComponent = (
          <div className="my-8 aspect-video rounded-lg shadow-xl overflow-hidden">
            <iframe
              src={content.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Carte Google Maps"
            ></iframe>
          </div>
        )
      } else {
        blockComponent = (
          <div className="my-6 p-4 bg-yellow-100 border border-yellow-300 rounded-md text-yellow-700 flex items-center">
            <MapPin className="w-6 h-6 mr-3 flex-shrink-0" />
            <span>URL de la carte non configurée.</span>
          </div>
        )
      }
      break

    case "eventInfo":
      blockComponent = (
        <div className="my-8 p-6 bg-teal-50 border border-teal-200 rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold text-teal-700 mb-4">Informations sur l'événement</h3>
          <div className="space-y-3">
            {content.eventDate && (
              <p className="flex items-center text-gray-700">
                <CalendarDays className="w-5 h-5 mr-3 text-teal-600" /> <strong>Date :</strong> {content.eventDate}
              </p>
            )}
            {content.eventTime && (
              <p className="flex items-center text-gray-700">
                <Clock className="w-5 h-5 mr-3 text-teal-600" /> <strong>Heure :</strong> {content.eventTime}
              </p>
            )}
            {content.eventLocation && (
              <p className="flex items-center text-gray-700">
                <MapPin className="w-5 h-5 mr-3 text-teal-600" /> <strong>Lieu :</strong> {content.eventLocation}
              </p>
            )}
          </div>
        </div>
      )
      break

    case "commercantsGrid":
      const gridContent = content as { title?: string; subtitle?: string; showFilters?: boolean; showSearch?: boolean }
      blockComponent = (
        <div className="my-8">
          {gridContent.title && (
            <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">{gridContent.title}</h2>
          )}
          {gridContent.subtitle && <p className="text-lg text-center mb-8 text-gray-600">{gridContent.subtitle}</p>}
          <div className="bg-yellow-100 border border-yellow-300 rounded-md p-4 text-yellow-700">
            <p className="text-center">
              <strong>Grille des Commerçants</strong> - Ce bloc affichera automatiquement tous les commerçants avec
              filtres et recherche.
            </p>
            {gridContent.showFilters && <p className="text-sm mt-2">✅ Filtres par catégorie activés</p>}
            {gridContent.showSearch && <p className="text-sm">✅ Barre de recherche activée</p>}
          </div>
        </div>
      )
      break

    case "joinForm":
      const formContent = content as { title?: string; subtitle?: string }
      blockComponent = (
        <div className="my-8">
          {formContent.title && (
            <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">{formContent.title}</h2>
          )}
          {formContent.subtitle && <p className="text-lg text-center mb-8 text-gray-600">{formContent.subtitle}</p>}
          <div className="bg-green-100 border border-green-300 rounded-md p-4 text-green-700">
            <p className="text-center">
              <strong>Formulaire d'Adhésion</strong> - Ce bloc affichera automatiquement le formulaire de contact pour
              l'adhésion.
            </p>
          </div>
        </div>
      )
      break

    default:
      blockComponent = isEditing ? (
        <div className="p-4 my-2 text-sm text-center border border-dashed rounded bg-red-50 border-red-200 text-red-700">
          Bloc de type &quot;{block.type}&quot; non reconnu ou non implémenté.
        </div>
      ) : (
        <div className="my-4 p-3 bg-yellow-100 border border-yellow-300 rounded-md text-yellow-700">
          <AlertTriangle className="inline w-5 h-5 mr-2" /> Bloc de type inconnu: {block.type}
        </div>
      )
  }

  if (isEditing) {
    return (
      <div key={block.id} className={wrapperClass} onClick={handleClick} id={`block-${block.id}`}>
        {blockComponent}
      </div>
    )
  }

  return <React.Fragment key={block.id}>{blockComponent}</React.Fragment>
}

export function PageContent(props: PageContentProps) {
  if ("slug" in props && "page" in props) {
    const { slug, page } = props

    if (!page) {
      return (
        <div className="container mx-auto px-4 py-16 text-center min-h-[60vh] flex flex-col justify-center items-center">
          <AlertTriangle className="w-20 h-20 text-red-400 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-800 mb-3">Page Introuvable</h1>
          <p className="text-lg text-gray-600 mb-8">
            Désolé, la page que vous recherchez (<code>{slug}</code>) n'existe pas ou n'est pas publiée.
          </p>
          <Link
            href="/"
            className="bg-gradient-to-r from-teal-600 to-lime-500 hover:from-teal-700 hover:to-lime-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-300"
          >
            Retour à l'accueil
          </Link>
        </div>
      )
    }

    let parsedContent: ContentBlockType[] = []
    if (typeof page.content === "string") {
      try {
        parsedContent = JSON.parse(page.content)
      } catch (error) {
        console.error("Erreur lors du parsing du contenu JSON de la page:", error)
      }
    } else if (Array.isArray(page.content)) {
      parsedContent = page.content
    }

    const sortedBlocks = parsedContent ? [...parsedContent].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) : []

    if (slug === "accueil") {
      return (
        <>
          {sortedBlocks && sortedBlocks.length > 0 ? (
            sortedBlocks.map((block) => <RenderBlock key={block.id} block={block} />)
          ) : (
            <div className="text-center py-16 text-gray-500 min-h-screen flex flex-col justify-center items-center">
              <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h2 className="text-2xl font-semibold text-gray-700 mb-2">Page d'accueil en construction</h2>
              <p>Le contenu de la page d'accueil est vide. Veuillez l'ajouter depuis l'interface d'administration.</p>
            </div>
          )}
        </>
      )
    }

    return (
      <div className="bg-white py-2">
        <article className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 bg-white shadow-xl rounded-lg my-8">
          {sortedBlocks && sortedBlocks.length > 0 ? (
            sortedBlocks.map((block) => <RenderBlock key={block.id} block={block} />)
          ) : (
            <div className="text-center py-16 text-gray-500">
              <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h2 className="text-2xl font-semibold text-gray-700 mb-2">Contenu à venir</h2>
              <p>Cette page est en cours de construction ou son contenu est vide.</p>
            </div>
          )}
        </article>
      </div>
    )
  } else {
    const { blocks, isEditing = false, onContentChange, selectedBlockId, onSelectBlock } = props as PageContentPropsOld

    if (!blocks || blocks.length === 0) {
      return (
        <div className="container py-12 mx-auto text-center">
          <p className="text-muted-foreground">Aucun contenu à afficher pour cette page.</p>
        </div>
      )
    }

    const sortedBlocks = [...blocks].sort((a, b) => a.order - b.order)

    return (
      <>
        {sortedBlocks.map((block) => (
          <RenderBlock
            key={block.id}
            block={block}
            isEditing={isEditing}
            onContentChange={
              onContentChange ? (field: string, value: any) => onContentChange(block.id, field, value) : undefined
            }
            selectedBlockId={selectedBlockId}
            onSelectBlock={onSelectBlock}
          />
        ))}
      </>
    )
  }
}

export default PageContent
