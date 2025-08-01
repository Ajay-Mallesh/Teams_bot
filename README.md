# Teams Status Bot

A Microsoft Teams bot that allows users to set custom status like "lunch", "break", and other personalized statuses quickly and easily.

## Features

- 🎯 **Quick Status Updates**: Set standard Teams statuses (Available, Busy, Do Not Disturb, etc.)
- 🍽️ **Custom Status Options**: Pre-configured custom statuses for common activities like lunch, tea, breaks
- 💬 **Interactive Cards**: User-friendly adaptive cards for easy interaction
- ⚡ **Simple Interface**: Status-only updates without additional messages
- 🚀 **Fast Setup**: Simple commands to get started immediately

## Available Custom Statuses

- 🍽️ **Lunch**
- ☕ **Tea Break**
- ☕ **Coffee Break**
- 🚶 **Break**
- 📞 **In Call**
- 💡 **Focus**
- 🏠 **WFH** (Working from Home)
- 🤒 **Sick**
- 🎓 **Training**
- 🚗 **Commuting**

## Commands

- `help` or `hi` - Show welcome message and available commands
- `status` - Set your Teams status from standard options
- `custom` - Choose from preset custom status options

## Setup Instructions

### Prerequisites

- Node.js (version 14 or higher)
- Microsoft Teams Admin access for app registration
- Azure App Registration for bot authentication

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   - Copy `.env` file and fill in your bot credentials
   - Get these values from Azure Bot Service registration

3. **Run the bot:**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

### Bot Registration Setup

1. **Register your bot in Azure:**
   - Go to Azure Portal > Bot Services
   - Create a new Bot Registration
   - Copy the App ID and App Password to `.env` file

2. **Configure Teams App:**
   - Update `manifest.json` with your actual App ID and Bot ID
   - Create app icons (color.png and outline.png)
   - Sideload the app in Teams for testing

### Microsoft Graph API Integration (Optional)

To actually update user presence status in Teams, you'll need to:

1. **Grant Graph API permissions:**
   - In Azure AD app registration, add Microsoft Graph permissions
   - Required permissions: `Presence.ReadWrite`, `User.Read`

2. **Implement authentication:**
   - The bot currently simulates status updates
   - Uncomment and implement the `updateUserStatus` method in `teamsBot.js`
   - Add proper authentication flow for Graph API calls

## Project Structure

```
teams-status-bot/
├── index.js              # Main server file
├── teamsBot.js           # Bot logic and conversation handling
├── package.json          # Dependencies and scripts
├── manifest.json         # Teams app manifest
├── .env                  # Environment variables (not in repo)
└── README.md            # This file
```

## Development

The bot uses the Bot Framework SDK and includes:

- **Adaptive Cards** for rich interactive UI
- **Conversation State Management** for user sessions
- **Teams-specific handling** for optimal Teams integration
- **Extensible status options** that can be easily customized

## Next Steps

1. **Complete Azure setup** with proper App IDs
2. **Add app icons** (color.png, outline.png) to the project
3. **Implement Graph API integration** for real status updates
4. **Test in Teams** by sideloading the app manifest
5. **Add more custom status options** as needed

## Troubleshooting

- Ensure all environment variables are set correctly
- Check that the bot is running on the correct port (3978 by default)
- Verify Teams app manifest has correct Bot ID and App ID
- For Graph API issues, check Azure AD permissions and authentication

## License

MIT
