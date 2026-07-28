import { CollectionConfig } from 'payload/types';

const Media: CollectionConfig = {
  slug: 'media',
  upload: {
    staticDir: 'uploads',
  },
  access: {
    read: () => true,
  },
  fields: [],
};

export default Media;
