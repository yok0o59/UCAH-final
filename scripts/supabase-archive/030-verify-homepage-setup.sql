-- Script de vérification de la page d'accueil
-- Affiche les informations de la page d'accueil

SELECT 
    'Page d''accueil trouvée' as status,
    id,
    title,
    slug,
    is_published,
    CASE 
        WHEN content IS NULL THEN 0
        ELSE jsonb_array_length(content)
    END as content_blocks_count,
    created_at,
    updated_at
FROM pages 
WHERE slug = 'accueil'

UNION ALL

SELECT 
    'Aucune page d''accueil trouvée' as status,
    NULL::uuid as id,
    NULL as title,
    NULL as slug,
    NULL as is_published,
    NULL as content_blocks_count,
    NULL as created_at,
    NULL as updated_at
WHERE NOT EXISTS (SELECT 1 FROM pages WHERE slug = 'accueil');
