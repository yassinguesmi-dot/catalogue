# 💰 Modèle Mise à Jour Prix Quotidienne

## Procédure Rapide (30 secondes)

### 1. Ouvrir le fichier
```
/app/page.tsx
```

### 2. Chercher les produits
Ctrl+F et taper: `prix:`

### 3. Remplacer les prix

**Format:**
```javascript
prix: 'NOMBRE TND',
```

**Exemple:**
```javascript
// Avant
prix: '150 TND',

// Après (si cours augmente)
prix: '155 TND',
```

---

## 📊 Grille de Référence Actuelle

### Or (🟡)
```
ID              Nom                 Poids  Pureté  Prix Actuel
─────────────────────────────────────────────────────────────
or-1            Bague Élégante      4.5g   18K     150 TND
or-2            Bracelet Or         8g     21K     225 TND
or-3            Boucles Or          3.2g   18K     130 TND
```

### Argent (⚪)
```
ID              Nom                 Poids  Pureté  Prix Actuel
─────────────────────────────────────────────────────────────
argent-1        Collier Raffiné     12g    925     95 TND
argent-2        Bracelet Argent     15g    925     110 TND
argent-3        Boucles Argent      5g     925     60 TND
```

---

## 📝 Formule de Calcul

### Pour l'Or
```
Prix = (Poids × Cours Gramme) + Maçon
```

**Exemple (18K):**
```
Cours or 18K: 33 TND/g
Maçon: 1.5 TND

Bague 4.5g:
Prix = (4.5 × 33) + 1.5 = 150 TND
```

### Pour l'Argent
```
Prix = (Poids × Cours Gramme) + Maçon
```

**Exemple (925):**
```
Cours argent 925: 0.75 TND/g
Maçon: 0.5 TND

Collier 12g:
Prix = (12 × 0.75) + 0.5 = 9.5 TND
```

---

## 📈 Suivi Cours du Jour

### Tableau à imprimer/afficher

```
DATE        COURS OR/G    COURS ARGENT/G    NOTES
────────────────────────────────────────────────────
2026-02-02  33 TND        0.75 TND         +5% or
2026-02-03  33.5 TND      0.75 TND         Stable argent
2026-02-04  33.2 TND      0.78 TND         Correction
```

### Sources de cours
- Banques locales
- Associations orfèvres
- Sites spécialisés
- Consulter quotidiennement!

---

## 🔧 Modification Rapide

### Édition dans `/app/page.tsx`

**Localiser:**
```javascript
const products = [
  {
    id: 'or-1',
    name: 'Bague Élégante',
    // ... autres champs ...
    prix: '150 TND',  ← ICI
  },
]
```

**Modifiez:**
```javascript
prix: '155 TND',  // Nouveau prix
```

**Sauvegarder:**
```
Ctrl+S (Windows/Linux)
Cmd+S (Mac)
```

**Attendre:**
```
Serveur redémarre auto (3-5 secondes)
```

**Rafraîchir:**
```
F5 sur le téléphone en boutique
```

---

## ✅ Checklist Quotidienne

### Matin
- [ ] Récupérer cours du jour (sources: Banques, Associations orfèvres)
- [ ] Vérifier cours or/argent en TND
- [ ] Calculer nouveaux prix TND
- [ ] Noter les changements

### Avant ouverture
- [ ] Modifier les prix dans `/app/page.tsx`
- [ ] Sauvegarder (Ctrl+S)
- [ ] Attendre redémarrage (5 sec)
- [ ] Vérifier avec téléphone (F5)
- [ ] Valider les prix affichés

### Clôture
- [ ] Vérifier il n'y a plus de modifications pending
- [ ] Laisser le serveur actif (mode dev ou production)

---

## 💡 Conseil Pratique

### Créer un fichier de suivi

**Fichier:** `/PRIX_LOG.txt`

```
2026-02-02
Cours or 18K: 33 TND/g → Bague or-1: 150 TND ✅
Cours argent 925: 0.75 TND/g → Collier argent-1: 95 TND ✅

2026-02-03
Cours or 18K: 33.5 TND/g → +0.5 TND → Bague or-1: 152 TND ✅
Cours argent: Inchangé ✅
```

---

## 🛠️ Automation (Avancé)

### Créer un script mise à jour automatique

**Fichier:** `/scripts/update-prices.js`

```javascript
// À personnaliser selon vos besoins
const fs = require('fs');

const pricesUpdate = {
  'or-1': '460 DH',
  'or-2': '690 DH',
  'argent-1': '285 DH',
};

// Modifier app/page.tsx
// Re-build Next.js
// Restart serveur
```

*Note: Solution avancée, utiliser manuellement si plus simple*

---

## 📱 Accès Client

### Ce que voit le client
```
┌─────────────────────┐
│ 💎 Bijouterie       │
│                     │
│ 🟡 Or / Gold        │
│ ⚪ Argent / Silver   │
│                     │
│ [Produits affichés] │
│                     │
│ Prix: 450 DH        │
│ 💬 Négociable       │
└─────────────────────┘
```

Le client voit toujours les prix les plus à jour!

---

## 🔒 Notes de Sécurité

- ✅ Pas de modification en temps réel
- ✅ Modification locales (serveur)
- ✅ Aucune transmission internet
- ✅ Catalog sécurisé (WiFi local)

---

## 📞 Support Quotidien

### Problème: Prix ne change pas
```
Solution:
1. Vérifier le fichier est sauvegardé (Ctrl+S)
2. Attendre 5 secondes (redémarrage)
3. Rafraîchir le téléphone (F5)
```

### Problème: Typo dans le prix
```
Solution:
1. Corriger dans /app/page.tsx
2. Sauvegarder
3. Attendre redémarrage
4. Rafraîchir
```

### Problème: Prix incorrect persiste
```
Solution:
1. Redémarrer le serveur:
   Ctrl+C → npm run dev
2. Attendre quelques secondes
3. Tester avec le téléphone
```

---

## 📊 Exemple: Mise à Jour Complète

### Avant
```javascript
const products = [
  { id: 'or-1', prix: '150 TND' },
  { id: 'or-2', prix: '225 TND' },
  { id: 'argent-1', prix: '95 TND' },
]
```

### Après (cours augmente de 5%)
```javascript
const products = [
  { id: 'or-1', prix: '158 TND' },     // +8 TND
  { id: 'or-2', prix: '236 TND' },     // +11 TND
  { id: 'argent-1', prix: '100 TND' },  // +5 TND
]
```

---

## 🎯 Résumé

| Étape | Temps | Action |
|-------|-------|--------|
| 1 | 5 sec | Récupérer cours du jour |
| 2 | 10 sec | Calculer nouveaux prix |
| 3 | 30 sec | Modifier `/app/page.tsx` |
| 4 | 5 sec | Serveur redémarre |
| 5 | 5 sec | Vérifier avec téléphone |
| **Total** | **55 sec** | **Complet!** |

---

**Templates Date**: Février 2026  
**Version**: 1.0  
**Fréquence**: Quotidienne (avant ouverture)

Bon travail! 💎✨
