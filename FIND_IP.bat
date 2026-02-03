@echo off
REM Script pour trouver facilement votre adresse IP (Windows)
REM Double-cliquer ce fichier pour voir votre IP

cls

echo.
echo ==========================================
echo   TROUVER VOTRE ADRESSE IP
echo ==========================================
echo.
echo Cherchez "IPv4 Address" ci-dessous.
echo Exemple: 192.168.1.50
echo.
echo Cette adresse servira pour votre QR code:
echo   http://192.168.1.50:3000
echo.
echo ==========================================
echo.

ipconfig

echo.
echo ==========================================
echo.
echo Adresse trouvée? Notez-la!
echo.
echo Si vous avez installé mDNS/Bonjour:
echo   Vous pouvez aussi utiliser: http://catalogue.local:3000
echo.

pause
