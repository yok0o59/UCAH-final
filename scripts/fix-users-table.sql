-- Ajouter les colonnes manquantes à la table users
ALTER TABLE users ADD COLUMN IF NOT EXISTS full_name VARCHAR(255);
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_login TIMESTAMP WITH TIME ZONE;

-- Renommer encrypted_password en password pour simplicité
ALTER TABLE users RENAME COLUMN encrypted_password TO password;

-- Mettre à jour les utilisateurs existants avec des valeurs par défaut
UPDATE users SET 
  full_name = COALESCE(full_name, 'Admin User'),
  is_active = COALESCE(is_active, true)
WHERE full_name IS NULL OR is_active IS NULL;
