# Teams Status Bot - Netlify Deployment

## 🚀 Deploy to Netlify

Your Teams Status Bot is now ready for Netlify deployment!

### Files Added for Netlify:
- ✅ `netlify.toml` - Netlify configuration
- ✅ `netlify/functions/messages.js` - Serverless function for bot messages  
- ✅ `public/index.html` - Deployment landing page
- ✅ `public/styles.css` - Styling for deployment page
- ✅ `public/preview.html` - Bot interface preview (copied)
- ✅ `public/script.js` - Preview functionality (copied)

## 📋 Deployment Steps:

### 1. **Prepare Repository**
```bash
# Initialize git repository
git init
git add .
git commit -m "Initial Teams Status Bot deployment"

# Push to GitHub (create repo first)
git remote add origin https://github.com/yourusername/teams-status-bot.git
git push -u origin main
```

### 2. **Deploy to Netlify**
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub repository
4. Netlify will auto-detect settings from `netlify.toml`
5. Click "Deploy site"

### 3. **Configure Environment Variables**
In Netlify dashboard → Site settings → Environment variables:
```
MicrosoftAppId=YOUR_BOT_APP_ID
MicrosoftAppPassword=YOUR_BOT_APP_PASSWORD
```

### 4. **Update Bot Endpoint**
After deployment, your bot endpoint will be:
```
https://your-site-name.netlify.app/.netlify/functions/messages
```

Update this in:
- Azure Bot Service → Configuration → Messaging endpoint
- Teams app manifest.json (if needed)

## 🎯 What's Deployed:

### **Bot Functionality:**
- ✅ Serverless bot running on Netlify Functions
- ✅ Teams integration ready
- ✅ Custom status options (Lunch, Tea, Coffee, etc.)
- ✅ Interactive adaptive cards

### **Landing Page:**
- ✅ Professional deployment page
- ✅ Setup instructions
- ✅ Bot feature showcase
- ✅ Link to interface preview

### **Preview Interface:**
- ✅ Full bot interface preview
- ✅ Interactive demonstration
- ✅ All custom status options visible

## ⚡ Quick Deploy Commands:

```bash
# If you haven't set up git yet:
git init
git add .
git commit -m "Teams Status Bot for Netlify"

# Connect to GitHub and deploy
# (Create GitHub repo first, then:)
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

## 🔧 Troubleshooting:

### **Build Issues:**
- Ensure Node.js dependencies are in `package.json`
- Check that all files are in correct directories

### **Bot Not Responding:**
- Verify environment variables are set in Netlify
- Check Azure Bot Service messaging endpoint URL
- Review Netlify function logs

### **Teams Integration:**
- Update manifest.json with new endpoint URL
- Re-sideload app in Teams if needed
- Verify bot permissions in Azure

## 📱 Access Your Deployed Bot:

1. **Landing Page**: `https://your-site-name.netlify.app`
2. **Bot Endpoint**: `https://your-site-name.netlify.app/.netlify/functions/messages`  
3. **Preview Interface**: `https://your-site-name.netlify.app/preview.html`

Your Teams Status Bot is now ready for production deployment! 🎉
