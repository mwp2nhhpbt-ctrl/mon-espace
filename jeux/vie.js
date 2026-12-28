/* Quelle vie ! — les règles, sans aucun affichage. Tout l'état tient dans g. */
const VCOUP={
licencie:{fam:'cdi',non:v=>!v.job?'n\'a pas de travail':0,tx:'perd son travail',f:v=>{v.job=null;v.promo=0;v.nb.vire++}},
divorce:{non:v=>!v.marie?'n\'est pas en couple':0,tx:'perd son mariage',txd:'Fait sauter un mariage. Si une liaison est en cours, les enfants partent aussi.',f:v=>{v.marie=null;v.nb.div++;if(v.amant){v.amant=null;const n=v.enf.length;v.enf=[];return n?'perd son mariage, sa liaison et '+(n>1?`ses ${n} enfants`:'son enfant'):'perd son mariage et sa liaison'}}},
malade:{fam:'sante',non:v=>v.malade?'est déjà malade':!v.job?'n\'a pas de travail':0,tx:'tombe malade : sa prochaine paie servira à guérir',f:v=>{v.malade=true}},
impots:{fam:'fisc',non:v=>v.arg<2?'n\'a presque rien':0,tx:'perd la moitié de son argent',f:v=>{const p=Math.ceil(v.arg/2);v.arg-=p;return `perd ${veu(p)}`}},
incendie:{non:v=>!v.mais.length?'n\'a pas de logement':0,tx:'perd son logement le moins cher',f:v=>{const m=[...v.mais].sort((a,b)=>a.prix-b.prix)[0];v.mais.splice(v.mais.indexOf(m),1);return `perd : ${m.t}`}},
redouble:{non:v=>v.job?'travaille déjà':!v.et?'n\'a pas fait d\'études':0,tx:'perd 2 années d\'études',f:v=>{const n=Math.min(2,v.et);v.et-=n;return `perd ${n} année${n>1?'s':''} d'études`}},
rateau:{non:v=>v.marie?'est en couple':!v.renc?'n\'a rencontré personne':0,tx:'perd 2 rencontres',f:v=>{const n=Math.min(2,v.renc);v.renc-=n;return `perd ${n} rencontre${n>1?'s':''}`}},
vol:{non:v=>!v.arg?'n\'a pas un sou':0,tx:'se fait voler',f:(v,m)=>{const n=Math.min(2,v.arg);v.arg-=n;m.arg+=n;return `se fait voler ${veu(n)}`}}};
const VPROT={cdi:'ne peut pas être licencié',fisc:'échappe aux impôts',sante:'n\'est jamais malade'};
const VNOM={etude:'Études',metier:'Métier',paie:'Paie',renc:'Rencontre',mariage:'Mariage',enfant:'Enfant',maison:'Logement',plaisir:'Plaisir',animal:'Animal',amant:'Liaison secrète',heritage:'Argent',piston:'Coup de pouce',promo:'Augmentation',assur:'Protection',duel:'Duel',echange:'Échange'};
const veu=n=>n?n+'\u00a0000\u00a0€':'0\u00a0€',vbo=n=>`${n<0?'':'+'}${n} bonheur`;
const vcoup=c=>c.k in VCOUP;
const vhas=(l,x)=>l.includes(x);
/* Bonheur d'une vie, poste par poste */
const vpts=v=>({etudes:v.et,travail:v.job?v.job.pts+v.promo:0,argent:v.arg,amour:v.renc+(v.marie?4:0)+(v.amant?3:0),enfants:v.enf.length*3,logement:v.mais.reduce((a,m)=>a+m.pts,0),plaisirs:v.pla.reduce((a,m)=>a+m.pts,0)+v.ani.length*2});
const vtot=v=>Object.values(vpts(v)).reduce((a,b)=>a+b,0);
const vpaie=v=>v.job.paie+v.promo;
/* Ce que fait une carte, en une phrase */
const vfait=c=>({etude:()=>`+${c.a} année${c.a>1?'s':''} d'études, +${c.a} bonheur`,metier:()=>`${c.an?`Il faut ${c.an} année${c.an>1?'s':''} d'études`:'Sans études'}. ${c.paie?veu(c.paie)+' par paie':'Aucune paie'}, ${vbo(c.pts)}${c.prot?'. '+VPROT[c.prot][0].toUpperCase()+VPROT[c.prot].slice(1):''}`,paie:()=>'Tu touches la paie de ton métier',renc:()=>'+1 bonheur. Il en faut au moins une pour se marier',mariage:()=>'+4 bonheur. Permet d\'avoir des enfants',enfant:()=>'+3 bonheur',maison:()=>`Coûte ${veu(c.prix)}, ${vbo(c.pts)}`,plaisir:()=>`Coûte ${veu(c.prix)}, ${vbo(c.pts)}`,animal:()=>'+2 bonheur, et personne ne peut te l\'enlever',amant:()=>'+3 bonheur, mais un divorce emporterait aussi les enfants',heritage:()=>`Tu gagnes ${veu(3)}`,piston:()=>'Ton prochain métier ne demandera aucune étude',promo:()=>`${veu(1)} de plus à chaque paie, +1 bonheur. Perdu avec le travail`,assur:()=>'Bloque le prochain coup bas contre toi',duel:()=>`Défie quelqu'un pour de vrai. Le perdant donne jusqu'à ${veu(3)}`,echange:()=>'Échange toutes tes cartes avec quelqu\'un'}[c.k]||(()=>{const x=VCOUP[c.k];return x.txd||(c.k==='vol'?`Vole jusqu'à ${veu(2)}`:'La victime '+x.tx)}))();
/* Pourquoi une carte n'est pas jouable (0 = jouable) */
const vnon=(g,i,c)=>{const v=g.l[i];switch(c.k){
case'etude':return v.et>=6?'Tu as déjà 6 années, le maximum':0;
case'metier':return v.pist||v.et>=c.an?0:`Il te manque ${c.an-v.et} année${c.an-v.et>1?'s':''} d'études`;
case'paie':return !v.job?'Il te faut un métier':!vpaie(v)&&!v.malade?'Ton métier ne paie rien':0;
case'promo':return !v.job?'Il te faut un métier':v.promo>=2?'Déjà deux augmentations':0;
case'renc':return v.marie?'Tu es en couple':v.renc>=5?'Déjà 5 rencontres, le maximum':0;
case'mariage':return v.marie?'Tu es déjà en couple':!v.renc?'Il te faut une rencontre':0;
case'enfant':case'amant':return !v.marie?'Il faut être en couple':c.k==='amant'&&v.amant?'Une seule liaison à la fois':0;
case'maison':case'plaisir':return v.arg<c.prix?`Il te manque ${veu(c.prix-v.arg)}`:0;
case'assur':return v.assur?'Tu es déjà protégé':0;
case'piston':return v.pist?'Tu en as déjà un':0;
case'animal':case'heritage':return 0}
return vcib(g,i,c).some(x=>!x.non)?0:'Personne à viser pour l\'instant'};
/* Cibles d'une carte : [{i, non}] */
const vcib=(g,i,c)=>c.k in VCOUP||c.k==='duel'||c.k==='echange'?g.l.map((v,j)=>({i:j,non:c.k==='echange'?0:c.k==='duel'?(!g.l[i].arg?'tu n\'as rien à miser':!v.arg?'n\'a rien à miser':0):v.abri?'vient déjà de prendre un coup':(VCOUP[c.k].fam&&v.job?.prot===VCOUP[c.k].fam?VPROT[v.job.prot]:VCOUP[c.k].non(v))})).filter(x=>x.i!==i):null;
/* Fabrique n cartes en respectant les poids ; textes sans répétition tant qu'il en reste */
const vfab=(n,mode)=>{const T=mode==='mix'?['tp','tr']:[mode],P={...VPOIDS};if(mode==='tp')delete P.amant;
 const som=Object.values(P).reduce((a,b)=>a+b,0),q=Object.keys(P).map(k=>({k,e:P[k]*n/som}));let L=[];q.forEach(o=>{o.n=Math.floor(o.e);o.r=o.e-o.n});let m=n-q.reduce((a,o)=>a+o.n,0);[...q].sort((a,b)=>b.r-a.r).slice(0,m).forEach(o=>o.n++);
 let id=0;for(const{k,n:nb}of q){const src=T.flatMap(t=>({metier:VMET,maison:VMAI,plaisir:VPLA}[k]||VTX[k])[t]||[]);let f=[];while(f.length<nb)f.push(...mix(src));for(const x of f.slice(0,nb))L.push(k==='metier'?{k,t:x[0],an:x[1],paie:x[2],pts:x[3],d:x[4],prot:x[5]}:k==='maison'||k==='plaisir'?{k,t:x[0],prix:x[1],pts:x[2],d:x[3]}:k==='etude'?{k,t:x[0],d:x[1],a:x[2]||1}:{k,t:x[0],d:x[1]})}
 L=mix(L);L.forEach(c=>c.id=id++);return L};
const vneuf=(noms,ico)=>({n:noms,ico,main:[],et:0,job:null,promo:0,arg:0,renc:0,marie:null,amant:null,enf:[],mais:[],pla:[],ani:[],malade:false,assur:false,pist:false,abri:false,recu:[],nb:{div:0,vire:0,mar:0,coup:0,subi:0,jet:0,duel:0,met:0}});
/* noms : une entrée par vie. tours : tours joués par vie. Une carte part de la pioche à chaque tour : tout le monde joue autant. */
const vcree=(noms,tours,mode)=>{const n=noms.length,L=vfab(n*5+3+n*tours,mode),g={tours,mode,i:rnd(n),n:0,ph:'passe',seq:Date.now()%1e9,l:noms.map((x,i)=>vneuf(x.n,x.ico)),der:null,jrn:[]};
 /* Chaque main de départ contient au moins une carte d'études et un métier accessible vite, s'il en reste */
 for(const v of g.l){const e=L.findIndex(c=>c.k==='etude');v.main.push(L.splice(e,1)[0]);const m=L.findIndex(c=>c.k==='metier'&&c.an<3&&c.paie);if(m>=0)v.main.push(L.splice(m,1)[0]);while(v.main.length<5)v.main.push(L.pop())}
 g.vit=[L.pop(),L.pop(),L.pop()];g.pio=L;return g};
const vdit=(g,tx,o={})=>{g.der={id:(g.der?.id||0)+1,tx,...o};g.jrn.unshift(tx);g.jrn.length=Math.min(g.jrn.length,30)};
const vfin=g=>{const v=g.l[g.i];v.abri=false;v.recu=[];g.n++;if(!g.pio.length||g.n>=g.tours*g.l.length){g.ph='fin'}else{g.i=(g.i+1)%g.l.length;g.ph='passe'}};
/* Une action venue du téléphone. Renvoie faux si elle n'est pas permise : l'état ne bouge pas. */
const vagir=(g,a,x,y)=>{const v=g.l[g.i];const ok=()=>{g.seq++;return true};
 if(a==='ouvre'&&g.ph==='passe'){g.ph='tire';return ok()}
 if(a==='tire'&&g.ph==='tire'){if(x==='p'){const c=g.pio.pop();if(!c)return false;v.main.push(c);v.neuf=c.id}else{const k=g.vit.findIndex(c=>c.id===+x);if(k<0)return false;const c=g.vit.splice(k,1)[0];v.main.push(c);v.neuf=c.id;const r=g.pio.pop();if(r)g.vit.push(r);vdit(g,`${v.n} prend « ${c.t} » dans la vitrine`)}g.ph='joue';return ok()}
 if(a==='jette'&&g.ph==='joue'){const k=v.main.findIndex(c=>c.id===+x);if(k<0)return false;const c=v.main.splice(k,1)[0];g.vit.push(c);if(g.vit.length>3)g.vit.shift();v.nb.jet++;vdit(g,`${v.n} se débarrasse de « ${c.t} »`,{k:c.k,qui:g.i});vfin(g);return ok()}
 if(a==='duel'&&g.ph==='duel'){const d=g.duel,j=+x;if(j!==g.i&&j!==d.c)return false;const w=g.l[j],p=g.l[j===g.i?d.c:g.i];w.arg+=d.m;p.arg-=d.m;w.nb.duel++;vdit(g,`${w.n} gagne le duel et prend ${veu(d.m)} à ${p.n}`,{k:'duel',qui:j,sur:j===g.i?d.c:g.i,gros:1});if(j!==g.i)0;else p.recu.push(`${w.n} t'a pris ${veu(d.m)} en duel`);g.duel=null;vfin(g);return ok()}
 if(a==='joue'&&g.ph==='joue'){const k=v.main.findIndex(c=>c.id===+x);if(k<0)return false;const c=v.main[k];if(vnon(g,g.i,c))return false;
  const cb=vcib(g,g.i,c);let t=null;if(cb){const o=cb.find(o=>o.i===+y);if(!o||o.non)return false;t=g.l[o.i]}
  v.main.splice(k,1);let tx,o={k:c.k,qui:g.i,d:c.d};
  switch(c.k){
  case'etude':v.et=Math.min(6,v.et+c.a);tx=`${v.n} étudie : ${c.t}`;break;
  case'metier':{const a=v.job;v.job=c;v.promo=0;v.nb.met++;if(v.pist&&v.et<c.an)v.pist=false;if(c.prot==='sante')v.malade=false;tx=`${v.n} devient : ${c.t}`+(a?` (avant : ${a.t})`:'');break}
  case'paie':if(v.malade){v.malade=false;tx=`${v.n} dépense sa paie pour guérir`}else{v.arg+=vpaie(v);tx=`${v.n} touche ${veu(vpaie(v))}`}break;
  case'renc':v.renc++;tx=`${v.n} fait une rencontre : ${c.t}`;break;
  case'mariage':v.marie=c;v.nb.mar++;tx=`${v.n} se marie : ${c.t}`;o.gros=1;break;
  case'enfant':v.enf.push(c);tx=`${v.n} a un enfant : ${c.t}`;break;
  case'amant':v.amant=c;tx=`${v.n} a une liaison : ${c.t}`;o.gros=1;break;
  case'maison':v.arg-=c.prix;v.mais.push(c);tx=`${v.n} s'installe : ${c.t}`;if(c.prix>6)o.gros=1;break;
  case'plaisir':v.arg-=c.prix;v.pla.push(c);tx=`${v.n} s'offre : ${c.t}`;break;
  case'animal':v.ani.push(c);tx=`${v.n} adopte : ${c.t}`;break;
  case'heritage':v.arg+=3;tx=`${v.n} gagne ${veu(3)} : ${c.t}`;break;
  case'piston':v.pist=true;tx=`${v.n} a un piston pour son prochain métier`;break;
  case'promo':v.promo++;tx=`${v.n} gagne ${veu(1)} de plus par paie : ${c.t}`;break;
  case'assur':v.assur=true;tx=`${v.n} se protège : ${c.t}`;break;
  case'echange':[v.main,t.main]=[t.main,v.main];/* le compte de cartes est le même : 5 et 5 */t.recu.push(`${v.n} a échangé toutes ses cartes avec les tiennes`);tx=`${v.n} échange toutes ses cartes avec ${t.n}`;o.sur=+y;o.gros=1;break;
  case'duel':g.duel={c:+y,m:Math.min(3,v.arg,t.arg),t:c.t,d:c.d};g.ph='duel';vdit(g,`${v.n} défie ${t.n} : ${c.t}`,o);return ok();
  default:{o.sur=+y;o.gros=1;o.coup=1;o.t=c.t;v.nb.coup++;
   if(t.assur){t.assur=false;o.rate=1;tx=`« ${c.t} » contre ${t.n} : protection, rien ne se passe !`;t.recu.push(`${v.n} t'a envoyé « ${c.t} », ta protection t'a sauvé`)}
   else{const r=VCOUP[c.k].f(t,v)||VCOUP[c.k].tx;t.nb.subi++;t.abri=true;tx=`« ${c.t} » : ${t.n} ${r}`;t.recu.push(`${v.n} t'a envoyé « ${c.t} »`)}}}
  vdit(g,tx,o);vfin(g);return ok()}
 return false};
/* Ce que le téléphone reçoit : la main de la personne dont c'est le tour, et seulement après « C'est moi » */
const vvue=g=>{const m=g.ph==='tire'||g.ph==='joue';return{seq:g.seq,i:g.i,n:g.n,tours:g.tours,ph:g.ph,duel:g.duel||null,vit:g.vit,pio:g.pio.length,der:g.der,l:g.l.map((v,i)=>{const{main,neuf,recu,nb,...r}=v;return i===g.i&&m?{...r,main,neuf,recu}:r})}};
const vage=g=>Math.min(80,18+Math.floor(Math.floor(g.n/g.l.length)*62/g.tours));
/* L'histoire d'une vie, pour la fin */
const vbio=(v,i=0)=>{const de=l=>l[i%l.length];const n=v.nb,L=[];const nb=(k,s,p)=>k===1?'un '+s:k+' '+(p||s+'s');
 L.push(v.job?`Finit ${v.job.t.toLowerCase()}${n.met>2?` après ${n.met} métiers`:''}.`:n.vire?'Finit sans emploi, et ce n\'est pas faute d\'avoir essayé.':'N\'a jamais trop travaillé.');
 L.push(v.marie?(n.mar>1?`En couple, au ${n.mar}e mariage${v.amant?', avec une liaison en prime':''}.`:v.amant?'En couple, avec une liaison que tout le monde connaît.':'En couple depuis toujours.'):n.div?`${n.div>1?n.div+' divorces':'Un divorce'}, et beaucoup de recul.`:v.renc>2?`Jamais en couple, mais ${v.renc} belles rencontres.`:de(['Vit seul, et très bien.','A gardé son cœur au frais.','Toujours sur le marché, à bon entendeur.','N\'a jamais partagé sa couette.']));
 const f=[v.enf.length&&nb(v.enf.length,'enfant'),v.ani.length&&nb(v.ani.length,'animal','animaux')].filter(Boolean);if(f.length)L.push(`Laisse ${f.join(' et ')}.`);
 L.push(v.mais.length?`Habite : ${[...v.mais].sort((a,b)=>b.pts-a.pts)[0].t.toLowerCase()}.`:de(['Dort sur le canapé des autres.','Aucune adresse connue.','A rendu son double de clés à ses parents, puis l\'a redemandé.']));
 if(v.pla.length)L.push(`Meilleur souvenir : ${[...v.pla].sort((a,b)=>b.pts-a.pts)[0].t.toLowerCase()}.`);
 if(n.coup>2)L.push(`${n.coup} coups bas envoyés, aucun regret.`);else if(n.subi>2)L.push(`${n.subi} coups bas reçus, toujours debout.`);return L};
