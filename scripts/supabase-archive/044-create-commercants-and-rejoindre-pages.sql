-- Créer les pages "Nos commerçants" et "Nous Rejoindre" modifiables
-- Ces pages remplaceront les pages codées en dur

-- 1. Créer la page "Nos commerçants"
INSERT INTO pages (
  id,
  title,
  slug,
  content,
  is_published,
  category,
  tags,
  seo_title,
  seo_description,
  seo_keywords,
  created_at,
  updated_at
) VALUES (
  'commercants-page-001',
  'Nos Commerçants',
  'commercants',
  '[
    {
      "id": "hero-commercants-1",
      "type": "heroSimple",
      "order": 0,
      "content": {
        "gradientTitle": "Découvrez Nos Commerçants",
        "subTitle": "Une diversité de commerces et services au cœur d''Hazebrouck"
      }
    },
    {
      "id": "text-intro-1",
      "type": "text",
      "order": 1,
      "content": {
        "text": "<p style=\"text-align: center; font-size: 1.1em; color: #64748b; margin: 2rem 0;\">Explorez la richesse commerciale d''Hazebrouck à travers notre annuaire interactif. Chaque commerce raconte une histoire, chaque service répond à vos besoins.</p>"
      }
    },
    {
      "id": "commercants-grid-1",
      "type": "commercantsGrid",
      "order": 2,
      "content": {
        "title": "Tous nos commerçants",
        "subtitle": "Filtrez par catégorie pour trouver ce que vous cherchez",
        "showFilters": true,
        "showSearch": true
      }
    },
    {
      "id": "cta-rejoindre-1",
      "type": "joinUsCtaHome",
      "order": 3,
      "content": {
        "title": "Vous êtes commerçant ?",
        "text": "Rejoignez notre communauté et donnez plus de visibilité à votre commerce !",
        "buttonText": "Nous Rejoindre",
        "buttonLink": "/rejoindre"
      }
    }
  ]'::jsonb,
  true,
  'page',
  ARRAY['commercants', 'annuaire', 'commerce local'],
  'Nos Commerçants - Hazebrouck Commerce',
  'Découvrez tous les commerçants et services d''Hazebrouck. Annuaire complet avec informations de contact, horaires et spécialités.',
  'commercants hazebrouck, annuaire commerce, magasins hazebrouck, services locaux',
  NOW(),
  NOW()
) ON CONFLICT (slug) DO UPDATE SET
  content = EXCLUDED.content,
  updated_at = NOW();

-- 2. Créer la page "Nous Rejoindre"
INSERT INTO pages (
  id,
  title,
  slug,
  content,
  is_published,
  category,
  tags,
  seo_title,
  seo_description,
  seo_keywords,
  created_at,
  updated_at
) VALUES (
  'rejoindre-page-001',
  'Nous Rejoindre',
  'rejoindre',
  '[
    {
      "id": "hero-rejoindre-1",
      "type": "heroSimple",
      "order": 0,
      "content": {
        "gradientTitle": "Rejoignez l''Aventure !",
        "subTitle": "Devenez membre de l''Union Commerciale et Artisanale d''Hazebrouck"
      }
    },
    {
      "id": "intro-text-1",
      "type": "text",
      "order": 1,
      "content": {
        "text": "<div style=\"text-align: center; padding: 2rem 0;\"><p style=\"font-size: 1.2em; color: #374151; margin-bottom: 1.5rem;\">L''Union Commerciale et Artisanale d''Hazebrouck rassemble les acteurs économiques locaux pour dynamiser le centre-ville et promouvoir le commerce de proximité.</p><p style=\"color: #6b7280;\">En nous rejoignant, vous intégrez une communauté solidaire qui œuvre pour l''attractivité et le développement économique de notre belle ville.</p></div>"
      }
    },
    {
      "id": "avantages-columns-1",
      "type": "columns",
      "order": 2,
      "content": {
        "leftContent": "<h3 style=\"color: #059669; margin-bottom: 1rem; font-size: 1.3em;\">🎯 Pourquoi nous rejoindre ?</h3><ul style=\"list-style: none; padding: 0;\"><li style=\"margin: 0.8rem 0; padding-left: 1.5rem; position: relative;\">✅ <strong>Visibilité accrue</strong> : Votre commerce sur notre site et nos supports</li><li style=\"margin: 0.8rem 0; padding-left: 1.5rem;\">✅ <strong>Événements collectifs</strong> : Marchés de Noël, animations, braderies</li><li style=\"margin: 0.8rem 0; padding-left: 1.5rem;\">✅ <strong>Réseau professionnel</strong> : Échanges et partenariats entre membres</li><li style=\"margin: 0.8rem 0; padding-left: 1.5rem;\">✅ <strong>Communication commune</strong> : Campagnes publicitaires partagées</li></ul>",
        "rightContent": "<h3 style=\"color: #059669; margin-bottom: 1rem; font-size: 1.3em;\">📋 Conditions d''adhésion</h3><ul style=\"list-style: none; padding: 0;\"><li style=\"margin: 0.8rem 0; padding-left: 1.5rem;\">📍 <strong>Localisation</strong> : Commerce situé à Hazebrouck</li><li style=\"margin: 0.8rem 0; padding-left: 1.5rem;\">🏪 <strong>Activité</strong> : Commerce, artisanat ou service</li><li style=\"margin: 0.8rem 0; padding-left: 1.5rem;\">💰 <strong>Cotisation</strong> : Tarif adapté à votre activité</li><li style=\"margin: 0.8rem 0; padding-left: 1.5rem;\">🤝 <strong>Engagement</strong> : Participation aux actions collectives</li></ul>"
      }
    },
    {
      "id": "contact-form-1",
      "type": "text",
      "order": 3,
      "content": {
        "text": "<div style=\"background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%); padding: 2rem; border-radius: 1rem; margin: 2rem 0; border: 1px solid #d1fae5;\"><h3 style=\"color: #059669; text-align: center; margin-bottom: 1.5rem; font-size: 1.4em;\">📞 Contactez-nous</h3><div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; text-align: center;\"><div><h4 style=\"color: #374151; margin-bottom: 0.5rem;\">📧 Email</h4><p style=\"color: #6b7280;\">contact@ucah-hazebrouck.fr</p></div><div><h4 style=\"color: #374151; margin-bottom: 0.5rem;\">📱 Téléphone</h4><p style=\"color: #6b7280;\">03 28 41 XX XX</p></div><div><h4 style=\"color: #374151; margin-bottom: 0.5rem;\">📍 Adresse</h4><p style=\"color: #6b7280;\">Place de la République<br>59190 Hazebrouck</p></div></div></div>"
      }
    },
    {
      "id": "join-form-1",
      "type": "text",
      "order": 4,
      "content": {
        "text": "<div style=\"background: #ffffff; padding: 2rem; border-radius: 1rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); margin: 2rem 0;\"><h3 style=\"color: #374151; text-align: center; margin-bottom: 1.5rem;\">📝 Formulaire de pré-inscription</h3><p style=\"text-align: center; color: #6b7280; margin-bottom: 2rem;\">Remplissez ce formulaire pour recevoir notre dossier d''adhésion complet</p><form style=\"max-width: 500px; margin: 0 auto;\"><div style=\"margin-bottom: 1rem;\"><label style=\"display: block; margin-bottom: 0.5rem; color: #374151; font-weight: 500;\">Nom de l''entreprise *</label><input type=\"text\" required style=\"width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 0.5rem; font-size: 1rem;\"></div><div style=\"margin-bottom: 1rem;\"><label style=\"display: block; margin-bottom: 0.5rem; color: #374151; font-weight: 500;\">Nom du responsable *</label><input type=\"text\" required style=\"width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 0.5rem; font-size: 1rem;\"></div><div style=\"margin-bottom: 1rem;\"><label style=\"display: block; margin-bottom: 0.5rem; color: #374151; font-weight: 500;\">Email *</label><input type=\"email\" required style=\"width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 0.5rem; font-size: 1rem;\"></div><div style=\"margin-bottom: 1rem;\"><label style=\"display: block; margin-bottom: 0.5rem; color: #374151; font-weight: 500;\">Téléphone</label><input type=\"tel\" style=\"width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 0.5rem; font-size: 1rem;\"></div><div style=\"margin-bottom: 1rem;\"><label style=\"display: block; margin-bottom: 0.5rem; color: #374151; font-weight: 500;\">Type d''activité</label><select style=\"width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 0.5rem; font-size: 1rem;\"><option>Commerce</option><option>Artisanat</option><option>Service</option><option>Restauration</option><option>Autre</option></select></div><button type=\"submit\" style=\"width: 100%; background: #059669; color: white; padding: 0.875rem; border: none; border-radius: 0.5rem; font-size: 1rem; font-weight: 500; cursor: pointer;\">Envoyer ma demande</button></form></div>"
      }
    }
  ]'::jsonb,
  true,
  'page',
  ARRAY['adhésion', 'rejoindre', 'UCAH', 'commerçants'],
  'Nous Rejoindre - UCAH Hazebrouck',
  'Rejoignez l''Union Commerciale et Artisanale d''Hazebrouck. Découvrez les avantages de l''adhésion et contactez-nous.',
  'adhésion UCAH, rejoindre union commerciale hazebrouck, devenir membre, commerçants hazebrouck',
  NOW(),
  NOW()
) ON CONFLICT (slug) DO UPDATE SET
  content = EXCLUDED.content,
  updated_at = NOW();

-- Vérifier que les pages ont été créées
SELECT 
  id, 
  title, 
  slug, 
  is_published,
  array_length(content, 1) as nb_blocks
FROM pages 
WHERE slug IN ('commercants', 'rejoindre');
