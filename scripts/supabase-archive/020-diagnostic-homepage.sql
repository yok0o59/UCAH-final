-- Script de diagnostic pour vérifier l'état de la page d'accueil

-- 1. Vérifier si la table pages existe et son contenu
SELECT 'Pages existantes:' as info;
SELECT id, title, slug, is_published, created_at 
FROM pages 
ORDER BY created_at DESC;

-- 2. Vérifier spécifiquement la page d'accueil
SELECT 'Page accueil:' as info;
SELECT * FROM pages WHERE slug = 'accueil';

-- 3. Vérifier les utilisateurs admin pour created_by
SELECT 'Utilisateurs admin:' as info;
SELECT id, email, role FROM users_profiles WHERE role = 'admin' LIMIT 5;

-- 4. Compter le nombre total de pages
SELECT 'Nombre total de pages:' as info, COUNT(*) as total FROM pages;
