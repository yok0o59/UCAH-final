-- 1. Structure de la table pages (via information_schema)
SELECT 
    column_name, 
    data_type, 
    is_nullable, 
    column_default 
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'pages'
ORDER BY ordinal_position;

-- 2. Lister toutes les pages (et statut du content)
SELECT 
    id,
    title,
    slug,
    is_published,
    created_at,
    updated_at,
    CASE 
        WHEN content IS NULL THEN 'NULL'
        WHEN content = '' THEN 'EMPTY'
        WHEN content = '[]' THEN 'EMPTY_ARRAY'
        ELSE 'HAS_CONTENT'
    END as content_status
FROM pages 
ORDER BY created_at DESC;

-- 3. Afficher toutes les politiques RLS en place
SELECT 
    schemaname, 
    tablename, 
    policyname, 
    permissive, 
    roles, 
    cmd, 
    qual, 
    with_check
FROM pg_policies 
WHERE tablename = 'pages'
ORDER BY policyname;

-- 4. Vérifier si la RLS est activée
SELECT relname, relrowsecurity, relforcerowsecurity 
FROM pg_class 
WHERE relname = 'pages';

-- 5. Tenter de créer une page de test (si le RLS INSERT le permet)
INSERT INTO pages (
    title, 
    slug, 
    content, 
    is_published, 
    created_at, 
    updated_at
) 
VALUES (
    'Page de Test Diagnostic', 
    'test-diagnostic', 
    '[{"id":"test-block","type":"text","content":{"text":"Ceci est une page de test pour le diagnostic."},"order":0}]',
    true,
    NOW(),
    NOW()
) 
ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    content = EXCLUDED.content,
    is_published = EXCLUDED.is_published,
    updated_at = NOW();

-- 6. Vérifier la création de la page de test
SELECT id, title, slug, is_published, content FROM pages WHERE slug = 'test-diagnostic';
