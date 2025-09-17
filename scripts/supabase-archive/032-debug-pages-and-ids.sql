-- Script de diagnostic pour vérifier les pages existantes et leurs IDs

-- 1. Lister toutes les pages avec leurs IDs
SELECT 
    'Pages existantes:' as info,
    id,
    title,
    slug,
    is_published,
    created_at
FROM pages 
ORDER BY created_at DESC;

-- 2. Vérifier spécifiquement la page d'accueil
SELECT 
    'Page d''accueil:' as info,
    id,
    title,
    slug,
    content IS NOT NULL as has_content,
    CASE 
        WHEN content IS NULL THEN 0
        ELSE jsonb_array_length(content)
    END as content_blocks
FROM pages 
WHERE slug = 'accueil';

-- 3. Vérifier si l'ID recherché existe
SELECT 
    'ID recherché existe:' as info,
    EXISTS(SELECT 1 FROM pages WHERE id = 'f037e849-227a-4275-966d-a1b7e228f438'::uuid) as id_exists;

-- 4. Compter le total des pages
SELECT 
    'Total pages:' as info,
    COUNT(*) as total_pages
FROM pages;
