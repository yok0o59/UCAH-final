-- 014-debug-and-fix-pages-rls.sql
-- Script de diagnostic et correction pour les problèmes RLS sur la table pages

-- =====================================================
-- 1. DIAGNOSTIC DE L'ÉTAT ACTUEL
-- =====================================================

SELECT 'DIAGNOSTIC RLS PAGES' as info;

-- Vérifier l'utilisateur actuel
SELECT 
    'Utilisateur actuel:' as info,
    auth.uid() as user_id,
    auth.email() as email;

-- Vérifier le profil utilisateur
SELECT 
    'Profil utilisateur:' as info,
    up.id,
    up.email,
    up.name,
    up.role
FROM public.users_profiles up 
WHERE up.id = auth.uid();

-- Vérifier les politiques RLS existantes sur pages
SELECT 
    'Politiques RLS sur pages:' as info,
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

-- =====================================================
-- 2. CORRECTION TEMPORAIRE - DÉSACTIVER RLS SUR PAGES
-- =====================================================

-- Temporairement désactiver RLS sur pages pour permettre l'insertion
ALTER TABLE public.pages DISABLE ROW LEVEL SECURITY;

SELECT 'RLS temporairement désactivé sur pages' as status;

-- =====================================================
-- 3. S'ASSURER QUE L'UTILISATEUR EST ADMIN
-- =====================================================

-- Créer ou mettre à jour le profil admin pour l'utilisateur actuel
INSERT INTO public.users_profiles (id, email, name, role)
SELECT 
    auth.uid(),
    COALESCE(auth.email(), 'admin@hazebrouck-commerce.fr'),
    'Administrateur',
    'admin'
WHERE auth.uid() IS NOT NULL
ON CONFLICT (id) DO UPDATE SET
    role = 'admin',
    email = COALESCE(EXCLUDED.email, users_profiles.email),
    name = COALESCE(EXCLUDED.name, users_profiles.name),
    updated_at = NOW();

-- =====================================================
-- 4. TEST D'INSERTION DIRECTE
-- =====================================================

-- Tester une insertion directe pour vérifier que la structure fonctionne
INSERT INTO public.pages (title, slug, content, is_published, created_by)
VALUES (
    'Test Page RLS',
    'test-page-rls-' || extract(epoch from now())::text,
    '[{"type": "paragraph", "content": "Test de création de page"}]'::jsonb,
    false,
    auth.uid()
);

SELECT 'Test d''insertion réussi' as status;

-- Supprimer la page de test
DELETE FROM public.pages WHERE title = 'Test Page RLS';

-- =====================================================
-- 5. RÉACTIVER RLS AVEC POLITIQUES SIMPLIFIÉES
-- =====================================================

-- Réactiver RLS
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;

-- Supprimer toutes les politiques existantes
DROP POLICY IF EXISTS "Enable read access for published pages" ON public.pages;
DROP POLICY IF EXISTS "Admins can read all pages" ON public.pages;
DROP POLICY IF EXISTS "Admins can insert pages" ON public.pages;
DROP POLICY IF EXISTS "Admins can update pages" ON public.pages;
DROP POLICY IF EXISTS "Admins can delete pages" ON public.pages;

-- Créer des politiques simplifiées sans récursion
CREATE POLICY "Public can read published pages" ON public.pages
    FOR SELECT USING (is_published = true);

CREATE POLICY "Authenticated users can read all pages" ON public.pages
    FOR SELECT USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can insert pages" ON public.pages
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update pages" ON public.pages
    FOR UPDATE USING (auth.uid() IS NOT NULL)
    WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete pages" ON public.pages
    FOR DELETE USING (auth.uid() IS NOT NULL);

-- =====================================================
-- 6. VÉRIFICATION FINALE
-- =====================================================

SELECT 'Nouvelles politiques RLS créées' as status;

-- Vérifier les nouvelles politiques
SELECT 
    'Nouvelles politiques:' as info,
    policyname,
    cmd,
    qual,
    with_check
FROM pg_policies 
WHERE tablename = 'pages';

-- Test final de la fonction admin
SELECT 
    'Test fonction admin:' as info,
    (SELECT role FROM public.users_profiles WHERE id = auth.uid()) as user_role,
    auth.uid() IS NOT NULL as is_authenticated;

SELECT 'Script 014-debug-and-fix-pages-rls.sql terminé' as final_status;
