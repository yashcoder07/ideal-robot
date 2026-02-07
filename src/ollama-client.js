import axios from 'axios';
import { config } from '../config/config.js';

class OllamaClient {
  constructor() {
    this.client = axios.create({
      baseURL: config.ollama.url,
      timeout: config.ollama.timeout
    });
    this.conversationHistory = [];
  }

  async chat(userMessage) {
    try {
      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        content: userMessage
      });

      if (config.system.debug) {
        console.log('[DEBUG] Sending to Ollama:', userMessage);
      }

      let assistantMessage;

      if (config.system.demoMode) {
        // Demo mode - use simulated responses
        assistantMessage = this.getDemoResponse(userMessage);
      } else {
        // Real Ollama mode
        const response = await this.client.post('/api/generate', {
          model: config.ollama.model,
          prompt: this.buildPrompt(),
          stream: false
        });

        assistantMessage = response.data.response.trim();
      }
      
      // Add response to history
      this.conversationHistory.push({
        role: 'assistant',
        content: assistantMessage
      });

      // Keep conversation history manageable (last 10 exchanges)
      if (this.conversationHistory.length > 20) {
        this.conversationHistory = this.conversationHistory.slice(-20);
      }

      return assistantMessage;
    } catch (error) {
      console.error('Error calling Ollama:', error.message);
      if (config.system.demoMode) {
        return 'Demo mode is active. Connect to Ollama for real responses.';
      }
      throw error;
    }
  }

  getDemoResponse(message) {
    const lowerMessage = message.toLowerCase();

    // Greeting responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi ')) {
      return 'Hello! I\'m your AI assistant. How can I help you today? You can ask me questions, search the web, or execute tasks.';
    }

    // Who are you?
    if (lowerMessage.includes('who are you') || lowerMessage.includes('what are you')) {
      return 'I\'m Ideal Robot, an AI assistant powered by Ollama. I can have conversations with you, search the internet, execute commands, and work with files. I\'m running in demo mode right now.';
    }

    // Time-related
    if (lowerMessage.includes('time') || lowerMessage.includes('what is it')) {
      const now = new Date();
      return `The current time is ${now.toLocaleTimeString()} on ${now.toLocaleDateString()}.`;
    }

    // Node.js questions
    if (lowerMessage.includes('node') || lowerMessage.includes('npm')) {
      return 'Node.js is a JavaScript runtime built on Chrome\'s V8 JavaScript engine. It allows you to run JavaScript on the server-side. NPM (Node Package Manager) is the default package manager for Node.js, used to install and manage project dependencies.';
    }

    // React questions
    if (lowerMessage.includes('react')) {
      return 'React is a JavaScript library for building user interfaces using components. It uses a virtual DOM for efficient updates and supports both class and functional components with hooks for state management.';
    }

    // Machine Learning
    if (lowerMessage.includes('machine learning') || lowerMessage.includes('ml')) {
      return 'Machine learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed. It uses algorithms to analyze data and make predictions or decisions.';
    }

    // Python questions
    if (lowerMessage.includes('python')) {
      return 'Python is a high-level, versatile programming language known for its simplicity and readability. It\'s used for web development, data science, machine learning, automation, and many other applications.';
    }

    // JavaScript
    if (lowerMessage.includes('javascript') || lowerMessage.includes('js')) {
      return 'JavaScript is a versatile programming language primarily used for web development. It runs in browsers and, with Node.js, on servers. It supports functional and object-oriented programming paradigms.';
    }

    // Help
    if (lowerMessage.includes('help') || lowerMessage.includes('what can')) {
      return 'I can help you with many things! Try asking me:\n- General questions (What is React?)\n- Search the web (Search for JavaScript tutorials)\n- Read files (Read the README.md)\n- Execute commands (Show me the contents)\n- Data analysis and more!\n\nUse "help" command in the app for more options.';
    }

    // Default response with some variation
    const responses = [
      'That\'s an interesting question! In a real setup connected to Ollama, I would provide a more detailed response based on the actual language model. For now, this is a demo response.',
      'I understand. Can you tell me more about what you\'re looking for? This helps me provide better assistance once connected to a real language model.',
      'That\'s a good point. In the demo mode, I provide simulated responses, but once you connect Ollama, I\'ll have access to a large language model for more comprehensive answers.',
      'I\'m ready to help! With Ollama running, I can provide more detailed and context-aware responses to your questions.'
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  }

  buildPrompt() {
    let prompt = 'You are a helpful AI assistant. You can help with tasks, answer questions, and provide guidance.\n\n';
    
    // Add recent conversation context
    for (const msg of this.conversationHistory) {
      if (msg.role === 'user') {
        prompt += `User: ${msg.content}\n`;
      } else {
        prompt += `Assistant: ${msg.content}\n`;
      }
    }
    
    prompt += 'Assistant:';
    return prompt;
  }

  clearHistory() {
    this.conversationHistory = [];
  }
}

export default OllamaClient;
