# FOTOL JAY - Marketplace Frontend

Plateforme de vente d'articles d'occasion avec photo obligatoire pour garantir l'authenticité.

## Stack Technique

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand
- **HTTP Client**: Axios
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

## Fonctionnalités

### Authentification
- Connexion classique (email/password)
- Connexion Google OAuth
- Gestion de session persistante
- Protection des routes par rôle

### Gestion des Produits
- Liste des produits avec filtres et recherche
- Détails du produit avec informations complètes
- Création de produit avec photo obligatoire
- Modification et suppression de produits
- Statuts: PENDING, APPROVED, REJECTED

### Tableau de Bord Utilisateur
- Vue de mes annonces (organisées par statut)
- Centre de notifications
- Édition de produits

### Système de Modération
- File d'attente des produits en attente
- Approbation/rejet avec commentaires
- Réservé aux MODERATOR et ADMIN

### Panel Administrateur
- Gestion des utilisateurs
- Modification des rôles
- Statistiques par rôle
- Réservé aux ADMIN

## Rôles et Permissions

| Rôle | Permissions |
|------|-------------|
| STANDARD | Créer/voir ses produits |
| VIP | Priorité de visibilité + statistiques |
| MODERATOR | Modérer les produits |
| ADMIN | Gérer les rôles et utilisateurs |

## Installation

1. Cloner le projet
2. Installer les dépendances:
\`\`\`bash
npm install
\`\`\`

3. Configurer les variables d'environnement:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Lancer le serveur de développement:
\`\`\`bash
npm run dev
\`\`\`

5. Ouvrir [http://localhost:3000](http://localhost:3000)

## Configuration

### Variables d'environnement

- `NEXT_PUBLIC_API_URL`: URL de l'API backend (défaut: http://localhost:3000/api)

## Structure du Projet

\`\`\`
app/
├── (auth)/              # Pages d'authentification
│   ├── login/
│   └── register/
├── (main)/              # Pages principales
│   ├── home/            # Liste des produits
│   ├── products/        # Gestion des produits
│   ├── notifications/   # Centre de notifications
│   ├── moderation/      # Panel de modération
│   └── admin/           # Panel administrateur
components/
├── auth/                # Composants d'authentification
├── layout/              # Composants de mise en page
├── products/            # Composants produits
├── moderation/          # Composants modération
└── admin/               # Composants admin
lib/
├── api.ts               # Configuration Axios et endpoints
└── types.ts             # Types TypeScript
store/
└── auth-store.ts        # Store Zustand pour l'authentification
\`\`\`

## Design

Le design suit une esthétique professionnelle et moderne inspirée de Vercel:
- Thème sombre avec contraste élevé
- Typographie claire et hiérarchisée
- Animations et transitions fluides
- Interface responsive (mobile-first)
- Composants réutilisables

## API Backend

L'application communique avec une API backend Node.js/Express. Consultez la documentation backend pour:
- Configuration de la base de données MySQL
- Endpoints disponibles
- Authentification et sessions
- Upload d'images avec Cloudinary

## Déploiement

L'application peut être déployée sur Vercel:

\`\`\`bash
vercel deploy
\`\`\`

Assurez-vous de configurer les variables d'environnement dans les paramètres du projet Vercel.

## Licence

Propriétaire - FOTOL JAY
