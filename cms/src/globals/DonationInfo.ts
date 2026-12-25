import type { GlobalConfig } from 'payload'

import { isAdminOrEditor, publishedOnly } from '../lib/access'

export const DonationInfo: GlobalConfig = {
  slug: 'donation-info',
  label: 'Informasi Donasi',
  access: {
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
      defaultValue: 'Ingin berdonasi?',
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
    },
    {
      name: 'enabled',
      type: 'checkbox',
      required: true,
      defaultValue: true,
    },
    {
      name: 'contacts',
      type: 'relationship',
      relationTo: 'contacts',
      hasMany: true,
    },
  ],
}
