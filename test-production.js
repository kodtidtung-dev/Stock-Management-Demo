// Test production deployment
async function testProduction() {
  try {
    console.log('🔐 Testing Production Login...\n')

    const loginRes = await fetch('https://stock-management-demo.vercel.app/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'demo-owner',
        password: 'password123'
      })
    })

    console.log(`Status: ${loginRes.status} ${loginRes.statusText}`)

    const text = await loginRes.text()
    console.log('Response:', text)

    try {
      const data = JSON.parse(text)

      if (data.token) {
        console.log('\n✅ Login Success!')
        console.log(`User: ${data.user.name} (${data.user.role})`)
      } else if (data.error) {
        console.log('\n❌ Login Failed:', data.error)
      }
    } catch (e) {
      console.log('\n❌ Failed to parse response')
    }

  } catch (error) {
    console.error('\n❌ Request failed:', error.message)
  }
}

testProduction()
