const twilio = require('twilio');
const config = require('./config');

class TwilioWhatsApp {
  constructor() {
    if (!config.twilio.accountSid || !config.twilio.authToken) {
      throw new Error('Twilio credentials not configured');
    }
    this.client = twilio(config.twilio.accountSid, config.twilio.authToken);
  }

  async sendMessage(message) {
    try {
      const result = await this.client.messages.create({
        body: message,
        from: config.twilio.whatsappFrom,
        to: config.twilio.whatsappTo
      });

      console.log(`✓ Message sent via Twilio. SID: ${result.sid}`);
      return { success: true, sid: result.sid };
    } catch (error) {
      console.error('✗ Twilio error:', error.message);
      throw error;
    }
  }
}

module.exports = TwilioWhatsApp;
