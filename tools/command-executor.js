import { exec } from 'child_process';
import { promisify } from 'util';
import { config } from '../config/config.js';

const execPromise = promisify(exec);

class CommandExecutor {
  async execute(command) {
    try {
      if (config.system.debug) {
        console.log('[DEBUG] Executing command:', command);
      }

      const { stdout, stderr } = await execPromise(command, {
        maxBuffer: 10 * 1024 * 1024
      });

      let output = stdout || stderr;
      
      // Truncate if too long
      if (output.length > config.system.maxCommandOutputLength) {
        output = output.substring(0, config.system.maxCommandOutputLength) + '\n... (output truncated)';
      }

      return {
        success: true,
        output: output.trim()
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        output: error.stderr || ''
      };
    }
  }

  // Safe commands whitelist
  isSafeCommand(command) {
    const dangerousPatterns = [
      /rm\s+-rf/,
      /:\(\)|\(\)\s*\{/,  // fork bomb
      /\|\s*sh/,
      />\s*\/dev\/sda/,
      /mkfs/
    ];

    return !dangerousPatterns.some(pattern => pattern.test(command));
  }

  async executeIfSafe(command) {
    if (!this.isSafeCommand(command)) {
      return {
        success: false,
        error: 'This command is potentially dangerous and has been blocked'
      };
    }

    return this.execute(command);
  }
}

export default CommandExecutor;
