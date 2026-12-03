// Routes the app's AI calls to the secure backend (/api/ai). The API key lives only on the server.
window.claude=window.claude||{use:async()=>{
const post=async b=>{const r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw new Error(r.status);return r.json()};
const s=async m=>post({messages:m});s.limits=async()=>({images:true});
s.json=async(p,o)=>{const img=o&&o.images&&o.images[0];let data=null;if(img)data=await new Promise(res=>{const f=new FileReader();f.onload=()=>res(f.result.split(',')[1]);f.readAsDataURL(img)});
const r=await post({messages:[{role:'user',content:p}],image:data});return JSON.parse(r.text.replace(/```json|```/g,'').trim())};return s}};
