/* J'embrasse, j'épouse, je tue : une personne choisit en secret, les autres devinent. */
GAMES.push({t:"J'embrasse, j'épouse, je tue",d:'Trois noms, trois sorts, aucun regret',p:'2 à 16 joueurs',set:'tr_set',c:'#cdb0f7',own:v=>v.startsWith('tr_'),
 art:`<circle cx="60" cy="58" r="50" fill="#e3d1fd"/><path d="M60 100Q8 66 14 38q6-24 28-20 12 2 18 14 6-12 18-14 22-4 28 20 6 28-46 62z" fill="#f2452f"/><path d="M60 100Q112 66 106 38q-3-16-16-20 6 44-30 82z" fill="#c92f1d"/><circle cx="48" cy="54" r="15" fill="none" stroke="#ffc42e" stroke-width="6"/><path d="M42 33h12l5 6-11 9-11-9z" fill="#fff"/><path d="M106 6L66 62l8 6 40-54z" fill="#dfe6ee"/><path d="M62 58l16 12-4 5-16-12z" fill="#2b1020"/><path d="M62 66l8 6-10 14-8-6z" fill="#2b1020"/>`});
const FATE=[["J'embrasse",'#f2452f'],["J'épouse",'#14804a'],['Je tue','#2b1020']];
const trdraw=()=>{const r=S.r;r.cat=pick(S.rc);r.trio=frais('trio',TRIO[r.cat],3);r.sel=[null,null,null];r.ans=null};
const trform=a=>`<div class="sc">${S.r.trio.map((n,i)=>`<section class="pan"><h2>${esc(n)}</h2><div class="three">${FATE.map(([t,c],k)=>`<button data-a="tr_put" data-x="${i}${k}" aria-pressed="${S.r.sel[i]===k}" ${S.r.sel[i]===k?`style="background:${c};color:#fff"`:''}>${t}</button>`).join('')}</div></section>`).join('')}</div><button class="go" data-a="${a}" ${S.r.sel.includes(null)?'disabled':''}>Valider</button>`;
Object.assign(V,{
tr_set:()=>`${head()}<h1>J'embrasse, j'épouse, je tue</h1><div class="pan"><p>L'appli tire trois noms. Une personne choisit en secret qui elle embrasse, épouse et tue. Les autres essaient de deviner, puis elle se justifie.</p></div>${who(2,16)}<div class="pan"><h2>Sujets</h2>${chips(Object.keys(TRIO),S.rc,'tr_cat')}</div>${er()}<button class="go" data-a="tr_start">Tirer trois noms</button>`,
tr_gate:()=>gate(S.r.i,S.r.pl[S.r.i].n,'tr_me',`Sujet : ${S.r.cat}. Choisis en secret.`),
tr_pick:()=>`<h1>${esc(S.r.pl[S.r.i].n)}, à toi</h1>${trform('tr_ok')}<button class="txt" data-a="tr_other">Trois autres noms</button>`,
tr_pass:()=>`${head('quit')}<div class="mid"><div style="width:140px">${ava(S.r.i)}</div><h1>C'est choisi</h1><p>Pose le téléphone au milieu. Les autres, mettez-vous d'accord : qu'a répondu ${esc(S.r.pl[S.r.i].n)} ?</p><button class="go" data-a="nav" data-x="tr_guess">Deviner</button></div>`,
tr_guess:()=>`${head('quit')}<h1>Qu'a choisi ${esc(S.r.pl[S.r.i].n)} ?</h1>${trform('tr_rev')}`,
tr_res:()=>{const r=S.r,p=r.pl[r.i],k=r.ans.filter((a,i)=>a===r.sel[i]).length;return `${head('quit')}<div class="mid"><h1>${k===3?esc(p.n)+' est un livre ouvert':k?'Vous connaissez un peu '+esc(p.n):'Vous ne connaissez pas '+esc(p.n)}</h1><p>${k} bonne${s_(k)} réponse${s_(k)} sur 3. Maintenant, qu'on nous explique.</p><div class="sc">${[0,1,2].map(f=>{const i=r.ans.indexOf(f);return `<div style="background:${FATE[f][1]};color:#fff"><span>${FATE[f][0]}</span><b>${esc(r.trio[i])}</b></div>`}).join('')}</div><button class="go" data-a="tr_next">Au suivant</button><button class="txt" data-a="nav" data-x="tr_end">Voir le bilan</button></div>`},
tr_end:()=>{const p=[...S.r.pl].filter(q=>q.t).sort((a,b)=>b.k/b.t-a.k/a.t);return `<div class="mid"><h1>Du plus prévisible au plus mystérieux</h1><div class="sc">${p.map(q=>`<div><b>${esc(q.n)}</b><span>deviné à ${Math.round(q.k/q.t/3*100)} %</span></div>`).join('')}</div><button class="go" data-a="tr_next">Continuer</button><button class="txt" data-a="nav" data-x="home">Accueil</button></div>`}
});
Object.assign(A,{
tr_cat:x=>tog('rc',x),
tr_start:()=>{const p=players(2,16);if(!p)return;if(!S.rc.length)return fail('Choisis au moins un sujet.');S.r={pl:p.map(n=>({n,k:0,t:0})),i:rnd(p.length),used:[]};trdraw();nav('tr_gate')},
tr_me:()=>nav('tr_pick'),tr_other:()=>{trdraw();draw()},
/* Choisir un sort déjà pris le retire à l'autre nom. */
tr_put:x=>{const r=S.r,i=+x[0],k=+x[1];r.sel=r.sel.map((v,j)=>j===i?k:v===k?null:v);draw()},
tr_ok:()=>{const r=S.r;r.ans=r.sel;r.sel=[null,null,null];nav('tr_pass')},
tr_rev:()=>{const r=S.r,p=r.pl[r.i];p.t++;p.k+=r.ans.filter((a,i)=>a===r.sel[i]).length;nav('tr_res')},
tr_next:()=>{const r=S.r;r.i=(r.i+1)%r.pl.length;trdraw();nav('tr_gate')}
});
