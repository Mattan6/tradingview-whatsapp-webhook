# Quick Start Guide

Get your TradingView alerts on WhatsApp in 5 minutes!

## Fastest Method: CallMeBot (Free)

### Step 1: Get CallMeBot API Key

1. Open WhatsApp on your phone
2. Add this number to your contacts: **+34 644 44 49 38**
3. Send this exact message to that number:
   ```
   I allow callmebot to send me messages
   ```
4. You'll receive your API key in the response. Save it!

### Step 2: Install and Configure

1. Open PowerShell or Command Prompt
2. Navigate to the project folder:
   ```powershell
   cd C:\Users\Matan\tradingview-whatsapp-webhook
   ```

3. Install dependencies:
   ```powershell
   npm install
   ```

4. Create `.env` file:
   ```powershell
   copy .env.example .env
   ```

5. Edit `.env` file (use Notepad or any text editor):
   ```env
   PORT=3000
   WHATSAPP_METHOD=callmebot
   CALLMEBOT_PHONE=+972XXXXXXXXX
   CALLMEBOT_APIKEY=your_api_key_from_step_1
   ```

   Replace:
   - `+972XXXXXXXXX` with your phone number (with country code)
   - `your_api_key_from_step_1` with the API key you received

### Step 3: Start the Server

```powershell
npm start
```

You should see:
```
✓ Initialized CallMeBot WhatsApp client
🚀 TradingView WhatsApp Webhook Server
Server running on port 3000
```

### Step 4: Test It

Open a new PowerShell window and run:
```powershell
curl -X POST http://localhost:3000/test
```

You should receive a test message on WhatsApp!

### Step 5: Make It Public with ngrok

1. Download ngrok from: https://ngrok.com/download
2. Extract and run:
   ```powershell
   ngrok.exe http 3000
   ```

3. You'll see something like:
   ```
   Forwarding   https://abc123.ngrok.io -> http://localhost:3000
   ```

4. Copy that HTTPS URL (e.g., `https://abc123.ngrok.io`)

### Step 6: Configure TradingView

1. Go to TradingView
2. **Enable 2-factor authentication** (Settings → Security)
3. Open a chart and create an alert
4. In the alert dialog:
   - Set your alert conditions
   - Go to "Notifications" tab
   - Check "Webhook URL"
   - Enter: `https://abc123.ngrok.io/webhook` (replace with your ngrok URL)
   - In "Message" field, enter:
     ```
     🚨 {{ticker}} Alert!
     Price: {{close}}
     Time: {{timenow}}
     ```
5. Click "Create"

### Step 7: Test Your Alert

Your TradingView alert should now send messages to your WhatsApp!

## Tips

- Keep both the server (`npm start`) and ngrok running
- If you restart ngrok, you'll get a new URL - update it in TradingView
- For 24/7 operation, consider deploying to a cloud service

## Upgrade to Better Methods

### Twilio (More Reliable)
- Better for production use
- Costs ~$0.005 per message
- No rate limits
- See README.md for setup

### WhatsApp Web (Free, Unlimited)
- Completely free
- Requires keeping browser session active
- More stable than CallMeBot
- See README.md for setup

## Troubleshooting

**Not receiving messages?**
- Check your API key is correct
- Verify phone number format includes country code
- Make sure you allowed CallMeBot in WhatsApp

**Webhook not working?**
- Ensure 2FA is enabled in TradingView
- Use HTTPS URL from ngrok
- Check server is running

**Need help?**
- Check full README.md for detailed documentation
- Verify `.env` configuration
- Check server logs for errors
