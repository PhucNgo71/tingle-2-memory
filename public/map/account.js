// The parent's account: an email address, so that the children's friends and trips can follow them to another device.
// It stays off, and the game shows nothing about it, until both values below are filled in.
// The key is Supabase's publishable key, which is meant to be public. Never put a secret key here.
// The database rules are in supabase/migrations.
const ACCOUNT={url:'',key:''};
const Account=(()=>{
  const AT='tingle-parent-v1',on=!!(ACCOUNT.url&&ACCOUNT.key);let who=null;
  try{who=JSON.parse(localStorage.getItem(AT))}catch{}
  const keep=w=>{who=w;try{w?localStorage.setItem(AT,JSON.stringify(w)):localStorage.removeItem(AT)}catch{}};
  const call=async(path,{method='POST',body,token,...more}={})=>{
    const r=await fetch(ACCOUNT.url+path,{method,headers:{apikey:ACCOUNT.key,'Content-Type':'application/json',...(token&&{Authorization:'Bearer '+token}),...more.headers},body:body&&JSON.stringify(body),keepalive:more.keepalive});
    const j=await r.json().catch(()=>null);if(!r.ok)throw Object.assign(Error(j?.error_code||j?.code||r.status),{status:r.status});return j};
  const take=(s,email)=>keep({email:s.user?.email||email||who?.email||'',token:s.access_token,refresh:s.refresh_token,until:Date.now()+(+s.expires_in||3600)*1000,id:s.user?.id||who?.id||JSON.parse(atob(s.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).sub});
  // Only one renewal runs at a time, because each renewal key works once.
  let renewing;
  const token=async()=>{if(!who)throw Error('signed out');if(who.until-Date.now()>60000)return who.token;
    renewing??=call('/auth/v1/token?grant_type=refresh_token',{body:{refresh_token:who.refresh}}).then(s=>take(s)).catch(e=>{if(e.status===400||e.status===401||e.status===403)keep(null);throw e}).finally(()=>renewing=null);
    await renewing;return who.token};
  return{on,get email(){return who?.email},get in(){return!!who},
    send:email=>call('/auth/v1/otp?redirect_to='+encodeURIComponent(location.origin+location.pathname),{body:{email,create_user:true}}),
    enter:async(email,code)=>take(await call('/auth/v1/verify',{body:{type:'email',email,token:code}}),email),
    // The email can hold a link too. It comes back here with the sign-in after the #.
    fromLink(){const h=new URLSearchParams(location.hash.slice(1));if(!h.has('access_token')&&!h.has('error'))return null;history.replaceState(null,'',location.pathname+location.search);
      if(h.has('error'))return false;const s=Object.fromEntries(h);try{keep(null);take(s);who.email=JSON.parse(atob(s.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).email||'';keep(who);return true}catch{keep(null);return false}},
    load:async()=>(await call('/rest/v1/family?select=data',{method:'GET',token:await token()}))[0]?.data,
    store:async(data,keepalive)=>call('/rest/v1/family?on_conflict=id',{token:await token(),keepalive,headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:{id:who.id,data}}),
    out:async()=>{const t=who?.token;keep(null);if(t)await call('/auth/v1/logout?scope=local',{token:t}).catch(()=>{})},
    erase:async()=>{await call('/rest/v1/rpc/delete_my_account',{token:await token(),body:{}});keep(null)}};
})();
