import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'

export const Projects: CollectionConfig<'projects'> = {
  slug: 'projects',
  labels: {
    singular: 'Project',
    plural: 'Projects',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'featured', 'updatedAt'],
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'client',
      type: 'text',
      localized: true,
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
      localized: true,
    },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'Fintech', value: 'Fintech' },
        { label: 'Healthcare', value: 'Healthcare' },
        { label: 'E-commerce', value: 'E-commerce' },
        { label: 'SaaS', value: 'SaaS' },
      ],
      required: true,
    },
    {
      name: 'technologies',
      type: 'array',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'projectImages',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'websiteURL',
      type: 'text',
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'tagline',
      type: 'text',
      localized: true,
    },
    {
      name: 'summary',
      type: 'group',
      fields: [
        {
          name: 'challenge',
          type: 'textarea',
          localized: true,
          required: true,
        },
        {
          name: 'solution',
          type: 'textarea',
          localized: true,
          required: true,
        },
        {
          name: 'impact',
          type: 'textarea',
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: 'content',
      type: 'group',
      fields: [
        {
          name: 'industry',
          type: 'text',
          localized: true,
        },
        {
          name: 'duration',
          type: 'text',
          localized: true,
        },
        {
          name: 'cost',
          type: 'text',
          localized: true,
        },
        {
          name: 'services',
          type: 'array',
          fields: [
            {
              name: 'service',
              type: 'text',
              required: true,
              localized: true,
            },
          ],
        },
        {
          name: 'overview',
          type: 'textarea',
          localized: true,
        },
        {
          name: 'challenge',
          type: 'textarea',
          localized: true,
        },
        {
          name: 'solution',
          type: 'textarea',
          localized: true,
        },
        {
          name: 'results',
          type: 'array',
          fields: [
            {
              name: 'result',
              type: 'text',
              required: true,
              localized: true,
            },
          ],
        },
        {
          name: 'testimonial',
          type: 'group',
          fields: [
            {
              name: 'quote',
              type: 'textarea',
              localized: true,
            },
            {
              name: 'author',
              type: 'text',
            },
            {
              name: 'role',
              type: 'text',
              localized: true,
            },
          ],
        },
        {
          name: 'metrics',
          type: 'array',
          fields: [
            {
              name: 'value',
              type: 'text',
              required: true,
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
    },
  ],
  versions: {
    drafts: true,
  },
}

