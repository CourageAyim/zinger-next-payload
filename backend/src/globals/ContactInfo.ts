import type { GlobalConfig } from 'payload'

export const ContactInfo: GlobalConfig = {
  slug: 'contact-info',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'email',
      type: 'text',
      required: true,
      defaultValue: 'hello@zingersystems.com',
    },
    {
      name: 'phoneDisplay',
      type: 'text',
      required: true,
      defaultValue: '+1 (555) 010-2024',
    },
    {
      name: 'phoneHref',
      type: 'text',
      required: true,
      defaultValue: '+15550102024',
    },
    {
      name: 'whatsappDisplay',
      type: 'text',
      required: true,
      defaultValue: '+1 (555) 010-2024',
    },
    {
      name: 'whatsappNumber',
      type: 'text',
      required: true,
      defaultValue: '15550102024',
    },
    {
      name: 'whatsappMessage',
      type: 'text',
      required: true,
      defaultValue: "Hi Zinger Systems — I'd like to speak with an engineer about a project.",
    },
    {
      name: 'location',
      type: 'text',
      required: true,
      localized: true,
      defaultValue: 'Yaoundé, Cameroon & Remote',
    },
    {
      name: 'responseHours',
      type: 'text',
      required: true,
      localized: true,
      defaultValue: 'Mon – Fri, 9am – 6pm UTC+1',
    },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          options: [
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'Twitter/X', value: 'twitter' },
            { label: 'GitHub', value: 'github' },
          ],
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
