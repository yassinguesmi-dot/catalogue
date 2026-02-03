#!/bin/bash

# Script de démarrage rapide pour Mac/Linux
# Rendez exécutable: chmod +x start-server.sh
# Lancer avec: ./start-server.sh

clear

echo "=========================================="
echo "  CATALOGUE BIJOUTERIE - Démarrage"
echo "=========================================="
echo ""

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    echo "❌ ERREUR: Node.js n'est pas installé!"
    echo "Télécharger depuis: https://nodejs.org"
    exit 1
fi

echo "✅ Vérification Node.js... OK"
echo ""

# Installer dépendances si nécessaire
if [ ! -d "node_modules" ]; then
    echo "Installation des dépendances..."
    npm install
    echo ""
fi

# Afficher informations
echo "=========================================="
echo "  Le serveur démarre..."
echo "=========================================="
echo ""
echo "Attendre le message:"
echo "  'Local:        http://localhost:3000'"
echo ""
echo "Puis ouvrir votre téléphone:"
echo "  URL: http://catalogue.local:3000"
echo ""
echo "Ou utiliser votre IP:"
echo "  hostname -I"
echo ""
echo "Pour arrêter: Ctrl + C"
echo ""
echo "=========================================="
echo ""

npm run dev
