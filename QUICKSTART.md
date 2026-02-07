# Quick Start Checklist

Follow these steps to get Ideal Robot running:

## ✅ Setup

- [ ] Clone or download the repository
- [ ] Run `npm install` to install dependencies
- [ ] Copy `.env.example` to `.env`
- [ ] Install Ollama from https://ollama.ai
- [ ] Run `ollama serve` in a separate terminal
- [ ] Run `ollama pull mistral` to download the model

## ✅ Optional: Voice Setup

- [ ] Install espeak-ng (Linux/macOS/Windows)
- [ ] Set `VOICE_ENABLED=true` in `.env`

## ✅ First Run

```bash
# Terminal 1: Start Ollama
ollama serve

# Terminal 2: Start the assistant
npm start
```

## ✅ Test Commands

Try these to verify it works:

```
You: Hello, who are you?
You: What is npm?
You: What time is it?
You: help
```

## ✅ Troubleshooting

If something doesn't work:

1. **Check Ollama is running**
   ```bash
   curl http://localhost:11434/api/tags
   ```

2. **Check Node.js version**
   ```bash
   node --version  # Should be v18+
   ```

3. **Check espeak-ng** (for voice)
   ```bash
   which espeak-ng  # or: where espeak-ng on Windows
   ```

4. **Enable debug mode**
   - Set `DEBUG=true` in `.env`
   - Run again to see detailed logs

5. **Check internet** (for web search)
   - Ensure you have internet connection
   - Try a simple search query

## 🎯 Next Steps

1. Read [README.md](README.md) for full documentation
2. Try the example interactions
3. Customize `.env` for your preferences
4. Explore the code structure
5. Add custom features as needed

## 📚 Useful Resources

- **Ollama Models**: https://ollama.ai/library
- **Node.js Docs**: https://nodejs.org/docs/
- **JavaScript async/await**: https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous
- **Project Issues**: Check GitHub for known issues

---

Good luck! 🚀
