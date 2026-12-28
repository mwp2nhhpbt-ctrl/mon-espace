/* Le téléphone relié à l'ordi : il affiche ce que l'ordi envoie et renvoie les gestes. L'ordi garde toute la partie. */
const $=document.getElementById('app'),moi=Math.random().toString(36).slice(2);
let code='',L=null,rel=0,vue=null,vu=0,pris=false,ref=true,tenu=false,verrou=null,debut=0;
const A={...VTA,rejoint:()=>{const c=lienpropre(document.getElementById('code').value);if(c.length<8){tenu='Le code a 8 lettres et chiffres.';return dessine()}location.hash=c},reprend:()=>{ref=true;pris=false;coucou();dessine()},change:()=>{L?.ferme();L=null;code='';vue=null;history.replaceState(null,'',location.pathname);dessine()}};
const vif=()=>Date.now()-vu<13000;
const dessine=()=>{const foc=document.activeElement?.id==='code';let h;
 if(!code)h=`<div class="mid"><h1>Quelle vie !</h1><p>Entre le code affiché sur l'ordi.</p><input id="code" value="" placeholder="ABCD EFGH" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="10" aria-label="Code affiché sur l'ordi">${tenu?`<p class="err" role="alert">${tenu}</p>`:''}<button class="go" data-a="rejoint">Relier ce téléphone</button><a href="./">Retour aux jeux</a></div>`;
 else if(pris)h='<div class="mid"><h1>Un autre téléphone tient les cartes</h1><button class="go" data-a="reprend">Reprendre sur celui-ci</button></div>';
 else if(!vue)h=`<div class="mid"><h1>${rel?'On cherche l\'ordi':'Connexion'}</h1><p>${Date.now()-debut>15000?(rel?'L\'ordi ne répond pas. Vérifie que le QR code ou le plateau est bien affiché dessus.':'Pas de connexion. Vérifie Internet sur ce téléphone, ou passe du Wi-Fi à la 4G.'):'Quelques secondes.'}</p><button class="txt" data-a="change">Entrer un autre code</button></div>`;
 else if(vue==='salon')h='<div class="mid"><h1>C\'est relié</h1><p>Lance la partie sur l\'ordi. Ensuite, ce téléphone passera de main en main.</p></div>';
 else h=(vif()?'':`<p class="err" role="status">Connexion perdue, on réessaie. La partie est gardée sur l'ordi.</p>`)+`<div${VT.att?' class="att"':''}>${vtel(vue)}</div>`;
 $.innerHTML=h.replace(/>[^<]+/g,t=>t.replace(/ ([:;?!»])/g,'\u00a0$1').replace(/« /g,'«\u00a0'));if(foc)document.getElementById('code')?.focus()};
const coucou=()=>L?.envoie({t:'h',id:moi,seq:vue?.seq??(vue==='salon'?-1:-2),ref});
const renvoie=()=>{if(VT.att)L?.envoie({t:'a',id:moi,...VT.att})};
vredraw=dessine;vjoue=(a,x,y)=>{VT.att={seq:vue.seq,a,x,y};renvoie();dessine()};
const recu=o=>{const av=vif();vu=Date.now();
 if(o.p&&o.p!==VP&&!sessionStorage.maj){sessionStorage.maj=1;return (window.caches?caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('jeux-')).map(x=>caches.delete(x)))):Promise.resolve()).finally(()=>location.reload())}
 if(o.t==='x'){if(!ref){pris=true;VT.att=null;dessine()}return}
 if(o.pour!==moi)return;ref=false;pris=false;
 if(o.t==='s'){const n=o.v||'salon';if(n.seq!==vue?.seq||(n==='salon')!==(vue==='salon')){const m=vue?.ph!==n.ph||vue?.i!==n.i;vue=n;VT.att=null;VT.sel=null;VT.jet=false;dessine();if(m)scrollTo(0,0)}else if(!av)dessine()}
 else if(!av)dessine()};
const relie=async()=>{code=lienpropre(location.hash.slice(1));tenu=false;if(code.length!==8)code='';L?.ferme();L=null;vue=null;ref=true;rel=0;debut=Date.now();dessine();if(!code)return;const c=code;
 const l=await lien(code,'tel',recu,n=>{const p=rel;rel=n;if(n>p)coucou();if(!vue)dessine()});if(c!==code)return l.ferme();L=l};
setInterval(()=>{coucou();if(!code)return;if(!vue||!vif())dessine()},4000);setInterval(renvoie,2500);
$.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(!verrou)navigator.wakeLock?.request('screen').then(w=>{verrou=w;w.onrelease=()=>verrou=null}).catch(()=>{});A[b.dataset.a](b.dataset.x)});
$.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='code')A.rejoint()});
addEventListener('hashchange',relie);relie();
