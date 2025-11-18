const fs = require('fs');
const path = require('path');

// Find and clean thread-stream packages
const pnpmPath = path.join(__dirname, '..', 'node_modules', '.pnpm');

if (fs.existsSync(pnpmPath)) {
  const items = fs.readdirSync(pnpmPath);
  
  items.forEach(item => {
    if (item.startsWith('thread-stream@')) {
      const threadStreamPath = path.join(pnpmPath, item, 'node_modules', 'thread-stream');
      
      if (fs.existsSync(threadStreamPath)) {
        console.log(`Cleaning thread-stream from ${item}...`);
        
        // Remove test directory
        const testPath = path.join(threadStreamPath, 'test');
        if (fs.existsSync(testPath)) {
          fs.rmSync(testPath, { recursive: true, force: true });
          console.log('  ✓ Removed test directory');
        }
        
        // Remove bench.js
        const benchPath = path.join(threadStreamPath, 'bench.js');
        if (fs.existsSync(benchPath)) {
          fs.unlinkSync(benchPath);
          console.log('  ✓ Removed bench.js');
        }
        
        // Remove LICENSE
        const licensePath = path.join(threadStreamPath, 'LICENSE');
        if (fs.existsSync(licensePath)) {
          fs.unlinkSync(licensePath);
          console.log('  ✓ Removed LICENSE');
        }
        
        // Remove README.md
        const readmePath = path.join(threadStreamPath, 'README.md');
        if (fs.existsSync(readmePath)) {
          fs.unlinkSync(readmePath);
          console.log('  ✓ Removed README.md');
        }
      }
    }
  });
  
  console.log('✨ thread-stream packages cleaned successfully');
} else {
  console.log('⚠️  .pnpm directory not found, skipping thread-stream cleanup');
}
