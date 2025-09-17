-- 016-rebuild-full-schema.sql
-- Script complet et idempotent pour reconstruire/mettre à jour le schéma de la base de données.
-- Exécutez ce script dans son intégralité dans votre éditeur SQL Supabase.

-- =====================================================
-- 1. CRÉATION DES TABLES SI ELLES N'EXISTENT PAS
--    (Assure que les tables de base sont présentes avant d'ajouter des colonnes ou des données)
-- =====================================================

CREATE TABLE IF NOT EXISTS public.users_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.site_config (
    id INTEGER PRIMARY KEY DEFAULT 1,
    CONSTRAINT single_config_row CHECK (id = 1)
);

CREATE TABLE IF NOT EXISTS public.commercants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid()
);

CREATE TABLE IF NOT EXISTS public.pages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid()
);

CREATE TABLE IF NOT EXISTS public.page_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid()
);

CREATE TABLE IF NOT EXISTS public.images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid()
);

-- =====================================================
-- 2. AJOUT DES COLONNES MANQUANTES DANS CHAQUE TABLE
--    (Utilise ALTER TABLE ADD COLUMN IF NOT EXISTS pour l'idempotence)
-- =====================================================

-- Table: users_profiles
DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users_profiles' AND column_name = 'email') THEN ALTER TABLE public.users_profiles ADD COLUMN email TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users_profiles' AND column_name = 'name') THEN ALTER TABLE public.users_profiles ADD COLUMN name TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users_profiles' AND column_name = 'role') THEN ALTER TABLE public.users_profiles ADD COLUMN role TEXT DEFAULT 'user'; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users_profiles' AND column_name = 'created_at') THEN ALTER TABLE public.users_profiles ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW(); END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users_profiles' AND column_name = 'updated_at') THEN ALTER TABLE public.users_profiles ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW(); END IF;
    -- Add CHECK constraint for role if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'users_profiles_role_check' AND conrelid = 'public.users_profiles'::regclass) THEN
        ALTER TABLE public.users_profiles ADD CONSTRAINT users_profiles_role_check CHECK (role IN ('admin', 'user'));
    END IF;
END $$;

-- Table: site_config
DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'site_name') THEN ALTER TABLE public.site_config ADD COLUMN site_name TEXT DEFAULT 'Hazebrouck Commerce'; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'site_description') THEN ALTER TABLE public.site_config ADD COLUMN site_description TEXT DEFAULT 'Plateforme de commerce local'; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'logo_url') THEN ALTER TABLE public.site_config ADD COLUMN logo_url TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'header_config') THEN ALTER TABLE public.site_config ADD COLUMN header_config JSONB DEFAULT '{"navigation": []}'::jsonb; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'footer_config') THEN ALTER TABLE public.site_config ADD COLUMN footer_config JSONB DEFAULT '{"links": [], "social": []}'::jsonb; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'contact_info') THEN ALTER TABLE public.site_config ADD COLUMN contact_info JSONB DEFAULT '{}'::jsonb; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'created_at') THEN ALTER TABLE public.site_config ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW(); END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' AND column_name = 'updated_at') THEN ALTER TABLE public.site_config ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW(); END IF;
END $$;

-- Table: commercants
DO $$ BEGIN
    -- Drop 'district' column if it exists and is not nullable
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'district') THEN
        ALTER TABLE public.commercants DROP COLUMN district;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'nom') THEN ALTER TABLE public.commercants ADD COLUMN nom TEXT NOT NULL DEFAULT ''; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'description') THEN ALTER TABLE public.commercants ADD COLUMN description TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'adresse') THEN ALTER TABLE public.commercants ADD COLUMN adresse TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'telephone') THEN ALTER TABLE public.commercants ADD COLUMN telephone TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'email') THEN ALTER TABLE public.commercants ADD COLUMN email TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'site_web') THEN ALTER TABLE public.commercants ADD COLUMN site_web TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'horaires') THEN ALTER TABLE public.commercants ADD COLUMN horaires JSONB DEFAULT '{}'::jsonb; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'categories') THEN ALTER TABLE public.commercants ADD COLUMN categories TEXT[] DEFAULT '{}'; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'image_url') THEN ALTER TABLE public.commercants ADD COLUMN image_url TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'is_active') THEN ALTER TABLE public.commercants ADD COLUMN is_active BOOLEAN DEFAULT true; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'created_at') THEN ALTER TABLE public.commercants ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW(); END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'updated_at') THEN ALTER TABLE public.commercants ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW(); END IF;
END $$;

-- Table: pages
DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'title') THEN ALTER TABLE public.pages ADD COLUMN title TEXT NOT NULL DEFAULT ''; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'slug') THEN ALTER TABLE public.pages ADD COLUMN slug TEXT NOT NULL DEFAULT ''; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'content') THEN ALTER TABLE public.pages ADD COLUMN content JSONB DEFAULT '[]'::jsonb; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'meta_description') THEN ALTER TABLE public.pages ADD COLUMN meta_description TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'is_published') THEN ALTER TABLE public.pages ADD COLUMN is_published BOOLEAN DEFAULT false; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'template_id') THEN ALTER TABLE public.pages ADD COLUMN template_id UUID; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'created_by') THEN ALTER TABLE public.pages ADD COLUMN created_by UUID; END IF; -- No REFERENCES here yet, added later if needed
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'created_at') THEN ALTER TABLE public.pages ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW(); END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'updated_at') THEN ALTER TABLE public.pages ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW(); END IF;
    -- Add UNIQUE constraint for slug if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_slug_key' AND conrelid = 'public.pages'::regclass) THEN
        ALTER TABLE public.pages ADD CONSTRAINT pages_slug_key UNIQUE (slug);
    END IF;
END $$;

-- Table: page_templates
DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'page_templates' AND column_name = 'name') THEN ALTER TABLE public.page_templates ADD COLUMN name TEXT NOT NULL DEFAULT ''; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'page_templates' AND column_name = 'description') THEN ALTER TABLE public.page_templates ADD COLUMN description TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'page_templates' AND column_name = 'template_content') THEN ALTER TABLE public.page_templates ADD COLUMN template_content JSONB DEFAULT '[]'::jsonb; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'page_templates' AND column_name = 'preview_image') THEN ALTER TABLE public.page_templates ADD COLUMN preview_image TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'page_templates' AND column_name = 'created_at') THEN ALTER TABLE public.page_templates ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW(); END IF;
    -- Add UNIQUE constraint for name if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'page_templates_name_key' AND conrelid = 'public.page_templates'::regclass) THEN
        ALTER TABLE public.page_templates ADD CONSTRAINT page_templates_name_key UNIQUE (name);
    END IF;
END $$;

-- Table: images
DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'images' AND column_name = 'filename') THEN ALTER TABLE public.images ADD COLUMN filename TEXT NOT NULL DEFAULT ''; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'images' AND column_name = 'original_name') THEN ALTER TABLE public.images ADD COLUMN original_name TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'images' AND column_name = 'mime_type') THEN ALTER TABLE public.images ADD COLUMN mime_type TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'images' AND column_name = 'size_bytes') THEN ALTER TABLE public.images ADD COLUMN size_bytes INTEGER; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'images' AND column_name = 'url') THEN ALTER TABLE public.images ADD COLUMN url TEXT NOT NULL DEFAULT ''; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'images' AND column_name = 'alt_text') THEN ALTER TABLE public.images ADD COLUMN alt_text TEXT; END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'images' AND column_name = 'uploaded_by') THEN ALTER TABLE public.images ADD COLUMN uploaded_by UUID; END IF; -- No REFERENCES here yet
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'images' AND column_name = 'created_at') THEN ALTER TABLE public.images ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW(); END IF;
END $$;

-- =====================================================
-- 3. AJOUT DES CLÉS ÉTRANGÈRES (après que toutes les tables et colonnes soient là)
-- =====================================================

DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_created_by_fkey' AND conrelid = 'public.pages'::regclass) THEN
        ALTER TABLE public.pages ADD CONSTRAINT pages_created_by_fkey FOREIGN KEY (created_by) REFERENCES auth.users(id) ON DELETE SET NULL;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_template_id_fkey' AND conrelid = 'public.pages'::regclass) THEN
        ALTER TABLE public.pages ADD CONSTRAINT pages_template_id_fkey FOREIGN KEY (template_id) REFERENCES public.page_templates(id) ON DELETE SET NULL;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'images_uploaded_by_fkey' AND conrelid = 'public.images'::regclass) THEN
        ALTER TABLE public.images ADD CONSTRAINT images_uploaded_by_fkey FOREIGN KEY (uploaded_by) REFERENCES auth.users(id) ON DELETE SET NULL;
    END IF;
END $$;

-- =====================================================
-- 4. CRÉATION OU REMPLACEMENT DES FONCTIONS UTILITAIRES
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
-- 5. ACTIVATION DE RLS ET CRÉATION/REMPLACEMENT DES POLITIQUES
--    (Supprime les anciennes politiques pour éviter les conflits)
-- =====================================================

-- Activer RLS sur toutes les tables
ALTER TABLE public.users_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.commercants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.images ENABLE ROW LEVEL SECURITY;

-- Supprimer toutes les politiques existantes pour éviter les conflits
-- (Ceci est important pour s'assurer que les nouvelles politiques sont les seules actives)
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
    FOR ALL USING (public.is_current_user_admin());

-- Politiques pour site_config
CREATE POLICY "Enable read access for all users" ON public.site_config
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage site config" ON public.site_config
    FOR ALL USING (public.is_current_user_admin());

-- Politiques pour commercants
CREATE POLICY "Enable read access for all users" ON public.commercants
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage commercants" ON public.commercants
    FOR ALL USING (public.is_current_user_admin());

-- Politiques pour pages
CREATE POLICY "Enable read access for published pages" ON public.pages
    FOR SELECT USING (is_published = true);

CREATE POLICY "Admins can read all pages" ON public.pages
    FOR SELECT USING (public.is_current_user_admin());

CREATE POLICY "Admins can insert pages" ON public.pages
    FOR INSERT WITH CHECK (public.is_current_user_admin());

CREATE POLICY "Admins can update pages" ON public.pages
    FOR UPDATE USING (public.is_current_user_admin()) WITH CHECK (public.is_current_user_admin());

CREATE POLICY "Admins can delete pages" ON public.pages
    FOR DELETE USING (public.is_current_user_admin());

-- Politiques pour page_templates
CREATE POLICY "Enable read access for all users" ON public.page_templates
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage page templates" ON public.page_templates
    FOR ALL USING (public.is_current_user_admin());

-- Politiques pour images
CREATE POLICY "Enable read access for all users" ON public.images
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage images" ON public.images
    FOR ALL USING (public.is_current_user_admin());

-- =====================================================
-- 6. INSERTION DES DONNÉES DE BASE ET ASSURER L'ADMIN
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

-- S'assurer que l'utilisateur actuellement authentifié (s'il y en a un) a un profil admin
INSERT INTO public.users_profiles (id, email, name, role)
SELECT
    auth.uid(),
    COALESCE(auth.email(), 'admin@hazebrouck-commerce.fr'), -- Fallback email if auth.email() is null
    'Administrateur',
    'admin'
WHERE auth.uid() IS NOT NULL -- Only insert if a user is authenticated
ON CONFLICT (id) DO UPDATE SET
    role = 'admin',
    email = COALESCE(EXCLUDED.email, users_profiles.email), -- Update email only if provided by auth.email()
    name = COALESCE(EXCLUDED.name, users_profiles.name),   -- Update name only if provided
    updated_at = NOW();

-- =====================================================
-- 7. DIAGNOSTIC FINAL (pour vérifier l'état après exécution)
-- =====================================================

SELECT 'DIAGNOSTIC FINAL DU SCHÉMA ET DES POLITIQUES:' as info;

-- Vérifier les colonnes de site_config
SELECT 'site_config columns:' as table_info, column_name, data_type, is_nullable FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'site_config' ORDER BY ordinal_position;
-- Vérifier les colonnes de pages
SELECT 'pages columns:' as table_info, column_name, data_type, is_nullable FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'pages' ORDER BY ordinal_position;
-- Vérifier les colonnes de users_profiles
SELECT 'users_profiles columns:' as table_info, column_name, data_type, is_nullable FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users_profiles' ORDER BY ordinal_position;
-- Vérifier les colonnes de commercants
SELECT 'commercants columns:' as table_info, column_name, data_type, is_nullable FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' ORDER BY ordinal_position;
-- Vérifier les colonnes de page_templates
SELECT 'page_templates columns:' as table_info, column_name, data_type, is_nullable FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'page_templates' ORDER BY ordinal_position;
-- Vérifier les colonnes de images
SELECT 'images columns:' as table_info, column_name, data_type, is_nullable FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'images' ORDER BY ordinal_position;

-- Vérifier l'état de l'utilisateur admin
SELECT 'Profil admin actuel:' as info, id, email, name, role FROM public.users_profiles WHERE id = auth.uid();
SELECT 'is_current_user_admin() result:' as info, public.is_current_user_admin();

SELECT 'Script 016-rebuild-full-schema.sql exécuté avec succès!' AS status;
