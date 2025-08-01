const { TeamsActivityHandler, CardFactory, MessageFactory } = require('botbuilder');
const { GraphServiceClient } = require('@microsoft/microsoft-graph-client');

class TeamsBot extends TeamsActivityHandler {
    constructor(conversationState, userState) {
        super();
        
        this.conversationState = conversationState;
        this.userState = userState;

        // Predefined status options
        this.statusOptions = [
            { value: 'Available', message: 'Available' },
            { value: 'Busy', message: 'Busy' },
            { value: 'DoNotDisturb', message: 'Do not disturb' },
            { value: 'BeRightBack', message: 'Be right back' },
            { value: 'Away', message: 'Away' },
            { value: 'Offline', message: 'Offline' }
        ];

        // Custom status options (status only, no additional messages)
        this.customStatuses = [
            { display: '🍽️ Lunch', status: 'Lunch' },
            { display: '☕ Tea Break', status: 'Tea Break' },
            { display: '☕ Coffee Break', status: 'Coffee Break' },
            { display: '🚶 Break', status: 'Break' },
            { display: '📞 In Call', status: 'In Call' },
            { display: '💡 Focus', status: 'Focus' },
            { display: '🏠 WFH', status: 'Working from Home' },
            { display: '🤒 Sick', status: 'Sick' },
            { display: '🎓 Training', status: 'Training' },
            { display: '🚗 Commuting', status: 'Commuting' }
        ];

        // Quick status options (status only, no custom messages)
        this.quickStatuses = [
            { display: '🟢 Available', status: 'Available' },
            { display: '� Busy', status: 'Busy' },
            { display: '⛔ Do Not Disturb', status: 'DoNotDisturb' },
            { display: '🟡 Be Right Back', status: 'BeRightBack' },
            { display: '🟠 Away', status: 'Away' },
            { display: '⚫ Offline', status: 'Offline' }
        ];

        this.onMessage(async (context, next) => {
            const text = context.activity.text?.toLowerCase().trim();
            
            if (text === 'help' || text === 'hi' || text === 'hello') {
                await this.sendWelcomeMessage(context);
            } else if (text === 'status' || text === 'set status') {
                await this.sendStatusOptions(context);
            } else if (text === 'custom') {
                await this.sendCustomStatusOptions(context);
            } else {
                await context.sendActivity('Type "help" to see available commands or "status" to set your status.');
            }
            
            await next();
        });

        this.onMembersAdded(async (context, next) => {
            const membersAdded = context.activity.membersAdded;
            for (let cnt = 0; cnt < membersAdded.length; ++cnt) {
                if (membersAdded[cnt].id !== context.activity.recipient.id) {
                    await this.sendWelcomeMessage(context);
                }
            }
            await next();
        });
    }

    async sendWelcomeMessage(context) {
        const welcomeCard = CardFactory.adaptiveCard({
            "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
            "type": "AdaptiveCard",
            "version": "1.3",
            "body": [
                {
                    "type": "TextBlock",
                    "text": "Teams Status Bot",
                    "weight": "Bolder",
                    "size": "Large",
                    "color": "Accent"
                },
                {
                    "type": "TextBlock",
                    "text": "I can help you set custom status in Microsoft Teams!",
                    "wrap": true,
                    "spacing": "Medium"
                },
                {
                    "type": "TextBlock",
                    "text": "Available commands:",
                    "weight": "Bolder",
                    "spacing": "Medium"
                },
                {
                    "type": "TextBlock",
                    "text": "• **status** - Set your Teams status\n• **custom** - Choose from custom status options\n• **help** - Show this help message",
                    "wrap": true
                }
            ],
            "actions": [
                {
                    "type": "Action.Submit",
                    "title": "Set Status",
                    "data": {
                        "action": "setStatus"
                    }
                },
                {
                    "type": "Action.Submit",                        "title": "Custom Status",
                    "data": {
                        "action": "customStatus"
                    }
                }
            ]
        });

        await context.sendActivity(MessageFactory.attachment(welcomeCard));
    }

    async sendStatusOptions(context) {
        const statusCard = CardFactory.adaptiveCard({
            "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
            "type": "AdaptiveCard",
            "version": "1.3",
            "body": [
                {
                    "type": "TextBlock",
                    "text": "Set Your Status",
                    "weight": "Bolder",
                    "size": "Medium"
                },
                {
                    "type": "TextBlock",
                    "text": "Choose your current status:",
                    "wrap": true,
                    "spacing": "Small"
                },
                {
                    "type": "Input.ChoiceSet",
                    "id": "statusChoice",
                    "style": "compact",
                    "choices": this.statusOptions.map(status => ({
                        "title": status.message,
                        "value": status.value
                    }))
                }
            ],
            "actions": [
                {
                    "type": "Action.Submit",
                    "title": "Update Status",
                    "data": {
                        "action": "updateStatus"
                    }
                }
            ]
        });

        await context.sendActivity(MessageFactory.attachment(statusCard));
    }

    async sendCustomStatusOptions(context) {
        const customCard = CardFactory.adaptiveCard({
            "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
            "type": "AdaptiveCard",
            "version": "1.3",
            "body": [
                {
                    "type": "TextBlock",
                    "text": "Quick Custom Status",
                    "weight": "Bolder",
                    "size": "Medium"
                },
                {
                    "type": "TextBlock",
                    "text": "Select a preset custom status:",
                    "wrap": true,
                    "spacing": "Small"
                }
            ],
            "actions": this.customStatuses.map(status => ({
                "type": "Action.Submit",
                "title": status.display,
                "data": {
                    "action": "setCustomStatus",
                    "status": status.status
                }
            }))
        });

        await context.sendActivity(MessageFactory.attachment(customCard));
    }

    async onAdaptiveCardInvoke(context) {
        const data = context.activity.value;
        
        try {
            switch (data.action) {
                case 'setStatus':
                    await this.sendStatusOptions(context);
                    break;
                
                case 'customStatus':
                    await this.sendCustomStatusOptions(context);
                    break;
                
                case 'updateStatus':
                    await this.handleStatusUpdate(context, data);
                    break;
                
                case 'setCustomStatus':
                    await this.handleCustomStatusUpdate(context, data);
                    break;
                
                default:
                    await context.sendActivity('Unknown action. Type "help" for available commands.');
            }
        } catch (error) {
            console.error('Error handling adaptive card invoke:', error);
            await context.sendActivity('Sorry, there was an error processing your request. Please try again.');
        }

        return { statusCode: 200 };
    }

    async handleStatusUpdate(context, data) {
        const status = data.statusChoice;
        
        // In a real implementation, you would use Microsoft Graph API to update the user's status
        // For now, we'll simulate the status update
        const statusMessage = this.statusOptions.find(s => s.value === status)?.message || status;
        
        const responseCard = CardFactory.adaptiveCard({
            "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
            "type": "AdaptiveCard",
            "version": "1.3",
            "body": [
                {
                    "type": "TextBlock",
                    "text": "✅ Status Updated!",
                    "weight": "Bolder",
                    "color": "Good"
                },
                {
                    "type": "TextBlock",
                    "text": `Status: **${statusMessage}**`,
                    "wrap": true
                }
            ]
        });

        await context.sendActivity(MessageFactory.attachment(responseCard));
        
        // TODO: Implement actual Microsoft Graph API call to update status
        // await this.updateUserStatus(context, status);
    }

    async handleCustomStatusUpdate(context, data) {
        const status = data.status;
        
        const responseCard = CardFactory.adaptiveCard({
            "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
            "type": "AdaptiveCard",
            "version": "1.3",
            "body": [
                {
                    "type": "TextBlock",
                    "text": "✅ Status Updated!",
                    "weight": "Bolder",
                    "color": "Good"
                },
                {
                    "type": "TextBlock",
                    "text": `Status: **${status}**`,
                    "wrap": true
                }
            ]
        });

        await context.sendActivity(MessageFactory.attachment(responseCard));
        
        // TODO: Implement actual Microsoft Graph API call
        // await this.updateUserStatus(context, status);
    }

    // TODO: Implement Microsoft Graph API integration
    async updateUserStatus(context, availability, message) {
        // This would require proper authentication and Microsoft Graph SDK setup
        // Example implementation:
        /*
        const graphClient = GraphServiceClient.init({
            authProvider: // Your auth provider
        });
        
        const presence = {
            availability: availability,
            activity: availability,
            statusMessage: {
                message: {
                    content: message,
                    contentType: 'text'
                }
            }
        };
        
        await graphClient.me.presence.setPresence(presence).post();
        */
    }

    async run(context) {
        await super.run(context);
        await this.conversationState.saveChanges(context, false);
        await this.userState.saveChanges(context, false);
    }
}

module.exports.TeamsBot = TeamsBot;
