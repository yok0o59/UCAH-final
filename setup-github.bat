@echo off
echo 🚀 CONFIGURATION GITHUB POUR HZB-COMMERCE
echo ==========================================

echo.
echo 📝 Configuration Git globale...
git config --global user.name "yok0o59"
git config --global user.email "meurant.pierre@orange.fr"

echo.
echo 🔧 Initialisation du repository...
git init

echo.
echo 📁 Ajout de tous les fichiers...
git add .

echo.
echo 💾 Premier commit...
git commit -m "Initial commit - Site HZB Commerce complet avec PostgreSQL"

echo.
echo ==========================================
echo ✅ REPOSITORY LOCAL PRÊT !
echo ==========================================

echo.
echo 🎯 PROCHAINES ÉTAPES :
echo.
echo 1️⃣ Créer un repository sur GitHub :
echo    - Aller sur https://github.com/yok0o59
echo    - Cliquer "New repository"
echo    - Nom : hzb-commerce
echo    - Description : Site web UCAH Hazebrouck - Union Commerciale et Artisanale
echo    - Choisir Public ou Private
echo    - NE PAS initialiser avec README
echo.
echo 2️⃣ Après création, exécuter :
echo    git remote add origin https://github.com/yok0o59/hzb-commerce.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 📋 Ou utiliser le script : push-to-github.bat
echo.

pause
