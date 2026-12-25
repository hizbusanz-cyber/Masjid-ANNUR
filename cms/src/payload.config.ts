import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { Albums } from './collections/Albums'
import { Contacts } from './collections/Contacts'
import { Facilities } from './collections/Facilities'
import { Management } from './collections/Management'
import { Media } from './collections/Media'
import { News } from './collections/News'
import { PrayerTimes } from './collections/PrayerTimes'
import { Sermons } from './collections/Sermons'
import { Users } from './collections/Users'
import { siteContentEndpoint } from './endpoints/site-content'
import { DonationInfo } from './globals/DonationInfo'
import { MosqueProfile } from './globals/MosqueProfile'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const isProductionBuild = process.env.NEXT_PHASE === 'phase-production-build'
const databaseUrl =
  process.env.DATABASE_URL ||
  (isProductionBuild ? 'postgresql://build:build@127.0.0.1:5432/build' : undefined)
const payloadSecret =
  process.env.PAYLOAD_SECRET ||
  (isProductionBuild ? 'build-only-secret-at-least-32-characters' : undefined)

if (!databaseUrl) {
  throw new Error('DATABASE_URL is required.')
}

if (!payloadSecret) {
  throw new Error('PAYLOAD_SECRET is required.')
}

const corsOrigins = process.env.CORS_ORIGINS?.split(',')
  .map((origin) => origin.trim())
  .filter(Boolean) ?? []

const blobToken = process.env.BLOB_READ_WRITE_TOKEN

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Albums, News, Facilities, PrayerTimes, Sermons, Contacts, Management],
  globals: [SiteSettings, MosqueProfile, DonationInfo],
  editor: lexicalEditor(),
  secret: payloadSecret,
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL,
  cors: corsOrigins,
  csrf: corsOrigins,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: databaseUrl,
    },
    push: process.env.NODE_ENV !== 'production',
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      collections: {
        media: true,
      },
      enabled: Boolean(blobToken),
      token: blobToken,
    }),
  ],
  endpoints: [siteContentEndpoint],
})
