/* Le post-it : le téléphone sert de post-it sur le front. */
GAMES.push({t:'Le post-it',d:'Qui suis-je, le téléphone sur le front',p:'2 à 12 joueurs',set:'fr_set',c:'#ff9dbd',own:v=>v.startsWith('fr_'),
 art:`<circle cx="60" cy="58" r="50" fill="#ffc0d4"/><g transform="translate(5 0) scale(1.1)">${face(4)}</g><g transform="rotate(-5 60 24)"><path d="M36 6h48v34H36z" fill="#ffe04a"/><path d="M36 6h48v7H36z" fill="#f0c91f"/></g><text x="60" y="33" text-anchor="middle" font-size="19" font-family="Lilita One,Arial Black,sans-serif" fill="#2b1020" transform="rotate(-5 60 24)">?</text>`});
LIM.fs={d:15,min:30,max:()=>120};
const fword=()=>{const f=S.f;return frais('cartes',S.fc.flatMap(c=>CARDS[c]))[0]};
const fnext=()=>{const f=S.f;do f.i=(f.i+1)%f.pl.length;while(f.pl[f.i].done&&f.pl.some(p=>!p.done));nav('fr_gate')};
Object.assign(V,{
fr_set:()=>`${head()}<h1>Le post-it</h1><div class="pan"><h2>Comment ?</h2><div class="wrap">${[['q','Questions'],['c','Contre la montre']].map(([k,t])=>`<button class="chip" data-a="fr_mode" data-x="${k}" aria-pressed="${S.fm===k}">${t}</button>`).join('')}</div><p>${S.fm==='q'?"Chacun a un personnage qu'il ne connaît pas. Pose des questions auxquelles on répond par oui ou non. À la première réponse « non », on passe au suivant.":'Les autres te font deviner un maximum de mots avant la fin du chrono.'}</p>${S.fm==='c'?step('Secondes','fs',S.fs):''}</div>${who(2,12)}<div class="pan"><h2>Mots</h2>${chips(Object.keys(CARDS),S.fc,'fr_cat')}</div>${er()}<button class="go" data-a="fr_start">Commencer</button>`,
fr_gate:()=>{const f=S.f,p=f.pl[f.i];return `${head('quit')}<div class="mid"><div style="width:120px">${ava(f.i)}</div><h1>À ${esc(p.n)}</h1><p>Ne regarde pas l'écran. Touche le bouton, puis colle le téléphone sur ton front, face aux autres. Tu as 3 secondes.</p><button class="go" data-a="fr_go">Je le mets sur mon front</button>${f.mode==='q'?`<div class="sc">${f.pl.map(q=>`<div><span>${esc(q.n)}</span><b>${q.done?`trouvé en ${q.tries} tour${s_(q.tries)}`:`${q.tries} tour${s_(q.tries)}`}</b></div>`).join('')}</div>`:''}</div>`},
fr_wait:()=>`<div class="mid"><div class="clock" id="clk" style="font-size:150px"></div><h1>Sur le front, vite</h1></div>`,
fr_word:()=>{const f=S.f;return f.mode==='q'?`<div class="mid"><div class="cardx" style="min-height:46vh"><div class="word">${esc(f.pl[f.i].w)}</div></div><p>Un voisin touche le bouton à ta place.</p></div><div class="two"><button data-a="fr_no">Réponse non, au suivant</button><button class="ok" data-a="fr_yes">Trouvé</button></div>`:`${clock()}<div class="mid"><div class="cardx" style="min-height:40vh"><div class="word">${esc(f.w)}</div></div><p>Un voisin touche le bouton à ta place.</p></div><div class="two"><button data-a="fr_skip">Passer</button><button class="ok" data-a="fr_got">Trouvé</button></div>`},
fr_score:()=>{const f=S.f,p=f.pl[f.i];return `<div class="mid"><h1>${esc(p.n)} : ${p.got.length} mot${s_(p.got.length)}</h1><p>${p.got.map(esc).join(', ')||'Le front a ses raisons.'}</p><button class="go" data-a="fr_after">${f.i<f.pl.length-1?'Au tour de '+esc(f.pl[f.i+1].n):'Voir le classement'}</button></div>`},
fr_found:()=>{const f=S.f,p=f.pl[f.i];return `<div class="mid"><div style="width:140px">${ava(f.i)}</div><h1>${esc(p.n)} était ${esc(p.w)}</h1><p>Trouvé en ${p.tries} tour${s_(p.tries)}.</p><button class="go" data-a="fr_cont">Continuer</button></div>`},
fr_end:()=>{const f=S.f,r=[...f.pl].sort((a,b)=>f.mode==='q'?(b.done-a.done||a.tries-b.tries):b.got.length-a.got.length);return `<div class="mid"><h1>Classement</h1><div class="sc">${r.map(p=>`<div><b>${esc(p.n)}</b><span>${f.mode==='q'?`${esc(p.w)}${p.done?', '+p.tries+' tour'+s_(p.tries):', pas trouvé'}`:p.got.length+' mot'+s_(p.got.length)}</span></div>`).join('')}</div><button class="go" data-a="fr_start">Rejouer</button><button class="txt" data-a="nav" data-x="fr_set">Changer les réglages</button></div>`}
});
AFTER.fr_wait=()=>timer(S.f.end,3,()=>{S.f.end=Date.now()+S.fs*1000;nav('fr_word')});
AFTER.fr_word=()=>{if(S.f.mode==='c')timer(S.f.end,S.fs,()=>nav('fr_score'))};
Object.assign(A,{
fr_mode:x=>{S.fm=x;draw()},fr_cat:x=>tog('fc',x),
fr_start:()=>{const p=players(2,12);if(!p)return;if(!S.fc.length)return fail('Choisis au moins une catégorie.');S.f={mode:S.fm,bag:[],pl:[],i:0};S.f.pl=p.map(n=>({n,w:fword(),tries:0,done:false,got:[]}));nav('fr_gate')},
fr_go:()=>{sound();const f=S.f;if(f.mode==='q')f.pl[f.i].tries++;else f.w=fword();f.end=Date.now()+3000;nav('fr_wait')},
fr_no:fnext,fr_yes:()=>{S.f.pl[S.f.i].done=true;nav('fr_found')},
fr_cont:()=>S.f.pl.filter(p=>!p.done).length<(S.f.pl.length>2?2:1)?nav('fr_end'):fnext(),
fr_got:()=>{const f=S.f;f.pl[f.i].got.push(f.w);f.w=fword();draw()},fr_skip:()=>{S.f.w=fword();draw()},
fr_after:()=>{const f=S.f;if(f.i<f.pl.length-1){f.i++;nav('fr_gate')}else nav('fr_end')}
});
