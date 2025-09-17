-- Script robuste pour créer la page d'accueil
-- Supprime et recrée la page d'accueil si nécessaire

DO $$
DECLARE
    home_page_id UUID;
    admin_user_id UUID;
BEGIN
    -- Supprimer la page d'accueil existante si elle existe
    DELETE FROM pages WHERE slug = 'accueil';
    RAISE NOTICE 'Page d''accueil existante supprimée (si elle existait)';

    -- Essayer de récupérer un utilisateur admin
    SELECT id INTO admin_user_id FROM users_profiles WHERE role = 'admin' LIMIT 1;
    
    -- Si pas d'admin trouvé, utiliser NULL
    IF admin_user_id IS NULL THEN
        RAISE NOTICE 'Aucun utilisateur admin trouvé, created_by sera NULL';
    ELSE
        RAISE NOTICE 'Utilisateur admin trouvé: %', admin_user_id;
    END IF;

    -- Créer la page d'accueil
    INSERT INTO pages (
        id,
        title, 
        slug, 
        is_published, 
        category, 
        content, 
        created_by, 
        seo_title,
        seo_description,
        created_at,
        updated_at
    ) VALUES (
        gen_random_uuid(),
        'Accueil',
        'accueil',
        TRUE,
        'accueil',
        '[
            {
                "id": "heroHomeDefault",
                "type": "heroHome",
                "order": 0,
                "content": {
                    "title": "Bienvenue sur Hazebrouck Commerce",
                    "subtitle": "Découvrez la richesse et la diversité des commerces de votre ville. Soutenez l''économie locale !",
                    "imageUrl": "/vitrine-hazebrouck.png",
                    "ctaText": "Explorer les Commerces",
                    "ctaLink": "/commercants",
                    "secondaryCtaText": "Nous Rejoindre",
                    "secondaryCtaLink": "/rejoindre"
                }
            },
            {
                "id": "statsHomeDefault",
                "type": "statsHome",
                "order": 1,
                "content": {
                    "title": "Hazebrouck Commerce en Chiffres",
                    "subtitle": "Une communauté dynamique qui grandit chaque jour"
                }
            },
            {
                "id": "merchantsCarouselHomeDefault",
                "type": "merchantsCarouselHome",
                "order": 2,
                "content": {
                    "title": "Nos Commerçants à la Une",
                    "subtitle": "Quelques exemples de la diversité et de la qualité que vous trouverez à Hazebrouck."
                }
            },
            {
                "id": "joinUsCtaHomeDefault",
                "type": "joinUsCtaHome",
                "order": 3,
                "content": {
                    "title": "Rejoignez l''Aventure Commerciale d''Hazebrouck !",
                    "text": "Vous êtes commerçant à Hazebrouck ? Rejoignez notre union commerciale pour bénéficier de nombreux avantages et participer activement à la dynamique locale.",
                    "buttonText": "Nous Rejoindre",
                    "buttonLink": "/rejoindre"
                }
            }
        ]'::jsonb,
        admin_user_id,
        'Accueil - Hazebrouck Commerce',
        'Découvrez les commerces et artisans d''Hazebrouck. Union Commerciale et Artisanale d''Hazebrouck.',
        NOW(),
        NOW()
    )
    RETURNING id INTO home_page_id;

    RAISE NOTICE 'Page d''accueil créée avec succès. ID: %', home_page_id;

    -- Vérifier que la page a bien été créée
    IF home_page_id IS NOT NULL THEN
        RAISE NOTICE 'Vérification: Page d''accueil créée avec le slug "accueil"';
    ELSE
        RAISE EXCEPTION 'Erreur: La page d''accueil n''a pas pu être créée';
    END IF;

END $$;

-- Vérification finale
SELECT 'Page d''accueil créée:' as info, id, title, slug, is_published 
FROM pages WHERE slug = 'accueil';
