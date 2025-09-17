export interface ContentBlock {
  id?: string
  type: string
  content: any
}

export interface NavItem {
  id: string
  name: string
  href: string
  order: number
}

export interface SiteConfig {
  id: string
  header_title: string
  header_subtitle: string
  header_logo_url: string
  header_navigation: NavItem[]
  footer_text: string
  contact_email: string
  contact_phone: string
  social_facebook: string | null
  social_instagram: string | null
  social_twitter: string | null
  created_at: string
  updated_at: string
}

export interface Commercant {
  id: string
  nom: string
  description: string | null
  adresse: string | null
  telephone: string | null
  email: string | null
  site_web: string | null
  image_url: string | null
  categorie: string | null
  horaires: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Page {
  id: string
  title: string
  slug: string
  content: ContentBlock[] | null
  template: string
  category: string | null
  tags: string[] | null
  featured_image: string | null
  is_published: boolean
  seo_title: string | null
  seo_description: string | null
  seo_keywords: string | null
  seo_og_image: string | null
  created_at: string
  updated_at: string
}