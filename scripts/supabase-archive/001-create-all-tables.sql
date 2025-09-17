-- Supprimer les anciennes tables si elles existent (pour un redémarrage propre)
DROP TABLE IF EXISTS site_config CASCADE;
DROP TABLE IF EXISTS page_blocks CASCADE;
DROP TABLE IF EXISTS pages CASCADE;
DROP TABLE IF EXISTS commercants CASCADE;
DROP TABLE IF EXISTS articles CASCADE;
DROP TABLE IF EXISTS bons_plans CASCADE;
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS images CASCADE;
DROP TABLE IF EXISTS users_profiles CASCADE; -- Nouvelle table pour les profils admin

-- Extension pour UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table pour les profils des utilisateurs admin (étend auth.users)
CREATE TABLE users_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  -- Le rôle est implicitement 'admin' pour ceux dans cette table
  -- is_active est géré par auth.users.banned_until
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
COMMENT ON TABLE users_profiles IS 'Profils des utilisateurs administrateurs, étend auth.users.';

-- Table des commerçants
CREATE TABLE commercants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  website TEXT,
  description TEXT NOT NULL,
  image TEXT, -- URL de l'image stockée dans Supabase Storage
  district TEXT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);
COMMENT ON TABLE commercants IS 'Informations sur les commerçants partenaires.';

-- Table des articles (actualités)
CREATE TABLE articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  content TEXT, -- Contenu principal de l'article, peut être du Markdown ou HTML
  image TEXT, -- URL de l'image principale
  author_name TEXT, -- Nom de l'auteur (peut être différent d'un utilisateur admin)
  published_at TIMESTAMPTZ, -- Date de publication effective
  is_published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);
COMMENT ON TABLE articles IS 'Actualités et articles du site.';

-- Table des bons plans
CREATE TABLE bons_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image TEXT, -- URL de l'image
  commercant_id UUID REFERENCES commercants(id) ON DELETE CASCADE,
  commercant_name TEXT NOT NULL, -- Dénormalisé pour affichage rapide
  valid_from TIMESTAMPTZ DEFAULT NOW(),
  valid_until TIMESTAMPTZ NOT NULL,
  discount_info TEXT NOT NULL, -- Ex: "-20%" ou "15€"
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);
COMMENT ON TABLE bons_plans IS 'Offres promotionnelles des commerçants.';

-- Table des messages de contact
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  received_at TIMESTAMPTZ DEFAULT NOW(),
  is_read BOOLEAN DEFAULT FALSE,
  archived BOOLEAN DEFAULT FALSE
);
COMMENT ON TABLE messages IS 'Messages reçus via le formulaire de contact.';

-- Table des pages dynamiques
CREATE TABLE pages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  is_published BOOLEAN DEFAULT FALSE,
  publish_date TIMESTAMPTZ,
  seo_title TEXT,
  seo_description TEXT,
  seo_keywords TEXT,
  featured_image TEXT, -- URL de l'image mise en avant
  category TEXT,
  tags TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);
COMMENT ON TABLE pages IS 'Pages de contenu personnalisables.';

-- Table des blocs de contenu pour les pages
CREATE TABLE page_blocks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  page_id UUID NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- Ex: 'text', 'image', 'heroSimple', 'columns', etc.
  content JSONB NOT NULL,
  block_order INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
COMMENT ON TABLE page_blocks IS 'Blocs de contenu modulaires pour les pages.';
CREATE INDEX idx_page_blocks_page_id_order ON page_blocks(page_id, block_order);

-- Table de configuration du site (Header, Footer, Menu)
CREATE TABLE site_config (
  id TEXT PRIMARY KEY, -- 'header', 'footer', 'menu_order'
  config_data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
COMMENT ON TABLE site_config IS 'Configuration globale du site (header, footer, ordre du menu).';

-- Table des images uploadées (métadonnées)
CREATE TABLE images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  filename TEXT NOT NULL,
  original_name TEXT,
  file_path TEXT NOT NULL UNIQUE, -- Chemin dans Supabase Storage
  file_size INTEGER,
  mime_type TEXT,
  alt_text TEXT,
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
COMMENT ON TABLE images IS 'Métadonnées des images uploadées via le CMS.';

-- Fonction pour mettre à jour `updated_at`
CREATE OR REPLACE FUNCTION trigger_set_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers pour `updated_at`
CREATE TRIGGER set_timestamp_users_profiles
BEFORE UPDATE ON users_profiles
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();

CREATE TRIGGER set_timestamp_commercants
BEFORE UPDATE ON commercants
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();

CREATE TRIGGER set_timestamp_articles
BEFORE UPDATE ON articles
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();

CREATE TRIGGER set_timestamp_bons_plans
BEFORE UPDATE ON bons_plans
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();

CREATE TRIGGER set_timestamp_pages
BEFORE UPDATE ON pages
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();

CREATE TRIGGER set_timestamp_page_blocks
BEFORE UPDATE ON page_blocks
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();

CREATE TRIGGER set_timestamp_site_config
BEFORE UPDATE ON site_config
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();


-- Politiques RLS (Row Level Security)

-- Activer RLS pour toutes les tables
ALTER TABLE users_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE commercants ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bons_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE images ENABLE ROW LEVEL SECURITY;

-- Fonction helper pour vérifier si l'utilisateur est admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  -- Vérifie si l'utilisateur authentifié existe dans la table users_profiles
  -- (ce qui implique qu'il est admin, car seul un admin peut ajouter d'autres admins)
  RETURN EXISTS (SELECT 1 FROM users_profiles WHERE id = auth.uid());
END;
$$ LANGUAGE plpgsql SECURITY DEFINER; -- Important: SECURITY DEFINER pour accéder à users_profiles

-- users_profiles
CREATE POLICY "Admins can view all profiles" ON users_profiles FOR SELECT USING (is_admin());
CREATE POLICY "Admins can manage profiles" ON users_profiles FOR ALL USING (is_admin());
-- Les utilisateurs peuvent voir leur propre profil (même si non admin, utile pour la cohérence)
CREATE POLICY "Users can view their own profile" ON users_profiles FOR SELECT USING (auth.uid() = id);


-- commercants
CREATE POLICY "Public can read active commercants" ON commercants FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Admins can manage commercants" ON commercants FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- articles
CREATE POLICY "Public can read published articles" ON articles FOR SELECT USING (is_published = TRUE AND (published_at IS NULL OR published_at <= NOW()));
CREATE POLICY "Admins can manage articles" ON articles FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- bons_plans
CREATE POLICY "Public can read active bons_plans" ON bons_plans FOR SELECT USING (is_active = TRUE AND valid_until >= NOW());
CREATE POLICY "Admins can manage bons_plans" ON bons_plans FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- messages
CREATE POLICY "Admins can manage messages" ON messages FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- pages
CREATE POLICY "Public can read published pages" ON pages FOR SELECT USING (is_published = TRUE AND (publish_date IS NULL OR publish_date <= NOW()));
CREATE POLICY "Admins can manage pages" ON pages FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- page_blocks (accès lié à la page parente)
CREATE POLICY "Public can read blocks of published pages" ON page_blocks FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM pages
    WHERE pages.id = page_blocks.page_id AND pages.is_published = TRUE AND (pages.publish_date IS NULL OR pages.publish_date <= NOW())
  )
);
CREATE POLICY "Admins can manage page_blocks" ON page_blocks FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- site_config
CREATE POLICY "Public can read site_config" ON site_config FOR SELECT USING (TRUE); -- Certaines configs peuvent être publiques
CREATE POLICY "Admins can manage site_config" ON site_config FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- images (métadonnées)
CREATE POLICY "Public can read image metadata" ON images FOR SELECT USING (TRUE);
CREATE POLICY "Authenticated users can insert their own images" ON images FOR INSERT
  WITH CHECK (auth.role() = 'authenticated' AND uploaded_by = auth.uid());
CREATE POLICY "Users can update their own image metadata" ON images FOR UPDATE
  USING (auth.uid() = uploaded_by) WITH CHECK (auth.uid() = uploaded_by);
CREATE POLICY "Users can delete their own image metadata" ON images FOR DELETE
  USING (auth.uid() = uploaded_by);
CREATE POLICY "Admins can manage all image metadata" ON images FOR ALL
  USING (is_admin()) WITH CHECK (is_admin());


-- Configuration initiale pour site_config (si vide)
INSERT INTO site_config (id, config_data)
VALUES
  ('header', '{
    "logoUrl": "/logo.png",
    "siteTitle": "Hazebrouck Commerce",
    "navigation": [
      {"label": "Accueil", "href": "/"},
      {"label": "Commerçants", "href": "/commercants"},
      {"label": "Actualités", "href": "/actualites"},
      {"label": "Bons Plans", "href": "/bons-plans"},
      {"label": "Chèques Cadeaux", "href": "/cheques-cadeaux"},
      {"label": "Nous Rejoindre", "href": "/rejoindre"}
    ]
  }'),
  ('footer', '{
    "message": "Soutenez le commerce local d''Hazebrouck et sa région.",
    "contact": {
      "address": "Mairie de Hazebrouck, Place du Général de Gaulle, 59190 Hazebrouck",
      "phone": "03 28 43 44 45",
      "email": "contact@uca-hazebrouck.fr"
    },
    "socialLinks": [
      {"name": "Facebook", "url": "https://facebook.com/hazebrouckcommerce", "icon": "Facebook"},
      {"name": "Instagram", "url": "https://instagram.com/hazebrouckcommerce", "icon": "Instagram"}
    ],
    "copyright": "© {year} Union Commerciale d''Hazebrouck. Tous droits réservés."
  }')
ON CONFLICT (id) DO NOTHING;

-- Création du bucket 'images' s'il n'existe pas, avec RLS et accès public
-- Cette partie est généralement faite via l'UI Supabase ou la CLI, mais voici une tentative de le faire en SQL (peut nécessiter des privilèges superadmin)
-- Note: La gestion des buckets via SQL direct est limitée. Il est préférable de le faire via l'UI ou CLI.
-- Pour les RLS sur le bucket 'images':
-- 1. Activer RLS sur le bucket.
-- 2. Créer des politiques:
--    - SELECT: public (tout le monde peut lire)
--    - INSERT: authenticated (seuls les utilisateurs connectés peuvent uploader)
--    - UPDATE: authenticated AND owner (seuls les propriétaires peuvent modifier)
--    - DELETE: authenticated AND owner (seuls les propriétaires peuvent supprimer)
--    - Les admins (via is_admin()) devraient avoir tous les droits.

-- Exemple de politiques pour le bucket 'images' (à adapter/créer via UI/CLI Supabase)
-- CREATE POLICY "Public read access for images" ON storage.objects FOR SELECT USING (bucket_id = 'images');
-- CREATE POLICY "Authenticated users can upload images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'images');
-- CREATE POLICY "Owners can update their images" ON storage.objects FOR UPDATE USING (auth.uid() = owner) WITH CHECK (bucket_id = 'images');
-- CREATE POLICY "Owners can delete their images" ON storage.objects FOR DELETE USING (auth.uid() = owner) AND (bucket_id = 'images');
-- CREATE POLICY "Admins can manage all images" ON storage.objects FOR ALL USING (is_admin()) WITH CHECK (bucket_id = 'images');

-- S'assurer que l'utilisateur admin initial est dans users_profiles
-- Cette opération doit être faite APRES la création de l'utilisateur dans auth.users
-- Exemple: INSERT INTO users_profiles (id, name) VALUES ('uuid_de_l_admin_auth', 'Admin Principal');
