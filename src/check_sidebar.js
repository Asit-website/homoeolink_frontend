const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('.jsx') || file.endsWith('.js')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('c:/Users/Admin/Documents/homoeolink/frontend/src');
files.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('<Sidebar')) {
    console.log(`Found in: ${file}`);
    const lines = content.split('\n');
    lines.forEach((line, index) => {
      if (line.includes('<Sidebar')) {
        console.log(`  Line ${index + 1}: ${line.trim()}`);
        for (let i = 1; i <= 6; i++) {
          console.log(`    +${i}: ${lines[index + i]?.trim()}`);
        }
      }
    });
  }
});
