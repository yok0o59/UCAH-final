-- Script pour s'assurer qu'il y a au moins un utilisateur admin
-- Remplacez 'VOTRE_EMAIL_ADMIN' par votre vraie adresse email

-- D'abord, vérifiez quel utilisateur existe dans auth.users
SELECT id, email, created_at FROM auth.users;

-- Ensuite, insérez dans users_profiles pour donner les droits admin
-- Remplacez 'VOTRE_USER_ID' par l'ID de votre utilisateur depuis la requête ci-dessus
-- Remplacez 'VOTRE_NOM' par votre nom

-- Exemple (à adapter avec vos vraies données) :
-- INSERT INTO users_profiles (id, name) 
-- VALUES ('12345678-1234-1234-1234-123456789012', 'Votre Nom Admin')
-- ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;

-- Si vous ne connaissez pas votre ID utilisateur, vous pouvez utiliser cette requête :
-- INSERT INTO users_profiles (id, name)
-- SELECT id, 'Admin Principal'
-- FROM auth.users 
-- WHERE email = 'commerce.hazebrouckois@gmail.com'  -- Remplacez par votre email
-- ON CONFLICT (id) DO NOTHING;

-- Vérifiez que l'insertion a fonctionné
SELECT up.id, up.name, au.email 
FROM users_profiles up
JOIN auth.users au ON up.id = au.id;
