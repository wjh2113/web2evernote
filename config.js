import dotenv from 'dotenv';

dotenv.config();

export const config = {
  // Evernote API credentials
  evernoteConsumerKey: process.env.EVERNOTE_CONSUMER_KEY || '',
  evernoteConsumerSecret: process.env.EVERNOTE_CONSUMER_SECRET || '',
  evernoteCallbackUrl: process.env.EVERNOTE_CALLBACK_URL || 'http://localhost:3000/auth/callback',
  evernoteSandbox: process.env.EVERNOTE_SANDBOX === 'true',
  
  // Server configuration
  port: parseInt(process.env.PORT) || 3000,
  sessionSecret: process.env.SESSION_SECRET || 'web2evernote-secret-change-in-production'
};

// Validate required configuration
const requiredConfig = [
  { name: 'EVERNOTE_CONSUMER_KEY', value: config.evernoteConsumerKey },
  { name: 'EVERNOTE_CONSUMER_SECRET', value: config.evernoteConsumerSecret }
];

const missing = requiredConfig.filter(c => !c.value || c.value.includes('your_'));
if (missing.length > 0) {
  console.warn('⚠️  Warning: Missing configuration:');
  missing.forEach(c => console.warn(`   - ${c.name}`));
  console.warn('   Please copy .env.example to .env and fill in your values.');
}
