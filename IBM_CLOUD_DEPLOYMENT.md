# IBM Cloud Deployment Guide - YouTube Notes App

This guide walks you through deploying the YouTube Notes App to IBM Cloud using Container Registry and Code Engine.

## Prerequisites

- IBM Cloud CLI installed ✅
- Container Registry plugin installed ✅
- Code Engine plugin installed ✅
- Docker/Podman for building images ✅

## Step 1: Login to IBM Cloud

```bash
# Login to IBM Cloud
ibmcloud login

# Target your resource group (replace with your resource group)
ibmcloud target -g default

# Target Chennai region (or your preferred region)
ibmcloud target -r in-che
```

## Step 2: Setup Container Registry

```bash
# Create a namespace in Container Registry (replace 'your-namespace' with unique name)
ibmcloud cr namespace-add youtubenotes-namespace

# List namespaces to verify
ibmcloud cr namespace-list

# Login Docker/Podman to IBM Container Registry
ibmcloud cr login
```

## Step 3: Build and Push Docker Image

```bash
# Build the production image with IBM Cloud registry tag
podman build -t in.icr.io/youtubenotes-namespace/youtubenotes:latest -f Dockerfile .

# Or if using Docker
# docker build -t in.icr.io/youtubenotes-namespace/youtubenotes:latest -f Dockerfile .

# Push image to IBM Container Registry
podman push in.icr.io/youtubenotes-namespace/youtubenotes:latest

# Or if using Docker
# docker push in.icr.io/youtubenotes-namespace/youtubenotes:latest

# Verify image is pushed
ibmcloud cr image-list
```

## Step 4: Deploy to Code Engine

```bash
# Create a Code Engine project
ibmcloud ce project create --name youtubenotes-project

# Target the project
ibmcloud ce project target --name youtubenotes-project

# Create application from container image
ibmcloud ce application create \
  --name youtubenotes-app \
  --image in.icr.io/youtubenotes-namespace/youtubenotes:latest \
  --port 80 \
  --min-scale 1 \
  --max-scale 5 \
  --cpu 0.25 \
  --memory 0.5Gi \
  --registry-secret icr-secret

# Check application status
ibmcloud ce application get --name youtubenotes-app

# Get application URL
ibmcloud ce application get --name youtubenotes-app --output url
```

## Step 5: Configure Auto-scaling (Optional)

```bash
# Update scaling configuration
ibmcloud ce application update \
  --name youtubenotes-app \
  --min-scale 0 \
  --max-scale 10 \
  --scale-down-delay 300s \
  --concurrency 100
```

## Step 6: Setup Custom Domain (Optional)

```bash
# Create domain mapping (replace with your domain)
ibmcloud ce domainmapping create \
  --name youtubenotes-domain \
  --domain youtubenotes.yourdomain.com \
  --target youtubenotes-app
```

## Monitoring and Management

### View Application Logs
```bash
ibmcloud ce application logs --name youtubenotes-app
```

### View Application Events
```bash
ibmcloud ce application events --name youtubenotes-app
```

### Update Application
```bash
# After pushing new image version
ibmcloud ce application update \
  --name youtubenotes-app \
  --image in.icr.io/youtubenotes-namespace/youtubenotes:v2
```

### Delete Resources (Cleanup)
```bash
# Delete application
ibmcloud ce application delete --name youtubenotes-app

# Delete project
ibmcloud ce project delete --name youtubenotes-project

# Delete container images
ibmcloud cr image-rm in.icr.io/youtubenotes-namespace/youtubenotes:latest
```

## Environment Variables (If Needed)

If your app requires environment variables:

```bash
ibmcloud ce application create \
  --name youtubenotes-app \
  --image in.icr.io/youtubenotes-namespace/youtubenotes:latest \
  --env NODE_ENV=production \
  --env PORT=80
```

## Security Considerations

1. **Image Scanning**: IBM Container Registry automatically scans for vulnerabilities
2. **Network Policies**: Code Engine provides built-in security
3. **Secrets Management**: Use Code Engine secrets for sensitive data
4. **HTTPS**: Automatic HTTPS termination provided

## Cost Optimization

- **Free Tier**: Code Engine provides generous free tier
- **Auto-scaling**: App scales to zero when not in use
- **Resource Limits**: Configure appropriate CPU/memory limits

## Troubleshooting

### Common Issues:

1. **Image Pull Errors**: Ensure registry secret is properly configured
2. **Port Configuration**: Make sure port 80 is exposed in your application
3. **Memory Issues**: Increase memory allocation if needed
4. **Timeout Issues**: Adjust request timeout settings

### Debug Commands:
```bash
# Check project status
ibmcloud ce project current

# List all applications
ibmcloud ce application list

# Describe application details
ibmcloud ce application get --name youtubenotes-app --output yaml
```

## Next Steps

1. Configure monitoring and alerting
2. Setup CI/CD pipeline with IBM Cloud DevOps
3. Implement blue-green deployments
4. Add custom domain and SSL certificate
5. Configure backup and disaster recovery

## Support

- IBM Cloud Documentation: https://cloud.ibm.com/docs
- Code Engine Documentation: https://cloud.ibm.com/docs/codeengine
- Container Registry Documentation: https://cloud.ibm.com/docs/Registry
