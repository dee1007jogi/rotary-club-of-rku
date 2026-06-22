const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('c:/Users/deeva/Downloads/rotary-club-of-rku/src');
let fixedCount = 0;
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes('referrerPolicy="no-referrer"')) {
    // Replace with no-referrer-when-downgrade which is safer and usually allowed by Unsplash
    content = content.replace(/referrerPolicy="no-referrer"/g, 'referrerPolicy="no-referrer-when-downgrade"');
    fs.writeFileSync(file, content);
    console.log('Fixed', file);
    fixedCount++;
  }
});
console.log(`Fixed ${fixedCount} files.`);
