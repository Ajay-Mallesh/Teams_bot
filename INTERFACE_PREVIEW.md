# Teams Status Bot - User Interface Preview

## 📱 What Users Will See in Microsoft Teams

### 1. Welcome Message (When user types "hi" or "help")

```
┌─────────────────────────────────────────┐
│  🤖 Teams Status Bot                    │
│                                         │
│  I can help you set custom status       │
│  messages in Microsoft Teams!           │
│                                         │
│  Available commands:                    │
│  • status - Set your Teams status      │
│  • custom - Choose from custom         │
│    status messages                      │
│  • help - Show this help message       │
│                                         │
│  ┌─────────────┐  ┌─────────────────┐  │
│  │ Set Status  │  │ Custom Status   │  │
│  └─────────────┘  └─────────────────┘  │
└─────────────────────────────────────────┘
```

### 2. Status Selection Screen (When user clicks "Set Status" or types "status")

```
┌─────────────────────────────────────────┐
│  Set Your Status                        │
│                                         │
│  Choose your current status:            │
│                                         │
│  ▼ Available ▼                         │
│    Available                            │
│    Busy                                 │
│    Do not disturb                       │
│    Be right back                        │
│    Away                                 │
│    Offline                              │
│                                         │
│  ┌─────────────────────────────────────┐ │
│  │ Optional: Add a custom message      │ │
│  └─────────────────────────────────────┘ │
│                                         │
│  ┌─────────────────┐                   │
│  │  Update Status  │                   │
│  └─────────────────┘                   │
└─────────────────────────────────────────┘
```

### 3. Custom Status Options (When user clicks "Custom Status" or types "custom")

```
┌─────────────────────────────────────────┐
│  Quick Custom Status                    │
│                                         │
│  Select a preset custom status:         │
│                                         │
│  ┌─────────────────┐ ┌─────────────────┐│
│  │ 🍽️ Lunch        │ │ ☕ Coffee Break ││
│  └─────────────────┘ └─────────────────┘│
│                                         │
│  ┌─────────────────┐ ┌─────────────────┐│
│  │ 🚶 Short Break  │ │ 📞 In a Call    ││
│  └─────────────────┘ └─────────────────┘│
│                                         │
│  ┌─────────────────┐ ┌─────────────────┐│
│  │ 💡 Focus Time   │ │ 🏠 Working from ││
│  │                 │ │    Home         ││
│  └─────────────────┘ └─────────────────┘│
│                                         │
│  ┌─────────────────┐ ┌─────────────────┐│
│  │ 🤒 Sick         │ │ 🎓 Training     ││
│  └─────────────────┘ └─────────────────┘│
└─────────────────────────────────────────┘
```

### 4. Confirmation Message (After setting status)

```
┌─────────────────────────────────────────┐
│  ✅ Status Updated!                     │
│                                         │
│  Status: Busy                           │
│  Message: At lunch                      │
│                                         │
│  [This is currently simulated -         │
│   real Teams status not changed yet]    │
└─────────────────────────────────────────┘
```

## 🎯 How It Actually Appears in Teams:

### **In Teams Chat:**
- Users see these as **Adaptive Cards** (rich interactive elements)
- Cards have **rounded corners** and **Teams styling**
- Buttons are **clickable** and **responsive**
- **Emojis and formatting** display properly
- Cards appear in the **chat conversation flow**

### **Bot Conversation Flow:**
1. User opens chat with the bot
2. Types "hi" or clicks bot menu
3. Bot responds with welcome card
4. User clicks buttons or types commands
5. Bot shows appropriate status selection
6. User selects option
7. Bot confirms the action

## 🚀 To See the Actual Interface:

### **Option 1: Run Bot Locally**
```bash
npm install
npm start
```
Then test in Bot Framework Emulator

### **Option 2: Deploy to Teams**
1. Register bot in Azure
2. Update manifest.json with real IDs  
3. Sideload in Teams for testing

### **Option 3: Use Bot Framework Emulator**
- Download Bot Framework Emulator
- Connect to http://localhost:3978/api/messages
- Test all interactions locally

Would you like me to:
1. **Help you run the bot locally** so you can see the actual interface?
2. **Create a demo video script** showing the interaction flow?
3. **Set up Bot Framework Emulator** for testing?
4. **Walk through the deployment process** to see it in real Teams?
