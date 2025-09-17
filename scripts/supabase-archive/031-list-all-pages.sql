-- Script pour lister toutes les pages disponibles
-- Utile pour le débogage

SELECT 
    id,
    title,
    slug,
    category,
    is_published,
    CASE 
        WHEN content IS NULL THEN 0
        ELSE jsonb_array_length(content)
    END as content_blocks,
    created_at,
    updated_at
FROM pages 
ORDER BY 
    CASE WHEN slug = 'accueil' THEN 0 ELSE 1 END,
    created_at DESC;
