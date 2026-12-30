// 문자 앱에서 공유한 글을 휴대폰 안에서만 앱으로 넘긴다. 주소의 # 뒤에 붙이므로 서버로 보내지지 않는다
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='POST'||u.pathname!==new URL('share',registration.scope).pathname)return;
 e.respondWith((async()=>{let t='';try{const f=await e.request.formData();t=['text','title','url'].map(k=>f.get(k)).find(v=>typeof v==='string'&&v.trim())||''}catch{}
  return Response.redirect(registration.scope+'#sms='+encodeURIComponent(t.slice(0,8000)),303)})())});
