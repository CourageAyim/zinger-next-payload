import { buildConfig } from 'payload/config';
import path from 'path';

import Projects from './collections/projects';
import Posts from './collections/posts';
import Services from './collections/services';
import Media from './collections/media';
import Users from './collections/users';

export default buildConfig({
  serverURL: process.env.PAYLOAD_CMS_URL || 'http://localhost:3001',
  mongoURL: process.env.MONGO_URL || undefined,
  secret: process.env.PAYLOAD_SECRET || 'tmpsecret',
  collections: [Projects, Posts, Services, Media, Users],
  admin: {
    user: 'users',
    meta: {
      title: 'Zinger CMS',
    },
  },
  upload: {
    limits: {
      fileSize: 50 * 1024 * 1024,
    },
  },
});
