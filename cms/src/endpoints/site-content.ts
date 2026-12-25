import type { Endpoint } from 'payload'

const toWhatsAppUrl = (phone: string) => {
  const digits = phone.replace(/\D/g, '')
  const international = digits.startsWith('0') ? `62${digits.slice(1)}` : digits
  return `https://wa.me/${international}`
}

export const siteContentEndpoint: Endpoint = {
  path: '/site-content',
  method: 'get',
  handler: async (request) => {
    const payload = request.payload
    const [settings, profile, donation, contacts, facilities, sermons, media] = await Promise.all([
      payload.findGlobal({ slug: 'site-settings', overrideAccess: true }),
      payload.findGlobal({ slug: 'mosque-profile', overrideAccess: true }),
      payload.findGlobal({ slug: 'donation-info', overrideAccess: true }),
      payload.find({
        collection: 'contacts',
        where: { _status: { equals: 'published' } },
        sort: 'order',
        limit: 100,
        overrideAccess: true,
      }),
      payload.find({
        collection: 'facilities',
        where: { _status: { equals: 'published' } },
        sort: 'order',
        limit: 100,
        overrideAccess: true,
      }),
      payload.find({
        collection: 'sermons',
        where: { _status: { equals: 'published' } },
        sort: 'order',
        limit: 100,
        overrideAccess: true,
      }),
      payload.find({
        collection: 'media',
        where: { _status: { equals: 'published' } },
        sort: '-createdAt',
        limit: 100,
        overrideAccess: true,
      }),
    ])

    return Response.json({
      name: settings.siteName,
      address: settings.address,
      mapQuery: settings.mapQuery,
      coordinates: settings.coordinates,
      logo: typeof settings.logo === 'object' ? settings.logo?.url : undefined,
      seo: {
        title: settings.seo?.title,
        description: settings.seo?.description,
        image: typeof settings.seo?.image === 'object' ? settings.seo.image?.url : undefined,
      },
      profile,
      donation,
      contacts: contacts.docs.map((contact) => ({
        name: contact.name,
        phone: contact.phone,
        whatsapp: contact.whatsapp,
        whatsappUrl: toWhatsAppUrl(contact.whatsapp),
        type: contact.type,
      })),
      facilities: facilities.docs.map((facility) => ({
        id: facility.id,
        label: facility.label,
        icon: facility.icon,
        description: facility.description,
      })),
      sermons: sermons.docs.map((sermon) => ({
        pasaran: sermon.pasaran,
        speaker: sermon.speaker,
        order: sermon.order,
      })),
      photos: media.docs.map((photo) => ({
        src: photo.url,
        alt: photo.alt,
        caption: photo.caption,
        category: photo.category,
        width: photo.width,
        height: photo.height,
      })),
    })
  },
}
