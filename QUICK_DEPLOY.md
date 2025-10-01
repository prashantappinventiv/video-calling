# ⚡ Quick Deploy Guide

## 🚄 Railway (Recommended - 2 minutes)

**Easiest deployment option:**

1. **Push to GitHub** (if not already done):
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy on Railway**:
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your `video-call-poc` repository
   - Railway auto-detects Node.js and deploys!

3. **Get your URL**: `https://your-app-name.railway.app`

4. **Test**: Open the URL in two browser tabs and test video calling!

---

## 🔥 Vercel (Alternative - 3 minutes)

1. **Go to [vercel.com](https://vercel.com)**
2. **Sign up with GitHub**
3. **Import Project**:
   - Click "New Project"
   - Import your repository
   - Framework: `Other`
   - Build Command: `npm run build`
   - Output Directory: `public`
4. **Deploy** and get your URL

---

## 🐳 Docker (For VPS/Cloud)

```bash
# Build Docker image
docker build -t video-call-poc .

# Run locally
docker run -p 3000:3000 video-call-poc

# Push to Docker Hub
docker tag video-call-poc yourusername/video-call-poc
docker push yourusername/video-call-poc
```

---

## ✅ Testing Your Deployment

1. **Health Check**: Visit `https://your-domain.com/health`
2. **Status**: Visit `https://your-domain.com/status`
3. **Video Call**: Open in two browser tabs and test!

---

## 🚨 Important Notes

- **HTTPS Required**: WebRTC only works with HTTPS in production
- **Camera Access**: Users need to allow camera/microphone permissions
- **Cross-Origin**: Test from different devices/browsers

---

## 🆘 Need Help?

- Check `DEPLOYMENT.md` for detailed instructions
- Run `./deploy.sh` for interactive deployment guide
- Ensure your code is pushed to GitHub first

**Happy Deploying! 🚀**
