const fs = require('fs');
const path = require('path');

const forbidden = [
  '_term_',
  'enign',
  'avorable',
  'alevolent',
  "India's fiscal policies",
  'alert(',
  '9679',
  'Question 1 of 0',
  'Authentic competitive exam item'
];

let foundAny = false;

function walk(dir) {
  fs.readdirSync(dir).forEach(file => {
    const full = path.join(dir, file);
    if (fs.statSync(full).isDirectory()) {
      walk(full);
    } else if (full.endsWith('.ts') || full.endsWith('.tsx')) {
      const content = fs.readFileSync(full, 'utf-8');
      forbidden.forEach(term => {
        if (content.includes(term)) {
          console.log(`FOUND FORBIDDEN TERM '${term}' in ${full}`);
          foundAny = true;
        }
      });
    }
  });
}

walk('src');
if (foundAny) {
  console.log('Audit failed: Forbidden terms found!');
  process.exit(1);
} else {
  console.log('Audit passed: Zero forbidden terms found!');
}
