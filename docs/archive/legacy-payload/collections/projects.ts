import { CollectionConfig } from 'payload/types';

const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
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
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'img',
      type: 'upload',
      relationTo: 'media',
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
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text' }],
    },
    {
      name: 'techStack',
      type: 'array',
      fields: [{ name: 'tech', type: 'text' }],
    },
    {
      name: 'serviceSlugs',
      type: 'array',
      fields: [{ name: 'slug', type: 'text' }],
    },
    {
      name: 'tagline',
      type: 'group',
      fields: [
        { name: 'en', type: 'text' },
        { name: 'fr', type: 'text' },
      ],
    },
    {
      name: 'summary',
      type: 'group',
      fields: [
        {
          name: 'challenge',
          type: 'group',
          fields: [
            { name: 'en', type: 'text' },
            { name: 'fr', type: 'text' },
          ],
        },
        {
          name: 'solution',
          type: 'group',
          fields: [
            { name: 'en', type: 'text' },
            { name: 'fr', type: 'text' },
          ],
        },
        {
          name: 'impact',
          type: 'group',
          fields: [
            { name: 'en', type: 'text' },
            { name: 'fr', type: 'text' },
          ],
        },
      ],
    },
    {
      name: 'content',
      type: 'group',
      fields: [
        { name: 'client', type: 'group', fields: [{ name: 'en', type: 'text' }, { name: 'fr', type: 'text' }] },
        { name: 'industry', type: 'group', fields: [{ name: 'en', type: 'text' }, { name: 'fr', type: 'text' }] },
        { name: 'duration', type: 'group', fields: [{ name: 'en', type: 'text' }, { name: 'fr', type: 'text' }] },
        { name: 'cost', type: 'group', fields: [{ name: 'en', type: 'text' }, { name: 'fr', type: 'text' }], required: false },
        { name: 'services', type: 'group', fields: [{ name: 'en', type: 'array', fields: [{ name: 's', type: 'text' }] }, { name: 'fr', type: 'array', fields: [{ name: 's', type: 'text' }] }] },
        { name: 'overview', type: 'group', fields: [{ name: 'en', type: 'textarea' }, { name: 'fr', type: 'textarea' }] },
        { name: 'challenge', type: 'group', fields: [{ name: 'en', type: 'textarea' }, { name: 'fr', type: 'textarea' }] },
        { name: 'solution', type: 'group', fields: [{ name: 'en', type: 'textarea' }, { name: 'fr', type: 'textarea' }] },
        { name: 'results', type: 'group', fields: [{ name: 'en', type: 'array', fields: [{ name: 'r', type: 'text' }] }, { name: 'fr', type: 'array', fields: [{ name: 'r', type: 'text' }] }] },
        {
          name: 'testimonial',
          type: 'group',
          required: false,
          fields: [
            { name: 'quote', type: 'group', fields: [{ name: 'en', type: 'text' }, { name: 'fr', type: 'text' }] },
            { name: 'author', type: 'text' },
            { name: 'role', type: 'group', fields: [{ name: 'en', type: 'text' }, { name: 'fr', type: 'text' }] },
          ],
        },
        { name: 'metrics', type: 'array', fields: [{ name: 'value', type: 'text' }, { name: 'label', type: 'group', fields: [{ name: 'en', type: 'text' }, { name: 'fr', type: 'text' }] }] },
      ],
    },
  ],
};

export default Projects;
