/* Dix secondes : un thème, chacun son tour, le dernier en vie gagne. */
GAMES.push({t:'Dix secondes',d:'Un thème, une réponse, ou tu sautes',p:'2 à 16 joueurs',set:'dx_set',c:'#27b7c4',own:v=>v.startsWith('dx_'),
 art:`<circle cx="60" cy="58" r="50" fill="#6fd6dd"/><path d="M78 30q8-16 22-12" stroke="#7a3b12" stroke-width="5" fill="none"/><path d="M100 6l3 8 9-3-5 8 7 6-9 1-1 9-6-7-8 4 3-8-7-6h9z" fill="#ffc42e"/><circle cx="56" cy="64" r="36" fill="#2b1020"/><path d="M56 28a36 36 0 0 1 0 72q22-10 22-36T56 28z" fill="#160710"/><rect x="66" y="26" width="18" height="12" rx="3" transform="rotate(38 75 32)" fill="#43203a"/><path d="M34 52q5-12 16-14" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/><text x="56" y="76" text-anchor="middle" font-size="30" font-family="Lilita One,Arial Black,sans-serif" fill="#fff">10</text>`});
LIM.ds={d:1,min:3,max:()=>30};
const dtheme=()=>{const all=S.dc.flatMap(c=>THEMES[c]);let f=all.filter(x=>!S.dused.includes(x));if(!f.length){S.dused=S.dused.filter(x=>!all.includes(x));f=all}const t=pick(f);S.dused.push(t);return t};
const dstep=()=>{const d=S.d;do d.i=(d.i+1)%d.pl.length;while(d.pl[d.i].out)};
const dsec=()=>S.dxp.includes('vite')?Math.max(3,S.ds-(S.d.fast||0)):S.ds;
const dgo=()=>{S.d.end=Date.now()+dsec()*1000;nav('dx_play')};
const dnew=()=>{const d=S.d;d.pl.forEach(p=>{p.out=false;p.jk=false});d.said=d.fast=0;d.rev=false;d.back=null};
const dout=()=>{const d=S.d;d.pl[d.i].out=true;d.lost=d.i;d.back=null;const a=d.pl.filter(p=>!p.out);if(a.length===1){a[0].wins++;return nav('dx_win')}
 if(S.dxp.includes('revenant')&&!d.rev&&d.pl.length>4&&a.length===3){d.rev=true;d.back=pick(d.pl.map((p,i)=>i).filter(i=>d.pl[i].out&&i!==d.lost));d.pl[d.back].out=false}dstep();nav('dx_out')};
Object.assign(V,{
dx_set:()=>`${head()}<h1>Dix secondes</h1><div class="pan"><p>Chacun son tour, donnez une réponse dans le thème. Trop lent, faux ou déjà dit : éliminé. Posez le téléphone au milieu, ou faites-le tourner.</p>${step('Secondes par joueur','ds',S.ds)}</div>${who(2,16)}<div class="pan"><h2>Thèmes</h2>${chips(Object.keys(THEMES),S.dc,'dx_cat')}<small>${S.dc.reduce((a,c)=>a+THEMES[c].length,0)} thèmes possibles</small></div>${xrules('dxp',[['vite','Accéléré','À chaque tour de table réussi, tout le monde perd une seconde. Minimum 3.'],['joker','Joker','Chacun peut passer son tour une seule fois par manche.'],['revenant','Le revenant','Quand il ne reste que trois joueurs, un éliminé tiré au sort revient. À partir de 5 joueurs.']])}${er()}<button class="go" data-a="dx_start">Tirer un thème</button>`,
dx_ready:()=>{const d=S.d;return `${head('quit')}<div class="mid"><p>Le thème</p><h1>${esc(d.theme)}</h1><p><b>${esc(d.pl[d.i].n)}</b> commence. Encore en jeu : ${d.pl.filter(p=>!p.out).map(p=>esc(p.n)).join(', ')}.</p><button class="go" data-a="dx_go">Lancer le chrono</button><button class="txt" data-a="dx_theme">Un autre thème</button></div>`},
dx_play:()=>{const d=S.d;return `<p style="text-align:center"><b>${esc(d.theme)}</b></p>${clock()}<button class="tap" data-a="dx_said"><span class="word">${esc(d.pl[d.i].n)}</span><span>Touche dès que la réponse est donnée</span></button>${S.dxp.includes('joker')&&!d.pl[d.i].jk?`<div class="two"><button data-a="dx_joker">Joker, je passe</button><button data-a="dx_bad">Faux ou déjà dit</button></div>`:'<button data-a="dx_bad">Faux ou déjà dit</button>'}${S.dxp.includes('vite')?`<p style="text-align:center"><small>${dsec()} secondes par réponse</small></p>`:''}`},
dx_out:()=>{const d=S.d;return `<div class="mid"><div style="width:120px;opacity:.7">${ava(d.lost)}</div><h1>${esc(d.pl[d.lost].n)} est éliminé·e</h1>${d.back!=null?`<div class="pan" style="width:100%;background:var(--yel);color:var(--ink)"><b>Le revenant : ${esc(d.pl[d.back].n)} revient en jeu !</b></div>`:''}<p>Il reste ${d.pl.filter(p=>!p.out).length} joueurs. C'est à ${esc(d.pl[d.i].n)}.</p><button class="go" data-a="dx_go">Garder le thème</button><button data-a="dx_new">Changer de thème</button><button class="txt" data-a="dx_undo">Erreur, le garder en jeu</button></div>`},
dx_win:()=>{const d=S.d,w=d.pl.findIndex(p=>!p.out);return `<div class="mid"><div style="width:150px">${ava(w)}</div><h1>${esc(d.pl[w].n)} gagne</h1><div class="sc">${[...d.pl].sort((a,b)=>b.wins-a.wins).map(p=>`<div><span>${esc(p.n)}</span><b>${p.wins} victoire${s_(p.wins)}</b></div>`).join('')}</div><button class="go" data-a="dx_again">Nouvelle manche</button><button class="txt" data-a="nav" data-x="dx_set">Changer les joueurs</button></div>`}
});
AFTER.dx_play=()=>timer(S.d.end,dsec(),dout);
Object.assign(A,{
dx_cat:x=>tog('dc',x),
dx_start:()=>{const p=players(2,16);if(!p)return;if(!S.dc.length)return fail('Choisis au moins un type de thème.');S.d={pl:p.map(n=>({n,out:false,wins:0})),i:rnd(p.length),theme:dtheme()};dnew();nav('dx_ready')},
dx_theme:()=>{S.d.theme=dtheme();draw()},dx_new:()=>{S.d.theme=dtheme();nav('dx_ready')},
dx_go:()=>{sound();dgo()},
dx_said:()=>{const d=S.d;d.said=(d.said||0)+1;if(d.said>=d.pl.filter(p=>!p.out).length){d.said=0;d.fast=(d.fast||0)+1}dstep();dgo()},dx_joker:()=>{S.d.pl[S.d.i].jk=true;dstep();dgo()},dx_bad:dout,
dx_undo:()=>{const d=S.d;d.pl[d.lost].out=false;d.i=d.lost;if(d.back!=null){d.pl[d.back].out=true;d.back=null;d.rev=false}nav('dx_ready')},
dx_again:()=>{const d=S.d;dnew();d.i=rnd(d.pl.length);d.theme=dtheme();nav('dx_ready')}
});
