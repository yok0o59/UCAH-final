-- Diagnostic des pages et de leur statut de publication
SELECT 
    id,
    title,
    slug,
    is_published,
    created_at,
    updated_at,
    CASE 
        WHEN is_published = true THEN '✅ Publiée'
        ELSE '❌ Non publiée'
    END as status
FROM pages 
ORDER BY created_at DESC;

-- Vérifier spécifiquement la page "test"
SELECT 
    id,
    title,
    slug,
    is_published,
    content,
    created_at,
    updated_at
FROM pages 
WHERE title ILIKE '%test%' OR slug ILIKE '%test%';

-- Vérifier les politiques RLS pour les pages publiques
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename = 'pages';
