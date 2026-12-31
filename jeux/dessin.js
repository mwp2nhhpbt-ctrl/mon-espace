/* Le faux artiste : un trait chacun sur le même dessin, l'imposteur a un autre mot (ressemblant ou contraire), ou rien du tout selon S.afx (p, c, r).
   S.a.w2 = le mot du faux artiste, S.a.fx = le réglage de la partie. Une partie d'avant n'a ni l'un ni l'autre : il n'a rien. */
GAMES.push({t:'Le faux artiste',d:"Un trait chacun, un tricheur au pinceau",p:'4 à 10 joueurs',set:'fa_set',c:'#ecd2a6',own:v=>v.startsWith('fa_'),
 art:`<circle cx="60" cy="58" r="50" fill="#f8e8cb"/><path d="M26 14h68v62H26z" fill="#7a3b12"/><path d="M32 20h56v50H32z" fill="#fff"/><path d="M38 60q10-34 22-14t24-18" stroke="#1f6feb" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M44 34q8-10 14 0" stroke="#f2452f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M36 76l-10 32M84 76l10 32M60 76v30" stroke="#7a3b12" stroke-width="6" stroke-linecap="round"/><path d="M108 20L84 56l-7 3 1-8 24-35z" fill="#2b1020"/><path d="M78 51l6 5-9 8z" fill="#14804a"/>`});
const FAFX={p:'Un mot ressemblant',c:'Un mot contraire',r:'Rien'},FAEX={p:"Exemple : tout le monde dessine un chien, le faux artiste dessine un loup. Personne ne sait qui a l'autre mot, même pas lui.",c:"Exemple : tout le monde dessine le soleil, le faux artiste dessine la lune. Personne ne sait qui a l'autre mot, même pas lui.",r:"Il sait qu'il est le faux artiste, et il doit bluffer sans connaître le mot."};
const fanote=a=>a.w2?`Un joueur a un mot ${a.fx==='c'?'contraire':'ressemblant'}. C'est peut-être toi.`:'';
Object.assign(V,{
fa_set:()=>`${head()}<h1>Le faux artiste</h1><div class="pan"><p>Tout le monde a le même mot, sauf un : le faux artiste. Chacun ajoute un seul trait au dessin, deux fois. Trop précis : tu aides le faux artiste. Trop vague : on te soupçonne.</p></div><div class="pan"><h2>Que reçoit le faux artiste ?</h2><div class="wrap">${Object.keys(FAFX).map(k=>`<button class="chip" data-a="fa_fx" data-x="${k}" aria-pressed="${S.afx===k}">${FAFX[k]}</button>`).join('')}</div><p>${FAEX[S.afx]}</p></div>${who(4,10)}${S.afx==='c'?'':`<div class="pan"><h2>À dessiner</h2>${chips(Object.keys(DPROCHE),S.adraw,'fa_cat')}</div>`}${er()}<button class="go" data-a="fa_start">Distribuer les rôles</button>${VOK?`<button data-a="fa_phones">Chacun dessine sur son téléphone</button>`:`<p>Pour dessiner chacun sur son téléphone, ouvre <a href="${VSITE}">la version Internet de l'appli</a>.</p>`}`,
fa_gate:()=>gate(S.a.i,S.a.pl[S.a.i].n,'fa_me'),
fa_role:()=>{const a=S.a,im=a.i===a.imp&&!a.w2;return `<div class="mid"><p>Catégorie : <b>${esc(a.cat)}</b></p><div class="cardx"><div class="word">${im?'Faux artiste':esc(famot(a,a.i))}</div>${im?'<p>Tu ne connais pas le mot. Dessine comme si de rien n\'était.</p>':a.w2?`<p>${fanote(a)}</p>`:''}</div><button class="go" data-a="fa_next">${fasuiv(a.i)<a.pl.length?'Cacher et passer à '+esc(a.pl[fasuiv(a.i)].n):'Cacher et dessiner'}</button></div>`},
fa_draw:()=>{const a=S.a,i=a.turn%a.pl.length,p=(a.first+i)%a.pl.length;return `${head('quit')}<div class="row"><svg viewBox="0 0 100 100" width="56" aria-hidden="true">${face(p)}</svg><div><h2>${esc(a.pl[p].n)}, un seul trait</h2><small>${esc(a.cat)}, tour ${Math.floor(a.turn/a.pl.length)+1} sur 2${fatelde(p)?'. Trace sur ton téléphone.':''}</small></div></div><canvas id="cv" aria-label="Dessin commun"></canvas><div class="two"><button data-a="fa_undo" ${a.cur?'':'disabled'}>Refaire</button><button class="ok" data-a="fa_ok" ${a.cur?'':'disabled'}>Valider</button></div>${VOK?`<button class="txt" data-a="fa_phones">${a.tel?'Revoir le QR code':'Dessiner chacun sur son téléphone'}</button>`:''}`},
fa_vote:()=>`${head('quit')}<h1>Qui est le faux artiste ?</h1><canvas id="cv" aria-label="Dessin commun"></canvas><p>Débattez, puis pointez tous quelqu'un du doigt à trois. Touchez le plus désigné.</p>${grid(S.a.pl,'fa_acc')}`,
fa_res:()=>{const a=S.a,ok=a.acc===a.imp;return `<div class="mid"><div style="width:140px">${ava(a.acc,ok)}</div><h1>${ok?esc(a.pl[a.imp].n)+' est démasqué·e':esc(a.pl[a.acc].n)+' était un vrai artiste'}</h1>${ok&&a.fx==='c'?'<button class="go" data-a="fa_pris">Voir les deux mots</button>':ok?`<p>${a.w2?`Ton mot était <b>${esc(a.w2)}</b>. Dernière chance : si tu trouves celui des autres, tu gagnes quand même.`:'Dernière chance : si tu trouves le mot, tu gagnes quand même.'}</p><input id="fag" placeholder="Le mot dessiné" aria-label="Le mot dessiné" autocomplete="off">${er()}<button class="go" data-a="fa_guess">Valider ma réponse</button>`:'<button class="go" data-a="fa_lose">Voir qui c\'était</button>'}</div>`},
fa_end:()=>{const a=S.a;return `<div class="mid"><h1>${a.win?'Le faux artiste gagne':'Les artistes gagnent'}</h1><p>C'était <b>${esc(a.pl[a.imp].n)}</b>. ${a.w2?`Son mot : <b>${esc(a.w2)}</b>. Celui des autres : <b>${esc(a.w)}</b>.`:`Le mot : <b>${esc(a.w)}</b>.`}</p><canvas id="cv" aria-label="Dessin final"></canvas><button class="go" data-a="fa_start">Rejouer</button><button class="txt" data-a="nav" data-x="fa_set">Changer les joueurs</button></div>`}
});
const paint=()=>{const c=document.getElementById('cv');if(c)peindre(c,[...S.a.st,...(S.a.cur?[S.a.cur]:[])])};
AFTER.fa_vote=AFTER.fa_end=()=>{paint();falie();fapousse()};AFTER.fa_gate=AFTER.fa_role=AFTER.fa_res=()=>{falie();fapousse()};AFTER.fa_tel=()=>{falie();fapousse();fadit=faetat()};
AFTER.fa_draw=()=>{paint();falie();fapousse();const c=document.getElementById('cv'),a=S.a;let on=null;const pt=e=>pointe(c,e);
 c.onpointerdown=e=>{if(a.cur&&!a.cur.tel||on!==null)return;e.preventDefault();on=e.pointerId;try{c.setPointerCapture(on)}catch{}a.cur={p:faqui(a),d:[pt(e)]};paint()};
 c.onpointermove=e=>{if(e.pointerId===on){a.cur.d.push(pt(e));paint()}};
 c.onpointerup=c.onpointercancel=e=>{if(e.pointerId===on){on=null;draw()}}};
addEventListener('resize',paint);
const famot=(a,i)=>i===a.imp&&a.w2||a.w;
const fanew=()=>{const p=players(4,10);if(!p)return;const fx=S.afx;if(fx!=='c'&&!S.adraw.length)return fail('Choisis au moins une catégorie.');const cat=fx==='c'?'Contraires':pick(S.adraw),[w,w2]=fx==='r'?frais('dessin',CARDS[cat]):mix(frais('dessin2',fx==='c'?DCONTRE:DPROCHE[cat])[0].split('|'));S.a={fx,w2,id:liencode(),pl:p.map(n=>({n})),cat,w,imp:rnd(p.length),first:rnd(p.length),i:0,turn:0,st:[],cur:null};return true};
Object.assign(A,{
fa_cat:x=>tog('adraw',x),fa_fx:x=>{S.afx=x;draw()},fa_pris:()=>{S.a.win=false;nav('fa_end')},
fa_start:()=>{const av=S.v==='fa_end'&&S.a?.tel;if(!fanew())return;if(av)return A.fa_phones();nav('fa_gate')},
fa_phones:()=>{if(!VOK)return;sound();if(S.v==='fa_set'&&!fanew())return;S.a.tel=true;S.a.id??=liencode();if(S.v==='fa_draw')S.a.dist=true;S.acode??=liencode();nav('fa_tel')},
fa_tgo:()=>{sound();const a=S.a;if(a.dist)return nav('fa_draw');a.i=fasuiv(-1);if(a.i<a.pl.length)return nav('fa_gate');a.dist=true;nav('fa_draw')},
fa_me:()=>nav('fa_role'),fa_next:()=>{const a=S.a;a.i=fasuiv(a.i);if(a.i<a.pl.length)return nav('fa_gate');a.dist=true;nav('fa_draw')},
fa_undo:()=>{S.a.cur=null;draw()},fa_ok:()=>{const a=S.a;a.st.push({p:a.cur.p,d:a.cur.d});a.cur=null;nav(++a.turn<a.pl.length*2?'fa_draw':'fa_vote')},
fa_acc:x=>{S.a.acc=+x;nav('fa_res')},fa_lose:()=>{S.a.win=true;nav('fa_end')},
fa_guess:()=>{const v=document.getElementById('fag').value;if(!v.trim())return fail('Écris un mot.');S.a.win=near(v,S.a.w);nav('fa_end')}
});

/* Chacun son téléphone : la page trait.html, ouverte par le QR code, montre le rôle et envoie le trait en direct.
   L'ordi garde toute la partie. S.adev : téléphone -> prénom. Un joueur sans téléphone joue toujours sur l'ordi. */
Object.assign(S,{acode:null,adev:{}});
let FL=null,FLc=null,frel=0,ft0=0,fadit='';const favu={},fasig={},fano={};
const faqui=a=>(a.first+a.turn%a.pl.length)%a.pl.length;
const fatelde=i=>S.a.tel&&Object.keys(S.adev).find(k=>S.adev[k]===S.a.pl[i].n);
const favif=k=>k&&Date.now()-(favu[k]||0)<13000;
/* Prochain joueur qui doit lire son rôle sur l'ordi, faute de téléphone */
const fasuiv=i=>{const a=S.a;do i++;while(i<a.pl.length&&fatelde(i));return i};
const faetat=()=>S.a?S.a.pl.map((_,i)=>fatelde(i)?(favif(fatelde(i))?2:1):0).join('')+(frel?'r':Date.now()-ft0>15000?'x':''):'';
const faph=()=>({fa_draw:'draw',fa_vote:'vote',fa_res:'res',fa_end:'end'})[S.v]||(S.a&&S.a.tel&&S.v!=='fa_set'?'role':'salon');
/* Ce qu'un téléphone a le droit de voir : son rôle à lui, jamais celui des autres avant la fin */
const favue=k=>{const a=S.a,ph=faph();if(ph==='salon')return{t:'s',pour:k,sig:'salon',ph};const moi=a.pl.findIndex(p=>p.n===S.adev[k]),pl=a.pl.map((p,i)=>{const o=fatelde(i);return[p.n,o&&o!==k&&favif(o)?1:0]});
 return{t:'s',pour:k,sig:[a.id,ph,a.turn,moi,ph==='end'?a.win:'',moi<0?pl.map(x=>x[1]).join(''):''].join('|'),ph,pl,moi,cat:a.cat,tn:a.turn,g:a.id,qui:ph==='draw'?faqui(a):-1,r:moi<0?null:moi===a.imp&&!a.w2?{im:1}:{w:famot(a,moi),n:fanote(a)},st:a.st.map(s=>[s.p,plie(s.d)]),fin:ph==='end'?{win:!!a.win,imp:a.imp,w:a.w,w2:a.w2}:null}};
const fadonne=(k,force)=>{const v=favue(k);if(force||fasig[k]!==v.sig){fasig[k]=v.sig;FL?.envoie(v)}};
const fapousse=()=>{if(FL)for(const k in favu)if(favif(k))fadonne(k)};
const farecu=o=>{if(!S.v.startsWith('fa_')||typeof o.id!=='string'||!S.a?.tel)return;const a=S.a,k=o.id;favu[k]=Date.now();
 if(o.t==='h'){const v=favue(k);if(o.sig!==v.sig)fadonne(k,true);else{fasig[k]=v.sig;FL.envoie({t:'k',pour:k})}}
 if(o.t==='n'){const i=a.pl.findIndex(p=>p.n===o.nom);if(o.nom==null)delete S.adev[k];else if(i>=0){const q=fatelde(i);if(!q||q===k||!favif(q)){if(q)delete S.adev[q];S.adev[k]=o.nom}}save();fadonne(k,true);fapousse()}
 if(o.t==='d'&&S.v==='fa_draw'){if(o.g!==a.id||o.tn!==a.turn||fatelde(faqui(a))!==k)return fadonne(k,true);if(a.cur&&!a.cur.tel||o.no<=(fano[k]||0)&&!o.fin)return;fano[k]=o.no;
  if(o.nul){a.cur=null;return paint()}const d=deplie(o.d);if(!d.length)return;const neuf=!a.cur;a.cur={p:faqui(a),d,tel:o.no};if(o.fin)A.fa_ok();else if(neuf)draw();else paint()}
 fabouge()};
const fabouge=()=>{if(S.v==='fa_tel'&&fadit!==faetat())draw()};
const falie=async()=>{if(!VOK||!S.acode||!S.a?.tel||FLc===S.acode)return;FL?.ferme();FL=null;const c=FLc=S.acode;frel=0;ft0=Date.now();const l=await lien(c,'ordi',farecu,n=>{const p=frel;frel=n;if(n>p&&S.a)for(const k in fasig)delete fasig[k];fapousse();fabouge()});if(c!==FLc)return l.ferme();FL=l};
setInterval(()=>{if(!FL)return;if(!S.v.startsWith('fa_')){FL.ferme();FL=null;FLc=null;return}fabouge()},1500);
V.fa_tel=()=>{const a=S.a,n=a.pl.filter((_,i)=>fatelde(i)).length,m=a.pl.length-n;return `${head('quit')}<h1>Chacun son téléphone</h1><div class="pan vqp">${vqr('trait.html',S.acode)}<div><p>Vise ce carré avec l'appareil photo de ton téléphone, puis touche le lien et choisis ton prénom.</p><p>Ton rôle secret s'affiche sur ton téléphone, et ton trait apparaît ici en direct.</p></div></div>${!frel&&Date.now()-ft0>15000?'<p class="err" role="alert">Pas de connexion. Vérifie Internet sur cet ordi, ou continuez sur cet écran.</p>':''}<div class="sc" role="status">${a.pl.map((p,i)=>{const k=fatelde(i);return `<div><b>${esc(p.n)}</b><span>${!k?'Pas encore relié':favif(k)?'✓ Relié':'Téléphone en veille'}</span></div>`}).join('')}</div><button class="go" data-a="fa_tgo">${a.dist?'Reprendre le dessin':m===a.pl.length?'Continuer sans téléphone':m?`Montrer le rôle des ${m>1?m+' autres':'autres'} ici`.replace('des autres','du dernier'):'Tout le monde a vu son rôle : on dessine'}</button>${m&&!a.dist&&n?'<small style="text-align:center;display:block">Les joueurs sans téléphone liront leur rôle sur cet écran, chacun son tour.</small>':''}`};
