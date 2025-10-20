# FOTOL JAY Backend

Backend pour FOTOL JAY, plateforme de vente d'occasion avec photo obligatoire pour l'authenticité.

## Vue d'ensemble

FOTOL JAY est une application web et mobile pour vendre/consulter des produits d'occasion. L'authenticité est garantie par une prise de photo obligatoire via l'appareil photo (pas de galerie).

## Stack Technique

- **Backend** : Node.js TypeScript
- **Framework** : Express.js
- **Base de données** : MySQL avec Prisma ORM
- **Authentification** : Passport.js (OAuth Google + classique)
- **Validation** : Zod
- **Stockage images** : Cloudinary
- **Sessions** : express-session
- **Architecture** : SOLID principles

## Installation et Configuration

### Prérequis

- Node.js 18+
- MySQL 8+
- npm ou yarn

### Installation

1. Clonez le repo :
   git clone <repo-url>
   cd fotol-jay-backend

2. Installez les dépendances :
   npm install

3. Configurez la base de données :
   - Créez une base MySQL
   - Copiez `.env.example` vers `.env` et remplissez :
     DATABASE_URL="mysql://user:password@localhost:3306/fotol_jay"
     GOOGLE_CLIENT_ID=your_google_client_id
     GOOGLE_CLIENT_SECRET=your_google_client_secret
     CLOUDINARY_CLOUD_NAME=your_cloud_name
     CLOUDINARY_API_KEY=your_api_key
     CLOUDINARY_API_SECRET=your_api_secret
     SESSION_SECRET=your_session_secret

4. Initialisez Prisma :
   npx prisma migrate dev
   npx prisma db seed

5. Lancez le serveur :
   npm run dev

Le serveur démarre sur http://localhost:5000

## Architecture

### Structure des dossiers

```
src/
├── config/          # Configuration (auth, DB)
├── controllers/     # Logique métier
├── middlewares/     # Middleware (auth, validation)
├── models/          # Modèles Prisma (générés)
├── routes/          # Routes API
├── services/        # Services métier
├── utils/           # Utilitaires (validation, logger)
├── types/           # Types TypeScript
└── index.ts         # Point d'entrée
```

### Principes SOLID

- **Single Responsibility** : Chaque classe/service a une responsabilité unique
- **Open/Closed** : Extension sans modification
- **Liskov Substitution** : Interfaces communes
- **Interface Segregation** : Interfaces spécifiques
- **Dependency Inversion** : Dépendances abstraites

## Modèle de Données

### User

- id: Int
- email: String (unique)
- name: String
- phone: String?
- role: UserRole (STANDARD | VIP | MODERATOR | ADMIN)
- googleId: String?
- createdAt: DateTime
- updatedAt: DateTime

### Product

- id: Int
- title: String
- description: String
- category: String
- price: Float
- imageUrl: String
- status: ProductStatus (PENDING | APPROVED | REJECTED | DELETED)
- userId: Int
- latitude: Float?
- longitude: Float?
- createdAt: DateTime
- updatedAt: DateTime

### Notification

- id: Int
- userId: Int
- message: String
- type: NotificationType (REPUBLISH | APPROVAL | REJECTION)
- read: Boolean
- createdAt: DateTime

### Moderation

- id: Int
- productId: Int
- moderatorId: Int
- action: ModerationAction (APPROVE | REJECT)
- comment: String?
- createdAt: DateTime

## Rôles et Permissions

### STANDARD (Vendeur)
- S'inscrire/connecter
- Publier des produits (photo obligatoire)
- Gérer ses produits
- Recevoir des notifications

### VIP
- Tous droits STANDARD
- Priorité de visibilité
- Statistiques détaillées

### MODERATOR
- Tous droits STANDARD
- Modérer les produits (approve/reject)
- Accès au tableau de modération

### ADMIN
- Tous droits MODERATOR
- Gérer les rôles des utilisateurs
- Accès admin complet

## API Endpoints

### Authentification

#### POST /api/auth/register
Inscription classique.
- Body: { name, email, phone, password }
- Response: { user, message }

#### POST /api/auth/login
Connexion classique.
- Body: { email, password }
- Response: { user, message }

#### GET /api/auth/google
OAuth Google (redirect).

#### GET /api/auth/google/callback
Callback OAuth Google.

#### POST /api/auth/logout
Déconnexion.

### Produits

#### GET /api/products
Liste des produits approuvés (public).
- Query: ?category=... &search=... &page=... &limit=...

#### GET /api/products/:id
Détails d'un produit (public).

#### POST /api/products
Créer un produit (auth requis).
- Body: FormData { title, description, category, price, image (file) }
- Response: { product }

#### PUT /api/products/:id
Mettre à jour un produit (propriétaire seulement).

#### DELETE /api/products/:id
Supprimer un produit (propriétaire seulement).

#### GET /api/products/my
Mes produits (auth requis).

### Modération

#### GET /api/moderation/pending
Produits en attente (MODERATOR+).

#### PUT /api/moderation/:id/approve
Approuver un produit (MODERATOR+).
- Body: { comment? }

#### PUT /api/moderation/:id/reject
Rejeter un produit (MODERATOR+).
- Body: { comment }

### Admin

#### GET /api/admin/users
Liste des utilisateurs (ADMIN).

#### PUT /api/admin/users/:id/role
Changer le rôle d'un user (ADMIN).
- Body: { role }

### Notifications

#### GET /api/notifications
Mes notifications (auth requis).

#### PUT /api/notifications/:id/read
Marquer comme lu (auth requis).

## Validation

Utilise Zod pour valider les entrées :
- Auth: registerSchema, loginSchema
- Products: createProductSchema
- Roles: roleSchema

## Sécurité

- **Authentification** : Sessions sécurisées, hash bcrypt
- **Validation** : Zod schemas, EXIF photo validation
- **CORS** : Configuré pour frontend
- **Rate limiting** : À implémenter si nécessaire
- **RGPD** : Données utilisateurs protégées

## Tests

### Démarrage

npm run dev

### Tests manuels (Postman)

1. Inscription : POST /api/auth/register
2. Connexion : POST /api/auth/login
3. Créer produit : POST /api/products (avec image)
4. Modération : Admin change rôle, puis approve/reject

### Seeds

Admin par défaut : admin@example.com / admin123

## Déploiement

1. Build : npm run build
2. Start : npm start
3. Configure env vars en prod
4. Migrate DB en prod

## Améliorations Futures

- Tests unitaires (Jest)
- Cache (Redis)
- Rate limiting
- Logs avancés
- API versioning
- WebSockets pour notifications temps réel

## Support

Pour questions, contactez l'équipe dev.
