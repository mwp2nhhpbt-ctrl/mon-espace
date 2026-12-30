/* Le chapeau : trois manches en équipes */
GAMES.push({t:'Le chapeau',d:'Tout dire, un seul mot, puis mimer',p:'2 à 5 équipes',set:'tset',c:'var(--yel)',own:v=>/^(tset|tready|tplay|trecap|tm|tend)$/.test(v),
 art:`<circle cx="60" cy="58" r="50" fill="#ffd973"/><g transform="rotate(-18 40 34)"><rect x="16" y="14" width="42" height="28" rx="4" fill="#fff"/></g><g transform="rotate(14 78 30)"><rect x="58" y="10" width="42" height="30" rx="4" fill="#fff"/></g><path d="M20 50h80l-9 50q-31 9-62 0z" fill="#2b1020"/><path d="M22 60h76l-3 14H25z" fill="#f2452f"/><ellipse cx="60" cy="50" rx="54" ry="8" fill="#43203a"/><ellipse cx="60" cy="49" rx="38" ry="4" fill="#1a0813"/>`});
LIM.n={d:5,min:10,max:()=>80};LIM.sec={d:5,min:15,max:()=>120};
const RULES=["Tout dire","Un seul mot","Mimer","La statue"],RT=["Parle autant que tu veux, sans dire le nom ni un mot de la même famille.","Un seul mot par carte, et rien d'autre. Ton équipe s'en souvient ?","Plus un mot : tu mimes. Les bruitages sont permis.","Une seule pose, figée, sans bruit. Tu peux juste changer de pose une fois par carte."];
const deck=()=>[...new Set([...S.pals.split(/[\n,;]/).map(s=>s.trim()).filter(Boolean)])];
/* Partagé avec le quiz */
const teamsPan=()=>`<div class="pan"><h2>Équipes</h2>${S.teams.map((n,i)=>`<div class="row"><input id="t${i}" data-t="${i}" value="${esc(n)}" maxlength="20" aria-label="Équipe ${i+1}" autocomplete="off">${S.teams.length>2?`<button data-a="delt" data-x="${i}" aria-label="Retirer l'équipe ${i+1}">×</button>`:''}</div>${meIn(i)}`).join('')}<small>Les prénoms sont facultatifs. Ils s'affichent sous le nom de l'équipe.</small>${S.teams.length<5?'<button data-a="addt">Ajouter une équipe</button>':''}</div>`;
const tnames=()=>{const t=S.teams.map(s=>s.trim());if(t.some(x=>!x)||new Set(t.map(x=>x.toLowerCase())).size<t.length)return fail('Donne un nom différent à chaque équipe.');return t};
const tstart=()=>{const t=tnames();if(!t)return;const pals=deck(),mp=mix(pals).slice(0,S.n),all=[...mp,...frais('cartes',S.tc.flatMap(c=>CARDS[c]).filter(x=>!pals.includes(x)),S.n-mp.length)];
 if(all.length<10)return fail('Il faut au moins 10 cartes : ajoute une catégorie ou des proches.');
 S.t={all,bag:mix(all),m:0,team:rnd(t.length),nm:S.tx.includes('statue')?4:3,gold:S.tx.includes('or')?mix(all).slice(0,Math.ceil(all.length/6)):[],pts:t.map(()=>[0,0,0,0]),got:[],end:0,names:t};nav('tready')};
AFTER.tplay=()=>timer(S.t.end,S.sec,stop);
const tnm=()=>S.t.nm||3,tgold=c=>!!S.t.gold?.includes(c);
const stop=()=>{clearInterval(tick);nav('trecap')};
const tot=i=>S.t.pts[i].reduce((a,b)=>a+b,0);
const score=()=>`<div class="sc">${S.t.names.map((n,i)=>[n,i]).sort((a,b)=>tot(b[1])-tot(a[1])).map(([n,i])=>`<div><span><b>${esc(n)}</b>${mems(i)}</span><span>${S.t.pts[i].slice(0,S.t.m+1).join(' + ')} = <b>${tot(i)}</b></span></div>`).join('')}</div>`;

Object.assign(V,{
tset:()=>`${head()}<h1>Le chapeau</h1>${teamsPan()}
<div class="pan"><h2>Cartes</h2>${chips(Object.keys(CARDS),S.tc,'tcat')}<label for="pals"><b>Vos proches</b><br><small>Prénoms séparés par des virgules. Ils sont toujours dans le chapeau.</small></label><input id="pals" value="${esc(S.pals)}" placeholder="Tonton Marc, la prof d'espagnol" autocomplete="off"></div>
<div class="pan">${step('Nombre de cartes','n',S.n)}${step('Secondes par tour','sec',S.sec)}</div>${xrules('tx',[['statue','Manche 4 : la statue','Après le mime, une seule pose figée par carte, sans un bruit.'],['or','Cartes en or','Une carte sur six vaut 2 points, à chaque manche.'],['passe','Passer coûte cher','Chaque carte passée fait perdre 3 secondes.']])}${er()}<button class="go" data-a="tstart">Remplir le chapeau</button>`,
tready:()=>{const t=S.t;return `${head('quit')}<div class="mid"><p><b>Manche ${t.m+1} sur ${tnm()}</b></p><h1>${RULES[t.m]}</h1><p>${RT[t.m]}</p><div class="cardx" style="min-height:130px"><span>Le téléphone va à</span><h2 style="font-size:34px">${esc(t.names[t.team])}</h2>${mem(t.team).length?`<b>${memt(t.team)}</b>`:''}<span>${t.bag.length} carte${t.bag.length>1?'s':''} dans le chapeau</span></div><button class="go" data-a="tgo">Lancer le chrono</button>${score()}${memBtn()}</div>`},
tplay:()=>{const t=S.t;return `${clock()}<p style="text-align:center"><b>${RULES[t.m]}</b>, ${t.got.length} trouvée${t.got.length>1?'s':''}</p><div class="mid"><div class="cardx" ${tgold(t.bag[0])?'style="background:var(--ink);color:var(--yel)"':''}>${tgold(t.bag[0])?'<span>Carte en or, 2 points</span>':''}<div class="word">${esc(t.bag[0])}</div></div></div><div class="two"><button data-a="skip" ${t.bag.length<2?'disabled':''}>Passer${S.tx.includes('passe')?' (−3 s)':''}</button><button class="ok" data-a="got">Trouvé</button></div>`},
trecap:()=>{const t=S.t,k=t.got.filter(x=>x[1]).length;return `<div class="mid"><h1>${k} carte${k>1?'s':''} pour ${esc(t.names[t.team])}</h1>${t.got.length?`<p>Une erreur ? Touche la carte pour la remettre dans le chapeau.</p><div class="wrap" style="justify-content:center">${t.got.map(([c,on],i)=>`<button class="chip" data-a="flip" data-x="${i}" aria-pressed="${on}">${esc(c)}</button>`).join('')}</div>`:'<p>Ça arrive aux meilleurs.</p>'}<button class="go" data-a="tnext">Valider le tour</button></div>`},
tm:()=>`<div class="mid"><h1>Fin de la manche ${S.t.m+1}</h1>${score()}<button class="go" data-a="tman">Manche ${S.t.m+2} : ${RULES[S.t.m+1].toLowerCase()}</button></div>`,
tend:()=>{const m=Math.max(...S.t.names.map((_,i)=>tot(i))),w=S.t.names.filter((_,i)=>tot(i)===m);return `<div class="mid"><h1>${w.length>1?'Égalité : '+esc(w.join(' et ')):'Victoire : '+esc(w[0])}</h1>${score()}<button class="go" data-a="tstart">Rejouer avec d'autres cartes</button><button class="txt" data-a="nav" data-x="home">Accueil</button></div>`}

});
Object.assign(A,{
tcat:x=>tog('tc',x),
addt:()=>{S.teams.push('Équipe '+(S.teams.length+1));draw()},delt:x=>{S.teams.splice(x,1);S.mem?.splice(x,1);draw()},tstart,
tgo:()=>{sound();S.t.got=[];S.t.bag=mix(S.t.bag);S.t.end=Date.now()+S.sec*1000;nav('tplay')},
got:()=>{const t=S.t;t.got.push([t.bag.shift(),true]);t.bag.length?draw():stop()},skip:()=>{S.t.bag.push(S.t.bag.shift());if(S.tx.includes('passe'))S.t.end-=3000;draw()},
flip:x=>{S.t.got[x][1]=!S.t.got[x][1];draw()},
tnext:()=>{const t=S.t;for(const[c,on]of t.got)on?t.pts[t.team][t.m]+=tgold(c)?2:1:t.bag.push(c);t.got=[];t.team=(t.team+1)%t.names.length;nav(t.bag.length?'tready':t.m<tnm()-1?'tm':'tend')},
tman:()=>{S.t.m++;S.t.bag=mix(S.t.all);nav('tready')}
});
