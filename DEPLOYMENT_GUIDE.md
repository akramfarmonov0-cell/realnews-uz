# 🚀 Vercel + Render Deployment Guide

## 📋 Tayyorgarlik

### 1. API kalitlarni yangilash (MUHIM!)
```bash
# Yangi kalitlar yarating:
- Google Gemini API
- Unsplash Access Key  
- Telegram Bot Token
- JWT Secret (random string)
```

### 2. GitHub'ga yuklash
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/realnewsuz.git
git push -u origin main
```

## 🎨 Frontend - Vercel

### 1. Vercel'da deploy
```bash
# Frontend papkasida
cd frontend
npm install -g vercel
vercel
```

### 2. Environment variables (Vercel dashboard)
```
VITE_API_URL = https://realnews-api.onrender.com/api
VITE_GA_ID = G-XXXXXXXXXX (optional)
```

### 3. Custom domain (optional)
- Vercel dashboard → Settings → Domains
- Add: `realnews.uz` yoki `news.yourdomain.uz`

## 🔧 Backend - Render

### 1. Render.com'da yangi Web Service
- GitHub repo'ni ulang
- Root Directory: `backend`
- Build Command: `npm install && npm run build`
- Start Command: `npm start`
- Plan: Free (yoki Starter $7/oy)

### 2. Environment Variables (Render dashboard)
```env
NODE_ENV = production
DATABASE_URL = postgresql://... (Neon)
GEMINI_API_KEY = AIza...
UNSPLASH_ACCESS_KEY = ...
JWT_SECRET = (random 64 char)
TELEGRAM_BOT_TOKEN = ...
TELEGRAM_CHANNEL_ID = ...
CORS_ORIGIN = https://realnews.vercel.app
```

### 3. Health check
- Path: `/api/health`
- Backend'ga qo'shing:
```javascript
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});
```

## 📊 Database - Neon

### 1. Neon.tech'da
- Existing database ishlatish
- Yoki yangi yaratish (3GB free)

### 2. Connection pooling
- Neon dashboard → Connection pooling ON
- Max connections: 20

## 🔄 CI/CD Setup

### GitHub Actions (.github/workflows/deploy.yml)
```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          working-directory: ./frontend

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: johnbeynon/render-deploy-action@v0.0.8
        with:
          service-id: ${{ secrets.RENDER_SERVICE_ID }}
          api-key: ${{ secrets.RENDER_API_KEY }}
```

## 💰 Xarajatlar

### Bepul variant:
- **Vercel**: $0 (100GB bandwidth/oy)
- **Render**: $0 (750 soat/oy, uxlaydi)
- **Neon**: $0 (3GB storage)
- **Jami**: $0/oy

### Optimal variant:
- **Vercel**: $0 (hobby yetarli)
- **Render**: $7/oy (always on)
- **Neon**: $0 (3GB yetarli)
- **Domain**: $15/yil
- **Jami**: ~$8/oy

### Pro variant:
- **Vercel Pro**: $20/oy (analytics, team)
- **Render Starter**: $7/oy
- **Neon Pro**: $19/oy (10GB, backups)
- **Jami**: ~$46/oy

## ✅ Deployment Checklist

- [ ] GitHub repo yaratildi
- [ ] API kalitlar yangilandi
- [ ] Frontend Vercel'ga deployed
- [ ] Backend Render'ga deployed
- [ ] Database Neon'da sozlandi
- [ ] CORS sozlamalari to'g'ri
- [ ] JWT authentication ishlayapti
- [ ] Rate limiting qo'shildi
- [ ] Health check endpoint mavjud
- [ ] Custom domain ulandi (optional)
- [ ] SSL sertifikat avtomatik
- [ ] Monitoring sozlandi
- [ ] Telegram bot ishlayapti

## 🐛 Muammolarni hal qilish

### CORS xatosi
```javascript
// Backend'da CORS_ORIGIN env variable tekshiring
CORS_ORIGIN=https://your-frontend.vercel.app
```

### Render uxlab qolishi
- Upgrade to Starter ($7/oy)
- Yoki UptimeRobot bilan uyg'otish

### Database connection
- Neon connection pooling ON
- SSL mode: require

## 📞 Support
- Vercel: https://vercel.com/support
- Render: https://render.com/docs
- Neon: https://neon.tech/docs
