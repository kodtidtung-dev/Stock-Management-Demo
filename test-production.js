// Test script to verify production login functionality
// Usage: node test-production.js https://your-app.vercel.app

async function testProduction() {
  const VERCEL_URL = process.argv[2] || 'https://your-app.vercel.app';
  
  console.log('🧪 Testing Production Deployment\n');
  console.log(`Target URL: ${VERCEL_URL}\n`);

  // Test 1: Check debug endpoint
  console.log('1️⃣ Testing /api/debug endpoint...');
  try {
    const debugRes = await fetch(`${VERCEL_URL}/api/debug`);
    const debugData = await debugRes.json();
    console.log('✅ Debug endpoint response:');
    console.log(JSON.stringify(debugData, null, 2));

    if (!debugData.hasJwtSecret) {
      console.log('❌ ERROR: JWT_SECRET is not set!');
    }
    if (!debugData.hasDatabaseUrl) {
      console.log('❌ ERROR: DATABASE_URL is not set!');
    }
  } catch (error) {
    console.log('❌ Debug endpoint failed:', error.message);
  }

  console.log('\n2️⃣ Testing /api/auth/login endpoint...');
  try {
    const loginRes = await fetch(`${VERCEL_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'demo-owner',
        password: 'password123'
      })
    });

    const loginData = await loginRes.json();
    console.log(`Status: ${loginRes.status}`);
    console.log('Response:', JSON.stringify(loginData, null, 2));

    if (loginRes.ok) {
      console.log('✅ Login successful!');
    } else {
      console.log('❌ Login failed!');
      if (loginData.debug) {
        console.log('\n🔍 Debug info:');
        console.log(JSON.stringify(loginData.debug, null, 2));
      }
    }
  } catch (error) {
    console.log('❌ Login endpoint failed:', error.message);
  }
}

testProduction().catch(console.error);
