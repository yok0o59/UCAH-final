# Migration Supabase → PostgreSQL - Résumé

## ✅ Migration terminée le 16/09/2025

### Changements effectués :

#### 1. Base de données
- ❌ Supabase (cloud)
- ✅ PostgreSQL (local)
- 📄 Nouveau schéma : `scripts/init-postgresql.sql`

#### 2. Authentification
- ❌ Supabase Auth
- ✅ JWT + bcryptjs
- 📄 Nouveau système : `lib/auth-utils.ts`, `lib/auth.ts`

#### 3. Client de base de données
- ❌ `@supabase/supabase-js`
- ✅ `pg` (node-postgres)
- 📄 Nouveau client : `lib/db.ts`

#### 4. Routes API mises à jour
- `app/api/auth/*` - Nouvelles routes d'authentification
- `app/api/admin/users/route.ts` - PostgreSQL
- `app/api/admin/commercants/route.ts` - PostgreSQL  
- `app/api/admin/pages/route.ts` - PostgreSQL

#### 5. Fichiers archivés
- Anciens scripts Supabase → `scripts/supabase-archive/`
- Anciens fichiers JS → supprimés

### Installation :

1. **Installer PostgreSQL** :
   Suivez le guide dans `scripts/install-postgresql.md`

2. **Configurer l'environnement** :
   ```bash
   cp env.example .env.local
   # Modifier les variables DATABASE_URL, JWT_SECRET, etc.
   ```

3. **Initialiser la base de données** :
   ```bash
   npm run db:init
   ```

4. **Tester la migration** :
   ```bash
   npm run test:migration
   ```

5. **Démarrer l'application** :
   ```bash
   npm run dev
   ```

### Utilisateur admin par défaut :
- Email: admin@hazebrouck.com
- Mot de passe: admin123

### ⚠️ Important :
- Changez le mot de passe admin en production
- Configurez des clés JWT sécurisées
- Sauvegardez régulièrement votre base PostgreSQL

### 🆘 Support :
- Documentation : `scripts/install-postgresql.md`
- Test : `scripts/test-migration.js`
- Nettoyage : `scripts/cleanup-supabase.js`
