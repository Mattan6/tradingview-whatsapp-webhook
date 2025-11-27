const express = require('express');
const config = require('./config');

const app = express();

// Middleware to parse JSON and text bodies
app.use(express.json());
app.use(express.text());

// Initialize WhatsApp client based on configuration
let whatsappClient;

async function initializeWhatsApp() {
  try {
    switch (config.whatsappMethod) {
      case 'twilio':
        const TwilioWhatsApp = require('./whatsapp-twilio');
        whatsappClient = new TwilioWhatsApp();
        console.log('✓ Initialized Twilio WhatsApp client');
        break;

      case 'whatsapp-web':
        const WhatsAppWebClient = require('./whatsapp-web');
        whatsappClient = new WhatsAppWebClient();
        console.log('✓ Initializing WhatsApp Web client...');
        break;

      case 'callmebot':
        const CallMeBotWhatsApp = require('./whatsapp-callmebot');
        whatsappClient = new CallMeBotWhatsApp();
        console.log('✓ Initialized CallMeBot WhatsApp client');
        break;

      default:
        throw new Error(`Unknown WhatsApp method: ${config.whatsappMethod}`);
    }
  } catch (error) {
    console.error('✗ Failed to initialize WhatsApp client:', error.message);
    console.log('⚠ Server will start but messages cannot be sent until configuration is fixed');
  }
}

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'running',
    message: 'TradingView to WhatsApp Webhook Server',
    method: config.whatsappMethod,
    endpoints: {
      webhook: '/webhook',
      health: '/'
    }
  });
});

// Main webhook endpoint for TradingView
app.post('/webhook', async (req, res) => {
  try {
    // Log the incoming request
    console.log('\n📥 Received webhook from TradingView');
    console.log('Content-Type:', req.headers['content-type']);

    // Extract message from request body
    let message;

    if (typeof req.body === 'string') {
      // Plain text message
      message = req.body;
    } else if (typeof req.body === 'object') {
      // JSON message - format it nicely
      if (req.body.text) {
        message = req.body.text;
      } else {
        message = JSON.stringify(req.body, null, 2);
      }
    } else {
      message = 'Alert triggered';
    }

    console.log('Message:', message);

    // Send to WhatsApp
    if (whatsappClient) {
      await whatsappClient.sendMessage(message);
      res.status(200).json({
        success: true,
        message: 'Alert forwarded to WhatsApp'
      });
    } else {
      console.error('✗ WhatsApp client not initialized');
      res.status(500).json({
        success: false,
        error: 'WhatsApp client not initialized. Check server configuration.'
      });
    }

  } catch (error) {
    console.error('✗ Error processing webhook:', error.message);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Test endpoint to send a test message
app.post('/test', async (req, res) => {
  try {
    const testMessage = req.body.message || '🧪 Test message from TradingView Webhook Server';

    if (whatsappClient) {
      await whatsappClient.sendMessage(testMessage);
      res.json({ success: true, message: 'Test message sent' });
    } else {
      res.status(500).json({
        success: false,
        error: 'WhatsApp client not initialized'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Start server
async function startServer() {
  await initializeWhatsApp();

  app.listen(config.port, () => {
    console.log('\n' + '='.repeat(50));
    console.log('🚀 TradingView WhatsApp Webhook Server');
    console.log('='.repeat(50));
    console.log(`Server running on port ${config.port}`);
    console.log(`WhatsApp method: ${config.whatsappMethod}`);
    console.log(`\nWebhook URL (local): http://localhost:${config.port}/webhook`);
    console.log('\n⚠ IMPORTANT: For TradingView to access this webhook:');
    console.log('1. You need a public URL (use ngrok or deploy to cloud)');
    console.log('2. Enable 2-factor authentication in TradingView');
    console.log('3. Use only ports 80 or 443');
    console.log('='.repeat(50) + '\n');
  });
}

startServer();
