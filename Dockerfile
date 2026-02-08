# Use official Node.js LTS Alpine image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy all source code
COPY . .

# Build TypeScript
RUN npm run build

# Expose service port
EXPOSE 5000

# Use non-root user
USER node

# Start the service
CMD ["node", "dist/server.js"]
