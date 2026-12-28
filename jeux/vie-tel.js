/* Quelle vie ! — la main secrète. Sert à tel.html (téléphone relié à l'ordi) et au jeu sur un seul appareil. */
const VP=1; /* numéro du dialogue ordi-téléphone : à augmenter si les messages changent */
const VIC={etude:['#1f6feb','<path d="M20 9L4 16l16 7 16-7z"/><path d="M10 21v7q10 6 20 0v-7l-10 5z"/><path d="M34 17v10" stroke="#fff" stroke-width="2.500"/>'],
metier:['#d9601a','<path d="M15 13V9h10v4h-3v-1h-4v1z"/><rect x="5" y="13" width="30" height="19" rx="3"/><path d="M5 22h30" stroke="#d9601a" stroke-width="2.500"/>'],
paie:['#14804a','<rect x="4" y="11" width="32" height="19" rx="3"/><circle cx="20" cy="20.500" r="5.500" fill="#14804a"/>'],
renc:['#e0457b','<path d="M20 32Q5 22 5 14.500 5 8 11.500 8 17 8 20 13 23 8 28.500 8 35 8 35 14.500 35 22 20 32z"/>'],
mariage:['#e0457b','<g fill="none" stroke="#fff" stroke-width="3.500"><circle cx="15" cy="23" r="8.500"/><circle cx="25" cy="23" r="8.500"/></g><path d="M11 9h8l-4 5z"/>'],
enfant:['#e58a00','<circle cx="20" cy="21" r="13"/><circle cx="15.500" cy="20" r="1.800" fill="#2b1020"/><circle cx="24.500" cy="20" r="1.800" fill="#2b1020"/><path d="M15 26q5 4 10 0" stroke="#2b1020" stroke-width="2" fill="none"/><path d="M20 8q-1-5 4-5" stroke="#fff" stroke-width="2.500" fill="none"/>'],
maison:['#8a4b2a','<path d="M20 6L4 20h5v13h8v-9h6v9h8V20h5z"/>'],
plaisir:['#7a3fc4','<circle cx="29" cy="11" r="5"/><path d="M3 33q8-6 17-2 8 3 17-1v6H3z"/><path d="M15 31Q13 19 18 12M18 12Q10 8 5 14q7-3 13-2zM18 12q8-3 11 6-5-5-11-6zM18 12q-8 1-8 9 3-6 8-9z" stroke="#fff" stroke-width="2"/>'],
animal:['#7a3fc4','<ellipse cx="20" cy="26" rx="8" ry="7"/><circle cx="9" cy="18" r="3.500"/><circle cx="16" cy="11" r="3.800"/><circle cx="24" cy="11" r="3.800"/><circle cx="31" cy="18" r="3.500"/>'],
amant:['#a01850','<path d="M20 32Q5 22 5 14.500 5 8 11.500 8 17 8 20 13 23 8 28.500 8 35 8 35 14.500 35 22 20 32z"/><path d="M20 13l-4 6 7 3-4 7" stroke="#a01850" stroke-width="2.500" fill="none"/>'],
assur:['#0f7a7a','<path d="M20 4l14 5v9q0 12-14 18Q6 30 6 18V9z"/><path d="M13 20l5 5 9-10" stroke="#0f7a7a" stroke-width="3.500" fill="none"/>'],
duel:['#7a3fc4','<path d="M7 7l19 19-3 3L6 11zM33 7L14 26l3 3L34 11z"/><path d="M8 26l7 7M32 26l-7 7" stroke="#fff" stroke-width="3"/>'],
echange:['#0f7a7a','<path d="M6 15h21V9l9 9-9 0H6zM34 25H13v6l-9-9h30z"/>'],coup:['#2b1020','<path d="M23 3L8 23h10l-3 14 17-21H21z" fill="#ffc42e"/>']};
VIC.heritage=VIC.paie;VIC.piston=VIC.promo=['#d9601a','<path d="M20 5l13 14h-8v15H15V19H7z"/>'];
const vic=k=>{const[c,p]=VIC[k]||VIC.coup;return `<svg class="vic" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="${c}"/><g fill="#fff">${p}</g></svg>`};
const vfam=k=>k in VCOUP?'Coup bas':VNOM[k];
const vcarte=(c,o='')=>`<div class="vca${vcoup(c)?' vco':''}">${vic(c.k)}<div><small>${vfam(c.k)}</small><b>${esc(c.t)}</b><span>${vfait(c)}</span>${o}</div></div>`;
/* État local de l'écran : carte ouverte, action en attente de réponse */
const VT={sel:null,jet:false,att:null};let vjoue=()=>{},vredraw=()=>{};
const vfile=(a,x,y)=>{if(VT.att)return;VT.sel=null;VT.jet=false;vjoue(a,x,y)};
const VTA={vt_ouvre:()=>vfile('ouvre'),vt_tire:x=>vfile('tire',x),vt_sel:x=>{VT.sel=+x;VT.jet=false;vredraw();scrollTo(0,0)},vt_dos:()=>{VT.sel=null;VT.jet=false;vredraw()},vt_jet:()=>{VT.jet=true;vredraw()},vt_ok:x=>{const[c,y]=x.split(':');vfile('joue',c,y)},vt_jette:x=>vfile('jette',x),vt_duel:x=>vfile('duel',x)};
const vresume=v=>`<div class="vres"><span>${v.et} an${v.et>1?'s':''} d'études</span><span>${v.job?esc(v.job.t)+', '+veu(vpaie(v)):'Sans travail'}</span><span>${veu(v.arg)}</span><span>${v.marie?'En couple':v.renc+' rencontre'+(v.renc>1?'s':'')}</span>${v.malade?'<span class="mal">Malade</span>':''}${v.pist?'<span>Piston</span>':''}${v.assur?'<span>Protégé</span>':''}<b>${vtot(v)} bonheur</b></div>`;
const vtel=g=>{const v=g.l[g.i],duo=v.n.includes(' & ');
 if(g.ph==='fin'){const o=[...g.l].sort((a,b)=>vtot(b)-vtot(a)),m=vtot(o[0]),w=o.filter(x=>vtot(x)===m);return `<div class="mid"><h1>${w.map(x=>esc(x.n)).join(' et ')} ${w.length>1||w[0].n.includes(' & ')?'ont':'a'} eu la vie la plus heureuse</h1><p>${m} de bonheur. Tout est sur le plateau.</p></div>`}
 if(g.ph==='passe')return `<div class="mid">${g.der?`<p class="vder">${esc(g.der.tx)}</p>`:''}<div style="width:130px">${ava(v.ico)}</div><p>Passe le téléphone à</p><h1>${esc(v.n)}</h1><button class="go" data-a="vt_ouvre">${duo?'C\'est nous':'C\'est moi'}</button><small>Vos cartes sont secrètes : cachez l'écran.</small></div>`;
 if(g.ph==='duel'){const d=g.duel,b=g.l[d.c];return `<div class="mid"><p>Duel</p><h1>${esc(d.t)}</h1><p>${esc(d.d)}. ${esc(v.n)} contre ${esc(b.n)}, pour de vrai. Le perdant donne ${veu(d.m)}.</p><b>Qui a gagné ?</b><div class="two" style="width:100%"><button data-a="vt_duel" data-x="${g.i}">${esc(v.n)}</button><button data-a="vt_duel" data-x="${d.c}">${esc(b.n)}</button></div></div>`}
 const recu=v.recu?.length?`<div class="err">${v.recu.map(esc).join('<br>')}</div>`:'';
 const main=()=>[...v.main].sort((a,b)=>(b.id===v.neuf)-(a.id===v.neuf)||!!vnon(g,g.i,a)-!!vnon(g,g.i,b));
 if(g.ph==='tire')return `<h2>${esc(v.n)}, prends une carte</h2>${recu}${vresume(v)}<button class="go" data-a="vt_tire" data-x="p">Piocher une carte cachée</button><p class="vou">ou prends-en une dans la vitrine</p>${g.vit.map(c=>`<button class="vb" data-a="vt_tire" data-x="${c.id}">${vcarte(c)}</button>`).join('')}<p class="vou">Tes cartes</p>${v.main.map(c=>`<div class="vb">${vcarte(c)}</div>`).join('')}`;
 const c=v.main.find(c=>c.id===VT.sel);
 if(c){const non=vnon(g,g.i,c),cb=vcib(g,g.i,c);return `<div class="vb seul">${vcarte(c,`<i>${esc(c.d)}</i>`)}</div>${VT.jet?`<div class="pan"><b>Jeter cette carte ?</b><p>Elle part dans la vitrine : les autres pourront la prendre. Ton tour s'arrête là.</p><button class="go" data-a="vt_jette" data-x="${c.id}">Oui, la jeter</button></div>`:
  `${non?`<p class="err">${non}</p>`:cb?`<h2>Contre qui ?</h2><div class="vci">${cb.map(o=>`<button data-a="vt_ok" data-x="${c.id}:${o.i}" ${o.non?'disabled':''}>${ava(g.l[o.i].ico)}<span><b>${esc(g.l[o.i].n)}</b><small>${o.non?esc(o.non):c.k==='vol'||c.k==='impots'||c.k==='duel'?veu(g.l[o.i].arg):vtot(g.l[o.i])+' bonheur'}</small></span></button>`).join('')}</div>`:`<button class="go" data-a="vt_ok" data-x="${c.id}:">Jouer cette carte</button>`}
  <button data-a="vt_jet">La jeter plutôt</button>`}<button class="txt" data-a="vt_dos">Retour à mes cartes</button>`}
 return `<h2>Joue une carte, ou jettes-en une</h2>${recu}${vresume(v)}${main().map(c=>{const n=vnon(g,g.i,c);return `<button class="vb${n?' non':''}" data-a="vt_sel" data-x="${c.id}">${vcarte(c,(n?`<em>${n}</em>`:'')+(c.id===v.neuf?'<u>Nouvelle</u>':''))}</button>`}).join('')}`};
