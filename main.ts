const fs = require('fs');
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', "Sorry, I saw you waving and panicked because the 7:42 behind me was already leaning on its horn, my mirror was full of a stroller, and stopping would have meant admitting I had been singing to the empty seats again.");
