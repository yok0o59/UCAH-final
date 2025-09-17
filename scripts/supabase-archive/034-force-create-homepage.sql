-- Script pour forcer la création de la page d'accueil avec l'ID exact

-- Supprimer toute page d'accueil existante
DELETE FROM pages WHERE slug = 'accueil';

-- Créer la page d'accueil avec l'ID exact
INSERT INTO pages (
    id,
    title,
    slug,
    content,
    category,
    tags,
    featured_image,
    is_published,
    seo_title,
    seo_description,
    seo_keywords,
    created_at,
    updated_at
) VALUES (
    'f037e849-227a-4275-966d-a1b7e228f438'::uuid,
    'Accueil',
    'accueil',
    '[
        {
            "id": "hero-home-1",
            "type": "heroHome",
            "order": 0,
            "content": {
                "title": "Bienvenue à Hazebrouck",
                "subtitle": "Découvrez le dynamisme commercial de notre belle ville du Nord",
                "imageUrl": "/vitrine-hazebrouck.png",
                "ctaText": "Explorer les Commerces",
                "ctaLink": "/commercants",
                "secondaryCtaText": "Nous Rejoindre",
                "secondaryCtaLink": "/rejoindre"
            }
        }
    ]'::jsonb,
    'accueil',
    ARRAY['accueil', 'hazebrouck', 'commerce'],
    '/vitrine-hazebrouck.png',
    true,
    'Hazebrouck Commerce - Découvrez nos commerçants locaux',
    'Découvrez les commerces et services de Hazebrouck.',
    'hazebrouck, commerce, commercants',
    NOW(),
    NOW()
);

-- Vérifier que la page a été créée
SELECT 
    'Page créée:' as status,
    id,
    title,
    slug,
    is_published
FROM pages 
WHERE id = 'f037e849-227a-4275-966d-a1b7e228f438'::uuid;
