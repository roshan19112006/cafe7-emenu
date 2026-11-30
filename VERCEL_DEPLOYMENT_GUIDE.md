# Vercel Deployment Guide for CAFE 7

This brand new project is configured and verified for deployment to **Vercel**.

Project Directory:
```
C:\Users\Barath\.gemini\antigravity\scratch\cafe7-digital-menu
```

---

## Method 1: Deploy with Vercel CLI (Quickest)

1. Open PowerShell or Command Prompt:
```bash
cd C:\Users\Barath\.gemini\antigravity\scratch\cafe7-digital-menu
```

2. Run Vercel CLI:
```bash
npx vercel
```
- When prompted:
  - `Set up and deploy?`: **yes**
  - `Which scope?`: select your Vercel account
  - `Link to existing project?`: **no**
  - `Project name?`: **cafe7-digital-menu**
  - `Directory?`: **./**
  - `Want to modify settings?`: **no**

3. For production deployment:
```bash
npx vercel --prod
```

---

## Method 2: Deploy via GitHub (Recommended for Team & CI/CD)

1. Create a new GitHub repository (e.g. `cafe7-digital-menu`).
2. Push this initialized repository to GitHub:
```bash
cd C:\Users\Barath\.gemini\antigravity\scratch\cafe7-digital-menu
git remote add origin https://github.com/YOUR_USERNAME/cafe7-digital-menu.git
git branch -M main
git push -u origin main
```
3. Go to [https://vercel.com/new](https://vercel.com/new).
4. Click **Import** next to your `cafe7-digital-menu` repository.
5. In **Environment Variables**, add:
   - `JWT_SECRET`: (e.g. `cafe7_super_secret_jwt_token_2026`)
   - `ADMIN_USERNAME`: `cafe7`
   - `ADMIN_PASSWORD`: `Cafe777`
   *(Optional Supabase keys if you want Supabase cloud DB):*
   - `NEXT_PUBLIC_SUPABASE_URL`: `https://your-project.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: `your-anon-key`
   - `SUPABASE_SERVICE_ROLE_KEY`: `your-service-role-key`
6. Click **Deploy**.

---

## Vercel Architecture Highlights

- **Serverless-Safe Storage:** Uses `/tmp` caching on Vercel lambda runtime with zero `EROFS` crashes.
- **Images:** Configured with `unoptimized: true` in `next.config.mjs` for free-tier image serving without remote pattern errors.
- **Supabase Cloud Sync:** Automatically connects to Supabase database & storage when env variables are provided in Vercel.
- **Initial Admin Credentials:**
  - Login at: `https://your-domain.vercel.app/admin/login`
  - Username: `cafe7`
  - Password: `Cafe777`
