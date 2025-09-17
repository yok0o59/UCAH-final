#!/bin/bash

# Script de déploiement pour VPS
# Usage: ./deploy.sh

echo "🚀 Déploiement HZB Commerce"
echo "========================="

# Variables
PROJECT_DIR="/var/www/hzb-commerce"
BACKUP_DIR="/var/backups/hzb-commerce"
DATE=$(date +"%Y%m%d_%H%M%S")

# 1. Créer une sauvegarde
echo "💾 Sauvegarde..."
mkdir -p $BACKUP_DIR
if [ -d "$PROJECT_DIR" ]; then
    tar -czf "$BACKUP_DIR/backup_$DATE.tar.gz" -C "$PROJECT_DIR" .
    echo "✅ Sauvegarde créée: backup_$DATE.tar.gz"
fi

# 2. Cloner/mettre à jour le code
echo "📥 Mise à jour du code..."
if [ ! -d "$PROJECT_DIR" ]; then
    git clone <YOUR_REPO_URL> $PROJECT_DIR
else
    cd $PROJECT_DIR
    git pull origin main
fi

cd $PROJECT_DIR

# 3. Installer les dépendances
echo "📦 Installation des dépendances..."
npm ci --only=production

# 4. Build de l'application
echo "🔨 Build de l'application..."
npm run build

# 5. Redémarrer PM2
echo "🔄 Redémarrage PM2..."
pm2 restart hzb-commerce || pm2 start ecosystem.config.js

# 6. Recharger Nginx
echo "🌐 Rechargement Nginx..."
sudo nginx -t && sudo systemctl reload nginx

echo "✅ Déploiement terminé!"
echo "🌐 Site accessible sur: http://your-domain.com"
