-- Diagnostic complet de la page "test"
SELECT 
  'Pages avec slug test' as diagnostic,
  id,
  title,
  slug,
  is_published,
  created_at,
  updated_at
FROM pages 
WHERE slug = 'test' OR slug LIKE '%test%';

-- Vérifier toutes les pages publiées
SELECT 
  'Toutes les pages publiées' as diagnostic,
  id,
  title,
  slug,
  is_published
FROM pages 
WHERE is_published = true
ORDER BY updated_at DESC;

-- Vérifier les permissions RLS
SELECT 
  'Test permissions RLS' as diagnostic,
  current_user as current_user,
  session_user as session_user;

-- Vérifier la structure de la table
SELECT 
  'Structure table pages' as diagnostic,
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'pages' 
ORDER BY ordinal_position;
