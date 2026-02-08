# NexusAI - Quick Start Guide for Buyers

## 🚀 Getting Started (5 Minutes)

### 1. Access the Code
The complete source code is in `/mnt/okcomputer/output/app/`

### 2. Local Development
```bash
cd /mnt/okcomputer/output/app
npm install
npm run dev
```
App runs at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```
Output goes to `dist/` folder

---

## 🔌 Connecting Your Backend

The frontend is ready for API integration. Key integration points:

### Authentication
- Edit `src/pages/Login.tsx` - Connect to your auth API
- Edit `src/pages/Signup.tsx` - Connect to registration API
- Update `src/App.tsx` - Set auth state from your token

### Dashboard Data
- Edit `src/pages/Dashboard.tsx` - Replace mock data with API calls
- Charts use Recharts - just pass your data

### API Integration Pattern
```typescript
// Example: Fetching dashboard data
import { useEffect, useState } from 'react';

const [data, setData] = useState(null);

useEffect(() => {
  fetch('/api/dashboard')
    .then(res => res.json())
    .then(data => setData(data));
}, []);
```

---

## 💳 Enabling Payments

### Stripe Integration
1. Install Stripe: `npm install @stripe/stripe-js`
2. Add Stripe keys to environment variables
3. Connect checkout in `src/pages/Billing.tsx`

### Pricing Tiers (Already Configured)
- **Starter**: $49/month
- **Pro**: $99/month (Most Popular)
- **Enterprise**: $299/month

---

## 🎨 Customization

### Branding
1. Update logo in `src/components/Sidebar.tsx`
2. Change colors in `tailwind.config.js`
3. Update company name in `src/pages/LandingPage.tsx`

### Features
- Add new pages in `src/pages/`
- Add routes in `src/App.tsx`
- Update sidebar in `src/components/Sidebar.tsx`

---

## 📦 Deployment Options

### Option 1: Vercel (Recommended)
```bash
npm i -g vercel
vercel --prod
```

### Option 2: Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option 3: AWS S3 + CloudFront
Upload `dist/` folder to S3 bucket with static hosting

---

## 🔒 Environment Variables

Create `.env` file:
```
VITE_API_URL=https://your-api.com
VITE_STRIPE_PUBLIC_KEY=pk_live_...
VITE_ANALYTICS_ID=...
```

---

## 📞 Need Help?

This package includes:
- ✅ Complete source code
- ✅ Sales documentation
- ✅ 30-day support (if purchased)

---

**You're ready to launch! 🚀**
