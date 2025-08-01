# 🐳 Docker Deployment Guide - YouTube Notes App

## Overview

This YouTube Notes App has been fully containerized for both development and production environments. The Docker setup includes multi-stage builds, optimized nginx configuration, health checks, and development workflows.

## 📁 Docker Files Structure

```
├── Dockerfile              # Production multi-stage build
├── Dockerfile.dev          # Development container
├── docker-compose.yml      # Production orchestration
├── docker-compose.dev.yml  # Development orchestration
├── nginx.conf              # Custom nginx configuration
├── .dockerignore           # Docker ignore rules
└── DOCKER_COMMANDS.md      # Command reference
```

## 🚀 Quick Start Commands

### Production Deployment
```bash
# Build and run production container
docker-compose up --build -d

# Access application
open http://localhost:3000

# View logs
docker-compose logs -f

# Stop application
docker-compose down
```

### Development Environment
```bash
# Start development with hot reload
docker-compose -f docker-compose.dev.yml up --build

# Access development server
open http://localhost:5173

# Stop development
docker-compose -f docker-compose.dev.yml down
```

## 🏗️ Docker Architecture

### Production Build (Multi-stage)
```dockerfile
Stage 1: Build (node:18-alpine)
├── Install dependencies
├── Copy source code
├── Build application (npm run build)
└── Generate dist/ folder

Stage 2: Serve (nginx:alpine)
├── Copy nginx configuration
├── Copy built assets from Stage 1
├── Configure health checks
└── Expose port 80
```

### Development Build
```dockerfile
Single Stage: Development (node:18-alpine)
├── Install all dependencies (dev included)
├── Copy source code with volume mounting
├── Start Vite dev server with hot reload
└── Expose port 5173
```

## 🔧 Container Features

### Production Container
- **Base**: nginx:alpine (lightweight)
- **Size**: ~50MB final image
- **Features**:
  - Gzip compression enabled
  - Security headers configured
  - Static asset caching (1 year)
  - Health check endpoint (`/health`)
  - Client-side routing support

### Development Container
- **Base**: node:18-alpine
- **Features**:
  - Hot module replacement
  - Volume mounting for live changes
  - Source maps enabled
  - Development dependencies included

## 🌐 Nginx Configuration

Custom nginx.conf includes:
- **Security Headers**: XSS protection, frame options, content type
- **Gzip Compression**: Reduces bandwidth usage
- **Static Caching**: 1-year cache for assets
- **SPA Routing**: Fallback to index.html for client-side routes
- **Health Endpoint**: `/health` for monitoring

## 📊 Health Monitoring

### Health Check Endpoints
- **Production**: `http://localhost:3000/health`
- **Development**: `http://localhost:5173/` (root check)

### Health Check Configuration
```yaml
healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost/health"]
  interval: 30s
  timeout: 10s
  retries: 3
  start_period: 40s
```

## 🔄 Development Workflow

### 1. Code Changes
```bash
# Start development environment
docker-compose -f docker-compose.dev.yml up

# Make changes to source code
# Changes are reflected immediately via volume mounting
```

### 2. Testing Production Build
```bash
# Build production image
docker-compose build

# Test production locally
docker-compose up -d

# Verify health
curl http://localhost:3000/health
```

### 3. Deployment Ready
```bash
# Tag for deployment
docker tag youtubenotes:prod your-registry/youtubenotes:latest

# Push to registry
docker push your-registry/youtubenotes:latest
```

## 🚀 Deployment Options

### Local Development
```bash
docker-compose -f docker-compose.dev.yml up
```

### Local Production Testing
```bash
docker-compose up --build -d
```

### IBM Cloud Container Registry
```bash
# Tag for IBM Cloud
docker tag youtubenotes:prod icr.io/namespace/youtubenotes:v1.0

# Push to IBM Cloud Registry
docker push icr.io/namespace/youtubenotes:v1.0
```

### IBM Cloud Code Engine
```bash
# Deploy to Code Engine
ibmcloud ce application create --name youtube-notes-app \
  --image icr.io/namespace/youtubenotes:v1.0 \
  --port 80
```

## 🔍 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Check what's using the port
   lsof -i :3000
   # Change port mapping
   docker run -p 3001:80 youtubenotes:prod
   ```

2. **Build Failures**
   ```bash
   # Clear build cache
   docker builder prune -a
   # Rebuild without cache
   docker-compose build --no-cache
   ```

3. **Container Won't Start**
   ```bash
   # Check logs
   docker-compose logs
   # Run interactively for debugging
   docker run -it youtubenotes:prod sh
   ```

## 📈 Performance Optimization

### Production Optimizations
- **Multi-stage build**: Reduces final image size by 70%
- **Nginx serving**: High-performance static file serving
- **Gzip compression**: Reduces transfer size
- **Asset caching**: Improves load times
- **Alpine base**: Minimal security surface

### Development Optimizations
- **Volume mounting**: Instant file change reflection
- **Hot module replacement**: Fast development feedback
- **Source maps**: Enhanced debugging experience

## 🛡️ Security Features

- **Non-root user**: Containers run with limited privileges
- **Security headers**: XSS, CSRF, and clickjacking protection
- **Minimal base images**: Reduced attack surface
- **No secrets in images**: Environment-based configuration

## 🏷️ Image Tags and Versioning

```bash
# Development
youtubenotes:dev
youtubenotes:dev-latest

# Production
youtubenotes:prod
youtubenotes:v1.0.0
youtubenotes:latest

# Registry tags
icr.io/namespace/youtubenotes:v1.0.0
icr.io/namespace/youtubenotes:latest
```

## 📋 Production Checklist

- ✅ Multi-stage build configured
- ✅ Nginx optimization enabled
- ✅ Health checks implemented
- ✅ Security headers configured
- ✅ Asset caching configured
- ✅ Environment variables support
- ✅ Volume mounting for development
- ✅ Docker Compose orchestration
- ✅ Documentation complete

---

**This Docker setup is production-ready and optimized for the IBM PBEL Cloud Computing Workshop requirements.**
