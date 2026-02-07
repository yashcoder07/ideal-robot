import readline from 'readline';
import OllamaClient from './ollama-client.js';
import VoiceHandler from './voice-handler.js';
import TaskProcessor from '../tools/task-processor.js';
import { config } from '../config/config.js';

class AIAssistant {
  constructor() {
    this.ollamaClient = new OllamaClient();
    this.voiceHandler = new VoiceHandler();
    this.taskProcessor = new TaskProcessor();
    
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    this.isRunning = true;
  }

  async start() {
    console.log('🤖 Ideal Robot - AI Assistant');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Connected to Ollama at:', config.ollama.url);
    console.log('Model:', config.ollama.model);
    console.log('Voice enabled:', config.voice.enabled);
    
    if (config.system.demoMode) {
      console.log('\n⚠️  DEMO MODE ACTIVE');
      console.log('To use real AI responses, install Ollama: https://ollama.ai');
      console.log('Then set DEMO_MODE=false in your .env file\n');
    }

    console.log('Type "help" for commands, "exit" to quit\n');

    // Speak welcome message
    if (config.voice.enabled && !config.system.demoMode) {
      await this.voiceHandler.speak('Hello! I am your AI assistant. How can I help you today?');
    }

    this.promptUser();
  }

  promptUser() {
    if (!this.isRunning) return;

    this.rl.question('You: ', async (input) => {
      const userInput = input.trim();

      if (!userInput) {
        this.promptUser();
        return;
      }

      if (userInput.toLowerCase() === 'exit') {
        console.log('\n👋 Goodbye!');
        if (config.voice.enabled) {
          await this.voiceHandler.speak('Goodbye!');
        }
        this.isRunning = false;
        this.rl.close();
        return;
      }

      if (userInput.toLowerCase() === 'help') {
        this.showHelp();
        this.promptUser();
        return;
      }

      if (userInput.toLowerCase() === 'clear') {
        this.ollamaClient.clearHistory();
        console.log('Conversation history cleared.\n');
        this.promptUser();
        return;
      }

      await this.handleUserInput(userInput);
      this.promptUser();
    });
  }

  async handleUserInput(userInput) {
    try {
      console.log('\n⏳ Processing...\n');

      // Parse intent
      const { intent, parameters } = this.taskProcessor.parseUserIntent(userInput);

      let response = '';

      if (intent !== 'general_chat') {
        // Execute specific task
        const taskResult = await this.taskProcessor.processTask(intent, parameters);
        response = JSON.stringify(taskResult, null, 2);
      } else {
        // General chat with Ollama
        response = await this.ollamaClient.chat(userInput);
      }

      console.log('\n🤖 Assistant:', response, '\n');

      // Speak response if voice is enabled
      if (config.voice.enabled && response.length < 500) {
        try {
          await this.voiceHandler.speak(response);
        } catch (err) {
          if (config.system.debug) {
            console.warn('Voice synthesis error:', err.message);
          }
        }
      }
    } catch (error) {
      console.error('❌ Error:', error.message, '\n');
    }
  }

  showHelp() {
    console.log(`
╔═══════════════════════════════════════╗
║         Available Commands             ║
╚═══════════════════════════════════════╝

Chat Commands:
  • Type anything to chat with AI
  • Use natural language for tasks

Built-in Commands:
  • help       - Show this help message
  • clear      - Clear conversation history
  • exit       - Exit the application

Task Examples:
  • "Search for React documentation"
  • "What is Node.js?"
  • "Read the file README.md"
  • "What time is it?"
  • "Can you help me with JavaScript?"

Note: Ensure Ollama is running locally:
  ollama serve

Pro Tips:
  ✓ Keep questions concise for better responses
  ✓ Voice requires espeak-ng to be installed
  ✓ Conversation history is kept for context
    `);
  }
}

// Main execution
async function main() {
  try {
    const assistant = new AIAssistant();
    await assistant.start();
  } catch (error) {
    console.error('Fatal error:', error.message);
    process.exit(1);
  }
}

main();
