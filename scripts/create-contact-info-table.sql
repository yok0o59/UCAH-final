-- Créer la table pour les informations de contact
CREATE TABLE IF NOT EXISTS contact_info (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR(50) UNIQUE NOT NULL,
  value TEXT,
  label VARCHAR(100),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insérer les informations de contact par défaut
INSERT INTO contact_info (key, value, label) VALUES
('address_line1', 'Place du Général de Gaulle', 'Adresse ligne 1'),
('address_line2', '59190 Hazebrouck', 'Adresse ligne 2'),
('address_line3', 'France', 'Adresse ligne 3'),
('phone', '03 28 41 41 41', 'Téléphone'),
('email', 'contact@ucah.fr', 'Email'),
('hours_monday_friday', 'Lundi - Vendredi : 9h00 - 17h00', 'Horaires semaine'),
('hours_saturday', 'Samedi : 9h00 - 12h00', 'Horaires samedi'),
('hours_sunday', 'Dimanche : Fermé', 'Horaires dimanche'),
('description', 'L''Union Commerciale et Artisanale d''Hazebrouck est à votre écoute pour répondre à toutes vos questions.', 'Description')
ON CONFLICT (key) DO NOTHING;

-- Créer une fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_contact_info_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Créer le trigger
DROP TRIGGER IF EXISTS trigger_update_contact_info_updated_at ON contact_info;
CREATE TRIGGER trigger_update_contact_info_updated_at
  BEFORE UPDATE ON contact_info
  FOR EACH ROW
  EXECUTE FUNCTION update_contact_info_updated_at();
