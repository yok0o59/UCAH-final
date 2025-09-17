-- Script de diagnostic simplifié et compatible

-- 1. Vérifier les pages existantes
SELECT 'Pages dans la base:' as section;
SELECT id, title, slug, is_published, created_at 
FROM pages 
ORDER BY created_at DESC
LIMIT 10;

-- 2. Chercher spécifiquement la page d'accueil
SELECT 'Page accueil recherchée:' as section;
SELECT COUNT(*) as count_accueil FROM pages WHERE slug = 'accueil';

-- 3. Vérifier les utilisateurs admin
SELECT 'Utilisateurs admin:' as section;
SELECT id, email, role FROM users_profiles WHERE role = 'admin' LIMIT 3;

-- 4. Vérifier l'état RLS sur la table pages
SELECT 'RLS activé sur pages:' as section;
SELECT tablename, rowsecurity FROM pg_tables WHERE tablename = 'pages';

-- 5. Lister les politiques RLS existantes
SELECT 'Politiques RLS pour pages:' as section;
SELECT policyname, cmd FROM pg_policies WHERE tablename = 'pages';
