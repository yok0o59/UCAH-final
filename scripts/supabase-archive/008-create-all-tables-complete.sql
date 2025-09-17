-- Script complet pour créer toutes les tables nécessaires
-- Exécuter ce script pour s'assurer que toutes les tables existent

-- Activer les extensions nécessaires
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Fonction pour mettre à jour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 1. Table users_profiles (pour l'authentification admin)
DROP TABLE IF EXISTS users_profiles CASCADE;
CREATE TABLE users_profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255),
    role VARCHAR(50) DEFAULT 'user', -- 'admin' ou 'user'
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS pour users_profiles
ALTER TABLE users_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON users_profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users_profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON users_profiles
    FOR SELECT USING (EXISTS (
        SELECT 1 FROM users_profiles up_check
        WHERE up_check.id = auth.uid() AND up_check.role = 'admin'
    ));

CREATE POLICY "Admins can manage all profiles" ON users_profiles
    FOR ALL USING (EXISTS (
        SELECT 1 FROM users_profiles up_check
        WHERE up_check.id = auth.uid() AND up_check.role = 'admin'
    ));


-- Trigger pour users_profiles
CREATE TRIGGER update_users_profiles_updated_at
    BEFORE UPDATE ON users_profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 2. Table site_config (SINGLE ROW for all config)
DROP TABLE IF EXISTS site_config CASCADE;
CREATE TABLE site_config (
    id INT PRIMARY KEY DEFAULT 1, -- Ensures only one row
    header_logo_url TEXT,
    header_title TEXT,
    header_subtitle TEXT,
    header_navigation JSONB DEFAULT '[]'::jsonb,
    footer_logo_url TEXT,
    footer_title TEXT,
    footer_description TEXT,
    contact_email TEXT,
    contact_phone TEXT,
    contact_address TEXT,
    social_links JSONB DEFAULT '[]'::jsonb, -- [{platform: "facebook", url: "..."}, ...]
    footer_links JSONB DEFAULT '[]'::jsonb, -- [{name: "Mentions", href: "/mentions"}, ...]
    footer_navigation JSONB DEFAULT '[]'::jsonb, -- [{name: "Accueil", href: "/"}, ...]
    footer_copyright TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT single_row_constraint CHECK (id = 1)
);

-- RLS pour site_config
ALTER TABLE site_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read site config" ON site_config
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage site config" ON site_config
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users_profiles
            WHERE users_profiles.id = auth.uid()
            AND users_profiles.role = 'admin'
        )
    );

-- Trigger pour site_config
CREATE TRIGGER update_site_config_updated_at
    BEFORE UPDATE ON site_config
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Insert default config row if not exists
INSERT INTO site_config (id) VALUES (1) ON CONFLICT (id) DO NOTHING;


-- 3. Table commercants
DROP TABLE IF EXISTS commercants CASCADE;
CREATE TABLE commercants (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    phone VARCHAR(50),
    email VARCHAR(255),
    website VARCHAR(255),
    description TEXT,
    image TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour commercants
CREATE INDEX idx_commercants_category ON commercants(category);
CREATE INDEX idx_commercants_active ON commercants(is_active);

-- RLS pour commercants
ALTER TABLE commercants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view active commercants" ON commercants
    FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage commercants" ON commercants
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users_profiles
            WHERE users_profiles.id = auth.uid()
            AND users_profiles.role = 'admin'
        )
    );

-- Trigger pour commercants
CREATE TRIGGER update_commercants_updated_at
    BEFORE UPDATE ON commercants
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 4. Table pages
DROP TABLE IF EXISTS pages CASCADE;
CREATE TABLE pages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    content JSONB DEFAULT '[]'::jsonb, -- Assurez-vous que c'est bien JSONB
    is_published BOOLEAN DEFAULT false,
    category VARCHAR(100),
    tags TEXT[],
    featured_image TEXT,
    seo_title VARCHAR(255),
    seo_description TEXT,
    seo_keywords TEXT,
    seo_og_image TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour pages
CREATE INDEX idx_pages_slug ON pages(slug);
CREATE INDEX idx_pages_published ON pages(is_published);
CREATE INDEX idx_pages_category ON pages(category);

-- RLS pour pages
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published pages" ON pages
    FOR SELECT USING (is_published = true);

CREATE POLICY "Admins can manage all pages" ON pages
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users_profiles
            WHERE users_profiles.id = auth.uid()
            AND users_profiles.role = 'admin'
        )
    );

-- Trigger pour pages
CREATE TRIGGER update_pages_updated_at
    BEFORE UPDATE ON pages
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 5. Table images (pour le stockage des images)
DROP TABLE IF EXISTS images CASCADE;
CREATE TABLE images (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    original_name VARCHAR(255),
    mime_type VARCHAR(100),
    size_bytes INTEGER,
    url TEXT NOT NULL,
    alt_text TEXT,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL, -- Qui a uploadé
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS pour images
ALTER TABLE images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view images" ON images
    FOR SELECT USING (true);

CREATE POLICY "Authenticated users can upload images" ON images
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
    
CREATE POLICY "Owners or admins can manage images" ON images
    FOR ALL USING (
        auth.uid() = user_id OR
        EXISTS (
            SELECT 1 FROM users_profiles
            WHERE users_profiles.id = auth.uid()
            AND users_profiles.role = 'admin'
        )
    );

-- Trigger pour images
CREATE TRIGGER update_images_updated_at
    BEFORE UPDATE ON images
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 6. Table page_templates
DROP TABLE IF EXISTS page_templates CASCADE;
CREATE TABLE page_templates (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    thumbnail TEXT, -- URL de la miniature
    blocks JSONB DEFAULT '[]'::jsonb, -- Structure des blocs du modèle
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS pour page_templates
ALTER TABLE page_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read page templates" ON page_templates
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage page templates" ON page_templates
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users_profiles
            WHERE users_profiles.id = auth.uid()
            AND users_profiles.role = 'admin'
        )
    );

-- Trigger pour page_templates
CREATE TRIGGER update_page_templates_updated_at
    BEFORE UPDATE ON page_templates
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Insérer des modèles de page par défaut
INSERT INTO page_templates (name, description, thumbnail, blocks) VALUES
('Page Vierge', 'Commencer avec une page complètement vide.', '/placeholder.svg?height=100&width=150', '[]'::jsonb),
('Page Standard', 'Une page simple avec un titre et un paragraphe de texte.', '/placeholder.svg?height=100&width=150', '[
    {"id": "block1", "type": "styledTitle", "order": 0, "content": {"preTitle": "Bienvenue", "gradientTitle": "Titre de Votre Page", "subTitle": "Un sous-titre accrocheur pour présenter votre contenu."}},
    {"id": "block2", "type": "text", "order": 1, "content": {"text": "Commencez à écrire votre contenu ici. Vous pouvez ajouter des images, des vidéos, des boutons et bien plus encore pour rendre votre page attrayante et informative."}}
]'::jsonb),
('Page Contact', 'Modèle pour une page de contact avec carte et formulaire.', '/placeholder.svg?height=100&width=150', '[
    {"id": "block1", "type": "styledTitle", "order": 0, "content": {"gradientTitle": "Contactez-Nous", "subTitle": "Nous sommes là pour répondre à vos questions."}},
    {"id": "block2", "type": "columns", "order": 1, "content": {"leftContent": "<h3>Nos Coordonnées</h3><p><strong>Adresse :</strong> 123 Rue de l''Exemple, 59190 Ville</p><p><strong>Téléphone :</strong> 03 20 00 00 00</p><p><strong>Email :</strong> contact@example.com</p>", "rightContent": "<h3>Horaires d''Ouverture</h3><p>Lundi - Vendredi : 9h00 - 18h00</p><p>Samedi : 9h00 - 12h00</p>"}},
    {"id": "block3", "type": "map", "order": 2, "content": {"mapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2529.760098198098!2d2.5368!3d50.7208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47dce0b3c2b8b0c9%3A0x80a8a5578b9d1a7d!2sGrand%20Place%2C%2059190%20Hazebrouck!5e0!3m2!1sfr!2sfr!4v1620000000000!5m2!1sfr!2sfr"}}
]'::jsonb)
ON CONFLICT (name) DO NOTHING;


-- Vérifier que toutes les tables ont été créées
DO $$
DECLARE
    table_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO table_count
    FROM information_schema.tables
    WHERE table_schema = 'public'
    AND table_name IN ('users_profiles', 'site_config', 'commercants', 'pages', 'images', 'page_templates');

    IF table_count = 6 THEN
        RAISE NOTICE 'Toutes les tables ont été créées avec succès (% tables)', table_count;
    ELSE
        RAISE EXCEPTION 'Erreur: seulement % tables créées sur 6 attendues', table_count;
    END IF;
END $$;

-- Vérifier spécifiquement que la colonne content existe dans pages
DO $$
DECLARE
    column_exists BOOLEAN;
BEGIN
    SELECT EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_schema = 'public'
        AND table_name = 'pages'
        AND column_name = 'content'
    ) INTO column_exists;

    IF column_exists THEN
        RAISE NOTICE 'La colonne content existe bien dans la table pages';
    ELSE
        RAISE EXCEPTION 'ERREUR CRITIQUE: La colonne content n''existe pas dans la table pages';
    END IF;
END $$;

RAISE NOTICE 'Script terminé avec succès. Toutes les tables sont prêtes.';
