-- Corriger les politiques RLS pour users_profiles
-- Supprimer toutes les politiques existantes
DROP POLICY IF EXISTS "Users can view own profile" ON public.users_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.users_profiles;
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON public.users_profiles;
DROP POLICY IF EXISTS "Enable read access for own profile" ON public.users_profiles;
DROP POLICY IF EXISTS "Enable update for own profile" ON public.users_profiles;
DROP POLICY IF EXISTS "Enable all access for service role" ON public.users_profiles;

-- Désactiver temporairement RLS
ALTER TABLE public.users_profiles DISABLE ROW LEVEL SECURITY;

-- Vérifier la structure de la table
DO $$
BEGIN
    -- Créer la table si elle n'existe pas
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'users_profiles') THEN
        CREATE TABLE public.users_profiles (
            id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
            name TEXT NOT NULL,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
    END IF;
END $$;

-- Réactiver RLS
ALTER TABLE public.users_profiles ENABLE ROW LEVEL SECURITY;

-- Nouvelles politiques simplifiées et permissives
-- 1. Permettre à tous les utilisateurs authentifiés de voir leur propre profil
CREATE POLICY "Enable read for own profile" ON public.users_profiles
    FOR SELECT USING (auth.uid() = id);

-- 2. Permettre à tous les utilisateurs authentifiés de mettre à jour leur propre profil
CREATE POLICY "Enable update for own profile" ON public.users_profiles
    FOR UPDATE USING (auth.uid() = id);

-- 3. Permettre l'insertion pour tous les utilisateurs authentifiés (auto-création)
CREATE POLICY "Enable insert for authenticated users" ON public.users_profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- 4. Permettre tous les accès pour le service role (pour les opérations admin)
CREATE POLICY "Enable all for service role" ON public.users_profiles
    FOR ALL USING (auth.role() = 'service_role');

-- Fonction pour mettre à jour automatiquement updated_at
CREATE OR REPLACE FUNCTION update_users_profiles_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger pour mettre à jour automatiquement updated_at
DROP TRIGGER IF EXISTS update_users_profiles_updated_at ON public.users_profiles;
CREATE TRIGGER update_users_profiles_updated_at
    BEFORE UPDATE ON public.users_profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_users_profiles_updated_at();

-- Créer automatiquement les profils pour les utilisateurs existants
DO $$
DECLARE
    user_record RECORD;
BEGIN
    FOR user_record IN 
        SELECT id, email, raw_user_meta_data
        FROM auth.users 
        WHERE id NOT IN (SELECT id FROM public.users_profiles)
    LOOP
        INSERT INTO public.users_profiles (id, name)
        VALUES (
            user_record.id,
            COALESCE(
                user_record.raw_user_meta_data->>'name',
                split_part(user_record.email, '@', 1),
                'Utilisateur'
            )
        )
        ON CONFLICT (id) DO NOTHING;
        
        RAISE NOTICE 'Profil créé pour utilisateur: %', user_record.email;
    END LOOP;
END $$;

-- Vérifier les résultats
SELECT 
    'Profils existants:' as info,
    up.id,
    au.email,
    up.name,
    up.created_at
FROM public.users_profiles up
JOIN auth.users au ON au.id = up.id
ORDER BY up.created_at DESC;
