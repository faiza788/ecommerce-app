# Docker Deployment to Cloud Servers - Complete Guide

## Option 1: DigitalOcean (EASIEST - Recommended for Beginners)

### Step 1: Create DigitalOcean Account
1. Sign up at https://www.digitalocean.com
2. Add payment method (Free $200 credit for 30 days)

### Step 2: Create a Droplet
1. Click "Create" → "Droplets"
2. Choose:
   - Image: Ubuntu 22.04
   - Size: $4-5/month (512MB RAM is enough for testing)
   - Region: Choose closest to you
3. Click "Create Droplet"
4. Wait 1-2 minutes for it to spin up

### Step 3: Install Docker on Droplet
SSH into your droplet and run:
```bash
# Connect via SSH (use IP from DigitalOcean dashboard)
ssh root@YOUR_DROPLET_IP

# Update system
apt update && apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Install Docker Compose
apt install docker-compose -y

# Verify installation
docker --version
docker-compose --version
```

### Step 4: Push Docker Images to Docker Hub
```bash
# Login to Docker Hub (https://hub.docker.com)
docker login

# Tag your images
docker tag 231614-fswdlab11-backend:latest yourname/ecommerce-backend:latest
docker tag 231614-fswdlab11-frontend:latest yourname/ecommerce-frontend:latest

# Push to Docker Hub
docker push yourname/ecommerce-backend:latest
docker push yourname/ecommerce-frontend:latest
```

### Step 5: Deploy on Droplet
```bash
# On your droplet, create app directory
mkdir ~/ecommerce
cd ~/ecommerce

# Create docker-compose.yml
nano docker-compose.yml
```

Paste this (update with your image names):
```yaml
version: '3.8'

services:
  backend:
    image: yourname/ecommerce-backend:latest
    ports:
      - "5000:5000"
    environment:
      - DATABASE_URL=postgresql://user:password@host/database
      - NODE_ENV=production
    restart: always

  frontend:
    image: yourname/ecommerce-frontend:latest
    ports:
      - "3000:3000"
    restart: always

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - backend
      - frontend
    restart: always
```

### Step 6: Start Containers
```bash
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

**Access your app:**
- Frontend: http://YOUR_DROPLET_IP:3000
- Backend: http://YOUR_DROPLET_IP:5000

---

## Option 2: Railway (EASIEST - Zero Config)

### Step 1: Sign Up
1. Go to https://railway.app
2. Sign up with GitHub

### Step 2: Create New Project
1. Click "New Project"
2. Select "Deploy from GitHub"
3. Connect your GitHub repo

### Step 3: Add Services
Railway auto-detects docker-compose.yml!

1. Click "Add" → "Database" → PostgreSQL (for Neon, skip this)
2. Set environment variables:
   - `DATABASE_URL`: Your Neon connection string
   - `NODE_ENV`: production

### Step 4: Deploy
Railway auto-deploys on every git push!

**Your app will be live at:** `https://yourproject-prod.up.railway.app`

---

## Option 3: AWS (Most Scalable)

### Step 1: Create AWS Account
1. Sign up at https://aws.amazon.com
2. Add payment method (Free tier available)

### Step 2: Push to ECR (Elastic Container Registry)
```bash
# Create ECR repository
aws ecr create-repository --repository-name ecommerce-backend --region us-east-1

# Login to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com

# Tag images
docker tag 231614-fswdlab11-backend:latest YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/ecommerce-backend:latest

# Push to ECR
docker push YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/ecommerce-backend:latest
```

### Step 3: Use ECS Fargate
1. Go to AWS ECS Console
2. Create Cluster → "Networking only" (Fargate)
3. Create Task Definition (use pushed images)
4. Create Service (run tasks)

---

## Option 4: Heroku (Simple but Paid)

### Step 1: Create Heroku Account
1. Sign up at https://www.heroku.com
2. Install Heroku CLI

### Step 2: Login and Create App
```bash
heroku login
heroku create your-app-name
```

### Step 3: Push Docker Image
```bash
heroku container:push web
heroku container:release web
```

---

## Option 5: Render.com (Easy & Free)

### Step 1: Sign Up
https://render.com - Sign up with GitHub

### Step 2: Create Web Service
1. Click "New" → "Web Service"
2. Connect GitHub repository
3. Set:
   - Build Command: `docker-compose build`
   - Start Command: `docker-compose up`
   - Environment Variables: DATABASE_URL, etc.

### Step 3: Deploy
Click "Create Web Service" - auto deploys!

---

## RECOMMENDED QUICK START: Railway

**Easiest path for your project:**

1. **Push code to GitHub**
```bash
git init
git add .
git commit -m "Add Docker setup"
git push origin main
```

2. **Go to railway.app**
   - Connect GitHub
   - Select your repo
   - Railway reads docker-compose.yml automatically!

3. **Set Environment Variables**
   - DATABASE_URL: Your Neon connection string
   - NODE_ENV: production

4. **Done!** Your app deploys automatically

**Your URLs:**
- Frontend: `https://yourproject-prod.up.railway.app`
- Backend: `https://yourproject-prod.up.railway.app/api`

---

## Cost Comparison

| Provider | Cost | Ease |
|----------|------|------|
| **DigitalOcean** | $4-6/month | ⭐⭐⭐ |
| **Railway** | $5/month | ⭐⭐⭐⭐⭐ (Easiest!) |
| **Render** | Free + paid | ⭐⭐⭐⭐ |
| **Heroku** | $7/month | ⭐⭐⭐ |
| **AWS** | Variable | ⭐⭐ |

---

## Production Checklist

Before deploying:

- [ ] Set `NODE_ENV=production` in backend
- [ ] Update frontend API URLs to match backend domain
- [ ] Configure CORS for your domain
- [ ] Set up SSL/HTTPS (all providers support it)
- [ ] Database backup configured
- [ ] Error logging enabled
- [ ] Environment variables secured

---

## Useful Commands for Any Cloud Server

```bash
# SSH into server
ssh root@YOUR_SERVER_IP

# View running containers
docker-compose ps

# View logs
docker-compose logs backend
docker-compose logs frontend

# Update and restart
docker-compose pull
docker-compose up -d

# Stop all containers
docker-compose down

# Remove old images
docker system prune -a
```

---

## Next Steps

1. **Choose a provider** (I recommend Railway for simplicity)
2. **Push code to GitHub**
3. **Connect GitHub to provider**
4. **Set environment variables**
5. **Deploy!**

Questions? Ask for specific provider setup!
