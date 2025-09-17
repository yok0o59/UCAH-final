-- 012-fix-pages-rls-policies.sql
-- Objectif: Diagnostiquer et corriger les politiques RLS pour la table pages

-- 1. Vérifier l'état actuel de l'utilisateur et ses permissions
SELECT 
    'Diagnostic de l''utilisateur actuel:' as info,
    auth.uid() as current_user_id,
    auth.email() as current_email;

-- 2. Vérifier le profil de l'utilisateur actuel dans users_profiles
SELECT 
    'Profil utilisateur dans users_profiles:' as info,
    up.id,
    up.email,
    up.name,
    up.role,
    up.created_at
FROM public.users_profiles up 
WHERE up.id = auth.uid();

-- 3. Tester la fonction is_current_user_admin()
SELECT 
    'Test de la fonction is_current_user_admin():' as info,
    public.is_current_user_admin() as is_admin_result;

-- 4. Vérifier les politiques actuelles sur la table pages
SELECT 
    'Politiques RLS actuelles pour pages:' as info,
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

-- 5. Supprimer et recréer les politiques pour la table pages avec une approche plus permissive
DROP POLICY IF EXISTS "Enable read access for all users" ON public.pages;
DROP POLICY IF EXISTS "Admins can manage all pages." ON public.pages;

-- Politique de lecture pour tous (pages publiées)
CREATE POLICY "Enable read access for published pages" ON public.pages
    FOR SELECT USING (is_published = true);

-- Politique de lecture pour les admins (toutes les pages)
CREATE POLICY "Admins can read all pages" ON public.pages
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.users_profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Politique d'insertion pour les admins
CREATE POLICY "Admins can insert pages" ON public.pages
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.users_profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Politique de mise à jour pour les admins
CREATE POLICY "Admins can update pages" ON public.pages
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.users_profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    ) WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.users_profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Politique de suppression pour les admins
CREATE POLICY "Admins can delete pages" ON public.pages
    FOR DELETE USING (
        EXISTS (
            SELECT 1 FROM public.users_profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- 6. S'assurer que l'utilisateur actuel a bien un profil admin
INSERT INTO public.users_profiles (id, email, name, role)
SELECT 
    auth.uid(),
    auth.email(),
    'Administrateur',
    'admin'
WHERE auth.uid() IS NOT NULL
ON CONFLICT (id) DO UPDATE SET
    role = 'admin',
    updated_at = NOW();

-- 7. Vérifier à nouveau après les modifications
SELECT 
    'Vérification finale:' as info,
    auth.uid() as user_id,
    auth.email() as email,
    up.role as user_role,
    public.is_current_user_admin() as is_admin_function_result
FROM public.users_profiles up 
WHERE up.id = auth.uid();

SELECT 'Script 012-fix-pages-rls-policies.sql exécuté avec succès.' AS status;
