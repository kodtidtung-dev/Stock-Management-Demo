// src/lib/prisma.ts
import { PrismaClient, Prisma } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Use override URL if available (for production with connection pooling)
const databaseUrl = process.env.DATABASE_URL_OVERRIDE || process.env.DATABASE_URL

// Build Prisma client options but only include datasources when a URL is defined.
const prismaOptions: Prisma.PrismaClientOptions = {
  // Optimize for Vercel/Serverless
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error']
}

if (databaseUrl) {
  prismaOptions.datasources = { db: { url: databaseUrl } }
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient(prismaOptions)

// Prevent hot reload from creating new instances
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma