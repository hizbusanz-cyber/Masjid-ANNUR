import type { CollectionConfig } from 'payload'

import { isAdminOrEditor, publishedOnly } from '../lib/access'

export const Albums: CollectionConfig = {
  slug: 'albums',
  admin: {
    useAsTitle: 'title',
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
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'coverImage',
      type: 'relationship',
      relationTo: 'media',
      filterOptions: {
        category: {
          equals: 'masjid',
        },
      },
    },
  ],
}
