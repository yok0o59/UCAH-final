-- Script pour vérifier et corriger la table pages
-- Ce script va diagnostiquer et corriger les problèmes de structure de la table pages

-- 1. Vérifier si la table pages existe
DO $$
BEGIN
    IF EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'pages') THEN
        RAISE NOTICE '✅ La table pages existe';
    ELSE
        RAISE NOTICE '❌ La table pages n''existe pas - elle sera créée';
    END IF;
END $$;

-- 2. Vérifier les colonnes existantes de la table pages
DO $$
DECLARE
    col_record RECORD;
BEGIN
    RAISE NOTICE '📋 Colonnes actuelles de la table pages:';
    FOR col_record IN 
        SELECT column_name, data_type, is_nullable, column_default
        FROM information_schema.columns 
        WHERE table_schema = 'public' AND table_name = 'pages'
        ORDER BY ordinal_position
    LOOP
        RAISE NOTICE '  - %: % (nullable: %, default: %)', 
            col_record.column_name, 
            col_record.data_type, 
            col_record.is_nullable, 
            COALESCE(col_record.column_default, 'none');
    END LOOP;
    
    -- Vérifier spécifiquement la colonne content
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'content'
    ) THEN
        RAISE NOTICE '✅ La colonne content existe dans pages';
    ELSE
        RAISE NOTICE '❌ La colonne content n''existe PAS dans pages';
    END IF;
END $$;

-- 3. Supprimer et recréer la table pages avec la bonne structure
DROP TABLE IF EXISTS pages CASCADE;

CREATE TABLE pages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    content JSONB DEFAULT '[]'::jsonb NOT NULL, -- Explicitement NOT NULL avec default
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

-- 4. Créer les index
CREATE INDEX idx_pages_slug ON pages(slug);
CREATE INDEX idx_pages_published ON pages(is_published);
CREATE INDEX idx_pages_category ON pages(category);

-- 5. Activer RLS
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;

-- 6. Créer les politiques RLS (en utilisant la fonction safe)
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

-- 7. Créer le trigger pour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_pages_updated_at
    BEFORE UPDATE ON pages
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 8. Insérer quelques pages de test pour vérifier que tout fonctionne
INSERT INTO pages (title, slug, content, is_published, category) VALUES
('Page d''accueil', 'accueil', '[
    {"id": "block1", "type": "styledTitle", "order": 0, "content": {"gradientTitle": "Bienvenue à Hazebrouck", "subTitle": "Découvrez notre commerce local"}},
    {"id": "block2", "type": "text", "order": 1, "content": {"text": "Hazebrouck est une ville dynamique avec de nombreux commerces locaux."}}
]'::jsonb, true, 'page'),
('À propos', 'a-propos', '[
    {"id": "block1", "type": "styledTitle", "order": 0, "content": {"gradientTitle": "À propos de nous", "subTitle": "Notre histoire et nos valeurs"}},
    {"id": "block2", "type": "text", "order": 1, "content": {"text": "Nous sommes fiers de soutenir le commerce local à Hazebrouck."}}
]'::jsonb, true, 'page'),
('Contact', 'contact', '[
    {"id": "block1", "type": "styledTitle", "order": 0, "content": {"gradientTitle": "Contactez-nous", "subTitle": "Nous sommes là pour vous aider"}},
    {"id": "block2", "type": "text", "order": 1, "content": {"text": "N''hésitez pas à nous contacter pour toute question."}}
]'::jsonb, true, 'page');

-- 9. Vérification finale
DO $$
DECLARE
    pages_count INTEGER;
    content_type TEXT;
BEGIN
    -- Compter les pages
    SELECT COUNT(*) INTO pages_count FROM pages;
    RAISE NOTICE '✅ Nombre de pages créées: %', pages_count;
    
    -- Vérifier le type de la colonne content
    SELECT data_type INTO content_type 
    FROM information_schema.columns 
    WHERE table_schema = 'public' AND table_name = 'pages' AND column_name = 'content';
    
    RAISE NOTICE '✅ Type de la colonne content: %', content_type;
    
    -- Test d'insertion pour vérifier que la structure fonctionne
    BEGIN
        INSERT INTO pages (title, slug, content) VALUES 
        ('Test Page', 'test-page', '[]'::jsonb);
        DELETE FROM pages WHERE slug = 'test-page';
        RAISE NOTICE '✅ Test d''insertion/suppression réussi';
    EXCEPTION WHEN OTHERS THEN
        RAISE NOTICE '❌ Erreur lors du test: %', SQLERRM;
    END;
END $$;
