-- Script pour s'assurer que la page d'accueil existe avec le bon contenu
-- Version 029 - Création/mise à jour de la page d'accueil

DO $$
DECLARE
    homepage_id UUID;
    default_content JSONB;
    content_blocks_count INTEGER;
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

    -- Vérifier si la page d'accueil existe
    SELECT id INTO homepage_id 
    FROM pages 
    WHERE slug = 'accueil' 
    LIMIT 1;

    IF homepage_id IS NULL THEN
        -- Créer la page d'accueil si elle n'existe pas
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
            gen_random_uuid(),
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
        ) RETURNING id INTO homepage_id;
        
        RAISE NOTICE 'Page d''accueil créée avec l''ID: %', homepage_id;
    ELSE
        -- Mettre à jour le contenu si la page existe mais n'a pas de contenu
        UPDATE pages 
        SET 
            content = CASE 
                WHEN content IS NULL OR content = '[]'::jsonb OR jsonb_array_length(content) = 0 
                THEN default_content 
                ELSE content 
            END,
            is_published = true,
            updated_at = NOW()
        WHERE id = homepage_id;
        
        RAISE NOTICE 'Page d''accueil mise à jour avec l''ID: %', homepage_id;
    END IF;

    -- Compter les blocs de contenu pour la notification
    SELECT jsonb_array_length(content) INTO content_blocks_count
    FROM pages 
    WHERE id = homepage_id;
    
    RAISE NOTICE 'Page d''accueil configurée avec % blocs de contenu', content_blocks_count;

END $$;
