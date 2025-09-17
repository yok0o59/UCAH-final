-- Script pour corriger les politiques RLS de la table pages
-- Permet l'accès public aux pages publiées

-- Supprimer toutes les politiques existantes sur la table pages
DROP POLICY IF EXISTS "Pages are viewable by everyone" ON pages;
DROP POLICY IF EXISTS "Pages are viewable by authenticated users" ON pages;
DROP POLICY IF EXISTS "Enable read access for all users" ON pages;
DROP POLICY IF EXISTS "Allow public read access to published pages" ON pages;
DROP POLICY IF EXISTS "Allow authenticated users to read all pages" ON pages;
DROP POLICY IF EXISTS "Allow admins to manage pages" ON pages;
DROP POLICY IF EXISTS "Allow authenticated users to insert pages" ON pages;
DROP POLICY IF EXISTS "Allow authenticated users to update pages" ON pages;
DROP POLICY IF EXISTS "Allow authenticated users to delete pages" ON pages;

-- Créer des politiques simples et claires
-- 1. Lecture publique des pages publiées
CREATE POLICY "public_read_published_pages" ON pages
    FOR SELECT
    USING (is_published = true);

-- 2. Lecture complète pour les utilisateurs authentifiés
CREATE POLICY "authenticated_read_all_pages" ON pages
    FOR SELECT
    TO authenticated
    USING (true);

-- 3. Insertion pour les utilisateurs authentifiés
CREATE POLICY "authenticated_insert_pages" ON pages
    FOR INSERT
    TO authenticated
    WITH CHECK (true);

-- 4. Mise à jour pour les utilisateurs authentifiés
CREATE POLICY "authenticated_update_pages" ON pages
    FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 5. Suppression pour les utilisateurs authentifiés
CREATE POLICY "authenticated_delete_pages" ON pages
    FOR DELETE
    TO authenticated
    USING (true);

-- Vérifier que RLS est activé sur la table pages
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;

-- Afficher les politiques créées pour vérification
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies 
WHERE tablename = 'pages'
ORDER BY policyname;

-- Test rapide : compter les pages publiées (devrait fonctionner même sans authentification)
SELECT COUNT(*) as pages_publiees FROM pages WHERE is_published = true;
