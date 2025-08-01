# Microsoft Graph API Setup for Teams Status Updates

## ⚠️ **IMPORTANT: Organizational Teams Limitations**

### **What Works Without Admin Approval:**
- ✅ **Personal Microsoft Teams** (personal accounts)
- ✅ **Teams for personal use** 
- ✅ **Small organizations where you're admin**

### **What Requires IT Admin Approval:**
- ❌ **Corporate/Enterprise Teams**
- ❌ **Organization-managed Teams**
- ❌ **Work/School accounts with restrictions**
- ❌ **Any tenant where you're not admin**

## 🏢 **Organizational Teams Reality Check**

### **Why It's Restricted:**
1. **Security policies** - IT controls what apps can access user data
2. **Compliance requirements** - Many orgs block external integrations
3. **Data governance** - Status updates touch user presence data
4. **Admin oversight** - IT needs to review and approve Graph API permissions

### **Getting Organizational Approval:**

#### **What IT Admin Needs to Do:**
1. **Review app registration** in Azure AD
2. **Grant tenant-wide consent** for permissions
3. **Add app to approved apps list**
4. **Configure conditional access** if needed
5. **May require security review** (weeks/months process)

#### **Permissions They'll See:**
- `Presence.ReadWrite` - "App can read and change user presence"
- `User.Read` - "App can read user profile"
- These might trigger security alerts! 🚨

## 🔑 Complete Step-by-Step Guide

### Phase 1: Azure AD App Registration

1. **Go to Azure Portal**: https://portal.azure.com
2. **Navigate to**: Azure Active Directory > App registrations
3. **Click**: "New registration"
4. **Fill in**:
   - Name: "Teams Status Bot"
   - Supported account types: "Accounts in any organizational directory and personal Microsoft accounts"
   - Redirect URI: `Web` → `https://your-site.netlify.app/.netlify/functions/auth`

### Phase 2: API Permissions Setup

1. **Go to**: API permissions
2. **Click**: "Add a permission"
3. **Select**: Microsoft Graph
4. **Choose**: Delegated permissions
5. **Add these permissions**:
   - ✅ `Presence.ReadWrite` - Update user's presence
   - ✅ `User.Read` - Read user profile
   - ✅ `offline_access` - Refresh tokens

6. **Click**: "Grant admin consent for [Your Org]"

### Phase 3: Authentication Setup

1. **Go to**: Authentication
2. **Platform configurations**: Web
3. **Redirect URIs**: 
   - `https://your-site.netlify.app/.netlify/functions/auth`
4. **Implicit grant**: Enable "ID tokens"
5. **Save**

### Phase 4: Get Credentials

1. **Go to**: Certificates & secrets
2. **New client secret**:
   - Description: "Teams Status Bot Secret"
   - Expires: 24 months
3. **Copy these values**:
   - ✅ Application (client) ID
   - ✅ Directory (tenant) ID
   - ✅ Client secret value

## 🌐 Netlify Environment Variables

Add these in **Netlify Dashboard > Site Settings > Environment Variables**:

```env
MICROSOFT_CLIENT_ID=your-application-client-id
MICROSOFT_CLIENT_SECRET=your-client-secret-value
MICROSOFT_TENANT_ID=your-directory-tenant-id
```

## 🚀 How It Works

### User Flow:
1. **User opens bot** in Teams
2. **Types "login"** or clicks authenticate
3. **Redirects to Microsoft login**
4. **User grants permissions**
5. **Returns with access token**
6. **Bot can now update real Teams status!**

### Status Updates:
```
Lunch → Teams: "Busy" + "At lunch"
Tea Break → Teams: "Be Right Back" + "On tea break"
Focus → Teams: "Do Not Disturb" + "Focusing"
```

## 🧪 Testing Steps

### 1. Deploy to Netlify First
```bash
git add .
git commit -m "Add Graph API integration"
git push
```

### 2. Test Authentication
- Go to: `https://your-site.netlify.app/.netlify/functions/auth`
- Should redirect to Microsoft login
- After login, should return success JSON

### 3. Test in Teams
- User types "login" in bot
- Clicks authentication button
- Sets custom status
- **Status actually changes in Teams!** ✅

## 🔧 Troubleshooting

### Common Issues:

**"AADSTS50011: Redirect URI mismatch"**
- ✅ Check redirect URI in Azure matches Netlify URL exactly

**"Insufficient privileges"**
- ✅ Grant admin consent for API permissions
- ✅ Ensure Presence.ReadWrite is added

**"Authentication failed"**
- ✅ Check environment variables in Netlify
- ✅ Verify client secret hasn't expired

## 🔄 **Alternative Solutions for Organizational Teams**

### **Option 1: Status Simulation Only**
- ✅ Keep current bot without Graph API
- ✅ Show status interface for demo/training
- ✅ No permissions needed
- ❌ Doesn't actually update Teams status

### **Option 2: Teams Message Extensions**
- ✅ Create Teams app that sends status messages
- ✅ Users can share status in chats
- ✅ Lower permission requirements
- ❌ Not actual status updates

### **Option 3: Power Platform Integration**
- ✅ Use Power Automate flows
- ✅ May have different approval process
- ✅ Can integrate with existing org workflows
- ⚠️ Still may need admin approval

### **Option 4: Personal Teams Only**
- ✅ Market to personal Teams users
- ✅ Small businesses where you're admin
- ✅ Developers/contractors with personal accounts
- ❌ Limited to non-corporate users

## 💡 **Realistic Deployment Strategy**

### **Phase 1: Personal/Small Teams**
```
Target: Personal accounts, small businesses, developers
Requirements: Just Azure app registration
Success Rate: High ✅
```

### **Phase 2: Organization Pilot**
```
Target: Friendly IT departments
Requirements: IT admin approval
Success Rate: Medium ⚠️
Process: 2-8 weeks typically
```

### **Phase 3: Enterprise**
```
Target: Large corporations
Requirements: Full security review
Success Rate: Low ❌
Process: Months, may be rejected
```

## 🎯 **What Most Teams Apps Do**

### **Common Approaches:**
1. **Start with simulation** - Show value without permissions
2. **Get IT buy-in first** - Demo to IT, get approval before building
3. **Use Teams Store** - Official store apps get more trust
4. **Partner with Microsoft** - Official partnership helps with enterprise sales

### **Successful Teams Apps Strategy:**
- ✅ Build demo version first (what we have)
- ✅ Test with personal accounts
- ✅ Create business case for IT departments
- ✅ Offer pilot programs
- ✅ Eventually submit to Teams Store

## 🎯 Success Indicators

When working correctly:
- ✅ Bot shows "Login with Microsoft" button
- ✅ Authentication redirects work
- ✅ Status updates appear in Teams immediately
- ✅ Custom statuses show in Teams profile

## 🔐 Security Notes

- ✅ Access tokens are temporary (1 hour)
- ✅ Refresh tokens allow re-authentication
- ✅ Users grant permissions explicitly
- ✅ Bot only updates user's own status

Your bot will now actually change Teams status in real-time! 🎉
