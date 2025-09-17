-- Supprimer toutes les politiques existantes pour éviter les conflits
DROP POLICY IF EXISTS "Users can view own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update own profile" ON public.users;
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON public.users;
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.users;

-- Désactiver temporairement RLS pour nettoyer
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;

-- Supprimer et recréer la table avec une structure simple
DROP TABLE IF EXISTS public.users CASCADE;

CREATE TABLE public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'editor', 'user')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Réactiver RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Politiques simplifiées sans récursion
-- 1. Permettre à tous les utilisateurs authentifiés de voir leur propre profil
CREATE POLICY "Enable read access for own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

-- 2. Permettre à tous les utilisateurs authentifiés de mettre à jour leur propre profil
CREATE POLICY "Enable update for own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- 3. Permettre l'insertion pour les utilisateurs authentifiés (sans vérification complexe)
CREATE POLICY "Enable insert for authenticated users" ON public.users
    FOR INSERT WITH CHECK (auth.uid() = id);

-- 4. Politique simple pour les admins (sans récursion)
-- On va utiliser une approche différente pour éviter la récursion
CREATE POLICY "Enable all access for service role" ON public.users
    FOR ALL USING (auth.role() = 'service_role');

-- Fonction pour mettre à jour automatiquement updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger pour mettre à jour automatiquement updated_at
DROP TRIGGER IF EXISTS update_users_updated_at ON public.users;
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON public.users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Insérer le profil admin manuellement (sans politique complexe)
DO $$
DECLARE
    admin_user_id UUID;
BEGIN
    -- Chercher l'utilisateur admin dans auth.users
    SELECT id INTO admin_user_id 
    FROM auth.users 
    WHERE email = 'commerce.hazebrouckois@gmail.com';
    
    -- Si trouvé, créer son profil
    IF admin_user_id IS NOT NULL THEN
        INSERT INTO public.users (id, email, name, role)
        VALUES (
            admin_user_id,
            'commerce.hazebrouckois@gmail.com',
            'Administrateur',
            'admin'
        )
        ON CONFLICT (id) DO UPDATE SET
            name = EXCLUDED.name,
            role = EXCLUDED.role,
            updated_at = NOW();
        
        RAISE NOTICE 'Profil admin créé/mis à jour pour l''utilisateur %', admin_user_id;
    ELSE
        RAISE NOTICE 'Utilisateur admin non trouvé dans auth.users - il sera créé automatiquement lors de la première connexion';
    END IF;
END $$;

-- Vérifier le résultat
SELECT 
    'Profils existants:' as info,
    u.id,
    u.email,
    u.name,
    u.role,
    u.created_at
FROM public.users u;
