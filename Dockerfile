# Base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the project
COPY . .

# Build Next.js app
RUN npm run dev

# Expose Next.js port
EXPOSE 3000

# Start production server
CMD ["npm", "run", "start"]
