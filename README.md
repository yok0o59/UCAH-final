# 🏪 HZB-COM - Hazebrouck Commerce

## 📋 Description

Site web moderne pour l'Union Commerciale et Artisanale d'Hazebrouck (UCAH). 
Plateforme complète de gestion des commerçants locaux avec interface d'administration.

## ✨ Fonctionnalités

### 🎨 Frontend
- **Page d'accueil dynamique** avec sections personnalisables
- **Catalogue commerçants** avec filtres et recherche
- **Page contact** avec formulaire fonctionnel
- **Pages légales** (Mentions légales, Confidentialité)
- **Design responsive** et moderne
- **Banner cookies RGPD** conforme

### 🔧 Administration
- **Dashboard complet** avec statistiques
- **Gestion des commerçants** (CRUD + import CSV)
- **Éditeur de page d'accueil** (sections dynamiques)
- **Gestion des pages** (contenu, SEO)
- **Gestion des utilisateurs** (admins)
- **Configuration du site** (header, footer, réseaux sociaux)
- **Gestion des messages** de contact
- **Système d'authentification** JWT sécurisé

### 🗄️ Base de Données
- **PostgreSQL** local (migration depuis Supabase)
- **Tables principales** : commercants, users, pages, homepage_sections, site_config, contact_messages
- **Données migrées** : 110+ commerçants, pages, configuration
- **Performance optimisée** : requêtes <50ms

## 🛠️ Technologies

- **Frontend** : Next.js 15, React 18, TypeScript
- **Styling** : Tailwind CSS, Framer Motion
- **Backend** : Next.js API Routes, PostgreSQL
- **Auth** : JWT + bcryptjs
- **UI** : Shadcn/UI, Lucide Icons
- **Base de données** : PostgreSQL avec node-postgres

## 📦 Installation

```bash
# 1. Cloner le projet
git clone <repo-url>
cd hzb-com

# 2. Installer les dépendances
npm install

# 3. Configurer la base de données PostgreSQL
# Créer une base de données 'hzb_commerce'
createdb hzb_commerce

# 4. Configurer les variables d'environnement
cp .env.example .env.local
# Éditer .env.local avec vos paramètres

# 5. Initialiser la base de données
psql -d hzb_commerce -f scripts/init-postgresql.sql

# 6. Créer un utilisateur admin par défaut
node scripts/create-default-admin.js

# 7. Lancer le serveur de développement
npm run dev
```

## 🔐 Configuration

### Variables d'environnement (.env.local)

```env
# Base de données PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hzb_commerce
DB_USER=your_username
DB_PASSWORD=your_password

# JWT Secret (générer une clé forte)
JWT_SECRET=your_jwt_secret_key_here

# Next.js
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret
```

## 📊 Structure de la Base de Données

### Tables principales

- **commercants** : Informations des commerçants
- **users** : Utilisateurs administrateurs
- **pages** : Pages dynamiques du site
- **homepage_sections** : Sections de la page d'accueil
- **site_config** : Configuration générale du site
- **contact_messages** : Messages de contact

## 🚀 Déploiement

### Prérequis VPS
- Node.js 18+
- PostgreSQL 12+
- PM2 (recommandé pour la production)
- Nginx (reverse proxy)

### Étapes de déploiement

1. **Cloner le projet sur le VPS**
2. **Installer PostgreSQL et créer la base**
3. **Configurer les variables d'environnement**
4. **Construire l'application** : `npm run build`
5. **Lancer avec PM2** : `pm2 start ecosystem.config.js`
6. **Configurer Nginx** comme reverse proxy

## 👥 Administration

### Accès admin par défaut
- **URL** : `/connexion`
- **Email** : `admin@ucah.fr`
- **Mot de passe** : `admin123` (à changer en production)

### Fonctionnalités admin
- Gestion complète des commerçants
- Édition de la page d'accueil
- Configuration du site
- Gestion des utilisateurs
- Consultation des messages

## 🔒 Sécurité

- ✅ Authentification JWT sécurisée
- ✅ Hachage des mots de passe (bcryptjs)
- ✅ Protection CSRF
- ✅ Validation des données
- ✅ Conformité RGPD
- ✅ Headers de sécurité

## 📈 Performance

- ⚡ Page d'accueil : ~40ms
- ⚡ API PostgreSQL : ~145ms
- ⚡ Build optimisé Next.js
- ⚡ Images optimisées
- ⚡ Lazy loading

## 🎨 Branding

- **Logo Chrysa'Lead** intégré dans le footer
- **Couleurs** : Emerald (principal), Purple/Pink (accents)
- **Design** : Moderne, responsive, accessible

## 📞 Support

Pour toute question technique, contactez l'équipe de développement.

---

**Développé avec ❤️ pour l'UCAH Hazebrouck**
**Propulsé par Chrysa'Lead © Production**
