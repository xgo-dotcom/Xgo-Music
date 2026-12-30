const fs=require('fs'),path=require('path');let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const files=fs.readdirSync(__dirname);const html=files.includes('index.html')?'index.html':files.find(f=>f.endsWith('.html')&&f!=='404.html');
ok(!!html,'main html exists');const h=html?fs.readFileSync(path.join(__dirname,html),'utf8'):'';
ok(/viewport/i.test(h),'viewport');ok(h.includes('xgo-new-specs-v1000'),'new specs marker');ok(h.includes('v1000.0'),'v1000 label');
ok(h.includes('xgo-rail'),'icon rail');ok(/Honest limits/i.test(h),'honest limits');ok(/All Rights Reserved/i.test(h),'rights');
ok(/moelzy merges/i.test(h),'permission rules');ok(!/lorem ipsum/i.test(h),'no placeholder');
const r=fs.existsSync(path.join(__dirname,'README.md'))?fs.readFileSync(path.join(__dirname,'README.md'),'utf8'):'';
ok(r.includes('New specifications v1000.0'),'readme specs');ok(/ask first/i.test(r),'readme ask-first');
// Regression 30 Dec 2026: inline script must parse (a literal newline inside a
// single-quoted string once killed the whole script, incl. the Stripe section).
const scripts=[...h.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
ok(scripts.length>0,'inline script present');
scripts.forEach((code,i)=>{let parses=true;try{new Function(code)}catch(e){parses=false}ok(parses,'inline script '+(i+1)+' parses')});
ok(h.includes('Good evening')&&h.includes('buy.stripe.com'),'home + Stripe subscribe section present');
// Regression 30 Dec 2026: logo is not a heading, so each view's h1 is the only h1.
ok(!/<h1 class="logo"/.test(h)&&h.includes('<div class="logo"'),'logo not an h1 (one h1 per view)');
ok(!/(?<!try\{)(?<!try \{)(?<!\.)localStorage\.(setItem|removeItem)/.test(html),'storage writes guarded against blocked/full storage');
// Regression 30 Dec 2026: Spotify network failures must show a message, not throw silently.
const player=fs.readFileSync(path.join(__dirname,'player.html'),'utf8');
[h,player].forEach((doc,i)=>{ok(doc.includes('Could not reach Spotify'),'apiCall network failure handled in file '+(i+1));ok(doc.includes('Spotify sign-in could not finish'),'token exchange failure handled in file '+(i+1));ok(doc.includes('ctrl.abort()'),'Spotify fetch has a timeout in file '+(i+1))});
console.log(`\n${pass}/${pass+fail} tests passed`);process.exit(fail?1:0);
