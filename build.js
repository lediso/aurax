// Genera dist/ leggendo le variabili d'ambiente di Vercel. Usa SOLO la chiave pubblica (anon/publishable).
const fs = require('fs');
const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_ANON_KEY;
if (!url || !key) { console.error('Mancano SUPABASE_URL o SUPABASE_ANON_KEY'); process.exit(1); }
let role = ''; try { role = JSON.parse(Buffer.from(key.split('.')[1], 'base64').toString()).role; } catch (e) {}
if (role === 'service_role' || key.startsWith('sb_secret_')) { console.error('STOP: questa è una chiave SEGRETA. Usa la chiave anon/publishable.'); process.exit(1); }
fs.rmSync('dist', { recursive: true, force: true }); fs.mkdirSync('dist');
fs.copyFileSync('index.html', 'dist/index.html');
fs.writeFileSync('dist/config.js', 'window.AURAX_CONFIG=' + JSON.stringify({ url, key }) + ';');
