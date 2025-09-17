@echo off
echo # Database Configuration PostgreSQL LOCAL > .env.local
echo DATABASE_URL=postgresql://postgres:postgres@localhost:5432/hzb_commerce >> .env.local
echo POSTGRES_HOST=localhost >> .env.local
echo POSTGRES_PORT=5432 >> .env.local
echo POSTGRES_DB=hzb_commerce >> .env.local
echo POSTGRES_USER=postgres >> .env.local
echo POSTGRES_PASSWORD=postgres >> .env.local
echo. >> .env.local
echo # JWT Configuration >> .env.local
echo JWT_SECRET=hazebrouck-commerce-secret-key-2024-super-secure-change-this-in-production >> .env.local
echo. >> .env.local
echo # App Configuration >> .env.local
echo NEXTAUTH_URL=http://localhost:3000 >> .env.local
echo NEXTAUTH_SECRET=hazebrouck-nextauth-secret-2024-change-this-in-production >> .env.local
echo.
echo Configuration PostgreSQL mise a jour avec les bons identifiants


