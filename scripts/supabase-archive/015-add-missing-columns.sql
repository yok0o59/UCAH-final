-- 015-add-missing-columns.sql
-- Script pour ajouter toutes les colonnes manquantes dans toutes les tables

-- =====================================================
-- 1. AJOUT DES COLONNES MANQUANTES DANS site_config
-- =====================================================

DO $$
BEGIN
    -- site_name
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'site_name') THEN
        ALTER TABLE public.site_config ADD COLUMN site_name TEXT DEFAULT 'Hazebrouck Commerce';
        RAISE NOTICE 'Colonne site_name ajoutée à site_config';
    END IF;
    
    -- site_description
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'site_description') THEN
        ALTER TABLE public.site_config ADD COLUMN site_description TEXT DEFAULT 'Plateforme de commerce local';
        RAISE NOTICE 'Colonne site_description ajoutée à site_config';
    END IF;
    
    -- logo_url
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'logo_url') THEN
        ALTER TABLE public.site_config ADD COLUMN logo_url TEXT;
        RAISE NOTICE 'Colonne logo_url ajoutée à site_config';
    END IF;
    
    -- header_config
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'header_config') THEN
        ALTER TABLE public.site_config ADD COLUMN header_config JSONB DEFAULT '{"navigation": []}'::jsonb;
        RAISE NOTICE 'Colonne header_config ajoutée à site_config';
    END IF;
    
    -- footer_config
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'footer_config') THEN
        ALTER TABLE public.site_config ADD COLUMN footer_config JSONB DEFAULT '{"links": [], "social": []}'::jsonb;
        RAISE NOTICE 'Colonne footer_config ajoutée à site_config';
    END IF;
    
    -- contact_info
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'contact_info') THEN
        ALTER TABLE public.site_config ADD COLUMN contact_info JSONB DEFAULT '{}'::jsonb;
        RAISE NOTICE 'Colonne contact_info ajoutée à site_config';
    END IF;
    
    -- created_at
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'created_at') THEN
        ALTER TABLE public.site_config ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW();
        RAISE NOTICE 'Colonne created_at ajoutée à site_config';
    END IF;
    
    -- updated_at
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'updated_at') THEN
        ALTER TABLE public.site_config ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW();
        RAISE NOTICE 'Colonne updated_at ajoutée à site_config';
    END IF;
END $$;

-- =====================================================
-- 2. AJOUT DES COLONNES MANQUANTES DANS pages
-- =====================================================

DO $$
BEGIN
    -- title
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'title') THEN
        ALTER TABLE public.pages ADD COLUMN title TEXT NOT NULL DEFAULT '';
        RAISE NOTICE 'Colonne title ajoutée à pages';
    END IF;
    
    -- slug
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'slug') THEN
        ALTER TABLE public.pages ADD COLUMN slug TEXT UNIQUE NOT NULL DEFAULT '';
        RAISE NOTICE 'Colonne slug ajoutée à pages';
    END IF;
    
    -- content
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'content') THEN
        ALTER TABLE public.pages ADD COLUMN content JSONB DEFAULT '[]'::jsonb;
        RAISE NOTICE 'Colonne content ajoutée à pages';
    END IF;
    
    -- meta_description
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'meta_description') THEN
        ALTER TABLE public.pages ADD COLUMN meta_description TEXT;
        RAISE NOTICE 'Colonne meta_description ajoutée à pages';
    END IF;
    
    -- is_published
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'is_published') THEN
        ALTER TABLE public.pages ADD COLUMN is_published BOOLEAN DEFAULT false;
        RAISE NOTICE 'Colonne is_published ajoutée à pages';
    END IF;
    
    -- template_id
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'template_id') THEN
        ALTER TABLE public.pages ADD COLUMN template_id UUID;
        RAISE NOTICE 'Colonne template_id ajoutée à pages';
    END IF;
    
    -- created_by
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'created_by') THEN
        ALTER TABLE public.pages ADD COLUMN created_by UUID;
        RAISE NOTICE 'Colonne created_by ajoutée à pages';
    END IF;
    
    -- created_at
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'created_at') THEN
        ALTER TABLE public.pages ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW();
        RAISE NOTICE 'Colonne created_at ajoutée à pages';
    END IF;
    
    -- updated_at
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'updated_at') THEN
        ALTER TABLE public.pages ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW();
        RAISE NOTICE 'Colonne updated_at ajoutée à pages';
    END IF;
END $$;

-- =====================================================
-- 3. AJOUT DES COLONNES MANQUANTES DANS users_profiles
-- =====================================================

DO $$
BEGIN
    -- email
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users_profiles' AND column_name = 'email') THEN
        ALTER TABLE public.users_profiles ADD COLUMN email TEXT;
        RAISE NOTICE 'Colonne email ajoutée à users_profiles';
    END IF;
    
    -- name
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users_profiles' AND column_name = 'name') THEN
        ALTER TABLE public.users_profiles ADD COLUMN name TEXT;
        RAISE NOTICE 'Colonne name ajoutée à users_profiles';
    END IF;
    
    -- role
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users_profiles' AND column_name = 'role') THEN
        ALTER TABLE public.users_profiles ADD COLUMN role TEXT DEFAULT 'user';
        RAISE NOTICE 'Colonne role ajoutée à users_profiles';
    END IF;
    
    -- created_at
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users_profiles' AND column_name = 'created_at') THEN
        ALTER TABLE public.users_profiles ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW();
        RAISE NOTICE 'Colonne created_at ajoutée à users_profiles';
    END IF;
    
    -- updated_at
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users_profiles' AND column_name = 'updated_at') THEN
        ALTER TABLE public.users_profiles ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW();
        RAISE NOTICE 'Colonne updated_at ajoutée à users_profiles';
    END IF;
END $$;

-- =====================================================
-- 4. AJOUT DES COLONNES MANQUANTES DANS commercants
-- =====================================================

DO $$
BEGIN
    -- Supprimer district si elle existe
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'district') THEN
        ALTER TABLE public.commercants DROP COLUMN district;
        RAISE NOTICE 'Colonne district supprimée de commercants';
    END IF;
    
    -- nom
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'nom') THEN
        ALTER TABLE public.commercants ADD COLUMN nom TEXT NOT NULL DEFAULT '';
        RAISE NOTICE 'Colonne nom ajoutée à commercants';
    END IF;
    
    -- description
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'description') THEN
        ALTER TABLE public.commercants ADD COLUMN description TEXT;
        RAISE NOTICE 'Colonne description ajoutée à commercants';
    END IF;
    
    -- adresse
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'adresse') THEN
        ALTER TABLE public.commercants ADD COLUMN adresse TEXT;
        RAISE NOTICE 'Colonne adresse ajoutée à commercants';
    END IF;
    
    -- telephone
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'telephone') THEN
        ALTER TABLE public.commercants ADD COLUMN telephone TEXT;
        RAISE NOTICE 'Colonne telephone ajoutée à commercants';
    END IF;
    
    -- email
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'email') THEN
        ALTER TABLE public.commercants ADD COLUMN email TEXT;
        RAISE NOTICE 'Colonne email ajoutée à commercants';
    END IF;
    
    -- site_web
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'site_web') THEN
        ALTER TABLE public.commercants ADD COLUMN site_web TEXT;
        RAISE NOTICE 'Colonne site_web ajoutée à commercants';
    END IF;
    
    -- horaires
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'horaires') THEN
        ALTER TABLE public.commercants ADD COLUMN horaires JSONB DEFAULT '{}'::jsonb;
        RAISE NOTICE 'Colonne horaires ajoutée à commercants';
    END IF;
    
    -- categories
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'categories') THEN
        ALTER TABLE public.commercants ADD COLUMN categories TEXT[] DEFAULT '{}';
        RAISE NOTICE 'Colonne categories ajoutée à commercants';
    END IF;
    
    -- image_url
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'image_url') THEN
        ALTER TABLE public.commercants ADD COLUMN image_url TEXT;
        RAISE NOTICE 'Colonne image_url ajoutée à commercants';
    END IF;
    
    -- is_active
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'is_active') THEN
        ALTER TABLE public.commercants ADD COLUMN is_active BOOLEAN DEFAULT true;
        RAISE NOTICE 'Colonne is_active ajoutée à commercants';
    END IF;
    
    -- created_at
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'created_at') THEN
        ALTER TABLE public.commercants ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW();
        RAISE NOTICE 'Colonne created_at ajoutée à commercants';
    END IF;
    
    -- updated_at
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'updated_at') THEN
        ALTER TABLE public.commercants ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW();
        RAISE NOTICE 'Colonne updated_at ajoutée à commercants';
    END IF;
END $$;

-- =====================================================
-- 5. CRÉATION DE LA TABLE page_templates SI MANQUANTE
-- =====================================================

CREATE TABLE IF NOT EXISTS public.page_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    template_content JSONB DEFAULT '[]'::jsonb,
    preview_image TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- 6. CRÉATION DE LA TABLE images SI MANQUANTE
-- =====================================================

CREATE TABLE IF NOT EXISTS public.images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    filename TEXT NOT NULL,
    original_name TEXT,
    mime_type TEXT,
    size_bytes INTEGER,
    url TEXT NOT NULL,
    alt_text TEXT,
    uploaded_by UUID,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- 7. MISE À JOUR DES CONTRAINTES ET INDEX
-- =====================================================

-- Ajouter la contrainte CHECK sur role si elle n'existe pas
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.check_constraints 
        WHERE constraint_name LIKE '%role%' 
        AND table_name = 'users_profiles'
    ) THEN
        ALTER TABLE public.users_profiles ADD CONSTRAINT users_profiles_role_check 
        CHECK (role IN ('admin', 'user'));
        RAISE NOTICE 'Contrainte CHECK ajoutée sur users_profiles.role';
    END IF;
EXCEPTION
    WHEN OTHERS THEN
        RAISE NOTICE 'Contrainte CHECK sur role déjà existante ou erreur: %', SQLERRM;
END $$;

-- Ajouter la contrainte unique sur slug si elle n'existe pas
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE constraint_name LIKE '%slug%' 
        AND table_name = 'pages'
        AND constraint_type = 'UNIQUE'
    ) THEN
        ALTER TABLE public.pages ADD CONSTRAINT pages_slug_unique UNIQUE (slug);
        RAISE NOTICE 'Contrainte UNIQUE ajoutée sur pages.slug';
    END IF;
EXCEPTION
    WHEN OTHERS THEN
        RAISE NOTICE 'Contrainte UNIQUE sur slug déjà existante ou erreur: %', SQLERRM;
END $$;

-- =====================================================
-- 8. INSERTION DES DONNÉES DE BASE
-- =====================================================

-- Insérer la configuration de site par défaut
INSERT INTO public.site_config (id, site_name, site_description, header_config, footer_config, contact_info)
VALUES (
    1,
    'Hazebrouck Commerce',
    'Plateforme de commerce local d''Hazebrouck',
    '{"navigation": [{"title": "Accueil", "href": "/"}, {"title": "Commerçants", "href": "/commercants"}]}'::jsonb,
    '{"links": [{"title": "Mentions légales", "href": "/mentions-legales"}], "social": []}'::jsonb,
    '{"address": "Hazebrouck, France", "phone": "", "email": ""}'::jsonb
) ON CONFLICT (id) DO UPDATE SET
    site_name = EXCLUDED.site_name,
    site_description = EXCLUDED.site_description,
    header_config = EXCLUDED.header_config,
    footer_config = EXCLUDED.footer_config,
    contact_info = EXCLUDED.contact_info,
    updated_at = NOW();

-- Insérer les modèles de pages par défaut
INSERT INTO public.page_templates (name, description, template_content, preview_image)
VALUES 
    (
        'Page Standard',
        'Modèle de page standard avec titre et contenu',
        '[{"type": "heading", "content": "Titre de la page"}, {"type": "paragraph", "content": "Contenu de la page..."}]'::jsonb,
        '/standard-template-page.png'
    ),
    (
        'Article/Actualité',
        'Modèle pour les articles et actualités',
        '[{"type": "heading", "content": "Titre de l''article"}, {"type": "image", "src": "/article-main-image.png", "alt": "Image principale"}, {"type": "paragraph", "content": "Contenu de l''article..."}]'::jsonb,
        '/actualite-template.png'
    ),
    (
        'Service/Produit',
        'Modèle pour présenter un service ou produit',
        '[{"type": "heading", "content": "Nom du service"}, {"type": "paragraph", "content": "Description du service..."}, {"type": "list", "items": ["Avantage 1", "Avantage 2", "Avantage 3"]}]'::jsonb,
        '/template-page-service-produit.png'
    )
ON CONFLICT (name) DO NOTHING;

-- =====================================================
-- 9. DIAGNOSTIC FINAL
-- =====================================================

SELECT 'COLONNES AJOUTÉES AVEC SUCCÈS!' as status;

-- Vérifier les colonnes de site_config
SELECT 
    'site_config columns:' as table_name,
    column_name,
    data_type,
    is_nullable
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'site_config'
ORDER BY ordinal_position;

-- Vérifier les colonnes de pages
SELECT 
    'pages columns:' as table_name,
    column_name,
    data_type,
    is_nullable
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'pages'
ORDER BY ordinal_position;

-- Vérifier les colonnes de users_profiles
SELECT 
    'users_profiles columns:' as table_name,
    column_name,
    data_type,
    is_nullable
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'users_profiles'
ORDER BY ordinal_position;

-- Vérifier les colonnes de commercants
SELECT 
    'commercants columns:' as table_name,
    column_name,
    data_type,
    is_nullable
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'commercants'
ORDER BY ordinal_position;
