/* Le faux artiste, côté téléphone : choisir son prénom, voir son rôle, tracer son trait. L'ordi garde toute la partie. */
const $=document.getElementById('app');
let code='',L=null,rel=0,vue=null,vu=0,debut=0,role=false,cur=null,on=null,env=null,no=0,dern=0,relance=0,verrou=null,err='',attente=false,choix=null;
/* Le même téléphone reste reconnu si la page est rechargée */
let moi;try{moi=localStorage.traitid??=Math.random().toString(36).slice(2)}catch{moi=Math.random().toString(36).slice(2)}
const vif=()=>Date.now()-vu<13000,amoi=()=>vue?.ph==='draw'&&vue.moi>=0&&vue.qui===vue.moi;
const traits=()=>[...vue.st,...(cur?[{p:vue.moi,d:cur}]:[])];
const toile='<canvas id="cv" aria-label="Dessin commun"></canvas>';
const secret=()=>vue.r?`<button data-a="role" aria-expanded="${role}">${role?'Cacher mon mot':'Voir mon mot secret'}</button>${role?`<div class="cardx" style="min-height:130px"><span>Catégorie : ${esc(vue.cat)}</span><div class="word">${vue.r.im?'Faux artiste':esc(vue.r.w)}</div>${vue.r.im?'<p>Tu ne connais pas le mot. Dessine comme si de rien n\'était.</p>':vue.r.n?`<p>${esc(vue.r.n)}</p>`:''}</div>`:''}`:'';
const ecran=()=>{
 if(!code)return `<div class="mid"><h1>Le faux artiste</h1><p>Scanne le QR code affiché sur l'ordi avec l'appareil photo.</p><a href="./">Aller aux jeux</a></div>`;
 if(!vue)return `<div class="mid"><h1>${rel?'On cherche l\'ordi':'Connexion'}</h1><p>${Date.now()-debut>15000?(rel?'L\'ordi ne répond pas. Vérifie que la partie du Faux artiste est ouverte dessus.':'Pas de connexion. Vérifie Internet sur ce téléphone, ou passe du Wi-Fi à la 4G.'):'Quelques secondes.'}</p></div>`;
 if(vue.ph==='salon')return `<div class="mid"><h1>C'est relié</h1><p>La prochaine partie se lance sur l'ordi.</p></div>`;
 if(vue.moi<0)return `<h1>Qui es-tu ?</h1><p>Choisis ton prénom. Ton rôle restera sur ce téléphone.</p><div class="ppl">${vue.pl.map(([n,pris],i)=>`<button data-a="nom" data-x="${i}" ${pris||choix!=null?'disabled class="out"':''}>${ava(i)}<span>${esc(n)}</span>${pris?'<small>Déjà relié</small>':choix===n?'<small>Un instant</small>':''}</button>`).join('')}</div>`;
 const n=vue.pl[vue.moi][0],qui=vue.pl[vue.qui]?.[0];
 if(vue.ph==='end')return `<div class="mid"><h1>${vue.fin.win?'Le faux artiste gagne':'Les artistes gagnent'}</h1><p>C'était <b>${esc(vue.pl[vue.fin.imp][0])}</b>. ${vue.fin.w2?`Son mot : <b>${esc(vue.fin.w2)}</b>. Celui des autres : <b>${esc(vue.fin.w)}</b>.`:`Le mot : <b>${esc(vue.fin.w)}</b>.`}</p>${toile}<p>Pour rejouer, ça se passe sur l'ordi.</p></div>`;
 if(vue.ph==='role')return `<div class="mid"><div style="width:120px">${ava(vue.moi)}</div><h1>${esc(n)}</h1><p>Regarde ton mot sans le montrer. Le dessin commence ensuite.</p>${secret()}<button class="txt" data-a="pasmoi">Ce n'est pas moi</button></div>`;
 if(vue.ph==='vote'||vue.ph==='res')return `<h1>Qui est le faux artiste ?</h1>${toile}<p>Débattez, puis votez tous ensemble. Le résultat se donne sur l'ordi.</p>${secret()}`;
 if(amoi())return `<div class="row"><svg viewBox="0 0 100 100" width="56" aria-hidden="true">${face(vue.moi)}</svg><div><h2>À toi, un seul trait</h2><small>${attente?'Envoi du trait':'Tout le monde le voit en direct.'}</small></div></div>${toile}<div class="two"><button data-a="refaire" ${cur&&!attente?'':'disabled'}>Refaire</button><button class="ok" data-a="valide" ${cur&&!attente?'':'disabled'}>Valider</button></div>${secret()}`;
 return `<h2>Au tour de ${esc(qui)}</h2>${toile}<p>Regarde l'ordi, le trait s'y dessine en direct.</p>${secret()}`};
const dessine=()=>{if(on!==null)return;$.innerHTML=(vue&&!vif()?'<p class="err" role="status">Connexion perdue, on réessaie. La partie est gardée sur l\'ordi.</p>':'')+(err?`<p class="err" role="alert">${esc(err)}</p>`:'')+ecran().replace(/>[^<]+/g,t=>t.replace(/ ([:;?!»])/g,'\u00a0$1'));
 const c=document.getElementById('cv');if(!c)return;peindre(c,traits());if(!amoi()){c.style.touchAction='auto';return}
 c.onpointerdown=e=>{if(cur||on!==null||attente)return;e.preventDefault();on=e.pointerId;try{c.setPointerCapture(on)}catch{}cur=[pointe(c,e)];peindre(c,traits());direct()};
 c.onpointermove=e=>{if(e.pointerId!==on)return;for(const x of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])cur.push(pointe(c,x));peindre(c,traits());direct()};
 c.onpointerup=c.onpointercancel=e=>{if(e.pointerId!==on)return;on=null;envoi();dessine()}};
/* En direct : le trait entier est renvoyé environ 8 fois par seconde. Si un message se perd, le suivant le rattrape. */
const envoi=x=>{clearTimeout(relance);relance=0;dern=Date.now();if(cur&&vue)L?.envoie({t:'d',id:moi,g:vue.g,tn:vue.tn,no:no=Math.max(no+1,Date.now()),d:plie(cur),...x})};
const direct=()=>{if(!relance)relance=setTimeout(envoi,Math.max(0,120-(Date.now()-dern)))};
const coucou=()=>L?.envoie({t:'h',id:moi,sig:vue?.sig??''});
const A={role:()=>{role=!role;dessine()},nom:i=>{choix=vue.pl[i][0];L?.envoie({t:'n',id:moi,nom:choix});const c=choix;setTimeout(()=>{if(choix===c){choix=null;dessine()}},4000);dessine()},pasmoi:()=>{role=false;L?.envoie({t:'n',id:moi,nom:null})},
 refaire:()=>{clearTimeout(relance);relance=0;cur=null;L?.envoie({t:'d',id:moi,g:vue.g,tn:vue.tn,no:no=Math.max(no+1,Date.now()),nul:1});dessine()},
 valide:()=>{attente=true;envoi({fin:1});dessine()}};
const recu=o=>{if(o.pour!==moi)return;const av=vif();vu=Date.now();if(o.t!=='s'){if(!av)dessine();return}
 if(o.sig===vue?.sig&&av)return;const meme=vue&&o.g===vue.g&&o.tn===vue.tn&&o.ph===vue.ph&&o.moi===vue.moi,avant=amoi();
 if(o.g!==vue?.g||o.moi!==vue?.moi)role=false;o.st=(o.st||[]).map(([p,d])=>({p,d:deplie(d)}));vue=o;if(o.moi>=0)choix=null;
 if(!meme){cur=null;on=null;attente=false;clearTimeout(relance);relance=0}
 dessine();if(amoi()&&!avant){scrollTo(0,0);try{navigator.vibrate?.(200)}catch{}}};
const relie=async()=>{code=lienpropre(location.hash.slice(1));if(code.length!==8)code='';L?.ferme();L=null;vue=null;cur=null;on=null;attente=false;rel=0;debut=Date.now();dessine();if(!code)return;const c=code;
 try{const l=await lien(code,'tel',recu,n=>{const p=rel;rel=n;if(n>p)coucou();if(!vue)dessine()});if(c!==code)return l.ferme();L=l;coucou()}catch{err='Ce navigateur ne peut pas se relier. Ouvre le lien dans Safari ou Chrome.';dessine()}};
setInterval(()=>{coucou();if(code&&(!vue||!vif()))dessine()},4000);
setInterval(()=>{if(attente)envoi({fin:1})},1500);
$.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(!verrou)navigator.wakeLock?.request('screen').then(w=>{verrou=w;w.onrelease=()=>verrou=null}).catch(()=>{});A[b.dataset.a](b.dataset.x)});
addEventListener('resize',()=>{const c=document.getElementById('cv');if(c&&vue)peindre(c,traits())});
addEventListener('hashchange',relie);relie();
