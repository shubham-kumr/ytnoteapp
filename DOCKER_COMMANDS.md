# Docker Commands Reference

## Production Commands

### Build and Run Production Container
```bash
# Using Docker Compose (Recommended)
docker-compose up --build -d

# Using Docker directly
docker build -t youtube-notes-app:prod .
docker run -d -p 3000:80 --name youtube-notes-app youtube-notes-app:prod
```

### Access Production App
- Open browser: `http://localhost:3000`

## Development Commands

### Build and Run Development Container
```bash
# Using Docker Compose (Recommended)
docker-compose -f docker-compose.dev.yml up --build

# Using Docker directly
docker build -f Dockerfile.dev -t youtube-notes-app:dev .
docker run -p 5173:5173 -v $(pwd):/app -v /app/node_modules youtube-notes-app:dev
```

### Access Development App
- Open browser: `http://localhost:5173`

## Management Commands

### Container Management
```bash
# View running containers
docker ps

# View all containers
docker ps -a

# Stop containers
docker-compose down
docker-compose -f docker-compose.dev.yml down

# View logs
docker logs youtube-notes-app-prod
docker logs youtube-notes-app-dev

# Execute commands in container
docker exec -it youtube-notes-app-prod sh
docker exec -it youtube-notes-app-dev sh
```

### Image Management
```bash
# List images
docker images

# Remove images
docker rmi youtube-notes-app:prod
docker rmi youtube-notes-app:dev

# Remove all unused images
docker image prune -a
```

### System Cleanup
```bash
# Remove all stopped containers, unused networks, images, and build cache
docker system prune -a --volumes

# Remove only unused containers and networks
docker system prune
```

## Health Checks

### Production Health Check
```bash
curl http://localhost:3000/health
```

### Development Health Check
```bash
curl http://localhost:5173/
```

## Build Optimization Tips

### Production Build
- Multi-stage build reduces final image size
- Nginx serves static files efficiently
- Gzip compression enabled
- Security headers included
- Health check endpoint available

### Development Build
- Hot reload enabled with volume mounting
- All dev dependencies included
- Source maps available for debugging
- Live code changes reflected immediately
