import type { GlobalConfig } from 'payload'

export const CompanyStats: GlobalConfig = {
  slug: 'company-stats',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'stats',
      type: 'array',
      required: true,
      minRows: 3,
      maxRows: 4,
      fields: [
        {
          name: 'icon',
          type: 'text',
          admin: {
            description: 'Lucide icon name (e.g., Briefcase, CalendarClock, Globe2)',
          },
          required: true,
        },
        {
          name: 'value',
          type: 'number',
          required: true,
        },
        {
          name: 'suffix',
          type: 'text',
          defaultValue: '+',
        },
        {
          name: 'label',
          type: 'text',
          required: true,
          localized: true,
        },
      ],
    },
  ],
}
