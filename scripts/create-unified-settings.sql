-- Supprimer les anciennes tables si elles existent
DROP TABLE IF EXISTS site_settings;
DROP TABLE IF EXISTS contact_info;

-- Créer une table unifiée pour tous les paramètres
CREATE TABLE site_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR(100) UNIQUE NOT NULL,
  value TEXT,
  label VARCHAR(200),
  category VARCHAR(50) DEFAULT 'general',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insérer tous les paramètres
INSERT INTO site_config (key, value, label, category) VALUES
-- Général
('site_name', 'HZB Commerce', 'Nom du site', 'general'),
('site_description', 'Union Commerciale et Artisanale d''Hazebrouck', 'Description du site', 'general'),
('logo_url', '/logo.png', 'Logo du site', 'general'),

-- Header
('header_color', '#059669', 'Couleur principale', 'header'),
('nav_link_1_text', 'Accueil', 'Lien 1 - Texte', 'header'),
('nav_link_1_url', '/', 'Lien 1 - URL', 'header'),
('nav_link_2_text', 'Commerçants', 'Lien 2 - Texte', 'header'),
('nav_link_2_url', '/commercants', 'Lien 2 - URL', 'header'),
('nav_link_3_text', 'Contact', 'Lien 3 - Texte', 'header'),
('nav_link_3_url', '/contact', 'Lien 3 - URL', 'header'),
('nav_link_4_text', '', 'Lien 4 - Texte', 'header'),
('nav_link_4_url', '', 'Lien 4 - URL', 'header'),
('nav_link_5_text', '', 'Lien 5 - Texte', 'header'),
('nav_link_5_url', '', 'Lien 5 - URL', 'header'),

-- Footer
('footer_company', 'Union Commerciale et Artisanale d''Hazebrouck', 'Nom de l''entreprise', 'footer'),
('footer_phone', '03 28 41 41 41', 'Téléphone', 'footer'),
('footer_email', 'contact@ucah.fr', 'Email', 'footer'),
('footer_address', 'Place du Général de Gaulle, 59190 Hazebrouck, France', 'Adresse', 'footer'),
('footer_description', 'Découvrez les commerçants locaux d''Hazebrouck et soutenez l''économie locale.', 'Description', 'footer'),
('footer_copyright', '© 2024 UCAH. Tous droits réservés.', 'Copyright', 'footer'),

-- SEO
('meta_title', 'UCAH - Union Commerciale et Artisanale d''Hazebrouck', 'Titre SEO', 'seo'),
('meta_description', 'Découvrez les commerçants et services d''Hazebrouck avec l''Union Commerciale.', 'Description SEO', 'seo'),
('meta_keywords', 'Hazebrouck, commerce, artisans, UCAH', 'Mots-clés SEO', 'seo')

ON CONFLICT (key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = NOW();

-- Créer une fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_site_config_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Créer le trigger
DROP TRIGGER IF EXISTS trigger_update_site_config_updated_at ON site_config;
CREATE TRIGGER trigger_update_site_config_updated_at
  BEFORE UPDATE ON site_config
  FOR EACH ROW
  EXECUTE FUNCTION update_site_config_updated_at();
