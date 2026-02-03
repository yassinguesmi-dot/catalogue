@echo off
REM Script de démarrage rapide pour Windows
REM Placez ce fichier dans le dossier du catalogue
REM Double-cliquer pour lancer le serveur automatiquement

echo.
echo ==========================================
echo   CATALOGUE BIJOUTERIE - Démarrage
echo ==========================================
echo.

REM Vérifier Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo ERREUR: Node.js n'est pas installé!
    echo Télécharger depuis: https://nodejs.org
    pause
    exit /b 1
)

echo Vérification Node.js... OK
echo.

REM Installer dépendances si nécessaire
if not exist "node_modules" (
    echo Installation des dépendances...
    call npm install
    echo.
)

REM Lancer le serveur
echo.
echo ==========================================
echo   Le serveur démarre...
echo ==========================================
echo.
echo Attendre le message:
echo   "Local:        http://localhost:3000"
echo.
echo Puis ouvrir votre téléphone:
echo   URL: http://[IP-DE-VOTRE-PC]:3000
echo.
echo Pour trouver votre IP, ouvrir PowerShell:
echo   ipconfig
echo.
echo Chercher "IPv4 Address" (ex: 192.168.1.50)
echo.
echo ==========================================
echo.

call npm run dev

pause
