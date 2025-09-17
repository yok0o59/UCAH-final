-- Correction des politiques RLS pour le bucket images et la table storage.objects
-- Permettre aux utilisateurs authentifiés d'uploader des images

-- Politique pour permettre l'upload d'images dans le bucket 'images'
INSERT INTO storage.policies (id, bucket_id, name, definition, check_expression, command)
VALUES (
  'images_upload_policy',
  'images',
  'Allow authenticated users to upload images',
  'auth.role() = ''authenticated''',
  'auth.role() = ''authenticated''',
  'INSERT'
) ON CONFLICT (id) DO UPDATE SET
  definition = 'auth.role() = ''authenticated''',
  check_expression = 'auth.role() = ''authenticated''';

-- Politique pour permettre la lecture des images
INSERT INTO storage.policies (id, bucket_id, name, definition, check_expression, command)
VALUES (
  'images_read_policy',
  'images',
  'Allow public read access to images',
  'true',
  'true',
  'SELECT'
) ON CONFLICT (id) DO UPDATE SET
  definition = 'true',
  check_expression = 'true';

-- Politique pour permettre la mise à jour des métadonnées
INSERT INTO storage.policies (id, bucket_id, name, definition, check_expression, command)
VALUES (
  'images_update_policy',
  'images',
  'Allow authenticated users to update their images',
  'auth.role() = ''authenticated''',
  'auth.role() = ''authenticated''',
  'UPDATE'
) ON CONFLICT (id) DO UPDATE SET
  definition = 'auth.role() = ''authenticated''',
  check_expression = 'auth.role() = ''authenticated''';

-- Créer la table pour stocker les métadonnées des images si elle n'existe pas
CREATE TABLE IF NOT EXISTS public.images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  filename TEXT NOT NULL,
  original_name TEXT,
  file_path TEXT NOT NULL,
  file_size INTEGER,
  mime_type TEXT,
  uploaded_by UUID REFERENCES auth.users(id),
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  alt_text TEXT,
  caption TEXT
);

-- Activer RLS sur la table images
ALTER TABLE public.images ENABLE ROW LEVEL SECURITY;

-- Politique pour permettre l'insertion d'images par les utilisateurs authentifiés
CREATE POLICY "Users can insert their own images" ON public.images
  FOR INSERT WITH CHECK (auth.uid() = uploaded_by);

-- Politique pour permettre la lecture de toutes les images
CREATE POLICY "Anyone can view images" ON public.images
  FOR SELECT USING (true);

-- Politique pour permettre la mise à jour par le propriétaire
CREATE POLICY "Users can update their own images" ON public.images
  FOR UPDATE USING (auth.uid() = uploaded_by);

-- Politique pour permettre la suppression par le propriétaire
CREATE POLICY "Users can delete their own images" ON public.images
  FOR DELETE USING (auth.uid() = uploaded_by);
