// Usage: node set-app.js "NYMIX Client" tech.nymix.client https://.../client_portal.php
const fs = require('fs');
const [name, id, url] = process.argv.slice(2);
if (!name || !id || !url) { console.error('usage: node set-app.js NAME ID URL'); process.exit(1); }
const f = 'src-tauri/tauri.conf.json';
const c = JSON.parse(fs.readFileSync(f, 'utf8'));
c.productName = name;
c.identifier = id;
c.app.windows[0].title = name;
c.app.windows[0].url = url;
fs.writeFileSync(f, JSON.stringify(c, null, 2));
console.log('Configured', name, '->', url);
