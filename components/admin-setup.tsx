// Ce composant n'est plus nécessaire après la migration PostgreSQL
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
