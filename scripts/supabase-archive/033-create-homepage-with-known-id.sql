-- Script pour créer une page d'accueil avec un ID spécifique si elle n'existe pas

DO $$
DECLARE
    target_homepage_id UUID := 'f037e849-227a-4275-966d-a1b7e228f438'::uuid;
    existing_homepage_id UUID;
    default_content JSONB;
BEGIN
    -- Contenu par défaut pour la page d'accueil
    default_content := '[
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
        },
        {
            "id": "stats-home-1",
            "type": "statsHome",
            "order": 1,
            "content": {
                "title": "Hazebrouck en Chiffres",
                "subtitle": "Une communauté commerciale dynamique et solidaire"
            }
        },
        {
            "id": "merchants-carousel-1",
            "type": "merchantsCarouselHome",
            "order": 2,
            "content": {
                "title": "Nos Commerçants à la Une",
                "subtitle": "Découvrez la diversité et la qualité de nos commerces locaux"
            }
        },
        {
            "id": "join-cta-1",
            "type": "joinUsCtaHome",
            "order": 3,
            "content": {
                "title": "Rejoignez l''Aventure !",
                "text": "Vous êtes commerçant à Hazebrouck ? Rejoignez notre communauté et bénéficiez d''une visibilité accrue pour votre commerce.",
                "buttonText": "Devenir Partenaire",
                "buttonLink": "/rejoindre"
            }
        }
    ]'::jsonb;

    -- Vérifier si une page d'accueil existe déjà
    SELECT id INTO existing_homepage_id 
    FROM pages 
    WHERE slug = 'accueil' 
    LIMIT 1;

    -- Vérifier si l'ID cible existe déjà
    IF EXISTS(SELECT 1 FROM pages WHERE id = target_homepage_id) THEN
        RAISE NOTICE 'Une page avec l''ID cible existe déjà: %', target_homepage_id;
        
        -- Mettre à jour cette page pour qu'elle soit la page d'accueil
        UPDATE pages 
        SET 
            title = 'Accueil',
            slug = 'accueil',
            content = default_content,
            category = 'accueil',
            tags = ARRAY['accueil', 'hazebrouck', 'commerce'],
            featured_image = '/vitrine-hazebrouck.png',
            is_published = true,
            seo_title = 'Hazebrouck Commerce - Découvrez nos commerçants locaux',
            seo_description = 'Découvrez les commerces et services de Hazebrouck. Une communauté dynamique de commerçants au service des habitants.',
            seo_keywords = 'hazebrouck, commerce, commercants, ville, nord, shopping, local',
            updated_at = NOW()
        WHERE id = target_homepage_id;
        
    ELSIF existing_homepage_id IS NOT NULL THEN
        RAISE NOTICE 'Page d''accueil existe avec un autre ID: %, mise à jour de l''ID vers: %', existing_homepage_id, target_homepage_id;
        
        -- Mettre à jour l'ID de la page d'accueil existante
        UPDATE pages 
        SET 
            id = target_homepage_id,
            content = default_content,
            updated_at = NOW()
        WHERE id = existing_homepage_id;
        
    ELSE
        -- Créer une nouvelle page d'accueil avec l'ID cible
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
            target_homepage_id,
            'Accueil',
            'accueil',
            default_content,
            'accueil',
            ARRAY['accueil', 'hazebrouck', 'commerce'],
            '/vitrine-hazebrouck.png',
            true,
            'Hazebrouck Commerce - Découvrez nos commerçants locaux',
            'Découvrez les commerces et services de Hazebrouck. Une communauté dynamique de commerçants au service des habitants.',
            'hazebrouck, commerce, commercants, ville, nord, shopping, local',
            NOW(),
            NOW()
        );
        
        RAISE NOTICE 'Page d''accueil créée avec l''ID: %', target_homepage_id;
    END IF;

    -- Supprimer les autres pages d'accueil s'il y en a
    DELETE FROM pages 
    WHERE slug = 'accueil' 
    AND id != target_homepage_id;

    RAISE NOTICE 'Configuration terminée. Page d''accueil disponible avec l''ID: %', target_homepage_id;

END $$;
