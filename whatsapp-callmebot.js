const axios = require('axios');
const config = require('./config');

class CallMeBotWhatsApp {
  constructor() {
    if (!config.callmebot.phone || !config.callmebot.apiKey) {
      throw new Error('CallMeBot credentials not configured');
    }
  }

  async sendMessage(message) {
    try {
      const url = 'https://api.callmebot.com/whatsapp.php';
      const params = {
        phone: config.callmebot.phone,
        text: message,
        apikey: config.callmebot.apiKey
      };

      const response = await axios.get(url, { params });

      if (response.status === 200) {
        console.log('✓ Message sent via CallMeBot');
        return { success: true };
      } else {
        throw new Error(`CallMeBot returned status ${response.status}`);
      }
    } catch (error) {
      console.error('✗ CallMeBot error:', error.message);
      throw error;
    }
  }
}

module.exports = CallMeBotWhatsApp;
