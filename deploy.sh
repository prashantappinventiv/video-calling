#!/bin/bash

# VideoCall Pro Deployment Script
echo "🚀 VideoCall Pro Deployment Script"
echo "=================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Git repository not initialized. Please run: git init"
    exit 1
fi

# Check if there are uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    echo "⚠️  You have uncommitted changes. Please commit them first."
    echo "Run: git add . && git commit -m 'Deploy to production'"
    exit 1
fi

# Get deployment platform
echo "Select deployment platform:"
echo "1) Railway (Recommended)"
echo "2) Vercel"
echo "3) Heroku"
echo "4) Docker Build"
read -p "Enter choice (1-4): " choice

case $choice in
    1)
        echo "🚄 Deploying to Railway..."
        echo "1. Go to https://railway.app"
        echo "2. Sign up with GitHub"
        echo "3. Click 'New Project' → 'Deploy from GitHub repo'"
        echo "4. Select this repository"
        echo "5. Railway will auto-deploy!"
        echo ""
        echo "Your app will be available at: https://your-app-name.railway.app"
        ;;
    2)
        echo "🔥 Deploying to Vercel..."
        echo "1. Go to https://vercel.com"
        echo "2. Sign up with GitHub"
        echo "3. Click 'New Project' → Import your repository"
        echo "4. Configure:"
        echo "   - Framework: Other"
        echo "   - Build Command: npm run build"
        echo "   - Output Directory: public"
        echo "5. Click 'Deploy'"
        ;;
    3)
        echo "🎯 Deploying to Heroku..."
        echo "1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli"
        echo "2. Run: heroku login"
        echo "3. Run: heroku create your-app-name"
        echo "4. Run: git push heroku main"
        echo "5. Run: heroku config:set NODE_ENV=production"
        ;;
    4)
        echo "🐳 Building Docker image..."
        docker build -t video-call-poc .
        echo "✅ Docker image built successfully!"
        echo "Run: docker run -p 3000:3000 video-call-poc"
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "🎉 Deployment instructions provided!"
echo "📖 For detailed instructions, see DEPLOYMENT.md"
echo "🧪 Test your deployment at: https://your-domain.com/health"
