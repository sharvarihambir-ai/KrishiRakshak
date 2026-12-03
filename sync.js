// Cloud sync: profile, inventory, requests and chat saved under a farmer's sync code.
(()=>{const api=async(m,c,b)=>{const r=await fetch('/api/sync?code='+encodeURIComponent(c),{method:m,headers:{'content-type':'application/json'},body:b?JSON.stringify(b):undefined});if(!r.ok)throw new Error(r.status);return r.json()};
const ok=c=>/^[A-Za-z0-9_-]{6,40}$/.test(c);
window.krCloud=async(dir)=>{const c=document.getElementById('sy').value.trim(),m=document.getElementById('sm');
if(!ok(c)){m.textContent='Use 6–40 letters, numbers, - or _.';return}localStorage.setItem('kr_code',c);m.textContent='Working…';
try{if(dir=='up'){await api('PUT',c,{prof,inv,reqs,hist});m.textContent='Saved to cloud.'}
else{const d=await api('GET',c);if(!d.inv&&!d.prof){m.textContent='Nothing saved under this code yet.';return}
if(d.prof){prof=d.prof;save('kr_prof',prof)}if(d.inv){inv=d.inv;save('kr_inv',inv)}if(d.reqs){reqs=d.reqs;save('kr_req',reqs)}if(d.hist){hist=d.hist;save('kr_chat',hist)}toast('Loaded from cloud');go()}}
catch(e){m.textContent='Cloud is not available right now (offline or not deployed with the backend).'}};
new MutationObserver(()=>{const f=document.getElementById('pn');if(f&&!document.getElementById('sy')){const g=f.closest('.grid');if(g)g.insertAdjacentHTML('afterend',`<div class="card" style="margin-top:14px"><h3>☁ Use on other devices</h3><div class="mu">Pick a private sync code, save, then enter the same code on another device and tap Load. Anyone who knows the code can read this data, so do not use your phone number.</div><label>Sync code</label><input id="sy" value="${localStorage.getItem('kr_code')||''}" autocomplete="off"><div class="row" style="margin-top:8px"><button class="btn" onclick="krCloud('up')">Save to cloud</button><button class="btn o" onclick="krCloud('down')">Load from cloud</button></div><div id="sm" class="mu"></div></div>`)}}).observe(document.getElementById('main'),{childList:true});})();
