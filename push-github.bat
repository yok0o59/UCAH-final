@echo off
echo 📤 PUSH VERS GITHUB REPOSITORY
echo ===============================

echo.
echo 🔗 Liaison avec le repository GitHub...
git remote add origin https://github.com/yok0o59/hzb-commerce.git

echo.
echo 🌿 Configuration branche principale...
git branch -M main

echo.
echo 📤 Push vers GitHub...
git push -u origin main

echo.
echo ===============================
echo ✅ SITE PUBLIÉ SUR GITHUB !
echo ===============================

echo.
echo 🎯 Repository : https://github.com/yok0o59/hzb-commerce
echo 📚 Documentation : README.md
echo 🚀 Guide VPS : GITHUB-DEPLOYMENT-GUIDE.md
echo 📋 Checklist : DEPLOYMENT-CHECKLIST.md

echo.
echo 💾 SAUVEGARDES INCLUSES :
echo 📄 hzb-commerce-export-2025-09-17.json
echo 🗄️ database-export/hzb_commerce_data_2025-09-17.sql

echo.
echo 🎉 PRÊT POUR LE DÉPLOIEMENT VPS !
echo.

pause
