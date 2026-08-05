import { CollectionConfig } from 'payload/types';

const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'slug',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'titleKey',
      type: 'text',
      required: true,
    },
    {
      name: 'descKey',
      type: 'text',
      required: true,
    },
    {
      name: 'img',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'benefits',
      type: 'array',
      fields: [{ name: 'text', type: 'text' }],
    },
    {
      name: 'content',
      type: 'group',
      fields: [
        {
          name: 'tagline',
          type: 'group',
          fields: [
            { name: 'en', type: 'text' },
            { name: 'fr', type: 'text' },
          ],
        },
        {
          name: 'overview',
          type: 'group',
          fields: [
            { name: 'en', type: 'textarea' },
            { name: 'fr', type: 'textarea' },
          ],
        },
        {
          name: 'whatYouGet',
          type: 'group',
          fields: [
            {
              name: 'en',
              type: 'array',
              fields: [{ name: 's', type: 'text' }],
            },
            {
              name: 'fr',
              type: 'array',
              fields: [{ name: 's', type: 'text' }],
            },
          ],
        },
        {
          name: 'process',
          type: 'array',
          fields: [
            {
              name: 'title',
              type: 'group',
              fields: [
                { name: 'en', type: 'text' },
                { name: 'fr', type: 'text' },
              ],
            },
            {
              name: 'desc',
              type: 'group',
              fields: [
                { name: 'en', type: 'textarea' },
                { name: 'fr', type: 'textarea' },
              ],
            },
          ],
        },
        {
          name: 'techStack',
          type: 'array',
          fields: [{ name: 'tech', type: 'text' }],
          required: false,
        },
        {
          name: 'faqs',
          type: 'array',
          fields: [
            {
              name: 'q',
              type: 'group',
              fields: [
                { name: 'en', type: 'text' },
                { name: 'fr', type: 'text' },
              ],
            },
            {
              name: 'a',
              type: 'group',
              fields: [
                { name: 'en', type: 'textarea' },
                { name: 'fr', type: 'textarea' },
              ],
            },
          ],
          required: false,
        },
      ],
    },
  ],
};

export default Services;
