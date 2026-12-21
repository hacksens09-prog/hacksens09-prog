# Calcwise — Business plan & stratégie de lancement

> Calculateurs interactifs white-label (ROI, estimation de budget) pour les agences web et les équipes lead generation B2B.
> Version 1.0 — décembre 2026.

---

## 1. L'idée, choisie et justifiée

**Calcwise fournit des calculateurs interactifs embeddables, en marque blanche, qui transforment les visiteurs d'un site B2B en demandes qualifiées.**

### Pourquoi cette opportunité (recherche du 20/12/2026)

- **Le besoin est réel et documenté.** Les agences et consultants B2B vendent des sites et des campagnes d'acquisition ; la conversion du site en demandes qualifiées est leur problème récurrent. Les alternatives sont toutes imparfaites :
  - des outils génériques bradés (ex. Valore : 13 types de calculateurs ROI à **9,90 $/mois**), sans personnalisation white-label ni tunnel propre ;
  - du développement sur mesure chez des studios (ex. roi-calc.com), cher et long, inadapté aux PME clientes des agences ;
  - des calculateurs **gratuits en lead magnet** (Division50, Social Bloom, Valasys), qui servent l'acquisition de leur propre éditeur, pas celle de leurs clients.
- **Le créneau intermediary est vide** : du white-label, personnalisé à la marque du client, facturé en récurrence. C'est exactement la position retenue.
- **Le produit est constructible en une journée** : widget JavaScript sans dépendance, presets configurables, aucun backend requis pour la V1.
- **La cible paie pour gagner du temps ou de l'argent** : une agence qui améliore la conversion de ses livrables se paie elle-même l'outil.
- **Écarté après recherche** : les logiciels de devis pour artisans/BTP (marché saturé : Obat dès 39 €/mois, MonDevisPro 19,99 €, ProGBat 29 €…) — trop de concurrence installée pour un nouveau venu.

### Critères respectés

| Critère | Réponse |
|---|---|
| Vente à des professionnels / entreprises | Agences web, agences lead generation, consultants B2B |
| 100 % numérique | Produit logiciel livrable en ligne, support asynchrone |
| Peu d'intervention humaine | Hébergement statique, capture d'email automatisée, onboarding guidé |
| Problème suffisamment important | Conversion d'un site = revenue direct pour le client |
| MVP réalisable aujourd'hui | Livré : widget testé, page de vente, démo, pitch |

---

## 2. L'offre et les prix

| Offre | Prix | Contenu |
|---|---|---|
| **Pack Lancement** (best-seller) | **1 490 € HT, paiement unique** | 2 calculateurs configurés et intégrés, 12 mois d'abonnement Pro inclus, formation 30 min, support prioritaire |
| Installation | 490 € HT unique | 1 calculateur configuré, guidage intégration, formation 30 min |
| Abonnement Pro | 39 € HT / mois / calculateur | Hébergement, maintenance, mises à jour, support email, sans engagement |
| Offre Agence (white-label) | 99 € HT / mois | Jusqu'à 5 calculateurs à la marque du client de l'agence, facturation possible en marque blanche |

**Positionnement** : « le milieu de gamme white-label » — plus personnalisé qu'un outil générique à 10 $, bien moins cher qu'un développement sur mesure.

### Économie cible (scénarios, pas des promesses)

- 10 clients Pro → **390 €/mois de MRR**
- 3 agences partenaires → **297 €/mois**, hors installations
- 1 Pack Lancement = plus d'un an d'abonnement Pro sur 2 calculateurs, payé d'avance
- Coûts d'exploitation V1 : hébergement statique quasi nul, emails asynchrones

---

## 3. Le produit livré

```
calcwise/
├── widget/calcwise-widget.js   # Produit : widget embeddable v1.0.0 (testé sous Node)
├── site/
│   ├── index.html              # Page de vente complète + démo interactive + formulaire
│   └── demo.html               # Page de démo autonome + snippet d'intégration
├── pitch/deck.html             # Support de pitch 11 slides (navigation clavier, export PDF)
├── go-to-market/prospects.md   # 12 prospects réels, angles et emails personnalisés
└── README.md                   # Ce document
```

**Fonctionnalités du widget** : presets `roi-temps` et `devis`, champs number/select/range, résultats instantanés, copie des résultats, capture d'email (endpoint POST configurable ou fallback mailto), style responsive auto-injecté, zéro dépendance.

**Intégration client** :
```html
<div data-calcwise="roi-temps"></div>
<script src="https://VOTRE-DOMAINE/widget/calcwise-widget.js"></script>
```

---

## 4. Stratégie d'acquisition (Go-To-Market)

### Cibles prioritaires

1. **Agences web qui livrent des sites B2B** → offre Agence white-label (99 €/mois, extensible).
2. **Agences lead generation & consultants B2B** → offre directe (Pack Lancement ou Installation + Pro).

### Approche commerciale

- **Prospection email personnalisée** à froid, à petite dose (5 à 10 envois/jour max), chaque message contenant **une idée concrète pour le site de la cible** — voir `go-to-market/prospects.md` pour les 12 premiers prospects et les messages prêts à l'envoi.
- **La démo interactive comme argument de vente** : proposer un calculateur pré-rempli avec les données publiques de l'entreprise prospect (ex. estimation de budget type de projet qu'elle vend).
- **Relances** : J+3 (valeur ajoutée), J+7 (breakup email).
- **Partenariats** : les agences participantes deviennent des prescripteurs (offre white-label).
- **Contenu** (phase 2) : pages de démo publiques indexables (« calculateur ROI gratuit ») pour alimenter le SEO et la prospection entrante.

### Discipline commerciale

- Prospection B2B ciblée et pertinente, avec mention de contact et possibilité de désinscription — pas d'envois massifs.
- Objectif de la première vague : **20 conversations de 15 minutes**, pas des ventes forcées.

---

## 5. Plan de lancement (30 jours)

| Semaine | Actions |
|---|---|
| J1–J3 | Mettre en ligne le site et le widget (hébergement statique), configurer l'endpoint de leads et l'envoi d'emails transactionnels |
| J3–J7 | Activer le paiement (lien de paiement ou facture), finaliser mentions légales, CGV et politique de confidentialité RGPD |
| Semaine 2 | Envoyer la première vague : 12 prospects listés + 8 compléments |
| Semaine 3 | Tenir les démos, ajuster les messages qui répondent le mieux, signer les 2–3 premiers pilotes |
| Semaine 4 | Transformer les pilotes en clients payants, activer la page démo SEO, préparer les presets supplémentaires demandés |

---

## 6. Passage en production — checklist honnête

Le présent dossier est un **MVP complet mais non hébergé**. Pour qu'une entreprise puisse réellement devenir cliente, il reste ces actions (toutes simples) :

1. **Héberger** `site/` + `widget/` sur un hébergeur statique (GitHub Pages, Netlify, Cloudflare Pages, OVH…). Le domaine `calcwise.fr` et l'adresse `contact@calcwise.fr` sont des **placeholders à enregistrer/configurer**.
2. **Remplacer le fallback mailto** par un endpoint de formulaire (Formspree, Basin, ou fonction serverless) pour la capture des leads et du formulaire de contact.
3. **Activer l'encaissement** : lien de paiement (Stripe Payment Link, Paddle…) ou facturation manuelle au départ.
4. **Rédiger les mentions légales, CGV et la politique de confidentialité** (données des leads).
5. **Tester le tunnel complet** : visite → calcul → email lead → notification → devis → paiement.

---

## 7. Limites assumées

- Aucun client signé à ce stade ; les scénarios de revenu sont des objectifs, pas des prévisions garanties.
- Les emails de prospection sont à envoyer depuis une messagerie réelle, manuellement ou via un outil d'envoi conforme.
- Le white-label « marque blanche » et la facturation chez les clients finaux nécessitent un accord contractuel avec l'agence partenaire.
