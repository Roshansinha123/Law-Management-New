# Use Node base image
FROM node:22

# Set working directory
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Expose the dev server port
EXPOSE 3800

# Start Vite dev server on 0.0.0.0:3800
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "3800"]
