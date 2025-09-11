#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const envContent = `# Twilio WhatsApp API Configuration
# Replace the placeholder values with your actual Twilio credentials

TWILIO_ACCOUNT_SID=your_twilio_account_sid_here
TWILIO_AUTH_TOKEN=your_twilio_auth_token_here
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
WHATSAPP_TO=whatsapp:+91XXXXXXXXXX

# Instructions:
# 1. Get your Account SID and Auth Token from https://console.twilio.com/
# 2. Set up WhatsApp Sandbox or get a production WhatsApp number
# 3. Replace the placeholder values above
# 4. Save this file as .env.local in your project root
`;

const envPath = path.join(process.cwd(), '.env.local');

if (fs.existsSync(envPath)) {
  console.log('⚠️  .env.local already exists. Please update it manually with your Twilio credentials.');
} else {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env.local file with Twilio configuration template.');
  console.log('📝 Please update the file with your actual Twilio credentials.');
}

console.log('\n🔧 Next steps:');
console.log('1. Get your Twilio credentials from https://console.twilio.com/');
console.log('2. Update .env.local with your actual values');
console.log('3. Run "npm run dev" to start the development server');
console.log('4. Test the chatbot widget on your website');
