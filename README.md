# 🌿 Savorly — Community Recipe Sharing & Discovery Platform

> **"Cook Something Beautiful."**  
> *A modern, full-stack, community-driven recipe discovery and sharing web application crafted for Full Stack Development Internship Task 4.*

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React 19](https://img.shields.io/badge/React-19.0-61dafb?logo=react)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.21-black?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Tests-24%20Passing-success?logo=vitest)](https://vitest.dev/)

---

## 🍽️ 1. Project Overview

**Savorly** is an editorial-style culinary platform where passionate home cooks and chefs can discover, create, share, search, like, save, and cook recipes. Designed to feel like a high-end food publication combined with a vibrant social kitchen, Savorly eliminates the clutter of conventional recipe portals in favor of clean typography, large photography, serving scalers, dynamic ingredient checklists, and a distraction-free **Cooking Mode**.

---

## ✨ 2. Key Features

### 🌟 Editorial Homepage
- **Editorial Split Hero**: Headline *"Good food. Great stories. Shared together."*, CTA buttons, quick stats, and floating featured taste cards.
- **Featured Recipe Highlight**: Editor's choice card with creator byline, difficulty, cook time, and direct view action.
- **Trending Recipes Grid**: Responsive cards with hover zoom, elevation, and instant like/save buttons.
- **Category Exploration**: Visual category cards (Breakfast, Lunch, Dinner, Dessert, Vegan, Vegetarian, Healthy, Quick Meals, Baking, Snacks) with live database count badges.
- **Community Creators**: Spotlight on master home chefs with follower counts, bio excerpts, and one-click follow toggles.
- **Interactive Newsletter**: *"A little inspiration for your kitchen."* with client validation and MongoDB subscriber persistence.

### 🔍 Reactive Recipe Discovery (`/recipes`)
- **Debounced Instant Search**: Search reactively across recipe titles, ingredients, cuisines, categories, and creator names.
- **Multi-Filter System**:
  - **Category**: Breakfast, Lunch, Dinner, Dessert, Vegan, Vegetarian, Healthy, Quick Meals, Baking, Snacks.
  - **Cuisine**: Indian, Italian, Mexican, Asian, Mediterranean, American, Other.
  - **Difficulty**: Easy, Medium, Hard.
  - **Maximum Time**: ≤ 15 mins, ≤ 30 mins, ≤ 60 mins, Any.
  - **Dietary Lifestyle**: Vegan, Vegetarian, Gluten-Free, Dairy-Free, High-Protein, Healthy, Quick Meal.
- **Active Filter Pills**: Clear individual tags or reset all filters with one click.
- **Multi-criteria Sorting**: Newest First, Most Popular, Quickest Cooking, Alphabetical.
- **Responsive Drawer**: Seamless filter panel for mobile and tablet devices.
- **Pagination & Skeletons**: Smooth pagination controls and shimmering loading placeholders.

### 📖 Recipe Details & Interactive Kitchen (`/recipes/:id`)
- **Proportional Servings Scaler**: Interactive `-` and `+` controls automatically scale numeric ingredient quantities in real time.
- **Ingredients Checklist**: Check off items as you prep mise-en-place; checked ingredients receive subtle strikethrough, muted styling, and update the live progress bar (*"X of Y ingredients ready"*). Checked state is preserved locally.
- **Step-by-Step Instructions**: Chronological steps with duration indicators and optional step photography.
- **Interactive Cooking Mode**: Full-screen, distraction-free view with large typography, step-by-step navigation (Space/Arrow key support), persistent ingredient reference drawer, and confetti celebration upon completion.
- **Community Kitchen Notes & Comments**: Post questions, tips, and recipe feedback with author-controlled comment deletion.
- **One-Click Link Sharing**: Copy shareable URL or invoke native Web Share API.
- **Related Dishes**: Recommendations based on cuisine and category.

### ✍️ Multi-Step Recipe Creation Studio (`/create-recipe`)
- **5-Step Guided Wizard**:
  1. **Basics**: Title, description, cover image (supports Multer file upload or direct URL with preview), category, cuisine, difficulty, prep/cook times, servings.
  2. **Dynamic Ingredients**: Add/remove ingredient rows with quantity, unit, name, and notes.
  3. **Instruction Steps**: Dynamic step sequencing with duration estimations.
  4. **Dietary Tags**: One-tap toggle for Vegan, Vegetarian, Gluten-Free, Dairy-Free, High-Protein, etc.
  5. **Live Preview & Publish**: Review rendered card layout before publishing or saving as a draft.
- **Submission Protection**: Prevents duplicate submissions and celebrates publish with celebratory confetti.

### 👤 Profile & Personal Cookbook (`/profile/:username` & `/saved`)
- **Public Creator Profile**: Avatar, custom culinary cover photo, biography, location, joined date, follower/following counts, and published recipe grid.
- **Follow / Unfollow**: Real-time follow toggle with backend persistence.
- **Profile Customizer**: Edit profile modal for the authenticated user (name, bio, location, avatar, cover image).
- **Saved Recipes (`/saved`)**: Personal cookbook collection with instant keyword filter.

### 🔐 Robust Authentication System
- **JWT + HTTP-Only Cookie & Header Support**: Flexible authentication architecture.
- **Password Security**: Salted hashes generated via `bcryptjs`.
- **Guest-Friendly**: Unauthenticated users can browse, search, and view all recipes; auth is only required for creating, liking, saving, commenting, and following.
- **Pre-seeded Demo Creators**: Quick login button with pre-filled test credentials.

---

## 🎨 3. Design System & Aesthetics

Savorly uses a warm, food-magazine-inspired palette with CSS design tokens:

| Token | Hex | Role |
| :--- | :--- | :--- |
| **Background** | `#F7F5EF` | Warm cream linen canvas |
| **Surface** | `#FFFFFF` | Crisp card and sheet surfaces |
| **Primary** | `#526B4F` | Sage / Olive forest green |
| **Dark Green** | `#293B2B` | Deep pine text and accents |
| **Accent** | `#D27A42` | Warm terracotta / spice flame |
| **Pale Green** | `#E8EDE3` | Subtle badge and highlight tints |
| **Text Main** | `#272923` | High-contrast dark charcoal |
| **Muted Text** | `#77786F` | Secondary editorial metadata |
| **Border** | `#E8E5DD` | Soft organic borders |

### Typography Pairing
- **Headings**: `Playfair Display` (Classic serif with editorial authority)
- **Body & UI**: `DM Sans` (Clean, geometric, readable sans-serif)

---

## 🛠️ 4. Tech Stack

### Frontend
- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v3 + Custom Design Tokens
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Routing**: React Router DOM v7
- **Server State Management**: TanStack Query (React Query v5)
- **HTTP Client**: Axios with request/response interceptors
- **Delight Effects**: Canvas Confetti
- **Testing**: Vitest + React Testing Library + jsdom

### Backend
- **Runtime**: Node.js v24 + Express.js + TypeScript
- **Architecture**: Modular RESTful API (Controllers, Routes, Models, Middleware, Validators)
- **Database**: MongoDB + Mongoose v8
- **Fallback DB**: `mongodb-memory-server` (automatic embedded zero-config fallback)
- **Security**: Helmet, CORS, Express Rate Limit, Cookie-Parser
- **Auth**: JSON Web Tokens (`jsonwebtoken`) + `bcryptjs`
- **File Uploads**: Multer with local disk storage fallback & optional Cloudinary integration
- **Validation**: Zod schema validation middleware
- **Testing**: Supertest + Vitest

---

## 📁 5. Directory Structure

```text
savorly/
├── client/                     # Frontend Vite + React application
│   ├── src/
│   │   ├── __tests__/          # Component tests (RecipeCard, Search, Checklist)
│   │   ├── components/
│   │   │   ├── home/           # Hero, FeaturedRecipe, CategoryGrid, Community, Newsletter
│   │   │   ├── layout/         # Navbar, MobileNav, Footer, RootLayout
│   │   │   ├── recipe/         # RecipeCard, Search, FilterSidebar, FilterDrawer, Checklist, CookingMode, Comments
│   │   │   └── ui/             # Button, Badge, Modal, Avatar, LoadingSkeleton, EmptyState
│   │   ├── context/            # AuthContext, ToastContext
│   │   ├── features/auth/      # AuthModal (Sign In / Register tab switcher)
│   │   ├── pages/              # HomePage, DiscoverPage, RecipeDetailsPage, CreateRecipePage, ProfilePage, SavedRecipesPage
│   │   ├── services/           # Axios API client (auth, recipes, comments, users, newsletter)
│   │   ├── styles/             # index.css (tokens, typography, animations)
│   │   ├── types/              # TypeScript interface definitions
│   │   ├── App.tsx             # Application router
│   │   └── main.tsx            # Entry point with QueryClient & Providers
│   ├── index.html              # HTML shell with Google Fonts
│   ├── tailwind.config.js      # Palette and font configuration
│   ├── tsconfig.json           # Client TypeScript configuration
│   └── vite.config.ts          # Vite build & manual code-splitting chunks
├── server/                     # Backend Express REST API
│   ├── src/
│   │   ├── __tests__/          # Integration tests (Auth, Recipes, Likes, Saves, Comments)
│   │   ├── config/             # database.ts (with MongoMemory fallback), env.ts
│   │   ├── controllers/        # auth, recipe, comment, user, newsletter controllers
│   │   ├── middleware/         # requireAuth, optionalAuth, upload, errorHandler, validate
│   │   ├── models/             # User, Recipe, Comment, NewsletterSubscriber
│   │   ├── routes/             # REST endpoints (auth, recipes, comments, users, newsletter)
│   │   ├── scripts/            # seed.ts (24 recipes, 6 creators, sample comments)
│   │   ├── types/              # Backend TypeScript types
│   │   ├── utils/              # jwt.ts, slugify.ts
│   │   ├── app.ts              # Express application factory & middleware setup
│   │   └── server.ts           # Server runner listening on PORT
│   ├── tsconfig.json           # Server TypeScript configuration
│   └── vitest.config.ts        # Vitest backend configuration
├── uploads/                    # Local storage directory for user-uploaded recipe images
├── .env.example                # Global environment variables template
├── package.json                # Root package with concurrently workspace scripts
└── README.md                   # Complete documentation
```

---

## 🗄️ 6. Database Models

```mermaid
erDiagram
    USER ||--o{ RECIPE : "creates"
    USER ||--o{ COMMENT : "writes"
    USER }o--o{ USER : "follows"
    USER }o--o{ RECIPE : "likes / saves"
    RECIPE ||--o{ COMMENT : "contains"

    USER {
        ObjectId _id
        string name
        string username
        string email
        string passwordHash
        string avatar
        string coverImage
        string bio
        string location
        ObjectId[] followers
        ObjectId[] following
        date createdAt
    }

    RECIPE {
        ObjectId _id
        string title
        string slug
        string description
        string coverImage
        ObjectId creator
        string category
        string cuisine
        string difficulty
        number prepTime
        number cookTime
        number totalTime
        number servings
        json[] ingredients
        json[] instructions
        string[] dietaryTags
        ObjectId[] likes
        ObjectId[] saves
        boolean published
        date createdAt
    }

    COMMENT {
        ObjectId _id
        ObjectId recipe
        ObjectId user
        string content
        date createdAt
    }

    NEWSLETTER_SUBSCRIBER {
        ObjectId _id
        string email
        date subscribedAt
    }
```

---

## 📡 7. REST API Documentation

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Public | Register new user account with hashed password |
| **POST** | `/api/auth/login` | Public | Authenticate user & receive JWT token |
| **POST** | `/api/auth/logout` | Public | Clear authentication cookie |
| **GET** | `/api/auth/me` | Bearer | Fetch current authenticated user details |
| **PUT** | `/api/auth/me` | Bearer | Update profile details (name, bio, avatar, cover) |
| **GET** | `/api/recipes` | Optional | Get paginated recipes with search, multi-filters & sort |
| **GET** | `/api/recipes/featured` | Optional | Get current featured / top-rated recipe |
| **GET** | `/api/recipes/trending` | Optional | Get trending dishes by engagement |
| **GET** | `/api/recipes/categories`| Public | Get all 10 categories with live recipe counts |
| **POST** | `/api/recipes/upload` | Bearer | Upload recipe image via Multer (local / Cloudinary) |
| **GET** | `/api/recipes/:id` | Optional | Get single recipe by ID or slug with related dishes |
| **POST** | `/api/recipes` | Bearer | Create & publish a new recipe |
| **PUT** | `/api/recipes/:id` | Bearer | Update recipe (creator only) |
| **DELETE**| `/api/recipes/:id` | Bearer | Delete recipe (creator only) |
| **POST** | `/api/recipes/:id/like` | Bearer | Toggle like on a recipe (atomic `$addToSet` / `$pull`) |
| **POST** | `/api/recipes/:id/save` | Bearer | Save recipe to personal collection |
| **DELETE**| `/api/recipes/:id/save` | Bearer | Remove recipe from saved collection |
| **GET** | `/api/recipes/:id/comments` | Optional | Get comments for a recipe |
| **POST** | `/api/recipes/:id/comments` | Bearer | Add a comment to a recipe |
| **DELETE**| `/api/comments/:commentId` | Bearer | Delete comment (comment author or recipe owner) |
| **GET** | `/api/users/:username` | Optional | Get public creator profile and their recipes |
| **POST** | `/api/users/:username/follow` | Bearer | Follow / unfollow a creator |
| **GET** | `/api/users/me/recipes` | Bearer | Get all recipes created by current user |
| **GET** | `/api/users/me/saved` | Bearer | Get all recipes saved by current user |
| **POST** | `/api/newsletter/subscribe` | Public | Subscribe email to the weekly culinary newsletter |

---

## 🚀 8. Quick Start & Installation

### Prerequisites
- **Node.js**: v18.0.0 or later (v20+ recommended)
- **npm**: v9+ or later
- **MongoDB**: Local MongoDB instance (or rely on the automated embedded memory server)

### 1. Clone & Install Dependencies
```bash
# Clone the repository
git clone https://github.com/your-username/savorly.git
cd savorly

# Install dependencies across all workspaces (root, client, server)
npm install
```

### 2. Environment Configuration
Create `.env` inside the `server/` folder (or copy from `.env.example`):
```bash
cp .env.example server/.env
```
Default values for local development:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/savorly
JWT_SECRET=savorly-super-secret-jwt-key-2026-internship-task-4
CLIENT_URL=http://localhost:5173
```
*(Note: If local MongoDB is not running, the server automatically boots an in-memory MongoDB instance for zero-configuration testing!)*

### 3. Seed Database
Seed 24 high-quality realistic recipes, 6 creator accounts, and initial comments:
```bash
npm run seed
```

### 4. Start the Application
Run both backend API and frontend Vite server concurrently:
```bash
npm run dev
```
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **Health Check**: [http://localhost:5000/health](http://localhost:5000/health)

---

## 🧪 9. Running Tests

Both frontend and backend test suites are automated and fully configured:

### Run All Tests:
```bash
npm run test
```

### Run Backend API Tests (19 tests):
```bash
npm run test:server
```
*Tests registration, unique constraints, login, bad passwords, JWT authentication, recipe creation, atomic likes/saves, comment posting & deletion, newsletter subscription.*

### Run Frontend Component Tests (5 tests):
```bash
npm run test:client
```
*Tests RecipeCard metadata rendering, accessibility labels, IngredientChecklist servings scaler & toggle progress, and debounced RecipeSearch.*

---

## 📦 10. Production Build

To compile both TypeScript backend and Vite frontend into optimized production bundles:
```bash
npm run build
```
- Server builds into `server/dist/`
- Client builds into `client/dist/` with optimized vendor code-splitting chunks.

---

## 🍳 11. 24 Seed Recipes Included

The seed script (`npm run seed`) populates 24 diverse global dishes with authentic ingredients, times, instructions, and high-res culinary photography:

1. **Crispy Masala Dosa with Spiced Potato** (Indian, Breakfast)
2. **Paneer Butter Masala** (Indian, Dinner)
3. **Hyderabadi Vegetable Dum Biryani** (Indian, Dinner)
4. **Fragrant South Indian Lemon Rice** (Indian, Lunch)
5. **Creamy Wild Mushroom Tagliatelle** (Italian, Dinner)
6. **Artisanal Neapolitan Margherita Pizza** (Italian, Dinner)
7. **Fudgy Dark Chocolate Espresso Brownies** (American, Dessert)
8. **Fluffy Blueberry Buttermilk Pancakes** (American, Breakfast)
9. **Creamy Hass Avocado Sourdough Toast** (American, Breakfast)
10. **Tropical Mango Passionfruit Smoothie Bowl** (Other, Breakfast)
11. **Classic Venetian Mascarpone Tiramisu** (Italian, Dessert)
12. **Crispy Charred Cauliflower & Black Bean Tacos** (Mexican, Lunch)
13. **Authentic Thai Green Curry with Tofu** (Asian, Dinner)
14. **Chili Crisp Garlic Scallion Noodles** (Asian, Dinner)
15. **Sun-Drenched Greek Mediterranean Salad** (Mediterranean, Lunch)
16. **Warm Cinnamon Pecan Banana Bread** (American, Baking)
17. **Classic Rich Butter Chicken (Murgh Makhani)** (Indian, Dinner)
18. **Rich Tonkotsu-Style Ramen with Marinated Egg** (Asian, Dinner)
19. **New York Baked Vanilla Bean Cheesecake** (American, Dessert)
20. **Punjabi Chole Bhature with Pickled Onions** (Indian, Lunch)
21. **Steamed Soft Idli with Vegetable Sambar** (Indian, Breakfast)
22. **Roasted Campari Tomato Basil Soup** (Mediterranean, Lunch)
23. **Crispy Herbed Falafel Tahini Grain Bowl** (Mediterranean, Lunch)
24. **Genovese Basil Pesto Cavatappi with Pine Nuts** (Italian, Dinner)

### Demo Accounts for Evaluators:
- **Username**: `chef_elena` | **Password**: `Savorly123!`
- **Username**: `arjun_cooks` | **Password**: `Savorly123!`
- **Username**: `noodle_art` | **Password**: `Savorly123!`

---

## 🌐 12. Deployment Guide

### Frontend Deployment (Vercel)
1. Push repository to GitHub.
2. In Vercel, import repository and set Root Directory to `client`.
3. Set Build Command to `npm run build` and Output Directory to `dist`.
4. Set Environment Variable:
   - `VITE_API_URL`: URL of your deployed backend (e.g. `https://savorly-api.onrender.com/api`).

### Backend Deployment (Render / Railway)
1. Set Root Directory to `server`.
2. Build Command: `npm install && npm run build`.
3. Start Command: `npm start`.
4. Set Environment Variables:
   - `NODE_ENV`: `production`
   - `PORT`: `5000`
   - `MONGODB_URI`: Your MongoDB Atlas cluster connection string.
   - `JWT_SECRET`: A secure random secret string.
   - `CLIENT_URL`: URL of your deployed frontend.

---

## 📄 13. License & Academic Integrity

This project is developed for **Full Stack Development Internship Task 4**.  
Built with dedication, passion for culinary craft, and high standards of software engineering.
