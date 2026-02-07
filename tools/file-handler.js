import fs from 'fs';
import path from 'path';
import { promisify } from 'util';

const readFile = promisify(fs.readFile);
const writeFile = promisify(fs.writeFile);
const readdir = promisify(fs.readdir);

class FileHandler {
  async readFile(filePath) {
    try {
      const absolutePath = path.resolve(filePath);
      const content = await readFile(absolutePath, 'utf-8');
      return {
        success: true,
        content,
        path: filePath
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  async writeFile(filePath, content) {
    try {
      const absolutePath = path.resolve(filePath);
      
      // Create directory if it doesn't exist
      const dir = path.dirname(absolutePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      await writeFile(absolutePath, content, 'utf-8');
      return {
        success: true,
        path: filePath,
        message: 'File written successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  async listDirectory(dirPath) {
    try {
      const absolutePath = path.resolve(dirPath);
      const files = await readdir(absolutePath);
      return {
        success: true,
        files,
        path: dirPath
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  async fileExists(filePath) {
    return fs.existsSync(path.resolve(filePath));
  }
}

export default FileHandler;
