-- REWORK-PAGES-PERMISSIONS: Réinitialisation complète des politiques RLS pour la table 'pages'.

-- Étape 1: Activer RLS sur la table 'pages'. C'est une sécurité.
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;

-- Étape 2: Supprimer TOUTES les politiques existantes sur la table 'pages' pour repartir sur une base saine.
-- Cela évite les conflits entre anciennes et nouvelles règles.
DROP POLICY IF EXISTS "Allow public read access" ON pages;
DROP POLICY IF EXISTS "Allow individual read access" ON pages;
DROP POLICY IF EXISTS "Allow authorized users to insert" ON pages;
DROP POLICY IF EXISTS "Allow authorized users to update" ON pages;
DROP POLICY IF EXISTS "Allow authorized users to delete" ON pages;
DROP POLICY IF EXISTS "Allow authenticated users to delete non-homepage pages" ON pages;
-- Ajoutez ici d'autres noms de politiques que vous auriez pu créer.
-- Cette commande supprime la politique si elle existe, sinon ne fait rien.
DO $$
DECLARE
    r RECORD;
BEGIN
    FOR r IN (SELECT policyname FROM pg_policies WHERE tablename = 'pages') LOOP
        EXECUTE 'DROP POLICY IF EXISTS "' || r.policyname || '" ON pages;';
    END LOOP;
END;
$$;


-- Étape 3: Créer les nouvelles politiques, simples et claires.

-- POLITIQUE 1: Tout le monde (visiteurs inclus) peut VOIR les pages publiées.
CREATE POLICY "Public can view published pages"
ON pages FOR SELECT
TO public
USING ( is_published = true );

-- POLITIQUE 2: Les utilisateurs connectés (admin) peuvent VOIR TOUTES les pages (publiées ou non).
-- C'est nécessaire pour l'interface d'administration.
CREATE POLICY "Admins can view all pages"
ON pages FOR SELECT
TO authenticated
USING ( true );

-- POLITIQUE 3: Les utilisateurs connectés (admin) peuvent CRÉER de nouvelles pages.
CREATE POLICY "Admins can create pages"
ON pages FOR INSERT
TO authenticated
WITH CHECK ( true );

-- POLITIQUE 4: Les utilisateurs connectés (admin) peuvent MODIFIER TOUTES les pages.
CREATE POLICY "Admins can update pages"
ON pages FOR UPDATE
TO authenticated
USING ( true )
WITH CHECK ( true );

-- POLITIQUE 5: Les utilisateurs connectés (admin) peuvent SUPPRIMER n'importe quelle page, SAUF la page d'accueil.
-- C'est la règle cruciale pour la suppression.
CREATE POLICY "Admins can delete non-homepage pages"
ON pages FOR DELETE
TO authenticated
USING ( slug <> 'accueil' );


-- Étape 4: Message de confirmation
SELECT 'Les politiques de sécurité pour la table "pages" ont été réinitialisées avec succès.' as status;
