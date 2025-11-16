FROM node:18

# Install Java for Apache Tika
RUN apt-get update && apt-get install -y default-jre

# Create working directory
WORKDIR /app

# Copy package.json first for caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Ensure uploads directory exists
RUN mkdir -p /app/uploads

# Expose backend port
EXPOSE 4000

# Environment variable for uploads inside docker
ENV UPLOAD_DIR=/app/uploads

# Run server
CMD ["node", "src/index.js"]
