-- Corriger les politiques RLS pour permettre la suppression des pages

-- Supprimer les anciennes politiques de suppression si elles existent
DROP POLICY IF EXISTS "Users can delete pages" ON pages;
DROP POLICY IF EXISTS "Authenticated users can delete pages" ON pages;
DROP POLICY IF EXISTS "Admin can delete pages" ON pages;

-- Créer une nouvelle politique de suppression plus permissive
CREATE POLICY "Authenticated users can delete non-homepage pages" ON pages
  FOR DELETE
  TO authenticated
  USING (
    slug != 'accueil' AND 
    auth.uid() IS NOT NULL
  );

-- Vérifier que RLS est activé
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;

-- Accorder les permissions de base sur la table
GRANT SELECT, INSERT, UPDATE, DELETE ON pages TO authenticated;
GRANT USAGE ON SCHEMA public TO authenticated;

-- Vérifier les nouvelles politiques
SELECT 
  policyname,
  cmd,
  qual
FROM pg_policies 
WHERE tablename = 'pages' AND cmd = 'DELETE';
