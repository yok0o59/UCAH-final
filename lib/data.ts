import { getSupabase } from "./supabase"

const supabase = getSupabase()

// Types
export interface Page {
  id: string
  title: string
  slug: string
  content: ContentBlock[]
  is_published: boolean
  created_at: string
  updated_at: string
}

export interface ContentBlock {
  id: string
  type: 'text' | 'image' | 'button' | 'video' | 'gallery'
  content: string
  props?: Record<string, any>
  order: number
}

// API Functions
export async function getPages() {
  const { data, error } = await supabase
    .from("pages")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false })

  return { data, error }
}

export async function getPageBySlug(slug: string) {
  const { data, error } = await supabase
    .from("pages")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single()

  return { data, error }
}

export async function getCommercants() {
  const { data, error } = await supabase
    .from("commercants")
    .select("*")
    .eq("is_active", true)
    .order("nom")

  return { data, error }
}

export async function getSiteConfig() {
  const { data, error } = await supabase
    .from("site_config")
    .select("*")
    .eq("id", 1)
    .single()

  return { data, error }
}

// Hook pour l'éditeur de pages
export function useData() {
  return {
    pages: [],
    loading: false,
    error: null,
    createPage: async (page: Partial<Page>) => {
      const { data, error } = await supabase
        .from("pages")
        .insert([page])
        .select()
        .single()
      return { data, error }
    },
    updatePage: async (id: string, page: Partial<Page>) => {
      const { data, error } = await supabase
        .from("pages")
        .update(page)
        .eq("id", id)
        .select()
        .single()
      return { data, error }
    },
    deletePage: async (id: string) => {
      const { error } = await supabase
        .from("pages")
        .delete()
        .eq("id", id)
      return { error }
    }
  }
}