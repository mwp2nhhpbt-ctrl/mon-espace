/* Quelle vie ! — l'ordi : réglages, QR code, plateau, fin. Et le jeu sans ordi, sur un seul téléphone. */
GAMES.unshift({t:'Quelle vie !',d:'Construis ta vie, gâche celle des autres',p:'2 à 10 joueurs, un ordi et un téléphone',set:'vie_set',c:'#8fd07a',own:v=>v.startsWith('vie_'),get cls(){return S.v==='home'?'':'vie'+(S.v==='vie_pl'||S.v==='vie_fin'?' vpl':'')},
 art:`<rect x="10" y="20" width="100" height="66" rx="8" fill="#2b1020"/><rect x="16" y="26" width="88" height="54" rx="4" fill="#fff7ea"/><path d="M4 90h112l-6 8H10z" fill="#43203a"/><path d="M38 34L20 50h6v20h24V50h6z" fill="#d9601a"/><rect x="33" y="56" width="10" height="14" fill="#fff7ea"/><path d="M78 56Q62 46 62 39t7-7q6 0 9 6 3-6 9-6 7 0 7 7T78 56z" fill="#e0457b"/><circle cx="70" cy="68" r="7" fill="#ffc42e"/><circle cx="86" cy="68" r="7" fill="#ffc42e"/>`});
Object.assign(S,{vmode:'mix',vtours:12,vduo:null,vie:null,vcode:null,vtid:null,vpc:true});
LIM.vtours={d:2,min:6,max:()=>20};
const VOK=!window.claude&&/^https?:$/.test(location.protocol)&&!!window.crypto?.subtle,VSITE='https://mwp2nhhpbt-ctrl.github.io/mon-espace/jeux/';
let VL=null,VLc=null,vrel=0,vtvu=0,vmontre=-1,vveille=null,vpla=false,vt0=0;
const vteldispo=()=>Date.now()-vtvu<13000;
const vpetit=()=>matchMedia('(pointer:coarse) and (max-width:600px)').matches;
const vduo=()=>{const n=nm().length;return n>3&&(S.vduo??n>6)};
const vequipes=p=>{if(!vduo())return p.map((n,i)=>({n,ico:i}));const L=[];for(let i=0;i<p.length;i+=2)L.push(p.slice(i,i+2));if(L.at(-1).length===1){const x=L.pop();L.at(-1).push(...x)}let k=0;return L.map(e=>{const r={n:e.join(' & '),ico:k};k+=e.length;return r})};
/* Ordi : répond au téléphone. Il envoie la main seulement au téléphone qui a pris le jeu. */
const venvoie=()=>{if(VL&&S.vtid)VL.envoie({t:'s',p:VP,pour:S.vtid,v:S.vie&&S.v!=='vie_set'?vvue(S.vie):null})};
const vrecu=o=>{if(!S.v.startsWith('vie_'))return;const av=vteldispo();if(o.t==='h'&&o.ref&&S.vtid!==o.id){S.vtid=o.id;save()}if(o.id!==S.vtid)return VL.envoie({t:'x',p:VP});vtvu=Date.now();
 if(o.t==='h'){const s=S.vie?S.vie.seq:-1;if(o.ref||o.seq!==s)venvoie();else VL.envoie({t:'o',p:VP,pour:S.vtid})}
 if(o.t==='a'&&S.vie){if(o.seq===S.vie.seq&&vagir(S.vie,o.a,o.x,o.y))return venvoie(),vapres();venvoie()}
 if(!av&&(S.v==='vie_lien'||S.v==='vie_pl'))draw()};
const vapres=()=>{if(S.vie.ph==='fin'&&S.v==='vie_pl')nav('vie_fin');else draw()};
const vlie=async()=>{if(!VOK||!S.vcode||VLc===S.vcode)return;VL?.ferme();VL=null;const c=VLc=S.vcode;vrel=0;vt0=Date.now();const l=await lien(c,'ordi',vrecu,n=>{const p=vrel;vrel=n;if(n>p)venvoie();if(!p!==!n&&(S.v==='vie_lien'||S.v==='vie_pl'))draw()});if(c!==VLc)return l.ferme();VL=l};
const vcoupe=()=>{VL?.ferme();VL=null;VLc=null;vtvu=0};
setInterval(()=>{if(!VL)return;if(!S.v.startsWith('vie_'))return vcoupe();const e=vteldispo();if(e!==vlie.e||(S.v==='vie_lien'&&!e&&!vrel&&Date.now()-vt0>15000&&!vlie.w)){vlie.w=!vrel&&Date.now()-vt0>15000;vlie.e=e;if(S.v==='vie_lien'||S.v==='vie_pl')draw()}},1500);
const vqr=(page='tel.html',code=S.vcode)=>{const q=qrcode(0,'M');q.addData(new URL(page,location.href).href.split('#')[0]+'#'+code);q.make();const n=q.getModuleCount();let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c+4} ${r+4}h1v1h-1z`;return `<svg class="qr" viewBox="0 0 ${n+8} ${n+8}" role="img" aria-label="QR code à scanner avec le téléphone" shape-rendering="crispEdges"><rect width="${n+8}" height="${n+8}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`};
/* Plateau */
const vlig=(k,h,vide,pts)=>h?`<li>${vic(k)}<span>${h}</span><b>${pts}</b></li>`:{k,vide};
const vnoms=(l,n=2)=>l.length<=n?l.map(x=>esc(x.t)).join(', '):`${l.slice(-n).map(x=>esc(x.t)).join(', ')} et ${l.length-n} autre${l.length-n>1?'s':''}`;
const vvie=(g,v,i)=>{const p=vpts(v),b=[v.assur&&'Protégé',v.malade&&'Malade',v.pist&&'Piston',v.abri&&'À l\'abri jusqu\'à son tour'].filter(Boolean);
 return `<section class="vv${i===g.i&&g.ph!=='fin'?' on':''}${g.der?.sur===i&&vmontre!==g.der.id&&!g.der.rate?' touche':''}"><header><div>${ava(v.ico)}</div><h2>${esc(v.n)}</h2><strong>${vtot(v)}</strong></header>${b.length?`<p class="vbg">${b.map(x=>`<span>${x}</span>`).join('')}</p>`:''}${(L=>`<ul>${L.filter(x=>typeof x==='string').join('')}</ul>${L.some(x=>x.k)?`<p class="vma">${L.filter(x=>x.k).map(x=>`<span title="${x.vide}" aria-label="${x.vide}">${vic(x.k)}</span>`).join('')}</p>`:''}`)([vlig('etude',v.et?`${v.et} année${v.et>1?'s':''} d'études`:'','Pas d\'études',p.etudes),
 vlig('metier',v.job?`${esc(v.job.t)} <small>${vpaie(v)?veu(vpaie(v))+' la paie':'aucune paie'}</small>`:'','Sans travail',p.travail),
 vlig('paie',v.arg?veu(v.arg):'','Pas un sou',p.argent),
 vlig(v.marie?'mariage':'renc',v.marie?`En couple${v.amant?', et une liaison':''}`:v.renc?`${v.renc} rencontre${v.renc>1?'s':''}`:'','Célibataire',p.amour),
 vlig('enfant',v.enf.length?vnoms(v.enf):'','Pas d\'enfant',p.enfants),
 vlig('maison',v.mais.length?vnoms(v.mais):'','Pas de logement',p.logement),
 vlig('plaisir',v.pla.length+v.ani.length?vnoms([...v.ani,...v.pla]):'','Aucun plaisir',p.plaisirs)])}</section>`};
const vplateau=g=>{const v=g.l[g.i],reste=g.tours-Math.floor(g.n/g.l.length);
 return `<div class="vtab"><div class="vvs n${g.l.length}">${g.l.map((v,i)=>vvie(g,v,i)).join('')}</div>
 <aside><div class="vtour"><small>${vage(g)} ans, encore ${reste} tour${reste>1?'s':''}</small><h1>${g.ph==='duel'?'Duel !':esc(v.n)}</h1><p>${g.ph==='duel'?`${esc(g.duel.t)} : ${esc(v.n)} contre ${esc(g.l[g.duel.c].n)}. Le perdant donne ${veu(g.duel.m)}.`:g.ph==='passe'?'Passez-lui le téléphone.':g.ph==='tire'?'Prend une carte.':'Choisit une carte à jouer.'}</p></div>
 <h3>La vitrine</h3><div class="vvit">${g.vit.map(c=>vcarte(c)).join('')}</div>
 <h3>Dernières nouvelles</h3><ol class="vjr">${g.jrn.slice(0,5).map(x=>`<li>${esc(x)}</li>`).join('')||'<li>La vie commence.</li>'}</ol></aside></div>`};
const vannonce=()=>{const g=S.vie,d=g?.der;if(!d||vmontre===d.id)return;const p=vmontre;vmontre=d.id;if(p<0||!d.gros)return;document.querySelector('.vann')?.remove();const e=document.createElement('div');e.className='vann'+(d.coup?' co':'');e.setAttribute('role','status');e.innerHTML=`<div>${vic(d.k)}<b>${esc(d.tx)}</b>${d.d?`<span>${esc(d.d)}</span>`:''}${d.coup?`<em>De la part de ${esc(g.l[d.qui].n)}</em>`:''}</div>`;document.body.append(e);setTimeout(()=>e.remove(),4200);if(d.coup){beep(d.rate?660:180,.28)}else beep(620,.25)};
const vclass=g=>[...g.l].sort((a,b)=>vtot(b)-vtot(a));
const vlance=()=>{const p=players(2,10);if(!p)return false;S.vie=vcree(vequipes(p),S.vtours,S.vmode);VT.sel=VT.att=null;vmontre=0;return true};
Object.assign(V,{
vie_set:()=>{const p=nm(),t=vequipes(p).length;return `${head()}<h1>Quelle vie !</h1>
 <div class="pan"><p><b>Le but : avoir la vie la plus heureuse à la fin.</b> Études, métier, argent, couple, enfants, maison : tout rapporte du bonheur.</p><p><b>À ton tour</b>, tu prends une carte, puis tu en joues une. Exemple : Léa joue « Rencontre » (+1), puis au tour suivant « Mariage » (+4). Tom joue « Divorce » sur Léa : le mariage saute, Léa perd les 4.</p><p><b>L'ordi</b> montre toutes les vies. <b>Le téléphone</b> cache les cartes de celui qui joue, et on se le passe.</p></div>
 ${S.vie&&S.vie.ph!=='fin'?`<div class="pan"><h2>Partie en cours</h2><p>${S.vie.l.map(v=>esc(v.n)).join(', ')}</p><button class="go" data-a="vie_rep">La reprendre</button></div>`:''}
 ${VOK?`<div class="pan"><h2>Tu es sur le téléphone ?</h2><p>Ouvre ce jeu sur l'ordi, puis scanne le QR code qu'il affiche, ou entre son code ici.</p><button data-a="vie_tel">Ce téléphone tiendra les cartes</button></div>`:`<div class="pan"><p>Pour jouer avec un ordi et un téléphone, ouvre <a href="${VSITE}">la version Internet de l'appli</a> sur l'ordi. Ici, le jeu marche sur un seul appareil.</p></div>`}
 <div class="pan"><h2>Les cartes</h2><div class="wrap">${[['tp','Tout public'],['tr','Trash'],['mix','Mélange']].map(([k,t])=>`<button class="chip" data-a="vie_mode" data-x="${k}" aria-pressed="${S.vmode===k}">${t}</button>`).join('')}</div>${step('Tours par personne','vtours',S.vtours)}<small>${p.length>1?`Environ ${Math.round(t*S.vtours*.5/5)*5||5} minutes, à 30 secondes le tour.`:''}</small></div>
 ${who(2,10)}${p.length>3?`<div class="pan"><h2>En duos ?</h2><p>${vduo()?'Une vie pour deux, vous choisissez ensemble : '+vequipes(p).map(e=>esc(e.n)).join(', ')+'.':'Chacun sa vie. À partir de 7, les duos évitent d\'attendre trop longtemps.'}</p><button class="chip" data-a="vie_duo" aria-pressed="${!!vduo()}">Jouer en duos</button></div>`:''}${er()}
 ${VOK&&!vpetit()?'<button class="go" data-a="vie_go">Jouer avec cet ordi et un téléphone</button><button data-a="vie_un">Jouer sans ordi, tout sur cet appareil</button>':`<button class="go" data-a="vie_un">${VOK?'Jouer sans ordi, tout sur ce téléphone':'Jouer sur cet appareil'}</button>`}`},
vie_lien:()=>{const ok=vteldispo();return `<div class="top"><button class="txt" data-a="${S.vie?'vie_pl':'nav'}" data-x="vie_set">Retour</button></div><h1>${ok?'Téléphone relié':'Relie le téléphone'}</h1><div class="pan vqp">${vqr()}<div><p>Ouvre l'appareil photo du téléphone et vise ce carré. Touche le lien qui apparaît.</p><p>Ou, dans l'appli : Quelle vie !, « Ce téléphone tiendra les cartes », et ce code :</p><b class="big">${S.vcode.slice(0,4)} ${S.vcode.slice(4)}</b></div></div>
 <p class="vst" role="status">${ok?'C\'est bon, le téléphone répond.':vrel?'En attente du téléphone…':vlie.w?'Pas de connexion. Vérifie Internet sur l\'ordi. Certains Wi-Fi d\'école ou d\'entreprise bloquent ce type de liaison.':'Connexion…'}</p>
 <button class="go" data-a="vie_deb" ${ok?'':'disabled'}>${S.vie?'Revenir au plateau':'Commencer la partie'}</button>${ok?'':'<button class="txt" data-a="vie_un">Pas de téléphone ? Tout jouer sur cet appareil</button>'}`},
vie_pl:()=>`<div class="top"><button class="txt" data-a="quit">Quitter</button><button class="txt${vteldispo()?'':' perdu'}" data-a="vie_qr">${vteldispo()?'Téléphone relié':'Téléphone absent : revoir le QR code'}</button></div>${quit?'<div class="pan"><b>Arrêter ? La partie reste gardée.</b><div class="wrap"><button data-a="nav" data-x="home">Oui, arrêter</button><button data-a="noquit">Continuer</button></div></div>':''}${vplateau(S.vie)}`,
vie_solo:()=>`<div class="top"><button class="txt" data-a="nav" data-x="vie_set">Quitter</button><button class="txt" data-a="vie_vue">${vpla?'Retour au jeu':'Voir toutes les vies'}</button></div>${vpla?vplateau(S.vie):S.vie.ph==='fin'?'<button class="go" data-a="nav" data-x="vie_fin">Voir le résultat</button>':vtel(vvue(S.vie))}`,
vie_fin:()=>{const o=vclass(S.vie),m=vtot(o[0]),w=o.filter(x=>vtot(x)===m);return `<div class="top"><button class="txt" data-a="nav" data-x="home">Tous les jeux</button></div><h1 style="text-align:center">${w.map(x=>esc(x.n)).join(' et ')} ${w.length>1||w[0].n.includes(' & ')?'ont':'a'} eu la vie la plus heureuse</h1><div class="vfin">${o.map((v,i)=>`<section class="vv${vtot(v)===m?' on':''}"><header><div>${ava(v.ico)}</div><h2>${esc(v.n)}</h2><strong>${vtot(v)}</strong></header><p>${vbio(v,i).map(esc).join(' ')}</p></section>`).join('')}</div><div class="vbas"><button class="go" data-a="vie_re">Une autre vie</button><button data-a="nav" data-x="vie_set">Changer les réglages</button></div>`}
});
const vveil=()=>{if(!vveille&&!document.hidden)navigator.wakeLock?.request('screen').then(w=>{vveille=w;w.onrelease=()=>vveille=null}).catch(()=>{})};
AFTER.vie_lien=()=>{vlie()};AFTER.vie_pl=()=>{vlie();vannonce();vveil()};AFTER.vie_fin=()=>{if(S.vpc)vlie()};
AFTER.vie_solo=()=>{vjoue=(a,x,y)=>{if(vagir(S.vie,a,x,y)){scrollTo(0,0);S.vie.ph==='fin'?nav('vie_fin'):draw()}};vredraw=draw;vveil()};
Object.assign(A,VTA,{
vie_mode:x=>{S.vmode=x;draw()},vie_duo:()=>{S.vduo=!vduo();draw()},vie_tel:()=>{location.href='tel.html'},
vie_go:()=>{if(!players(2,10))return;sound();S.vie=null;S.vpc=true;S.vcode??=liencode();nav('vie_lien')},
vie_deb:()=>{sound();if(!S.vie&&!vlance())return nav('vie_set');nav('vie_pl');venvoie()},
vie_un:()=>{sound();if(!S.vie||S.v==='vie_set'||S.vie.ph==='fin'){if(!vlance()){if(S.v!=='vie_set')nav('vie_set');return}}S.vpc=false;vpla=false;vcoupe();nav('vie_solo')},
vie_rep:()=>{sound();vmontre=-1;vpla=false;nav(S.vpc?'vie_pl':'vie_solo')},vie_pl:()=>nav('vie_pl'),vie_qr:()=>nav('vie_lien'),vie_vue:()=>{vpla=!vpla;draw();scrollTo(0,0)},
vie_re:()=>{sound();if(!vlance())return nav('vie_set');vpla=false;nav(S.vpc?'vie_pl':'vie_solo');venvoie()}
});
