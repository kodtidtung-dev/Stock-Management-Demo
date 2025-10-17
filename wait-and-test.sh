#!/bin/bash

echo "⏰ Waiting for Vercel deployment to complete..."
echo ""

for i in {1..12}; do
  echo "⏳ Checking deployment status... (attempt $i/12)"

  # Test the debug endpoint
  response=$(curl -s https://stock-management-demo.vercel.app/api/debug)

  if [[ $response == *"hasDatabaseUrl"* ]]; then
    echo "✅ Deployment is live! Testing login..."
    echo ""

    # Test login
    login_response=$(curl -s -X POST https://stock-management-demo.vercel.app/api/auth/login \
      -H "Content-Type: application/json" \
      -d '{"username":"demo-owner","password":"password123"}')

    echo "Response: $login_response"

    if [[ $login_response == *"token"* ]]; then
      echo ""
      echo "🎉 SUCCESS! Login is working!"
      exit 0
    elif [[ $login_response == *"error"* ]]; then
      echo ""
      echo "❌ Still getting error. Waiting for next deployment..."
    fi
  fi

  sleep 15
done

echo ""
echo "⏰ Timeout. Please check Vercel deployment manually."
