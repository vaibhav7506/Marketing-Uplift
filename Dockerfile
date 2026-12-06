# Use Node.js for building
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the code
COPY . .

# Expose Vite's default port
EXPOSE 5173

# Run Vite with --host to allow external access (Docker needs this)
CMD ["npm", "run", "dev", "--", "--host"]