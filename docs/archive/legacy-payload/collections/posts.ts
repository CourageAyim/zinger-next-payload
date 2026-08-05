import { CollectionConfig } from 'payload/types';

const Posts: CollectionConfig = {
  slug: 'posts',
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
      name: 'title',
      type: 'group',
      fields: [
        { name: 'en', type: 'text' },
        { name: 'fr', type: 'text' },
      ],
    },
    {
      name: 'excerpt',
      type: 'group',
      fields: [
        { name: 'en', type: 'text' },
        { name: 'fr', type: 'text' },
      ],
    },
    {
      name: 'date',
      type: 'text',
      required: true,
    },
    {
      name: 'readMin',
      type: 'number',
      required: true,
    },
    {
      name: 'featured',
      type: 'checkbox',
      required: false,
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'News', value: 'news' },
        { label: 'Article', value: 'article' },
      ],
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'News', value: 'News' },
        { label: 'Development', value: 'Development' },
        { label: 'DevOps', value: 'DevOps' },
        { label: 'Design', value: 'Design' },
      ],
      required: true,
    },
    {
      name: 'img',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'body',
      type: 'array',
      fields: [
        {
          name: 'type',
          type: 'select',
          options: [
            { label: 'Paragraph', value: 'p' },
            { label: 'Heading', value: 'h2' },
            { label: 'List', value: 'ul' },
            { label: 'Quote', value: 'quote' },
          ],
          required: true,
        },
        {
          name: 'en',
          type: 'textarea',
          required: true,
        },
        {
          name: 'fr',
          type: 'textarea',
          required: true,
        },
      ],
    },
  ],
};

export default Posts;
