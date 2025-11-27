const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const config = require('./config');

class WhatsAppWebClient {
  constructor() {
    this.client = new Client({
      authStrategy: new LocalAuth(),
      puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      }
    });

    this.isReady = false;
    this.init();
  }

  init() {
    this.client.on('qr', (qr) => {
      console.log('\n📱 Scan this QR code with your WhatsApp mobile app:\n');
      qrcode.generate(qr, { small: true });
      console.log('\nOpen WhatsApp > Settings > Linked Devices > Link a Device');
    });

    this.client.on('ready', () => {
      console.log('✓ WhatsApp Web client is ready!');
      this.isReady = true;
    });

    this.client.on('authenticated', () => {
      console.log('✓ WhatsApp authenticated successfully');
    });

    this.client.on('auth_failure', (msg) => {
      console.error('✗ WhatsApp authentication failure:', msg);
    });

    this.client.on('disconnected', (reason) => {
      console.log('✗ WhatsApp disconnected:', reason);
      this.isReady = false;
    });

    this.client.initialize();
  }

  async sendMessage(message) {
    if (!this.isReady) {
      throw new Error('WhatsApp Web client is not ready. Please scan QR code first.');
    }

    try {
      const chatId = config.whatsappWeb.to;
      await this.client.sendMessage(chatId, message);
      console.log(`✓ Message sent via WhatsApp Web to ${chatId}`);
      return { success: true };
    } catch (error) {
      console.error('✗ WhatsApp Web error:', error.message);
      throw error;
    }
  }
}

module.exports = WhatsAppWebClient;
