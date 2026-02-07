import dotenv from 'dotenv';

dotenv.config();

export const config = {
  ollama: {
    url: process.env.OLLAMA_URL || 'http://localhost:11434',
    model: process.env.OLLAMA_MODEL || 'mistral',
    timeout: 30000
  },
  voice: {
    enabled: process.env.VOICE_ENABLED === 'true',
    language: process.env.VOICE_LANGUAGE || 'en-US'
  },
  system: {
    debug: process.env.DEBUG === 'true',
    maxCommandOutputLength: 5000,
    demoMode: process.env.DEMO_MODE === 'true'
  }
};

export default config;
