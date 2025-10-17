// Check if production database has tables
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL
    }
  }
})

async function checkProdDB() {
  try {
    console.log('🔍 Checking Production Database...\n')

    // Try to count users
    const userCount = await prisma.user.count()
    console.log(`✅ Users table exists: ${userCount} records`)

    const productCount = await prisma.product.count()
    console.log(`✅ Products table exists: ${productCount} records`)

    const categoryCount = await prisma.category.count()
    console.log(`✅ Categories table exists: ${categoryCount} records`)

    const stockLogCount = await prisma.stockLog.count()
    console.log(`✅ Stock logs table exists: ${stockLogCount} records`)

    console.log('\n✅ Production database has all tables and data!')

  } catch (error: any) {
    console.error('\n❌ Database error:', error.message)

    if (error.code === 'P2021') {
      console.log('\n⚠️  Tables do not exist in production database!')
      console.log('💡 You need to run: npx prisma db push')
    }
  } finally {
    await prisma.$disconnect()
  }
}

checkProdDB()
