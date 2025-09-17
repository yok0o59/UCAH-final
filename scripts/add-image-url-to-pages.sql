-- Ajouter la colonne image_url à la table pages
ALTER TABLE pages ADD COLUMN IF NOT EXISTS image_url TEXT;
