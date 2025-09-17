# 🚀 COMMANDES GITHUB - GUIDE MANUEL

## 📋 ÉTAPES À SUIVRE AVEC GIT BASH

### 1️⃣ Ouvrir Git Bash
- Clic droit dans le dossier `Hzb-com-main`
- Sélectionner "Git Bash Here"
- Ou ouvrir Git Bash et naviguer : `cd /c/Users/meura/sites/Hzb-com-main/Hzb-com-main`

### 2️⃣ Configuration Git (une seule fois)
```bash
git config --global user.name "yok0o59"
git config --global user.email "meurant.pierre@orange.fr"
```

### 3️⃣ Initialiser le repository
```bash
git init
```

### 4️⃣ Ajouter tous les fichiers
```bash
git add .
```

### 5️⃣ Premier commit
```bash
git commit -m "Initial commit - Site HZB Commerce complet avec PostgreSQL"
```

### 6️⃣ Créer le repository sur GitHub
1. Aller sur **https://github.com/yok0o59**
2. Cliquer **"New repository"** (bouton vert)
3. **Nom** : `hzb-commerce`
4. **Description** : `Site web UCAH Hazebrouck - Union Commerciale et Artisanale`
5. Choisir **Public** ou **Private**
6. **⚠️ NE PAS** cocher "Add a README file"
7. **⚠️ NE PAS** cocher "Add .gitignore"
8. **⚠️ NE PAS** cocher "Choose a license"
9. Cliquer **"Create repository"**

### 7️⃣ Lier et pousser vers GitHub
```bash
git remote add origin https://github.com/yok0o59/hzb-commerce.git
git branch -M main
git push -u origin main
```

## 📊 CONTENU QUI SERA PUBLIÉ

### ✅ Code source complet
- Application Next.js complète
- Interface d'administration
- API PostgreSQL
- Composants React modernes

### ✅ Configuration déploiement
- `ecosystem.config.js` (PM2)
- `nginx.conf` (Nginx)
- `deploy.sh` (script déploiement)
- `.env.example` (template)

### ✅ Documentation
- `README.md` (guide complet)
- `GITHUB-DEPLOYMENT-GUIDE.md`
- `DEPLOYMENT-CHECKLIST.md`
- `FINAL-GITHUB-VPS-READY.md`

### ✅ Sauvegardes données
- `hzb-commerce-export-2025-09-17.json` (66 KB)
- `database-export/hzb_commerce_data_2025-09-17.sql` (59 KB)

## 🎯 APRÈS LE PUSH GITHUB

### Vérifier le repository
1. Aller sur **https://github.com/yok0o59/hzb-commerce**
2. Vérifier que tous les fichiers sont présents
3. Lire le `README.md` pour la documentation

### Préparer le VPS
1. Suivre `GITHUB-DEPLOYMENT-GUIDE.md`
2. Utiliser `DEPLOYMENT-CHECKLIST.md`
3. Cloner sur le VPS : `git clone https://github.com/yok0o59/hzb-commerce.git`

## 🔐 SÉCURITÉ

### ⚠️ Fichiers exclus (.gitignore)
- `.env.local` (variables sensibles)
- `node_modules/` (dépendances)
- `.next/` (build cache)
- `uploads/**` (fichiers uploadés)

### ✅ Fichiers inclus
- Code source complet
- Configuration de déploiement
- Documentation
- Scripts d'installation
- Sauvegardes des données

## 💡 COMMANDES UTILES

### Vérifier le statut
```bash
git status
```

### Voir l'historique
```bash
git log --oneline
```

### Vérifier la configuration
```bash
git config --list
```

---

## 🎉 RÉSULTAT ATTENDU

Après ces étapes, vous aurez :
- ✅ **Repository GitHub** avec tout le code
- ✅ **Documentation complète** 
- ✅ **Scripts de déploiement** prêts
- ✅ **Sauvegardes des données** 
- ✅ **Site prêt** pour le VPS

**🎯 Suivez ces étapes dans Git Bash et votre site sera sur GitHub !**

---

**Développé avec ❤️ pour l'UCAH Hazebrouck**  
**Propulsé par Chrysa'Lead © Production**
