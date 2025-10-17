import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function verify() {
  console.log('🔍 Verifying Vercel Postgres Database...\n')

  // Count records
  const userCount = await prisma.user.count()
  const categoryCount = await prisma.category.count()
  const productCount = await prisma.product.count()
  const stockLogCount = await prisma.stockLog.count()

  console.log('📊 Record Counts:')
  console.log(`   Users: ${userCount}`)
  console.log(`   Categories: ${categoryCount}`)
  console.log(`   Products: ${productCount}`)
  console.log(`   Stock Logs: ${stockLogCount}`)
  console.log('')

  // Get recent stock logs
  const recentLogs = await prisma.stockLog.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: {
      product: true,
      user: true,
    },
  })

  console.log('📝 Recent Stock Logs:')
  recentLogs.forEach((log) => {
    console.log(
      `   ${log.date} - ${log.product.name}: ${log.quantityRemaining} ${log.product.unit} (by ${log.user.name})`
    )
  })
  console.log('')

  // Get stock status
  const products = await prisma.product.findMany({
    include: {
      stockLogs: {
        orderBy: { date: 'desc' },
        take: 1,
      },
    },
  })

  let okCount = 0
  let lowCount = 0
  let outCount = 0

  products.forEach((product) => {
    const latestLog = product.stockLogs[0]
    if (latestLog) {
      if (latestLog.quantityRemaining === 0) {
        outCount++
      } else if (latestLog.quantityRemaining < product.minimumStock) {
        lowCount++
      } else {
        okCount++
      }
    }
  })

  console.log('📈 Stock Status:')
  console.log(`   ✅ OK: ${okCount} products`)
  console.log(`   ⚠️  Low Stock: ${lowCount} products`)
  console.log(`   ❌ Out of Stock: ${outCount} products`)
  console.log('')

  console.log('✅ Database verification complete!')
  console.log('🚀 Vercel Postgres is ready for deployment!')

  await prisma.$disconnect()
}

verify().catch((e) => {
  console.error('❌ Verification failed:', e)
  process.exit(1)
})
