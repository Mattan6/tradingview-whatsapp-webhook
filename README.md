# TradingView to WhatsApp Webhook Server

Forward TradingView alerts directly to your WhatsApp automatically.

## Features

- Receives webhook alerts from TradingView
- Three WhatsApp integration options:
  - **Twilio API** (most reliable, paid)
  - **WhatsApp Web** (free, requires browser session)
  - **CallMeBot** (easiest, free, limited)
- Supports both JSON and plain text alerts
- Built-in test endpoint

## Prerequisites

- Node.js (v14 or higher)
- TradingView account with 2-factor authentication enabled
- One of the following:
  - Twilio account (for Twilio method)
  - WhatsApp account (for WhatsApp Web method)
  - CallMeBot API key (for CallMeBot method)

## Installation

1. Navigate to the project folder:
```bash
cd tradingview-whatsapp-webhook
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from the example:
```bash
copy .env.example .env
```

4. Configure your `.env` file (see Configuration section below)

## Configuration

### Option 1: Twilio (Recommended for Production)

1. Sign up for Twilio: https://www.twilio.com/try-twilio
2. Get your Account SID and Auth Token from the console
3. Enable WhatsApp in Twilio (follow their WhatsApp setup guide)
4. Update `.env`:
```env
WHATSAPP_METHOD=twilio
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
TWILIO_WHATSAPP_TO=whatsapp:+972XXXXXXXXX
```

**Note:** Replace `+972XXXXXXXXX` with your Israeli phone number (with country code)

### Option 2: WhatsApp Web (Free)

1. Update `.env`:
```env
WHATSAPP_METHOD=whatsapp-web
WHATSAPP_WEB_TO=972XXXXXXXXX@c.us
```

2. When you start the server, scan the QR code with your WhatsApp mobile app
3. Keep the server running to maintain the session

**Note:** Replace `972XXXXXXXXX` with your phone number (no + or spaces)

### Option 3: CallMeBot (Easiest Setup)

1. Get your API key:
   - Add the CallMeBot number to your contacts: +34 644 44 49 38
   - Send this message via WhatsApp: "I allow callmebot to send me messages"
   - Wait for the API key in the response

2. Update `.env`:
```env
WHATSAPP_METHOD=callmebot
CALLMEBOT_PHONE=+972XXXXXXXXX
CALLMEBOT_APIKEY=your_api_key_here
```

## Running the Server

### Local Development

```bash
npm start
```

The server will start on `http://localhost:3000`

## Making the Webhook Publicly Accessible

TradingView needs to access your webhook from the internet. You have two options:

### Option A: Using ngrok (Quick Testing)

1. Download ngrok: https://ngrok.com/download
2. Run ngrok:
```bash
ngrok http 3000
```
3. Copy the HTTPS URL (e.g., `https://abc123.ngrok.io`)
4. Your webhook URL will be: `https://abc123.ngrok.io/webhook`

### Option B: Deploy to Cloud (Production)

Deploy to a cloud service like:
- **Heroku** (easiest)
- **DigitalOcean**
- **AWS EC2**
- **Google Cloud Platform**

Make sure to:
- Use HTTPS (port 443)
- Set environment variables in your cloud platform
- Keep the server running 24/7

## Setting Up TradingView Alert

1. In TradingView, create or edit an alert
2. In the alert dialog, go to the "Notifications" tab
3. Check "Webhook URL"
4. Enter your webhook URL:
   - For ngrok: `https://your-ngrok-url.ngrok.io/webhook`
   - For cloud: `https://your-domain.com/webhook`

5. In the "Message" field, you can use:
   - **Plain text:**
   ```
   {{ticker}} alert: Price is {{close}}
   ```

   - **JSON format:**
   ```json
   {"text": "{{ticker}} crossed {{close}}! Time: {{timenow}}"}
   ```

6. Click "Create" or "Save"

**Important:** Make sure 2-factor authentication is enabled in your TradingView account!

## Testing

### Test the server locally

```bash
curl -X POST http://localhost:3000/test
```

### Test with custom message

```bash
curl -X POST http://localhost:3000/test -H "Content-Type: application/json" -d "{\"message\": \"Test from curl\"}"
```

### Test the webhook endpoint

```bash
curl -X POST http://localhost:3000/webhook -H "Content-Type: text/plain" -d "BTCUSD Greater Than 50000"
```

## TradingView Alert Variables

You can use these variables in your TradingView alert message:

- `{{ticker}}` - Symbol name (e.g., BTCUSD)
- `{{close}}` - Close price
- `{{open}}` - Open price
- `{{high}}` - High price
- `{{low}}` - Low price
- `{{time}}` - Bar time
- `{{timenow}}` - Current time
- `{{volume}}` - Volume
- `{{exchange}}` - Exchange name

Example message:
```
🚨 ALERT: {{ticker}} on {{exchange}}
Price: {{close}}
Time: {{timenow}}
```

## Troubleshooting

### WhatsApp messages not sending

- **Twilio:** Check your Account SID, Auth Token, and phone numbers are correct
- **WhatsApp Web:** Make sure you scanned the QR code and session is active
- **CallMeBot:** Verify you received the API key via WhatsApp

### TradingView webhook not working

- Ensure 2-factor authentication is enabled in TradingView
- Use HTTPS and port 443 (for production)
- Check TradingView's allowed IP addresses if you have firewall rules
- Verify your webhook URL is publicly accessible

### Server not starting

- Check Node.js is installed: `node --version`
- Ensure all dependencies are installed: `npm install`
- Verify `.env` file exists and is configured correctly

## Security Notes

- Never commit your `.env` file to version control
- Don't include sensitive information in webhook messages
- Use HTTPS for production webhooks
- Keep your API keys and tokens secure
- Consider implementing authentication for your webhook endpoint

## File Structure

```
tradingview-whatsapp-webhook/
├── server.js              # Main server
├── config.js              # Configuration loader
├── whatsapp-twilio.js     # Twilio integration
├── whatsapp-web.js        # WhatsApp Web integration
├── whatsapp-callmebot.js  # CallMeBot integration
├── package.json           # Dependencies
├── .env.example           # Example environment variables
├── .env                   # Your configuration (create this)
└── README.md              # This file
```

## License

ISC

## Support

For issues or questions, check:
- TradingView webhook documentation
- Twilio WhatsApp API documentation
- whatsapp-web.js GitHub repository
