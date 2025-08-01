# 🔧 Netlify Deployment Troubleshooting

## Common Issues and Solutions:

### 1. **404 Error on Site**
**Problem**: "Looks like you've followed a broken link..."

**Solutions**:
- ✅ Check that `public/index.html` exists
- ✅ Verify `netlify.toml` has correct `publish = "public"`
- ✅ Ensure files are committed to git
- ✅ Try accessing `/test.html` for a simple test page

### 2. **Bot Function Not Working**
**Problem**: Bot endpoint returns errors

**Solutions**:
- ✅ Check environment variables are set in Netlify
- ✅ Verify function dependencies in `netlify/functions/package.json`
- ✅ Test health endpoint: `/.netlify/functions/health`

### 3. **Build Failures**
**Problem**: Netlify build fails

**Solutions**:
- ✅ Check Node.js version (set to 18 in netlify.toml)
- ✅ Verify all dependencies in package.json
- ✅ Check build logs in Netlify dashboard

## 🧪 Test URLs:

After deployment, test these URLs:

1. **Main Site**: `https://[your-site].netlify.app`
2. **Test Page**: `https://[your-site].netlify.app/test.html`
3. **Preview**: `https://[your-site].netlify.app/preview.html`
4. **Health Check**: `https://[your-site].netlify.app/.netlify/functions/health`
5. **Bot Endpoint**: `https://[your-site].netlify.app/.netlify/functions/messages`

## 📋 Deployment Checklist:

- [ ] Files pushed to GitHub repository
- [ ] Netlify connected to GitHub repo
- [ ] Build completed successfully
- [ ] Environment variables set (if using bot functionality)
- [ ] Main page loads without 404
- [ ] Test page accessible
- [ ] Health endpoint returns OK

## 🚨 Quick Fix for 404:

If getting 404 errors, try this minimal `netlify.toml`:

```toml
[build]
  publish = "public"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 💡 Debug Steps:

1. **Check Netlify Build Log**:
   - Go to Netlify dashboard
   - Click on your site
   - Go to "Deploys" tab
   - Check build logs for errors

2. **Verify File Structure**:
   ```
   /
   ├── public/
   │   ├── index.html ✓
   │   ├── test.html ✓
   │   └── preview.html ✓
   ├── netlify.toml ✓
   └── package.json ✓
   ```

3. **Test Locally**:
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Test locally
   netlify dev
   ```

Your bot should be working once these issues are resolved! 🎉
