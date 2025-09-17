-- Script ultra-simple pour créer la page d'accueil

-- Supprimer la page d'accueil si elle existe
DELETE FROM pages WHERE slug = 'accueil';

-- Créer la page d'accueil avec un contenu minimal
INSERT INTO pages (
    title, 
    slug, 
    is_published, 
    content,
    seo_title,
    seo_description
) VALUES (
    'Accueil',
    'accueil',
    true,
    '[
        {
            "id": "hero1",
            "type": "heroHome",
            "order": 0,
            "content": {
                "title": "Bienvenue à Hazebrouck",
                "subtitle": "Découvrez nos commerces locaux",
                "ctaText": "Explorer",
                "ctaLink": "/commercants"
            }
        }
    ]'::jsonb,
    'Accueil - Hazebrouck Commerce',
    'Découvrez les commerces d''Hazebrouck'
);

-- Vérifier que la page a été créée
SELECT 'Page créée:' as result, id, title, slug FROM pages WHERE slug = 'accueil';
