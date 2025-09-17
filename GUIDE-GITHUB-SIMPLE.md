# 🚀 GUIDE GITHUB SIMPLE - 5 ÉTAPES

## 🎯 OBJECTIF
Mettre le site HZB-Commerce sur GitHub pour pouvoir le déployer sur votre VPS.

## 📋 ÉTAPES SIMPLES

### ✅ ÉTAPE 1 : Ouvrir Git Bash
- **Clic droit** dans le dossier `Hzb-com-main`
- Choisir **"Git Bash Here"**
- Une fenêtre noire s'ouvre

### ✅ ÉTAPE 2 : Configurer Git (copier-coller)
```bash
git config --global user.name "yok0o59"
git config --global user.email "meurant.pierre@orange.fr"
```

### ✅ ÉTAPE 3 : Initialiser le projet (copier-coller)
```bash
git init
git add .
git commit -m "Initial commit - Site HZB Commerce complet"
```

### ✅ ÉTAPE 4 : Créer le repository GitHub
1. Aller sur **https://github.com/yok0o59**
2. Cliquer **"New repository"** (bouton vert)
3. **Nom** : `hzb-commerce`
4. **Description** : `Site UCAH Hazebrouck`
5. Laisser **Public**
6. **⚠️ NE RIEN COCHER** (pas de README, pas de .gitignore)
7. Cliquer **"Create repository"**

### ✅ ÉTAPE 5 : Envoyer le code (copier-coller)
```bash
git remote add origin https://github.com/yok0o59/hzb-commerce.git
git branch -M main
git push -u origin main
```

## 🎉 RÉSULTAT

Après ces 5 étapes :
- ✅ **Site sur GitHub** : https://github.com/yok0o59/hzb-commerce
- ✅ **Code source** complet sauvegardé
- ✅ **Documentation** incluse
- ✅ **Scripts VPS** prêts
- ✅ **Données exportées** (110 commerçants)

## 🚀 POUR LE VPS

Une fois sur GitHub, suivre le fichier **`GITHUB-DEPLOYMENT-GUIDE.md`** pour déployer sur votre VPS.

---

**🎯 Simple et efficace ! Votre site sera sauvegardé et prêt pour le VPS !**

**Propulsé par Chrysa'Lead © Production**
