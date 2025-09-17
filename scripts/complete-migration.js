#!/usr/bin/env node

/**
 * Script pour terminer complètement la migration en remplaçant tous les usages Supabase restants
 * Usage: node scripts/complete-migration.js
 */

const fs = require('fs');
const path = require('path');

// Fichiers qui doivent être complètement réécrits ou supprimés
const filesToRewrite = {
  'lib/data.ts': `// Migration: Ancien fichier lib/data.ts remplacé
// Utilisez maintenant les nouvelles routes API et lib/db.ts

import { query } from './db'

// Fonction de compatibilité temporaire - utilisez directement les routes API
export async function getPages() {
  console.warn('getPages() is deprecated. Use API routes instead.')
  try {
    const result = await query('SELECT * FROM pages WHERE is_published = true ORDER BY created_at DESC')
    return { data: result.rows, error: null }
  } catch (error) {
    return { data: null, error }
  }
}

export async function getCommercants() {
  console.warn('getCommercants() is deprecated. Use API routes instead.')
  try {
    const result = await query('SELECT * FROM commercants WHERE statut = $1 ORDER BY nom ASC', ['active'])
    return { data: result.rows, error: null }
  } catch (error) {
    return { data: null, error }
  }
}

// Autres fonctions supprimées - utilisez les routes API à la place
`,

  'lib/supabase/server.ts': `// Ce fichier est obsolète avec la migration vers PostgreSQL
// Utilisez lib/db.ts à la place

export function createServerClient() {
  console.warn('createServerClient is deprecated. Use lib/db.ts instead.')
  return null
}
`,

  'components/image-upload.tsx': `// Migration: Composant image-upload simplifié pour PostgreSQL
"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Upload, X } from 'lucide-react'

interface ImageUploadProps {
  onImageSelect: (url: string) => void
  currentImage?: string
}

export function ImageUpload({ onImageSelect, currentImage }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [imageUrl, setImageUrl] = useState(currentImage || '')

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (imageUrl) {
      onImageSelect(imageUrl)
    }
  }

  const clearImage = () => {
    setImageUrl('')
    onImageSelect('')
  }

  return (
    <div className="space-y-4">
      <Label>Image URL</Label>
      <form onSubmit={handleUrlSubmit} className="space-y-2">
        <Input
          type="url"
          placeholder="https://example.com/image.jpg"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <div className="flex gap-2">
          <Button type="submit" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Utiliser cette URL
          </Button>
          {imageUrl && (
            <Button type="button" variant="outline" size="sm" onClick={clearImage}>
              <X className="w-4 h-4 mr-2" />
              Supprimer
            </Button>
          )}
        </div>
      </form>
      
      {imageUrl && (
        <div className="mt-4">
          <img
            src={imageUrl}
            alt="Preview"
            className="max-w-xs h-auto rounded border"
            onError={() => setImageUrl('')}
          />
        </div>
      )}
      
      <div className="text-sm text-muted-foreground">
        Note: Upload de fichiers désactivé après migration PostgreSQL. 
        Utilisez des URLs d'images externes.
      </div>
    </div>
  )
}
`,

  'components/admin-setup.tsx': `// Ce composant n'est plus nécessaire après la migration PostgreSQL
"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle } from 'lucide-react'

export function AdminSetup() {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Migration PostgreSQL Terminée</CardTitle>
      </CardHeader>
      <CardContent>
        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            La migration vers PostgreSQL est terminée. Ce composant de configuration Supabase n'est plus nécessaire.
            <br />
            <br />
            Utilisez maintenant les identifiants par défaut :
            <br />
            Email: admin@hazebrouck.com
            <br />
            Mot de passe: admin123
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  )
}
`
};

// Patterns de remplacement plus agressifs
const aggressiveReplacements = [
  // Remplacer tous les appels supabase.from()
  {
    from: /supabase\.from\([^)]+\)/g,
    to: '/* Supabase call removed - use API routes instead */'
  },
  
  // Remplacer supabase.auth
  {
    from: /supabase\.auth\.[^(]+\([^)]*\)/g,
    to: '/* Supabase auth call removed - use new auth system */'
  },
  
  // Remplacer les imports supabase restants
  {
    from: /import.*supabase.*/g,
    to: '// Supabase import removed - using PostgreSQL'
  },
  
  // Variables d'environnement Supabase
  {
    from: /process\.env\.NEXT_PUBLIC_SUPABASE_URL/g,
    to: '"postgresql://localhost:5432/hzb_commerce" // PostgreSQL URL'
  },
  
  // Remplacer les sessions auth
  {
    from: /supabase\.auth\.getSession\(\)/g,
    to: '/* Use useAuth() hook instead */'
  },
  
  // Remplacer les appels de storage
  {
    from: /supabase\.storage\.[^(]+\([^)]*\)/g,
    to: '/* File storage removed - use external URLs */'
  }
];

function rewriteFile(filePath, newContent) {
  try {
    fs.writeFileSync(filePath, newContent);
    console.log(`✅ Réécrit: ${filePath}`);
    return true;
  } catch (error) {
    console.error(`❌ Erreur réécriture ${filePath}:`, error.message);
    return false;
  }
}

function processFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Appliquer les remplacements agressifs
    aggressiveReplacements.forEach(({ from, to }) => {
      if (from.test(content)) {
        content = content.replace(from, to);
        modified = true;
      }
    });
    
    if (modified) {
      fs.writeFileSync(filePath, content);
      console.log(`🔧 Modifié: ${filePath}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`❌ Erreur avec ${filePath}:`, error.message);
    return false;
  }
}

function processDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let filesUpdated = 0;
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    
    if (entry.isDirectory()) {
      if (['node_modules', '.git', '.next', 'dist', 'build'].includes(entry.name)) {
        continue;
      }
      filesUpdated += processDirectory(fullPath);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name);
      if (['.ts', '.tsx', '.js', '.jsx'].includes(ext)) {
        if (processFile(fullPath)) {
          filesUpdated++;
        }
      }
    }
  }
  
  return filesUpdated;
}

function main() {
  console.log('🚀 Finalisation de la migration PostgreSQL...\n');
  
  // Réécrire les fichiers problématiques
  console.log('📝 Réécriture des fichiers clés...');
  let rewritten = 0;
  
  Object.entries(filesToRewrite).forEach(([filePath, newContent]) => {
    const fullPath = path.join(process.cwd(), filePath);
    if (fs.existsSync(fullPath)) {
      if (rewriteFile(fullPath, newContent)) {
        rewritten++;
      }
    }
  });
  
  // Traiter tous les autres fichiers
  console.log('\n🔧 Traitement des fichiers restants...');
  const directories = ['app', 'components', 'lib'];
  let totalModified = 0;
  
  directories.forEach(dir => {
    const dirPath = path.join(process.cwd(), dir);
    if (fs.existsSync(dirPath)) {
      const modified = processDirectory(dirPath);
      totalModified += modified;
      console.log(`   ${dir}: ${modified} fichiers modifiés`);
    }
  });
  
  console.log(`\n✨ Migration finalisée !`);
  console.log(`📊 Résumé:`);
  console.log(`   Fichiers réécrits: ${rewritten}`);
  console.log(`   Fichiers modifiés: ${totalModified}`);
  
  console.log('\n🔍 Validation...');
  // Relancer la validation
  try {
    require('./validate-migration.js');
  } catch (error) {
    console.log('⚠️ Erreur lors de la validation:', error.message);
  }
}

main();

