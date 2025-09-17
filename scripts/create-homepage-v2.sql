-- Supprimer l'ancienne table si elle existe
DROP TABLE IF EXISTS homepage_content;

-- Créer la nouvelle table homepage_sections
CREATE TABLE homepage_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_key VARCHAR(50) UNIQUE NOT NULL,
  section_name VARCHAR(100) NOT NULL,
  section_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  
  -- Contenu flexible en JSONB
  content JSONB NOT NULL DEFAULT '{}',
  
  -- Métadonnées
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Créer un index sur section_key pour les recherches rapides
CREATE INDEX idx_homepage_sections_key ON homepage_sections(section_key);
CREATE INDEX idx_homepage_sections_order ON homepage_sections(section_order);

-- Insérer les sections par défaut
INSERT INTO homepage_sections (section_key, section_name, section_order, content) VALUES
('hero', 'Section Hero', 1, '{
  "title": "Bienvenue chez l''UCAH",
  "subtitle": "Union Commerciale et Artisanale de la ville d''Hazebrouck",
  "description": "Rejoignez notre communauté de commerçants et artisans locaux",
  "imageUrl": "/images/hero-bg.jpg",
  "ctaText": "Découvrir nos commerçants",
  "ctaLink": "/commercants",
  "secondaryCtaText": "Rejoindre l''UCAH",
  "secondaryCtaLink": "/contact"
}'),

('features', 'Section Valeurs', 2, '{
  "title": "Nos Valeurs",
  "subtitle": "Commerce Local & Communauté Unie",
  "description": "Nous croyons en la force du commerce local et de la solidarité entre commerçants",
  "imageUrl": "/images/features-bg.jpg",
  "items": [
    {
      "icon": "Building2",
      "title": "Commerce Local",
      "description": "Soutenir les commerçants de notre région"
    },
    {
      "icon": "Users", 
      "title": "Communauté",
      "description": "Créer des liens forts entre nos membres"
    },
    {
      "icon": "Heart",
      "title": "Solidarité",
      "description": "S''entraider et grandir ensemble"
    }
  ]
}'),

('commercants', 'Section Commerçants', 3, '{
  "title": "Nos Commerçants à la Une",
  "subtitle": "Découvrez nos partenaires",
  "description": "Explorez notre réseau de commerçants et artisans locaux",
  "showCarousel": true,
  "maxItems": 6,
  "ctaText": "Voir tous les commerçants",
  "ctaLink": "/commercants"
}'),

('cta', 'Section CTA', 4, '{
  "title": "Rejoignez l''Aventure !",
  "subtitle": "Rejoignez l''UCAH et intégrez un réseau riche de savoir-faire !",
  "description": "Devenez membre de notre union et bénéficiez de nombreux avantages",
  "imageUrl": "/images/cta-bg.jpg",
  "ctaText": "Devenir membre",
  "ctaLink": "/contact",
  "secondaryCtaText": "En savoir plus",
  "secondaryCtaLink": "/about"
}');

-- Créer une fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_homepage_sections_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Créer le trigger
CREATE TRIGGER trigger_update_homepage_sections_updated_at
  BEFORE UPDATE ON homepage_sections
  FOR EACH ROW
  EXECUTE FUNCTION update_homepage_sections_updated_at();


