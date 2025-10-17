import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

// Helper function to get date string
function getDateString(daysAgo: number): string {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  return date.toISOString().split('T')[0]
}

// Helper to get random notes
function getRandomNote(): string {
  const notes = [
    '',
    '',
    '',
    'รับของใหม่จากซัพพลายเออร์',
    'ของหมดเร็วกว่าปกติ - ช่วงยุ่ง',
    'มีของเสียหาย',
    'ตรวจนับพบของเพิ่มในคลัง',
    'ช่วงโปรโมชั่น',
    'วันหยุด - ใช้น้อยกว่าปกติ',
    'มีลูกค้ามาก',
    'เติมสต็อกครึ่งเดือน',
  ]
  return notes[Math.floor(Math.random() * notes.length)]
}

async function main() {
  console.log('🌱 Starting comprehensive database seeding...')
  console.log('')

  // Clear existing data
  console.log('🗑️  Clearing existing data...')
  await prisma.stockLog.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()
  await prisma.user.deleteMany()
  console.log('✅ Cleared all data')
  console.log('')

  // Create demo users
  console.log('👥 Creating demo users...')
  const hashedPassword = await bcrypt.hash('password123', 10)

  const owner = await prisma.user.create({
    data: {
      username: 'demo-owner',
      password: hashedPassword,
      role: 'OWNER',
      name: 'สมชาย ใจดี',
      active: true
    }
  })

  const staffMembers = await Promise.all([
    prisma.user.create({
      data: {
        username: 'demo-staff',
        password: hashedPassword,
        role: 'STAFF',
        name: 'สมหญิง รักงาน',
        active: true
      }
    }),
    prisma.user.create({
      data: {
        username: 'staff-somchai',
        password: hashedPassword,
        role: 'STAFF',
        name: 'สมชาติ ขยัน',
        active: true
      }
    }),
    prisma.user.create({
      data: {
        username: 'staff-malee',
        password: hashedPassword,
        role: 'STAFF',
        name: 'มาลี ซื่อสัตย์',
        active: true
      }
    }),
    prisma.user.create({
      data: {
        username: 'staff-nok',
        password: hashedPassword,
        role: 'STAFF',
        name: 'นก สดใส',
        active: true
      }
    }),
    prisma.user.create({
      data: {
        username: 'staff-old',
        password: hashedPassword,
        role: 'STAFF',
        name: 'พนักงานเก่า',
        active: false
      }
    })
  ])

  const allUsers = [owner, ...staffMembers]
  const activeUsers = allUsers.filter(u => u.active)

  console.log('✅ Created users:')
  console.log('   👔 Owner: demo-owner / password123 (สมชาย ใจดี)')
  console.log('   👨 Staff: demo-staff / password123 (สมหญิง รักงาน)')
  console.log('   👨 Staff: staff-somchai / password123 (สมชาติ ขยัน)')
  console.log('   👩 Staff: staff-malee / password123 (มาลี ซื่อสัตย์)')
  console.log('   👩 Staff: staff-nok / password123 (นก สดใส)')
  console.log('   ⛔ Inactive: staff-old / password123')
  console.log('')

  // Create categories
  console.log('📁 Creating categories...')
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'เมล็ดกาแฟ',
        description: 'เมล็ดกาแฟคั่วและดิบทุกชนิด',
        createdBy: owner.id
      }
    }),
    prisma.category.create({
      data: {
        name: 'นม & ครีม',
        description: 'นมสด นมUHT วิปครีม และผลิตภัณฑ์นม',
        createdBy: owner.id
      }
    }),
    prisma.category.create({
      data: {
        name: 'น้ำเชื่อม & ซอส',
        description: 'น้ำเชื่อมรสต่างๆ และซอสท็อปปิ้ง',
        createdBy: owner.id
      }
    }),
    prisma.category.create({
      data: {
        name: 'ผงชง',
        description: 'ผงชา ผงโกโก้ และผงอื่นๆ',
        createdBy: owner.id
      }
    }),
    prisma.category.create({
      data: {
        name: 'ท็อปปิ้ง',
        description: 'วิปครีม มาร์ชเมลโล่ คุกกี้ และท็อปปิ้ง',
        createdBy: owner.id
      }
    }),
    prisma.category.create({
      data: {
        name: 'บรรจุภัณฑ์',
        description: 'แก้ว ฝา หลอด และบรรจุภัณฑ์',
        createdBy: owner.id
      }
    }),
    prisma.category.create({
      data: {
        name: 'วัตถุดิบอื่นๆ',
        description: 'น้ำตาล น้ำแข็ง และวัตถุดิบพื้นฐาน',
        createdBy: owner.id
      }
    }),
    prisma.category.create({
      data: {
        name: 'เครื่องดื่มพร้อมดื่ม',
        description: 'น้ำผลไม้ น้ำอัดลม และเครื่องดื่มพร้อมดื่ม',
        createdBy: owner.id
      }
    })
  ])

  console.log(`✅ Created ${categories.length} categories`)
  console.log('')

  // Create products with realistic varied statuses
  console.log('📦 Creating 36 products with varied stock statuses...')

  const productData = [
    // เมล็ดกาแฟ (Popular - ใช้เยอะ)
    { name: 'เมล็ดกาแฟอาราบิก้า', categoryId: categories[0].id, unit: 'กิโลกรัม', minimumStock: 5, description: 'เมล็ดกาแฟคั่วกลาง 100% อาราบิก้า', currentStockMultiplier: 6.5, popularity: 'high' },
    { name: 'เมล็ดกาแฟโรบัสต้า', categoryId: categories[0].id, unit: 'กิโลกรัม', minimumStock: 3, description: 'เมล็ดกาแฟคั่วเข้ม โรบัสต้า', currentStockMultiplier: 1.8, popularity: 'high' },
    { name: 'เมล็ดกาแฟเอสเพรสโซ่', categoryId: categories[0].id, unit: 'กิโลกรัม', minimumStock: 4, description: 'สูตรพิเศษสำหรับชงเอสเพรสโซ่', currentStockMultiplier: 2.2, popularity: 'high' },
    { name: 'เมล็ดกาแฟดริป (Medium Roast)', categoryId: categories[0].id, unit: 'กิโลกรัม', minimumStock: 2, description: 'เมล็ดกาแฟสำหรับดริป คั่วกลาง', currentStockMultiplier: 3.5, popularity: 'medium' },

    // นม & ครีม (Very Popular - ใช้มากที่สุด)
    { name: 'นมสดพาสเจอร์ไรส์', categoryId: categories[1].id, unit: 'ลิตร', minimumStock: 15, description: 'นมสด 3.25% พาสเจอร์ไรส์', currentStockMultiplier: 1.5, popularity: 'very_high' },
    { name: 'นม UHT', categoryId: categories[1].id, unit: 'กล่อง', minimumStock: 25, description: 'นม UHT 1 ลิตร', currentStockMultiplier: 5, popularity: 'high' },
    { name: 'วิปปิ้งครีม', categoryId: categories[1].id, unit: 'กระป๋อง', minimumStock: 5, description: 'วิปปิ้งครีม 1 ลิตร', currentStockMultiplier: 0.8, popularity: 'high' },
    { name: 'นมข้นหวาน', categoryId: categories[1].id, unit: 'กระป๋อง', minimumStock: 10, description: 'นมข้นหวาน 397g', currentStockMultiplier: 4.2, popularity: 'medium' },
    { name: 'นมอัลมอนด์', categoryId: categories[1].id, unit: 'ลิตร', minimumStock: 5, description: 'นมอัลมอนด์ไม่มีน้ำตาล', currentStockMultiplier: 1.2, popularity: 'low' },
    { name: 'นมโอ๊ต', categoryId: categories[1].id, unit: 'ลิตร', minimumStock: 5, description: 'นมโอ๊ตออร์แกนิค', currentStockMultiplier: 0.9, popularity: 'low' },

    // น้ำเชื่อม & ซอส
    { name: 'น้ำเชื่อมวานิลลา', categoryId: categories[2].id, unit: 'ขวด', minimumStock: 3, description: 'น้ำเชื่อมรสวานิลลา 750ml', currentStockMultiplier: 2.8, popularity: 'medium' },
    { name: 'น้ำเชื่อมคาราเมล', categoryId: categories[2].id, unit: 'ขวด', minimumStock: 3, description: 'น้ำเชื่อมรสคาราเมล 750ml', currentStockMultiplier: 3.5, popularity: 'high' },
    { name: 'น้ำเชื่อมเฮเซลนัท', categoryId: categories[2].id, unit: 'ขวด', minimumStock: 2, description: 'น้ำเชื่อมรสเฮเซลนัท 750ml', currentStockMultiplier: 0, popularity: 'medium' },
    { name: 'ซอสช็อกโกแลต', categoryId: categories[2].id, unit: 'ขวด', minimumStock: 3, description: 'ซอสช็อกโกแลต 500ml', currentStockMultiplier: 0, popularity: 'high' },
    { name: 'น้ำเชื่อมมะนาว', categoryId: categories[2].id, unit: 'ขวด', minimumStock: 2, description: 'น้ำเชื่อมรสมะนาว 750ml', currentStockMultiplier: 2.1, popularity: 'low' },

    // ผงชง
    { name: 'ผงชาเขียว (Matcha)', categoryId: categories[3].id, unit: 'กิโลกรัม', minimumStock: 1, description: 'ผงชาเขียวมัทฉะเกรด A', currentStockMultiplier: 0.8, popularity: 'high' },
    { name: 'ผงโกโก้', categoryId: categories[3].id, unit: 'กิโลกรัม', minimumStock: 2, description: 'ผงโกโก้คุณภาพสูง 100%', currentStockMultiplier: 2.8, popularity: 'high' },
    { name: 'ผงชาไทย', categoryId: categories[3].id, unit: 'กิโลกรัม', minimumStock: 1.5, description: 'ผงชาไทยแท้', currentStockMultiplier: 1.1, popularity: 'medium' },
    { name: 'ผงชาดำ (Black Tea)', categoryId: categories[3].id, unit: 'กิโลกรัม', minimumStock: 1, description: 'ผงชาดำ Ceylon', currentStockMultiplier: 3, popularity: 'low' },

    // ท็อปปิ้ง
    { name: 'มาร์ชเมลโล่', categoryId: categories[4].id, unit: 'ถุง', minimumStock: 8, description: 'มาร์ชเมลโล่ขนาดเล็ก 500g', currentStockMultiplier: 3.5, popularity: 'medium' },
    { name: 'ช็อกโกแลตชิพ', categoryId: categories[4].id, unit: 'ถุง', minimumStock: 5, description: 'ช็อกโกแลตชิพ 500g', currentStockMultiplier: 0.9, popularity: 'medium' },
    { name: 'คุกกี้โอรีโอ้', categoryId: categories[4].id, unit: 'แพ็ค', minimumStock: 6, description: 'คุกกี้โอรีโอ้บด', currentStockMultiplier: 2.3, popularity: 'high' },
    { name: 'เพิร์ลไข่มุก', categoryId: categories[4].id, unit: 'กิโลกรัม', minimumStock: 3, description: 'ไข่มุกสำเร็จรูป', currentStockMultiplier: 4, popularity: 'low' },
    { name: 'วิปครีมสด', categoryId: categories[4].id, unit: 'กระป๋อง', minimumStock: 4, description: 'วิปครีมสดพร้อมใช้', currentStockMultiplier: 1.2, popularity: 'medium' },

    // บรรจุภัณฑ์ (Very Popular - ใช้มาก)
    { name: 'แก้วพลาสติก 16 oz', categoryId: categories[5].id, unit: 'ใบ', minimumStock: 200, description: 'แก้วพลาสติกใส 16 ออนซ์', currentStockMultiplier: 1.8, popularity: 'very_high' },
    { name: 'แก้วพลาสติก 22 oz', categoryId: categories[5].id, unit: 'ใบ', minimumStock: 150, description: 'แก้วพลาสติกใส 22 ออนซ์', currentStockMultiplier: 2.5, popularity: 'very_high' },
    { name: 'ฝาโดม', categoryId: categories[5].id, unit: 'ใบ', minimumStock: 250, description: 'ฝาโดมพลาสติกใส', currentStockMultiplier: 1.4, popularity: 'very_high' },
    { name: 'หลอดพลาสติก', categoryId: categories[5].id, unit: 'แพ็ค', minimumStock: 15, description: 'หลอดพลาสติก 100 ชิ้น/แพ็ค', currentStockMultiplier: 0.8, popularity: 'very_high' },
    { name: 'แก้วกระดาษ Hot Cup 12 oz', categoryId: categories[5].id, unit: 'ใบ', minimumStock: 100, description: 'แก้วกระดาษสำหรับเครื่องดื่มร้อน', currentStockMultiplier: 3.2, popularity: 'high' },

    // วัตถุดิบอื่นๆ
    { name: 'น้ำตาลทราย', categoryId: categories[6].id, unit: 'กิโลกรัม', minimumStock: 15, description: 'น้ำตาลทรายขาว', currentStockMultiplier: 3.8, popularity: 'very_high' },
    { name: 'น้ำตาลทรายแดง', categoryId: categories[6].id, unit: 'กิโลกรัม', minimumStock: 5, description: 'น้ำตาลทรายแดง', currentStockMultiplier: 0, popularity: 'low' },
    { name: 'น้ำแข็ง', categoryId: categories[6].id, unit: 'ถุง', minimumStock: 25, description: 'น้ำแข็งหลอด 5 กก./ถุง', currentStockMultiplier: 2.1, popularity: 'very_high' },
    { name: 'น้ำเปล่า', categoryId: categories[6].id, unit: 'แพ็ค', minimumStock: 10, description: 'น้ำดื่ม 12x600ml', currentStockMultiplier: 4.5, popularity: 'medium' },

    // เครื่องดื่มพร้อมดื่ม
    { name: 'น้ำส้มคั้น', categoryId: categories[7].id, unit: 'ลิตร', minimumStock: 5, description: 'น้ำส้มคั้นสด 100%', currentStockMultiplier: 3.4, popularity: 'medium' },
    { name: 'น้ำผลไม้รวม', categoryId: categories[7].id, unit: 'ลิตร', minimumStock: 5, description: 'น้ำผลไม้รวมเขตร้อน', currentStockMultiplier: 2.6, popularity: 'low' }
  ]

  const products = []
  for (const data of productData) {
    const product = await prisma.product.create({
      data: {
        name: data.name,
        categoryId: data.categoryId,
        unit: data.unit,
        minimumStock: data.minimumStock,
        description: data.description,
        createdBy: owner.id,
        active: true
      }
    })
    products.push({ ...product, popularity: data.popularity, currentStockMultiplier: data.currentStockMultiplier })
  }

  console.log(`✅ Created ${products.length} products`)
  console.log('')

  // Create 90 days of realistic stock history
  console.log('📊 Creating 90 days of realistic stock history...')
  console.log('   This includes:')
  console.log('   - Weekday vs Weekend patterns')
  console.log('   - Popular items usage patterns')
  console.log('   - Random refill events')
  console.log('   - Seasonal variations')
  console.log('')

  const stockLogs = []
  const today = new Date()

  for (let dayOffset = 89; dayOffset >= 0; dayOffset--) {
    const date = new Date(today)
    date.setDate(date.getDate() - dayOffset)
    const dateString = date.toISOString().split('T')[0]
    const dayOfWeek = date.getDay() // 0 = Sunday, 6 = Saturday
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
    const isToday = dayOffset === 0

    // Random user who updated
    const randomUser = activeUsers[Math.floor(Math.random() * activeUsers.length)]

    for (const product of products) {
      // Base calculation
      const baseStock = product.minimumStock * product.currentStockMultiplier

      // Usage rate based on popularity and day
      let usageRate = 0

      switch (product.popularity) {
        case 'very_high':
          usageRate = isWeekend ? 0.08 : 0.15 // 15% per day on weekdays, 8% on weekends
          break
        case 'high':
          usageRate = isWeekend ? 0.05 : 0.10
          break
        case 'medium':
          usageRate = isWeekend ? 0.03 : 0.07
          break
        case 'low':
          usageRate = isWeekend ? 0.02 : 0.04
          break
      }

      // Calculate cumulative usage
      let quantity = baseStock

      // Simulate gradual decrease over 90 days
      const daysFromStart = 89 - dayOffset
      const totalUsed = baseStock * usageRate * daysFromStart
      quantity = baseStock - totalUsed

      // Random refill events (every 2-3 weeks for popular items)
      const isRefillDay = Math.random() < 0.04 && daysFromStart > 7 // 4% chance per day
      if (isRefillDay && quantity < product.minimumStock * 2) {
        quantity += product.minimumStock * 4 // Refill to 4x minimum
      }

      // Add random daily variation (-10% to +5%)
      const variation = (Math.random() * 0.15 - 0.10) * product.minimumStock
      quantity += variation

      // Ensure non-negative
      quantity = Math.max(0, quantity)

      // Round to 2 decimals for realistic data
      quantity = Math.round(quantity * 100) / 100

      // Special handling for today's data to ensure variety
      if (isToday) {
        // Make sure we have the target stock level
        quantity = product.minimumStock * product.currentStockMultiplier
        quantity = Math.round(quantity * 100) / 100
      }

      // Add note logic
      let note = ''
      if (isRefillDay) {
        note = 'รับของใหม่จากซัพพลายเออร์'
      } else if (isToday) {
        note = 'อัพเดทล่าสุด'
      } else if (Math.random() < 0.05) {
        note = getRandomNote()
      }

      stockLogs.push({
        productId: product.id,
        date: dateString,
        quantityRemaining: quantity,
        createdBy: randomUser.id,
        notes: note
      })
    }

    // Create logs in batches every 10 days to avoid timeout
    if ((89 - dayOffset) % 10 === 0 || dayOffset === 0) {
      console.log(`   ⏳ Progress: ${89 - dayOffset + 1}/90 days - Creating batch...`)
      await prisma.stockLog.createMany({
        data: stockLogs
      })
      stockLogs.length = 0 // Clear array
    }
  }

  // Create any remaining logs
  if (stockLogs.length > 0) {
    await prisma.stockLog.createMany({
      data: stockLogs
    })
  }

  const totalStockLogs = 90 * products.length
  console.log('')
  console.log(`✅ Created ${totalStockLogs} stock log entries (90 days × ${products.length} products)`)
  console.log('')

  // Calculate and show statistics
  const okProducts = products.filter(p => {
    const current = p.minimumStock * p.currentStockMultiplier
    return current > p.minimumStock
  }).length

  const lowStockProducts = products.filter(p => {
    const current = p.minimumStock * p.currentStockMultiplier
    return current > 0 && current <= p.minimumStock
  }).length

  const outOfStockProducts = products.filter(p => p.currentStockMultiplier === 0).length

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('✨ DATABASE SEEDING COMPLETED SUCCESSFULLY!')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('')
  console.log('🔐 DEMO ACCOUNTS:')
  console.log('   👔 Owner: demo-owner / password123 (สมชาย ใจดี)')
  console.log('   👨 Staff: demo-staff / password123 (สมหญิง รักงาน)')
  console.log('   👨 Staff: staff-somchai / password123 (สมชาติ ขยัน)')
  console.log('   👩 Staff: staff-malee / password123 (มาลี ซื่อสัตย์)')
  console.log('   👩 Staff: staff-nok / password123 (นก สดใส)')
  console.log('')
  console.log('📊 SUMMARY:')
  console.log(`   - ${allUsers.length} users (${activeUsers.length} active, ${allUsers.length - activeUsers.length} inactive)`)
  console.log(`   - ${categories.length} categories`)
  console.log(`   - ${products.length} products`)
  console.log(`   - ${totalStockLogs} stock logs (90 days history)`)
  console.log('')
  console.log('📈 STOCK STATUS:')
  console.log(`   ✅ OK (ปกติ): ${okProducts} products`)
  console.log(`   ⚠️  LOW STOCK (ใกล้หมด): ${lowStockProducts} products`)
  console.log(`   ❌ OUT OF STOCK (หมดแล้ว): ${outOfStockProducts} products`)
  console.log('')
  console.log('🎯 FEATURES READY FOR TESTING:')
  console.log('   ✓ Dashboard with real-time data')
  console.log('   ✓ Stock alerts (low stock & out of stock)')
  console.log('   ✓ 90 days usage history for analytics')
  console.log('   ✓ Multiple staff members for testing')
  console.log('   ✓ Weekly/Monthly report data')
  console.log('   ✓ Realistic usage patterns')
  console.log('   ✓ Refill event tracking')
  console.log('')
  console.log('🚀 Ready to test all features!')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding data:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
