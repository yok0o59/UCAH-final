-- Assure l'existence de la page d'accueil avec le slug "accueil"
-- et quelques blocs par défaut si elle n'existe pas.

DO $$
DECLARE
    home_page_id UUID;
    user_id UUID;
BEGIN
    -- Essayer de récupérer l'ID d'un utilisateur admin pour created_by
    -- Prenez le premier utilisateur admin trouvé, ou null si aucun.
    SELECT id INTO user_id FROM users_profiles WHERE role = 'admin' LIMIT 1;

    -- Vérifier si la page d'accueil existe déjà
    SELECT id INTO home_page_id FROM pages WHERE slug = 'accueil';

    IF home_page_id IS NULL THEN
        -- La page d'accueil n'existe pas, la créer
        INSERT INTO pages (title, slug, is_published, category, content, created_by, seo_title)
        VALUES (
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
            ]',
            user_id, -- created_by
            'Accueil - Hazebrouck Commerce' -- seo_title
        )
        RETURNING id INTO home_page_id;

        RAISE NOTICE 'Page d''accueil créée avec ID: %', home_page_id;
    ELSE
        RAISE NOTICE 'Page d''accueil existante avec ID: %', home_page_id;
    END IF;
END $$;
