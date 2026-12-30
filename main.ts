const fs = require('fs');
const name = fs.readdirSync('/input')[0];
fs.mkdirSync('/output', { recursive: true });
const text = fs.readFileSync('/input/' + name, 'utf8');
const swapped = text.replace(/[A-Za-z]/g, (c) => (c <= 'Z' ? c.toLowerCase() : c.toUpperCase()));
fs.writeFileSync('/output/' + name.replace(/\.in$/, '.out'), swapped.replace(/\n*$/, '\n'));
