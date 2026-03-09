// Simple syntax check
const fs = require('fs');
const content = fs.readFileSync('./src/pages/ProductDetails.jsx', 'utf8');
console.log('File length:', content.length);
console.log('Last 100 characters:', content.slice(-100));

// Check for balanced braces
let openBraces = 0;
let openParens = 0;
let openTags = 0;

for (let i = 0; i < content.length; i++) {
  const char = content[i];
  if (char === '{') openBraces++;
  else if (char === '}') openBraces--;
  else if (char === '(') openParens++;
  else if (char === ')') openParens--;
}

console.log('Open braces:', openBraces);
console.log('Open parens:', openParens);
