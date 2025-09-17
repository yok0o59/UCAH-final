-- Supprimer la table existante si elle a des problèmes de structure
DROP TABLE IF EXISTS commercants CASCADE;

-- Recréer la table commercants avec la bonne structure
CREATE TABLE commercants (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    website VARCHAR(255),
    district VARCHAR(100) NOT NULL,
    description TEXT,
    image VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activer RLS
ALTER TABLE commercants ENABLE ROW LEVEL SECURITY;

-- Supprimer toutes les anciennes politiques
DROP POLICY IF EXISTS "Commercants are viewable by everyone" ON commercants;
DROP POLICY IF EXISTS "Commercants can be inserted by authenticated users" ON commercants;
DROP POLICY IF EXISTS "Commercants can be updated by authenticated users" ON commercants;
DROP POLICY IF EXISTS "Commercants can be deleted by authenticated users" ON commercants;

-- Créer les nouvelles politiques
CREATE POLICY "Commercants are viewable by everyone" ON commercants
    FOR SELECT USING (true);

CREATE POLICY "Commercants can be inserted by authenticated users" ON commercants
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Commercants can be updated by authenticated users" ON commercants
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Commercants can be deleted by authenticated users" ON commercants
    FOR DELETE USING (auth.role() = 'authenticated');

-- Insérer quelques données d'exemple
INSERT INTO commercants (name, category, address, phone, email, district, description, image, is_active)
VALUES
    ('Boulangerie Artisanale', 'Alimentation', '15 Rue de la République, 59190 Hazebrouck', '03 28 41 12 34', 'contact@boulangerie-artisanale.fr', 'République', 'Boulangerie traditionnelle proposant pains, viennoiseries et pâtisseries artisanales.', '/boulangerie-artisanale-vitrine.png', true),
    ('Mode & Style', 'Mode', '8 Place du Général de Gaulle, 59190 Hazebrouck', '03 28 42 56 78', 'info@mode-style.fr', 'Centre-ville', 'Boutique de mode féminine et masculine, collections tendance et accessoires.', '/boutique-mode-vitrine.png', true),
    ('Fleurs & Jardins', 'Fleuriste', '22 Avenue de Saint-Omer, 59190 Hazebrouck', '03 28 43 89 12', 'contact@fleurs-jardins.fr', 'Foch', 'Fleuriste créateur, compositions florales pour tous événements.', '/fleuriste-compositions-florales.png', true);
