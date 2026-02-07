import CommandExecutor from './command-executor.js';
import FileHandler from './file-handler.js';
import WebSearch from './web-search.js';

class TaskProcessor {
  constructor() {
    this.commandExecutor = new CommandExecutor();
    this.fileHandler = new FileHandler();
    this.webSearch = new WebSearch();
  }

  async processTask(intent, parameters) {
    switch (intent) {
      case 'execute_command':
        return await this.commandExecutor.executeIfSafe(parameters.command);
      
      case 'read_file':
        return await this.fileHandler.readFile(parameters.path);
      
      case 'write_file':
        return await this.fileHandler.writeFile(parameters.path, parameters.content);
      
      case 'list_directory':
        return await this.fileHandler.listDirectory(parameters.path);
      
      case 'web_search':
        return await this.webSearch.search(parameters.query);
      
      default:
        return {
          success: false,
          error: `Unknown task intent: ${intent}`
        };
    }
  }

  // Parse user intent from message
  parseUserIntent(message) {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('search') || lowerMessage.includes('find')) {
      const query = message.replace(/search|find|for/gi, '').trim();
      return { intent: 'web_search', parameters: { query } };
    }

    if (lowerMessage.includes('read') || lowerMessage.includes('open')) {
      const match = message.match(/(?:read|open)\s+["']?([^"']+)["']?/i);
      if (match) {
        return { intent: 'read_file', parameters: { path: match[1] } };
      }
    }

    if (lowerMessage.includes('write') || lowerMessage.includes('create file')) {
      return { intent: 'write_file', parameters: { path: '', content: '' } };
    }

    return { intent: 'general_chat', parameters: {} };
  }
}

export default TaskProcessor;
