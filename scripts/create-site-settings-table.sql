-- Créer la table pour les paramètres du site
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category VARCHAR(50) NOT NULL,
  key VARCHAR(100) NOT NULL,
  value TEXT,
  label VARCHAR(200),
  type VARCHAR(20) DEFAULT 'text', -- text, textarea, boolean, color, image, json
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(category, key)
);

-- Insérer les paramètres par défaut
INSERT INTO site_settings (category, key, value, label, type) VALUES
-- Header
('header', 'site_name', 'HZB Commerce', 'Nom du site', 'text'),
('header', 'logo_url', '/logo.png', 'URL du logo', 'image'),
('header', 'show_search', 'false', 'Afficher la recherche', 'boolean'),
('header', 'primary_color', '#059669', 'Couleur principale', 'color'),
('header', 'background_color', '#ffffff', 'Couleur de fond', 'color'),
('header', 'text_color', '#374151', 'Couleur du texte', 'color'),
('header', 'navigation_items', '[
  {"label": "Accueil", "href": "/"},
  {"label": "Commerçants", "href": "/commercants"},
  {"label": "Contact", "href": "/contact"}
]', 'Éléments de navigation', 'json'),

-- Footer
('footer', 'company_name', 'Union Commerciale et Artisanale d''Hazebrouck', 'Nom de l''entreprise', 'text'),
('footer', 'description', 'Découvrez les commerçants et services d''Hazebrouck avec l''Union Commerciale.', 'Description', 'textarea'),
('footer', 'address', 'Place du Général de Gaulle, 59190 Hazebrouck, France', 'Adresse', 'textarea'),
('footer', 'phone', '03 28 41 41 41', 'Téléphone', 'text'),
('footer', 'email', 'contact@ucah.fr', 'Email', 'text'),
('footer', 'social_facebook', '', 'Facebook URL', 'text'),
('footer', 'social_twitter', '', 'Twitter URL', 'text'),
('footer', 'social_instagram', '', 'Instagram URL', 'text'),
('footer', 'social_linkedin', '', 'LinkedIn URL', 'text'),
('footer', 'copyright', '© 2024 UCAH. Tous droits réservés.', 'Copyright', 'text'),
('footer', 'background_color', '#1f2937', 'Couleur de fond', 'color'),
('footer', 'text_color', '#d1d5db', 'Couleur du texte', 'color'),
('footer', 'links', '[
  {"label": "Mentions légales", "href": "/mentions-legales"},
  {"label": "Politique de confidentialité", "href": "/politique-confidentialite"},
  {"label": "CGU", "href": "/cgu"}
]', 'Liens du footer', 'json'),

-- SEO
('seo', 'meta_title', 'UCAH - Union Commerciale et Artisanale d''Hazebrouck', 'Titre SEO', 'text'),
('seo', 'meta_description', 'Découvrez les commerçants et services d''Hazebrouck avec l''Union Commerciale.', 'Description SEO', 'textarea'),
('seo', 'meta_keywords', 'Hazebrouck, commerce, artisans, UCAH', 'Mots-clés SEO', 'text'),
('seo', 'og_image', '/og-image.jpg', 'Image Open Graph', 'image'),

-- Analytics
('analytics', 'google_analytics_id', '', 'Google Analytics ID', 'text'),
('analytics', 'google_tag_manager_id', '', 'Google Tag Manager ID', 'text'),
('analytics', 'facebook_pixel_id', '', 'Facebook Pixel ID', 'text')

ON CONFLICT (category, key) DO NOTHING;

-- Créer une fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_site_settings_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Créer le trigger
DROP TRIGGER IF EXISTS trigger_update_site_settings_updated_at ON site_settings;
CREATE TRIGGER trigger_update_site_settings_updated_at
  BEFORE UPDATE ON site_settings
  FOR EACH ROW
  EXECUTE FUNCTION update_site_settings_updated_at();
