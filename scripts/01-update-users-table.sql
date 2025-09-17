-- Mettre à jour la table users pour l'authentification personnalisée
DROP TABLE IF EXISTS users CASCADE; -- Supprime l'ancienne table si elle existe

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL, -- Pour stocker le mot de passe haché
  role TEXT NOT NULL CHECK (role IN ('admin', 'editor')) DEFAULT 'editor',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activer RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Politiques RLS (à affiner plus tard pour la gestion des utilisateurs)
CREATE POLICY "Les utilisateurs peuvent voir leur propre profil (temporaire)"
  ON users FOR SELECT
  USING (email = current_setting('request.jwt.claims', true)::jsonb->>'email'); -- Exemple, sera basé sur l'ID utilisateur du token

CREATE POLICY "Les administrateurs peuvent tout voir (temporaire)"
  ON users FOR SELECT
  USING (current_setting('request.jwt.claims', true)::jsonb->>'role' = 'admin');

CREATE POLICY "Les administrateurs peuvent tout modifier (temporaire)"
  ON users FOR ALL
  USING (current_setting('request.jwt.claims', true)::jsonb->>'role' = 'admin');

-- Index pour l'email pour des recherches rapides
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Trigger pour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_modtime
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

SELECT 'Table users mise à jour pour authentification personnalisée.';
