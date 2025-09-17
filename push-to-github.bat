@echo off
echo 🚀 PUSH VERS GITHUB
echo ==================

echo.
echo ⚠️ IMPORTANT : Assurez-vous d'avoir créé le repository sur GitHub !
echo    URL : https://github.com/yok0o59/hzb-commerce
echo.

set /p confirm="Avez-vous créé le repository GitHub ? (y/N): "
if /i not "%confirm%"=="y" (
    echo.
    echo ❌ Veuillez d'abord créer le repository sur GitHub
    echo    1. Aller sur https://github.com/yok0o59
    echo    2. Cliquer "New repository"
    echo    3. Nom : hzb-commerce
    echo    4. Ne pas initialiser avec README
    echo    5. Relancer ce script
    pause
    exit /b 1
)

echo.
echo 🔗 Liaison avec GitHub...
git remote add origin https://github.com/yok0o59/hzb-commerce.git

echo.
echo 🌿 Configuration de la branche principale...
git branch -M main

echo.
echo 📤 Push vers GitHub...
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ==========================================
    echo ✅ SITE PUBLIÉ SUR GITHUB !
    echo ==========================================
    echo.
    echo 🎯 Repository : https://github.com/yok0o59/hzb-commerce
    echo 📚 Documentation : README.md
    echo 🚀 Guide déploiement : GITHUB-DEPLOYMENT-GUIDE.md
    echo 📋 Checklist : DEPLOYMENT-CHECKLIST.md
    echo 💾 Données : hzb-commerce-export-2025-09-17.json
    echo 🗄️ Base SQL : database-export/hzb_commerce_data_2025-09-17.sql
    echo.
    echo 🎉 PRÊT POUR LE DÉPLOIEMENT VPS !
) else (
    echo.
    echo ❌ Erreur lors du push
    echo 💡 Vérifiez que le repository existe sur GitHub
    echo 💡 Vérifiez vos identifiants Git
)

echo.
pause
