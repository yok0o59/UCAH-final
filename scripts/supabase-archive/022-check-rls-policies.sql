-- Vérifier et corriger les politiques RLS pour les pages

-- 1. Vérifier l'état actuel des politiques RLS
SELECT 'Politiques RLS actuelles pour la table pages:' as info;
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename = 'pages';

-- 2. Vérifier si RLS est activé sur la table pages (version compatible)
SELECT 'État RLS sur la table pages:' as info;
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename = 'pages';

-- 3. Créer ou mettre à jour la politique de lecture publique pour les pages publiées
DROP POLICY IF EXISTS "Pages publiées lisibles par tous" ON pages;

CREATE POLICY "Pages publiées lisibles par tous" 
ON pages FOR SELECT 
USING (is_published = true OR auth.role() = 'authenticated');

-- 4. Créer une politique pour permettre aux admins de tout voir
DROP POLICY IF EXISTS "Admins peuvent tout voir" ON pages;

CREATE POLICY "Admins peuvent tout voir" 
ON pages FOR ALL 
USING (
    EXISTS (
        SELECT 1 FROM users_profiles 
        WHERE users_profiles.id = auth.uid() 
        AND users_profiles.role = 'admin'
    )
);

-- 5. Vérifier les nouvelles politiques
SELECT 'Nouvelles politiques RLS:' as info;
SELECT policyname, permissive, cmd, qual 
FROM pg_policies 
WHERE tablename = 'pages';
