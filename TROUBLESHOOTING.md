# 🔧 Troubleshooting Guide - Error 500 on Login

## ปัญหาที่พบ

```
POST https://stock-management-demo.vercel.app/api/auth/login
Status: 500 Internal Server Error
Response: {"error":"เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์"}
```

## ✅ สิ่งที่เช็คแล้ว

1. ✅ Database มีตารางครบถ้วน (Users, Products, Categories, StockLog)
2. ✅ Database มีข้อมูล (6 users, 35 products, 3150 stock logs)
3. ✅ Environment variables มีใน Vercel (`hasDatabaseUrl: true`)

## 🔍 สาเหตุที่เป็นไปได้

### 1. Missing DIRECT_URL in Vercel

**ปัญหา:** Prisma ต้องการ `DIRECT_URL` สำหรับ connection pooling แต่ Vercel อาจไม่มี

**วิธีแก้:**
1. ไปที่ Vercel Dashboard → Your Project
2. Settings → Environment Variables
3. เช็คว่ามี `DIRECT_URL` หรือไม่
4. ถ้าไม่มี ให้เพิ่ม:

```
Name: DIRECT_URL
Value: postgres://a607a0bad6a7d17d23c60c382259d1762c205b621d984eb58b8763cd9d129a17:sk_tZ-AKeEvbYfKAT49VSBRv@db.prisma.io:5432/postgres?sslmode=require
Environments: Production, Preview, Development
```

### 2. Prisma Client ไม่ถูก Generate

**ปัญหา:** Build process ไม่ได้ generate Prisma Client

**วิธีแก้:**
1. เช็ค package.json มี `"postinstall": "prisma generate"` (✅ มีอยู่แล้ว)
2. Redeploy โดย **ไม่ใช้ build cache**

### 3. Environment Variables ไม่ได้ Redeploy

**ปัญหา:** เพิ่ม env vars แล้วแต่ไม่ได้ redeploy

**วิธีแก้:**
1. ไปที่ Vercel → Deployments
2. เลือก deployment ล่าสุด
3. คลิก "..." → Redeploy
4. **ยกเลิกการติ๊ก** "Use existing Build Cache"
5. คลิก Redeploy

## 🎯 วิธีแก้แนะนำ (ทำตามลำดับ)

### ขั้นตอนที่ 1: เช็ค Environment Variables

ไปที่ **Vercel Dashboard → Settings → Environment Variables**

ต้องมีครบ **6 ตัว**:

- [ ] `DATABASE_URL`
- [ ] `DIRECT_URL` ⚠️ **สำคัญ!**
- [ ] `POSTGRES_URL`
- [ ] `PRISMA_ACCELERATE_URL`
- [ ] `JWT_SECRET`
- [ ] `NODE_ENV`

### ขั้นตอนที่ 2: Redeploy แบบ Clean Build

1. Deployments → เลือก deployment ล่าสุด
2. "..." → Redeploy
3. **ยกเลิก** "Use existing Build Cache" ✅
4. Redeploy

### ขั้นตอนที่ 3: ดู Deployment Logs

1. คลิกที่ deployment ที่กำลัง build
2. ดู "Building" logs
3. เช็คว่ามี error หรือไม่

คำค้นหาที่ควรดู:
- `prisma generate` - ควรเห็น "Generated Prisma Client"
- `Error` - มี error อะไรหรือไม่
- `DATABASE_URL` - เช็คว่าโหลด env vars ได้หรือไม่

### ขั้นตอนที่ 4: ดู Runtime Logs

1. ไปที่ deployment URL
2. ลอง login
3. กลับมาที่ Vercel → Deployments → เลือก deployment
4. ดูที่ "Runtime Logs"
5. ดู error message จริงๆ

## 💡 Quick Fix Script

ถ้าต้องการตั้งค่าใหม่ทั้งหมด ให้รัน:

```bash
# 1. Login to Vercel
vercel login

# 2. Link project
vercel link

# 3. Add environment variables
vercel env add DATABASE_URL production
vercel env add DIRECT_URL production
vercel env add POSTGRES_URL production
vercel env add PRISMA_ACCELERATE_URL production
vercel env add JWT_SECRET production
vercel env add NODE_ENV production

# 4. Deploy
vercel --prod
```

## 🔍 Debug Endpoints

### 1. Check Environment
```bash
curl https://stock-management-demo.vercel.app/api/debug
```

ควรเห็น:
```json
{
  "hasDatabaseUrl": true,
  "hasJwtSecret": true,
  "activeDatabaseUrlPrefix": "postgres://a607a0ba..."
}
```

### 2. Test Login (Local)
```bash
node test-production.js
```

## 📞 ถ้ายังไม่ได้

1. Screenshot Vercel environment variables
2. Screenshot deployment logs
3. Screenshot runtime logs
4. บอกผมเพื่อวิเคราะห์ต่อ

---

**สรุป:** ปัญหาน่าจะเป็นเพราะ **DIRECT_URL ไม่มีใน Vercel** หรือ **ไม่ได้ Redeploy หลังจากเพิ่ม env vars**
