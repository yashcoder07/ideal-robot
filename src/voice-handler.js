import { spawn } from 'child_process';
import { config } from '../config/config.js';

class VoiceHandler {
  async speak(text) {
    if (!config.voice.enabled) {
      return;
    }

    return new Promise((resolve, reject) => {
      const espeak = spawn('espeak-ng', [
        '-v', config.voice.language,
        text
      ]);

      espeak.on('close', (code) => {
        if (code === 0) {
          resolve();
        } else {
          reject(new Error(`espeak-ng exited with code ${code}`));
        }
      });

      espeak.on('error', (err) => {
        console.warn('Voice synthesis not available:', err.message);
        resolve(); // Don't fail if voice is not available
      });
    });
  }

  splitTextForSpeech(text, maxLength = 200) {
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
    const chunks = [];
    let currentChunk = '';

    for (const sentence of sentences) {
      if ((currentChunk + sentence).length > maxLength) {
        if (currentChunk) chunks.push(currentChunk.trim());
        currentChunk = sentence;
      } else {
        currentChunk += sentence;
      }
    }

    if (currentChunk) chunks.push(currentChunk.trim());
    return chunks;
  }

  async speakWithBreaks(text) {
    const chunks = this.splitTextForSpeech(text);
    for (const chunk of chunks) {
      await this.speak(chunk);
    }
  }
}

export default VoiceHandler;
