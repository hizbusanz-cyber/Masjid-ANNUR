import type { CollectionConfig } from 'payload'

import { isAdminOrEditor, publishedOnly } from '../lib/access'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    useAsTitle: 'alt',
    group: 'Konten',
  },
  access: {
    create: isAdminOrEditor,
    delete: isAdminOrEditor,
    read: publishedOnly,
    update: isAdminOrEditor,
  },
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/*'],
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'caption',
      type: 'text',
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'masjid',
      options: [
        { label: 'Masjid', value: 'masjid' },
        { label: 'Fasilitas', value: 'fasilitas' },
      ],
    },
    {
      name: 'album',
      type: 'relationship',
      relationTo: 'albums',
    },
  ],
}
