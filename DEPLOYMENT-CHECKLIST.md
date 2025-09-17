# ✅ CHECKLIST DE DÉPLOIEMENT HZB-COMMERCE

## 📋 AVANT LE DÉPLOIEMENT

### Fichiers à vérifier
- [ ] .env.local configuré (ne pas commiter)
- [ ] README.md à jour
- [ ] .gitignore complet
- [ ] package.json avec scripts utiles
- [ ] Sauvegarde de la base de données
- [ ] Export des données (hzb-commerce-export-*.json)

### Tests locaux
- [ ] Site fonctionne sur http://localhost:3000
- [ ] Admin accessible (/admin)
- [ ] Toutes les pages se chargent
- [ ] Import CSV fonctionne
- [ ] Formulaire de contact fonctionne
- [ ] Banner cookies s'affiche

## 🚀 DÉPLOIEMENT VPS

### Serveur
- [ ] Node.js 18+ installé
- [ ] PostgreSQL installé et configuré
- [ ] PM2 installé globalement
- [ ] Nginx installé
- [ ] Domaine pointé vers le VPS

### Base de données
- [ ] Base de données créée
- [ ] Utilisateur PostgreSQL configuré
- [ ] Données restaurées
- [ ] Connexion testée

### Application
- [ ] Code cloné depuis GitHub
- [ ] .env.local configuré sur le VPS
- [ ] npm ci --only=production
- [ ] npm run build
- [ ] PM2 configuré et démarré
- [ ] Nginx configuré

### Sécurité
- [ ] Mot de passe admin changé
- [ ] JWT_SECRET généré (32+ caractères)
- [ ] PostgreSQL sécurisé
- [ ] Firewall configuré
- [ ] HTTPS configuré (recommandé)

### Tests production
- [ ] Site accessible via le domaine
- [ ] Admin fonctionne
- [ ] Base de données connectée
- [ ] Uploads fonctionnent
- [ ] Emails de contact fonctionnent

## 📊 POST-DÉPLOIEMENT

### Monitoring
- [ ] PM2 monitoring actif
- [ ] Logs configurés
- [ ] Sauvegardes automatiques (cron)
- [ ] Monitoring des performances

### Maintenance
- [ ] Documentation équipe
- [ ] Accès admin documenté
- [ ] Procédures de sauvegarde
- [ ] Plan de mise à jour

---
**✅ Cocher chaque élément avant de passer au suivant**
