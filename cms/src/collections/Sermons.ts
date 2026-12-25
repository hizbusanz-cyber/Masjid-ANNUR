import type { CollectionConfig } from 'payload'

import { isAdminOrEditor, publishedOnly } from '../lib/access'

export const Sermons: CollectionConfig = {
  slug: 'sermons',
  admin: {
    useAsTitle: 'pasaran',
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
      name: 'pasaran',
      type: 'select',
      required: true,
      unique: true,
      options: [
        { label: "Jum'at Kliwon", value: 'kliwon' },
        { label: "Jum'at Wage", value: 'wage' },
        { label: "Jum'at Legi", value: 'legi' },
        { label: "Jum'at Pahing", value: 'pahing' },
        { label: "Jum'at Pon", value: 'pon' },
      ],
    },
    {
      name: 'speaker',
      type: 'text',
      required: true,
    },
    {
      name: 'order',
      type: 'number',
      required: true,
      defaultValue: 0,
    },
  ],
}
