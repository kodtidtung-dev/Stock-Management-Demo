#!/bin/bash

# Setup Vercel Environment Variables
# Run this script to automatically configure all environment variables

echo "🚀 Setting up Vercel Environment Variables..."
echo ""

# Read from .env file
if [ ! -f .env ]; then
    echo "❌ Error: .env file not found"
    exit 1
fi

# Load environment variables
source .env

# Set environment variables in Vercel
echo "📝 Setting DATABASE_URL..."
vercel env add DATABASE_URL production <<< "$DATABASE_URL"
vercel env add DATABASE_URL preview <<< "$DATABASE_URL"

echo "📝 Setting DIRECT_URL..."
vercel env add DIRECT_URL production <<< "$DIRECT_URL"
vercel env add DIRECT_URL preview <<< "$DIRECT_URL"

echo "📝 Setting POSTGRES_URL..."
vercel env add POSTGRES_URL production <<< "$POSTGRES_URL"
vercel env add POSTGRES_URL preview <<< "$POSTGRES_URL"

echo "📝 Setting PRISMA_ACCELERATE_URL..."
vercel env add PRISMA_ACCELERATE_URL production <<< "$PRISMA_ACCELERATE_URL"
vercel env add PRISMA_ACCELERATE_URL preview <<< "$PRISMA_ACCELERATE_URL"

echo "📝 Setting JWT_SECRET..."
vercel env add JWT_SECRET production <<< "$JWT_SECRET"
vercel env add JWT_SECRET preview <<< "$JWT_SECRET"

echo "📝 Setting NODE_ENV..."
vercel env add NODE_ENV production <<< "production"
vercel env add NODE_ENV preview <<< "production"

echo ""
echo "✅ All environment variables have been set!"
echo "🔄 Now run: vercel --prod"
echo ""
