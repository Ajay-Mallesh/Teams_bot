# Personal Teams Setup Guide - Real Status Updates

## 🏠 **Personal Microsoft Teams - Complete Setup**

This guide is for **personal Microsoft Teams accounts** where you have full control and don't need organizational IT approval.

### ✅ **What Works with Personal Teams:**
- Full Graph API integration
- Real Teams status updates
- All custom status options
- No admin approval needed
- Complete bot functionality

## 🚀 **Step-by-Step Setup**

### **Phase 1: Deploy Bot to Netlify**

1. **Push to GitHub:**
```bash
git add .
git commit -m "Teams Status Bot for Personal Teams"
git push origin main
```

2. **Deploy to Netlify:**
- Go to [netlify.com](https://netlify.com)
- "New site from Git" → Connect GitHub repo
- Netlify auto-detects settings from `netlify.toml`
- Click "Deploy site"

3. **Note your Netlify URL:**
```
https://your-site-name.netlify.app
```

### **Phase 2: Azure App Registration**

1. **Go to Azure Portal:**
   - Visit: https://portal.azure.com
   - Sign in with your **personal Microsoft account** (not work account)

2. **Create App Registration:**
   - Navigate: Azure Active Directory > App registrations
   - Click: "New registration"
   - Fill in:
     - **Name**: "Personal Teams Status Bot"
     - **Account types**: "Personal Microsoft accounts only"
     - **Redirect URI**: `Web` → `https://your-site-name.netlify.app/.netlify/functions/auth`

3. **Get Application ID:**
   - Copy the **Application (client) ID**
   - Copy the **Directory (tenant) ID**

### **Phase 3: API Permissions**

1. **Add Permissions:**
   - Go to: API permissions
   - Click: "Add a permission"
   - Select: Microsoft Graph
   - Choose: **Delegated permissions**
   - Add:
     - ✅ `Presence.ReadWrite` - Update your presence
     - ✅ `User.Read` - Read your profile
     - ✅ `offline_access` - Refresh tokens

2. **Grant Consent:**
   - Click: "Grant admin consent for [Your Name]"
   - Click: "Yes" to confirm

### **Phase 4: Create Client Secret**

1. **Go to:** Certificates & secrets
2. **Click:** "New client secret"
3. **Fill in:**
   - Description: "Personal Teams Bot Secret"
   - Expires: 24 months
4. **Copy the secret value** (you won't see it again!)

### **Phase 5: Netlify Environment Variables**

1. **Go to Netlify Dashboard:**
   - Your site → Site settings → Environment variables

2. **Add these variables:**
```env
MICROSOFT_CLIENT_ID=your-application-client-id-here
MICROSOFT_CLIENT_SECRET=your-client-secret-value-here
MICROSOFT_TENANT_ID=your-directory-tenant-id-here
```

3. **Redeploy site:**
   - Go to: Deploys → Trigger deploy

## 🧪 **Testing Your Bot**

### **Test 1: Health Check**
Visit: `https://your-site-name.netlify.app/.netlify/functions/health`

Should return:
```json
{
  "status": "ok",
  "message": "Teams Status Bot is running"
}
```

### **Test 2: Authentication**
Visit: `https://your-site-name.netlify.app/.netlify/functions/auth`

Should redirect to Microsoft login → After login, return success JSON

### **Test 3: Bot in Teams**

1. **Create Teams App Package:**
   - Update `manifest.json` with your bot IDs
   - Zip: `manifest.json` + icon files

2. **Sideload in Personal Teams:**
   - Open Microsoft Teams (personal)
   - Apps → Upload a custom app
   - Select your zip file

3. **Test Bot Functions:**
   - Start chat with bot
   - Type: "help"
   - Try: "login" → authenticate
   - Test: "custom" → select status
   - **Your Teams status should actually change!** ✅

## 🎯 **Expected User Experience**

### **First Time:**
1. User: Types "hi" in bot chat
2. Bot: Shows welcome card with "Login" button
3. User: Clicks "Login with Microsoft"
4. User: Authenticates with personal Microsoft account
5. User: Returns to bot with success message

### **Setting Status:**
1. User: Types "custom"
2. Bot: Shows status options (Lunch, Tea, etc.)
3. User: Clicks "🍽️ Lunch"
4. Bot: **Actually updates Teams status to "Busy - At lunch"**
5. User: Sees confirmation + real status change in Teams!

## 🔧 **Troubleshooting**

### **Common Issues:**

**"AADSTS50011: Redirect URI mismatch"**
- ✅ Check redirect URI in Azure exactly matches Netlify URL

**"Authentication failed"**
- ✅ Verify environment variables in Netlify
- ✅ Check client secret hasn't expired

**"Insufficient privileges"**
- ✅ Ensure you granted admin consent
- ✅ Verify Presence.ReadWrite permission is added

**Bot doesn't respond:**
- ✅ Check bot endpoint in manifest.json
- ✅ Verify Netlify deployment succeeded

## ✅ **Success Checklist**

- [ ] Netlify site deployed successfully
- [ ] Azure app registration created
- [ ] API permissions granted
- [ ] Environment variables set
- [ ] Health endpoint returns OK
- [ ] Authentication flow works
- [ ] Bot responds in Teams
- [ ] Status updates actually change Teams presence

## 🎉 **You're Done!**

Your personal Teams Status Bot now:
- ✅ **Actually updates your Teams status**
- ✅ **Works with all custom options** (Lunch, Tea, Focus, etc.)
- ✅ **Changes your Teams presence in real-time**
- ✅ **No organizational restrictions**

Perfect for personal use, small teams, or demonstrating to potential enterprise customers! 🚀
