-- Script de diagnostic pour les permissions de suppression des pages
-- Vérifier les politiques RLS actuelles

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
WHERE tablename = 'pages';

-- Vérifier la structure de la table pages
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns 
WHERE table_name = 'pages' 
ORDER BY ordinal_position;

-- Vérifier les utilisateurs actuels
SELECT id, email, role, created_at 
FROM auth.users 
LIMIT 5;

-- Tester une requête de suppression simulée (sans vraiment supprimer)
SELECT 
  id, 
  title, 
  slug, 
  created_at,
  CASE 
    WHEN slug = 'accueil' THEN 'PROTECTION: Page d''accueil'
    ELSE 'SUPPRESSION AUTORISEE'
  END as delete_status
FROM pages 
WHERE slug != 'accueil'
LIMIT 5;

-- Vérifier les permissions actuelles de l'utilisateur connecté
SELECT 
  current_user as current_db_user,
  session_user as session_db_user,
  current_setting('role') as current_role;
