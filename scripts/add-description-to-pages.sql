-- Ajouter la colonne description à la table pages si elle n'existe pas
ALTER TABLE pages ADD COLUMN IF NOT EXISTS description TEXT;

-- Mettre à jour les pages existantes avec une description par défaut si elles n'en ont pas
UPDATE pages SET description = '' WHERE description IS NULL;


