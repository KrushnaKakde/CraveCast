# CraveCast

Version 0.1 — Short-form video food discovery platform for food lovers, creators, and restaurants.

---

## Elevator Pitch

CraveCast is a video-first food discovery platform that helps users discover dishes through short, authentic reels. Restaurants and creators showcase food visually to build trust, drive visits, and grow audiences. CraveCast replaces text-only reviews with engaging, shareable video content.

---

## Highlights & Value

- Video-first discovery — users watch a short reel before deciding where to eat.
- Creator ecosystem — food creators build an audience and monetize through partnerships.
- Restaurant growth — partners publish short clips to increase visibility and drive customers.
- Trust and authenticity — user-generated video reduces fake-review problems.

---

## Product Snapshot

- Platform: Web (React + Vite) frontend, Node.js + Express backend
- Database: MongoDB (Atlas or local)
- Media: ImageKit for storage (with local dev fallback)
- Auth: JWT via cookies, bcrypt for password hashing
- Uploads: Multer for multipart handling, ImageKit for CDN & optimization

---

## Key Features (user-facing)

- User accounts: register, login, profile
- Browse feed: personalized & trending reels
- Upload reels: file upload flow, reels include name, description, video
- Social: like, save, follow, and comment
- Restaurants: partner accounts, menu & media management, analytics dashboard

---

## Tech Stack

**Frontend**
- React (component-based UI)
- Vite (dev tooling)
- Tailwind CSS (recommended styling approach)
- Axios (HTTP client)

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- ImageKit (media storage) with Multer for uploads
- JWT / bcryptjs for authentication
- dotenv, cookie-parser, cors, uuid

---

## Architecture Overview

- Frontend (React): Routes for pages (home, register, login, create-food, profile).
- Backend (Express): REST API endpoints under `/api/*` for auth, uploads, feed, interactions.
- Database (MongoDB): Collections for users, food partners, reels, likes, saves, comments.
- Media Storage: ImageKit for production; in development the server falls back to a mock URL if ImageKit is unreachable.

---

## Database Collections (core)

- `users` — app users (email, password, profile)
- `foodpartners` — restaurants/business accounts and metadata
- `foods` — reels (name, description, video URL, partner ref, counts)
- `likes` — mapping user↔food
- `saves` — mapping user↔food
- `comments` — user comments on reels

---

## Local Setup (developer)

Prerequisites: Node.js (>=18), npm, MongoDB (local or Atlas).

1. Clone the repo

```bash
git clone https://github.com/KrushnaKakde/CraveCast.git
cd CraveCast
```

2. Backend

```bash
cd backend
npm install
# copy .env.example to .env and edit if needed
# for local dev use MONGODB_URI=mongodb://127.0.0.1:27017/CraveCast
npm run dev # or: npx nodemon server.js
```

3. Frontend

```bash
cd frontend
npm install
npm run dev
# open http://localhost:5173
```

---

## How to Use (demo flow)

1. Create a food partner account (or a user account)
2. Log in (token cookie is set)
3. Food partner → Create Food → Upload a short video and metadata
4. User → Browse feed → View reels → Like / Save / Visit partner profile

---

## Demo Media

Below is a sample demo video included in this repository. Play it inline or download it from the `videos/` folder.

<video controls width="720" src="videos/8073141-hd_1080_1920_24fps.mp4">Your browser does not support the video tag. <a href="videos/8073141-hd_1080_1920_24fps.mp4">Download demo</a></video>

If you prefer an animated GIF or a shorter MP4, tell me which file to embed and I will update the README accordingly.


## Deployment Notes

- Use environment variables for production ImageKit keys and MongoDB Atlas URI.
- Configure a production `CLIENT_URL` for CORS and set secure cookie flags (`sameSite=None`, `secure=true`).
- Consider hosting frontend on Vercel/Netlify, backend on Heroku/Render/DigitalOcean App Platform, and media via ImageKit/CDN.

---

## Roadmap (short-term)

- Improve recommendation engine
- Add location-based feeds
- Creator monetization & analytics
- Mobile app (React Native)

---

## Contribution

Contributions welcome. Open issues or submit PRs with descriptive titles and tests where applicable.

---

## License

MIT — See LICENSE file.




