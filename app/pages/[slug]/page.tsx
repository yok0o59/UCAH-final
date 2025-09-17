import { notFound } from "next/navigation"
import { Metadata } from "next"
import { pagesQueries } from "@/lib/postgresql"

interface PageProps {
  params: {
    slug: string
  }
}

interface PageData {
  id: string
  title: string
  slug: string
  content: string
  description?: string
  image_url?: string
  is_published: boolean
  created_at: string
  updated_at: string
}

async function getPageBySlug(slug: string): Promise<PageData | null> {
  try {
    const result = await pagesQueries.getBySlug(slug)
    return result.rows[0] || null
  } catch (error) {
    console.error('Error fetching page:', error)
    return null
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const page = await getPageBySlug(slug)
  
  if (!page) {
    return {
      title: 'Page non trouvée',
      description: 'Cette page n\'existe pas ou n\'est plus disponible.'
    }
  }

  return {
    title: page.title,
    description: page.description || `Découvrez ${page.title} sur notre site`,
    openGraph: {
      title: page.title,
      description: page.description || `Découvrez ${page.title} sur notre site`,
      images: page.image_url ? [page.image_url] : [],
    },
  }
}

export default async function PageDetail({ params }: PageProps) {
  const { slug } = await params
  const page = await getPageBySlug(slug)

  if (!page) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header de la page */}
      <section className="bg-gradient-to-br from-teal-50 to-blue-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {page.title}
            </h1>
            {page.description && (
              <p className="text-xl text-gray-600 leading-relaxed">
                {page.description}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Contenu de la page */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {page.image_url && (
              <div className="mb-12">
                <img 
                  src={page.image_url} 
                  alt={page.title}
                  className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-lg"
                />
              </div>
            )}
            
            <div 
              className="prose prose-lg max-w-none prose-teal"
              dangerouslySetInnerHTML={{ __html: page.content }}
            />
            
            <div className="mt-12 pt-8 border-t border-gray-200 text-sm text-gray-500">
              <p>Dernière mise à jour : {new Date(page.updated_at).toLocaleDateString('fr-FR')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}