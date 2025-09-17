-- 013-complete-database-structure-check.sql
-- Script complet pour vérifier et créer toutes les structures de base de données nécessaires

-- =====================================================
-- 1. CRÉATION DES TABLES SI ELLES N'EXISTENT PAS
-- =====================================================

-- Table users_profiles
CREATE TABLE IF NOT EXISTS public.users_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT,
    name TEXT,
    role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'user')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table site_config
CREATE TABLE IF NOT EXISTS public.site_config (
    id INTEGER PRIMARY KEY DEFAULT 1,
    site_name TEXT DEFAULT 'Hazebrouck Commerce',
    site_description TEXT DEFAULT 'Plateforme de commerce local',
    logo_url TEXT,
    header_config JSONB DEFAULT '{"navigation": []}'::jsonb,
    footer_config JSONB DEFAULT '{"links": [], "social": []}'::jsonb,
    contact_info JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT single_config_row CHECK (id = 1)
);

-- Table commercants
CREATE TABLE IF NOT EXISTS public.commercants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nom TEXT NOT NULL,
    description TEXT,
    adresse TEXT,
    telephone TEXT,
    email TEXT,
    site_web TEXT,
    horaires JSONB DEFAULT '{}'::jsonb,
    categories TEXT[] DEFAULT '{}',
    image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table pages
CREATE TABLE IF NOT EXISTS public.pages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    content JSONB DEFAULT '[]'::jsonb,
    meta_description TEXT,
    is_published BOOLEAN DEFAULT false,
    template_id UUID,
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table page_templates
CREATE TABLE IF NOT EXISTS public.page_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    template_content JSONB DEFAULT '[]'::jsonb,
    preview_image TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table images
CREATE TABLE IF NOT EXISTS public.images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    filename TEXT NOT NULL,
    original_name TEXT,
    mime_type TEXT,
    size_bytes INTEGER,
    url TEXT NOT NULL,
    alt_text TEXT,
    uploaded_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- 2. AJOUT DES COLONNES MANQUANTES
-- =====================================================

-- Vérifier et ajouter les colonnes manquantes dans users_profiles
DO $$
BEGIN
    -- Colonne email
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users_profiles' AND column_name = 'email') THEN
        ALTER TABLE public.users_profiles ADD COLUMN email TEXT;
    END IF;
    
    -- Colonne name
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users_profiles' AND column_name = 'name') THEN
        ALTER TABLE public.users_profiles ADD COLUMN name TEXT;
    END IF;
    
    -- Colonne role
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users_profiles' AND column_name = 'role') THEN
        ALTER TABLE public.users_profiles ADD COLUMN role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'user'));
    END IF;
    
    -- Colonne created_at
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users_profiles' AND column_name = 'created_at') THEN
        ALTER TABLE public.users_profiles ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW();
    END IF;
    
    -- Colonne updated_at
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users_profiles' AND column_name = 'updated_at') THEN
        ALTER TABLE public.users_profiles ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW();
    END IF;
END $$;

-- Vérifier et ajouter les colonnes manquantes dans commercants
DO $$
BEGIN
    -- Supprimer la colonne district si elle existe
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'district') THEN
        ALTER TABLE public.commercants DROP COLUMN district;
    END IF;
    
    -- S'assurer que toutes les colonnes nécessaires existent
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'nom') THEN
        ALTER TABLE public.commercants ADD COLUMN nom TEXT NOT NULL DEFAULT '';
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'description') THEN
        ALTER TABLE public.commercants ADD COLUMN description TEXT;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'adresse') THEN
        ALTER TABLE public.commercants ADD COLUMN adresse TEXT;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'telephone') THEN
        ALTER TABLE public.commercants ADD COLUMN telephone TEXT;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'email') THEN
        ALTER TABLE public.commercants ADD COLUMN email TEXT;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'site_web') THEN
        ALTER TABLE public.commercants ADD COLUMN site_web TEXT;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'horaires') THEN
        ALTER TABLE public.commercants ADD COLUMN horaires JSONB DEFAULT '{}'::jsonb;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'categories') THEN
        ALTER TABLE public.commercants ADD COLUMN categories TEXT[] DEFAULT '{}';
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'image_url') THEN
        ALTER TABLE public.commercants ADD COLUMN image_url TEXT;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'is_active') THEN
        ALTER TABLE public.commercants ADD COLUMN is_active BOOLEAN DEFAULT true;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'created_at') THEN
        ALTER TABLE public.commercants ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW();
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'commercants' AND column_name = 'updated_at') THEN
        ALTER TABLE public.commercants ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW();
    END IF;
END $$;

-- Vérifier et ajouter les colonnes manquantes dans pages
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'pages' AND column_name = 'content') THEN
        ALTER TABLE public.pages ADD COLUMN content JSONB DEFAULT '[]'::jsonb;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'pages' AND column_name = 'meta_description') THEN
        ALTER TABLE public.pages ADD COLUMN meta_description TEXT;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'pages' AND column_name = 'is_published') THEN
        ALTER TABLE public.pages ADD COLUMN is_published BOOLEAN DEFAULT false;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'pages' AND column_name = 'template_id') THEN
        ALTER TABLE public.pages ADD COLUMN template_id UUID;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'pages' AND column_name = 'created_by') THEN
        ALTER TABLE public.pages ADD COLUMN created_by UUID REFERENCES auth.users(id);
    END IF;
END $$;

-- =====================================================
-- 3. INSERTION DES DONNÉES DE BASE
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
) ON CONFLICT (id) DO NOTHING;

-- Insérer les modèles de pages par défaut
INSERT INTO public.page_templates (id, name, description, template_content, preview_image)
VALUES 
    (
        gen_random_uuid(),
        'Page Standard',
        'Modèle de page standard avec titre et contenu',
        '[{"type": "heading", "content": "Titre de la page"}, {"type": "paragraph", "content": "Contenu de la page..."}]'::jsonb,
        '/standard-template-page.png'
    ),
    (
        gen_random_uuid(),
        'Article/Actualité',
        'Modèle pour les articles et actualités',
        '[{"type": "heading", "content": "Titre de l''article"}, {"type": "image", "src": "/article-main-image.png", "alt": "Image principale"}, {"type": "paragraph", "content": "Contenu de l''article..."}]'::jsonb,
        '/actualite-template.png'
    ),
    (
        gen_random_uuid(),
        'Service/Produit',
        'Modèle pour présenter un service ou produit',
        '[{"type": "heading", "content": "Nom du service"}, {"type": "paragraph", "content": "Description du service..."}, {"type": "list", "items": ["Avantage 1", "Avantage 2", "Avantage 3"]}]'::jsonb,
        '/template-page-service-produit.png'
    )
ON CONFLICT DO NOTHING;

-- =====================================================
-- 4. CRÉATION DES FONCTIONS UTILITAIRES
-- =====================================================

-- Fonction pour vérifier si l'utilisateur actuel est admin
CREATE OR REPLACE FUNCTION public.is_current_user_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.users_profiles 
        WHERE id = auth.uid() AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- 5. ACTIVATION DE RLS ET CRÉATION DES POLITIQUES
-- =====================================================

-- Activer RLS sur toutes les tables
ALTER TABLE public.users_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.commercants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.images ENABLE ROW LEVEL SECURITY;

-- Supprimer toutes les politiques existantes pour éviter les conflits
DROP POLICY IF EXISTS "Users can view own profile" ON public.users_profiles;
DROP POLICY IF EXISTS "Admins can manage all profiles" ON public.users_profiles;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.site_config;
DROP POLICY IF EXISTS "Admins can manage site config" ON public.site_config;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.commercants;
DROP POLICY IF EXISTS "Admins can manage commercants" ON public.commercants;
DROP POLICY IF EXISTS "Enable read access for published pages" ON public.pages;
DROP POLICY IF EXISTS "Admins can read all pages" ON public.pages;
DROP POLICY IF EXISTS "Admins can insert pages" ON public.pages;
DROP POLICY IF EXISTS "Admins can update pages" ON public.pages;
DROP POLICY IF EXISTS "Admins can delete pages" ON public.pages;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.page_templates;
DROP POLICY IF EXISTS "Admins can manage page templates" ON public.page_templates;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.images;
DROP POLICY IF EXISTS "Admins can manage images" ON public.images;

-- Politiques pour users_profiles
CREATE POLICY "Users can view own profile" ON public.users_profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins can manage all profiles" ON public.users_profiles
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users_profiles up 
            WHERE up.id = auth.uid() AND up.role = 'admin'
        )
    );

-- Politiques pour site_config
CREATE POLICY "Enable read access for all users" ON public.site_config
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage site config" ON public.site_config
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users_profiles up 
            WHERE up.id = auth.uid() AND up.role = 'admin'
        )
    );

-- Politiques pour commercants
CREATE POLICY "Enable read access for all users" ON public.commercants
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage commercants" ON public.commercants
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users_profiles up 
            WHERE up.id = auth.uid() AND up.role = 'admin'
        )
    );

-- Politiques pour pages
CREATE POLICY "Enable read access for published pages" ON public.pages
    FOR SELECT USING (is_published = true);

CREATE POLICY "Admins can read all pages" ON public.pages
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.users_profiles up 
            WHERE up.id = auth.uid() AND up.role = 'admin'
        )
    );

CREATE POLICY "Admins can insert pages" ON public.pages
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.users_profiles up 
            WHERE up.id = auth.uid() AND up.role = 'admin'
        )
    );

CREATE POLICY "Admins can update pages" ON public.pages
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.users_profiles up 
            WHERE up.id = auth.uid() AND up.role = 'admin'
        )
    ) WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.users_profiles up 
            WHERE up.id = auth.uid() AND up.role = 'admin'
        )
    );

CREATE POLICY "Admins can delete pages" ON public.pages
    FOR DELETE USING (
        EXISTS (
            SELECT 1 FROM public.users_profiles up 
            WHERE up.id = auth.uid() AND up.role = 'admin'
        )
    );

-- Politiques pour page_templates
CREATE POLICY "Enable read access for all users" ON public.page_templates
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage page templates" ON public.page_templates
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users_profiles up 
            WHERE up.id = auth.uid() AND up.role = 'admin'
        )
    );

-- Politiques pour images
CREATE POLICY "Enable read access for all users" ON public.images
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage images" ON public.images
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users_profiles up 
            WHERE up.id = auth.uid() AND up.role = 'admin'
        )
    );

-- =====================================================
-- 6. CRÉATION DE L'UTILISATEUR ADMIN
-- =====================================================

-- S'assurer que l'utilisateur actuel a un profil admin
INSERT INTO public.users_profiles (id, email, name, role)
SELECT 
    auth.uid(),
    COALESCE(auth.email(), 'admin@hazebrouck-commerce.fr'),
    'Administrateur',
    'admin'
WHERE auth.uid() IS NOT NULL
ON CONFLICT (id) DO UPDATE SET
    role = 'admin',
    email = COALESCE(EXCLUDED.email, users_profiles.email),
    name = COALESCE(EXCLUDED.name, users_profiles.name),
    updated_at = NOW();

-- =====================================================
-- 7. DIAGNOSTIC FINAL
-- =====================================================

-- Afficher un résumé de la structure créée
SELECT 'DIAGNOSTIC FINAL:' as info;

SELECT 
    'Tables créées:' as info,
    COUNT(*) as count
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('users_profiles', 'site_config', 'commercants', 'pages', 'page_templates', 'images');

SELECT 
    'Utilisateur actuel:' as info,
    auth.uid() as user_id,
    auth.email() as email;

SELECT 
    'Profil admin:' as info,
    up.id,
    up.email,
    up.name,
    up.role
FROM public.users_profiles up 
WHERE up.id = auth.uid();

SELECT 
    'Fonction admin:' as info,
    public.is_current_user_admin() as is_admin;

SELECT 'Script 013-complete-database-structure-check.sql exécuté avec succès!' AS status;
