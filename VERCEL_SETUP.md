# 🚀 Vercel Deployment Setup Guide

## 📋 Prerequisites

1. Vercel Postgres Database (Already created)
2. GitHub Repository connected to Vercel

## ⚙️ Environment Variables Setup

Go to your Vercel Dashboard → Your Project → Settings → Environment Variables

Add the following variables:

### Required Variables:

```env
DATABASE_URL
postgres://a607a0bad6a7d17d23c60c382259d1762c205b621d984eb58b8763cd9d129a17:sk_tZ-AKeEvbYfKAT49VSBRv@db.prisma.io:5432/postgres?sslmode=require

DIRECT_URL
postgres://a607a0bad6a7d17d23c60c382259d1762c205b621d984eb58b8763cd9d129a17:sk_tZ-AKeEvbYfKAT49VSBRv@db.prisma.io:5432/postgres?sslmode=require

POSTGRES_URL
postgres://a607a0bad6a7d17d23c60c382259d1762c205b621d984eb58b8763cd9d129a17:sk_tZ-AKeEvbYfKAT49VSBRv@db.prisma.io:5432/postgres?sslmode=require

PRISMA_ACCELERATE_URL
prisma+postgres://accelerate.prisma-data.net/?api_key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqd3RfaWQiOjEsInNlY3VyZV9rZXkiOiJza190Wi1BS2VFdmJZZktBVDQ5VlNCUnYiLCJhcGlfa2V5IjoiMDFLN1JUMVJINVlCNFZEMVJCS1pSUEI2NUIiLCJ0ZW5hbnRfaWQiOiJhNjA3YTBiYWQ2YTdkMTdkMjNjNjBjMzgyMjU5ZDE3NjJjMjA1YjYyMWQ5ODRlYjU4Yjg3NjNjZDlkMTI5YTE3IiwiaW50ZXJuYWxfc2VjcmV0IjoiZjdiMDZhMDUtMmFlZi00MjYxLTg2M2ItMjNkYTdmNDQ2ZmIxIn0.RGOj5H_x0gIOC6k58XOGSpfEk-xJ_CBzcSfmQAsrbsw

JWT_SECRET
local-development-secret-key-2025

NODE_ENV
production
```

### Optional Variables:

```env
DATABASE_URL_OVERRIDE
(leave empty)
```

## 🔧 Steps to Deploy

### 1. Set Environment Variables in Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project: `Stock-Management-Demo`
3. Go to **Settings** → **Environment Variables**
4. Add each variable above
5. Make sure to select **Production**, **Preview**, and **Development** for each variable

### 2. Redeploy

After setting environment variables:

1. Go to **Deployments** tab
2. Click on the latest deployment
3. Click **Redeploy** button
4. Select **Use existing Build Cache** (unchecked)

### 3. Verify Deployment

Once deployed, test the following:

1. **Login Page**: `https://your-app.vercel.app/login`
   - Username: `demo-owner`
   - Password: `password123`

2. **API Health Check**: `https://your-app.vercel.app/api/debug`
   - Should show database connection status

3. **Dashboard**: `https://your-app.vercel.app/dashboard`
   - Should display 35 products
   - Should show stock statistics

## 🐛 Troubleshooting

### Error: 500 Internal Server Error on /api/auth/login

**Cause**: Missing environment variables

**Fix**:
1. Check all environment variables are set in Vercel
2. Redeploy the application
3. Check deployment logs for errors

### Error: Database connection failed

**Cause**: Wrong DATABASE_URL or DIRECT_URL

**Fix**:
1. Verify the connection strings are correct
2. Make sure `sslmode=require` is included
3. Check Vercel Postgres status

### Error: Prisma Client not generated

**Cause**: Build process didn't generate Prisma Client

**Fix**:
1. Check `package.json` has `"postinstall": "prisma generate"`
2. Redeploy with clean build cache

## 📊 Database is Already Seeded

Your Vercel Postgres database already contains:
- ✅ 6 users (5 active staff)
- ✅ 8 categories
- ✅ 35 products
- ✅ 3,150 stock logs (90 days history)

**Do NOT run `npm run db:seed` in production** - data is already there!

## 🎯 Demo Accounts

| Role | Username | Password | Name |
|------|----------|----------|------|
| Owner | demo-owner | password123 | สมชาย ใจดี |
| Staff | demo-staff | password123 | สมหญิง รักงาน |
| Staff | staff-somchai | password123 | สมชาติ ขยัน |
| Staff | staff-malee | password123 | มาลี ซื่อสัตย์ |
| Staff | staff-nok | password123 | นก สดใส |

## ✅ Checklist

- [ ] All environment variables are set in Vercel
- [ ] Environment variables are applied to Production, Preview, and Development
- [ ] Redeployed the application
- [ ] Tested login with demo-owner account
- [ ] Verified dashboard shows data
- [ ] Checked API endpoints work correctly

---

**Need help?** Check the Vercel deployment logs for detailed error messages.
