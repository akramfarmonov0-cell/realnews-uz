# Frontend va Backend'ni Ajratib Deploy Qilish

## 🎯 Arxitektura
```
┌─────────────┐     ┌──────────────┐     ┌────────────┐
│   Vercel    │────▶│    Render    │────▶│  Neon DB   │
│  (Frontend) │     │  (Backend)   │     │ (Postgres) │
└─────────────┘     └──────────────┘     └────────────┘
      ↓                    ↓                     
   Static CDN         API Server            Database
   React App          Express API           PostgreSQL
```

## 📁 Loyiha strukturasi

```
realnewsuz/
├── frontend/              # Vercel'ga deploy
│   ├── src/              # React kodlari (client/src dan)
│   ├── public/           
│   ├── package.json      # Frontend dependencies
│   ├── vite.config.ts    
│   ├── tsconfig.json     
│   └── vercel.json       # Vercel config
│
├── backend/              # Render'ga deploy
│   ├── src/              # Express kodlari (server/ dan)
│   ├── config/           # RSS feeds config
│   ├── shared/           # Schema files
│   ├── package.json      # Backend dependencies
│   ├── tsconfig.json     
│   └── render.yaml       # Render config
│
└── README.md
```

## 🚀 Deployment Steps

### 1. Frontend (Vercel)

**Bepul limits:**
- Unlimited bandwidth
- 100GB-hours serverless functions
- Automatic HTTPS
- Global CDN

**Deploy:**
```bash
cd frontend
npm install
vercel
```

### 2. Backend (Render)

**Bepul limits:**
- 512MB RAM
- 0.1 CPU
- Auto-sleep after 15 min inactivity
- PostgreSQL 1GB free

**Deploy:**
```bash
cd backend
git push render main
```

### 3. Database (Neon)

**Bepul limits:**
- 3GB storage
- Always-on
- Branching support

## 💰 Xarajatlar

### Bepul variant:
- **Vercel**: $0 (hobby plan)
- **Render**: $0 (free tier, uxlab qoladi)
- **Neon DB**: $0 (3GB)
- **Jami**: $0/oy

### Pro variant (tavsiya):
- **Vercel**: $0 (hobby yetarli)
- **Render**: $7/oy (Starter - always on)
- **Neon DB**: $0 (3GB yetarli)
- **Jami**: $7/oy

## 🔧 Environment Variables

### Vercel (.env.production):
```env
VITE_API_URL=https://realnews-api.onrender.com
VITE_GA_ID=G-XXXXXXXXXX
```

### Render (Environment):
```env
DATABASE_URL=postgresql://...
GEMINI_API_KEY=...
UNSPLASH_ACCESS_KEY=...
SESSION_SECRET=...
TELEGRAM_BOT_TOKEN=...
TELEGRAM_CHANNEL_ID=...
CORS_ORIGIN=https://realnews.vercel.app
NODE_ENV=production
```

## ✅ Afzalliklari
- Zero-downtime deployment
- Automatic scaling
- Built-in monitoring
- Free SSL
- Global CDN (Vercel)
- GitHub integration
- Preview deployments

## ⚠️ E'tibor berish kerak
- CORS configuration
- Session management (JWT ga o'tish)
- API rate limiting
- Render free tier 15 daqiqada uxlaydi
