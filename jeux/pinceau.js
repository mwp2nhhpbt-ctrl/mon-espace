/* Le dessin du faux artiste : couleurs et tracé, partagés entre l'ordi (dessin.js) et les téléphones (trait.js). Un trait = {p: joueur, d: [[x,y],…]} de 0 à 1. */
const PEN=['#1f6feb','#e0301e','#14804a','#c77700','#8a2fb0','#0b8a98','#2b1020','#d6337c','#6b4a2f','#5c7a00'];
const peindre=(c,traits)=>{const w=c.clientWidth,r=devicePixelRatio||1;c.width=w*r;c.height=w*r;const x=c.getContext('2d');x.scale(w*r,w*r);x.lineCap=x.lineJoin='round';for(const s of traits){if(!s.d.length)continue;x.strokeStyle=x.fillStyle=PEN[s.p%10];x.lineWidth=.014;x.beginPath();s.d.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));if(s.d.length<2){x.arc(...s.d[0],.009,0,7);x.fill()}else x.stroke()}};
const pointe=(c,e)=>{const r=c.getBoundingClientRect(),k=v=>Math.round(Math.max(0,Math.min(1,v))*1e3)/1e3;return[k((e.clientX-r.left)/r.width),k((e.clientY-r.top)/r.height)]};
/* Pour l'envoi : on enlève les points trop proches, invisibles à l'œil, et on aplatit en nombres entiers */
const plie=d=>{const o=[];let l=null;d.forEach((p,i)=>{if(!l||i===d.length-1||Math.hypot(p[0]-l[0],p[1]-l[1])>.006){o.push(Math.round(p[0]*1e3),Math.round(p[1]*1e3));l=p}});return o};
const deplie=a=>{const o=[];if(Array.isArray(a))for(let i=0;i+1<a.length&&i<4000;i+=2){const x=+a[i]/1e3,y=+a[i+1]/1e3;if(x>=0&&x<=1&&y>=0&&y<=1)o.push([x,y])}return o};
/* Fin de partie du faux artiste, même texte sur l'ordi et les téléphones. f.imps = les faux artistes, f.pris = ceux que le groupe a démasqués. */
const etli=l=>l.length>1?l.slice(0,-1).join(', ')+' et '+l.at(-1):l[0];
const fafin=(f,noms)=>{const im=f.imps||[f.imp],b=im.length>1,g=l=>etli(l.map(i=>esc(noms[i]))),libre=im.filter(i=>!(f.pris||[]).includes(i)),mi=f.win&&b&&libre.length&&libre.length<im.length;
 return `<h1>${!f.win?'Les artistes gagnent':mi?`${g(libre)} s'en ${libre.length>1?'sortent et gagnent':'sort et gagne'}`:b?'Les faux artistes gagnent':'Le faux artiste gagne'}</h1><p>${b?"C'étaient":"C'était"} <b>${g(im)}</b>. ${f.w2?`${b?'Leur':'Son'} mot : <b>${esc(f.w2)}</b>. Celui des autres : <b>${esc(f.w)}</b>.`:`Le mot : <b>${esc(f.w)}</b>.`}</p>`};
