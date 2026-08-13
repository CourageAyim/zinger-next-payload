import type { GlobalConfig } from 'payload'

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'hero',
      type: 'group',
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'Our Story',
        },
        {
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'A senior engineering team you can actually talk to.',
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true,
          required: true,
          defaultValue: 'We started Zinger Systems because we wanted to prove that dynamic software products could be shipped predictably, cleanly, and with senior developers only.',
        },
      ],
    },
    {
      name: 'story',
      type: 'group',
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'How We Work',
        },
        {
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'Built by engineers, for engineering-driven teams.',
        },
        {
          name: 'paragraphs',
          type: 'array',
          required: true,
          fields: [
            {
              name: 'paragraph',
              type: 'textarea',
              localized: true,
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'pillars',
      type: 'array',
      minRows: 3,
      maxRows: 3,
      required: true,
      fields: [
        {
          name: 'icon',
          type: 'text',
          admin: {
            description: 'Lucide icon name (e.g. Target, Eye, Heart)',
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
    {
      name: 'achievements',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'icon',
          type: 'text',
          admin: {
            description: 'Lucide icon name (e.g. Award, ShieldCheck, Sparkles, Users)',
          },
          required: true,
        },
        {
          name: 'label',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
