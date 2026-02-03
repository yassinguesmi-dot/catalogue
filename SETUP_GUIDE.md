# 📖 Guide d'Installation - Jewelry Catalog QR + Offline WiFi

## 🎯 Objectif

Clients scannent un QR code → Accès au catalogue (or/argent) via WiFi local → Aucun internet nécessaire

---

## 🧱 Configuration Matériel

### Option A: Routeur WiFi + PC (Simple)
- 1 routeur WiFi (basique, peut être sans internet)
- 1 PC/Laptop dans la boutique

### Option B: Raspberry Pi (Pro & Discret)
- 1 Raspberry Pi 4 (ou supérieur)
- 1 carte SD (16GB minimum)
- 1 routeur WiFi
- 1 alimentation pour Pi

---

## ⚙️ Configuration WiFi

1. **Nom du réseau (SSID):**
   ```
   CATALOGUE-OR
   ```

2. **Pas de mot de passe requis** (ou configurable selon votre sécurité)

3. **Adresse du site dans la boutique:**
   ```
   http://catalogue.local
   ```

---

## 🖥️ Installation du Serveur (Raspberry Pi ou PC)

### Étape 1: Installer le serveur web

#### Sur Raspberry Pi (Linux):
```bash
# Update système
sudo apt update && sudo apt upgrade -y

# Installer Apache
sudo apt install apache2 -y

# Démarrer le service
sudo systemctl start apache2
sudo systemctl enable apache2

# Configurer le nom d'hôte
sudo hostnamectl set-hostname catalogue
```

#### Sur PC Windows/Mac:
- Installer **XAMPP** ou **WAMP**
- Configuration simple, Apache inclus

---

### Étape 2: Déployer le catalogue

1. **Build l'application Next.js:**
```bash
npm install
npm run build
npm run start
```

2. **Ou exporter comme HTML statique:**
```bash
npm run build
npm run export  # Génère un dossier 'out'
```

3. **Copier les fichiers sur le serveur:**
```bash
# Apache (Raspberry Pi)
sudo cp -r out/* /var/www/html/

# Ou configurer le vhost pour servir le répertoire
```

---

### Étape 3: Configuration DNS local (catalogue.local)

#### Raspberry Pi (avec dnsmasq):
```bash
# Installer dnsmasq
sudo apt install dnsmasq -y

# Éditer le fichier de config
sudo nano /etc/dnsmasq.conf

# Ajouter cette ligne:
address=/catalogue.local/127.0.0.1
address=/catalogue.local/[IP_PI]
```

#### Tous les OS:
- Éditer `/etc/hosts` (Linux/Mac) ou `C:\Windows\System32\drivers\etc\hosts` (Windows)
- Ajouter:
```
192.168.1.100  catalogue.local
```
(Remplacer 192.168.1.100 par l'IP de votre serveur)

---

## 📱 Flux Client

1. **Client entre en boutique** → voit QR code en vitrine
2. **Scan QR code** → Navigateur ouvre `http://catalogue.local`
3. **Le site s'ouvre** (même sans internet)
4. **Consulte les prix, descriptions**
5. **Parle avec le vendeur** pour négocier / acheter

---

## 🖨️ Générer et Imprimer le QR Code

1. Aller sur `/qr` page du site (ou généré automatiquement)
2. QR code cible: `http://catalogue.local`
3. Télécharger l'image QR
4. Imprimer en haute résolution (A4 ou A3)
5. **Coller en:**
   - Vitrine principale
   - Comptoir/caisse
   - Vitrines individuelles
   - Portes d'entrée

---

## 📝 Ajouter/Modifier les Produits

### Fichier source:
```
/app/page.tsx  (section products array)
```

### Structure produit:
```javascript
{
  id: 'or-1',
  name: 'Bague Élégante',           // Français
  nameEn: 'Elegant Ring',             // Anglais
  nameAr: 'خاتم أنيق',               // Arabe
  category: 'or',                     // ou 'argent'
  type: 'Bague / Ring',
  image: '/products/bague-or-1.jpg',  // Chemin image
  poids: '4.5g',
  purete: '18K',
  prix: '150 TND',
}
```

### Ajouter des images:
1. Placer images dans `/public/products/`
2. Mise à jour automatique du catalog

---

## 🔒 Sécurité & Offline Mode

✅ **Protégé:**
- Pas de transactions en ligne
- Pas de données clients
- Accès WiFi boutique uniquement
- QR inutilisable à l'extérieur
- Mode offline complèt

✅ **Données:**
- Stocker les prix localement (JSON)
- Aucun appel API externe
- Catalogues en cache

---

## 🌐 Configuration Réseau (Détails)

### Sur le Routeur:
1. Nommer le WiFi: `CATALOGUE-OR`
2. Laisser ouvert (pas de mot de passe) OU protéger avec un code
3. **Important:** L'IP du serveur doit être **fixe** (configure DHCP)
   - Serveur: `192.168.1.100` (exemple)
   - Ou utiliser IP statique

### Vérifier la connexion:
```bash
# Depuis un téléphone/PC connecté au WiFi:
# Ouvrir navigateur → http://catalogue.local
```

---

## 📊 Mise à Jour des Prix (Importante)

### Chaque jour:
1. Récupérer le cours du jour (or/argent)
2. Modifier `products array` dans `/app/page.tsx`
3. Redémarrer l'application (5 sec max)

### Exemple:
```javascript
prix: '150 TND',  // Modifier ce nombre
```

---

## 🛠️ Troubleshooting

| Problème | Solution |
|----------|----------|
| QR code ne scanne pas | Augmenter le contraste lors de l'impression |
| Site pas accessible | Vérifier `catalogue.local` dans les hosts / dnsmasq |
| WiFi non visible | Redémarrer routeur, vérifier SSID |
| Lent sur téléphone | Vérifier connexion WiFi, cacher autre réseau |
| Images ne chargent pas | Vérifier chemin `/products/` |

---

## 📲 Architecture Technique

```
Client (Téléphone)
    ↓ [Scanne QR]
    ↓
WiFi Local (CATALOGUE-OR)
    ↓
Serveur Local (catalogue.local)
    ↓
Site HTML/React (Static)
    ↓
Affiche catalogue (or/argent)
```

---

## ✅ Checklist Installation

- [ ] Routeur WiFi configuré (SSID: CATALOGUE-OR)
- [ ] Serveur web installé (Apache/XAMPP)
- [ ] Application déployée dans `/var/www/html/`
- [ ] DNS local configuré (catalogue.local)
- [ ] QR code généré & imprimé
- [ ] QR collé en vitrine
- [ ] Test: Téléphone scanne QR → Ouvre site
- [ ] Catalogue visible + filtres or/argent OK
- [ ] Prix à jour

---

## 🎓 Résumé

1. **Installation:** Routeur WiFi + Raspberry Pi/PC
2. **Déploiement:** Build Next.js → Serveur local
3. **QR Code:** Générer, imprimer, coller
4. **Entretien:** Mettre à jour prix quotidiennement
5. **Sécurité:** Aucun internet, aucune transaction

Le site fonctionne **offline** une fois téléchargé sur le téléphone du client. Parfait pour une bijouterie! 💎

---

## 📞 Support Technique

Besoin d'aide? Vérifier:
- Logs serveur (Apache)
- Connexion WiFi (force du signal)
- IP serveur (doit être fixe)
- DNS local (ping catalogue.local)

---

**Créé: Février 2026**
**Version: 1.0 - Catalogue Bijouterie Offline**
