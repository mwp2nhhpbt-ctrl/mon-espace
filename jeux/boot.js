$.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b.dataset.x)});
$.addEventListener('input',e=>{const d=e.target;if(d.dataset.n)S.names[d.dataset.n]=d.value;else if(d.dataset.t)S.teams[d.dataset.t]=d.value;else if(d.dataset.m)(S.mem??=[])[d.dataset.m]=d.value;else if(d.id==='pals')S.pals=d.value;save()});
/* Un prénom changé peut modifier les rôles proposés : on redessine sans perdre le champ actif. */
$.addEventListener('change',e=>{if(e.target.dataset.n)setTimeout(()=>{const a=document.activeElement?.id;if(!document.getElementById('n0'))return;draw();if(a)document.getElementById(a)?.focus()},150)});
const show=b=>{b.classList.add('on');b.innerHTML=b.dataset.w?`<span class="word">${esc(b.dataset.w)}</span>`:'<span class="word">Mister White</span><span>Tu n\'as pas de mot. Écoute et bluffe.</span>';if(b.dataset.p)b.innerHTML+=`<small>${esc(b.dataset.p)}</small>`;if(S.v==='pass'){S.g.seen=true;document.getElementById('seen').disabled=false;save()}};
const hide=()=>{const b=document.getElementById('hold');if(b?.classList.contains('on')){b.classList.remove('on');b.innerHTML=HOLD}};
$.addEventListener('pointerdown',e=>{const b=e.target.closest('#hold');if(b){e.preventDefault();show(b)}});
for(const x of['pointerup','pointercancel','blur'])addEventListener(x,hide);
document.addEventListener('visibilitychange',()=>document.hidden&&hide());
$.addEventListener('keydown',e=>{if(e.target.id==='hold'&&/^( |Enter)$/.test(e.key)&&!e.repeat){e.preventDefault();show(e.target)}});
addEventListener('keyup',hide);$.addEventListener('contextmenu',e=>e.target.closest('#hold')&&e.preventDefault());
const boot=d=>{let o=d&&d.v?d:null;if(!o)try{o=JSON.parse(localStorage.getItem(KEY))}catch{}
 if(o&&!V[o.v])o.v='home';if(o?.l&&o.l.v!==2){o.l=null;if(o.v.startsWith('lg_'))o.v='lg_set'}if(o&&V[o.v]){if(!SCEN[o.ens])o.ens=0;if(o.ver!==2){delete o.cats;o.ver=2}S={...S,...o};if(!o.fresh)for(const k in FRESH)S[k]=[...new Set([...S[k],...FRESH[k]])];if((o.fresh||0)<2){S.pac=[...new Set([...S.pac,'La vie en coloc','Argent et boulot'])];S.pw={sorciere:false,corbeau:false,ancien:false,idiot:false,...S.pw}}if((o.fresh||0)<3){S.tc=[...new Set([...S.tc,'Footballeurs','Autres sportifs','Humoristes','Stars des réseaux','Politiques','Chanteurs et chanteuses'])];S.auto=true}if((o.fresh||0)<4)S.cats=[...NICHE,...S.cats.filter(c=>c==='Vos questions'||c===(typeof AJ==='undefined'?0:AJ))];S.fresh=4;S.cats=S.cats.filter(c=>PAIRS[c]);S.tc=S.tc.filter(c=>CARDS[c]);S.fc=S.fc.filter(c=>CARDS[c]);S.dc=S.dc.filter(c=>THEMES[c]);S.rc=S.rc.filter(c=>TRIO[c]);S.qc=S.qc.filter(c=>QUIZ[c]);S.pac=S.pac.filter(c=>PARA[c]||c==='Vos questions')}draw()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);hot?.ready?hot.ready(boot):boot(hot?.data);
