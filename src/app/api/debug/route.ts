// src/app/api/debug/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const databaseUrl = process.env.DATABASE_URL_OVERRIDE || process.env.DATABASE_URL

  // Test Prisma connection
  let prismaTest: { connected: boolean; error: string | null; provider: string | null } = {
    connected: false,
    error: null,
    provider: null
  }
  try {
    await prisma.$connect()
    // @ts-expect-error - accessing internal Prisma property
    const provider = prisma._engineConfig?.activeProvider || 'unknown'
    prismaTest = { connected: true, error: null, provider }
  } catch (error) {
    prismaTest = {
      connected: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      provider: null
    }
  } finally {
    await prisma.$disconnect()
  }

  return NextResponse.json({
    nodeEnv: process.env.NODE_ENV,
    hasJwtSecret: !!process.env.JWT_SECRET,
    jwtSecretPrefix: process.env.JWT_SECRET?.substring(0, 10),
    hasDatabaseUrl: !!process.env.DATABASE_URL,
    hasDatabaseUrlOverride: !!process.env.DATABASE_URL_OVERRIDE,
    usingOverride: !!process.env.DATABASE_URL_OVERRIDE,
    activeDatabaseUrlPrefix: databaseUrl?.substring(0, 30),
    hasConnectionLimit: databaseUrl?.includes('connection_limit'),
    hasPoolTimeout: databaseUrl?.includes('pool_timeout'),
    prismaTest,
  })
}
