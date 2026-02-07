# Development Guide

This guide helps you extend and customize Ideal Robot.

## Adding New Features

### 1. New Task Type

Edit `tools/task-processor.js`:

```javascript
async processTask(intent, parameters) {
  switch (intent) {
    case 'my_new_task':
      return await this.myNewHandler(parameters);
    // ... existing cases
  }
}
```

### 2. Custom Intent Detection

Add to `parseUserIntent()`:

```javascript
if (lowerMessage.includes('my keyword')) {
  return { intent: 'my_new_task', parameters: { /* ... */ } };
}
```

### 3. New Tool Module

Create a new file in `tools/`:

```javascript
// tools/my-tool.js
class MyTool {
  async execute(input) {
    // Your logic here
  }
}

export default MyTool;
```

## Testing

Run simple tests:

```bash
node src/index.js
```

Type test queries to verify functionality.

## Debugging

Enable debug mode in `.env`:

```env
DEBUG=true
```

This will log:
- Ollama API calls
- Intent parsing
- Command execution
- Conversation history

## Code Style

- Use ES6 modules (`import`/`export`)
- Use `async/await` for asynchronous code
- Add comments for complex logic
- Keep functions focused and small

## Performance Optimization

- Cache frequently accessed data
- Limit conversation history (currently 20 messages)
- Use faster models for real-time responses
- Implement rate limiting for API calls

## Security Considerations

- Always validate user input
- Use the command executor's `isSafeCommand()` method
- Limit file access to safe directories
- Log suspicious activities when DEBUG=true

## API Reference

### OllamaClient

```javascript
const client = new OllamaClient();
const response = await client.chat(userMessage);
client.clearHistory();
```

### VoiceHandler

```javascript
const voice = new VoiceHandler();
await voice.speak(text);
await voice.speakWithBreaks(longText);
```

### CommandExecutor

```javascript
const executor = new CommandExecutor();
const result = await executor.executeIfSafe(command);
```

### FileHandler

```javascript
const files = new FileHandler();
const content = await files.readFile(path);
await files.writeFile(path, content);
const list = await files.listDirectory(path);
```

### WebSearch

```javascript
const search = new WebSearch();
const results = await search.search(query);
```

## Common Customizations

### Change Default Model

Edit `config/config.js`:

```javascript
model: process.env.OLLAMA_MODEL || 'your-model-here'
```

### Adjust Conversation History Length

In `src/ollama-client.js`:

```javascript
if (this.conversationHistory.length > 50) {  // Changed from 20
  this.conversationHistory = this.conversationHistory.slice(-50);
}
```

### Customize System Prompt

Edit `buildPrompt()` in `src/ollama-client.js` to change the AI's behavior.

### Add Command Aliases

In `src/index.js` `handleUserInput()`:

```javascript
if (userInput.toLowerCase() === 'status') {
  // Custom handling
}
```

## Troubleshooting Development

| Issue | Solution |
|-------|----------|
| Changes not reflected | Use `npm run dev` for watch mode |
| Module not found | Check import paths in files |
| Voice not working | Verify espeak-ng is installed |
| Ollama errors | Ensure `ollama serve` is running |

## Future Enhancement Ideas

- [ ] PostgreSQL memory for persistent context
- [ ] Plugin system for extensibility
- [ ] Web UI dashboard
- [ ] Multi-language support
- [ ] Custom training on specific domains
- [ ] Streaming responses
- [ ] Audio input processing
- [ ] Integration with external APIs
- [ ] Rate limiting and quota system
- [ ] User profiles and preferences

---

Happy coding! 🚀
