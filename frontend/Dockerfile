# ERROR: Wrong base image
FROM node:18-slim

WORKDIR /app
COPY . .
RUN npm install
RUN npm run build

# ERROR: Serving React app incorrectly with Node instead of Nginx
CMD ["npm", "start"]
