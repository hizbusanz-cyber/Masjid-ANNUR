import type { GlobalConfig } from 'payload'

import { isAdminOrEditor, publishedOnly } from '../lib/access'

export const MosqueProfile: GlobalConfig = {
  slug: 'mosque-profile',
  label: 'Profil Masjid',
  access: {
    read: publishedOnly,
    update: isAdminOrEditor,
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'history',
      type: 'richText',
      required: true,
    },
    {
      name: 'vision',
      type: 'richText',
      required: true,
    },
    {
      name: 'mission',
      type: 'richText',
      required: true,
    },
  ],
}
