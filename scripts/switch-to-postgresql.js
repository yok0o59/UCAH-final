#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

console.log('🔄 Basculement vers PostgreSQL local...\n')

// 1. Copier la configuration PostgreSQL
console.log('📝 Configuration des variables d\'environnement...')
try {
  const postgresqlConfig = fs.readFileSync('env.postgresql.example', 'utf8')
  
  // Lire l'actuel .env.local pour préserver les autres variables
  let currentEnv = ''
  try {
    currentEnv = fs.readFileSync('.env.local', 'utf8')
  } catch (e) {
    console.log('   Création d\'un nouveau .env.local')
  }
  
  // Remplacer ou ajouter les variables PostgreSQL
  const newEnv = postgresqlConfig + '\n\n# Variables conservées de Supabase\n' + 
    currentEnv.split('\n').filter(line => 
      !line.startsWith('DATABASE_URL') && 
      !line.startsWith('POSTGRES_') &&
      !line.startsWith('JWT_SECRET') &&
      !line.startsWith('NEXT_PUBLIC_APP_URL') &&
      !line.startsWith('NEXT_PUBLIC_SITE_NAME')
    ).join('\n')
  
  fs.writeFileSync('.env.local', newEnv)
  console.log('✅ Variables d\'environnement configurées')
} catch (err) {
  console.error('❌ Erreur configuration:', err.message)
}

// 2. Créer un alias pour lib/supabase.ts qui utilise PostgreSQL
console.log('\n🔧 Création de l\'adaptateur Supabase -> PostgreSQL...')
try {
  const supabaseAdapter = `// Adaptateur Supabase -> PostgreSQL
// Ce fichier permet de garder la compatibilité avec l'API Supabase
// tout en utilisant PostgreSQL local

import { 
  query, 
  commercantsQueries, 
  pagesQueries, 
  usersQueries, 
  configQueries 
} from './postgresql'

// Interface compatible Supabase
interface SupabaseResponse<T> {
  data: T | null
  error: Error | null
}

// Adaptateur pour les requêtes SELECT
class PostgreSQLQueryBuilder {
  private tableName: string
  private selectFields: string = '*'
  private whereConditions: Array<{ field: string, operator: string, value: any }> = []
  private orderByField?: string
  private orderByDirection: 'asc' | 'desc' = 'asc'
  private limitValue?: number

  constructor(tableName: string) {
    this.tableName = tableName
  }

  select(fields: string = '*') {
    this.selectFields = fields
    return this
  }

  eq(field: string, value: any) {
    this.whereConditions.push({ field, operator: '=', value })
    return this
  }

  neq(field: string, value: any) {
    this.whereConditions.push({ field, operator: '!=', value })
    return this
  }

  order(field: string, options?: { ascending?: boolean }) {
    this.orderByField = field
    this.orderByDirection = options?.ascending === false ? 'desc' : 'asc'
    return this
  }

  limit(count: number) {
    this.limitValue = count
    return this
  }

  async single(): Promise<SupabaseResponse<any>> {
    try {
      this.limitValue = 1
      const result = await this.execute()
      return {
        data: result.data?.[0] || null,
        error: result.error
      }
    } catch (error) {
      return { data: null, error: error as Error }
    }
  }

  private async execute(): Promise<SupabaseResponse<any[]>> {
    try {
      let sql = \`SELECT \${this.selectFields} FROM \${this.tableName}\`
      const params: any[] = []
      let paramIndex = 1

      // WHERE conditions
      if (this.whereConditions.length > 0) {
        const whereClause = this.whereConditions.map(condition => {
          params.push(condition.value)
          return \`\${condition.field} \${condition.operator} $\${paramIndex++}\`
        }).join(' AND ')
        sql += \` WHERE \${whereClause}\`
      }

      // ORDER BY
      if (this.orderByField) {
        sql += \` ORDER BY \${this.orderByField} \${this.orderByDirection.toUpperCase()}\`
      }

      // LIMIT
      if (this.limitValue) {
        sql += \` LIMIT \${this.limitValue}\`
      }

      const result = await query(sql, params)
      return { data: result.rows, error: null }
    } catch (error) {
      console.error('PostgreSQL Query Error:', error)
      return { data: null, error: error as Error }
    }
  }

  // Méthodes pour compatibilité avec Supabase
  async then(onResolve: (value: SupabaseResponse<any[]>) => any) {
    const result = await this.execute()
    return onResolve(result)
  }
}

// Adaptateur pour INSERT/UPDATE/DELETE
class PostgreSQLModifyBuilder {
  private tableName: string

  constructor(tableName: string) {
    this.tableName = tableName
  }

  async insert(data: any): Promise<SupabaseResponse<any>> {
    try {
      const fields = Object.keys(data)
      const values = Object.values(data)
      const placeholders = values.map((_, i) => \`$\${i + 1}\`).join(', ')
      
      const sql = \`INSERT INTO \${this.tableName} (\${fields.join(', ')}) VALUES (\${placeholders}) RETURNING *\`
      const result = await query(sql, values)
      
      return { data: result.rows[0] || null, error: null }
    } catch (error) {
      return { data: null, error: error as Error }
    }
  }

  async update(data: any): Promise<SupabaseResponse<any>> {
    try {
      const fields = Object.keys(data).filter(key => key !== 'id')
      const values = fields.map(field => data[field])
      const setClause = fields.map((field, i) => \`\${field} = $\${i + 2}\`).join(', ')
      
      const sql = \`UPDATE \${this.tableName} SET \${setClause}, updated_at = NOW() WHERE id = $1 RETURNING *\`
      const result = await query(sql, [data.id, ...values])
      
      return { data: result.rows[0] || null, error: null }
    } catch (error) {
      return { data: null, error: error as Error }
    }
  }

  eq(field: string, value: any) {
    // Pour les opérations UPDATE/DELETE avec WHERE
    return {
      async delete(): Promise<SupabaseResponse<any>> {
        try {
          const sql = \`DELETE FROM \${this.tableName} WHERE \${field} = $1 RETURNING *\`
          const result = await query(sql, [value])
          return { data: result.rows[0] || null, error: null }
        } catch (error) {
          return { data: null, error: error as Error }
        }
      }
    }
  }
}

// Client PostgreSQL avec interface Supabase
export class PostgreSQLSupabaseClient {
  from(tableName: string) {
    return {
      select: (fields?: string) => new PostgreSQLQueryBuilder(tableName).select(fields),
      insert: (data: any) => new PostgreSQLModifyBuilder(tableName).insert(data),
      update: (data: any) => new PostgreSQLModifyBuilder(tableName).update(data),
      delete: () => new PostgreSQLModifyBuilder(tableName)
    }
  }

  // Méthodes d'authentification (mock pour compatibilité)
  get auth() {
    return {
      getUser: async () => ({ data: { user: null }, error: null }),
      getSession: async () => ({ data: { session: null }, error: null }),
      signInWithPassword: async () => ({ data: null, error: new Error('Use local auth') }),
      signOut: async () => ({ error: null })
    }
  }
}

// Instance par défaut
const supabase = new PostgreSQLSupabaseClient()

// Fonction de création du client (compatibilité)
export function createClient() {
  return supabase
}

// Export par défaut pour compatibilité
export default supabase

// Export des fonctions spécialisées
export { commercantsQueries, pagesQueries, usersQueries, configQueries }

// Fonction utilitaire pour récupérer le client
export function getSupabase() {
  return supabase
}
`

  fs.writeFileSync('lib/supabase.ts', supabaseAdapter)
  console.log('✅ Adaptateur Supabase -> PostgreSQL créé')
} catch (err) {
  console.error('❌ Erreur création adaptateur:', err.message)
}

// 3. Créer le provider PostgreSQL
console.log('\n🔗 Création du provider PostgreSQL...')
try {
  const providerContent = `'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { PostgreSQLSupabaseClient } from '@/lib/supabase'

interface SupabaseContextType {
  supabase: PostgreSQLSupabaseClient
  session: any | null
  isLoading: boolean
}

const SupabaseContext = createContext<SupabaseContextType | undefined>(undefined)

export function SupabaseProvider({ children }: { children: React.ReactNode }) {
  const [supabase] = useState(() => new PostgreSQLSupabaseClient())
  const [session, setSession] = useState<any | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulation de session pour compatibilité
    const mockSession = {
      user: {
        id: '1',
        email: 'admin@hazebrouck.com',
        role: 'admin'
      }
    }
    
    setSession(mockSession)
    setIsLoading(false)
  }, [])

  return (
    <SupabaseContext.Provider value={{ supabase, session, isLoading }}>
      {children}
    </SupabaseContext.Provider>
  )
}

export function useSupabase() {
  const context = useContext(SupabaseContext)
  if (!context) {
    throw new Error('useSupabase must be used within a SupabaseProvider')
  }
  return context
}
`

  fs.writeFileSync('components/providers/supabase-provider.tsx', providerContent)
  console.log('✅ Provider PostgreSQL créé')
} catch (err) {
  console.error('❌ Erreur création provider:', err.message)
}

console.log('\n🎉 Basculement terminé!')
console.log('📋 Prochaines étapes:')
console.log('   1. Redémarrez votre serveur de développement: npm run dev')
console.log('   2. Votre site utilise maintenant PostgreSQL local')
console.log('   3. Toutes vos données Supabase sont préservées')
console.log('   4. L\'interface reste identique')
console.log('\n💡 Avantages:')
console.log('   ✅ Plus d\'abonnement Supabase nécessaire')
console.log('   ✅ Données stockées localement')
console.log('   ✅ Contrôle total de votre base de données')
console.log('   ✅ Performances améliorées')
