# Tools - Task Execution

This folder contains specialized modules for executing different types of tasks.

## Modules

### command-executor.js
Execute system commands safely with filtering.

```javascript
const executor = new CommandExecutor();

// Execute a safe command
const result = await executor.executeIfSafe('ls -la');
// Returns: { success: true, output: '...' }

// Check if command is safe
const isSafe = executor.isSafeCommand('rm -rf /');
// Returns: false (dangerous command)
```

**Blocked patterns:**
- `rm -rf` - Recursive delete
- `:()|(){}` - Fork bombs
- `| sh` - Pipe to shell
- `> /dev/sda` - Disk writes
- `mkfs` - Filesystem formatting

### file-handler.js
Read, write, and manage files.

```javascript
const files = new FileHandler();

// Read a file
const result = await files.readFile('path/to/file.txt');
// Returns: { success: true, content: '...' }

// Write a file
await files.writeFile('output.txt', 'file content');
// Returns: { success: true, message: 'File written successfully' }

// List directory
const dir = await files.listDirectory('.');
// Returns: { success: true, files: ['file1.js', 'file2.js'] }

// Check if file exists
const exists = await files.fileExists('test.txt');
// Returns: true or false
```

### web-search.js
Search the internet using DuckDuckGo API.

```javascript
const search = new WebSearch();

const results = await search.search('JavaScript tutorials');
// Returns: { 
//   success: true, 
//   query: 'JavaScript tutorials',
//   results: [{ title: '...', description: '...' }, ...]
// }
```

### task-processor.js
Main processor that routes tasks to appropriate handlers.

```javascript
const processor = new TaskProcessor();

// Parse user intent
const { intent, parameters } = processor.parseUserIntent('Search for React');
// Returns: { intent: 'web_search', parameters: { query: 'React' } }

// Execute task
const result = await processor.processTask('web_search', { query: 'Node.js' });
```

## Adding New Tools

1. Create a new file: `my-tool.js`
2. Define a class with an execute method
3. Import in `task-processor.js`
4. Add case handler in `processTask()`
5. Add intent detection in `parseUserIntent()`

Example:

```javascript
// tools/my-tool.js
class MyTool {
  async execute(input) {
    return { success: true, data: 'result' };
  }
}

export default MyTool;

// In task-processor.js
case 'my_task':
  return await this.myTool.execute(parameters);
```

## Safety Considerations

- Always validate input before execution
- Use `CommandExecutor.isSafeCommand()` for command validation
- Limit file access to safe directories
- Log suspicious activity in DEBUG mode
- Implement rate limiting for external API calls

---

Each module is independently testable and can be used in other projects.
