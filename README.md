# CraveCast

![CraveCast — food discovery in motion](assets/cover.svg)

<p align="center">
  <strong>Discover the dish. Meet the kitchen. Feel the craving.</strong><br />
  A video-first food discovery app connecting food lovers with local food partners.
</p>

<p align="center">
  <img alt="Version 0.2.0" src="https://img.shields.io/badge/version-0.2.0-b91c2a?style=for-the-badge" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149eca?style=for-the-badge&logo=react&logoColor=white" />
  <img alt="Node.js and Express" src="https://img.shields.io/badge/API-Node.js%20%2B%20Express-39703a?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img alt="MongoDB" src="https://img.shields.io/badge/data-MongoDB-13aa52?style=for-the-badge&logo=mongodb&logoColor=white" />
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#get-started">Get started</a> ·
  <a href="#api-overview">API</a> ·
  <a href="#project-layout">Project layout</a>
</p>

---

## What is CraveCast?

CraveCast makes food discovery visual. Food partners publish short videos of their dishes, and users browse a vertical reel feed, like and save dishes, and visit partner profiles.

The project is at **version 0.2.0**. This README describes what is implemented today; planned features are kept separate so the project status is clear.

## Features

### For food lovers

- Create an account and sign in
- Browse food reels in a vertical video feed
- Like and save dishes
- Revisit saved dishes
- View food-partner profiles and their published dishes

### For food partners

- Create a partner account and sign in
- Publish a dish with a video, name, and description
- View a partner profile and published dishes

## How it works

```text
React + Vite frontend
        │  HTTP requests and cookie credentials
        ▼
Node.js + Express API ───── MongoDB via Mongoose
        │
        └────────────────── ImageKit for uploaded media
```

| Layer | Technologies |
|---|---|
| Web app | React 19, React Router, Vite, Axios |
| API | Node.js, Express 5 |
| Data | MongoDB, Mongoose |
| Login | JWT cookies, bcryptjs |
| Video uploads | Multer, ImageKit |

## Get started

### Requirements

- Node.js **20.19+** (or **22.12+**) and npm
- MongoDB running locally or an Atlas connection string
- ImageKit credentials to upload and serve real videos

### 1. Get the code

```bash
git clone https://github.com/KrushnaKakde/CraveCast.git
cd CraveCast
```

### 2. Configure and run the API

```bash
cd backend
npm install
```

From the `backend` directory, copy `.env.example` to `.env`, then set the values. In PowerShell:

```powershell
Copy-Item .env.example .env
```

```dotenv
JWT_SECRET=replace-with-a-long-random-secret
MONGODB_URI=mongodb://127.0.0.1:27017/cravecast
IMAGEKIT_PUBLIC_KEY=your-imagekit-public-key
IMAGEKIT_PRIVATE_KEY=your-imagekit-private-key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your-imagekit-id
```

For Atlas, use the connection string from your Atlas cluster instead of the local MongoDB URI. Keep `.env` private; never commit credentials.

Start the backend:

```bash
npm run dev
```

The API listens on `http://localhost:3000`.

### 3. Run the web app

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Try the app

1. Register a **food partner** and sign in.
2. Open **Create food** and publish a dish video.
3. Register or sign in as a **user**.
4. Browse the feed, like or save a dish, and visit the partner profile.

> **Note:** Food feed, saved items, and partner profiles require a signed-in user. Video upload requires a signed-in food partner and working MongoDB/ImageKit configuration. Without ImageKit, the development fallback uses a placeholder URL rather than storing a playable video.

## API overview

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/auth/user/register` | Register a user |
| `POST` | `/api/auth/user/login` | Sign in as a user |
| `GET` | `/api/auth/user/logout` | Sign out a user |
| `POST` | `/api/auth/food-partner/register` | Register a food partner |
| `POST` | `/api/auth/food-partner/login` | Sign in as a food partner |
| `GET` | `/api/auth/food-partner/logout` | Sign out a food partner |
| `GET` | `/api/food` | Get the food feed (user login required) |
| `POST` | `/api/food` | Publish a food video (partner login required) |
| `POST` | `/api/food/like` | Like or unlike a dish (user login required) |
| `POST` | `/api/food/save` | Save or unsave a dish (user login required) |
| `GET` | `/api/food/save` | Get saved dishes (user login required) |
| `GET` | `/api/food-partner/:id` | Get a partner profile (user login required) |

## Project layout

```text
CraveCast/
├── assets/                 # Repository artwork
├── backend/
│   ├── src/controllers/    # API handlers
│   ├── src/middlewares/    # Authentication middleware
│   ├── src/models/         # Mongoose models
│   ├── src/routes/         # Express routes
│   └── src/services/       # Media storage integration
└── frontend/
    └── src/
        ├── components/     # Shared UI
        ├── pages/          # Auth, feed, and partner pages
        ├── routes/         # Client-side routes
        └── styles/         # App styles and theme
```

## Current scope and roadmap

**In progress / planned:** comments, follows, recommendations, location-based discovery, analytics, monetization, and a mobile app. These are ideas for future development and are not represented as working features yet.

## Contributing

Bug reports and improvements are welcome. Please open an issue before starting a large change, and include clear steps to reproduce bugs.

## License

MIT — see [LICENSE](LICENSE).
