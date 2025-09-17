#!/usr/bin/env node

/**
 * Script final pour restaurer complètement le site Supabase original
 */

const fs = require('fs');

// Créer lib/data.ts original pour les fonctions de données
const originalDataFile = `import { getSupabase } from "./supabase"

const supabase = getSupabase()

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
}`;

// Créer lib/types.ts manquant
const typesFile = `export interface ContentBlock {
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
}`;

function main() {
  console.log('🔧 Restauration finale du site Supabase...\n');
  
  try {
    // Créer lib/data.ts
    fs.writeFileSync('lib/data.ts', originalDataFile);
    console.log('✅ lib/data.ts créé');
    
    // Créer lib/types.ts
    fs.writeFileSync('lib/types.ts', typesFile);
    console.log('✅ lib/types.ts créé');
    
    console.log('\n✨ Restauration terminée !');
    console.log('📋 Le site devrait maintenant fonctionner avec Supabase');
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  }
}

main();


