require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  whatsappMethod: process.env.WHATSAPP_METHOD || 'twilio',

  twilio: {
    accountSid: process.env.TWILIO_ACCOUNT_SID,
    authToken: process.env.TWILIO_AUTH_TOKEN,
    whatsappFrom: process.env.TWILIO_WHATSAPP_FROM,
    whatsappTo: process.env.TWILIO_WHATSAPP_TO
  },

  callmebot: {
    phone: process.env.CALLMEBOT_PHONE,
    apiKey: process.env.CALLMEBOT_APIKEY
  },

  whatsappWeb: {
    to: process.env.WHATSAPP_WEB_TO
  }
};
