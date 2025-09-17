-- Script de configuration PostgreSQL pour HZB Commerce
-- Base de données : hzb_commerce

-- Suppression des tables existantes si elles existent
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS commercants CASCADE;
DROP TABLE IF EXISTS pages CASCADE;
DROP TABLE IF EXISTS site_config CASCADE;

-- Table des utilisateurs
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  encrypted_password VARCHAR(255),
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des commerçants
CREATE TABLE commercants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nom VARCHAR(255) NOT NULL,
  description TEXT,
  adresse TEXT,
  telephone VARCHAR(50),
  email VARCHAR(255),
  site_web VARCHAR(255),
  facebook VARCHAR(255),
  instagram VARCHAR(255),
  horaires JSONB,
  categories JSONB,
  image_url VARCHAR(500),
  is_featured BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des pages
CREATE TABLE pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  content TEXT,
  description TEXT,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table de configuration du site
CREATE TABLE site_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR(100) UNIQUE NOT NULL,
  value JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour optimiser les performances
CREATE INDEX idx_commercants_published ON commercants(is_published);
CREATE INDEX idx_commercants_featured ON commercants(is_featured);
CREATE INDEX idx_pages_published ON pages(is_published);
CREATE INDEX idx_pages_slug ON pages(slug);
CREATE INDEX idx_site_config_key ON site_config(key);

-- Insertion d'un utilisateur admin par défaut
INSERT INTO users (email, encrypted_password, role) VALUES 
('admin@hazebrouck.com', '$2b$10$K8BvQg5YQZ9YQZ9YQZ9YQO', 'admin');

GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO postgres;


