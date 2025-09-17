-- Ajouter la colonne publish_date manquante à la table pages
DO $$ 
BEGIN
    -- Vérifier si la colonne publish_date existe
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' 
        AND table_name = 'pages' 
        AND column_name = 'publish_date'
    ) THEN
        -- Ajouter la colonne publish_date
        ALTER TABLE public.pages ADD COLUMN publish_date TIMESTAMPTZ;
        RAISE NOTICE '✅ Colonne publish_date ajoutée à la table pages';
    ELSE
        RAISE NOTICE 'ℹ️ La colonne publish_date existe déjà dans la table pages';
    END IF;

    -- Vérifier si la colonne created_by existe
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' 
        AND table_name = 'pages' 
        AND column_name = 'created_by'
    ) THEN
        -- Ajouter la colonne created_by
        ALTER TABLE public.pages ADD COLUMN created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL;
        RAISE NOTICE '✅ Colonne created_by ajoutée à la table pages';
    ELSE
        RAISE NOTICE 'ℹ️ La colonne created_by existe déjà dans la table pages';
    END IF;

    -- Mettre à jour le trigger pour updated_at si nécessaire
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger 
        WHERE tgname = 'update_pages_updated_at'
    ) THEN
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
        
        RAISE NOTICE '✅ Trigger update_pages_updated_at créé';
    ELSE
        RAISE NOTICE 'ℹ️ Le trigger update_pages_updated_at existe déjà';
    END IF;

END $$;

-- Vérifier la structure finale de la table pages
SELECT 'Structure finale de la table pages:' as info;
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'pages'
ORDER BY ordinal_position;
