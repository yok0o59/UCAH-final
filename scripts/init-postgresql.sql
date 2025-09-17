-- Création de la base de données PostgreSQL pour HZB Commerce
-- Exécuter ce script avec : psql -U postgres -f scripts/init-postgresql.sql

-- Créer la base de données si elle n'existe pas
-- (Cette commande doit être exécutée en dehors d'une transaction)
-- CREATE DATABASE hzb_commerce;

-- Se connecter à la base de données
-- \c hzb_commerce;

-- Extension pour les UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des commerçants
CREATE TABLE IF NOT EXISTS commercants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nom VARCHAR(255) NOT NULL,
    description TEXT,
    adresse TEXT,
    telephone VARCHAR(50),
    email VARCHAR(255),
    site_web VARCHAR(255),
    image_url TEXT,
    categorie VARCHAR(100),
    horaires TEXT,
    statut VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des pages
CREATE TABLE IF NOT EXISTS pages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    content JSONB,
    template VARCHAR(100) DEFAULT 'default',
    category VARCHAR(100),
    tags TEXT[],
    featured_image TEXT,
    is_published BOOLEAN DEFAULT false,
    seo_title VARCHAR(255),
    seo_description TEXT,
    seo_keywords VARCHAR(500),
    seo_og_image TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table de configuration du site
CREATE TABLE IF NOT EXISTS site_config (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(255) UNIQUE NOT NULL,
    value TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour optimiser les performances
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_commercants_statut ON commercants(statut);
CREATE INDEX IF NOT EXISTS idx_commercants_categorie ON commercants(categorie);
CREATE INDEX IF NOT EXISTS idx_pages_slug ON pages(slug);
CREATE INDEX IF NOT EXISTS idx_pages_published ON pages(is_published);
CREATE INDEX IF NOT EXISTS idx_pages_category ON pages(category);
CREATE INDEX IF NOT EXISTS idx_site_config_key ON site_config(key);

-- Fonction pour mettre à jour automatiquement updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers pour updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_commercants_updated_at BEFORE UPDATE ON commercants 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pages_updated_at BEFORE UPDATE ON pages 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_site_config_updated_at BEFORE UPDATE ON site_config 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insérer un utilisateur admin par défaut
INSERT INTO users (email, password_hash, full_name, role) 
VALUES (
    'admin@hazebrouck.com', 
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewfHPWtJ/ZU.O2Ae', -- password: admin123
    'Administrateur', 
    'admin'
) ON CONFLICT (email) DO NOTHING;

-- Configuration initiale du site
INSERT INTO site_config (key, value) VALUES 
    ('site_name', 'HZB Commerce'),
    ('site_description', 'Plateforme de commerce local à Hazebrouck'),
    ('admin_email', 'admin@hazebrouck.com'),
    ('site_url', 'http://localhost:3000')
ON CONFLICT (key) DO NOTHING;

-- Page d'accueil par défaut
INSERT INTO pages (title, slug, content, template, is_published) VALUES (
    'Accueil',
    'accueil',
    '[{"type": "hero", "content": {"title": "Bienvenue à HZB Commerce", "description": "Découvrez les commerçants locaux d''Hazebrouck"}}]'::jsonb,
    'homepage',
    true
) ON CONFLICT (slug) DO NOTHING;

