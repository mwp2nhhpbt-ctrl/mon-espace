/* Socle commun : état, navigation, joueurs, chrono. Chaque jeu ajoute ses écrans à V et ses actions à A. */
const $=document.getElementById('app'),KEY='soiree1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
/* Rien ne revient avant que toute la liste soit passée */
const frais=(k,l,n=1)=>{S.vu??={};let u=S.vu[k]??=[];l=[...new Set(l)];let f=mix(l.filter(x=>!u.includes(x)));if(f.length<n){const o=mix(l.filter(x=>u.includes(x)));S.vu[k]=u=u.filter(x=>!l.includes(x));f=[...f,...o]}f=f.slice(0,n);u.push(...f);return f};
const s_=n=>n>1?'s':'';
let S={v:'home',ver:2,names:['','','','',''],und:1,wht:1,auto:true,cats:[...NICHE],used:[],bad:{},
 teams:['Équipe rouge','Équipe bleue'],tc:["Animaux","Personnages publics","Footballeurs","Autres sportifs","Humoristes","Stars des réseaux","Politiques","Chanteurs et chanteuses"],pals:'',n:40,sec:30,g:null,t:null,
 wol:1,wauto:true,pw:{voyante:true,docteur:true,chasseur:true,sorciere:false,corbeau:false,ancien:false,idiot:false},l:null,
 fc:Object.keys(CARDS),fm:'q',fs:60,f:null, dc:Object.keys(THEMES),ds:10,dused:[],d:null, j:null,jn:0, r:null,rc:Object.keys(TRIO), a:null,adraw:["Animaux","Objets","Lieux"], e:null,
 qc:Object.keys(QUIZ),qn:8,qalc:true,qth:true,qused:[],q:null, rvs:6,rv:null,rvu:[], rvx:false,ens:0,fresh:3, pat:2,pac:['Amour et ex','Dossiers de soirée','Le vrai caractère','Dans dix ans','Si ça tourne mal','Un peu osé','La vie en coloc','Argent et boulot'],pau:[],pa:null,pasp:true,paown:[], lev:true, dxp:[],imx:[],ims:{},qx:[],tx:[]};
const V={},A={},AFTER={},GAMES=[],LIM={};
let msg='',quit=false,copied=false,tick=0,ac=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const hush=()=>{try{speechSynthesis.cancel()}catch{}};
const nav=v=>{S.v=v;msg='';quit=false;copied=false;hush();draw();scrollTo(0,0)};
const fail=m=>{msg=m;draw();document.querySelector('.err')?.scrollIntoView({block:'center'})};

/* Sons et chrono */
const sound=()=>{try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume()}catch{}};
const beep=(f=520,d=.6)=>{try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.25;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}if(d>.3)try{navigator.vibrate?.(500)}catch{}};
const timer=(end,sec,done)=>{clearInterval(tick);const v=S.v;let last=0;const f=()=>{if(S.v!==v)return clearInterval(tick);const l=Math.max(0,end-Date.now()),n=Math.ceil(l/1000),c=document.getElementById('clk'),b=document.getElementById('bar');
 if(c)c.textContent=n>99?Math.floor(n/60)+':'+String(n%60).padStart(2,'0'):n;if(b)b.style.width=Math.min(100,l/sec/10)+'%';if(n<4&&n&&n!==last){last=n;beep(880,.08)}
 if(!l){clearInterval(tick);beep();done()}};tick=setInterval(f,100);f()};
const clock=()=>'<div class="clock" id="clk" role="timer"></div><div class="bar"><i id="bar"></i></div>';
const canSay='speechSynthesis' in window;
const sayBtn=()=>canSay?'<button class="txt" data-a="say">Lire à voix haute</button>':'';

/* Personnages */
const SK=['#f6c9a0','#8d5534','#e5a678','#5e3823','#ffd9b8'],TOP=['#1f6feb','#14804a','#ffc42e','#f58ab0','#7fd1e8','#ff8a3d'],HR=['#2b1020','#7a3b12','#d98c1f','#4a2a20','#b03a1e'];
const face=(i,spy)=>{const s=SK[i%5],h=HR[(i*3+1)%5];return `<g><path d="M14 100c0-24 14-32 36-32s36 8 36 32z" fill="${spy?'#b98a52':TOP[i%6]}"/>${spy?'<path d="M36 69l14 18 14-18 8 5-22 26-22-26z" fill="#8f6536"/>':''}<path d="M42 60h16v14q-8 7-16 0z" fill="${s}"/><circle cx="50" cy="44" r="23" fill="${s}"/>${spy?`<path d="M27 32q2-22 23-20 21-2 23 20z" fill="#3b1a2c"/><path d="M16 33q34-9 68 0-4 6-34 5-30 1-34-5z" fill="#2b1020"/><path d="M31 42h16v7q-8 7-16 0zM53 42h16v7q-8 7-16 0zM46 43h8v3h-8z" fill="#111"/><path d="M44 58q6 2 12-2" stroke="#2b1020" stroke-width="2.5" fill="none" stroke-linecap="round"/>`:
`${[`<path d="M26 44q-4-28 24-27 28-1 24 27-6-14-24-14t-24 14z" fill="${h}"/>`,`<path d="M24 62q-6-46 26-45 32-1 26 45-7-6-6-24-14 0-22-8-6 8-18 9 1 17-6 23z" fill="${h}"/>`,`<circle cx="33" cy="25" r="10" fill="${h}"/><circle cx="50" cy="19" r="12" fill="${h}"/><circle cx="67" cy="25" r="10" fill="${h}"/>`,`<path d="M29 32q3-15 21-15t21 15q-21-7-42 0z" fill="${h}"/><circle cx="50" cy="13" r="8" fill="${h}"/>`][i%4]}<circle cx="42" cy="45" r="3" fill="#2b1020"/><circle cx="58" cy="45" r="3" fill="#2b1020"/><path d="M42 54q8 8 16 0" stroke="#2b1020" stroke-width="2.5" fill="none" stroke-linecap="round"/>`}</g>`};
const ava=(i,spy)=>`<svg viewBox="0 0 100 100" aria-hidden="true">${face(i,spy)}</svg>`;

/* Morceaux d'écran */
const nm=()=>S.names.map(s=>s.trim()).filter(Boolean);
const head=(b='home')=>`<div class="top"><button class="txt" data-a="${b==='quit'?'quit':'nav'}" data-x="${b}">${b==='quit'?'Quitter':'Retour'}</button></div>${quit?`<div class="pan"><b>Arrêter cette partie ?</b><div class="wrap"><button data-a="nav" data-x="home">Oui, arrêter</button><button data-a="noquit">Continuer</button></div></div>`:''}`;
const er=()=>msg?`<p class="err" role="alert">${esc(msg)}</p>`:'';
const chips=(list,on,a)=>`<div class="wrap">${list.map(c=>`<button class="chip" data-a="${a}" data-x="${esc(c)}" aria-pressed="${on.includes(c)}">${esc(c)}</button>`).join('')}</div>`;
const step=(l,k,v)=>`<div class="step"><span>${l}</span><div><button data-a="dec" data-x="${k}" aria-label="Moins : ${l}">−</button><b>${v}</b><button data-a="inc" data-x="${k}" aria-label="Plus : ${l}">+</button></div></div>`;
const HOLD='<span class="big" style="font-size:25px">Maintiens pour voir ton mot</span><small>Relâche pour le cacher</small>';
const holdBox=p=>`<button class="hold" id="hold" data-w="${esc(wd(p)??'')}" data-p="${esc(p.tx||'')}">${HOLD}</button>`;
const who=(lo,hi)=>`<div class="pan"><h2>Qui joue ?</h2>${S.names.map((n,i)=>`<div class="row"><input id="n${i}" data-n="${i}" value="${esc(n)}" placeholder="Prénom ${i+1}" maxlength="16" aria-label="Prénom ${i+1}" autocomplete="off">${S.names.length>lo?`<button data-a="delp" data-x="${i}" aria-label="Retirer le joueur ${i+1}">×</button>`:''}</div>`).join('')}${S.names.length<hi?'<button data-a="addp">Ajouter un joueur</button>':''}<small>De ${lo} à ${hi} joueurs. Les prénoms restent pour les autres jeux.</small></div>`;
const players=(lo,hi=99)=>{const p=nm();if(p.length<lo)fail(`Il faut au moins ${lo} prénoms.`);else if(p.length>hi)fail(`Ce jeu se joue à ${hi} maximum.`);else if(new Set(p.map(x=>x.toLowerCase())).size<p.length)fail('Deux joueurs ont le même prénom : ajoute une initiale.');else return p;return null};
/* Grille de joueurs : f(p,i) renvoie null pour masquer, sinon {off,sub,spy} */
const grid=(pl,a,f=()=>({}))=>`<div class="ppl">${pl.map((p,i)=>{const o=f(p,i);return o?`<button data-a="${a}" data-x="${i}" ${o.off?'disabled class="out"':''}>${ava(i,o.spy)}<span>${esc(p.n??p.name)}</span>${o.sub?`<small>${esc(o.sub)}</small>`:''}</button>`:''}).join('')}</div>`;
/* « Passe le téléphone » : rien de secret avant que la personne confirme */
const gate=(i,n,a,t='Prends le téléphone, seul à regarder.')=>`${head('quit')}<div class="mid"><div style="width:140px">${ava(i)}</div><p>Passe le téléphone à</p><h1>${esc(n)}</h1><p>${t}</p><button class="go" data-a="${a}">C'est moi, ${esc(n)}</button></div>`;
/* Règles avancées : chacune se coche, avec son explication en une phrase */
const xrules=(k,list)=>`<div class="pan"><h2>Pour corser le jeu</h2><small>À garder pour la deuxième partie. Touche une règle pour l'activer.</small>${list.map(([id,t,d])=>`<button data-a="xr" data-x="${k}:${id}" aria-pressed="${S[k].includes(id)}" style="text-align:left;display:block;font-weight:400;${S[k].includes(id)?'background:var(--yel);color:var(--ink)':''}"><b>${S[k].includes(id)?'✓ ':''}${t}</b><br>${d}</button>`).join('')}</div>`;
const tog=(k,x)=>{S[k]=S[k].includes(x)?S[k].filter(c=>c!==x):[...S[k],x];draw()};

const color=v=>{const g=GAMES.find(g=>g.own(v));return g||{c:'var(--red)'}};
const draw=()=>{const g=color(S.v);$.className=S.v==='home'?'home':'';document.body.className=(g.dark?'dark ':'')+(g.cls||'');document.body.style.setProperty('--c',S.v==='home'?'var(--ink)':g.c);$.innerHTML=V[S.v]().replace(/>[^<]+/g,t=>t.replace(/ ([:;?!»])/g,'\u00a0$1').replace(/« /g,'«\u00a0'));save();AFTER[S.v]?.()};

V.home=()=>`<header><svg class="logo" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#f2452f"/><path d="M0 100L0 62Q30 50 55 66T100 60V100z" fill="#c9311e"/><g transform="translate(4.5 9.5) scale(.91) rotate(-10 50 50)"><rect x="20" y="21" width="60" height="60" rx="15" fill="#2b1020"/><rect x="20" y="17" width="60" height="60" rx="15" fill="#fff7ea"/><circle cx="36" cy="38" r="6.6" fill="#2b1020"/><path d="M56 40q7-9 14 0" fill="none" stroke="#2b1020" stroke-width="5.4" stroke-linecap="round"/><path d="M32 53h36q-2 17-18 17t-18-17z" fill="#2b1020"/><path d="M41 65.500q9-7 18 0-4 4.500-9 4.500t-9-4.500z" fill="#f2452f"/><path d="M50 -1L70 19Q50 13 30 19z" fill="#ffc42e"/><path d="M40.500 8.500l19 0 5 5q-14-3-29 0z" fill="#1f6feb"/><circle cx="50" cy="1" r="5" fill="#fff7ea"/></g><g fill="#ffc42e"><circle cx="14" cy="22" r="3"/><rect x="83" y="16" width="6" height="6" rx="1" transform="rotate(25 86 19)"/><circle cx="88" cy="78" r="3"/></g><g fill="#7fd1e8"><rect x="9" y="74" width="6" height="6" rx="1" transform="rotate(20 12 77)"/><circle cx="90" cy="46" r="2.500"/></g></svg><h1>Jeux de soirée</h1><p>Un seul téléphone, tout le monde joue.</p></header>${GAMES.map(g=>`<button class="game${g.dark?' dk':''}" style="background:${g.c}" data-a="nav" data-x="${g.set}"><svg viewBox="0 0 120 110" aria-hidden="true">${g.art}</svg><span><b class="big">${g.t}</b><span>${g.d}</span><small>${g.p}</small></span></button>`).join('')}<div class="pied"></div>`;
Object.assign(A,{nav,xr:x=>tog(...x.split(':')),quit:()=>{quit=true;draw()},noquit:()=>{quit=false;draw()},
addp:()=>{S.names.push('');draw();document.getElementById('n'+(S.names.length-1)).focus()},delp:x=>{S.names.splice(x,1);draw()},
inc:x=>{const L=LIM[x];if(S[x]+L.d<=L.max())S[x]+=L.d;else if(L.why)msg=L.why;L.on?.();draw();msg=''},
dec:x=>{const L=LIM[x];if(S[x]-L.d>=L.min)S[x]-=L.d;L.on?.();draw()},
say:()=>{hush();const u=new SpeechSynthesisUtterance([...document.querySelectorAll('.say')].map(e=>e.textContent).join('. '));u.lang='fr-FR';u.voice=speechSynthesis.getVoices().find(v=>v.lang.startsWith('fr'))||null;u.rate=.95;speechSynthesis.speak(u)}});
