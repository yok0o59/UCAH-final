# 🚀 GUIDE DE MISE SUR GITHUB & DÉPLOIEMENT VPS

## 📋 ÉTAPE 1 - PRÉPARATION GITHUB

### 1.1 Installer Git (si nécessaire)
- Télécharger Git : https://git-scm.com/download/windows
- Installer avec les options par défaut
- Redémarrer le terminal

### 1.2 Initialiser le repository
```bash
git init
git add .
git commit -m "Initial commit - Site HZB Commerce complet"
```

### 1.3 Créer le repository sur GitHub
1. Aller sur https://github.com
2. Cliquer "New repository"
3. Nom : `hzb-commerce` ou `hazebrouck-commerce`
4. Description : "Site web UCAH Hazebrouck - Commerce local"
5. Public ou Private selon vos préférences
6. Ne pas initialiser avec README (on a déjà le nôtre)

### 1.4 Lier et pousser
```bash
git remote add origin https://github.com/VOTRE_USERNAME/hzb-commerce.git
git branch -M main
git push -u origin main
```

## 🗄️ ÉTAPE 2 - SAUVEGARDE BASE DE DONNÉES

### 2.1 Export manuel avec pgAdmin
1. Ouvrir pgAdmin
2. Clic droit sur la base `hzb_commerce`
3. Backup... → Format: Custom ou SQL
4. Inclure : Data + Structure
5. Sauvegarder comme `hzb_commerce_backup.sql`

### 2.2 Export via ligne de commande (si PostgreSQL dans PATH)
```bash
pg_dump -h localhost -U postgres -d hzb_commerce > hzb_commerce_backup.sql
```

## 🚀 ÉTAPE 3 - DÉPLOIEMENT VPS

### 3.1 Prérequis VPS
```bash
# Installer Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Installer PostgreSQL
sudo apt update
sudo apt install postgresql postgresql-contrib

# Installer PM2
sudo npm install -g pm2

# Installer Nginx
sudo apt install nginx
```

### 3.2 Cloner le projet
```bash
cd /var/www
sudo git clone https://github.com/VOTRE_USERNAME/hzb-commerce.git
sudo chown -R $USER:$USER hzb-commerce
cd hzb-commerce
```

### 3.3 Configuration
```bash
# Installer les dépendances
npm ci --only=production

# Copier et configurer l'environnement
cp .env.example .env.local
nano .env.local  # Éditer avec vos paramètres VPS
```

### 3.4 Base de données
```bash
# Créer la base
sudo -u postgres createdb hzb_commerce

# Restaurer les données
sudo -u postgres psql -d hzb_commerce -f hzb_commerce_backup.sql

# Ou utiliser le script init si première installation
sudo -u postgres psql -d hzb_commerce -f scripts/init-postgresql.sql
```

### 3.5 Build et lancement
```bash
# Build de production
npm run build

# Lancer avec PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup  # Suivre les instructions
```

### 3.6 Configuration Nginx
```bash
# Copier la config
sudo cp nginx.conf /etc/nginx/sites-available/hzb-commerce
sudo ln -s /etc/nginx/sites-available/hzb-commerce /etc/nginx/sites-enabled/

# Tester et redémarrer
sudo nginx -t
sudo systemctl restart nginx
```

## 🔐 ÉTAPE 4 - SÉCURITÉ PRODUCTION

### 4.1 Variables d'environnement
```env
# .env.local sur VPS
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hzb_commerce
DB_USER=postgres
DB_PASSWORD=VOTRE_MOT_DE_PASSE_FORT

JWT_SECRET=GÉNÉRER_UNE_CLÉ_SECRÈTE_TRÈS_FORTE_32_CARACTÈRES_MINIMUM

NODE_ENV=production
PORT=3000
```

### 4.2 Changer le mot de passe admin
1. Se connecter sur `https://votre-domaine.com/connexion`
2. Email: `admin@ucah.fr` / Mot de passe: `admin123`
3. Aller dans Admin → Utilisateurs
4. Modifier le mot de passe admin

### 4.3 Sécuriser PostgreSQL
```bash
# Changer le mot de passe postgres
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'VOTRE_MOT_DE_PASSE_FORT';"

# Configurer pg_hba.conf pour sécuriser l'accès
sudo nano /etc/postgresql/*/main/pg_hba.conf
```

## 📊 ÉTAPE 5 - MONITORING

### 5.1 Logs
```bash
# Logs PM2
pm2 logs hzb-commerce

# Logs Nginx
sudo tail -f /var/log/nginx/hzb-commerce.access.log
sudo tail -f /var/log/nginx/hzb-commerce.error.log
```

### 5.2 Monitoring PM2
```bash
pm2 monit  # Interface de monitoring
pm2 status # Statut des processus
```

## 🔄 ÉTAPE 6 - MAINTENANCE

### 6.1 Sauvegardes automatiques
```bash
# Ajouter au crontab
crontab -e

# Sauvegarde quotidienne à 2h du matin
0 2 * * * /var/www/hzb-commerce/backup-db.sh
```

### 6.2 Mises à jour
```bash
cd /var/www/hzb-commerce
git pull origin main
npm ci --only=production
npm run build
pm2 restart hzb-commerce
```

## 📞 SUPPORT

En cas de problème :
1. Vérifier les logs PM2 et Nginx
2. Vérifier la connexion PostgreSQL
3. Vérifier les variables d'environnement
4. Redémarrer les services si nécessaire

---
**Développé avec ❤️ pour l'UCAH Hazebrouck**
**Propulsé par Chrysa'Lead © Production**
