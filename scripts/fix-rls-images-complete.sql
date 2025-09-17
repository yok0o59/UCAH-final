-- Supprimer les anciennes politiques si elles existent
DROP POLICY IF EXISTS "Users can upload images" ON storage.objects;
DROP POLICY IF EXISTS "Users can view images" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their images" ON storage.objects;

-- Créer les politiques pour le bucket images
CREATE POLICY "Users can upload images" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'images' AND 
  auth.role() = 'authenticated'
);

CREATE POLICY "Users can view images" ON storage.objects
FOR SELECT USING (bucket_id = 'images');

CREATE POLICY "Users can delete their images" ON storage.objects
FOR DELETE USING (
  bucket_id = 'images' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Créer la table images si elle n'existe pas
CREATE TABLE IF NOT EXISTS public.images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  filename TEXT NOT NULL,
  original_name TEXT,
  file_path TEXT NOT NULL,
  file_size BIGINT,
  mime_type TEXT,
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Supprimer les anciennes politiques RLS sur la table images
DROP POLICY IF EXISTS "Users can insert their images" ON public.images;
DROP POLICY IF EXISTS "Users can view all images" ON public.images;
DROP POLICY IF EXISTS "Users can delete their images" ON public.images;

-- Activer RLS sur la table images
ALTER TABLE public.images ENABLE ROW LEVEL SECURITY;

-- Créer les politiques RLS pour la table images
CREATE POLICY "Users can insert their images" ON public.images
FOR INSERT WITH CHECK (auth.uid() = uploaded_by);

CREATE POLICY "Users can view all images" ON public.images
FOR SELECT USING (true);

CREATE POLICY "Users can delete their images" ON public.images
FOR DELETE USING (auth.uid() = uploaded_by);

-- S'assurer que le bucket images existe et est public
INSERT INTO storage.buckets (id, name, public) 
VALUES ('images', 'images', true) 
ON CONFLICT (id) DO UPDATE SET public = true;
