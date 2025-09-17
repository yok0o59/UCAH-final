-- 009-fix-rls-recursion.sql
-- Objectif: Corriger la récursion infinie dans les politiques RLS
-- causée par la fonction is_admin(UUID) lisant la table users_profiles.

-- 1. Créer une nouvelle fonction plus sûre pour vérifier si l'utilisateur ACTUEL est admin.
-- Cette fonction lit la ligne de l'utilisateur actuel dans users_profiles,
-- ce qui devrait être autorisé par la politique "Users can view their own profile."
-- sans causer de récursion avec la politique "Admins can manage...".
CREATE OR REPLACE FUNCTION public.is_current_user_admin()
RETURNS BOOLEAN AS $$
DECLARE
    user_profile_role TEXT;
BEGIN
    SELECT role INTO user_profile_role FROM public.users_profiles WHERE id = auth.uid();
    RETURN user_profile_role = 'admin';
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- 2. Mettre à jour les politiques RLS pour utiliser la nouvelle fonction is_current_user_admin().

-- Table: users_profiles
DROP POLICY IF EXISTS "Admins can manage all profiles." ON public.users_profiles;
CREATE POLICY "Admins can manage all profiles." ON public.users_profiles
    FOR ALL
    USING (public.is_current_user_admin())
    WITH CHECK (public.is_current_user_admin());

-- Table: commercants
DROP POLICY IF EXISTS "Admins can manage all commercants." ON public.commercants;
CREATE POLICY "Admins can manage all commercants." ON public.commercants
    FOR ALL
    USING (public.is_current_user_admin())
    WITH CHECK (public.is_current_user_admin());

-- Table: pages
DROP POLICY IF EXISTS "Admins can manage all pages." ON public.pages;
CREATE POLICY "Admins can manage all pages." ON public.pages
    FOR ALL
    USING (public.is_current_user_admin())
    WITH CHECK (public.is_current_user_admin());

-- Table: site_config
DROP POLICY IF EXISTS "Admins can manage site_config." ON public.site_config;
CREATE POLICY "Admins can manage site_config." ON public.site_config
    FOR ALL
    USING (public.is_current_user_admin())
    WITH CHECK (public.is_current_user_admin());

-- Table: page_templates
DROP POLICY IF EXISTS "Admins can manage page_templates." ON public.page_templates;
CREATE POLICY "Admins can manage page_templates." ON public.page_templates
    FOR ALL
    USING (public.is_current_user_admin())
    WITH CHECK (public.is_current_user_admin());

-- 3. Supprimer l'ancienne fonction is_admin(UUID) qui causait la récursion dans les politiques.
-- Assurez-vous qu'elle n'est pas utilisée ailleurs dans votre code (par exemple, appels RPC directs).
-- Si elle est utilisée, elle devra être réécrite ou le code appelant adapté.
-- Pour les politiques RLS, elle est la source du problème.
DROP FUNCTION IF EXISTS public.is_admin(user_id UUID);

SELECT 'Script 009-fix-rls-recursion.sql exécuté avec succès.' AS status;
