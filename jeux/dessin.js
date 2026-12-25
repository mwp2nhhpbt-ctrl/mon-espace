/* Le faux artiste : un trait chacun sur le même dessin, l'imposteur ne connaît pas le mot. */
GAMES.push({t:'Le faux artiste',d:"Un trait chacun, un tricheur au pinceau",p:'4 à 10 joueurs',set:'fa_set',c:'#ecd2a6',own:v=>v.startsWith('fa_'),
 art:`<circle cx="60" cy="58" r="50" fill="#f8e8cb"/><path d="M26 14h68v62H26z" fill="#7a3b12"/><path d="M32 20h56v50H32z" fill="#fff"/><path d="M38 60q10-34 22-14t24-18" stroke="#1f6feb" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M44 34q8-10 14 0" stroke="#f2452f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M36 76l-10 32M84 76l10 32M60 76v30" stroke="#7a3b12" stroke-width="6" stroke-linecap="round"/><path d="M108 20L84 56l-7 3 1-8 24-35z" fill="#2b1020"/><path d="M78 51l6 5-9 8z" fill="#14804a"/>`});
const PEN=['#1f6feb','#e0301e','#14804a','#c77700','#8a2fb0','#0b8a98','#2b1020','#d6337c','#6b4a2f','#5c7a00'];
Object.assign(V,{
fa_set:()=>`${head()}<h1>Le faux artiste</h1><div class="pan"><p>Tout le monde connaît le mot, sauf un. Chacun ajoute un seul trait au dessin, deux fois. Trop précis : l'imposteur devine le mot. Trop vague : on te soupçonne.</p></div>${who(4,10)}<div class="pan"><h2>À dessiner</h2>${chips(["Animaux","Objets","Lieux","Métiers"],S.adraw,'fa_cat')}</div>${er()}<button class="go" data-a="fa_start">Distribuer les rôles</button>`,
fa_gate:()=>gate(S.a.i,S.a.pl[S.a.i].n,'fa_me'),
fa_role:()=>{const a=S.a,im=a.i===a.imp;return `<div class="mid"><p>Catégorie : <b>${esc(a.cat)}</b></p><div class="cardx"><div class="word">${im?'Faux artiste':esc(a.w)}</div>${im?'<p>Tu ne connais pas le mot. Dessine comme si de rien n\'était.</p>':''}</div><button class="go" data-a="fa_next">${a.i<a.pl.length-1?'Cacher et passer à '+esc(a.pl[a.i+1].n):'Cacher et dessiner'}</button></div>`},
fa_draw:()=>{const a=S.a,i=a.turn%a.pl.length,p=(a.first+i)%a.pl.length;return `${head('quit')}<div class="row"><svg viewBox="0 0 100 100" width="56" aria-hidden="true">${face(p)}</svg><div><h2>${esc(a.pl[p].n)}, un seul trait</h2><small>${esc(a.cat)}, tour ${Math.floor(a.turn/a.pl.length)+1} sur 2</small></div></div><canvas id="cv" aria-label="Dessin commun"></canvas><div class="two"><button data-a="fa_undo" ${a.cur?'':'disabled'}>Refaire</button><button class="ok" data-a="fa_ok" ${a.cur?'':'disabled'}>Valider</button></div>`},
fa_vote:()=>`${head('quit')}<h1>Qui est le faux artiste ?</h1><canvas id="cv" aria-label="Dessin commun"></canvas><p>Débattez, puis pointez tous quelqu'un du doigt à trois. Touchez le plus désigné.</p>${grid(S.a.pl,'fa_acc')}`,
fa_res:()=>{const a=S.a,ok=a.acc===a.imp;return `<div class="mid"><div style="width:140px">${ava(a.acc,ok)}</div><h1>${ok?esc(a.pl[a.imp].n)+' est démasqué·e':esc(a.pl[a.acc].n)+' était un vrai artiste'}</h1>${ok?`<p>Dernière chance : si tu trouves le mot, tu gagnes quand même.</p><input id="fag" placeholder="Le mot dessiné" aria-label="Le mot dessiné" autocomplete="off">${er()}<button class="go" data-a="fa_guess">Valider ma réponse</button>`:'<button class="go" data-a="fa_lose">Voir qui c\'était</button>'}</div>`},
fa_end:()=>{const a=S.a;return `<div class="mid"><h1>${a.win?'Le faux artiste gagne':'Les artistes gagnent'}</h1><p>C'était <b>${esc(a.pl[a.imp].n)}</b>. Le mot : <b>${esc(a.w)}</b>.</p><canvas id="cv" aria-label="Dessin final"></canvas><button class="go" data-a="fa_start">Rejouer</button><button class="txt" data-a="nav" data-x="fa_set">Changer les joueurs</button></div>`}
});
const paint=()=>{const c=document.getElementById('cv');if(!c)return;const w=c.clientWidth,r=devicePixelRatio||1;c.width=w*r;c.height=w*r;const x=c.getContext('2d');x.scale(w*r,w*r);x.lineCap=x.lineJoin='round';for(const s of[...S.a.st,...(S.a.cur?[S.a.cur]:[])]){x.strokeStyle=x.fillStyle=PEN[s.p%10];x.lineWidth=.014;x.beginPath();s.d.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));if(s.d.length<2){x.arc(...s.d[0],.009,0,7);x.fill()}else x.stroke()}};
AFTER.fa_vote=AFTER.fa_end=paint;
AFTER.fa_draw=()=>{paint();const c=document.getElementById('cv'),a=S.a;let on=null;const pt=e=>{const r=c.getBoundingClientRect(),k=v=>Math.round(Math.max(0,Math.min(1,v))*1e3)/1e3;return[k((e.clientX-r.left)/r.width),k((e.clientY-r.top)/r.height)]};
 c.onpointerdown=e=>{if(a.cur||on!==null)return;e.preventDefault();on=e.pointerId;try{c.setPointerCapture(on)}catch{}a.cur={p:(a.first+a.turn%a.pl.length)%a.pl.length,d:[pt(e)]};paint()};
 c.onpointermove=e=>{if(e.pointerId===on){a.cur.d.push(pt(e));paint()}};
 c.onpointerup=c.onpointercancel=e=>{if(e.pointerId===on){on=null;draw()}}};
addEventListener('resize',paint);
Object.assign(A,{
fa_cat:x=>tog('adraw',x),
fa_start:()=>{const p=players(4,10);if(!p)return;if(!S.adraw.length)return fail('Choisis au moins une catégorie.');const cat=pick(S.adraw);S.a={pl:p.map(n=>({n})),cat,w:frais('dessin',CARDS[cat])[0],imp:rnd(p.length),first:rnd(p.length),i:0,turn:0,st:[],cur:null};nav('fa_gate')},
fa_me:()=>nav('fa_role'),fa_next:()=>nav(++S.a.i<S.a.pl.length?'fa_gate':'fa_draw'),
fa_undo:()=>{S.a.cur=null;draw()},fa_ok:()=>{const a=S.a;a.st.push(a.cur);a.cur=null;nav(++a.turn<a.pl.length*2?'fa_draw':'fa_vote')},
fa_acc:x=>{S.a.acc=+x;nav('fa_res')},fa_lose:()=>{S.a.win=true;nav('fa_end')},
fa_guess:()=>{const v=document.getElementById('fag').value;if(!v.trim())return fail('Écris un mot.');S.a.win=near(v,S.a.w);nav('fa_end')}
});
