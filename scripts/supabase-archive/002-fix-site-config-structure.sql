-- Fix the site_config table structure and data
-- The previous script used a text ID, but the layout.tsx expects an integer ID

-- First, let's clear and recreate the site_config table with the correct structure
DROP TABLE IF EXISTS site_config CASCADE;

CREATE TABLE site_config (
  id INTEGER PRIMARY KEY DEFAULT 1,
  header_logo_url TEXT,
  header_title TEXT,
  header_subtitle TEXT,
  header_navigation JSONB,
  footer_logo_url TEXT,
  footer_title TEXT,
  footer_description TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  contact_address TEXT,
  social_links JSONB,
  footer_links JSONB,
  footer_navigation JSONB,
  footer_copyright TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT single_config CHECK (id = 1)
);

-- Enable RLS
ALTER TABLE site_config ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Public can read site_config" ON site_config FOR SELECT USING (TRUE);
CREATE POLICY "Admins can manage site_config" ON site_config FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- Insert default configuration
INSERT INTO site_config (
  id,
  header_logo_url,
  header_title,
  header_subtitle,
  header_navigation,
  footer_logo_url,
  footer_title,
  footer_description,
  contact_email,
  contact_phone,
  contact_address,
  social_links,
  footer_links,
  footer_navigation,
  footer_copyright
) VALUES (
  1,
  '/logo-uca-hazebrouck.jpg',
  'UCA Hazebrouck',
  'Union Commerciale et Artisanale',
  '[
    {"id": "home", "name": "Accueil", "href": "/", "order": 1},
    {"id": "commercants", "name": "Nos Commerçants", "href": "/commercants", "order": 2},
    {"id": "actualites", "name": "Actualités", "href": "/actualites", "order": 3},
    {"id": "bons-plans", "name": "Bons Plans", "href": "/bons-plans", "order": 4},
    {"id": "cheques", "name": "Chèques Cadeaux", "href": "/cheques-cadeaux", "order": 5},
    {"id": "rejoindre", "name": "Nous Rejoindre", "href": "/rejoindre", "order": 6}
  ]'::jsonb,
  '/logo-uca-hazebrouck.jpg',
  'UCA Hazebrouck',
  'L''Union Commerciale et Artisanale d''Hazebrouck soutient le commerce local et l''artisanat de notre belle ville.',
  'contact@uca-hazebrouck.fr',
  '03 28 41 81 80',
  'Place de la République, 59190 Hazebrouck',
  '[
    {"platform": "Facebook", "url": "https://facebook.com/uca-hazebrouck"},
    {"platform": "Instagram", "url": "https://instagram.com/uca-hazebrouck"}
  ]'::jsonb,
  '[
    {"name": "Mentions légales", "href": "/mentions-legales"},
    {"name": "Politique de confidentialité", "href": "/politique-confidentialite"}
  ]'::jsonb,
  '[
    {"name": "Accueil", "href": "/"},
    {"name": "Commerçants", "href": "/commercants"},
    {"name": "Actualités", "href": "/actualites"},
    {"name": "Contact", "href": "/rejoindre"}
  ]'::jsonb,
  '© 2025 UCA Hazebrouck. Tous droits réservés.'
)
ON CONFLICT (id) DO UPDATE SET
  header_logo_url = EXCLUDED.header_logo_url,
  header_title = EXCLUDED.header_title,
  header_subtitle = EXCLUDED.header_subtitle,
  header_navigation = EXCLUDED.header_navigation,
  footer_logo_url = EXCLUDED.footer_logo_url,
  footer_title = EXCLUDED.footer_title,
  footer_description = EXCLUDED.footer_description,
  contact_email = EXCLUDED.contact_email,
  contact_phone = EXCLUDED.contact_phone,
  contact_address = EXCLUDED.contact_address,
  social_links = EXCLUDED.social_links,
  footer_links = EXCLUDED.footer_links,
  footer_navigation = EXCLUDED.footer_navigation,
  footer_copyright = EXCLUDED.footer_copyright,
  updated_at = NOW();

-- Add trigger for updated_at
CREATE TRIGGER set_timestamp_site_config
BEFORE UPDATE ON site_config
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();
