-- Vérifier et corriger les profils utilisateurs manquants

-- D'abord, voir quels utilisateurs auth existent sans profil
SELECT 
    au.id,
    au.email,
    au.created_at as auth_created,
    u.id as profile_exists
FROM auth.users au
LEFT JOIN public.users u ON au.id = u.id
WHERE u.id IS NULL;

-- Créer le profil admin s'il manque
INSERT INTO public.users (id, email, name, role)
SELECT 
    au.id,
    au.email,
    'Administrateur',
    'admin'
FROM auth.users au
LEFT JOIN public.users u ON au.id = u.id
WHERE u.id IS NULL 
AND au.email = 'commerce.hazebrouckois@gmail.com'
ON CONFLICT (id) DO NOTHING;

-- Vérifier le résultat
SELECT * FROM public.users WHERE email = 'commerce.hazebrouckois@gmail.com';
