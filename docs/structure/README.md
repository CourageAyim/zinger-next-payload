# Project structure

This workspace is being organized into three layers:

- frontend: the Next.js site that renders the public experience
- backend: the Payload CMS admin and API layer
- mongodb: the database that stores content for Payload

## Runtime ports

- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- MongoDB: localhost:27017

## Environment flow

- The frontend reads content from the Payload API at http://localhost:3001
- Payload stores content in MongoDB
