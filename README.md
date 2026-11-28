# AI Apparel Studio

Full-stack 3D apparel customization and e-commerce platform with AI-powered texture synthesis, a 2D Fabric.js decal editor synced to a Three.js garment viewer, and role-based admin/order workflows.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 7, Tailwind CSS v4, React Router v7, Framer Motion |
| **3D & Canvas** | Three.js, `@react-three/fiber`, `@react-three/drei`, `@google/model-viewer`, Fabric.js v7 |
| **Backend** | Node.js, Express 5, Mongoose 9 (MongoDB), JWT, bcryptjs, Nodemailer |
| **Auth & AI** | Google OAuth (`@react-oauth/google`, `google-auth-library`), Hugging Face SDXL, Pollinations fallback |

## Architecture

```mermaid
flowchart LR
    Client["Client (React + Vite)"] -->|"Axios (VITE_API_URL)"| API["Express API (:5001)"]
    Client --- Studio["3D Viewer (Three.js) + 2D Editor (Fabric.js)"]
    API --> Auth["/api/auth"]
    API --> Products["/api/products"]
    API --> Orders["/api/orders"]
    API --> AI["/api/ai"]
    API --> Sessions["/api/sessions"]
    API --> Contact["/api/contact"]
    API --> DB[(MongoDB)]
    API -.->|"Fallback if DB offline"| Mock["In-Memory mockStore"]
    AI -->|"Primary"| HF["Hugging Face SDXL"]
    AI -->|"Fallback"| Pollinations["Pollinations AI"]
```

## Key Features

- **AI Design Studio (`/studio`, `/view3d`)**: Generate apparel textures from prompts (`POST /api/ai/generate`), get style suggestions (`POST /api/ai/suggest`), edit decals/text in Fabric.js (`DesignEditor.jsx`), and preview part-level colors and textures on 3D garments (`Shirt.jsx`).
- **E-Commerce & Order Negotiation**: Browse products (`/products`, `/product/:id`), manage cart/checkout (`/cart`, `/checkout`), track orders (`/dashboard`), and handle admin-customer price negotiations (`PATCH /api/orders/negotiate/:id`).
- **Role-Based Access Control**: Supports `user`, `admin`, `owner`, `sub-owner`, and `developer` roles via `server/middleware/adminAuth.js` and `ProtectedRoute.jsx`, with dedicated dashboards (`/admin/dashboard`, `/owner/dashboard`, `/sub-owner/dashboard`, `/developer/dashboard`).
- **Design Sessions & Activity Logs**: Save/reload studio sessions (`/api/sessions`) and track user/admin activity.
- **Simulation Mode**: If MongoDB is unreachable, `server/index.js` automatically falls back to `server/utils/mockStore.js` so the app remains usable without a live database.

## Project Structure

```text
Ai_Apparel_Studio/
├── client/
│   └── src/
│       ├── api.js                 # Axios client and endpoint wrappers
│       ├── App.jsx                # Routes and role-protected layout
│       ├── canvas/                # Three.js Shirt model and Canvas setup
│       ├── context/               # CartContext
│       ├── pages/                 # Shop, Studio, Checkout, User & Admin dashboards
│       └── assets/components/     # AIStudio, DesignEditor, AIChatbot, Navbar, etc.
├── server/
│   ├── index.js                   # Express server, MongoDB connection & Simulation Mode
│   ├── middleware/adminAuth.js    # JWT & role-check middleware
│   ├── models/                    # User, Product, Order, Session, Activity schemas
│   ├── routes/                    # auth, products, orders, ai, sessions, contact
│   └── utils/                     # activityLogger, emailService, mockStore
└── README_DEPLOY.md               # Render + Vercel deployment checklist
```

## Local Setup

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB (local or MongoDB Atlas; optional if running in Simulation Mode)

### 1. Backend (`server/`)

```bash
cd server
npm install
npm run dev
```

Create `server/.env` with the required environment variables:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/studio3d
JWT_SECRET=your_jwt_secret
HF_TOKEN=your_huggingface_token
EMAIL_USER=your_email
EMAIL_PASS=your_app_password
EMAIL_FROM=your_sender_email
```

> When MongoDB connects on an empty database, `server/index.js` seeds demo accounts (`admin@demo.com`, `user@demo.com`, `stublue2357@gmail.com` with password `123456`) and initial mock products.

### 2. Frontend (`client/`)

```bash
cd client
npm install
npm run dev
```

Optional `client/.env`:

```env
VITE_API_URL=http://localhost:5001/api
```

## Deployment

See [README_DEPLOY.md](./README_DEPLOY.md) for Render (backend) and Vercel (frontend) deployment steps.
