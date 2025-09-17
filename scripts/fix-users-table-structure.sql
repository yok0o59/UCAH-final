-- Supprimer la table users existante et la recréer proprement pour Supabase Auth
DROP TABLE IF EXISTS public.users CASCADE;

-- Créer la table users compatible avec Supabase Auth
CREATE TABLE public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'editor', 'user')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activer RLS (Row Level Security)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Supprimer les anciennes politiques si elles existent
DROP POLICY IF EXISTS "Users can view own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update own profile" ON public.users;
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON public.users;

-- Politique pour permettre aux utilisateurs de voir leur propre profil
CREATE POLICY "Users can view own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

-- Politique pour permettre aux utilisateurs de mettre à jour leur propre profil
CREATE POLICY "Users can update own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- Politique pour permettre l'insertion de nouveaux profils
CREATE POLICY "Enable insert for authenticated users" ON public.users
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Politique pour permettre aux admins de voir tous les profils
CREATE POLICY "Admins can view all profiles" ON public.users
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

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

-- Insérer le profil admin si l'utilisateur existe dans auth.users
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
        RAISE NOTICE 'Utilisateur admin non trouvé dans auth.users';
    END IF;
END $$;

-- Vérifier le résultat
SELECT 
    u.id,
    u.email,
    u.name,
    u.role,
    au.email as auth_email,
    au.created_at as auth_created
FROM public.users u
LEFT JOIN auth.users au ON u.id = au.id
WHERE u.email = 'commerce.hazebrouckois@gmail.com';
