# Use official Node image as the base
FROM node:22-alpine

# Set working directory inside the container
WORKDIR /src

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install --omit=dev

# Copy the rest of the app
COPY . .

# Expose the port your app runs on
EXPOSE 3000

# Default command to start your app
CMD ["npm", "start"]
