# Ideal Robot - Configuration

This folder contains configuration files for Ideal Robot.

## Files

- **config.js** - Main configuration loader that reads from environment variables

## Environment Variables

Configure the assistant by setting environment variables in `.env`:

```env
# Ollama LLM Service
OLLAMA_URL=http://localhost:11434        # URL where Ollama is running
OLLAMA_MODEL=mistral                     # Model name to use

# Voice Output
VOICE_ENABLED=true                       # Enable/disable voice synthesis
VOICE_LANGUAGE=en-US                     # Language for voice output

# Debug Mode
DEBUG=false                              # Enable detailed logging
```

## Quick Reference

```javascript
import { config } from './config/config.js';

// Access configuration
config.ollama.url          // Ollama service URL
config.ollama.model        // LLM model name
config.voice.enabled       // Voice synthesis enabled
config.voice.language      // Voice output language
config.system.debug        // Debug logging enabled
```

## Supported Models

Popular Ollama models:

- **mistral** - Fast, good quality (recommended for speed)
- **llama2** - High quality responses
- **neural-chat** - Optimized for conversation
- **orca-mini** - Small and fast
- **dolphin-mixtral** - Very capable

Pull any model with: `ollama pull <model-name>`

For more models, visit: https://ollama.ai/library
