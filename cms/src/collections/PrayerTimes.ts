import type { CollectionConfig } from 'payload'

import { isAdminOrEditor, publishedOnly } from '../lib/access'

export const PrayerTimes: CollectionConfig = {
  slug: 'prayer-times',
  admin: {
    useAsTitle: 'date',
    group: 'Konten',
  },
  access: {
    create: isAdminOrEditor,
    delete: isAdminOrEditor,
    read: publishedOnly,
    update: isAdminOrEditor,
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'date',
      type: 'date',
      required: true,
      unique: true,
    },
    {
      name: 'location',
      type: 'text',
      required: true,
      defaultValue: 'KAB. PACITAN',
    },
    {
      name: 'subuh',
      type: 'text',
      required: true,
      validate: (value: unknown) =>
        typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
          ? true
          : 'Gunakan format HH:MM.',
    },
    {
      name: 'dzuhur',
      type: 'text',
      required: true,
      validate: (value: unknown) =>
        typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
          ? true
          : 'Gunakan format HH:MM.',
    },
    {
      name: 'ashar',
      type: 'text',
      required: true,
      validate: (value: unknown) =>
        typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
          ? true
          : 'Gunakan format HH:MM.',
    },
    {
      name: 'maghrib',
      type: 'text',
      required: true,
      validate: (value: unknown) =>
        typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
          ? true
          : 'Gunakan format HH:MM.',
    },
    {
      name: 'isya',
      type: 'text',
      required: true,
      validate: (value: unknown) =>
        typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
          ? true
          : 'Gunakan format HH:MM.',
    },
  ],
}
