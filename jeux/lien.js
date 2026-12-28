/* Liaison entre l'ordi et le téléphone, sans compte ni serveur à nous.
   Les messages passent par des relais MQTT publics, chiffrés avec une clé tirée du code affiché sur l'ordi :
   les relais ne voient ni prénoms ni cartes. On parle à tous les relais en même temps, il suffit qu'un seul marche. */
const LIEN_URLS=window.LIEN_URLS||['wss://mqtt.eclipseprojects.io:443/mqtt','wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const LIEN_AB='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const liencode=()=>[...crypto.getRandomValues(new Uint8Array(32))].filter(x=>x<248).slice(0,8).map(x=>LIEN_AB[x%31]).join('');
const lienpropre=s=>String(s).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);
/* Client MQTT 3.1.1 réduit au nécessaire : connexion, abonnement, envoi simple, ping */
const lienmqtt=(url,sujet,recu,etat)=>{let ws,vivant=false,fini=false,att=800,ping=0,vu=0,buf=new Uint8Array(0),re=0;
 const T=new TextEncoder(),str=s=>{const b=T.encode(s);return[b.length>>8,b.length&255,...b]};
 const pq=(t,corps)=>{let n=corps.length,L=[];do{let d=n%128;n=n>>7;L.push(n?d|128:d)}while(n);const u=new Uint8Array(1+L.length+corps.length);u[0]=t;u.set(L,1);u.set(corps,1+L.length);return u};
 const env=u=>{try{ws.send(u)}catch{}};
 const mort=()=>{clearInterval(ping);const v=vivant;vivant=false;if(v)etat();if(!fini){clearTimeout(re);re=setTimeout(ouvre,att);att=Math.min(att*1.7,15000)}};
 const lit=()=>{for(;;){if(buf.length<2)return;let n=0,m=1,k=1,b;do{if(k>=buf.length)return;b=buf[k++];n+=(b&127)*m;m*=128}while(b&128&&k<5);if(buf.length<k+n)return;const t=buf[0]>>4,c=buf.slice(k,k+n);buf=buf.slice(k+n);
  if(t===2){if(c[1])return ws.close();env(pq(0x82,[0,1,...str(sujet),0]))}else if(t===9){if(c[2]>2)return ws.close();vivant=true;att=800;etat()}else if(t===3){const l=c[0]*256+c[1];recu(c.slice(2+l))}}};
 const ouvre=()=>{if(fini)return;buf=new Uint8Array(0);let w;try{w=ws=new WebSocket(url,'mqtt')}catch{return mort()}w.binaryType='arraybuffer';vu=Date.now();
  w.onopen=()=>{if(w===ws)env(pq(0x10,[...str('MQTT'),4,2,0,40,...str('qv'+Math.random().toString(36).slice(2,14))]))};
  w.onmessage=e=>{if(w!==ws)return;vu=Date.now();const d=new Uint8Array(e.data),u=new Uint8Array(buf.length+d.length);u.set(buf);u.set(d,buf.length);buf=u;lit()};
  w.onclose=()=>{if(w===ws){ws=null;mort()}};
  clearInterval(ping);ping=setInterval(()=>{if(Date.now()-vu>28000){const x=ws;ws=null;try{x?.close()}catch{}mort()}else if(vivant)env(new Uint8Array([0xc0,0]))},10000)};
 ouvre();
 return{get ok(){return vivant},envoie(s,o){if(vivant)env(pq(0x30,[...str(s),...o]))},
  /* Au réveil du téléphone, la connexion paraît ouverte alors qu'elle est morte : on repart à neuf */
  reveil(){if(fini)return;const x=ws;ws=null;clearTimeout(re);clearInterval(ping);const v=vivant;vivant=false;att=800;try{x?.close()}catch{}if(v)etat();ouvre()},
  ferme(){fini=true;clearTimeout(re);clearInterval(ping);try{ws?.close()}catch{}}}};
/* role : 'ordi' ou 'tel'. recu(objet) à chaque message, etat(nombre de relais joints). */
const lien=async(code,role,recu,etat)=>{const T=new TextEncoder(),base=await crypto.subtle.importKey('raw',T.encode(code),'PBKDF2',false,['deriveBits']);
 const bits=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:T.encode('quelle-vie-1'),iterations:150000},base,384));
 const sujet='qv1/'+[...bits.slice(32)].map(b=>b.toString(16).padStart(2,'0')).join('')+'/',cle=await crypto.subtle.importKey('raw',bits.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);
 const autre=role==='ordi'?'tel':'ordi',vus=new Set(),rel=[];const n=()=>rel.filter(r=>r.ok).length;
 const arrive=async u=>{try{const o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},cle,u.slice(12))));if(vus.has(o._))return;vus.add(o._);if(vus.size>400)vus.delete(vus.values().next().value);recu(o)}catch(e){if(e.name!=='OperationError')console.error(e)}};
 for(const u of LIEN_URLS)rel.push(lienmqtt(u,sujet+role,arrive,()=>etat(n())));
 const rev=()=>{if(!document.hidden)rel.forEach(r=>r.reveil())};let cache=0;
 const vis=()=>{if(document.hidden)cache=Date.now();else if(cache&&Date.now()-cache>3000)rev()};
 document.addEventListener('visibilitychange',vis);addEventListener('online',rev);
 return{get n(){return n()},async envoie(o){const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},cle,T.encode(JSON.stringify({...o,_:Math.random().toString(36).slice(2)})))),u=new Uint8Array(12+c.length);u.set(iv);u.set(c,12);rel.forEach(r=>r.envoie(sujet+autre,u))},
 ferme(){document.removeEventListener('visibilitychange',vis);removeEventListener('online',rev);rel.forEach(r=>r.ferme())}}};
