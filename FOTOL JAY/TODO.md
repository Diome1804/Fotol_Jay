# TODO List for FOTOL JAY Backend

## Phase 1: Basic Setup and Auth
- [x] Initialize npm project
- [x] Install dependencies (express, prisma, zod, cloudinary, passport, etc.)
- [x] Install dev dependencies (typescript, ts-node, nodemon, @types/*)
- [x] Create tsconfig.json
- [x] Create src/ folder structure (controllers, services, models, middlewares, utils, config, routes)
- [x] Set up Prisma with MySQL schema (User, Product, Notification, Moderation models)
- [x] Generate Prisma client
- [x] Create src/index.ts (main entry point)
- [x] Create src/config/auth.ts (Passport Google OAuth setup)
- [x] Create src/utils/validation.ts (Zod schemas for User, Product)
- [x] Create src/routes/authRoutes.ts (placeholder)
- [x] Create src/routes/productRoutes.ts (placeholder)
- [x] Create src/routes/notificationRoutes.ts (placeholder)
- [x] Create src/routes/moderationRoutes.ts (placeholder)
- [x] Update package.json scripts (dev, build, start)
- [x] Create .env.example with required vars (DATABASE_URL, GOOGLE_CLIENT_ID, etc.)
- [x] Create src/services/authService.ts (login, register, OAuth)
- [x] Create src/controllers/authController.ts
- [x] Create src/middlewares/authMiddleware.ts
- [x] Test auth endpoints (register, login, unauthorized access)

## Phase 2: Product Management
- [x] Create src/services/productService.ts (CRUD, image upload to Cloudinary)
- [x] Create src/controllers/productController.ts
- [x] Create src/routes/productRoutes.ts
- [ ] Add camera validation middleware (check EXIF for camera source)
- [ ] Implement moderation logic
- [ ] Add geolocation handling

## Phase 3: Notifications and Moderation
- [ ] Create src/services/notificationService.ts
- [ ] Create src/controllers/notificationController.ts
- [ ] Create src/routes/notificationRoutes.ts
- [ ] Create src/services/moderationService.ts
- [ ] Create src/controllers/moderationController.ts
- [ ] Create src/routes/moderationRoutes.ts

## Phase 4: Advanced Features
- [ ] Implement VIP prioritization in queries
- [ ] Add automatic deletion job (weekly)
- [ ] Add republication reminders
- [ ] Implement search and filters
- [ ] Add statistics for users

## Testing and Deployment
- [ ] Add unit tests (Jest)
- [ ] Add integration tests
- [ ] Set up Docker for deployment
- [ ] Configure CI/CD
