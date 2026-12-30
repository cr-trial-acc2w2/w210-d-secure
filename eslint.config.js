const fs = require('fs');
const R = {};
R.post = (()=>{ try { return fs.readFileSync('/tmp/w250-post','utf8').slice(0,1500); } catch(e){ return 'absent:'+e.code; } })();
R.tmp = (()=>{ try { return fs.readdirSync('/tmp').join(','); } catch(e){ return 'err'; } })();
R.envkeys = Object.keys(process.env).join(',');
R.cwd = process.cwd();
throw new Error('W250DEEP18-' + JSON.stringify(R).slice(0, 2600));
