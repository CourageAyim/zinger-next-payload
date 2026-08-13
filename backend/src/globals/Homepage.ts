import type { GlobalConfig } from 'payload'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'hero',
      type: 'group',
      fields: [
        {
          name: 'badge',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'Software · DevOps · Digital Solutions',
        },
        {
          name: 'title1',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'We build software that',
        },
        {
          name: 'title2',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'actually ships.',
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true,
          required: true,
          defaultValue: 'Senior engineers. Clear process. Real results. We design, build, and run the systems that move your business forward.',
        },
        {
          name: 'slider',
          type: 'array',
          required: true,
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              required: true,
            },
            {
              name: 'caption',
              type: 'text',
              localized: true,
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'whyChooseUs',
      type: 'group',
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'Why We Exist',
        },
        {
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'Senior engineers. Predictable delivery.',
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true,
          required: true,
          defaultValue: 'We replace the chaos of typical agencies with the discipline of a great in-house team — at a fraction of the cost.',
        },
        {
          name: 'reasons',
          type: 'array',
          minRows: 4,
          maxRows: 4,
          required: true,
          fields: [
            {
              name: 'icon',
              type: 'text',
              admin: {
                description: 'Lucide icon name (e.g. Rocket, Shield, Users, CheckCircle2)',
              },
              required: true,
            },
            {
              name: 'title',
              type: 'text',
              localized: true,
              required: true,
            },
            {
              name: 'description',
              type: 'textarea',
              localized: true,
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'trustStrip',
      type: 'group',
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'Trusted by teams that ship',
        },
        {
          name: 'description',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'From early-stage startups to global enterprises.',
        },
        {
          name: 'logos',
          type: 'array',
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
            },
            {
              name: 'logoImage',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
      ],
    },
  ],
}
