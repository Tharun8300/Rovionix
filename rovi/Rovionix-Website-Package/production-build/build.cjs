const fs = require('node:fs');
const path = require('node:path');
const files = ['index.html','about.html','services.html','contact.html','robots.txt','sitemap.xml','index-BYdDmW6G.js','index-CLcclCoc.css','rovionix-logo.jpeg','favicon-48.png','favicon-192.png'];
const output = path.join(__dirname, 'dist');
fs.mkdirSync(output, { recursive: true });
for (const file of files) fs.copyFileSync(path.join(__dirname, file), path.join(output, file));
console.log('ROVIONIX static website built in dist');