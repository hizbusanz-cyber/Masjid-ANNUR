import type { CollectionConfig } from 'payload'

import { isAdminOrEditor, publishedOnly } from '../lib/access'

const phoneValidator = (value: unknown) =>
  typeof value === 'string' && /^\+?[0-9\s-]{8,20}$/.test(value)
    ? true
    : 'Gunakan nomor telepon yang valid.'

export const Contacts: CollectionConfig = {
  slug: 'contacts',
  admin: {
    useAsTitle: 'name',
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
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
      validate: phoneValidator,
    },
    {
      name: 'whatsapp',
      type: 'text',
      required: true,
      validate: phoneValidator,
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'donation',
      options: [
        { label: 'Donasi', value: 'donation' },
        { label: 'Umum', value: 'general' },
      ],
    },
    {
      name: 'order',
      type: 'number',
      required: true,
      defaultValue: 0,
    },
  ],
}
