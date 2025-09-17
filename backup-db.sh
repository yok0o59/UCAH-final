#!/bin/bash

# Script de sauvegarde de la base de données PostgreSQL
# Usage: ./backup-db.sh

DB_NAME="hzb_commerce"
BACKUP_DIR="./database-backups"
DATE=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="$BACKUP_DIR/hzb_commerce_$DATE.sql"

# Créer le dossier de sauvegarde s'il n'existe pas
mkdir -p $BACKUP_DIR

echo "🗄️ Sauvegarde de la base de données..."
echo "📂 Fichier: $BACKUP_FILE"

# Sauvegarde avec pg_dump
pg_dump $DB_NAME > $BACKUP_FILE

if [ $? -eq 0 ]; then
    echo "✅ Sauvegarde réussie: $BACKUP_FILE"
    
    # Compresser la sauvegarde
    gzip $BACKUP_FILE
    echo "📦 Fichier compressé: $BACKUP_FILE.gz"
    
    # Nettoyer les anciennes sauvegardes (garder les 7 dernières)
    find $BACKUP_DIR -name "*.gz" -type f -mtime +7 -delete
    echo "🧹 Anciennes sauvegardes nettoyées"
else
    echo "❌ Erreur lors de la sauvegarde"
    exit 1
fi
