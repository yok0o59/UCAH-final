-- Optimiser la configuration d'authentification et de session

-- Vérifier la configuration actuelle de l'authentification
SELECT 
  setting_name,
  setting_value
FROM auth.config
WHERE setting_name IN ('SITE_URL', 'JWT_EXPIRY', 'REFRESH_TOKEN_ROTATION_ENABLED');

-- S'assurer que les politiques d'authentification sont correctes
-- Vérifier les utilisateurs actifs
SELECT 
  id,
  email,
  email_confirmed_at,
  last_sign_in_at,
  created_at
FROM auth.users
ORDER BY last_sign_in_at DESC NULLS LAST
LIMIT 10;

-- Nettoyer les sessions expirées si nécessaire
DELETE FROM auth.sessions 
WHERE expires_at < NOW() - INTERVAL '1 day';

-- Vérifier les politiques RLS sur les tables principales
SELECT 
  schemaname,
  tablename,
  policyname,
  cmd,
  permissive
FROM pg_policies 
WHERE tablename IN ('pages', 'site_config', 'commercants')
ORDER BY tablename, cmd;
