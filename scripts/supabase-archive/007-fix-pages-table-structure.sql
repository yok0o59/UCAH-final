-- Vérifier et corriger la structure de la table pages
DO $$ 
BEGIN
    -- Supprimer la table si elle existe pour la recréer proprement
    DROP TABLE IF EXISTS pages CASCADE;
    
    -- Créer la table pages avec la bonne structure
    CREATE TABLE pages (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        content JSONB DEFAULT '[]'::jsonb,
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

    -- Créer un index sur le slug pour les performances
    CREATE INDEX idx_pages_slug ON pages(slug);
    CREATE INDEX idx_pages_published ON pages(is_published);
    CREATE INDEX idx_pages_category ON pages(category);

    -- Créer un trigger pour mettre à jour updated_at automatiquement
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

    -- Activer RLS
    ALTER TABLE pages ENABLE ROW LEVEL SECURITY;

    -- Politique pour permettre la lecture publique des pages publiées
    CREATE POLICY "Public can view published pages" ON pages
        FOR SELECT USING (is_published = true);

    -- Politique pour permettre aux admins de tout faire
    CREATE POLICY "Admins can do everything on pages" ON pages
        FOR ALL USING (
            EXISTS (
                SELECT 1 FROM users_profiles 
                WHERE users_profiles.id = auth.uid()
            )
        );

    RAISE NOTICE 'Table pages créée avec succès';
END $$;
