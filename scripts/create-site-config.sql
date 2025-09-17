-- Créer la table de configuration du site
CREATE TABLE IF NOT EXISTS public.site_config (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  config_key TEXT UNIQUE NOT NULL,
  config_value JSONB NOT NULL,
  updated_by UUID REFERENCES auth.users(id),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activer RLS
ALTER TABLE public.site_config ENABLE ROW LEVEL SECURITY;

-- Politique pour permettre la lecture à tous
CREATE POLICY "Anyone can read site config" ON public.site_config
  FOR SELECT USING (true);

-- Politique pour permettre la modification par les utilisateurs authentifiés
CREATE POLICY "Authenticated users can modify site config" ON public.site_config
  FOR ALL USING (auth.role() = 'authenticated');

-- Insérer la configuration par défaut du header
INSERT INTO public.site_config (config_key, config_value) VALUES 
('header', '{
  "logo": "/logo-uca-hazebrouck.jpg",
  "title": "UCA Hazebrouck",
  "subtitle": "Union Commerciale et Artisanale",
  "navigation": [
    {"name": "Accueil", "href": "/", "order": 1},
    {"name": "Nos Commerçants", "href": "/commercants", "order": 2},
    {"name": "Contact", "href": "/rejoindre", "order": 3}
  ]
}') ON CONFLICT (config_key) DO NOTHING;

-- Insérer la configuration par défaut du footer
INSERT INTO public.site_config (config_key, config_value) VALUES 
('footer', '{
  "title": "UCA Hazebrouck",
  "subtitle": "Union Commerciale et Artisanale",
  "description": "La plateforme qui rassemble tous les commerçants d''Hazebrouck pour dynamiser le centre-ville et promouvoir le commerce local.",
  "contact": {
    "address": "Hazebrouck, France",
    "phone": "03 28 XX XX XX",
    "email": "contact@uca-hazebrouck.fr"
  },
  "social": {
    "facebook": "",
    "linkedin": "",
    "instagram": ""
  },
  "copyright": "UCA Hazebrouck. Fait avec ❤️ pour le commerce local.",
  "links": [
    {"name": "Mentions légales", "href": "/pages/mentions-legales"},
    {"name": "Politique de confidentialité", "href": "/pages/politique-de-confidentialite"}
  ]
}') ON CONFLICT (config_key) DO NOTHING;
