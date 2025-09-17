-- Table pour le contenu de la page d'accueil
CREATE TABLE IF NOT EXISTS homepage_content (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    section VARCHAR(100) NOT NULL UNIQUE,
    title TEXT,
    subtitle TEXT,
    content TEXT,
    image_url TEXT,
    button_text VARCHAR(100),
    button_url VARCHAR(255),
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insérer les sections par défaut de la page d'accueil
INSERT INTO homepage_content (section, title, subtitle, content, button_text, button_url, order_index) VALUES
('hero', 'Bienvenue chez l''UCAH', 'Union Commerciale et Artisanale de la ville d''Hazebrouck', 'Découvrez notre réseau de commerçants locaux et rejoignez une communauté dynamique.', 'Explorer les Commerces', '/commercants', 1),
('features', 'Nos Valeurs', 'Commerce Local & Communauté Unie', 'Nous soutenons le commerce local et créons des liens solides dans notre communauté.', null, null, 2),
('commercants', 'Nos Commerçants à la Une', 'Découvrez nos partenaires', 'Rencontrez les commerçants qui font vivre notre ville.', null, null, 3),
('cta', 'Rejoignez l''Aventure !', 'Rejoignez l''UCAH et intégrez un réseau riche de savoir faire !', 'Devenez partenaire et profitez de tous les avantages de notre réseau.', 'Devenir Partenaire', '/rejoindre', 4)
ON CONFLICT (section) DO NOTHING;


