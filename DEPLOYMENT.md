# 🚀 Deployment Guide - VideoCall Pro

This guide provides multiple deployment options for your VideoCall Pro application.

## 📋 Prerequisites

- Node.js 18+ installed locally
- Git repository (GitHub recommended)
- Account on your chosen hosting platform

## 🌐 Deployment Options

### 1. 🚄 Railway (Recommended - Easiest)

Railway is the easiest platform for Node.js applications.

#### Steps:
1. **Sign up**: Go to [railway.app](https://railway.app) and sign up with GitHub
2. **Connect Repository**: Click "New Project" → "Deploy from GitHub repo"
3. **Select Repository**: Choose your video-call-poc repository
4. **Deploy**: Railway will automatically detect the Node.js app and deploy it
5. **Get URL**: Your app will be available at `https://your-app-name.railway.app`

#### Environment Variables (Optional):
- `NODE_ENV=production`
- `PORT=3000` (Railway sets this automatically)

#### Benefits:
- ✅ Automatic deployments from GitHub
- ✅ Free tier available
- ✅ Built-in HTTPS
- ✅ Easy environment variable management
- ✅ Automatic scaling

---

### 2. 🔥 Vercel (Fast & Reliable)

Vercel is excellent for Node.js applications with great performance.

#### Steps:
1. **Sign up**: Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. **Import Project**: Click "New Project" → Import your repository
3. **Configure**: 
   - Framework Preset: `Other`
   - Build Command: `npm run build`
   - Output Directory: `public`
   - Install Command: `npm install`
4. **Deploy**: Click "Deploy"

#### Environment Variables:
- `NODE_ENV=production`

#### Benefits:
- ✅ Global CDN
- ✅ Automatic HTTPS
- ✅ Serverless functions
- ✅ Great performance
- ✅ Free tier available

---

### 3. 🐳 Docker Deployment

Deploy using Docker containers for maximum portability.

#### Local Docker Testing:
```bash
# Build the Docker image
npm run docker:build

# Run the container
npm run docker:run
```

#### Deploy to Docker Platforms:

**Docker Hub + Any VPS:**
1. Build and push to Docker Hub:
```bash
docker build -t yourusername/video-call-poc .
docker push yourusername/video-call-poc
```

2. Deploy on any VPS:
```bash
docker pull yourusername/video-call-poc
docker run -p 3000:3000 -d yourusername/video-call-poc
```

**DigitalOcean App Platform:**
1. Create new app on DigitalOcean
2. Connect GitHub repository
3. Select Dockerfile
4. Deploy

#### Benefits:
- ✅ Consistent across environments
- ✅ Easy scaling
- ✅ Works on any cloud provider
- ✅ Version control for deployments

---

### 4. 🎯 Heroku (Classic Platform)

Heroku is a popular platform-as-a-service option.

#### Steps:
1. **Install Heroku CLI**: Download from [heroku.com](https://devcenter.heroku.com/articles/heroku-cli)
2. **Login**: `heroku login`
3. **Create App**: `heroku create your-app-name`
4. **Deploy**: `git push heroku main`

#### Environment Variables:
```bash
heroku config:set NODE_ENV=production
```

#### Benefits:
- ✅ Easy deployment
- ✅ Built-in monitoring
- ✅ Add-ons ecosystem
- ✅ Free tier available (with limitations)

---

### 5. ☁️ AWS/GCP/Azure

For enterprise-grade deployments.

#### AWS Elastic Beanstalk:
1. Create new application in AWS Console
2. Upload your code as a ZIP file
3. Configure environment variables
4. Deploy

#### Google Cloud Run:
1. Build Docker image
2. Push to Google Container Registry
3. Deploy to Cloud Run
4. Configure domain and SSL

#### Azure App Service:
1. Create new Web App
2. Connect to GitHub
3. Configure Node.js runtime
4. Deploy

---

## 🔧 Production Configuration

### Environment Variables

Create a `.env` file (copy from `env.example`):

```bash
NODE_ENV=production
PORT=3000
FRONTEND_URL=https://your-domain.com
```

### Security Considerations

1. **HTTPS Required**: WebRTC requires HTTPS in production
2. **CORS Configuration**: Update `FRONTEND_URL` in your environment
3. **Rate Limiting**: Consider adding rate limiting for production
4. **Monitoring**: Add logging and monitoring

### Performance Optimization

1. **Enable Compression**: Add gzip compression
2. **CDN**: Use a CDN for static assets
3. **Caching**: Implement caching strategies
4. **Monitoring**: Add health checks and monitoring

---

## 🧪 Testing Your Deployment

### 1. Health Check
Visit: `https://your-domain.com/health`

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "environment": "production",
  "uptime": 123.456
}
```

### 2. Status Endpoint
Visit: `https://your-domain.com/status`

### 3. Video Call Testing
1. Open your deployed URL in two different browsers/devices
2. Allow camera/microphone access
3. Click "Join Call" in one browser
4. Test video, audio, and chat functionality

---

## 🚨 Troubleshooting

### Common Issues:

**1. WebRTC Not Working:**
- Ensure you're using HTTPS
- Check browser console for errors
- Verify STUN servers are accessible

**2. Socket.IO Connection Issues:**
- Check CORS configuration
- Verify WebSocket support on your platform
- Check firewall settings

**3. Environment Variables:**
- Ensure all required variables are set
- Check variable names and values
- Restart the application after changes

**4. Port Issues:**
- Most platforms set PORT automatically
- Don't hardcode port numbers
- Use `process.env.PORT || 3000`

### Debug Commands:

```bash
# Check if app is running
curl https://your-domain.com/health

# Check environment
curl https://your-domain.com/status

# Test WebSocket connection
# Use browser developer tools Network tab
```

---

## 📊 Monitoring & Maintenance

### Health Monitoring:
- Set up uptime monitoring (UptimeRobot, Pingdom)
- Monitor the `/health` endpoint
- Set up alerts for downtime

### Logs:
- Most platforms provide log access
- Monitor for errors and performance issues
- Set up log aggregation if needed

### Updates:
- Use Git-based deployments
- Test changes in staging environment
- Monitor deployment success

---

## 🎯 Recommended Deployment Strategy

### For Development/Testing:
- **Railway** or **Vercel** (easiest setup)

### For Production:
- **Railway** with custom domain
- **Docker** on VPS for full control
- **AWS/GCP** for enterprise needs

### Quick Start (Railway):
1. Push code to GitHub
2. Connect Railway to GitHub
3. Deploy automatically
4. Get HTTPS URL
5. Test video calling

---

## 🔗 Useful Links

- [Railway Documentation](https://docs.railway.app/)
- [Vercel Documentation](https://vercel.com/docs)
- [Docker Documentation](https://docs.docker.com/)
- [WebRTC Security](https://webrtc.org/getting-started/overview)
- [Socket.IO Deployment](https://socket.io/docs/v4/production-deployment/)

---

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section
2. Review platform-specific documentation
3. Check browser console for errors
4. Verify HTTPS and CORS settings

Happy deploying! 🚀
