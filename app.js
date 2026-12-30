(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const CH=[['Kick','KICK'],['Snare','SNRE'],['Clap','CLAP'],['Hat','HAT'],['Open','OPEN'],['Tom','TOM'],['Sub','SUB'],['Acid','ACID'],['Stab','STAB'],['Lead','LEAD']];
const LID=['a1','a2','a3','a4'];
/* v3.12: iconos propios en trazo (sustituyen a los emojis, que cambian en cada móvil) */
const ICP={spk:'M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11',spk1:'M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4 4 0 0 1 0 6',mute:'M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9.5l5 5M21 9.5l-5 5',x:'M6 6l12 12M18 6L6 18',gear:'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5',copy:'M9 9h11v11H9zM5 15H4V4h11v1',paste:'M8 5H5v15h14V5h-3M9 3h6v4H9zM12 10v6M9.5 13.5L12 16l2.5-2.5',keys:'M4 5h16v14H4zM9.3 5v8M14.7 5v8M9.3 13v6M14.7 13v6',save:'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6',down:'M12 4v11M7.5 11L12 15.5 16.5 11M5 20h14',up:'M12 16V5M7.5 9L12 4.5 16.5 9M5 20h14',link:'M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.300l-1.2 1.2M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.700l1.2-1.2',bin:'M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13M10.500 10.500v6M13.500 10.500v6',rec:'M12 7a5 5 0 1 0 .01 0z',mic:'M12 4a2.500 2.500 0 0 0-2.500 2.500v5a2.500 2.500 0 0 0 5 0v-5A2.500 2.500 0 0 0 12 4zM6 11a6 6 0 0 0 12 0M12 17v3.500M9 20.500h6',drum:'M4 9c0-1.700 3.600-3 8-3s8 1.300 8 3-3.600 3-8 3-8-1.300-8-3zM4 9v7c0 1.700 3.600 3 8 3s8-1.300 8-3V9M15 8l5-5',
 low:'M3 17C6 17 6 7 9 7s3 10 6 10 3-7 6-7',bell:'M3 17c5 0 5-10 9-10s4 10 9 10',ls:'M3 7h5c4 0 4 9 8 9h5',hs:'M3 16h5c4 0 4-9 8-9h5',hp:'M4 19C6 11 8 8 12 8h9',lp:'M3 8h9c4 0 6 3 8 11',nt:'M3 8h5c3 0 2.500 11 4 11s1-11 4-11h5',air:'M3 16h9c5 0 5-9 9-9',off:'M12 4v8M7.500 6.800a7 7 0 1 0 9 0',
 ms:'M6 4v16M12 4v16M18 4v16M4 9h4M10 15h4M16 7h4',rev:'M4 12h2M8.500 8.500a5 5 0 0 1 0 7M12 6a9 9 0 0 1 0 12M15.500 3.500a13 13 0 0 1 0 17',dly:'M4 5v14M9.500 7.500v9M14.500 9.500v5M19 11v2',sc:'M3 6h3c1 0 1 12 3 12 5 0 5-12 12-12',cho:'M3 9c3-5 6-5 9 0s6 5 9 0M3 16c3-5 6-5 9 0s6 5 9 0',flt:'M3 12c2-7 4-7 6 0s4 7 6 0 4-7 6 0',cr:'M3 18h4v-5h4V9h4V6h6',cmp:'M12 3v6M9 6.500L12 9.500l3-3M12 21v-6M9 17.500l3-3 3 3M4 12h16'};
function IC(n){return`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICP[n]||''}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
function icT(b,n,t){b.innerHTML=IC(n)+' ';b.append(t)}
document.querySelectorAll('[data-ic]').forEach(e=>{e.outerHTML=IC(e.dataset.ic)});
/* ayuda: las notas fijas quedan plegadas detrás de "?"; los avisos con id (guardado, coste, medidas) siguen a la vista */
document.querySelectorAll('p.note:not([id])').forEach(n=>{const d=document.createElement('details');d.className='help';d.innerHTML='<summary aria-label="Ver ayuda"><b>?</b> Ayuda</summary>';n.before(d);d.append(n)});
const NCH=CH.length,ACI=7,STI=8,LEI=9,NK={6:'s',7:'an',8:'bn',9:'cn'},VK={6:'sv',7:'av',8:'bv',9:'cv'},NBASE={6:24,7:36,8:48,9:60};
const SUBI=6,VEL=[0,.45,.75,1];
const SC={'Pent. menor':[0,3,5,7,10,12,15,17],'Menor':[0,2,3,5,7,8,10,12],'Mayor':[0,2,4,5,7,9,11,12],'Cromática':[0,1,2,3,4,5,6,7]};
const NN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const SKINS=[['obs','Obsidiana','#0a0d14','#22d3ee'],['stylo','Stylo','#17191c','#ff6a1a'],['acid','Acid','#12150f','#b6f03a'],['ice','Hielo','#14181d','#3ad8f0'],['rojo','Rojo 909','#1a1617','#ff3d4a']];
const DIVS=[['1/16',1],['1/8',2],['1/8.',3],['1/4',4]];
/* colores de canal de cada diseño (v4.3). Obsidiana: baterías cálidas desde ámbar, sintes fríos con LEAD en cian. CHC es el que se usa al dibujar; en el HTML van como var(--h0)…var(--h9) */
const CHU={cla:['#ff764d','#ffd24d','#b6e35a','#4de0c8','#4db8ff','#a98bff','#ff6ad5','#a6f03d','#c58bff','#ffb347'],obs:['#f59e0b','#ff6b57','#fde047','#34d399','#f472b6','#e879f9','#a78bfa','#a3e635','#60a5fa','#22d3ee']};const CHC=[...CHU.obs];
const MEL=i=>i>=SUBI,melCh=()=>MEL(S.ch)?S.ch:SUBI;
const velAt=(p,i,st)=>i<SUBI?p.d[i][st]:(p[NK[i]][st]>=0?p[VK[i]][st]:0);
const nname=m=>NN[m%12]+(Math.floor(m/12)-1);
const mf=m=>440*Math.pow(2,(m-69)/12);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mk=()=>fixP({d:CH.slice(0,6).map(()=>new Array(16).fill(0)),s:new Array(16).fill(-1),sv:new Array(16).fill(2)});
const NST=32;
/* v3.3 modelos de sonido de cada batería (clave md del canal; 0 = el sonido de siempre) */
const MDL=[['Clásico','Duro','Largo','Rumble','Distorsión','House'],['Clásico','Rimshot','Duro','House'],['Clásico','Sala','Seco'],['Metal','Ruido','Fino','Shaker'],['Metal','Ruido','Ride','Crash'],['Tom','Cencerro','Grave','Conga','Clave'],['Clásico','Rumble','Reese','FM','Órgano'],null,['Sierra','FM','Supersaw','Órgano','Piano','Pad','Ruido'],['Clásico','FM','Supersaw','Órgano','Piano','Pad','Ruido']];
/* acordes de STAB (clave ct del canal) */
const CHRD=[['Menor 7',[0,3,7,10]],['Menor',[0,3,7]],['Mayor',[0,4,7]],['Mayor 7',[0,4,7,11]],['Menor 9',[0,3,10,14]],['Sus 4',[0,5,7]],['Quinta',[0,7,12]],['Una nota',[0]]];
const ok16=(a,f,lo,hi)=>Array.from({length:NST},(_,i)=>{const v=a&&a[i];return typeof v==='number'&&isFinite(v)?Math.max(lo,Math.min(hi,Math.round(v))):f});
/* per-step extras for all 7 tracks: accent (0/1), ratchet (1-4), nudge (-2..2 eighths of a step). Todas las filas guardan 32 pasos (proyectos de 16 se amplían solos); solo ACID puede usar LEN hasta 32 */
/* v3.16 cambios por paso: p.lk['canal:paso']={ajuste:valor, c:condición}. VLK los lee la voz al disparar; BLK mueven el canal desde ese paso */
const VLK=['dc','tn','br','gl','ds'],BLK=['flt','rev','dly','vol','pan'];
const COND=[['Siempre'],['1 de cada 2',1,2],['2 de cada 2',2,2],['1 de cada 4',1,4],['2 de cada 4',2,4],['3 de cada 4',3,4],['4 de cada 4',4,4],['1 de cada 8',1,8],['8 de cada 8',8,8],['25 %',.25],['50 %',.5],['75 %',.75]],CONDT=['','1:2','2:2','1:4','2:4','3:4','4:4','1:8','8:8','25%','50%','75%'];
function fixLk(o){const r={};if(o&&typeof o==='object')for(const k in o){const m=/^(\d):(\d{1,2})$/.exec(k),v=o[k];if(!m||+m[2]>=NST||!v||typeof v!=='object')continue;const x={};VLK.concat(BLK).forEach(q=>{if(typeof v[q]==='number'&&isFinite(v[q]))x[q]=Math.max(q==='pan'?-1:0,Math.min(1,v[q]))});if(COND[v.c]&&v.c>0)x.c=v.c|0;if(Object.keys(x).length)r[k]=x}return r}
const condOk=(c,cy)=>{const q=COND[c];return !q||q.length<2?true:q.length===3?cy%q[2]===q[1]-1:Math.random()<q[1]};
const lkClr=(p,ch)=>{for(const k in p.lk)if(k.startsWith(ch+':'))delete p.lk[k]};
function fixP(p){p.d=Array.from({length:6},(_,r)=>ok16(p.d&&p.d[r],0,0,3));p.s=ok16(p.s,-1,-1,24);p.sv=ok16(p.sv,2,1,3);
  p.an=ok16(p.an,-1,-1,24);p.av=ok16(p.av,2,1,3);p.asl=ok16(p.asl,0,0,1);p.bn=ok16(p.bn,-1,-1,24);p.bv=ok16(p.bv,2,1,3);p.cn=ok16(p.cn,-1,-1,24);p.cv=ok16(p.cv,2,1,3);
  const A=(a,f,lo,hi)=>Array.from({length:NCH},(_,r)=>Array.from({length:NST},(_,i)=>{const v=a&&a[r]&&a[r][i];return typeof v==='number'&&isFinite(v)?Math.max(lo,Math.min(hi,Math.round(v))):f}));
  p.ac=A(p.ac,0,0,1);p.rt=A(p.rt,1,1,4);p.nd=A(p.nd,0,-2,2);p.dn=A(p.dn,0,-24,36);p.lk=fixLk(p.lk);return p}
const EQB=[{g:'el',f:'fl',t:'lowshelf',df:120,lo:30,hi:400,n:'Graves',ic:IC('ls')},{g:'e2',f:'f2',t:'peaking',df:350,lo:100,hi:1200,n:'Medio-graves',ic:IC('low')},
  {g:'em',f:'ef',t:'peaking',df:1000,lo:300,hi:5000,n:'Medios',ic:IC('bell')},{g:'e4',f:'f4',t:'peaking',df:3500,lo:1500,hi:10000,n:'Medio-agudos',ic:IC('nt')},{g:'eh',f:'fh',t:'highshelf',df:6000,lo:3000,hi:16000,n:'Agudos',ic:IC('hs')}];
const EQD={};EQB.forEach(b=>{EQD[b.g]=0;EQD[b.f]=b.df});
const gv=(o,k,d)=>o[k]==null?d:o[k];
const DEF=Object.assign({vol:.8,pan:0,mute:false,solo:false,tn:.5,dc:.5,flt:1,drv:0,rev:0,dly:0,prob:1,len:16,br:.35,gl:0,ds:0,sc:0,ly:-1,lv:.4,lo:0},EQD);

const XFD={fast:.04,normal:.1,safe:.25};/* segundos de espera antes de desconectar un efecto apagado */
const FXD={rev:{on:true,size:.4,mix:.3,pre:.2,damp:.6,lo:.35},dly:{on:true,div:2,fb:.4,mix:.25,tone:.45,pp:false},sc:{on:true,amt:.85,rel:.55,att:.1,ret:.35,ghost:false},
  cho:{on:false,mode:'cho',rate:.35,depth:.5,fb:.3,mix:.4},flt:{on:false,type:'lowpass',freq:.55,res:.3,div:3,depth:.5,shape:'sine'},cr:{on:false,bits:.45,down:.25,mix:.5},cmp:{on:false,thr:.6,ratio:.25,att:.15,rel:.3,mk:0}};
const SONGD={on:false,len:16,bars:[0,0,1,1,0,0,1,1,2,2,3,3,2,2,3,3].concat(new Array(16).fill(-1))},LANED=()=>({bpm:120,loop:4,vol:.8,on:new Array(32).fill(0)});
const S={scv:0,lat:'balanced',xfade:'normal',dcomp:true,lights:false,snd:'canal',dockOpen:false,dockH:0,awave:'sawtooth',lwave:'sawtooth',song:SONGD,lanes:{a1:LANED(),a2:LANED(),a3:LANED(),a4:LANED()},bar:0,em:'step',aud:true,tab:'seq',ch:0,pat:0,pp:0,playPat:0,bpm:132,play:false,g:0,chain:false,chainSet:[1,1,0,0],subSel:0,root:4,scale:'Pent. menor',wave:'sine',layer:true,
  swing:0,mdrive:0,mcut:1,pun:.6,mvol:1,ovol:1,omute:false,lim:.9167,lig:0,limv:3,rev:{on:true,size:.4,mix:.3},dly:{on:true,div:2,fb:.4,mix:.25},sc:{on:true,amt:.85,rel:.55},skin:'neon',style:'abl',lcdv:'info',stage:false,ui3:false,meq:Object.assign({},EQD)};
const EQSTYLE=[[[21.6093,0,"hp",48,1.09],[13918.629,0,"bell",24,1.09]],[[90,0,"hp",24,1.09],[350,-3,"bell",24,1.09]],[[400,0,"hp",24,1.09]],[[4800,0,"hp",24,1.09]],[[2360,0,"hp",24,1.09]],[[52.072,0,"hp",24,1.09]],[[900,0,"lp",12,1.09]],[],[],[]].map(a=>a.map(([f,g,t,s,q])=>({on:1,f,g,t,s,q})));
/* v3.5: la EQ de fábrica de caja, clap y hat se abre para las voces nuevas. Si un proyecto guardado sigue con la antigua sin tocar, pasa a la nueva */
const EQOLD={1:[[71.646,0,"hp",24,1.09],[226.707,-9.5,"bell",24,1.09],[7584.727,-5.5,"bell",24,.1964],[17716.707,0,"lp",24,1.09]],2:[[529.551,0,"hp",24,1.09]],3:[[7584.727,0,"hp",24,1.09]],6:[[145.476,0,"lp",24,1.09]]};
const eqMig=(c,i)=>{const o=EQOLD[i];if(o&&Array.isArray(c.eqb)&&c.eqb.length===o.length&&c.eqb.every((b,k)=>b&&b.on&&b.f===o[k][0]&&b.g===o[k][1]&&b.t===o[k][2]&&b.s===o[k][3]))c.eqb=EQSTYLE[i].map(b=>({...b}))};
const CHDEF=i=>Object.assign({},DEF,{eqb:EQSTYLE[i].map(b=>({...b}))},i===SUBI?{vol:.72,sc:1}:i===ACI?{vol:.55,sc:1,tn:.4,br:.72,gl:.55,dc:.35,ds:.25,dly:.15}:i===STI?{vol:.5,sc:1,tn:.5,br:.4,dc:.35,rev:.3,dly:.25}:i===LEI?{vol:.5,tn:.55,br:.35,gl:.2,dc:.4,rev:.2,dly:.25}:{});
let C=CH.map((_,i)=>CHDEF(i));
C[1].rev=.2;C[2].rev=.3;C[4].dly=.3;C[4].rev=.15;
/* v3.15: 16 patrones (A-P). Al guardar, los vacíos a partir del 5º van como 0 y, si solo se usan los 4 primeros, el proyecto conserva el formato de siempre */
const NPAT=16,PL='ABCDEFGHIJKLMNOP';
const pEmpty=p=>!p.d.some(r=>r.some(Boolean))&&!['s','an','bn','cn'].some(k=>p[k]&&p[k].some(x=>x>=0));
const packP=a=>{const o=a.map((p,i)=>i<4||!pEmpty(p)?p:0);while(o.length>4&&!o[o.length-1])o.pop();return o},unpackP=a=>Array.from({length:NPAT},(_,i)=>a[i]?fixP(a[i]):mk());
let P=Array.from({length:NPAT},mk);
(()=>{const a=P[0];[0,4,8,12].forEach(i=>{a.d[0][i]=2});a.d[0][0]=3;[4,12].forEach(i=>{a.d[1][i]=3});[2,6,10,14].forEach(i=>{a.d[3][i]=2});a.d[2][12]=2;a.d[3][15]=1;
  [[0,0],[3,0],[6,3],[8,0],[10,7],[14,5]].forEach(([i,o])=>{a.s[i]=o});a.sv[0]=3;
  const b=P[1];[0,3,6,10,12].forEach(i=>{b.d[0][i]=2});[4,12].forEach(i=>{b.d[1][i]=3});for(let i=0;i<16;i+=2)b.d[3][i]=i%4?1:2;b.d[4][15]=2;b.d[5][7]=2;
  [[0,0],[2,0],[5,12],[7,10],[11,0],[13,3]].forEach(([i,o])=>{b.s[i]=o});
  [[2,0],[3,12,0,1],[6,7],[7,10,0,1],[10,0],[11,3],[14,5,1]].forEach(([i,n,a,s])=>{b.an[i]=n;if(a)b.ac[ACI][i]=1;if(s)b.asl[i]=1});
  [[2,0],[6,0,1],[10,0],[11,12,0,1],[14,3]].forEach(([i,n,ac,sl])=>{a.an[i]=n;if(ac)a.ac[ACI][i]=1;if(sl)a.asl[i]=1});a.bn[6]=0;a.bn[14]=3;b.bn[6]=0;b.bn[14]=5;
  const c=P[2];[0,4,8,12].forEach(i=>{c.d[0][i]=2});[4,12].forEach(i=>{c.d[2][i]=2});for(let i=0;i<16;i++)c.d[3][i]=i%2?2:1;[2,6,10,14].forEach(i=>{c.d[4][i]=2});
  [[0,0],[2,0],[3,12,1],[6,3],[7,7,0,1],[10,0,1],[11,10],[14,5]].forEach(([i,n,a,s])=>{c.an[i]=n;if(a)c.ac[ACI][i]=1;if(s)c.asl[i]=1});
  const e=P[3];[0,4,8,12].forEach(i=>{e.d[0][i]=2});[4,12].forEach(i=>{e.d[1][i]=3});[2,6,10,14].forEach(i=>{e.d[4][i]=2});[3,7,11,15].forEach(i=>{e.d[3][i]=1});e.bn[2]=0;e.bn[6]=0;e.bn[10]=3;e.bn[14]=5;
  [[0,0],[3,0],[8,0],[11,7]].forEach(([i,o])=>{e.s[i]=o})})();

/* storage: per viewer only */
const migLim=so=>{if(!so||typeof so.lim!=='number'||so.limv===3)return;if(so.limv!==2)so.lim=.5+so.lim/2;const ld=(so.lim-.5)*24;so.lig=Math.max(0,ld)/12;so.lim=Math.max(0,Math.min(1,(12-.05+Math.min(0,ld))/12));so.limv=3};
/* v3.4: Pegada (pun) sustituye al margen que antes quedaba sin usar. Los proyectos sin esa clave la reciben; lo que ya subían con la Entrada del limitador se descuenta para no sumar dos veces.
   El volumen del master ya no lleva el x0,9 oculto: 0 dB en pantalla son 0 dB; el valor de fábrica anterior (.8) pasa a 0 dB */
const migPun=so=>{if(!so||typeof so.pun==='number')return;so.pun=clamp(.6-(+so.lig||0),0,1);if(typeof so.mvol==='number')so.mvol=so.mvol===.8?1:so.mvol*.9};
const SAVE=['v41','rtH','rtN','ui','look','fav','midi','mmap','bg','wbit','ovol','omute','scv','lat','xfade','dcomp','lights','snd','dockOpen','dockH','mfold','sb','awave','lwave','song','lanes','hum','mres','mhp','mhres','mmid','mmf','mair','mwid','aud','cho','flt','cr','cmp','bpm','swing','mdrive','mcut','pun','mvol','lim','lig','limv','root','scale','wave','layer','chain','chainSet','rev','dly','sc','skin','style','lcdv','ui3','meq'];
function saveMessage(t){const e=$('#saveState');if(e)e.textContent=t}
/* guardar es costoso (JSON + localStorage): se agrupa en una sola escritura 400 ms después del último cambio y se fuerza al salir de la página */
const saveNow=()=>{try{const s={};SAVE.forEach(k=>{s[k]=S[k]});localStorage.setItem('pulsostudio1',JSON.stringify({P:packP(P),C,S:s}));saveMessage('Guardado en este dispositivo · '+new Date().toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'}))}catch(e){saveMessage('No se pudo guardar en este dispositivo')}};
let st=0;const saveSoon=()=>{histMark();clearTimeout(st);saveMessage('Cambios pendientes de guardar…');st=setTimeout(()=>{st=0;saveNow()},400)};
const save=saveSoon,saveFlush=()=>{if(st){clearTimeout(st);st=0;saveNow()}};
addEventListener('pagehide',saveFlush);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveFlush()});
try{const r=localStorage.getItem('pulsostudio1')||localStorage.getItem('pocketsub2');if(r){const o=JSON.parse(r);
  if(o.P&&o.P.length>=4&&o.P.length<=NPAT&&o.P.every(p=>!p||p.d&&p.d.length===6&&p.s&&p.sv))P=unpackP(o.P);
  if(o.C&&o.C.length>=7)C=C.map((c,i)=>Object.assign({},c,o.C[i]||{}));
  if(o.S){migLim(o.S);migPun(o.S);SAVE.forEach(k=>{if(o.S[k]!==undefined)S[k]=o.S[k]});if(o.S.dcomp===undefined)S.dcomp=false}}}catch(e){}
/* v3.0: carátulas STYLO; las antiguas (neón, naranja, papel...) pasan a la nueva por defecto */
if(!SKINS.some(s=>s[0]===S.skin))S.skin='obs';
/* v4.1: quien tenía el aspecto de fábrica anterior pasa al nuevo una sola vez; una elección propia se respeta */
const LOOK0={cla:['stylo','negro'],obs:['obs','obs']};
if(!S.v41){S.v41=1;S.look={...LOOK0,...(S.skin!=='obs'?{cla:[S.skin,S.bg||'negro']}:{})};if(S.skin==='stylo'&&(S.bg==null||S.bg==='negro'))S.skin='obs';if(S.skin==='obs')S.bg='obs'}
if(S.ui!=='cla')S.ui='obs';if(!S.look||!S.look.cla||!S.look.obs)S.look={...LOOK0};const OBS=()=>S.ui==='obs';
P.forEach(fixP);fixSong();C.forEach(fixC);if(!['macro','canal','eqd'].includes(S.snd))S.snd='canal';S.dockOpen=!!S.dockOpen;if(!['interactive','balanced','playback'].includes(S.lat))S.lat='balanced';if(!XFD[S.xfade])S.xfade='normal';S.lights=!!S.lights;S.wbit=S.wbit===24?24:16;document.documentElement.dataset.lights=S.lights?'1':'0';S.dockH=Number.isFinite(+S.dockH)&&S.dockH>0?clamp(Math.round(S.dockH),110,900):0;
S.meq=Object.assign({},EQD,S.meq);
function fixC(c,i){eqMig(c,i);c.len=clamp(Math.round(+c.len)||16,1,i===ACI?32:16);const l=Math.round(+c.ly);c.ly=i<SUBI&&l>=0&&l<SUBI&&l!==i?l:-1;c.lo=i>=SUBI&&[12,-12,7,24].includes(Math.round(+c.lo))?Math.round(+c.lo):0;c.lv=clamp(Number.isFinite(+c.lv)?+c.lv:.4,0,1);const m=Math.round(+c.md);c.md=MDL[i]&&m>0&&m<MDL[i].length?m:0;c.ds=clamp(+c.ds||0,0,1);c.ct=CHRD[c.ct|0]?c.ct|0:0;if(c.sid!=null&&typeof c.sid!=='string')c.sid='';if(c.sm){const m=c.sm,a=clamp(+m.a||0,0,.99),b=clamp(Number.isFinite(+m.b)?+m.b:1,a+.005,1);c.sm={a,b,rv:m.rv?1:0,lp:m.lp?1:0,st:clamp(Math.round(+m.st)||0,-24,24)}}else c.sm=null}
function fixSong(){const g=S.song||{};S.chainSet=Array.from({length:NPAT},(_,i)=>S.chainSet&&S.chainSet[i]?1:0);S.song={on:!!g.on,len:[8,16,32].includes(g.len)?g.len:16,bars:ok16x32(g.bars)};
  const L=S.lanes||{};S.lanes={};LID.forEach(id=>{const x=L[id]||{},d=LANED();S.lanes[id]={...(typeof x.sid==='string'?{sid:x.sid}:{}),bpm:clamp(+x.bpm||120,40,240),loop:[1,2,4,8].includes(x.loop)?x.loop:4,vol:typeof x.vol==='number'?clamp(x.vol,0,1):.8,on:Array.from({length:32},(_,i)=>x.on&&x.on[i]?1:0)}})}
function ok16x32(a){return Array.from({length:32},(_,i)=>{const v=a&&a[i];return typeof v==='number'&&v>=-1&&v<NPAT?Math.round(v):(a?-1:SONGD.bars[i])})}
const MSX={pun:.6,lig:0,hum:0,mres:0,mhp:0,mhres:0,mmid:.5,mmf:.45,mair:.5,mwid:.5};
const mergeFx=()=>{Object.keys(FXD).forEach(k=>{S[k]=Object.assign({},FXD[k],S[k])});for(const k in MSX)if(typeof S[k]!=='number')S[k]=MSX[k]};mergeFx();
/* v2.32: protege los graves del kick -> sidechain más profundo y largo y SUB/ACID algo más bajos (solo si siguen en su valor de fábrica) */
if((S.scv|0)<2){if(S.sc.amt<.8)S.sc.amt=.85;if(S.sc.rel<.5)S.sc.rel=.55;if(C[6].vol===.85)C[6].vol=.72;if(C[7].vol===.62)C[7].vol=.55;S.scv=2}

/* ---------- audio ---------- */
let ctx=null,LIVE=null,noise,M={},chs=[],subV=null,ohV=null;
const CV=new Map();
const curve=a=>{const key=Math.round(a*1000);if(CV.has(key))return CV.get(key);const n=2048,c=new Float32Array(n),k=a*70;for(let i=0;i<n;i++){const x=i*2/(n-1)-1;c[i]=(1+k)*x/(1+k*Math.abs(x))}CV.set(key,c);return c};
const SAFE=(()=>{const n=2048,c=new Float32Array(n);for(let i=0;i<n;i++){const x=i*2/(n-1)-1;c[i]=Math.abs(x)<.92?x:Math.sign(x)*(.92+.08*Math.tanh((Math.abs(x)-.92)/.08))}return c})();
const setShape=(sh,a)=>{if(a>0){sh.curve=curve(a);sh.oversample='2x'}else{sh.curve=null;sh.oversample='none'}};
function build(){
  /* master: headroom -> subsonic HPF -> drive 4x -> LPF -> EQ -> limiter -> makeup -> safety clip -> vol */
  M.in=ctx.createGain();M.in.gain.value=.5;
  M.hp=ctx.createBiquadFilter();M.hp.type='highpass';M.hp.frequency.value=25;M.hp.Q.value=.6;
  M.sh=ctx.createWaveShaper();M.sbg=ctx.createGain();
  M.lp=ctx.createBiquadFilter();M.lp.type='lowpass';M.lp.Q.value=.7;
  M.limIn=ctx.createGain();M.limIn.gain.value=2;/* v3.2: +6 dB limpios justo antes del limitador (la mezcla salía con 11 dB sin usar) */M.lim=mkLim();
  M.mk=ctx.createGain();M.mk.gain.value=1.7;
  M.pre=ctx.createAnalyser();M.pre.fftSize=2048;M.mk.connect(M.pre);M.clip=ctx.createWaveShaper();M.clip.curve=SAFE;M.clip.oversample='none';
  M.vol=ctx.createGain();M.ana=ctx.createAnalyser();M.ana.fftSize=2048;M.ana.smoothingTimeConstant=.75;
  buildFx();M.in.connect(M.hp);M.hp.connect(M.ch.i);M.ch.o.connect(M.cr.i);M.cr.o.connect(M.fl.i);M.fl.o.connect(M.sh);M.dcmp=ctx.createGain();M.sh.connect(M.dcmp);M.dcmp.connect(M.sbg);M.sbg.connect(M.lp);M.eq=mkEq();buildMs();M.lp.connect(M.mhp);M.mhp.connect(M.mmid);M.mmid.connect(M.mair);M.mair.connect(M.eq.i);M.eq.o.connect(M.cmp);M.cmp.connect(M.cmk);M.cmk.connect(M.wsp);/* v3.4 pegada: compresor de grupo -> ganancia -> recorte suave 4x -> limitador */M.glu=mkGlue();M.pg=ctx.createGain();M.psh=ctx.createWaveShaper();M.wmg.connect(M.glu);M.glu.connect(M.pg);M.pg.connect(M.psh);M.psh.connect(M.limIn);M.limA=ctx.createAnalyser();M.limA.fftSize=1024;M.limIn.connect(M.limA);M.limIn.connect(M.lim);M.lim.connect(M.mk);M.mk.connect(M.clip);M.clip.connect(M.vol);
  M.out=ctx.createGain();M.vol.connect(M.out);M.out.connect(ctx.destination);M.vol.connect(M.ana);
  /* reverb: HPF send (no sub mud) -> pre-delay -> dark IR -> damping */
  M.rIn=ctx.createGain();M.rHp=ctx.createBiquadFilter();M.rHp.type='highpass';M.rHp.frequency.value=220;M.rPre=ctx.createDelay(.2);M.rPre.delayTime.value=.022;
  M.conv=ctx.createConvolver();M.rLp=ctx.createBiquadFilter();M.rLp.type='lowpass';M.rLp.frequency.value=7000;M.rRet=ctx.createGain();
  M.rIn.connect(M.rHp);M.rHp.connect(M.rPre);M.rPre.connect(M.conv);M.conv.connect(M.rLp);M.rDk=ctx.createGain();M.rLp.connect(M.rRet);M.rRet.connect(M.rDk);M.rDk.connect(M.in);
  /* delay: HPF send too */
  M.dIn=ctx.createGain();M.dHp=ctx.createBiquadFilter();M.dHp.type='highpass';M.dHp.frequency.value=200;
  /* stereo delay: two lines, self or cross feedback (ping-pong) */
  M.dRet=ctx.createGain();M.dmg=ctx.createChannelMerger(2);const G=()=>ctx.createGain(),LP=()=>{const f=ctx.createBiquadFilter();f.type='lowpass';return f};
  M.dL=ctx.createDelay(2);M.dR=ctx.createDelay(2);M.dlpL=LP();M.dlpR=LP();M.inL=G();M.inR=G();M.sL=G();M.sR=G();M.xLR=G();M.xRL=G();
  M.dIn.connect(M.dHp);M.dHp.connect(M.inL);M.dHp.connect(M.inR);M.inL.connect(M.dL);M.inR.connect(M.dR);M.dL.connect(M.dlpL);M.dR.connect(M.dlpR);
  M.dlpL.connect(M.sL);M.sL.connect(M.dL);M.dlpR.connect(M.sR);M.sR.connect(M.dR);M.dlpL.connect(M.xLR);M.xLR.connect(M.dR);M.dlpR.connect(M.xRL);M.xRL.connect(M.dL);
  M.dlpL.connect(M.dmg,0,0);M.dlpR.connect(M.dmg,0,1);M.dDk=ctx.createGain();M.dmg.connect(M.dRet);M.dRet.connect(M.dDk);M.dDk.connect(M.in);
  M.lg={};LID.forEach(id=>{M.lg[id]=ctx.createGain();M.lg[id].connect(M.in)});
  chs=[];
  CH.forEach(()=>{const c={};c.in=ctx.createGain();c.sh=ctx.createWaveShaper();c.lp=ctx.createBiquadFilter();c.lp.type='lowpass';c.lp.Q.value=.6;
    c.vol=ctx.createGain();c.mg=ctx.createGain();c.dk=ctx.createGain();c.pan=ctx.createStereoPanner?ctx.createStereoPanner():ctx.createGain();
    c.ana=ctx.createAnalyser();c.ana.fftSize=2048;c.ana.smoothingTimeConstant=.75;c.rs=ctx.createGain();c.ds=ctx.createGain();
    c.dc=ctx.createGain();c.in.connect(c.sh);c.sh.connect(c.dc);c.dc.connect(c.lp);c.eq=mkEq();c.lp.connect(c.eq.i);c.eq.o.connect(c.vol);c.vol.connect(c.mg);c.mg.connect(c.dk);c.dk.connect(c.pan);
    c.pan.connect(M.in);c.pan.connect(c.ana);c.pan.connect(c.rs);c.rs.connect(M.rIn);c.pan.connect(c.ds);c.ds.connect(M.dIn);chs.push(c)});
  const b=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;noise=b;
  setIR();applyAll();if(ctx===LIVE||!LIVE){anaLive=true;if(!mixOn()&&sT()!=='eq')anaOn(false)}
}
function ensure(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;try{ctx=new AC({latencyHint:S.lat,sampleRate:48000})}catch(e){try{ctx=new AC({latencyHint:S.lat})}catch(e2){ctx=new AC()}}iosFix();build();LIVE=ctx;applyOut();const c0=ctx;c0._ld=loadCr(c0).then(()=>{if(ctx===c0){if(S.play)c0._pend=1;else{swapCr();swapLim();swapGlue();swapPerf()}}});queueWarm()}if(ctx.state==='suspended')ctx.resume();return true}
/* dark, decaying stereo IR: noise through a one-pole LPF that closes over time */
/* semilla fija (mulberry32): la reverb suena igual en directo, al recargar y en el WAV */
const seeded=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function setIR(){if(!ctx)return;const sr=ctx.sampleRate,T=.3+S.rev.size*2.2,len=Math.floor(sr*T),b=ctx.createBuffer(2,len,sr),k=6.2/T,at=Math.floor(sr*.004),fo=Math.floor(len*.12);
  for(let c=0;c<2;c++){const d=b.getChannelData(c),rnd=seeded(c?90210:1337);let y=0;
    /* cola: ruido por un paso bajo que se va cerrando (los agudos mueren antes), caída exponencial real y entrada de 4 ms */
    for(let i=0;i<len;i++){const r=i/len,a=.9-.78*r;y+=a*((rnd()*2-1)-y);d[i]=y/Math.sqrt(a/(2-a))*Math.exp(-k*i/sr)*(i<at?i/at:1)*(i>len-fo?(len-i)/fo:1)*.5}
    /* primeras reflexiones: 8 rebotes entre 7 y 80 ms, distintos en cada lado, para que la sala tenga tamaño y anchura */
    for(let n=0;n<8;n++){const tt=.007+.073*Math.pow((n+rnd())/8,1.4),p=Math.floor(tt*sr);if(p<len)d[p]+=(rnd()<.5?-1:1)*2.5*Math.exp(-k*tt)*(1-.07*n)}}
  M.conv.buffer=b}
/* ---------- fx engine (master inserts + sends) ---------- */
const FDIV=[['1/8',.5],['1/4',1],['1/2',2],['1 c',4],['2 c',8]];
const CRW="registerProcessor('crush',class extends AudioWorkletProcessor{static get parameterDescriptors(){return[{name:'bits',defaultValue:8,minValue:1,maxValue:16},{name:'down',defaultValue:1,minValue:1,maxValue:64}]}constructor(){super();this.h=[0,0];this.c=[0,0]}process(I,O,P){const i=I[0],o=O[0];if(!i||!i.length)return true;const st=Math.pow(2,P.bits[0]-1),dn=P.down[0];for(let ch=0;ch<o.length;ch++){const x=i[ch]||i[0],y=o[ch];let c=this.c[ch]||0,h=this.h[ch]||0;for(let n=0;n<y.length;n++){if(c<=0){h=Math.round(x[n]*st)/st;c+=dn}c--;y[n]=h}this.c[ch]=c;this.h[ch]=h}return true}});registerProcessor('glue',class extends AudioWorkletProcessor{static get parameterDescriptors(){return[{name:'amt',defaultValue:0,minValue:0,maxValue:1}]}constructor(){super();this.hp=1-Math.exp(-2*Math.PI*140/sampleRate);this.a=1-Math.exp(-1/(sampleRate*.012));this.r=1-Math.exp(-1/(sampleRate*.14));this.l=[0,0];this.e=0;this.g=1;this.t=1;this.k=0}process(I,O,P){const i=I[0],o=O[0];if(!i||!i.length)return true;const L=i[0],R=i[1]||i[0],oL=o[0],oR=o[1]||o[0],am=P.amt[0];for(let n=0;n<oL.length;n++){let a=L[n],b=R[n];if(!(a-a===0))a=0;if(!(b-b===0))b=0;this.l[0]+=this.hp*(a-this.l[0]);this.l[1]+=this.hp*(b-this.l[1]);const x=a-this.l[0],y=b-this.l[1],p=Math.max(x*x,y*y);this.e+=(p>this.e?this.a:this.r)*(p-this.e);if(--this.k<=0){this.k=16;const d=10*Math.log10(this.e+1e-12)+26;this.t=d>0?Math.pow(10,-Math.min(5,d*.5)*am/20):1}this.g+=(this.t-this.g)*.02;oL[n]=a*this.g;if(oR!==oL)oR[n]=b*this.g}return true}});registerProcessor('lal',class extends AudioWorkletProcessor{static get parameterDescriptors(){return[{name:'drive',defaultValue:1,minValue:0,maxValue:16},{name:'ceil',defaultValue:.79,minValue:.1,maxValue:1}]}constructor(){super();const L=Math.max(32,Math.round(sampleRate*.003));this.L=L;this.dl=new Float32Array(L);this.dr=new Float32Array(L);this.w=0;this.ab=new Float64Array(L).fill(1);this.ai=0;this.sum=L;this.g=1;this.rel=1-Math.exp(-1/(sampleRate*.08));this.C=L+2;this.qv=new Float32Array(this.C);this.qi=new Float64Array(this.C);this.qh=0;this.qn=0;this.n=0}process(I,O,P){const o=O[0],oL=o[0],oR=o[1]||o[0],i=I[0],has=!!(i&&i.length),iL=has?i[0]:null,iR=has?(i[1]||i[0]):null,drv=P.drive[0],c=P.ceil[0],L=this.L,C=this.C,qv=this.qv,qi=this.qi;for(let k=0;k<oL.length;k++){let a=has?iL[k]*drv:0,b=has?iR[k]*drv:0;if(!(a-a===0))a=0;if(!(b-b===0))b=0;const pk=Math.max(Math.abs(a),Math.abs(b)),req=pk>c?c/pk:1,n=this.n++;while(this.qn&&qv[(this.qh+this.qn-1)%C]>=req)this.qn--;const bi=(this.qh+this.qn)%C;qv[bi]=req;qi[bi]=n;this.qn++;while(qi[this.qh]<n-L){this.qh=(this.qh+1)%C;this.qn--}const h=qv[this.qh];this.sum+=h-this.ab[this.ai];this.ab[this.ai]=h;this.ai=(this.ai+1)%L;const avg=this.sum/L;let g=this.g;g=avg<g?avg:g+(avg-g)*this.rel;if(!(g>0))g=1e-4;this.g=g;const w=this.w,dl=this.dl[w],dr=this.dr[w];this.dl[w]=a;this.dr[w]=b;this.w=(w+1)%L;oL[k]=dl*g;if(oR!==oL)oR[k]=dr*g;if(!(g-g===0)){this.g=1;this.sum=L;this.ab.fill(1);this.qn=0}}return true}})";
/* v3.6 acid: un 303 completo en un procesador propio. Oscilador sin alias, filtro en escalera de 4 polos con saturación (2x), envolvente, acento y slide continuos, y distorsión de salida */
const ACW=`;registerProcessor('acid',class extends AudioWorkletProcessor{static get parameterDescriptors(){const a=(name,defaultValue,automationRate)=>({name,defaultValue,automationRate:automationRate||'a-rate'});
return[a('frq',55),a('gate',0),a('trg',0),a('acc',0),a('lvl',0),a('cut',300,'k-rate'),a('res',.5,'k-rate'),a('env',.5,'k-rate'),a('dec',.3,'k-rate'),a('wav',0,'k-rate'),a('ds',0,'k-rate')]}
constructor(){super();this.ph=0;this.f=55;this.t=0;this.e=0;this.v=0;this.a=0;this.ea=0;this.ac=0;this.s=[0,0,0,0];this.hp=0;this.hx=0;this.q=0;this.c=300;this.l=0;this.lp=0}
process(I,O,P){const o=O[0][0],G=P.gate,T=P.trg,F=P.frq,A=P.acc,L=P.lvl,at=(p,n)=>p.length>1?p[n]:p[0],sr=sampleRate,N=o.length;
if(this.v<1e-5&&at(G,N-1)===0&&at(G,0)===0&&at(T,N-1)===this.t){o.fill(0);this.s=[0,0,0,0];return true}
const cut=P.cut[0],res=P.res[0],em=P.env[0],dec=P.dec[0],sq=P.wav[0]>.5,ds=P.ds[0],r2=sr*2,k1=1-Math.exp(-1/(sr*.018)),kr=Math.exp(-1/(sr*.007)),kd=Math.exp(-1/(sr*1.1)),kq=1-Math.exp(-1/(sr*.004)),dg=1+ds*ds*38,dn=ds>0?1/Math.pow(dg,.42):1,s=this.s;
for(let n=0;n<N;n++){const tr=at(T,n),g=at(G,n);if(tr!==this.t){this.t=tr;this.ac=at(A,n)>.5?1:0;this.f=at(F,n);this.e=1;this.ea=this.ac;this.a=1;this.ed=Math.exp(-1/(sr*(this.ac?.05+dec*.12:.035+dec*.5)))}
this.f+=(at(F,n)-this.f)*k1;this.l+=(at(L,n)-this.l)*kq;if(g>.5){this.v+=(this.a-this.v)*(1-Math.exp(-1/(sr*.0018)));this.a*=kd}else this.v*=kr;
this.e*=this.ed||.999;this.ea*=.99985;const oct=em*4.6*(this.ac?1.3:1)*this.e;let fc=cut*Math.pow(2,oct);if(fc>17000)fc=17000;this.c+=(fc-this.c)*.25;const k=Math.min(4.15,(res*3.95+this.ac*.25*res)*(this.c>9000?.85:1)),w=Math.tan(Math.PI*Math.min(this.c,r2*.42)/r2),a1=w/(1+w),dt=this.f/r2;let y=0;
for(let j=0;j<2;j++){this.ph+=dt;if(this.ph>=1)this.ph-=1;const p=this.ph,b=x=>x<dt?(x/=dt,x+x-x*x-1):x>1-dt?(x=(x-1)/dt,x*x+x+x+1):0;let x;if(sq){const p2=p+.5>=1?p-.5:p+.5;x=(p<.5?1:-1)+b(p)-b(p2)}else x=2*p-1-b(p);
x*=.42*(1+k*.42);const a2=a1*a1,S=(a2*a1*s[0]+a2*s[1]+a1*s[2]+s[3])/(1+w),u0=(x-k*S)/(1+k*a2*a2),u=Math.tanh(u0);let v=(u-s[0])*a1,z=v+s[0];s[0]=z+v;v=(z-s[1])*a1;z=v+s[1];s[1]=z+v;v=(z-s[2])*a1;z=v+s[2];s[2]=z+v;v=(z-s[3])*a1;z=v+s[3];s[3]=z+v;
let q=z*this.v*(1+this.ac*.35);if(ds>0)q=Math.tanh(q*dg+.12*ds)*dn-Math.tanh(.12*ds)*dn;y+=(q-this.lp)*.62;this.lp+=(q-this.lp)*.62;y+=0;this.oq=this.lp;q=this.lp;this.y2=this.y1||0;this.y1=q}
const m=(this.y1+this.y2)*.5;this.hp+=(m-this.hp)*.0022;const out=(m-this.hp)*this.l*1.5;o[n]=out-out===0?out:(this.s=[0,0,0,0],0)}
return true}})`;
/* v3.17 efectos de directo: un solo procesador al final de la mezcla (solo en vivo, no en el WAV). Sin nada pulsado, la salida es idéntica a la entrada */
const PFW=`;registerProcessor('perf',class extends AudioWorkletProcessor{constructor(){super();const M=this.M=(1<<18)-1;this.R=[new Float32Array(M+1),new Float32Array(M+1)];this.V=[0,1].map(()=>({g:0,tg:0,b:[new Float32Array(sampleRate*2.2|0),new Float32Array(sampleRate*2.2|0)],t:0,n:1,st:0}));this.cv=0;
this.G={on:0,t:0,n:1,v:1};this.T={on:0,f:0,d:1,p:0,g:0};this.L={on:0,g:0,c:20000,tc:1000,s:[0,0,0,0]};this.H={on:0,g:0,c:20,tc:1000,s:[0,0,0,0]};this.E={on:0,g:0,s:1,ts:1,fb:.55,n:1000,w:0,e:0,b:[new Float32Array(1<<17),new Float32Array(1<<17)],lp:[0,0],hp:[0,0]};
this.port.onmessage=e=>{const d=e.data;if(d.k==='rep'){if(d.on){this.V[this.cv].tg=0;this.V[this.cv].st=0;this.cv^=1;const v=this.V[this.cv];v.t=d.t;v.n=Math.max(64,Math.min(d.n,v.b[0].length));v.st=1;v.tg=0}else this.V.forEach(v=>{v.tg=0;v.st=0})}
else if(d.k==='gate'){this.G.on=d.on;if(d.on){this.G.t=d.t;this.G.n=d.n}}else if(d.k==='tape'){const T=this.T;T.on=d.on;if(d.on){T.f=currentFrame;T.p=currentFrame;T.d=Math.min(d.n,sampleRate*4)}}
else if(d.k==='lp'||d.k==='hp'){const F=d.k==='lp'?this.L:this.H;if(d.on&&!F.on&&F.g<.01)F.c=d.k==='lp'?18000:20;F.on=d.on;if(d.c)F.tc=d.c}else if(d.k==='echo'){this.E.on=d.on;if(d.n)this.E.n=Math.min(d.n,131000);if(d.fb!=null)this.E.fb=d.fb;if(d.on)this.E.ts=d.s==null?1:d.s}}}
process(I,O){const i0=I[0][0],i1=I[0][1]||i0,o0=O[0][0],o1=O[0][1]||o0,N=o0.length,M=this.M,sr=sampleRate,R=this.R,V=this.V,G=this.G,T=this.T,L=this.L,H=this.H,E=this.E,f0=currentFrame,k=1-Math.exp(-1/(sr*.0025)),kg=1-Math.exp(-1/(sr*.0012)),kc=1-Math.exp(-1/(sr*.03));
for(let n=0;n<N;n++){const w=f0+n&M;R[0][w]=i0?i0[n]:0;R[1][w]=i1?i1[n]:0}
for(const v of V)if(v.st===1&&f0+N>=v.t+v.n){for(let c=0;c<2;c++)for(let j=0;j<v.n;j++)v.b[c][j]=R[c][v.t+j&M];v.st=2;v.tg=1}
const act=V[0].g>1e-4||V[1].g>1e-4||V[0].tg||V[1].tg||G.on||G.v<.999||T.on||T.g>1e-4||L.on||L.g>1e-4||H.on||H.g>1e-4||E.on||E.g>1e-4||E.e>1e-9;
if(!act){for(let n=0;n<N;n++){o0[n]=i0?i0[n]:0;o1[n]=i1?i1[n]:0}return true}
let en=0;const ec=E.b,EM=131071,al=1-Math.exp(-2*Math.PI*3800/sr),ah=1-Math.exp(-2*Math.PI*260/sr);
for(let n=0;n<N;n++){const f=f0+n;let a=i0?i0[n]:0,b=i1?i1[n]:0;
for(const v of V){v.g+=(v.tg-v.g)*k;if(v.g>1e-4){const p=((f-v.t)%v.n+v.n)%v.n,e=Math.min(1,p/80,(v.n-p)/80);a+=(v.b[0][p]*e-a)*v.g;b+=(v.b[1][p]*e-b)*v.g}}
T.g+=((T.on?1:0)-T.g)*k;if(T.g>1e-4){const rt=Math.max(0,1-(f-T.f)/T.d);if(T.on)T.p+=rt;const p=Math.floor(T.p),q=T.p-p,am=Math.min(1,rt*6);a+=((R[0][p&M]*(1-q)+R[0][p+1&M]*q)*am-a)*T.g;b+=((R[1][p&M]*(1-q)+R[1][p+1&M]*q)*am-b)*T.g}
const gp=((f-G.t)%G.n+G.n)%G.n/G.n;G.v+=((G.on&&gp>=.5?0:1)-G.v)*kg;a*=G.v;b*=G.v;
for(const F of [L,H]){F.g+=((F.on?1:0)-F.g)*k;if(F.g>1e-4){F.c*=Math.pow(F.tc/F.c,kc);const g=Math.tan(Math.PI*Math.min(F.c,sr*.45)/sr),r=.62,h=1/(1+g*(g+r)),s=F.s;for(let c=0;c<2;c++){const x=c?b:a,z=c*2,v3=x-s[z+1],v1=h*(s[z]+g*v3),v2=s[z+1]+g*v1;s[z]=2*v1-s[z];s[z+1]=2*v2-s[z+1];const y=F===L?v2:x-r*v1-v2;if(c)b+=(y-b)*F.g;else a+=(y-a)*F.g}}else F.s[0]=F.s[1]=F.s[2]=F.s[3]=0}
E.g+=((E.on?1:0)-E.g)*k;E.s+=(E.ts-E.s)*k;{const rd=E.w-E.n&EM;let x=ec[0][rd],y=ec[1][rd];E.lp[0]+=(x-E.lp[0])*al;E.lp[1]+=(y-E.lp[1])*al;x=E.lp[0];y=E.lp[1];E.hp[0]+=(x-E.hp[0])*ah;E.hp[1]+=(y-E.hp[1])*ah;x-=E.hp[0];y-=E.hp[1];ec[0][E.w]=a*E.g*E.s*.7+y*E.fb;ec[1][E.w]=b*E.g*E.s*.7+x*E.fb;E.w=E.w+1&EM;a+=x*.8;b+=y*.8;en+=x*x+y*y}
const A=Math.abs(a),B=Math.abs(b);if(A>.86)a=Math.sign(a)*(.86+.09*Math.tanh((A-.86)/.09));if(B>.86)b=Math.sign(b)*(.86+.09*Math.tanh((B-.86)/.09));o0[n]=a;o1[n]=b}
E.e=E.on?1:Math.max(en/N,E.e*(1-N/(E.n*1.5)));if(E.e<1e-9){ec[0].fill(0);ec[1].fill(0)}return true}})`;
let CRURL=null;try{CRURL=URL.createObjectURL(new Blob([CRW+ACW+PFW],{type:'text/javascript'}))}catch(e){}
const loadCr=c=>(c.audioWorklet&&CRURL)?c.audioWorklet.addModule(CRURL).then(()=>{c._crOK=true}).catch(()=>{}):Promise.resolve();
const crBits=v=>2+Math.round(v*14),crDown=v=>1+Math.round(v*v*39);
const STC=new Map();
const stair=b=>{if(STC.has(b))return STC.get(b);const n=4096,c=new Float32Array(n),st=Math.pow(2,b-1);for(let i=0;i<n;i++){const x=i*2/(n-1)-1;c[i]=Math.round(x*st)/st}STC.set(b,c);return c};
function blk(){const i=ctx.createGain(),dry=ctx.createGain(),wet=ctx.createGain(),o=ctx.createGain();wet.gain.value=0;i.connect(dry);dry.connect(o);wet.connect(o);return{i,dry,wet,o}}
function mkCrNode(){if(ctx._crOK){try{const n=new AudioWorkletNode(ctx,'crush',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2]});n._wk=true;return n}catch(e){}}const w=ctx.createWaveShaper();w.curve=stair(8);return w}
function swapCr(){if(!ctx||!M.cr||M.crN._wk||!ctx._crOK)return;const n=mkCrNode();if(!n._wk)return;try{M.cr.i.disconnect(M.crN)}catch(e){}try{M.crN.disconnect()}catch(e){}M.cr.i.connect(n);n.connect(M.cr.wet);M.crN=n;applyMaster()}
/* brick-wall look-ahead limiter (worklet); DynamicsCompressor until the module loads */
function mkLim(){if(ctx._crOK){try{const n=new AudioWorkletNode(ctx,'lal',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2]});n._wk=true;return n}catch(e){}}
  const c=ctx.createDynamicsCompressor();c.knee.value=0;c.ratio.value=20;c.attack.value=.002;c.release.value=.12;return c}
function swapLim(){if(!ctx||!M.lim||M.lim._wk||!ctx._crOK)return;const n=mkLim();if(!n._wk)return;try{M.limIn.disconnect()}catch(e){}try{M.lim.disconnect()}catch(e){}M.limIn.connect(n);if(M.limA)M.limIn.connect(M.limA);n.connect(M.mk);M.lim=n;applyMaster()}
/* v3.4 pegada: el compresor de grupo escucha sin graves (el bombo no lo hace bombear); si no hay worklet, pasa sin comprimir */
function mkGlue(){if(ctx._crOK){try{const n=new AudioWorkletNode(ctx,'glue',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2]});n._wk=true;return n}catch(e){}}return ctx.createGain()}
function swapPerf(){if(!ctx||ctx!==LIVE||M.perf||!ctx._crOK)return;try{const n=new AudioWorkletNode(ctx,'perf',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2]});M.clip.disconnect(M.vol);M.clip.connect(n);n.connect(M.vol);M.perf=n}catch(e){}}
function swapGlue(){if(!ctx||!M.glu||M.glu._wk||!ctx._crOK)return;const n=mkGlue();if(!n._wk)return;try{M.wmg.disconnect();M.glu.disconnect()}catch(e){}M.wmg.connect(n);n.connect(M.pg);M.glu=n;applyMaster()}
const PCV=new Map();
/* recorte suave: lineal hasta la rodilla y techo cada vez más bajo; con Pegada 0 no hay curva y la señal pasa intacta */
const punCurve=a=>{const q=Math.round(a*100);if(PCV.has(q))return PCV.get(q);const n=4097,c=new Float32Array(n),top=1-.48*Math.min(1,q/50),kn=top*.62;for(let i=0;i<n;i++){const x=i*2/(n-1)-1,m=Math.abs(x);c[i]=m<kn?x:Math.sign(x)*(kn+(top-kn)*Math.tanh((m-kn)/(top-kn)))}PCV.set(q,c);return c};
function applyPun(t){const q=Math.round(S.pun*100);if(M._pun!==q){M._pun=q;if(q>0){M.psh.curve=punCurve(q/100);M.psh.oversample='4x'}else{M.psh.curve=null;M.psh.oversample='none'}}
  M.pg.gain.setTargetAtTime(Math.pow(10,S.pun*PUNG/20),t,.02);if(M.glu._wk)M.glu.parameters.get('amt').setTargetAtTime(Math.min(1,S.pun*1.4),t,.02)}
const PUNG=15;
/* master tone + stereo width (L'=a*L+b*R, R'=b*L+a*R) */
function buildMs(){const B=t=>{const f=ctx.createBiquadFilter();f.type=t;return f};M.mhp=B('highpass');M.mhp.Q.value=.7;M.mmid=B('peaking');M.mmid.Q.value=.9;M.mair=B('highshelf');M.mair.frequency.value=9000;
  M.wsp=ctx.createChannelSplitter(2);M.wmg=ctx.createChannelMerger(2);M.wLL=ctx.createGain();M.wLR=ctx.createGain();M.wRL=ctx.createGain();M.wRR=ctx.createGain();
  M.wsp.connect(M.wLL,0);M.wsp.connect(M.wRL,0);M.wsp.connect(M.wLR,1);M.wsp.connect(M.wRR,1);M.wLL.connect(M.wmg,0,0);M.wLR.connect(M.wmg,0,0);M.wRL.connect(M.wmg,0,1);M.wRR.connect(M.wmg,0,1)}
const msHp=v=>v<=0?10:20*Math.pow(50,v),msMf=v=>Math.round(150*Math.pow(40,v)),msMg=v=>(v-.5)*24,msAir=v=>(v-.5)*24,msW=v=>v*2;
function applyMs(t){const T=(p,v)=>p.setTargetAtTime(v,t,.02);T(M.lp.Q,.7+S.mres*14);if(!(()=>{try{return !!sbBase}catch(e){return false}})())T(M.mhp.Q,.7+S.mhres*14);T(M.mhp.frequency,msHp(S.mhp));T(M.mmid.frequency,msMf(S.mmf));T(M.mmid.gain,msMg(S.mmid));T(M.mair.gain,msAir(S.mair));
  const w=msW(S.mwid),a=(1+w)/2,b=(1-w)/2;T(M.wLL.gain,a);T(M.wRR.gain,a);T(M.wLR.gain,b);T(M.wRL.gain,b)}
function buildFx(){
  /* chorus / flanger: 2 modulated delays, opposite LFO phase -> stereo */
  M.ch=blk();M.dLc=ctx.createDelay(.06);M.dRc=ctx.createDelay(.06);M.cfbL=ctx.createGain();M.cfbR=ctx.createGain();M.cmg=ctx.createChannelMerger(2);
  M.ch.i.connect(M.dLc);M.ch.i.connect(M.dRc);M.dLc.connect(M.cfbL);M.cfbL.connect(M.dLc);M.dRc.connect(M.cfbR);M.cfbR.connect(M.dRc);
  M.dLc.connect(M.cmg,0,0);M.dRc.connect(M.cmg,0,1);M.chHp=ctx.createBiquadFilter();M.chHp.type='highpass';M.chHp.frequency.value=170;M.chHp.Q.value=.6;/* v3.2: el chorus no toca los graves */M.cmg.connect(M.chHp);M.chHp.connect(M.ch.wet);
  M.lfo=ctx.createOscillator();M.lgL=ctx.createGain();M.lgR=ctx.createGain();M.lfo.connect(M.lgL);M.lfo.connect(M.lgR);M.lgL.connect(M.dLc.delayTime);M.lgR.connect(M.dRc.delayTime);M.lfo.start();M.lfoT0=ctx.currentTime;
  /* bitcrusher */
  M.cr=blk();M.crN=mkCrNode();M.cr.i.connect(M.crN);M.crN.connect(M.cr.wet);
  /* LFO filter (tempo synced) */
  M.fl=blk();M.flt=ctx.createBiquadFilter();M.fl.i.connect(M.flt);M.flt.connect(M.fl.wet);
  M.lfo2=ctx.createOscillator();M.lg2=ctx.createGain();M.lfo2.connect(M.lg2);M.lg2.connect(M.flt.detune);M.lfo2.start();M.lfo2T0=ctx.currentTime;
  /* compressor */
  M.cmp=ctx.createDynamicsCompressor();M.cmp.knee.value=6;M.cmk=ctx.createGain();
}
function applyFx(t){const T=(p,v,tc)=>p.setTargetAtTime(v,t,tc||.02);
  const R=S.rev;T(M.rRet.gain,R.on?R.mix*1.6:0);T(M.rPre.delayTime,.002+R.pre*.1);T(M.rLp.frequency,1500*Math.pow(14000/1500,R.damp));T(M.rHp.frequency,60*Math.pow(800/60,R.lo));
  const D=S.dly,fb=D.fb*.85,tone=800*Math.pow(10,D.tone);T(M.dRet.gain,D.on?D.mix:0);T(M.dlpL.frequency,tone);T(M.dlpR.frequency,tone);
  T(M.inR.gain,D.pp?0:1);T(M.sL.gain,D.pp?0:fb);T(M.sR.gain,D.pp?0:fb);T(M.xLR.gain,D.pp?fb:0);T(M.xRL.gain,D.pp?fb:0);
  const H=S.cho,fl=H.mode==='fla',amp=(fl?.0025:.006)*H.depth,base=fl?.0035:.016;T(M.dLc.delayTime,base);T(M.dRc.delayTime,base);T(M.lgL.gain,amp);T(M.lgR.gain,-amp);
  T(M.lfo.frequency,.05*Math.pow(100,H.rate));T(M.cfbL.gain,(fl?.88:.35)*H.fb);T(M.cfbR.gain,(fl?.88:.35)*H.fb);T(M.ch.wet.gain,H.on?H.mix:0);T(M.ch.dry.gain,H.on?1-H.mix*.3:1);
  const F=S.flt;M.flt.type=F.type;M.lfo2.type=F.shape==='saw'?'sawtooth':F.shape;T(M.flt.frequency,60*Math.pow(300,F.freq));T(M.flt.Q,.5+F.res*14);T(M.lg2.gain,F.depth*3600);
  T(M.fl.wet.gain,F.on?1:0);T(M.fl.dry.gain,F.on?0:1);
  const X=S.cr;if(M.crN._wk){M.crN.parameters.get('bits').setValueAtTime(crBits(X.bits),t);M.crN.parameters.get('down').setValueAtTime(crDown(X.down),t)}else M.crN.curve=stair(crBits(X.bits));
  T(M.cr.wet.gain,X.on?X.mix:0);T(M.cr.dry.gain,X.on?1-X.mix:1);
  const Q=S.cmp;T(M.cmp.threshold,Q.on?-40+Q.thr*40:0);T(M.cmp.ratio,Q.on?1+Q.ratio*19:1);T(M.cmp.attack,.001+Q.att*.1);T(M.cmp.release,.03+Q.rel*.97);/* v3.2: el compresor del navegador sube solo el volumen (ganancia automática = 0,6 x lo que reduciría una señal a 0 dB); se descuenta para que encenderlo no dé un salto */
  {const th=-40+Q.thr*40,ra=1+Q.ratio*19,auto=-.6*th*(1-1/ra);T(M.cmk.gain,Q.on?Math.pow(10,(Q.mk*18-auto)/20):1)}
  /* efectos apagados = ramas desconectadas del grafo (el navegador no las calcula): chorus, filtro LFO, bitcrusher, reverb, delay y compresor */
  /* al apagar espera a que acabe el fundido (S.xfade) antes de desconectar; al encender, o en el render WAV, conecta ya */
  const wire=(k,on,f)=>{const pv=M['_w'+k];if(pv===on)return;M['_w'+k]=on;clearTimeout(M['_t'+k]);M['_t'+k]=0;const run=()=>{try{f(on?'connect':'disconnect')}catch(e){}};
    if(on||pv===undefined||ctx!==LIVE)run();else{const M0=M;M['_t'+k]=setTimeout(()=>{if(M!==M0||M['_w'+k]!==false)return;M['_t'+k]=0;run()},XFD[S.xfade]*1000)}};
  wire('cho',H.on,m=>{M.ch.i[m](M.dLc);M.ch.i[m](M.dRc);M.chHp[m](M.ch.wet)});
  wire('flt',F.on,m=>{M.fl.i[m](M.flt);M.flt[m](M.fl.wet)});
  wire('cr',X.on,m=>{M.cr.i[m](M.crN);M.crN[m](M.cr.wet)});
  wire('rev',R.on,m=>{M.rDk[m](M.in)});
  wire('dly',D.on,m=>{M.dDk[m](M.in)});
  wire('cmp',Q.on,m=>{if(m==='connect'){M.eq.o.disconnect(M.cmk);M.eq.o.connect(M.cmp);M.cmp.connect(M.cmk)}else{M.eq.o.disconnect(M.cmp);M.cmp.disconnect(M.cmk);M.eq.o.connect(M.cmk)}})}
function applyDelay(){if(!ctx)return;const t=ctx.currentTime,dt=DIVS[S.dly.div][1]*60/S.bpm/4;M.dL.delayTime.setTargetAtTime(dt,t,.05);M.dR.delayTime.setTargetAtTime(dt,t,.05);M.lfo2.frequency.setTargetAtTime(S.bpm/60/FDIV[S.flt.div][1],t,.05)}
function applyMaster(){if(!ctx)return;const t=ctx.currentTime;setEq(M.eq,S.meq,t);if(M._drv!==S.mdrive){M._drv=S.mdrive;setShape(M.sh,S.mdrive)}
  {let D=S.mdrive;try{if(sbBase)D=sbBase.dr}catch(e){}M.dcmp.gain.setTargetAtTime(S.dcomp?1/drvRms(D):1,t,.03)}
  M.lp.frequency.setTargetAtTime(180*Math.pow(110,S.mcut),t,.02);M.vol.gain.setTargetAtTime(S.mvol,t,.02);const cdb=(S.lim-1)*12,gdb=S.lig*12,lc=Math.pow(10,cdb/20);if(M.lim._wk){M.lim.parameters.get('drive').setTargetAtTime(Math.pow(10,gdb/20),t,.02);M.lim.parameters.get('ceil').setTargetAtTime(lc,t,.02);M.mk.gain.setTargetAtTime(1,t,.02)}else{M.lim.threshold.value=-6+cdb-gdb*1.5;M.mk.gain.setTargetAtTime(1.7*lc,t,.02)}
  applyPun(t);applyMs(t);applyFx(t);applyDelay()}
function applyLanes(){if(!ctx||!M.lg)return;const t=ctx.currentTime;LID.forEach(id=>M.lg[id].gain.setTargetAtTime(S.lanes[id].vol,t,.02))}
let anaLive=true;function anaOn(on){if(!ctx||!chs.length||on===anaLive)return;anaLive=on;chs.forEach(c=>{try{if(on)c.pan.connect(c.ana);else c.pan.disconnect(c.ana)}catch(e){}})}
/* volumen de escucha: despues del master, solo en vivo; ni el WAV ni la grabacion lo llevan */
function applyOut(){if(!ctx||ctx!==LIVE||!M.out)return;M.out.gain.setTargetAtTime(S.omute?0:S.ovol*S.ovol,ctx.currentTime,.02)}
function applyAll(){CH.forEach((_,i)=>applyCh(i));applyMaster();applyLanes()}

/* voice bus per hit; disconnects itself when its last source ends (no timers) */
const dst=(i,v)=>{const g=ctx.createGain();g.gain.value=v;g.connect(chs[i].in);g._n=0;return g};
const reg=(d,s)=>{d._n++;s.onended=()=>{if(--d._n<=0){try{d.disconnect()}catch(e){}}}};
const osc=(d,t,end,type)=>{const o=ctx.createOscillator();if(type)o.type=type;o.start(t);o.stop(end);reg(d,o);return o};
/* fade a running voice out fast at t (mono sub, hat choke) */
function choke(v,t){if(!v||v.end<=t)return;v.gs.forEach(g=>{const p=g.gain;if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(t);else{p.cancelScheduledValues(t);p.setValueAtTime(p.value,t)}p.setTargetAtTime(0,t,.004)});
  v.srcs.forEach(s=>{try{s.stop(t+.03)}catch(e){}});v.end=t}
/* v3.4 bombo: se calcula muestra a muestra (2x y diezmado) en vez de con osciladores del navegador; tarda pocos ms, así que nunca hace falta una versión "en vivo" distinta.
   f: nota final · a1,t1 / a2,t2: golpe y caída del tono · h,d: sostén y caída del volumen · k: saturación · p: cuánto baja el cuerpo tras el golpe (más = más pegada) · c,cf,ct: clic (nivel, frecuencia, duración) */
const KM=[{f:41,a1:3.9,t1:.007,a2:1.1,t2:.026,h:.05,d:.075,k:2,p:.3,c:.42,cf:3800,ct:.0026},
  {f:44,a1:6,t1:.0055,a2:1.5,t2:.019,h:.065,d:.05,k:3.6,p:.28,c:.62,cf:4600,ct:.0028},
  {f:36,a1:3.2,t1:.008,a2:.9,t2:.034,h:.07,d:.14,k:1.8,p:.36,c:.32,cf:3000,ct:.0024},
  {f:42,a1:4.6,t1:.0065,a2:1.3,t2:.022,h:.05,d:.045,k:2.6,p:.28,c:.5,cf:4200,ct:.0026},
  {f:43,a1:5,t1:.006,a2:1.4,t2:.022,h:.085,d:.065,k:3,p:.28,c:.5,cf:4000,ct:.003},
  {f:46,a1:3.4,t1:.006,a2:1,t2:.018,h:.045,d:.07,k:1.7,p:.25,c:.5,cf:5200,ct:.002}];
function kickBuf(sr,lv,pp){const md=pp.md|0,K=KM[md]||KM[0],os=2,r=sr*os,m=(.6+pp.tn),dm=.5+pp.dc,vs=[.7,.85,1,1.12][lv],f0=K.f*m,spb=15/S.bpm,TP=2*Math.PI;
  const body=K.h*dm+K.d*dm*7,len=Math.min(2,md===3?Math.max(body,spb*4):body),n=Math.ceil(len*r),d=new Float32Array(n),rnd=seeded(7+md);
  const lp=f=>1-Math.exp(-TP*f/r),k=K.k*(.8+.2*vs),nk=Math.tanh(k),cb=lp(K.cf),ch=lp(K.cf*.45);let ph=0,n1=0,n2=0,dcL=0,s1=0,s2=0,h1=0,h2=0,r1=0,r2=0,r3=0,rp=0;const lc=lp(18),lr=lp(120*m),l90=lp(110),l5=lp(5200);
  for(let j=0;j<n;j++){const t=j/r;
    ph+=TP*f0*(1+K.a1*vs*Math.exp(-t/K.t1)+K.a2*vs*Math.exp(-t/(K.t2*(.7+.3*dm))))/r;
    const at=t<.0004?t/.0004:1,ev=t<K.h*dm?1:Math.exp(-(t-K.h*dm)/(K.d*dm)),x=Math.sin(ph)*ev;
    let y=Math.tanh(k*(x+.06*ev))/nk;
    if(md===4){/* distorsión: solo se rompe la parte de encima; el grave limpio se suma aparte y conserva el peso */
      const g=x+.05*(rnd()*2-1)*ev;let z=Math.tanh(9*g+1.2*ev)-Math.tanh(1.2*ev);z=Math.tanh(2.2*z);h1+=l90*(z-h1);h2+=l90*((z-h1)-h2);s1+=l5*((z-h1-h2)-s1);s2+=l5*(s1-s2);y=y*.8+s2*.38}
    if(md===5)y=y*.9+.16*Math.sin(2*ph)*Math.exp(-t/.05);
    y*=1-K.p+K.p*Math.exp(-t/.04);
    /* clic: ruido filtrado muy corto */
    const w=rnd()*2-1;n1+=cb*(w-n1);n2+=ch*(n1-n2);y+=(n1-n2)*3*K.c*vs*Math.exp(-t/K.ct);
    if(md===3){/* rumble: cola grave que respira en las 3 semicorcheas de detrás del golpe, al tempo del proyecto */
      rp+=TP*f0*1.0/r;r1+=lr*((rnd()*2-1)-r1);r2+=lr*(r1-r2);r3+=lr*(r2-r3);const q=t/spb,st=Math.floor(q),u=q-st;
      if(st>=1&&st<4){const e=Math.min(1,u/.3)*(u>.62?Math.max(0,1-(u-.62)/.38*.75):1)*(st===3&&u>.8?(1-u)/.2:1)*(1-(st-1)*.13);y+=Math.tanh(2.2*(Math.sin(rp)*.55+r3*5.5))*.42*Math.min(1.2,dm)*e*e}}
    y*=at;dcL+=lc*(y-dcL);d[j]=y-dcL}
  const o=decim(d,os);let pk=0;for(let j=0;j<o.length;j++){const a=Math.abs(o[j]);if(a>pk)pk=a}
  const fd=Math.min(o.length,Math.floor(.012*sr)),gn=.98/(pk||1);for(let j=0;j<o.length;j++)o[j]*=gn*(j>=o.length-fd?(o.length-1-j)/fd:1);
  const b=ctx.createBuffer(1,o.length,sr);b.getChannelData(0).set(o);return b}
let kikV=null;
/* memoria de voces: cada sonido calculado se guarda por modelo, tono, caída, fuerza y variante */
const VC=new Map(),FIRS={},SMP=new Array(NCH).fill(null),SMPN=new Array(NCH).fill('');
const vKey=(i,sr,lv,q=C[i])=>i+'|'+(C[i].md|0)+'|'+sr+'|'+q.tn.toFixed(3)+'|'+q.dc.toFixed(3)+'|'+lv+(i===0&&(C[i].md|0)===3?'|'+S.bpm:'');
const RRN=i=>[1,3,3,4,3,2][i];/* variantes por sonido: evita que los golpes seguidos suenen a copia */
function fir(f){if(FIRS[f])return FIRS[f];const N=15*f+1|1,h=new Float32Array(N),fc=.45/f;let sm=0;
  for(let k=0;k<N;k++){const q=k-(N-1)/2,w=.42-.5*Math.cos(2*Math.PI*k/(N-1))+.08*Math.cos(4*Math.PI*k/(N-1));h[k]=(q?Math.sin(2*Math.PI*fc*q)/(Math.PI*q):2*fc)*w;sm+=h[k]}
  for(let k=0;k<N;k++)h[k]/=sm;return FIRS[f]=h}
function decim(d,f){const h=fir(f),N=h.length,hf=(N-1)/2,n=Math.floor(d.length/f),o=new Float32Array(n);
  for(let j=0;j<n;j++){const c=j*f;let a=0;const k0=Math.max(0,hf-c),k1=Math.min(N,d.length-c+hf);for(let k=k0;k<k1;k++)a+=h[k]*d[c+k-hf];o[j]=a}return o}
/* v3.5 baterías: igual que el bombo, se calculan muestra a muestra a 2x. rr es la variante (cambia el ruido, la afinación y la caída una pizca) */
const bq=(ty,f,q,r)=>{f=Math.min(f,r*.45);const w=2*Math.PI*f/r,c=Math.cos(w),a=Math.sin(w)/(2*q),a0=1+a,b=ty==='lp'?[(1-c)/2,1-c,(1-c)/2]:ty==='hp'?[(1+c)/2,-(1+c),(1+c)/2]:[a,0,-a];
  const b0=b[0]/a0,b1=b[1]/a0,b2=b[2]/a0,a1=-2*c/a0,a2=(1-a)/a0;let z1=0,z2=0;return x=>{const y=b0*x+z1;z1=b1*x-a1*y+z2;z2=b2*x-a2*y;return y}};
const HMET=[205.3,304.4,369.6,522.7,540,800];
function percBuf(i,sr,lv,pp,rr){const md=pp.md|0,os=2,r=sr*os,T=2*Math.PI,rnd=seeded(100*i+10*md+rr*7+3),v=[.72,.86,1,1.14][lv],dv=1+(rr?(seeded(rr*31+i)()-.5)*.05:0),m=(.6+pp.tn)*(1+(dv-1)*.35),dm=(.5+pp.dc)*(1+(dv-1)*1.6),
    F=(ty,f,q)=>bq(ty,f,q||.707,r),W=()=>rnd()*2-1,ex=(t,d)=>Math.exp(-t/d);
  let dur=.3,st=false,g;/* g(t,j) devuelve la muestra, o [izq, der] si st */
  if(i===1){
    if(md===1){dur=.09*dm+.05;const b1=F('bp',1720*m,9),b2=F('bp',520*m,6),h=F('hp',2600);g=t=>{const n=W()*ex(t,.0016)*(t<.006?1:0);return Math.tanh(1.6*(b1(n)*13+b2(n)*9+h(n)*.5+Math.sin(T*1720*m*t)*ex(t,.012*dm)*.5+Math.sin(T*468*m*t)*ex(t,.02*dm)*.5))}}
    else{const K=[{f:186,b:.5,d:.075,n:1.3,nd:.075,hp:900,lp:9500,k:1.7,c:.5},0,{f:172,b:.75,d:.065,n:1.3,nd:.095,hp:700,lp:11500,k:3.4,c:.9},{f:205,b:.42,d:.05,n:1.15,nd:.05,hp:1500,lp:12500,k:1.5,c:.7}][md];
      dur=Math.max(K.d,K.nd)*dm*7;const h=F('hp',K.hp*m,.8),l=F('lp',K.lp,.6),w=F('bp',2100*m,.8),c=F('hp',4500);let p1=0,p2=0;
      g=t=>{const sw=1+.55*ex(t,.012);p1+=T*K.f*m*sw/r;p2+=T*K.f*1.78*m*sw/r;const n=W(),body=(Math.sin(p1)*ex(t,K.d*dm)+.55*Math.sin(p2)*ex(t,K.d*.6*dm))*K.b,wi=l(h(n))*(.72*ex(t,K.nd*dm)+.28*ex(t,K.nd*2.4*dm))*K.n*v+w(n)*ex(t,K.nd*.5*dm)*.5;return Math.tanh(K.k*(body+wi*.8)+c(n)*ex(t,.0018)*K.c)/Math.tanh(K.k)}}}
  else if(i===2){/* clap: cuatro palmas desiguales y una sala; las palmas y la sala son distintas a cada lado */
    const K=[{d:.075,q:1.3,f:1250,sp:.45,sd:.09},{d:.09,q:1.1,f:1150,sp:1,sd:.24},{d:.04,q:1.6,f:1450,sp:.12,sd:.04}][md];st=true;dur=Math.max(K.d*7,K.sd*5)*dm+.05;
    const hits=[0,.0095+.002*rnd(),.0195+.002*rnd(),.0305+.003*rnd()],S2=[0,1].map(k=>({b:F('bp',K.f*m*(k?1.06:.95),K.q),b2:F('bp',2700*m*(k?.94:1.05),1.2),h:F('hp',620),s:F('bp',1500*m*(k?1.1:.9),.6),y:0}));
    g=t=>{let e=0;for(let k=0;k<4;k++){const u=t-hits[k];if(u>=0)e=Math.max(e,k<3?ex(u,.0042)*(.8+.07*k):ex(u,K.d*dm))}const c=W();return S2.map(f=>{const n=c*.62+W()*.55,x=(f.b(n)*1.5+f.b2(n)*.8)*e,rv=t>.03?f.s(W())*ex(t-.03,K.sd*dm)*K.sp*.55*Math.min(1,(t-.03)/.012):0;return Math.tanh(2.1*f.h(x+rv)*v)})}}
  else if(i===3||i===4){const op=i===4;
    if(md===3&&!op){/* shaker: el ruido entra y sale, con grano */dur=.13*dm+.05;const b=F('bp',6200*m,1),h=F('hp',4200*m);let gr=0;g=t=>{if(rnd()<.05)gr=.55+rnd()*.45;const e=Math.min(1,t/.018)*ex(Math.max(0,t-.02),.028*dm);return h(b(W()))*2.4*e*gr}}
    else if(op&&md>=2){/* ride y crash: metal inarmónico con cola larga */const ride=md===2;dur=(ride?.55:.95)*dm;st=true;const h=[0,1].map(k=>F('hp',(ride?3800:3000)*m)),b=[0,1].map(k=>F('bp',(ride?7200:6200)*m*(k?1.05:.96),.7));
      const pt=(ride?[2.01,2.83,3.71,4.93,6.17,7.31,8.77]:[1.31,2.17,2.93,3.61,4.47,5.83,6.71]).map(x=>[x*(ride?620:540)*m,rnd()*T]);
      g=t=>{const e=ride?.35*ex(t,.02)+.65*ex(t,.14*dm):.2*ex(t,.03)+.8*ex(t,.22*dm);let y=0;pt.forEach(([f,ph],k)=>{y+=Math.sin(T*f*t+ph+2.2*Math.sin(T*f*1.483*t))*(k&1?.8:1)});y*=.16;const bell=ride?Math.sin(T*2840*m*t)*ex(t,.05*dm)*.22:0;return[0,1].map(k=>h[k](y*(ride?1:.55)+b[k](W())*(ride?.5:1.5))*e*1.3+bell)}}
    else{const K=[{d:op?.105:.018,n:.45,sq:1,hp:7200,c:.35},{d:op?.09:.016,n:1.5,sq:0,hp:6400,c:.2},{d:op?.1:.011,n:.3,sq:1.05,hp:9200,c:.5}][md];dur=K.d*dm*7+.01;
      const h1=F('hp',K.hp*m,.9),h2=F('hp',K.hp*.8*m),b1=F('bp',10200*m,1.1),b2=F('bp',7600*m,1.4),ph=HMET.map(()=>rnd());
      g=t=>{let q=0;if(K.sq)for(let k=0;k<6;k++){const x=ph[k]+HMET[k]*2*m*1.02*t;q+=(x-Math.floor(x))<.5?1:-1}q*=.2*K.sq;const n=W(),x=b1(q)*1.5+b2(q)*.9+n*K.n*.5,e=op?.25*ex(t,.012)+.75*ex(t,K.d*dm):ex(t,K.d*dm*(.85+.15*v));return Math.tanh(1.5*h2(h1(x))*e+n*K.c*ex(t,.0008)*v)}}}
  else{/* tom, cencerro, grave, conga, clave */
    if(md===1){dur=.26*dm;const f=540*m/1.1,b=F('bp',f*1.75,1.5),h=F('hp',400);g=t=>{const a=(t*f)%1<.5?1:-1,c=(t*f*800/540)%1<.5?1:-1;return Math.tanh(1.5*h(b(a+c))*(.7*ex(t,.012)+.45*ex(t,.075*dm)))}}
    else if(md===4){dur=.09*dm+.02;g=t=>Math.sin(T*2350*m*t)*ex(t,.016*dm)*.9+Math.sin(T*3870*m*t)*ex(t,.006*dm)*.25}
    else{const K=[{f:92,a:1.1,t:.03,d:.12,k:1.7,n:.3,o:.18},0,{f:58,a:1.9,t:.024,d:.15,k:3,n:.4,o:.1},{f:196,a:.35,t:.014,d:.085,k:1.3,n:.35,o:.35}][md];dur=K.d*dm*7;const b=F('bp',md===3?1900*m:1100*m,1.1),l=F('lp',5200);let p1=0;
      g=t=>{p1+=T*K.f*m*(1+K.a*v*ex(t,K.t))/r;const e=ex(t,K.d*dm);return Math.tanh(K.k*(Math.sin(p1)*e+K.o*Math.sin(p1*1.593)*ex(t,K.d*.4*dm)))/Math.tanh(K.k)*(.75+.25*ex(t,.05))+l(b(W()))*K.n*3*ex(t,.006)}}}
  const n=Math.ceil(dur*r),A=new Float32Array(n),B=st?new Float32Array(n):null,at=.0003*r;
  for(let j=0;j<n;j++){const y=g(j/r),k=j<at?j/at:1;if(st){A[j]=y[0]*k;B[j]=y[1]*k}else A[j]=y*k}
  const chn=[A,B].filter(Boolean).map(x=>decim(x,os));let pk=0;chn.forEach(o=>{for(let j=0;j<o.length;j++){const a=Math.abs(o[j]);if(a>pk)pk=a}});
  const L=chn[0].length,fd=Math.min(L,Math.floor(.01*sr)),gn=.95*(rr?1+(seeded(rr*17+i)()-.5)*.1:1)/(pk||1),b=ctx.createBuffer(chn.length,L,sr);
  chn.forEach((o,c)=>{for(let j=0;j<L;j++)o[j]*=gn*(j>=L-fd?(L-1-j)/fd:1);b.getChannelData(c).set(o)});return b}
const mkDrum=(i,sr,lv,pp,rr)=>i===0?kickBuf(sr,lv,pp):percBuf(i,sr,lv,pp,rr);
/* niveles de origen de cada voz: los samples propios no se tocan */
const STG=3,VGT=[[1.25,1.25,1.2,1.25,1.3,1.25],[.68,.8,.66,.68],[.62,.6,.66],[.5,.48,.55,.48],[.46,.42,.42,.4],[.8,.5,.85,.75,.55]],vg=i=>VGT[i][C[i].md|0]||1;
let warming=null,warmAgain=false,wq=0;
function warmAll(sr){if(warming){warmAgain=true;return warming}
  warming=(async()=>{do{warmAgain=false;const want=new Set();
    for(let i=0;i<6;i++){if(SMP[i])continue;const pp0={tn:C[i].tn,dc:C[i].dc,md:C[i].md|0},V=new Map([['',[pp0,[0,1,2,3]]]]);
      /* sonidos de los pasos con caída o tono propios */
      P.forEach(q=>{for(const k in q.lk){const [h,st]=k.split(':'),L=q.lk[k];if(+h!==i||!q.d[i][st]||(L.dc==null&&L.tn==null))continue;const w={...pp0};if(L.dc!=null)w.dc=L.dc;if(L.tn!=null)w.tn=L.tn;const a=VEL[q.d[i][st]]*(q.ac[i][st]?1.3:1),id=w.dc+'|'+w.tn,e=V.get(id)||[w,[]],lv=a<.6?0:a<.9?1:a<1.15?2:3;if(!e[1].includes(lv))e[1].push(lv);V.set(id,e)}});
      for(const [pp,lvs] of V.values())for(let r=0;r<RRN(i);r++)for(const lv of lvs){const k=vKey(i,sr,lv,pp)+'|'+r;want.add(k);if(!VC.has(k)){try{VC.set(k,mkDrum(i,sr,lv,pp,r));await new Promise(q=>setTimeout(q,0))/* deja respirar al secuenciador entre sonido y sonido */}catch(e){}}}}
    for(const k of [...VC.keys()])if(!want.has(k))VC.delete(k)}while(warmAgain);warming=null})();return warming}
function queueWarm(){clearTimeout(wq);wq=setTimeout(()=>{if(LIVE){warmAll(LIVE.sampleRate);warmStab(LIVE.sampleRate)}},150)}
const rrN=new Array(6).fill(0);
function drum(i,t,v,dest,lay,semi){dest=dest==null?i:dest;if(!lay){const L=C[i];if(L.ly>=0&&L.lv>0)drum(L.ly,t,v*L.lv,i,true)}const lv=v<.6?0:v<.9?1:v<1.15?2:3;if(i===3&&!lay)choke(ohV,t);
  const smp=SMP[i];let buf=smp;
  if(!buf){const n=RRN(i),rr=n>1?(rrN[i]=(rrN[i]+1+(n>2&&Math.random()<.4?1:0))%n):0,k=vKey(i,ctx.sampleRate,lv)+'|'+rr;buf=VC.get(k);if(!buf){buf=mkDrum(i,ctx.sampleRate,lv,C[i],rr);VC.set(k,buf);queueWarm()}}
  const z=ctx.createBufferSource(),g=ctx.createGain();z.buffer=buf;
  const sm=smp&&C[i].sm,rate=smp?Math.pow(2,(C[i].tn-.5)*2+(sm?sm.st/12:0))*(1+(lv-2)*.008):1+(Math.random()-.5)*.006;z.playbackRate.value=rate*(semi?Math.pow(2,semi/12):1);
  let dur=buf.duration/(rate*(semi?Math.pow(2,semi/12):1));if(sm&&sm.lp){z.loop=true;dur=.1+C[i].dc*C[i].dc*4}const gv0=smp?v*.9:v*vg(i);g.gain.setValueAtTime(gv0,t);
  if(smp&&C[i].dc<.97){const L=.03+C[i].dc*C[i].dc*2.2;if(L<dur){g.gain.setValueAtTime(gv0,t+L*.5);g.gain.exponentialRampToValueAtTime(gv0*.001+1e-5,t+L);dur=L+.01}}
  z.connect(g);g.connect(chs[dest].in);z.onended=()=>{try{g.disconnect()}catch(e){}};z.start(t);z.stop(t+dur+.01);
  if(i===4&&!lay)ohV={gs:[g],srcs:[z],end:t+dur};if(i===0&&!lay&&!smp){/* un solo bombo a la vez: la cola del anterior no ensucia el golpe siguiente */choke(kikV,t);kikV={gs:[g],srcs:[z],end:t+dur}}}
let lastF=0;
/* v3.6 bajos nuevos. Rumble: seno roto con ruido grave que late en semicorcheas; Reese: dos sierras desafinadas; FM: metálico y seco; Órgano: tres tiradores con golpe */
const DSC=new Map(),dsCurve=k=>{if(!DSC.has(k)){const c=new Float32Array(1025);for(let i=0;i<1025;i++)c[i]=Math.tanh((i/512-1)*k)/Math.tanh(k);DSC.set(k,c)}return DSC.get(k)};
function subMod(off,t,v,ac,lay){const leg=!lay&&!!(subV&&subV.end>t+.002);if(!lay)choke(subV,t);
  const p=C[SUBI],md=p.md,f=mf(24+S.root+off),len=.12+p.dc*1.1,end=t+len+.05,d=dst(SUBI,v*(ac?1.2:1)*[1,.6,.85,.65,.6][md]),pf=lastF,gl=p.gl>0&&pf&&leg,srcs=[],G=v=>{const g=ctx.createGain();g.gain.value=v;return g},g=G(0),
    O=(ty,mu,det)=>{const o=osc(d,t,end,ty);o.detune.value=det||0;if(gl){o.frequency.setValueAtTime(pf*mu,t);o.frequency.exponentialRampToValueAtTime(f*mu,t+.02+p.gl*.16)}else o.frequency.setValueAtTime(f*mu,t);srcs.push(o);return o},
    LP=(fr,q)=>{const l=ctx.createBiquadFilter();l.type='lowpass';l.frequency.value=Math.min(18000,fr);l.Q.value=q;return l},cut=110*Math.pow(60,p.br);
  if(!lay)lastF=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.8,t+.006);g.connect(d);
  if(md===1){const sh=ctx.createWaveShaper(),a=G(1),l=LP(cut*1.2,.8),n=ctx.createBufferSource(),nl=LP(f*2.6,2),ng=G(1.6),spb=15/S.bpm;sh.curve=dsCurve(3);O('sine',1).connect(a);n.buffer=noise;n.loop=true;n.start(t,Math.random()*.9);n.stop(end);reg(d,n);srcs.push(n);n.connect(nl);nl.connect(ng);ng.connect(a);a.connect(sh);sh.connect(l);l.connect(g);
    for(let q=spb;q<len;q+=spb){g.gain.setTargetAtTime(.18,t+q-spb*.3,.012);g.gain.setTargetAtTime(.72,t+q,.018)}g.gain.setTargetAtTime(0,t+len-.03,.01)}
  else{if(md===2){const l=LP(cut*(ac?1.6:1),1.2);O('sawtooth',1,-13).connect(l);O('sawtooth',1,13).connect(l);const s1=G(.7);O('sine',.5).connect(s1);const m=G(.42);l.connect(m);m.connect(g);s1.connect(g)}
    else if(md===3){const c1=O('sine',1),mo=O('sine',p.br>.66?3:p.br>.33?2:1),ix=G(0);ix.gain.setValueAtTime(f*(2+p.br*7)*(ac?1.5:1),t);ix.gain.setTargetAtTime(f*.35,t,.05+p.dc*.12);mo.connect(ix);ix.connect(c1.frequency);c1.connect(g)}
    else{[[1,.7],[2,.5],[3,.28]].forEach(([m,a])=>{const q=G(a);O('sine',m).connect(q);q.connect(g)});const q=G(0);q.gain.setValueAtTime(.5*p.br+.1,t);q.gain.setTargetAtTime(0,t,.022);O('triangle',6).connect(q);q.connect(g)}
    g.gain.setTargetAtTime(md===4?.7:.5,t+.02,len*.4);g.gain.setTargetAtTime(0,t+len*.75,len*.07)}
  if(!lay)subV={gs:[g],srcs,end}}
function sub(off,t,v,ac,lay){
  const leg=!lay&&!!(subV&&subV.end>t+.002);if(!lay)choke(subV,t);
  if(C[SUBI].md)return subMod(off,t,v,ac,lay);
  const p=C[SUBI],f=mf(24+S.root+off),len=.12+p.dc*1.1,d=dst(SUBI,v),lp=ctx.createBiquadFilter(),g=ctx.createGain(),end=t+len+.05,o=osc(d,t,end,S.wave);
  const gl=p.gl>0&&lastF&&leg,gT=t+.02+p.gl*.16,pf=lastF,glide=(fr,mul)=>{if(gl){fr.setValueAtTime(pf*mul,t);fr.exponentialRampToValueAtTime(f*mul,gT)}else fr.setValueAtTime(f*mul,t)};
  glide(o.frequency,1);if(!lay)lastF=f;
  lp.type='lowpass';lp.frequency.value=S.wave==='sine'?20000:Math.min(20000,(120+Math.pow(p.br,2)*7000)*(.75+.35*Math.min(v,1.3))*(ac?1.5:1));
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.85,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+len);
  o.connect(lp);lp.connect(g);g.connect(d);const gs=[g],srcs=[o];
  /* +1 octave layer: makes the sub audible on phones/small speakers */
  if(S.layer){const o2=osc(d,t,end),g2=ctx.createGain();glide(o2.frequency,2);
    g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(.28,t+.008);g2.gain.exponentialRampToValueAtTime(.001,t+len*.9);o2.connect(g2);g2.connect(d);gs.push(g2);srcs.push(o2)}
  if(!lay)subV={gs,srcs,end}
}
/* acid 303. Voz principal en el procesador 'acid' (voz 1 = la capa); acidOld es la reserva para navegadores sin worklet.
   acHold lo pone playStep: 1 si el paso siguiente lleva slide, para no soltar la nota entre medias */
let acV=null,lastAF=0,acHold=0;
function acNode(k){if(!ctx._crOK)return null;const L=M.acN||(M.acN=[]);if(L[k])return L[k];try{const n=new AudioWorkletNode(ctx,'acid',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[1]});n.connect(chs[ACI].in);n._p=k=>n.parameters.get(k);n._t=0;n._e=0;return L[k]=n}catch(e){return null}}
function acid(off,t,v,ac,sl,lay){const n=acNode(lay?1:0);if(!n)return acidOld(off,t,v,ac,sl,lay);const p=C[ACI],f=mf(NBASE[ACI]+S.root+off),spb=60/S.bpm/4,gate=spb*(acHold?1.03:.3+p.dc*.62),leg=sl&&n._e>t-.004,P1=n._p,set=(k,x)=>P1(k).setValueAtTime(x,t);
  /* una nota nueva manda sobre el final de la anterior */P1('gate').cancelScheduledValues(t);
  set('frq',f);set('lvl',v*.95);set('cut',70*Math.pow(70,p.tn));set('res',p.br);set('env',p.gl);set('dec',p.dc);set('wav',S.awave==='square'?1:0);set('ds',p.ds||0);
  if(!leg){set('acc',ac?1:0);set('trg',n._t=(n._t+1)%1e6)}set('gate',1);P1('gate').setValueAtTime(0,t+gate);n._e=t+gate}
function acStop(t){(M.acN||[]).forEach(n=>{if(!n)return;const g=n._p('gate');Object.values({g}).forEach(x=>{x.cancelScheduledValues(t);x.setValueAtTime(0,t)});n._e=0})}
function acidOld(off,t,v,ac,sl,lay){const leg=!lay&&!!(sl&&acV&&acV.end>t-.01&&lastAF);if(!lay)choke(acV,t);
  const p=C[ACI],f=mf(NBASE[ACI]+S.root+off),spb=60/S.bpm/4,gate=spb*(sl?1.02:.35+p.dc*.9),end=t+gate+.08,d=dst(ACI,v),o=osc(d,t,end,S.awave),lp=ctx.createBiquadFilter(),g=ctx.createGain();
  if(leg){o.frequency.setValueAtTime(lastAF,t);o.frequency.exponentialRampToValueAtTime(f,t+.06)}else o.frequency.setValueAtTime(f,t);if(!lay)lastAF=f;
  const base=70*Math.pow(70,p.tn),peak=Math.min(15000,base*(1+p.gl*9*(ac?1.7:1)));lp.type='lowpass';lp.Q.value=1+p.br*19;
  if(leg)lp.frequency.setValueAtTime(base*1.2,t);else{lp.frequency.setValueAtTime(peak,t);lp.frequency.setTargetAtTime(base,t+.003,.025+p.dc*.28*(ac?.6:1))}
  const lvl=.42*(ac?1.3:1);if(leg)g.gain.setValueAtTime(lvl,t);else{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lvl,t+.004)}
  g.gain.setValueAtTime(lvl,t+gate);g.gain.linearRampToValueAtTime(0,t+gate+.03);o.connect(lp);lp.connect(g);g.connect(d);if(!lay)acV={gs:[g],srcs:[o],end}}
/* v3.7 motores de STAB y LEAD. Cada nota se monta con nodos del navegador y sale por out.
   md: 1 FM, 2 supersaw, 3 órgano, 4 piano, 5 pad, 6 ruido · p.tn y p.br son los dos mandos propios de cada motor (nombres en ENGK) · from: nota de la que viene el glide */
const ENGK={1:['Brillo','Relación'],2:['Corte','Desafine'],3:['Tiradores','Percusión'],4:['Brillo','Martillo'],5:['Corte','Desafine'],6:['Frecuencia','Resonancia']};
const ENL=[0,.42,.38,.14,.42,.34,1.1];
const engLen=(md,p)=>md===5?.5+p.dc*3.2:md===4?.35+p.dc*2.2:.1+p.dc*1.4;
const PWC=new WeakMap(),pWave=(x,k,a)=>{let m=PWC.get(x);if(!m)PWC.set(x,m=new Map());if(!m.has(k)){const im=new Float32Array(a.length+1);a.forEach((v,i)=>{im[i+1]=v});m.set(k,x.createPeriodicWave(new Float32Array(a.length+1),im,{disableNormalization:true}))}return m.get(k)};
function eng(md,x,out,t,f,ac,p,keep,from){const len=engLen(md,p),end=t+len+.06,G=v=>{const g=x.createGain();g.gain.value=v;return g},aa=ac?1.3:1,lv=ENL[md]*aa,
    fr=(q,mu)=>{if(from){q.setValueAtTime(from*mu,t);q.exponentialRampToValueAtTime(f*mu,t+.02+p.gl*.14)}else q.setValueAtTime(f*mu,t)},
    O=(ty,mu,det)=>{const o=x.createOscillator();if(typeof ty==='string')o.type=ty;else o.setPeriodicWave(ty);o.detune.value=det||0;fr(o.frequency,mu);o.start(t);o.stop(end);keep(o);return o},
    FL=(ty,q)=>{const l=x.createBiquadFilter();l.type=ty;l.Q.value=q;return l},PN=v=>{if(!x.createStereoPanner)return G(1);const n=x.createStereoPanner();n.pan.value=v;return n},
    EV=(g,a,pk,d,fin)=>{g.setValueAtTime(0,t);g.linearRampToValueAtTime(pk,t+a);g.setTargetAtTime(0,t+a,d);g.setTargetAtTime(0,t+(fin||len)-.04,.012)};
  if(md===1){const R=[.5,1,1.41,2,3,3.5,5,7][Math.min(7,Math.floor(p.br*8))],a=G(0),I=f*R*(.4+p.tn*p.tn*7)*aa;EV(a.gain,.002,lv,len*.32);a.connect(out);
    [-1,1].forEach(sd=>{const c=O('sine',1,sd*3),m=O('sine',R,-sd*2),ix=G(0),pn=PN(sd*.45);ix.gain.setValueAtTime(I,t);ix.gain.setTargetAtTime(I*.12,t,len*.14);m.connect(ix);ix.connect(c.frequency);c.connect(pn);pn.connect(a)})}
  else if(md===2||md===5){const pad=md===5,cut=(pad?180:260)*Math.pow(pad?36:46,p.tn),a=G(0),D=pad?[-1,-.4,.35,1]:[-1,-.62,-.24,0,.21,.65,1],w=(pad?6:8)+p.br*(pad?26:44),ls=[-1,1].map(sd=>{const l=FL('lowpass',pad?1:1.4),pn=PN(sd*.8);
      if(pad){l.frequency.setValueAtTime(cut*.45,t);l.frequency.setTargetAtTime(Math.min(16000,cut*aa*1.3),t,len*.22);l.frequency.setTargetAtTime(cut*.5,t+len*.55,len*.2)}else{l.frequency.setValueAtTime(Math.min(17000,cut*(ac?4:2.8)),t);l.frequency.setTargetAtTime(cut,t+.004,len*.3)}l.connect(pn);pn.connect(a);return l});
    if(pad){const at=Math.min(.45,len*.3);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(lv,t+at);a.gain.setValueAtTime(lv,t+len*.6);a.gain.linearRampToValueAtTime(0,t+len)}else EV(a.gain,.004,lv,len*.38);
    D.forEach((d,k)=>{const o=O('sawtooth',1,d*w),g=G(d?.62:.8);o.connect(g);if(d===0)ls.forEach(l=>g.connect(l));else g.connect(ls[(k&1)])});if(pad){const o=O('triangle',.5),g=G(.6);o.connect(g);g.connect(ls[0]);g.connect(ls[1])}a.connect(out)}
  else if(md===3){const T=p.tn,k=Math.round(T*10),a=G(0),w=pWave(x,'o'+k,[.9,.55+T*.2,T*.55,T*.5,0,T*.32,0,T*.42]);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(lv,t+.004);a.gain.setValueAtTime(lv,t+len*.7);a.gain.setTargetAtTime(0,t+len*.7,len*.07);
    const sh=x.createWaveShaper();sh.curve=dsCurve(1.6);O(w,1,-4).connect(a);O(w,1,4).connect(a);a.connect(sh);sh.connect(out);const c=G(0),n=O('sine',3);c.gain.setValueAtTime(p.br*.9*aa*lv,t);c.gain.setTargetAtTime(0,t,.045);n.connect(c);c.connect(out)}
  else if(md===4){/* piano de house: tres cuerdas algo inarmónicas, brillo que se apaga y golpe de martillo */
    const a=G(0),l=FL('lowpass',.6),b=(900+Math.pow(p.tn,1.5)*9000)*aa,w=pWave(x,'p',[1,.62,.5,.36,.27,.2,.17,.05,.1,.08,.06,.05,.04,.03]);EV(a.gain,.0015,lv,len*.3);l.frequency.setValueAtTime(Math.min(17000,b*2),t);l.frequency.setTargetAtTime(b*.35+f,t,.09+len*.09);
    [-7,0,6].forEach((d,k)=>{const o=O(w,1,d),pn=PN((k-1)*.4),g=G(.5);o.connect(g);g.connect(pn);pn.connect(l)});const m=O('sine',4.02),mg=G(0),m2=O('triangle',9.1),g2=G(0);mg.gain.setValueAtTime((.1+p.br*.7)*lv,t);mg.gain.setTargetAtTime(0,t,.03);g2.gain.setValueAtTime(p.br*.35*lv,t);g2.gain.setTargetAtTime(0,t,.008);m.connect(mg);mg.connect(out);m2.connect(g2);g2.connect(out);l.connect(a);a.connect(out)}
  else{const a=G(0),c=Math.min(15000,f*Math.pow(2,p.tn*5));EV(a.gain,.003,lv*(1+p.br*2.4),len*.3);[-1,1].forEach(sd=>{const n=x.createBufferSource(),b1=FL('bandpass',1+Math.pow(p.br,2)*38),pn=PN(sd*.7);n.buffer=noise;n.loop=true;n.start(t,Math.random()*.9);n.stop(end);keep(n);b1.frequency.setValueAtTime(Math.min(17000,c*(ac?2.4:1.6)),t);b1.frequency.setTargetAtTime(c,t,len*.18);n.connect(b1);b1.connect(pn);pn.connect(a)});a.connect(out)}
  return len}
/* stab: detuned saw minor-7 chord through a plucky LP; pre-rendered per note/setting (8 oscillators live only until cached) */
function stabG(x,out,t,root,ac,p,keep){const iv0=CHRD[p.ct|0][1];if(p.md){const sg=x.createGain();sg.gain.value=.22*Math.sqrt(4/iv0.length);sg.connect(out);iv0.forEach(iv=>eng(p.md,x,sg,t,mf(root+iv),ac,{...p,tn:p.tn,br:p.br,dc:p.dc},keep||(()=>{}),0));return engLen(p.md,p)}
  const len=.1+p.dc*1.4,end=t+len+.08,cut=250*Math.pow(24,p.tn),dt=4+p.br*30;
  /* v3.2: los 4 osciladores desafinados hacia abajo van a la izquierda y los 4 hacia arriba a la derecha (cada lado con su filtro) */
  [-1,1].forEach(sd=>{const lp=x.createBiquadFilter(),g=x.createGain();lp.type='lowpass';lp.Q.value=1.5;lp.frequency.setValueAtTime(Math.min(16000,cut*(ac?3.4:2.4)),t);lp.frequency.setTargetAtTime(cut,t+.004,len*.3);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(ac?.6:.48,t+.005);g.gain.exponentialRampToValueAtTime(.001,t+len);lp.connect(g);
    if(x.createStereoPanner){const pn=x.createStereoPanner();pn.pan.value=sd*.6;g.connect(pn);pn.connect(out)}else g.connect(out);
    iv0.forEach(iv=>{const o=x.createOscillator(),og=x.createGain();o.type='sawtooth';o.frequency.value=mf(root+iv);o.detune.value=sd*dt;og.gain.value=.09;o.connect(og);og.connect(lp);o.start(t);o.stop(end);if(keep)keep(o)})});return len}
const SVC=new Map(),SVQ=new Set();
const sKey=(root,ac,p,sr)=>root+'|'+(ac?1:0)+'|'+p.tn.toFixed(2)+'|'+p.dc.toFixed(2)+'|'+p.br.toFixed(2)+'|'+(p.md|0)+'|'+(p.ct|0)+'|'+sr;
async function stabRender(key,root,ac,p,sr){if(SVQ.has(key))return;SVQ.add(key);try{const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,len=p.md?engLen(p.md,p):.1+p.dc*1.4,x=new OC(2,Math.ceil((len+.1)*sr),sr);
  stabG(x,x.destination,0,root,ac,{tn:p.tn,dc:p.dc,br:p.br,md:p.md,ct:p.ct});const b=await new Promise((res,rej)=>{x.oncomplete=e=>res(e.renderedBuffer);const q=x.startRendering();if(q&&q.then)q.then(res,rej)});
  SVC.set(key,b);if(SVC.size>72)SVC.delete(SVC.keys().next().value)}catch(e){}SVQ.delete(key)}
function stab(off,t,v,ac){const p=Object.assign({},C[STI]),root=NBASE[STI]+S.root+off,sr=ctx.sampleRate,key=sKey(root,ac,p,sr),b=SVC.get(key),d=dst(STI,v*STG);
  if(b){const z=ctx.createBufferSource();z.buffer=b;z.connect(d);reg(d,z);z.start(t);return}
  stabG(ctx,d,t,root,ac,p,o=>reg(d,o));stabRender(key,root,ac,p,sr)}
/* warm the stab cache for every chord the patterns use */
function warmStab(sr){const p0=C[STI],seen=new Set();P.forEach(q=>q.bn.forEach((n,i)=>{if(n<0)return;const L=q.lk[STI+':'+i],p=L?{...p0,...L}:p0, ac=!!q.ac[STI][i],root=NBASE[STI]+S.root+n,k=sKey(root,ac,p,sr);if(!seen.has(k)&&!SVC.has(k)){seen.add(k);stabRender(k,root,ac,p,sr)}}))}
/* lead: dos osciladores desafinados, filtro con envolvente y glide opcional */
let leV=null,lastLF=0;
function lead(off,t,v,ac,lay){const p=C[LEI],leg=!lay&&!!(leV&&leV.end>t-.01&&lastLF&&p.gl>0);if(!lay)choke(leV,t);
  if(p.md){const f=mf(NBASE[LEI]+S.root+off),d=dst(LEI,v*1.1),g=ctx.createGain(),srcs=[],len=eng(p.md,ctx,g,t,f,ac,p,o=>{reg(d,o);srcs.push(o)},leg?lastLF:0);g.connect(d);if(!lay){lastLF=f;leV={gs:[g],srcs,end:t+len+.05}}return}
  const f=mf(NBASE[LEI]+S.root+off),len=.12+p.dc*1.1,end=t+len+.08,d=dst(LEI,v),dt=3+p.br*24,cut=300*Math.pow(40,p.tn),lv=.32*(ac?1.3:1),gs=[];
  /* v3.2: un oscilador a cada lado (cada uno con su filtro y su envolvente) para que el lead tenga anchura */
  const os=[-1,1].map(sd=>{const o=osc(d,t,end,S.lwave),lp=ctx.createBiquadFilter(),g=ctx.createGain();o.detune.value=sd*dt;
    if(leg){o.frequency.setValueAtTime(lastLF,t);o.frequency.exponentialRampToValueAtTime(f,t+.02+p.gl*.14)}else o.frequency.setValueAtTime(f,t);
    lp.type='lowpass';lp.Q.value=2;lp.frequency.setValueAtTime(Math.min(16000,cut*(ac?3:2)),t);lp.frequency.setTargetAtTime(cut,t+.004,len*.35);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lv,t+.006);g.gain.setValueAtTime(lv,t+len*.6);g.gain.exponentialRampToValueAtTime(.001,t+len);
    o.connect(lp);lp.connect(g);if(ctx.createStereoPanner){const pn=ctx.createStereoPanner();pn.pan.value=sd*.5;g.connect(pn);pn.connect(d)}else g.connect(d);gs.push(g);return o});
  if(!lay){lastLF=f;leV={gs,srcs:os,end}}}
/* sample en un canal melódico: Do central del sample = grado 1 con Tono Do. Sub, Acid y Lead cortan la nota anterior; Stab suma */
function smpMel(i,off,t,v,ac,lay){const b=SMP[i],V=M.smV||(M.smV={}),k=i+(lay?'b':'a');if(i!==STI)choke(V[k],t);const z=ctx.createBufferSource(),g=ctx.createGain(),sm=C[i].sm,rate=Math.pow(2,(S.root+off+(sm?sm.st:0))/12),dc=C[i].dc,full=sm&&sm.lp?(z.loop=true,.1+dc*dc*6):b.duration/rate,L=dc<.97?Math.min(full,.06+dc*dc*4):full,gv=v*(ac?1.15:.95);
  z.buffer=b;z.playbackRate.value=rate;g.gain.setValueAtTime(gv,t);if(L<full-.02){g.gain.setValueAtTime(gv,t+L*.6);g.gain.setTargetAtTime(0,t+L*.6,L*.1)}
  z.connect(g);g.connect(chs[i].in);z.onended=()=>{try{g.disconnect()}catch(e){}};z.start(t);z.stop(t+L+.02);V[k]={gs:[g],srcs:[z],end:t+L}}
function mel(i,off,t,v,ac,sl,lay){if(SMP[i])smpMel(i,off,t,v,ac,lay);else if(i===SUBI)sub(off,t,v,ac,lay);else if(i===ACI)acid(off,t,v,ac,sl,lay);else if(i===LEI)lead(off,t,v,ac,lay);else stab(off,t,v,ac);
  if(!lay){const L=C[i];if(L.lo&&L.lv>0)mel(i,off+L.lo,t,v*L.lv,ac,sl,true)}}
/* smooth sidechain: ~3 ms dip, exponential recovery (no clicks) */
function duck(t){const any=C.some(x=>x.solo);if(!S.sc.on||(!S.sc.ghost&&(C[0].mute||(any&&!C[0].solo))))return;
  const dip=(g,a)=>{if(g.cancelAndHoldAtTime)g.cancelAndHoldAtTime(t);else g.cancelScheduledValues(t);g.setTargetAtTime(1-a,t,.001+S.sc.att*.03);g.setTargetAtTime(1,t+.015,(.04+S.sc.rel*.45)/3)};
  C.forEach((p,i)=>{if(p.sc&&i!==0)dip(chs[i].dk.gain,S.sc.amt)});
  if(S.sc.ret>0){const a=S.sc.amt*S.sc.ret;if(M.rDk)dip(M.rDk.gain,a);if(M.dDk)dip(M.dDk.gain,a)}}
function audition(vv){if(!S.aud||!ensure())return;const t=ctx.currentTime+.005;vv=vv||VEL[2];if(S.ch<SUBI)drum(S.ch,t,vv);else mel(S.ch,SC[S.scale][S.subSel],t,vv,vv>1,false)}

/* ---------- sequencer ---------- */
let nextT=0,cur=0,timer=null,queue=[],paused=false,pcur=0;
/* margen de programacion: sube a .6 s mientras se mueve el panel o cambia la ventana (el layout bloquea el hilo y cortaba el audio) */
let LA=.2,laT=0;const bumpLA=()=>{LA=.6;clearTimeout(laT);laT=setTimeout(()=>{LA=.2},700)};
const nextPat=p=>{for(let k=1;k<=NPAT;k++){const j=(p+k)%NPAT;if(S.chainSet[j])return j}return p};
/* ajustes de canal fijados en un paso: se aplican a su hora y duran hasta el siguiente golpe del canal */
function busSet(i,k,v,t){const n=chs[i];if(k==='flt')n.lp.frequency.setTargetAtTime(180*Math.pow(110,v),t,.004);else if(k==='pan'){if(n.pan.pan&&i!==SUBI)n.pan.pan.setTargetAtTime(v,t,.004)}else (k==='vol'?n.vol:k==='rev'?n.rs:n.ds).gain.setTargetAtTime(v,t,.004)}
function busLk(i,L,t){const S0=M.lkS||(M.lkS=[]),was=S0[i];if(!L&&!was)return;let now=null;for(const k of BLK){const on=L&&L[k]!=null;if(on){busSet(i,k,L[k],t);(now||(now={}))[k]=1}else if(was&&was[k])busSet(i,k,C[i][k],t)}S0[i]=now}
function busStop(){if(!M.lkS)return;const t=ctx.currentTime;M.lkS.forEach((w,i)=>{const n=chs[i];[n.lp.frequency,n.vol.gain,n.rs.gain,n.ds.gain,n.pan.pan].forEach(p=>{if(p)p.cancelScheduledValues(t)});applyCh(i)});M.lkS=null}
function playStep(g,t,pi,spb){spb=spb||60/S.bpm/4;const p=P[pi],hum=S.hum||0;let h=0;
  for(let i=0;i<NCH;i++){const c=C[i],st=g%c.len;let note=0;const vl=velAt(p,i,st);if(i>=SUBI)note=p[NK[i]][st];
    let L=p.lk[i+':'+st];if(L&&L.c&&!condOk(L.c,Math.floor(g/c.len)))continue;if(L||vl)busLk(i,L,t);
    if(!vl||Math.random()>c.prob)continue;
    const ac=p.ac[i][st],rt=p.rt[i][st]||1;let t0=t+(p.nd[i][st]||0)*spb/8,v=VEL[vl]*(ac?1.3:1);
    if(hum){t0+=(Math.random()*2-1)*hum*.012;v*=1+(Math.random()*2-1)*hum*.22}
    if(i===ACI){const q=(st+1)%c.len;acHold=rt<2&&p.an[q]>=0&&p.asl[q]?1:0}
    let sv=null;if(L)for(const k of VLK)if(L[k]!=null){(sv||(sv={}))[k]=c[k];c[k]=L[k]}
    for(let r=0;r<rt;r++){const tr=t0+r*spb/rt,vr=v*(r?1-.1*r:1);if(i<SUBI){if(stemCh<0||stemCh===i)drum(i,tr,vr,undefined,false,p.dn[i][st]);if(i===0)duck(tr)}else if(stemCh<0||stemCh===i)mel(i,note,tr,vr,!!ac,i===ACI&&!r&&!!p.asl[st])}
    if(sv)Object.assign(c,sv);h|=1<<i}
  acHold=0;return h}
function sched(g,t){const h=S.playPat>=0?playStep(g,t,S.playPat):0;queue.push({g,t,pp:S.playPat,h,b:S.song.on?Math.floor(g/16)%S.song.len:-1});if(queue.length>96)queue.splice(0,queue.length-96)}
function tick(){const spb=60/S.bpm/4;if(nextT<ctx.currentTime-.05)nextT=ctx.currentTime+.03;
  while(nextT<ctx.currentTime+LA){
    S.playPat=patFor(cur,S.playPat);if(S.song.on&&cur%16===0)lanesAt(Math.floor(cur/16)%S.song.len,nextT);
    sched(cur,nextT+((cur%2)?S.swing*spb*.4:0));nextT+=spb;cur++}}
function patFor(g,pp){if(S.song.on)return S.song.bars[Math.floor(g/16)%S.song.len];if(S.chain){if(g%16===0)return g===0?(S.chainSet[S.pat]?S.pat:nextPat(S.pat)):nextPat(pp);return pp}/* sin cadena, el patrón elegido entra al empezar el compás */return g%16===0||!(pp>=0)?S.pat:pp}
/* audio lanes: bar-synced playback, rate-stretched to tempo */
const LB={a1:null,a2:null,a3:null,a4:null},LN={a1:'',a2:'',a3:'',a4:''},liveSrc=new Set();
function lanesAt(bar,t,x){x=x||ctx;LID.forEach(id=>{const L=S.lanes[id],b=LB[id];if(!b||!L.on[bar])return;const bo=60/L.bpm*4,off=(bar%L.loop)*bo;if(off>=b.duration)return;
  const s=x.createBufferSource();s.buffer=b;s.playbackRate.value=S.bpm/L.bpm;s.connect(M.lg[id]);s.start(t,off);s.stop(t+60/S.bpm*4+.005);if(x===LIVE){liveSrc.add(s);s.onended=()=>liveSrc.delete(s)}})}
function audioWatch(){const c=ctx,t0=c.currentTime,w0=performance.now();setTimeout(()=>{if(ctx!==c||!S.play)return;const dt=(c.currentTime-t0)*1000,dw=performance.now()-w0;if(c.state!=='running'||dt<dw*.5){flash('SIN AUDIO: REVISA SALIDA DE SONIDO');setTimeout(()=>flash(c.state+' · '+c.sampleRate+' Hz'),1700)}},1500)}
/* la primera vez espera (máx. .6 s) a que carguen el limitador y el compresor, para que el primer Play suene igual que los demás y que el WAV */
let startW=false;
function start(){if(!ensure())return;const c1=ctx;if(!c1._rdy&&c1._ld){if(!startW){startW=true;Promise.race([c1._ld,new Promise(r=>setTimeout(r,600))]).then(()=>{c1._rdy=true;if(startW){startW=false;start()}})}return}audioWatch();cur=paused?pcur:0;paused=false;lastF=0;lastAF=0;queue=[];S.pp=S.pat;if(!S.song.on&&!S.chain)S.playPat=S.pat;nextT=ctx.currentTime+.06;S.play=true;if(wk)wk.postMessage(25);else timer=setInterval(tick,25);S.bar=S.song.on?Math.floor(cur/16)%S.song.len:0;tick();kick();upd();if(S.tab==='song')paintSongPH();else if(S.tab==='rit')paintRit()}
function stop(){startW=false;paused=false;if(wk)wk.postMessage(0);clearInterval(timer);timer=null;S.play=false;queue=[];liveSrc.forEach(s=>{try{s.stop()}catch(e){}});liveSrc.clear();if(ctx){busStop();acStop(ctx.currentTime);for(const k in M.smV||{})choke(M.smV[k],ctx.currentTime);if(acV)choke(acV,ctx.currentTime)}if(ctx&&subV)choke(subV,ctx.currentTime);if(ctx&&ctx._pend){ctx._pend=0;setTimeout(()=>{if(!S.play){swapCr();swapLim();swapGlue();swapPerf()}},120)}upd();if(S.tab==='song')paintSongPH();else if(S.tab==='rit')paintRit()}
let wk=null;try{wk=new Worker(URL.createObjectURL(new Blob(['let t=0;onmessage=e=>{clearInterval(t);if(e.data>0)t=setInterval(()=>postMessage(0),e.data)}'],{type:'text/javascript'})));wk.onmessage=()=>{if(S.play&&ctx)tick()}}catch(e){wk=null}

/* ---------- ui loop + meters ---------- */
let mPk=0,mSkip=0,mClip=0;const mpf=new Float32Array(2048);function paintMpk(){const o=$('#mpk');if(!o)return;o.textContent=mPk<1e-4?'-∞':(20*Math.log10(mPk)).toFixed(1);o.classList.toggle('warn',mClip===1);o.classList.toggle('hot',mClip===2);const c=$('#mclip');if(c){c.classList.toggle('warn',mClip===1);c.classList.toggle('hot',mClip===2)}}
/* medidores de salida del módulo Master: pico (con retención de 1,5 s) y RMS reales, leídos después del limitador y del volumen */
let vuP=0,vuR=0,vuH=0,vuHT=0;const vuX=v=>clamp((20*Math.log10(Math.max(v,1e-6))+48)/48,0,1),vuDb=v=>v<4e-3?'-∞':(20*Math.log10(v)).toFixed(1);
const vuSet=(e,v)=>{if(OBS())e.style.clipPath='inset(0 '+((1-v)*100).toFixed(1)+'% 0 0)';else e.style.transform='scaleX('+v.toFixed(3)+')'};
function paintVu(pk,rms){vuP=Math.max(pk,vuP*.8);vuR+=(rms-vuR)*.35;const n=performance.now();if(pk>=vuH){vuH=pk;vuHT=n+1500}else if(n>vuHT)vuH=Math.max(pk,vuH*.9);if(S.tab!=='mst')return;
  vuSet($('#vuPk'),vuX(vuP));vuSet($('#vuRms'),vuX(vuR));$('#vuHold').style.left=(vuX(vuH)*100).toFixed(1)+'%';$('#vuCard').classList.toggle('hot',vuH>=.999);$('#vuPkO').textContent=vuDb(vuH);$('#vuRmsO').textContent=vuDb(vuR)}
let looping=false,lastHv=0,lastLcd=0,lastMt=0,lastEq=0,lastFxL=0;const lv=new Array(NCH+1).fill(0),mb=new Uint8Array(256);
const peak=a=>{a.getByteTimeDomainData(mb);let m=0;for(let i=0;i<256;i++){const x=Math.abs(mb[i]-128);if(x>m)m=x}return m/128};
let pulse=0,glowOn=false,chipsLit=false,glowEl=null,rnLed=[],chipLed=[],mtEl=[],mkEl=[];const fl=new Array(NCH).fill(0),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function loop(){const now=ctx?ctx.currentTime:0;
  while(queue.length&&queue[0].t<=now){const q=queue.shift();S.g=q.g;S.gt=q.t;S.pp=q.pp;if(mrK)mrPut();if(q.b!==S.bar){S.bar=q.b;if(S.tab==='song')paintSongPH();else if(S.tab==='rit')ritPH()}if(!RM&&S.lights){if(q.h&1)pulse=1;for(let i=0;i<NCH;i++)if(q.h>>i&1)fl[i]=1}ph()}
  if(pulse||glowOn){pulse*=.86;if(pulse<.02)pulse=0;glowEl.style.opacity=(pulse*.55).toFixed(2);glowOn=!!pulse}
  let lit=false;for(let i=0;i<NCH;i++){fl[i]*=.8;if(fl[i]<.01)fl[i]=0;if(fl[i])lit=true}
  if(lit||chipsLit){const vis=sT()==='canal',pv=S.tab==='pads';for(let i=0;i<NCH;i++){const o=fl[i].toFixed(2);if(rnLed[i])rnLed[i].style.opacity=o;if(vis&&chipLed[i])chipLed[i].style.opacity=o;if(pv&&padEl[i])padEl[i].style.opacity=o}}chipsLit=lit;
  const tN=performance.now(),hv=tN-lastHv>=32;if(hv){lastHv=tN;if(S.lights||tN-lastLcd>=66){lastLcd=tN;drawLcd()}}
  if(hv&&mixOn()&&ctx&&tN-lastMt>=50){lastMt=tN;for(let i=0;i<=NCH;i++){const pk=peak(i<NCH?chs[i].ana:M.ana);lv[i]=Math.max(pk,lv[i]*.78);const h=Math.min(100,Math.pow(lv[i],.6)*100)/100;if(mtEl[i]&&Math.abs(h-(mtEl[i]._h||0))>.004){mtEl[i]._h=h;mtEl[i].style.transform=i===NCH?'scaleX('+(1-h).toFixed(3)+')':'scaleY('+(OBS()?1-h:h).toFixed(3)+')'}
      const u=mkEl[i];if(u&&OBS()){const k=u._k||0,n=h>=k?h:tN-u._t>1200?Math.max(h,k-.03):k;if(h>=k)u._t=tN;if(Math.abs(n-k)>.003){u._k=n;u.style.bottom=(n*100).toFixed(1)+'%';u.style.opacity=n>.02?1:0;u.classList.toggle('hot',n>.93)}}}
    if(M.ana){M.ana.getFloatTimeDomainData(mpf);let m=0,sq=0;for(let j=0;j<mpf.length;j++){const a=Math.abs(mpf[j]);if(a>m)m=a;sq+=a*a}paintVu(m,Math.sqrt(sq/mpf.length));if(M.limA){M.limA.getFloatTimeDomainData(mpf);let lm=0;for(let j=0;j<1024;j++){const a=Math.abs(mpf[j]);if(a>lm)lm=a}limInLv=Math.max(lm,limInLv*.8);paintLimIn()}
    let pm=0;if(M.pre){M.pre.getFloatTimeDomainData(mpf);for(let j=0;j<mpf.length;j++){const a=Math.abs(mpf[j]);if(a>pm)pm=a}}
    if(m>.001&&performance.now()>mSkip){const cl=Math.max(pm>1?2:pm>.92?1:0,limGR>6?2:limGR>3?1:0);if(m>mPk||cl>mClip){mPk=Math.max(m,mPk);mClip=Math.max(mClip,cl);paintMpk()}}}}
  if(hv&&sT()==='eq'&&ctx&&tN-lastEq>=50){lastEq=tN;drawEq()}
  if(hv&&sT()==='fx'&&ctx&&tN-lastFxL>=50){lastFxL=tN;drawFxLive()}
  if(S.play||(mixOn()&&ctx)||(sT()==='eq'&&ctx)||(sT()==='fx'&&ctx)||(S.lcdv!=='info'&&ctx)||pulse||chipsLit)requestAnimationFrame(loop);else looping=false}
function kick(){if(!looping){looping=true;requestAnimationFrame(loop)}}

/* ---------- views ---------- */
const grid=$('#grid'),rows=[];let pgOff=0;const gs=b=>b.dataset.a!=null?+b.dataset.a:+b.dataset.s+pgOff;
grid.innerHTML=CH.map((c,ch)=>`<div class="trk" id="trk${ch}" style="--c:var(--h${ch})"><div class="rh"><button class="rn" data-i="${ch}"><b class="led"></b>${c[1]}</button><span class="ri" id="ri${ch}"></span><div class="seg ms"><button class="m" data-i="${ch}" aria-label="Mute ${c[0]}">M</button><button class="s" data-i="${ch}" aria-label="Solo ${c[0]}">S</button></div></div>`+
  `<div class="cells">${Array.from({length:16},(_,i)=>`<button class="step${i%4===0?' beat':''}" data-c="${ch}" data-s="${i}" aria-label="${c[0]} paso ${i+1}"><span class="n">${i+1}</span><span class="v"></span><span class="x"></span></button>`).join('')}</div></div>`).join('');
CH.forEach((_,ch)=>rows.push($$('#trk'+ch+' .step')));
const trkEl=CH.map((_,ch)=>$('#trk'+ch)),riEl=CH.map((_,ch)=>$('#ri'+ch)),trM=trkEl.map(t=>t.querySelector('.m')),trS=trkEl.map(t=>t.querySelector('.s')),cN=rows.map(r=>r.map(b=>b.querySelector('.n'))),cV=rows.map(r=>r.map(b=>b.querySelector('.v'))),cX=rows.map(r=>r.map(b=>b.querySelector('.x')));
glowEl=document.createElement('div');glowEl.className='glow';grid.prepend(glowEl);rnLed=$$('.rn .led',grid);
let lpT=0,lpDone=false,paint=null,suppressPaintClick=false;
function stepUnder(e){const t=document.elementFromPoint(e.clientX,e.clientY),b=t&&t.closest('.step');return b&&(grid.contains(b)||tgEl.contains(b))?b:null}
const tgEl=$('#tg');
function paintCell(ch,i,on){const p=P[S.pat],drumCh=ch<SUBI,a=drumCh?p.d[ch]:p[NK[ch]],was=velAt(p,ch,i)>0;if(was===on)return false;
  if(drumCh){if(on)a[i]=2;else{a[i]=0;clrX(p,ch,i)}}
  else if(on){a[i]=SC[S.scale][S.subSel];p[VK[ch]][i]=2}
  else{a[i]=-1;clrX(p,ch,i);if(ch===ACI)p.asl[i]=0}
  updTrk();const vel=velAt(p,ch,i),active=vel>0,k=i-pgOff;if(k<0||k>15)return true;const b=rows[ch][k],ac=active&&p.ac[ch][i],rt=active?p.rt[ch][i]:1,nd=active?p.nd[ch][i]:0;
  b.classList.toggle('on',active);b.classList.toggle('out',i>=C[ch].len);b.classList.toggle('ac',!!ac);b.dataset.v=vel;
  cN[ch][k].textContent=(!drumCh&&active)?NN[(S.root+p[NK[ch]][i])%12]:i+1;cV[ch][k].style.width=vel?vel*28+'%':'0';
  cX[ch][k].textContent=(ac?'!':'')+(rt>1?'⋮':'')+(nd?(nd>0?'›':'‹').repeat(Math.abs(nd)):'')+(active&&ch===ACI&&p.asl[i]?'↗':'');return true}
function paintStep(s,i){if(s.seen.has(i))return;s.seen.add(i);paintCell(s.ch,i,s.on)}
function paintSpan(s,to){const d=Math.sign(to-s.last);if(!d)return;for(let i=s.last+d;d>0?i<=to:i>=to;i+=d)paintStep(s,i);s.last=to}
function beginPaint(s,e,b){if(S.em!=='step'||+b.dataset.c!==s.ch||gs(b)===s.i)return false;
  const dx=Math.abs(e.clientX-s.x),dy=Math.abs(e.clientY-s.y);if(dx<10||dx<dy*1.25)return false;
  clearTimeout(lpT);s.drag=true;s.on=velAt(P[S.pat],s.ch,s.i)===0;s.seen=new Set();setCh(s.ch);snap();
  try{b.parentElement.setPointerCapture(e.pointerId)}catch(err){}
  paintStep(s,s.i);s.last=s.i;paintSpan(s,gs(b));return true}
const bindSteps=E=>{E.addEventListener('pointerdown',e=>{const b=e.target.closest('.step');if(!b||!e.isPrimary||e.button!==0)return;lpDone=false;suppressPaintClick=false;clearTimeout(lpT);
  const s={id:e.pointerId,first:b,ch:+b.dataset.c,i:gs(b),x:e.clientX,y:e.clientY,last:gs(b),drag:false,long:false,on:false,seen:null};paint=s;
  lpT=setTimeout(()=>{if(paint===s&&!s.drag){s.long=true;lpDone=true;if(S.tab==='trk'&&s.first.dataset.a!=null)stpOpen(s.i,true);else cyc(s.ch,s.i)}},420)});
E.addEventListener('pointermove',e=>{const s=paint;if(!s||s.id!==e.pointerId||s.long)return;const b=stepUnder(e);if(!b||+b.dataset.c!==s.ch)return;
  if(!s.drag){beginPaint(s,e,b);return}paintSpan(s,gs(b))});
  ['pointerup','pointercancel','pointerleave'].forEach(ev=>E.addEventListener(ev,e=>finishPaint(e)));E.addEventListener('contextmenu',e=>{if(e.target.closest('.step'))e.preventDefault()})};bindSteps(grid);bindSteps(tgEl);
function finishPaint(e){const s=paint;if(!s||s.id!==e.pointerId)return;clearTimeout(lpT);
  if(s.drag){suppressPaintClick=true;updGrid();renderChips();save();if(s.on)audition();setTimeout(()=>{suppressPaintClick=false},0)}
  paint=null}
grid.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('step')){if(suppressPaintClick){suppressPaintClick=false;return}if(lpDone){lpDone=false;return}haptic();hit(+b.dataset.c,gs(b));return}
  const i=+b.dataset.i;if(b.classList.contains('m'))toggleMS(i,'m');else if(b.classList.contains('s'))toggleMS(i,'s');else if(b.classList.contains('rn'))selectCh(i)});
/* vista Pista (v3.12): un canal en filas de 8 pasos grandes; comparte los gestos de la rejilla */
let tgC=[],tgPh=-1,tgKey='';
function updTrk(){if(S.tab!=='trk')return;const ch=S.ch,c=C[ch],p=P[S.pat],n=c.len>16?32:16,key=ch+'|'+n;
  if(key!==tgKey){tgKey=key;tgPh=-1;tgEl.style.setProperty('--c','var(--h'+ch+')');tgEl.innerHTML=Array.from({length:n},(_,i)=>`<button class="step${i%4===0?' beat':''}" data-c="${ch}" data-a="${i}"><span class="n"></span><span class="nt"></span><span class="x"></span><span class="vb"><i></i></span></button>`).join('');tgC=[...tgEl.children]}
  tgC.forEach((b,i)=>{const v=velAt(p,ch,i),on=v>0,ac=on&&p.ac[ch][i],rt=on?p.rt[ch][i]:1,nd=on?p.nd[ch][i]:0,nt=on?(MEL(ch)?NN[(S.root+p[NK[ch]][i]+120)%12]:p.dn[ch][i]?(p.dn[ch][i]>0?'+':'')+p.dn[ch][i]:''):'';b.className='step'+(i%4===0?' beat':'')+(on?' on':'')+(i>=c.len?' out':'')+(ac?' ac':'')+(i===tgPh?' ph':'')+(p.lk[ch+':'+i]?' lk':'')+(i===stSel?' se':'');b.dataset.v=v;b.children[0].textContent=i+1;b.children[1].textContent=nt;
    b.children[2].textContent=(ac?'!':'')+(rt>1?'×'+rt:'')+(nd?(nd>0?'›':'‹').repeat(Math.abs(nd)):'')+(on&&ch===ACI&&p.asl[i]?'↗':'');const Lc=p.lk[ch+':'+i];if(Lc&&Lc.c)b.children[2].textContent=CONDT[Lc.c];b.lastChild.firstChild.style.width=v?v*33.34+'%':'0';b.setAttribute('aria-label','Paso '+(i+1)+(on?', '+['','flojo','normal','fuerte'][v]+(nt?', '+nt:''):', vacío'));b.setAttribute('aria-pressed',on)});
  $$('#tch button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===ch);b.classList.toggle('has',has(i));b.classList.toggle('mt',C[i].mute)});$('#trkM').setAttribute('aria-pressed',c.mute);$('#trkS').setAttribute('aria-pressed',c.solo);if(stSel>=n||(stSel>=0&&stCh!==ch))stSel=-1;stpPaint()}
function trkPh(){if(S.tab!=='trk')return;const i=(S.play||paused)&&S.pp===S.pat?S.g%C[S.ch].len:-1;if(i===tgPh)return;if(tgC[tgPh])tgC[tgPh].classList.remove('ph');if(tgC[i])tgC[i].classList.add('ph');tgPh=i}
$('#tch').innerHTML=CH.map((c,i)=>`<button type="button" data-i="${i}" style="--c:var(--h${i})">${c[1]}</button>`).join('');
$('#trkM').addEventListener('click',()=>toggleMS(S.ch,'m'));$('#trkS').addEventListener('click',()=>toggleMS(S.ch,'s'));
$('#tch').addEventListener('click',e=>{const b=e.target.closest('button');if(b)selectCh(+b.dataset.i)});
tgEl.addEventListener('click',e=>{const b=e.target.closest('.step');if(!b)return;if(suppressPaintClick){suppressPaintClick=false;return}if(lpDone){lpDone=false;return}hit(S.ch,+b.dataset.a)});
/* editor de paso (v3.16): mantener un paso en Pista lo abre. Con el dedo puesto en el paso, los mandos de Canal solo cambian ese paso */
let stSel=-1,stCh=0,stKey='',mrec=false,mrK=null,mrB=null;
const lkList=ch=>(ch===ACI?KA:ch===STI?KB:ch===LEI?KL:ch===SUBI?KS:KD).filter(([k])=>k!=='drv').concat([['vol','Volumen']],ch===SUBI?[]:[['pan','Panorama']]);
const lkTxt=(k,v)=>k==='pan'?(Math.round(v*50)===0?'C':(v<0?'I':'D')+Math.abs(Math.round(v*50))):Math.round(v*100);
function setLk(ch,st,k,v){const p=P[S.pat],q=ch+':'+st,x={...(p.lk[q]||{})};if(v==null||(k==='c'&&!v))delete x[k];else x[k]=v;if(Object.keys(x).length)p.lk[q]=x;else delete p.lk[q];if((ch<SUBI&&(k==='dc'||k==='tn'))||(ch===STI&&VLK.includes(k)))queueWarm()}
function stpOpen(i,make){const ch=S.ch;snap();if(make&&!velAt(P[S.pat],ch,i)){if(ch<SUBI)P[S.pat].d[ch][i]=2;else{P[S.pat][NK[ch]][i]=SC[S.scale][S.subSel];P[S.pat][VK[ch]][i]=2}renderChips();save()}stSel=i;stCh=ch;stKey='';haptic();updGrid()}
function stpPaint(){const el=$('#stp');el.hidden=stSel<0;if(stSel<0){stKey='';return}const ch=S.ch,i=stSel,p=P[S.pat],L=p.lk[ch+':'+i]||{},on=velAt(p,ch,i),key=ch+'|'+(C[ch].md|0);
  if(key!==stKey){stKey=key;$('#stpK').innerHTML=lkList(ch).map(([k,l])=>{const e=(ch===STI||ch===LEI)&&C[ch].md&&ENGK[C[ch].md];if(e&&k==='tn')l=e[0];if(e&&k==='br')l=e[1];return`<div class="k" data-w="${k}"><label for="lk_${k}">${l} <output></output></label><input id="lk_${k}" data-l="${k}" type="range" min="${k==='pan'?-100:0}" max="100"><button type="button" class="lkx" data-x="${k}" aria-label="Quitar ${l} de este paso">${IC('x')}</button></div>`}).join('')}
  $('#stpT').textContent='Paso '+(i+1)+' · '+CH[ch][1]+(on?'':' · vacío');$$('#stpV button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===on));$('#stpA').setAttribute('aria-pressed',!!p.ac[ch][i]);$('#stpR').textContent='Redoble ×'+p.rt[ch][i];$('#stpS').hidden=ch!==ACI;$('#stpS').setAttribute('aria-pressed',!!p.asl[i]);$('#stpC').value=L.c||0;$('#stpX').disabled=!Object.keys(L).length;
  $$('#stpK .k').forEach(e=>{const k=e.dataset.w,h=L[k]!=null,v=h?L[k]:C[ch][k],inp=e.querySelector('input');e.classList.toggle('on',h);if(document.activeElement!==inp||!histPtr.size)inp.value=Math.round(v*100);e.querySelector('output').textContent=lkTxt(k,v)})}
$('#stpC').innerHTML=COND.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join('');
$('#stpK').addEventListener('input',e=>{const k=e.target.dataset.l;if(!k)return;setLk(S.ch,stSel,k,e.target.value/100);updGrid();save()});
$('#stpK').addEventListener('change',()=>{if(!S.play&&stSel>=0)stpHear()});
/* escucha el paso con sus cambios */
function stpHear(){if(!S.aud||!ensure())return;const p=P[S.pat],ch=S.ch,L=p.lk[ch+':'+stSel]||{},c=C[ch],sv={},vl=velAt(p,ch,stSel);if(!vl)return;for(const k of VLK)if(L[k]!=null){sv[k]=c[k];c[k]=L[k]}const t=ctx.currentTime+.01;busLk(ch,L,t);if(ch<SUBI)drum(ch,t,VEL[vl],undefined,false,p.dn[ch][stSel]);else mel(ch,p[NK[ch]][stSel],t,VEL[vl],!!p.ac[ch][stSel],false);busLk(ch,null,t+.45);Object.assign(c,sv)}
$('#stp').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const p=P[S.pat],ch=S.ch,i=stSel,n=C[ch].len>16?32:16;if(b.dataset.x){snap();setLk(ch,i,b.dataset.x,null)}
  else if(b.id==='stpZ'){stSel=-1;updGrid();return}else if(b.id==='stpP'||b.id==='stpN'){stSel=(i+(b.id==='stpN'?1:n-1))%n;updGrid();return}
  else if(b.id==='stpX'){snap();delete p.lk[ch+':'+i];queueWarm()}
  else if(b.dataset.v){snap();if(ch<SUBI)p.d[ch][i]=+b.dataset.v;else{if(p[NK[ch]][i]<0)p[NK[ch]][i]=SC[S.scale][S.subSel];p[VK[ch]][i]=+b.dataset.v}}
  else if(b.id==='stpA'){snap();p.ac[ch][i]=p.ac[ch][i]?0:1}else if(b.id==='stpR'){snap();p.rt[ch][i]=p.rt[ch][i]%4+1}else if(b.id==='stpS'){snap();p.asl[i]=p.asl[i]?0:1}
  if(!S.play)stpHear();updGrid();renderChips();save()});
$('#stpC').addEventListener('change',e=>{snap();setLk(S.ch,stSel,'c',+e.target.value);updGrid();save()});
/* mandos de Canal desviados al paso que se mantiene pulsado o a la grabación de movimiento */
function lkKnob(k,v){if(k==='drv')return false;const ch=S.ch;if(paint&&paint.long&&S.tab==='trk'&&stSel>=0){setLk(ch,stSel,k,v);updGrid();return true}
  if(!mrec||!S.play)return false;if(!mrB)mrB={ch,k,v:C[ch][k]};C[ch][k]=v;applyCh(ch);mrK={ch,k,v};return true}
function mrPut(){if(!mrK||S.pp!==S.pat)return;const st=S.g%C[mrK.ch].len;setLk(mrK.ch,st,mrK.k,mrK.v);updGrid()}
function mrEnd(){if(!mrB)return;const b=mrB;mrB=mrK=null;C[b.ch][b.k]=b.v;applyCh(b.ch);renderCanal();queueWarm();save()}
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>setTimeout(mrEnd,0),true));document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.k)mrEnd()});
$('#mrB').addEventListener('click',()=>{mrec=!mrec;$('#mrB').setAttribute('aria-pressed',mrec);flash(mrec?(S.play?'MUEVE UN MANDO DE CANAL':'DALE A PLAY Y MUEVE UN MANDO'):'MOVIMIENTO: NO')});
$('#mrX').addEventListener('click',()=>{snap();lkClr(P[S.pat],S.ch);queueWarm();updGrid();save();flash('MOVIMIENTO BORRADO · ↶')});
/* las notas y las herramientas son las mismas en Secuenciador y Pista: se mueven a la vista abierta */
function seqTools(t){const h=$('#t-'+t);h.append($('.nrow'))}
let melSel=ACI;/* último sinte elegido: es el que abre el módulo Synth */
function setCh(ch){if(MEL(ch))melSel=ch;if(S.ch!==ch){const m=MEL(S.ch)!==MEL(ch)||MEL(ch);S.ch=ch;document.documentElement.style.setProperty('--ch','var(--h'+ch+')');renderChips();mixSel();updSteppers();renderCanal();if(m)renderNotes();try{updLcd();if(eqTgt<NCH){eqTgt=ch;eqCol=null;eqBand=0;eqDirty=true;if(sT()==='eq')renderEq()}}catch(e){}}}
const clrX=(p,ch,i)=>{delete p.lk[ch+':'+i];p.ac[ch][i]=0;p.rt[ch][i]=1;p.nd[ch][i]=0;p.dn[ch][i]=0},NDC=[0,1,2,-2,-1];
function haptic(){try{if(navigator.vibrate)navigator.vibrate(8)}catch(e){}}
function hit(ch,i){haptic();setCh(ch);const p=P[S.pat],on=velAt(p,ch,i)>0;
  if(S.em==='sl'&&on){if(ch!==ACI){flash('SLIDE: SOLO ACID');return}snap();p.asl[i]=p.asl[i]?0:1;audition();updGrid();save();return}
  if((S.em==='acc'||S.em==='rt'||S.em==='nd')&&on){snap();if(S.em==='acc')p.ac[ch][i]=p.ac[ch][i]?0:1;else if(S.em==='rt')p.rt[ch][i]=p.rt[ch][i]%4+1;else p.nd[ch][i]=NDC[(NDC.indexOf(p.nd[ch][i])+1)%5];
    audition(p.ac[ch][i]?VEL[2]*1.3:VEL[2]);updGrid();save();return}
  snap();
  if(ch<SUBI){const a=p.d[ch];a[i]=a[i]?0:2;if(a[i])audition();else clrX(p,ch,i)}
  else{const off=SC[S.scale][S.subSel],a=p[NK[ch]];if(a[i]===off){a[i]=-1;clrX(p,ch,i);if(ch===ACI)p.asl[i]=0}else{a[i]=off;p[VK[ch]][i]=2;audition()}}
  updGrid();renderChips();save()}
function cyc(ch,i){setCh(ch);const p=P[S.pat];snap();
  if(ch<SUBI){const a=p.d[ch];if(a[i])a[i]=a[i]%3+1}else if(p[NK[ch]][i]>=0)p[VK[ch]][i]=p[VK[ch]][i]%3+1;
  updGrid();save()}
function updGrid(){const p=P[S.pat],any=C.some(x=>x.solo);document.documentElement.style.setProperty('--ch','var(--h'+S.ch+')');
  rows.forEach((r,ch)=>{const c=C[ch],len=c.len,sub=MEL(ch),tr=trkEl[ch];
    tr.classList.toggle('sel',ch===S.ch);tr.classList.toggle('mt',c.mute||(any&&!c.solo));
    riEl[ch].textContent=[len!==16?len+' PASOS':'',c.prob<1?Math.round(c.prob*100)+'%':''].filter(Boolean).join(' · ');
    trM[ch].setAttribute('aria-pressed',c.mute);trS[ch].setAttribute('aria-pressed',c.solo);
    r.forEach((b,k)=>{const i=k+pgOff,vel=velAt(p,ch,i),on=vel>0,ac=on&&p.ac[ch][i],rt=on?p.rt[ch][i]:1,nd=on?p.nd[ch][i]:0;
      b.classList.toggle('on',on);b.classList.toggle('out',i>=len);b.classList.toggle('ac',!!ac);b.classList.toggle('lk',!!p.lk[ch+':'+i]);
      cN[ch][k].textContent=(sub&&on)?NN[(S.root+p[NK[ch]][i])%12]:i+1;cV[ch][k].style.width=vel?vel*28+'%':'0';b.dataset.v=vel;
      cX[ch][k].textContent=(ac?'!':'')+(rt>1?'⋮':'')+(nd?(nd>0?'›':'‹').repeat(Math.abs(nd)):'')+(on&&ch===ACI&&p.asl[i]?'↗':'')})});
  grid.dataset.em=S.em;updTrk();paintDir();ph()}
const phL=new Array(NCH).fill(-1);
function pause(){const g=S.g||0;stop();pcur=g;paused=true;upd();ph();if(S.tab==='song')paintSongPH()}
function ph(){const same=(S.play||paused)&&S.pp===S.pat;rows.forEach((r,ch)=>{const i0=same?S.g%C[ch].len:-1,idx=i0>=pgOff&&i0<pgOff+16?i0-pgOff:-1;if(idx===phL[ch])return;
    if(phL[ch]>=0)r[phL[ch]].classList.remove('ph');if(idx>=0)r[idx].classList.add('ph');phL[ch]=idx});
  if(S.play&&S.pp!==lastPP){lastPP=S.pp;renderPbar()}trkPh();rollCursor();updLcd()}
let lastPP=-1,fm=0,ft='';
function flash(t){ft=t;fm=performance.now()+1600;updLcd();setTimeout(updLcd,1650)}
const lsEl=$('#lsteps');lsEl.innerHTML=Array.from({length:16},(_,i)=>`<i${i%4===0?' class="b"':''}></i>`).join('');const lsC=[...lsEl.children];let lsLast=-1;
const PLPAUSE='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg><span>Pausa</span>';
const PLPLAY='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg><span>Play</span>',PLSTOP='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg><span>Stop</span>';
const lcdEl=$('#lcd'),l1El=$('#l1'),l2El=$('#l2'),lbEl=$('#lb'),bpEl=$('#bpmv span'),plEl=$('#play'),stEl=$('#stopb'),rdEl=$('#rand'),uc=['','',-1,null,-1];
function updLcd(){paintSrc();if(uc[4]!==S.ch){uc[4]=S.ch;$('#toolCh').textContent=CH[S.ch][1];rdEl.style.setProperty('--c','var(--h'+S.ch+')')}const pl=S.play?S.pp:S.pat,a=`<b>${S.play?'▶':paused?'❚❚':'■'}</b>${CH[S.ch][1]} · ${S.song.on?'♪'+String((S.play?S.bar:0)+1).padStart(2,'0')+'/'+S.song.len+' · ':'PAT '}${pl>=0?PL[pl]:'–'}${S.chain&&!S.song.on?' · CADENA':''}`;if(a!==uc[0]){uc[0]=a;l1El.innerHTML=a}
  const sg=(S.play||paused)&&S.lights?S.g%16:-1;if(sg!==lsLast){if(lsLast>=0)lsC[lsLast].classList.remove('on');if(sg>=0)lsC[sg].classList.add('on');lsLast=sg}
  const b=performance.now()<fm?ft:S.play?`PASO ${String(S.g%16+1).padStart(2,'0')}/16`:paused?'PAUSA':'LISTO';if(b!==uc[1]){uc[1]=b;l2El.textContent=b;lcdEl.classList.remove('fl');if(b===ft&&l2El.scrollWidth>l2El.clientWidth)lcdEl.classList.add('fl')}
  if(uc[2]!==S.bpm){uc[2]=S.bpm;lbEl.textContent=S.bpm;bpEl.textContent=S.bpm}
  const pst=S.play?1:paused?2:0;if(uc[3]!==pst){uc[3]=pst;plEl.setAttribute('aria-pressed',S.play);plEl.innerHTML=S.play?PLPAUSE:PLPLAY;plEl.setAttribute('aria-label',S.play?'Pausa':paused?'Seguir':'Reproducir');stEl.disabled=!pst}}

const has=i=>i<SUBI?P[S.pat].d[i].some(Boolean):P[S.pat][NK[i]].some(x=>x>=0);
let chipEl=null;
function renderChips(){if(!chipEl){$('#chipsCan').innerHTML=CH.map((c,i)=>`<div class="chip" style="--c:var(--h${i})"><button class="nm" data-i="${i}">${c[1]}<i></i><b class="led"></b></button><div class="seg ms"><button class="m" data-i="${i}" aria-label="Mute ${c[0]}">M</button><button class="s" data-i="${i}" aria-label="Solo ${c[0]}">S</button></div></div>`).join('');
    chipLed=$$('#chipsCan .led');chipEl=$$('#chipsCan .chip').map(el=>({nm:el.querySelector('.nm'),m:el.querySelector('.m'),s:el.querySelector('.s')}))}
  chipEl.forEach((e,i)=>{e.nm.classList.toggle('has',has(i));e.nm.setAttribute('aria-pressed',S.ch===i);e.m.setAttribute('aria-pressed',C[i].mute);e.s.setAttribute('aria-pressed',C[i].solo)})}
function toggleMS(i,k){if(k==='m')C[i].mute=!C[i].mute;else C[i].solo=!C[i].solo;applyAll();renderChips();updMixUI();updGrid();save()}
function selectCh(i){setCh(i);renderChips();renderNotes();updGrid();updSteppers();renderCanal();audition()}
const chipClick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;
  if(b.classList.contains('m'))toggleMS(i,'m');else if(b.classList.contains('s'))toggleMS(i,'s');else selectCh(i)};
$('#chipsCan').addEventListener('click',chipClick);

function renderNotes(){const el=$('#notes'),m=melCh();$('.nrow').hidden=!MEL(S.ch);$('#nlab').textContent='NOTA '+CH[m][1];$('#nlab').parentElement.style.setProperty('--c','var(--h'+m+')');
  el.innerHTML=SC[S.scale].map((o,i)=>`<button class="fn" data-i="${i}" aria-pressed="${S.subSel===i}">${nname(NBASE[m]+S.root+o)}</button>`).join('')}
$('#notes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.subSel=+b.dataset.i;setCh(melCh());renderNotes();updGrid();audition()});

let pBank=0,pbPat=-1;
function renderPbar(){if(pbPat!==S.pat){pbPat=S.pat;pBank=S.pat>>2}const us=P.map(p=>!pEmpty(p));
  $('#pts').innerHTML=[...PL].map((l,i)=>`<div class="seg${S.play&&S.pp===i?' pl':''}${us[i]?' us':''}"><button data-i="${i}" aria-pressed="${S.pat===i}" aria-label="Patrón ${l}${us[i]?'':', vacío'}">${l}</button><button class="pc" data-i="${i}" aria-pressed="${!!S.chainSet[i]}" aria-label="Incluir ${l} en la cadena">${IC('link')}</button></div>`).join('');
  $('#pchips').innerHTML=[0,1,2,3].map(k=>{const i=pBank*4+k;return`<button data-i="${i}" aria-pressed="${S.pat===i}" class="${S.play&&S.pp===i?'pl ':''}${S.play&&!S.song.on&&!S.chain&&S.pat===i&&S.pp!==i?'qd ':''}${us[i]?'us':''}" aria-label="Patrón ${PL[i]}${us[i]?'':', vacío'}">${PL[i]}</button>`}).join('')+`<button data-bk="1" aria-label="Banco siguiente (${pBank+1} de 4)">›</button>`;
  $('#chain').setAttribute('aria-pressed',S.chain)}
const selPat=i=>{const q=S.play&&!S.song.on&&!S.chain&&i!==S.pp;S.pat=i;if(q)flash('PATRÓN '+PL[i]+' AL PRÓXIMO COMPÁS');upd();save()};
$('#pchips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.bk){pBank=(pBank+1)%4;renderPbar();return}selPat(+b.dataset.i)});
$('#pts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;
  if(b.classList.contains('pc'))S.chainSet[i]=S.chainSet[i]?0:1;else return selPat(i);upd();save()});
$('#chain').addEventListener('click',()=>{S.chain=!S.chain;upd();save()});
$('#dup').addEventListener('click',()=>{snap();let n=(S.pat+1)%NPAT;for(let k=1;k<NPAT;k++){const j=(S.pat+k)%NPAT;if(pEmpty(P[j])){n=j;break}}/* al primer patrón vacío, para no pisar otro */P[n]=JSON.parse(JSON.stringify(P[S.pat]));S.pat=n;flash('COPIA → '+PL[n]+' · ↶');upd();save()});

function updSteppers(){const c=C[S.ch],big=C[ACI].len>16;$('#lenv').textContent='LEN '+c.len;$('#stepPg').hidden=!big;$('.seqview').hidden=!big;if(!big&&pgOff)setPg(0);$('#prbv').textContent='PROB '+Math.round(c.prob*100)+'%'}
function stepK(k,d){if(k==='bpm'){S.bpm=clamp(S.bpm+d,60,200);applyDelay()}else if(k==='len')C[S.ch].len=clamp(C[S.ch].len+d,1,S.ch===ACI?32:16);
  else C[S.ch].prob=clamp(Math.round(C[S.ch].prob*100+d*5)/100,0,1);updLcd();updSteppers();updGrid();saveSoon()}
function hold(btn,fn){let t,iv;const stop=()=>{clearTimeout(t);clearInterval(iv)};
  btn.addEventListener('pointerdown',e=>{e.preventDefault();fn();stop();t=setTimeout(()=>{iv=setInterval(fn,90)},380)});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>btn.addEventListener(ev,stop));
  btn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}})}
$$('.hd').forEach(b=>hold(b,()=>stepK(b.dataset.k,+b.dataset.d)));
$('#lenv').addEventListener('click',()=>{const c=C[S.ch];c.len=S.ch===ACI&&c.len===16?32:16;updSteppers();updGrid();saveSoon()});
function setPg(n){pgOff=n*16;$$('#stepPg button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pg===n));updGrid()}
$('#stepPg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setPg(+b.dataset.pg)});
$('#prbv').addEventListener('click',()=>{C[S.ch].prob=1;updSteppers();saveSoon()});
let taps=[];$('#bpmv').addEventListener('click',()=>{const n=performance.now();if(taps.length&&n-taps[taps.length-1]>2000)taps=[];taps.push(n);if(taps.length>5)taps.shift();
  if(taps.length>1){S.bpm=clamp(Math.round(60000/((taps[taps.length-1]-taps[0])/(taps.length-1))),60,200);applyDelay();updLcd();saveSoon()}});

$('#play').addEventListener('click',()=>{S.play?pause():start()});
$('#stopb').addEventListener('click',()=>{if(S.play||paused){stop();flash('STOP')}});
const updAud=()=>{const b=$('#aud');b.setAttribute('aria-pressed',S.aud);b.innerHTML=IC('spk1')+(S.aud?' Escucha: sí':' Escucha: no');b.setAttribute('aria-label',S.aud?'Sonar al pulsar: sí':'Sonar al pulsar: no')};
$('#aud').addEventListener('click',()=>{S.aud=!S.aud;updAud();flash(S.aud?'SONAR AL PULSAR: SÍ':'SONAR AL PULSAR: NO');save()});updAud();
$('#clear').addEventListener('click',()=>{snap();flash('BORRADO · ↶');const p=P[S.pat];if(S.ch<SUBI)p.d[S.ch].fill(0);else p[NK[S.ch]].fill(-1);if(S.ch===ACI)p.asl.fill(0);p.dn[S.ch].fill(0);p.ac[S.ch].fill(0);p.rt[S.ch].fill(1);p.nd[S.ch].fill(0);lkClr(p,S.ch);upd();save()});
function mutate(p,sc,RN){const ch=S.ch,mel=ch>=SUBI,n=mel?p[NK[ch]]:p.d[ch],v=mel?p[VK[ch]]:null,pool=ch===ACI?sc.length:5,idx=[];
  while(idx.length<Math.max(2,Math.round(RN*.2)))idx.push(Math.floor(Math.random()*RN));
  idx.forEach(i=>{const on=velAt(p,ch,i)>0,pick=()=>sc[Math.floor(Math.random()*pool)];
    if(mel&&on&&Math.random()<.5)n[i]=pick();
    else if(on){if(mel)n[i]=-1;else n[i]=0;p.ac[ch][i]=0;p.rt[ch][i]=1;p.nd[ch][i]=0;if(ch===ACI)p.asl[i]=0}
    else{const nv=S.tab==='roll'?rollVel:1+Math.floor(Math.random()*3);if(mel){n[i]=pick();v[i]=nv}else n[i]=nv}})}
$('#rand').addEventListener('click',()=>{snap();const p=P[S.pat],sc=SC[S.scale],RN=Math.max(16,C[S.ch].len);
  if(Array.from({length:RN},(_,i)=>velAt(p,S.ch,i)).some(x=>x>0)){mutate(p,sc,RN);flash('MUTADO · ↶');upd();save();return}
  if(S.ch<SUBI){const dens=[.3,.2,.12,.55,.12,.1][S.ch];for(let i=0;i<RN;i++)p.d[S.ch][i]=(Math.random()<dens||(S.ch===0&&i%4===0&&Math.random()<.7))?1+Math.floor(Math.random()*3):0}
  else{const ch=S.ch,dn=ch===ACI?.65:ch===STI?.18:.45,n=p[NK[ch]],v=p[VK[ch]];for(let i=0;i<RN;i++){n[i]=Math.random()<dn?sc[Math.floor(Math.random()*(ch===ACI?sc.length:5))]:-1;v[i]=1+Math.floor(Math.random()*3);if(ch===ACI)p.asl[i]=n[i]>=0&&Math.random()<.2?1:0}if(ch===ACI&&n[0]<0)n[0]=0}
  const ch=S.ch,on=i=>velAt(p,ch,i)>0;p.ac[ch].fill(0);p.rt[ch].fill(1);p.nd[ch].fill(0);
  for(let i=0;i<RN;i++){if(!on(i))continue;if(ch===3&&Math.random()<.12)p.rt[ch][i]=Math.random()<.3?3:2;if((ch===0||ch===1||ch===ACI)&&Math.random()<.18)p.ac[ch][i]=1}
  upd();save()});
/* edit mode, euclid, copy/paste */
const sheet=$('#sheet'),modeB=$('#modeB'),ML={step:'Paso',acc:'Acento',rt:'Redoble',nd:'Nudge',sl:'Slide',prob:'Prob.',euc:'Euclíd.'};
function setSheet(o){sheet.hidden=!o;modeB.setAttribute('aria-expanded',o);if(o)setTools(false)}
/* ---------- HERRAMIENTAS (v4.4): Azar, Borrar, copiar, largo, swing, humanizar y vista. Se queda abierto mientras eliges pista o patrón, para poder encadenar cambios ---------- */
const toolS=$('#toolS'),toolB=$('#toolB');
function setTools(o){if(toolS.hidden===!o)return;toolS.hidden=!o;toolB.setAttribute('aria-expanded',o);if(o)setSheet(false)}
toolB.addEventListener('click',e=>{e.stopPropagation();setTools(toolS.hidden)});$('#toolX').addEventListener('click',()=>{setTools(false);toolB.focus()});
document.addEventListener('click',e=>{if(!toolS.hidden&&!e.target.closest('#toolS,.head,.rn,#tch,#rollCh'))setTools(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!toolS.hidden){setTools(false);toolB.focus()}});
modeB.addEventListener('click',e=>{e.stopPropagation();setSheet(sheet.hidden)});
document.addEventListener('click',e=>{if(!sheet.hidden&&!e.target.closest('#sheet'))setSheet(false)});
$('#emode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.em=b.dataset.m;$$('#emode button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  modeB.textContent='Modo: '+ML[S.em]+' ▾';modeB.setAttribute('aria-pressed',S.em!=='step');if(S.em!=='prob'&&S.em!=='euc')setSheet(false);
  $('#probX').hidden=S.em!=='prob';$('#euc').hidden=S.em!=='euc';$('#modeX').hidden=S.em!=='prob'&&S.em!=='euc';
  flash({step:'TOCAR: PASO',acc:'TOCAR: ACENTO',rt:'TOCAR: REDOBLE',nd:'TOCAR: NUDGE',sl:'TOCAR: SLIDE (ACID)',prob:'PROBABILIDAD DE LA PISTA',euc:'EUCLÍDEO: + / − / ↻'}[S.em]);updGrid()});
let eucK=4,eucR=0;
function euclid(){snap();const p=P[S.pat],ch=S.ch,n=C[ch].len,k=clamp(eucK,0,n);eucK=k;eucR=eucR%n;
  for(let i=0;i<Math.max(16,n);i++){const on=i<n&&k>0&&((((i-eucR)%n+n)%n)*k)%n<k;
    if(ch<SUBI)p.d[ch][i]=on?(p.d[ch][i]||2):0;else{const a=p[NK[ch]];if(on){if(a[i]<0){a[i]=SC[S.scale][S.subSel];p[VK[ch]][i]=2}}else a[i]=-1}
    if(!on)clrX(p,ch,i)}
  $('#eucv').textContent='◎ Euclid '+k;flash('EUCLID '+k+'/'+n+(eucR?' ↻'+eucR:''));updGrid();renderChips();save()}
$('#euc').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.e;
  if(a==='-1')eucK=Math.max(0,eucK-1);else if(a==='1')eucK=Math.min(C[S.ch].len,eucK+1);else if(a==='r')eucR=(eucR+1)%C[S.ch].len;euclid()});
let CB=null;const cl=o=>JSON.parse(JSON.stringify(o));
function rowGet(p,ch){return{v:Array.from({length:NST},(_,i)=>velAt(p,ch,i)),s:MEL(ch)?p[NK[ch]].slice():null,sl:ch===ACI?p.asl.slice():null,ac:p.ac[ch].slice(),rt:p.rt[ch].slice(),nd:p.nd[ch].slice(),dn:p.dn[ch].slice(),lk:Object.keys(p.lk).filter(k=>k.startsWith(ch+':')).map(k=>[k.split(':')[1],{...p.lk[k]}])}}
function rowSet(p,ch,r){const off=SC[S.scale][S.subSel];if(ch<SUBI)p.d[ch]=r.v.slice();else{p[NK[ch]]=r.s?r.s.slice():r.v.map(v=>v?off:-1);p[VK[ch]]=r.v.map(v=>v||2);if(ch===ACI)p.asl=r.sl?r.sl.slice():new Array(NST).fill(0)}
  p.ac[ch]=r.ac.slice();p.rt[ch]=r.rt.slice();p.nd[ch]=r.nd.slice();p.dn[ch]=r.dn?r.dn.slice():new Array(NST).fill(0);lkClr(p,ch);(r.lk||[]).forEach(([k,v])=>{const x={...v};if(ch!==ACI)delete x.ds;p.lk[ch+':'+k]=x})}
$('#cpT').addEventListener('click',()=>{CB={t:'trk',r:rowGet(P[S.pat],S.ch)};$('#paste').disabled=false;flash('PISTA '+CH[S.ch][1]+' COPIADA')});
$('#cpP').addEventListener('click',()=>{CB={t:'pat',p:cl(P[S.pat])};$('#paste').disabled=false;flash('PATRÓN '+PL[S.pat]+' COPIADO')});
$('#paste').addEventListener('click',()=>{if(!CB)return;snap();if(CB.t==='pat')P[S.pat]=fixP(cl(CB.p));else rowSet(P[S.pat],S.ch,CB.r);
  flash('PEGADO EN '+(CB.t==='pat'?'PAT '+PL[S.pat]:CH[S.ch][1])+' · ↶');upd();save()});

/* ---------- tabs ---------- */
const TG={groove:['seq','trk','pads','dir'],synth:['roll'],mixer:['mix'],fx:['fx','eq'],master:['mst'],menu:['rit','song','file','look']},TL={rit:'Ritmos',seq:'Todo',trk:'Pista',pads:'Pads',dir:'Directo',fx:'Efectos',eq:'Ecualizador',song:'Canción',file:'Proyecto',look:'Ajustes'},lastT={groove:'seq',fx:'fx',menu:'song'},TABS=['seq','trk','pads','dir','roll','mix','fx','eq','mst','rit','song','file','look'];
/* v3.0: Mixer, FX, EQ y Master son módulos a pantalla completa; el panel fijo Sonido (Macro y Canal) acompaña a Groove y Synth.
   sT() dice qué vista de sonido está a la vista: decide qué medidores y gráficas se refrescan */
/* v3.13-3.14: en horizontal y en ordenador el panel Sonido queda siempre abierto a un lado; en ordenador, además, el Mixer va debajo del secuenciador */
const LAND=matchMedia('(orientation:landscape) and (max-height:540px) and (min-width:600px)'),WIDE=matchMedia('(min-width:1100px) and (min-height:541px)'),dkO=()=>(S.tab==='mix'?mxO:S.dockOpen)||LAND.matches||WIDE.matches,mixOn=()=>S.tab==='mix'||S.tab==='mst'||(WIDE.matches&&DTAB.includes(S.tab));
[LAND,WIDE].forEach(q=>q.addEventListener&&q.addEventListener('change',()=>showTab(S.tab)));$('#kbdCard').open=WIDE.matches;
/* v4.6: el panel Sonido acompaña también al Mixer (mxO: abierto allí; no se guarda) y tiene la vista EQ ('eqd').
   El ecualizador existe una sola vez (#eqBox): syncDock lo coloca en FX → Ecualizador o en el panel */
const SND=['macro','canal','eqd'],DTAB=['seq','trk','pads','dir','roll'],DKT=[...DTAB,'mix'];let mxO=false;
const setDk=v=>{if(S.tab==='mix')mxO=v;else S.dockOpen=v};
const sT=()=>S.tab==='fx'||S.tab==='eq'?S.tab:DKT.includes(S.tab)&&dkO()?(S.snd==='eqd'?'eq':S.snd):S.tab==='mix'||S.tab==='mst'?'mix':null;
function syncDock(){bumpLA();const vis=DKT.includes(S.tab),eb=$('#eqBox'),eh=$(vis?'#t-eqd':'#t-eq');if(eb.parentNode!==eh)eh.append(eb);const dk=$('#soundDock');dk.hidden=!vis;anaOn(mixOn()||sT()==='eq');if(!vis)return;
  const open=dkO();dk.classList.toggle('open',open);document.documentElement.dataset.dock=open?'open':'closed';$('#sndTog').setAttribute('aria-expanded',open);$('#sndBody').hidden=!open;$('#sndBody').style.maxHeight=S.dockH?Math.min(S.dockH,Math.round(innerHeight*.66))+'px':'';
  SND.forEach(n=>{$('#t-'+n).hidden=!(open&&n===S.snd)});$$('#sndTabs button').forEach(b=>b.setAttribute('aria-pressed',open&&b.dataset.t===S.snd));
  $('#sndCh').textContent=CH[S.ch][1];$('#chipsCan').hidden=S.snd==='macro';
  if(open){if(S.snd==='macro')updMacro();else if(S.snd==='eqd'){if(eqTgt!==S.ch){eqTgt=S.ch;eqCol=null;eqBand=0}eqDirty=true;renderEq();kick()}else{renderCanal();renderKits()}}}
function showTab(t){const snd=SND.includes(t);if(snd){S.snd=t;t=DKT.includes(S.tab)?S.tab:'seq';S.tab=t;setDk(true);saveSoon()}S.tab=t;document.documentElement.dataset.tab=t;$('#modeB').hidden=t!=='seq'&&t!=='trk';$('#toolB').hidden=!DTAB.includes(t);if(!DTAB.includes(t))setTools(false);if(t!=='seq'&&t!=='trk')setSheet(false);else seqTools(t);if(!snd)window.scrollTo(0,0);const g=Object.keys(TG).find(k=>TG[k].includes(t));if(lastT[g])lastT[g]=t;
  $$('#tabs button').forEach(b=>{const active=b.dataset.g===g;b.setAttribute('aria-selected',active);b.tabIndex=active?0:-1;b.setAttribute('aria-controls','t-'+(active?t:TG[b.dataset.g][0]));if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  const sb=$('#subs');sb.hidden=TG[g].length<2;sb.setAttribute('role','tablist');sb.setAttribute('aria-label','Vistas del módulo');sb.innerHTML=TG[g].map(n=>`<button type="button" role="tab" id="subtab-${n}" data-t="${n}" aria-controls="t-${n}" aria-selected="${n===t}" tabindex="${n===t?0:-1}">${TL[n]}</button>`).join('');
  TABS.forEach(n=>{const p=$('#t-'+n);p.hidden=n!==t&&!(n==='mix'&&mixOn()&&t!=='mst');p.setAttribute('role','tabpanel');if(n===t)p.setAttribute('aria-labelledby',TG[g].length>1?'subtab-'+t:'tab-'+g)});syncDock();if(mixOn()){updMixUI();kick()}if(t==='mst')mstG();else if(t==='fx'){FXDEF.forEach(d=>{fxCv[d.id]=null;drawFxG(d.id)});kick()}else if(t==='eq'){eqDirty=true;renderEq();kick()}if(t!=='dir')pfAll();else paintDir();if(t==='pads')renderPads();if(t==='roll')renderRoll();if(t==='trk')tgKey='';if(t==='song')renderSong();if(t==='file')renderSlots();if(t==='rit')paintRit();paintSrc();upd()}
$('#sndTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.snd=b.dataset.t;setDk(true);syncDock();saveSoon()});
$('#sndTog').addEventListener('click',()=>{setDk(!dkO());syncDock();saveSoon()});
/* asa (v4.11): se arrastra desde la barrita o desde la fila de botones de debajo. Un toque en un botón sigue siendo un toque; hasta el fondo cierra el panel, y al abrirlo recupera su altura. Doble toque en la barrita = altura normal */
(()=>{const g=$('#sdGrip'),bd=$('#sndBody'),hd=$('#soundDock .sdh'),dk=$('#soundDock'),MIN=110,CL=80,mx=()=>Math.round(innerHeight*.66);let id=null,y0=0,x0=0,h0=0,h=0,on=false,grip=false,last=0,raf=0,eat=0;
  const lim=v=>clamp(Math.round(v),MIN,mx()),setH=v=>{S.dockH=lim(v);bd.style.maxHeight=S.dockH+'px';saveSoon()},shut=()=>{setDk(false);syncDock();saveSoon()};
  const fits=()=>g.offsetParent!==null;/* en horizontal y en ordenador el panel es fijo */
  dk.addEventListener('pointerdown',e=>{grip=g.contains(e.target);if(id!=null||!fits()||e.button>0||!(grip||hd.contains(e.target)))return;id=e.pointerId;y0=e.clientY;x0=e.clientX;on=false;eat=0;
    if(grip){e.preventDefault();try{dk.setPointerCapture(id)}catch(err){}}});
  dk.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const dy=y0-e.clientY;
    if(!on){if(Math.abs(dy)<(grip?4:9)||Math.abs(dy)<Math.abs(e.clientX-x0))return;on=true;try{dk.setPointerCapture(id)}catch(err){}
      if(dkO())h0=bd.getBoundingClientRect().height;else{if(dy<0){on=false;return}h0=0;setDk(true);syncDock();bd.style.maxHeight='0px'}y0=e.clientY}
    bumpLA();h=clamp(h0+(y0-e.clientY),0,mx());if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(on)bd.style.maxHeight=Math.round(h)+'px'})});
  const end=e=>{if(e.pointerId!==id)return;id=null;cancelAnimationFrame(raf);raf=0;
    if(on){on=false;eat=performance.now()+400;if(h<CL)shut();else setH(h);last=0;return}
    if(!grip||e.type!=='pointerup')return;const n=Date.now();if(!dkO()){setDk(true);syncDock();saveSoon()}else if(n-last<350){last=0;S.dockH=0;bd.style.maxHeight='';saveSoon();return}last=n};
  ['pointerup','pointercancel'].forEach(ev=>dk.addEventListener(ev,end));
  /* el clic que llega al soltar un arrastre no pulsa el botón */
  dk.addEventListener('click',e=>{if(performance.now()<eat&&e.detail){eat=0;e.stopPropagation();e.preventDefault()}},true);
  g.addEventListener('keydown',e=>{if(e.key!=='ArrowUp'&&e.key!=='ArrowDown')return;e.preventDefault();const up=e.key==='ArrowUp';if(!dkO()){if(up){setDk(true);syncDock()}return}const c=bd.getBoundingClientRect().height;if(!up&&c<=MIN+1)return shut();setH(c+(up?32:-32))})})();
function moveTabByKey(e,root){if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const a=[...root.querySelectorAll('[role="tab"]')];if(!a.length)return;let i=a.indexOf(document.activeElement);if(e.key==='Home')i=0;else if(e.key==='End')i=a.length-1;else i=(i+(e.key==='ArrowRight'?1:-1)+a.length)%a.length;e.preventDefault();a[i].click();a[i].focus()}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){const g=b.dataset.g;if(g==='synth'&&!MEL(S.ch))setCh(melSel);showTab(lastT[g]||TG[g][0])}});
$('#subs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)showTab(b.dataset.t)});
$('#tabs').addEventListener('keydown',e=>moveTabByKey(e,e.currentTarget));
$('#subs').addEventListener('keydown',e=>moveTabByKey(e,e.currentTarget));

/* ---------- mixer ---------- */
function drag(el,vert,fn,reset,pad){let last=0,on=false;pad=pad||5;
  const pos=e=>{const r=el.getBoundingClientRect();fn(clamp(vert?1-(e.clientY-r.top-9)/(r.height-18):(e.clientX-r.left-pad)/(r.width-2*pad),0,1))};
  el.addEventListener('pointerdown',e=>{e.preventDefault();const n=Date.now();if(n-last<300){last=0;reset();return}last=n;on=true;el.setPointerCapture(e.pointerId);pos(e)});
  el.addEventListener('pointermove',e=>{if(on)pos(e)});const off=()=>{on=false};el.addEventListener('pointerup',off);el.addEventListener('pointercancel',off)}
const toDb=v=>v<.001?'-∞ dB':(20*Math.log10(v)>-.05?'0.0':(20*Math.log10(v)).toFixed(1))+' dB';
const DBT=[[1,'0'],[.708,'-3'],[.5,'-6'],[.25,'-12'],[0,'-∞']].map(([v,l])=>`<span${v===1?' class="z"':''} style="bottom:${v*100}%">${l}</span>`).join('');
const DBH=[[1,'0'],[.708,'-3'],[.5,'-6'],[.25,'-12'],[0,'-∞']].map(([v,l])=>`<span${v===1?' class="z"':''} style="left:calc(9px + (100% - 18px) * ${v})">${l}</span>`).join('');
function buildMix(){let h='',hm='';
  for(let i=0;i<=NCH;i++){const ms=i===NCH,nm=ms?'MST':CH[i][1];if(i===0)h+='<div class="mg" style="--bc:var(--bcd)"><div class="mgt">Baterías</div><div class="mgr" style="--n:6">';if(i===SUBI)h+='</div></div><div class="mg" style="--bc:var(--bcs)"><div class="mgt">Sintes</div><div class="mgr" style="--n:4">';
    if(ms){hm=`<button type="button" class="mname" id="mstTog" aria-expanded="false" aria-controls="mixMstFx" aria-label="Master: mostrar u ocultar sus ajustes"><span class="mchev" aria-hidden="true"></span><b>MASTER</b><i id="mclip" title="Saturación del master"></i></button><div class="fwh"><div class="fad" id="fad${i}"><div class="cap" id="cap${i}"></div></div><div class="meter" aria-hidden="true"><i id="mt${i}"></i></div><div class="dbh" aria-hidden="true">${DBH}</div></div><div class="lcdm"><div class="lr"><small>NIVEL</small><span class="fv" id="fv${i}"></span></div><div class="lr"><small>PICO</small><output class="pkv" id="mpk" title="Último pico del master (dBFS). Naranja: empieza a saturar. Rojo: distorsiona">-∞</output><button type="button" id="mpkR" aria-label="Reiniciar pico" title="Reiniciar pico">↺</button></div></div>`;continue}
    h+=`<div class="mc" id="mc${i}" style="--c:${ms?'var(--fg)':'var(--h'+i+')'}"><div class="fw"><div class="fad" id="fad${i}"><div class="cap" id="cap${i}"></div></div><div class="meter" aria-hidden="true"><i id="mt${i}"></i><u></u></div><div class="dbs" aria-hidden="true">${DBT}</div></div><span class="fv" id="fv${i}"></span>`+
    (ms?`<div class="pn pkl" id="pn${i}">PICO</div>`:`<div class="pn" id="pn${i}"><b id="pb${i}"></b></div>`)+
    (ms?`<div class="seg ms pks"><output class="pkv" id="mpk" title="Último pico del master (dBFS). Naranja: empieza a saturar. Rojo: distorsiona">-∞</output><button type="button" id="mpkR" aria-label="Reiniciar pico" title="Reiniciar pico">↺</button></div>`:`<div class="seg ms"><button class="m" data-i="${i}" aria-pressed="false" aria-label="Mute ${CH[i][0]}">M</button><button class="s" data-i="${i}" aria-pressed="false" aria-label="Solo ${CH[i][0]}">S</button></div>`)+
    `<button class="nm2" data-i="${i}">${nm}</button></div>`}
  $('#mix').innerHTML=h+'</div></div>';$('#mixMst').innerHTML=hm;syncMstTog();paintMpk();mtEl=[];mkEl=[];for(let i=0;i<=NCH;i++){mtEl.push($('#mt'+i));mkEl.push($('#mt'+i)?.nextElementSibling)}
  for(let i=0;i<=NCH;i++){
    drag($('#fad'+i),i<NCH,v=>{if(i<NCH){C[i].vol=v;applyCh(i)}else{S.mvol=v;applyMaster()}updMixUI();saveSoon()},()=>{if(i<NCH){C[i].vol=.8;applyCh(i)}else{S.mvol=1;applyMaster()}updMixUI();saveSoon()},9);
    if(i<NCH)drag($('#pn'+i),false,v=>{C[i].pan=v*2-1;applyCh(i);updMixUI();saveSoon()},()=>{C[i].pan=0;applyCh(i);updMixUI();saveSoon()})}}
const mixClick=e=>{if(e.target.closest('#mstEq')){eqTgt=NCH;eqCol=null;eqBand=0;showTab('eq');return}if(e.target.closest('#limTog')){limOpen=!limOpen;$('#limBody').hidden=!limOpen;$('#limTog').setAttribute('aria-expanded',String(limOpen));return}if(e.target.closest('#mstTog')){const p=$('#mixMstFx');p.hidden=!p.hidden;syncMstTog();mstG();return}if(e.target.closest('#mpkR')){mPk=0;mClip=0;mSkip=performance.now()+150;paintMpk();return}const b=e.target.closest('button');if(!b||b.tabIndex<0)return;const i=+b.dataset.i;
  if(b.classList.contains('m'))toggleMS(i,'m');else if(b.classList.contains('s'))toggleMS(i,'s');
  else if(b.classList.contains('nm2')){setCh(i);if(S.snd==='macro')S.snd='canal';setDk(true);syncDock();saveSoon();mixSee(i)}};
/* marca el canal elegido y, en el móvil de pie, sube la página lo justo para que su grupo se vea encima del panel */
const mixSel=()=>$$('#mix .mc').forEach((m,i)=>{m.classList.toggle('sel',i===S.ch);m.querySelector('.nm2').setAttribute('aria-pressed',i===S.ch)});
function mixSee(i){if(S.tab!=='mix'||LAND.matches||WIDE.matches)return;const r=$('#mc'+i).closest('.mg').getBoundingClientRect(),d=$('#soundDock').getBoundingClientRect().top-6,t=$('.head').getBoundingClientRect(),h=getComputedStyle($('.head')).position==='sticky'?t.bottom:0;
  if(r.bottom>d)scrollBy(0,r.bottom-d);else if(r.top<h)scrollBy(0,r.top-h-6)}
$('#t-mix').addEventListener('click',mixClick);$('#t-mst').addEventListener('click',mixClick);
function updMixUI(){updDock();mixSel();
  for(let i=0;i<=NCH;i++){const v=i<NCH?C[i].vol:S.mvol,cap=$('#cap'+i);if(!cap)return;
    if(i<NCH)cap.style.bottom=`calc((100% - 18px) * ${v})`;else cap.style.left=`calc((100% - 18px) * ${v})`;$('#fv'+i).textContent=toDb(v);
    if(i<NCH){$('#pb'+i).style.left=`calc((100% - 10px) * ${(C[i].pan+1)/2})`;
      const any=C.some(x=>x.solo);$('#mc'+i).classList.toggle('mt',C[i].mute||(any&&!C[i].solo));
      const m=$('#mc'+i+' .m'),s=$('#mc'+i+' .s');m.setAttribute('aria-pressed',C[i].mute);s.setAttribute('aria-pressed',C[i].solo)}}}


/* ---------- dock Directo: volumen, M/S y macros siempre a mano ---------- */
let dockOK=false;
/* doble toque para resetear: solo cuenta toques cortos y quietos sobre el MISMO control (un arrastre nunca cuenta) */
function dblTap(root,sel,fn){let down=null,prev=null;
  root.addEventListener('pointerdown',e=>{const el=e.target.closest(sel);down=el?{el,x:e.clientX,y:e.clientY,t:Date.now()}:null});
  root.addEventListener('pointerup',e=>{if(!down)return;const d=down;down=null;const n=Date.now();if(Math.abs(e.clientX-d.x)>6||Math.abs(e.clientY-d.y)>6||n-d.t>300){prev=null;return}
    if(prev&&prev.el===d.el&&n-prev.t<400){prev=null;fn(d.el)}else prev={el:d.el,t:n}});
  root.addEventListener('pointercancel',()=>{down=null;prev=null})}
const DKM=[['dj','DJ'],['rev:mix','Reverb'],['dly:mix','Delay'],['ms:mdrive','Drive'],['sc:amt','Sidechain'],['ms:mvol','Master']];
function buildDock(){
  $('#dkM').innerHTML='<button type="button" class="dkh" id="dkH"><span>Macros</span><i aria-hidden="true"></i></button>'+DKM.map(([k,l])=>{const dj=k==='dj';return`<div class="k"><label for="dm_${k.replace(':','_')}">${l} <output id="do_${k.replace(':','_')}"></output></label><input id="dm_${k.replace(':','_')}" data-m="${k}" type="range" min="${dj?-100:0}" max="${dj?100:1000}" value="0"></div>`}).join('');
  const dkFold=()=>{const f=S.mfold!==false;$('#dkM').classList.toggle('fold',f);$('#dkH').setAttribute('aria-expanded',!f)};dkFold();$('#dkH').addEventListener('click',()=>{S.mfold=S.mfold===false;dkFold();saveSoon()});
  $('#dkM').addEventListener('input',e=>{const el=e.target,k=el.dataset.m;if(!k)return;if(k==='dj'){djSet(el.value/100);$('#do_dj').textContent=djOut(S.mhp>0?S.mhp/DJHP:S.mcut<1?(S.mcut-1)/.75:0)}else{const[id,key]=k.split(':');setFxVal(id,key,el.value/1000)}});
  dblTap($('#dkM'),'input[type=range]',el=>{const k=el.dataset.m;if(!k)return;if(k==='dj'){el.value=0;djSet(0);$('#do_dj').textContent=djOut(0)}else{const[id,key]=k.split(':');setFxVal(id,key,fxDef(id,key))}});
  dockOK=true;updDock()}
function updDock(){if(!dockOK)return;
  DKM.forEach(([k])=>{const id=k.replace(':','_'),inp=$('#dm_'+id),out=$('#do_'+id);if(!inp||document.activeElement===inp&&k!=='dj'&&false)return;
    if(k==='dj'){const v=S.mhp>0?S.mhp/DJHP:S.mcut<1?(S.mcut-1)/.75:0;if(document.activeElement!==inp)inp.value=Math.round(v*100);out.textContent=djOut(v)}
    else{const[a,b]=k.split(':'),v=fxObj(a)[b];if(document.activeElement!==inp)inp.value=Math.round(v*1000);out.textContent=FXI[a].k.find(x=>x[0]===b)[2](v)}})}
/* ---------- knobs: channel + fx ---------- */
const K={};
const kn=(k,l,v)=>`<div class="k"><label for="k_${k}">${l} <output id="o_${k}">${Math.round(v*100)}</output></label><input id="k_${k}" data-k="${k}" type="range" min="0" max="100" value="${Math.round(v*100)}"></div>`;
['dc','tn','br','gl','ds','flt','drv','rev','dly'].forEach(n=>{K['c_'+n]=v=>{if(lkKnob(n,v))return;C[S.ch][n]=v;applyCh(S.ch);if(((n==='dc'||n==='tn')&&S.ch<SUBI)||S.ch===STI)queueWarm()}});
const KA=[['tn','Corte'],['br','Resonancia'],['gl','Envolvente'],['dc','Caída'],['ds','Distorsión'],['flt','Filtro'],['drv','Drive'],['rev','Reverb'],['dly','Delay']];
const KB=[['tn','Brillo'],['dc','Caída'],['br','Desafine'],['flt','Filtro'],['drv','Drive'],['rev','Reverb'],['dly','Delay']];
const KD=[['dc','Caída'],['tn','Tono'],['flt','Filtro'],['drv','Drive'],['rev','Reverb'],['dly','Delay']];
const KL=[['tn','Corte'],['br','Ancho'],['gl','Glide'],['dc','Largo'],['flt','Filtro'],['drv','Drive'],['rev','Reverb'],['dly','Delay']];
const KS=[['dc','Largo'],['br','Brillo'],['gl','Glide'],['flt','Filtro'],['drv','Drive'],['rev','Reverb'],['dly','Delay']];
/* kits de sonido (6 baterías) y presets melódicos: solo mueven los mandos de Canal */
const KITS=[['Original',[[.5,.5,1,0,0,0],[.5,.5,1,0,.2,0],[.5,.5,1,0,.3,0],[.5,.5,1,0,0,0],[.5,.5,1,0,.15,.3],[.5,.5,1,0,0,0]]],
  ['808',[[.85,.3,1,.15,0,0],[.45,.45,1,.1,.2,0],[.5,.5,1,.05,.3,0],[.25,.6,1,0,0,0],[.5,.6,1,0,.1,.1],[.7,.35,1,.1,0,0]]],
  ['909',[[.5,.5,1,.35,0,0],[.4,.6,1,.2,.15,0],[.4,.55,1,.15,.25,0],[.2,.7,1,0,0,0],[.45,.65,1,0,.1,.1],[.5,.5,1,.15,0,0]]],
  ['Lo-fi',[[.45,.4,.6,.3,0,0],[.5,.4,.5,.3,.25,0],[.5,.4,.5,.25,.3,.1],[.3,.4,.45,.2,0,0],[.5,.35,.45,.2,.15,.2],[.55,.35,.55,.25,.1,0]]],
  ['Seco',[[.22,.5,1,.1,0,0],[.2,.55,1,.1,0,0],[.2,.5,1,.05,.05,0],[.12,.6,1,0,0,0],[.25,.6,1,0,0,0],[.25,.5,1,.05,0,0]]],
  ['Techno',[[.6,.45,1,.55,0,0],[.35,.65,1,.3,.1,0],[.35,.6,1,.25,.2,.1],[.15,.8,1,.1,0,0],[.4,.75,1,.15,.1,.2],[.45,.55,1,.3,0,0]]],
  /* v3.3: el 7.º valor es el modelo de sonido (md) */
  ['Hard',[[.45,.5,1,.45,0,0,1],[.3,.6,1,.35,.1,0],[.35,.55,1,.3,.2,0],[.12,.85,1,.15,0,0,1],[.35,.8,1,.2,.1,.1,1],[.4,.5,1,.35,0,0]]],
  ['Industrial',[[.55,.4,.8,.7,.1,0,1],[.5,.4,.7,.6,.3,0],[.5,.4,.7,.5,.4,.1],[.2,.6,.8,.4,0,0],[.5,.55,.8,.4,.2,.2],[.5,.6,.9,.5,.2,.1,1]]],
  ['Minimal',[[.3,.55,1,.1,0,0],[.3,.6,1,.05,.1,0,1],[.25,.6,1,0,.15,0],[.1,.75,1,0,0,0,1],[.25,.7,1,0,.05,.15,1],[.3,.6,1,0,.1,.2,1]]],
  ['Dub',[[.7,.4,1,.2,0,0,2],[.4,.5,.8,.1,.45,.3,1],[.45,.45,.8,.1,.5,.35],[.15,.6,.8,0,.1,.25],[.45,.6,.8,0,.3,.4],[.6,.4,.9,.1,.4,.4]]],
  /* v3.8 kits con los modelos nuevos */
  ['Techno duro',[[.5,.52,1,.2,0,0,1],[.4,.6,1,.3,.05,0,2],[.6,.45,1,.1,.25,0,1],[.25,.6,1,.05,0,0,2],[.5,.5,1,.1,.05,0,2],[.4,.7,1,.4,.15,0,2]]],
  ['Bodega',[[.6,.48,1,.1,0,0,3],[.45,.45,.9,.05,.3,.3,1],[.7,.4,.8,.05,.45,.2,1],[.3,.5,1,0,0,0,1],[.55,.45,1,0,.15,0,1],[.55,.5,1,.1,.2,0,2]]],
  ['Acid',[[.35,.55,1,.25,0,0,0],[.45,.55,1,.1,.1,0,3],[.4,.55,1,.05,.1,0,2],[.4,.5,1,.05,0,0,0],[.3,.6,1,.1,0,0,1],[.5,.5,1,.05,0,.1,1]]],
  ['Lento',[[.6,.42,1,.05,0,0,2],[.6,.35,.85,.05,.3,0,0],[.7,.4,.75,0,.5,.3,1],[.5,.5,1,0,.05,0,3],[.6,.45,.9,0,.2,0,1],[.4,.4,1,0,.3,.35,4]]],
  ['House',[[.5,.5,1,.05,0,0,5],[.4,.55,1,0,.1,0,3],[.45,.5,1,0,.15,0,0],[.45,.5,1,0,.05,0,3],[.6,.55,1,0,.05,0,0],[.5,.5,1,0,.1,0,3]]]];
const KP=['dc','tn','flt','drv','rev','dly'];
/* v3.8 biblioteca: sonidos por instrumento (posición = canal) y estilo. Cada uno: [nombre, estilos (D duro, A acid, L lento, H house), ajustes].
   Baterías: [modelo, caída, tono, filtro, drive, reverb, delay]. Sintes: objeto con las claves del canal; w = onda */
const STY=[['*','Todos'],['D','Duro'],['A','Acid'],['L','Lento'],['H','House'],['F','★ Favoritos']];
const LIB=[
 [['Redondo','AH',[0,.5,.5,1,0,0,0]],['Martillo','D',[1,.5,.52,1,.2,0,0]],['Pistón','DA',[1,.35,.6,1,.35,0,0]],['Bodega','DL',[3,.6,.48,1,.1,0,0]],['Rumble hondo','DL',[3,.8,.35,.8,.25,0,0]],['Gabber','D',[4,.65,.6,1,.5,0,0]],['Roto','D',[4,.45,.45,.85,.25,.05,0]],['Sub largo','L',[2,.6,.45,1,0,0,0]],['Terremoto','DL',[2,.8,.35,1,.3,0,0]],['Chicago','HA',[5,.5,.5,1,.08,0,0]],['Garage','H',[5,.35,.6,1,0,0,0]],['Seco','AH',[0,.25,.55,1,.1,0,0]]],
 [['Clásica','ALH',[0,.5,.5,1,0,.15,0]],['Latigazo','D',[2,.4,.6,1,.3,.05,0]],['Chapa','D',[2,.55,.75,1,.45,.1,0]],['Aro','LH',[1,.5,.5,1,0,.15,.1]],['Aro con eco','L',[1,.45,.45,.9,.05,.3,.45]],['909 fina','AH',[3,.45,.55,1,.05,.1,0]],['Corta','H',[3,.2,.6,1,0,0,0]],['Hueca','L',[0,.7,.3,.8,.1,.35,0]],['Trueno','D',[2,.85,.3,.8,.5,.4,0]]],
 [['Clap','AH',[0,.5,.5,1,0,.15,0]],['Almacén','DL',[1,.6,.45,1,.1,.3,0]],['Palmas secas','HA',[2,.4,.55,1,0,0,0]],['Clap roto','D',[0,.45,.5,1,.5,.1,0]],['Eco lejano','L',[1,.7,.4,.75,0,.55,.35]],['Clap agudo','AH',[2,.5,.8,1,.05,.1,0]],['Multitud','D',[1,.8,.6,1,.25,.2,0]],['Suave','LH',[0,.35,.4,.8,0,.1,0]]],
 [['Metal','DAH',[0,.4,.5,1,0,0,0]],['Aguja','D',[2,.25,.6,1,.05,0,0]],['Ruido corto','AL',[1,.3,.5,1,0,0,0]],['Shaker','LH',[3,.5,.5,1,0,.05,0]],['Shaker rápido','DH',[3,.25,.65,1,.05,0,0]],['Cascabel','A',[0,.6,.8,1,0,.05,.1]],['Sucio','D',[0,.35,.45,1,.4,0,0]],['Seda','L',[1,.55,.35,.85,0,.15,0]]],
 [['Abierto','DAH',[0,.5,.5,1,0,0,0]],['Aire','L',[1,.55,.45,1,0,.15,0]],['Ride','DL',[2,.5,.5,1,0,.05,0]],['Ride duro','D',[2,.7,.55,1,.3,0,0]],['Crash','D',[3,.6,.5,1,.05,.1,0]],['House abierto','H',[0,.6,.55,1,0,.05,0]],['Corte','A',[1,.25,.6,1,.1,0,0]],['Plato oscuro','L',[3,.8,.3,.8,0,.3,0]]],
 [['Tom','A',[0,.5,.5,1,0,0,0]],['Tambor grave','DL',[2,.55,.5,1,.1,.1,0]],['Golpe industrial','D',[2,.4,.7,1,.5,.15,0]],['Cencerro','AH',[1,.5,.5,1,0,0,0]],['Conga','H',[3,.5,.5,1,0,.1,0]],['Conga aguda','HL',[3,.4,.75,1,0,.1,.15]],['Clave','HL',[4,.5,.5,1,0,.15,0]],['Gota','L',[4,.4,.3,1,0,.35,.4]],['Tribal','D',[0,.45,.65,1,.25,.15,0]]],
 [['Sub sine','LH',{md:0,w:'sine',dc:.6,br:.2,gl:0,flt:1,drv:0}],['Saw sucio','D',{md:0,w:'sawtooth',dc:.5,br:.6,gl:0,flt:.6,drv:.35}],['Pluck','H',{md:0,w:'triangle',dc:.25,br:.5,gl:0,flt:1,drv:.1}],['808 largo','L',{md:0,w:'sine',dc:.9,br:.15,gl:.4,flt:1,drv:.2}],['Glide','A',{md:0,w:'square',dc:.55,br:.4,gl:.8,flt:.7,drv:.2}],['Golpe','D',{md:0,w:'square',dc:.2,br:.6,gl:0,flt:.8,drv:.3}],['Rumble','D',{md:1,dc:.45,br:.3,gl:0,flt:1,drv:.1}],['Rumble largo','DL',{md:1,dc:.85,br:.2,gl:0,flt:1,drv:.25}],['Reese','D',{md:2,dc:.6,br:.45,gl:.2,flt:1,drv:.2}],['Reese hondo','L',{md:2,dc:.9,br:.2,gl:.4,flt:1,drv:.05}],['Cuerda FM','A',{md:3,dc:.3,br:.5,gl:0,flt:1,drv:.1}],['Metal FM','D',{md:3,dc:.4,br:.85,gl:0,flt:1,drv:.35}],['Órgano house','H',{md:4,dc:.3,br:.6,gl:0,flt:1,drv:0}],['Órgano largo','HL',{md:4,dc:.6,br:.3,gl:0,flt:1,drv:.1}]],
 [['Clásico','A',{w:'sawtooth',tn:.4,br:.7,gl:.55,dc:.35,ds:.2,flt:1,drv:0}],['Squelch','A',{w:'square',tn:.35,br:.85,gl:.7,dc:.25,ds:.25,flt:1,drv:0}],['Suave','LH',{w:'sawtooth',tn:.5,br:.35,gl:.3,dc:.5,ds:0,flt:1,drv:0}],['Duro','D',{w:'sawtooth',tn:.45,br:.6,gl:.75,dc:.25,ds:.7,flt:1,drv:.1}],['Chillón','DA',{w:'square',tn:.55,br:.95,gl:.85,dc:.3,ds:.45,flt:1,drv:0}],['Burbuja','LA',{w:'sawtooth',tn:.25,br:.9,gl:.6,dc:.15,ds:.05,flt:1,drv:0}],['Oscuro','L',{w:'sawtooth',tn:.25,br:.5,gl:.35,dc:.6,ds:.3,flt:.8,drv:0}],['Sierra eléctrica','D',{w:'sawtooth',tn:.6,br:.8,gl:.9,dc:.45,ds:1,flt:1,drv:.2}],['Goma','AH',{w:'square',tn:.3,br:.6,gl:.45,dc:.2,ds:.1,flt:1,drv:0}],['Hipnótico','L',{w:'square',tn:.4,br:.75,gl:.2,dc:.7,ds:.15,flt:1,drv:0,dly:.35}],['Láser','D',{w:'sawtooth',tn:.3,br:1,gl:1,dc:.1,ds:.5,flt:1,drv:0}]],
 [['Rave','D',{md:0,ct:0,tn:.6,dc:.35,br:.4,flt:1,drv:.1,rev:.3,dly:.25}],['Seco corto','DH',{md:0,ct:0,tn:.5,dc:.15,br:.2,rev:.1,dly:0}],['Pad largo','L',{md:0,ct:0,tn:.35,dc:.9,br:.5,rev:.5,dly:.2}],['Dub','L',{md:0,ct:1,tn:.4,dc:.5,br:.3,rev:.3,dly:.4}],['Techno','D',{md:0,ct:1,tn:.55,dc:.2,br:.6,flt:1,drv:.3,rev:.25,dly:.3}],['Frío','L',{md:0,ct:5,tn:.75,dc:.45,br:.15,flt:1,drv:0,rev:.4,dly:.2}],['Detroit','LH',{md:0,ct:4,tn:.45,dc:.6,br:.5,flt:1,drv:.1,rev:.45,dly:.35}],['Piano house','H',{md:4,ct:0,tn:.6,dc:.4,br:.4,flt:1,drv:0,rev:.15,dly:0}],['Piano mayor','H',{md:4,ct:3,tn:.7,dc:.5,br:.5,flt:1,drv:0,rev:.2,dly:.1}],['Órgano','H',{md:3,ct:1,tn:.5,dc:.25,br:.6,flt:1,drv:0,rev:.15,dly:0}],['Campana FM','AL',{md:1,ct:5,tn:.4,dc:.5,br:.7,flt:1,drv:0,rev:.4,dly:.35}],['Chapa FM','D',{md:1,ct:6,tn:.7,dc:.15,br:.9,flt:1,drv:.3,rev:.25,dly:.2}],['Supersaw','D',{md:2,ct:1,tn:.65,dc:.35,br:.5,flt:1,drv:.05,rev:.3,dly:.2}],['Nube','L',{md:5,ct:4,tn:.45,dc:.7,br:.5,flt:1,drv:0,rev:.5,dly:.2}],['Vapor','DL',{md:6,ct:7,tn:.4,dc:.3,br:.4,flt:1,drv:.1,rev:.4,dly:.3}]],
 [['Saw lead','D',{md:0,w:'sawtooth',tn:.6,br:.4,gl:.1,dc:.4,flt:1,drv:.1}],['Square','AH',{md:0,w:'square',tn:.5,br:.2,gl:0,dc:.3,flt:1,drv:0}],['Pluck','H',{md:0,w:'sawtooth',tn:.45,br:.3,gl:0,dc:.12,flt:1,drv:0}],['Glide','L',{md:0,w:'triangle',tn:.55,br:.5,gl:.8,dc:.5,flt:1,drv:.05}],['Sirena','D',{md:0,w:'sawtooth',tn:.7,br:.7,gl:.9,dc:.8,flt:1,drv:.2}],['Hoover','D',{md:2,tn:.55,br:.95,gl:.5,dc:.6,flt:.95,drv:.3}],['Campana','L',{md:1,tn:.35,br:.7,gl:0,dc:.5,flt:1,drv:0,rev:.35,dly:.3}],['Cristal','LH',{md:1,tn:.25,br:.95,gl:0,dc:.35,flt:1,drv:0,rev:.3,dly:.35}],['Alarma FM','D',{md:1,tn:.8,br:.3,gl:.3,dc:.3,flt:1,drv:.35}],['Supersaw','D',{md:2,tn:.7,br:.45,gl:.1,dc:.45,flt:1,drv:.05,rev:.3,dly:.25}],['Piano','H',{md:4,tn:.6,br:.4,gl:0,dc:.4,flt:1,drv:0,rev:.15,dly:.1}],['Órgano','H',{md:3,tn:.6,br:.7,gl:0,dc:.2,flt:1,drv:0,rev:.1,dly:0}],['Cuerdas','L',{md:5,tn:.5,br:.4,gl:.2,dc:.5,flt:1,drv:0,rev:.45,dly:.2}],['Viento','DL',{md:6,tn:.5,br:.75,gl:0,dc:.6,flt:1,drv:0,rev:.4,dly:.3}],['Hi-tech','A',{md:6,tn:.7,br:.95,gl:0,dc:.12,flt:1,drv:.1,rev:.15,dly:.4}]]];
let libSty='*',libBack=null;const favK=(ch,n)=>ch+':'+n;S.fav=Array.isArray(S.fav)?S.fav.filter(x=>typeof x==='string').slice(0,200):[];
const wKey=ch=>ch===ACI?'awave':ch===LEI?'lwave':'wave';
function libApply(ch,o){if(ch<SUBI)['md','dc','tn','flt','drv','rev','dly'].forEach((k,j)=>{C[ch][k]=o[j]});else for(const k in o)if(k==='w')S[wKey(ch)]=o.w;else C[ch][k]=o[k];applyAll();queueWarm();renderCanal();audition(VEL[3]);save()}
function renderLib(){const ch=S.ch;if(libBack&&libBack.ch!==ch)libBack=null;$('#libT').textContent='Sonidos · '+CH[ch][1];$('#libN').textContent=LIB[ch].length+' sonidos';
  $('#libSty').innerHTML=STY.map(([k,n])=>`<button type="button" class="pre" data-s="${k}" aria-pressed="${libSty===k}">${n}</button>`).join('');
  const L=LIB[ch].map((x,i)=>[x,i]).filter(([x])=>libSty==='*'||(libSty==='F'?S.fav.includes(favK(ch,x[0])):x[1].includes(libSty)));
  $('#libRow').innerHTML=L.length?L.map(([x,i])=>{const f=S.fav.includes(favK(ch,x[0]));return`<div class="lbi"><button type="button" class="pre lbn" data-i="${i}" aria-pressed="${libBack?libBack.i===i:false}">${x[0]}</button><button type="button" class="lbf" data-f="${i}" aria-pressed="${f}" aria-label="${f?'Quitar de':'Añadir a'} favoritos: ${x[0]}">${f?'★':'☆'}</button></div>`}).join(''):'<p class="empty">'+(libSty==='F'?'Aún no tienes favoritos de este canal. Toca ☆ en un sonido.':'Este canal no tiene sonidos de este estilo.')+'</p>';
  const b=$('#libUndo');b.disabled=!libBack}
$('#libSty').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;libSty=b.dataset.s;renderLib()});
/* tocar un sonido lo pone y lo hace sonar; "Volver" recupera el que había antes de empezar a probar */
$('#libRow').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const ch=S.ch;
  if(b.dataset.f!=null){const k=favK(ch,LIB[ch][+b.dataset.f][0]);S.fav=S.fav.includes(k)?S.fav.filter(x=>x!==k):S.fav.concat(k);renderLib();saveSoon();return}
  const i=+b.dataset.i;if(!libBack)libBack={ch,c:JSON.stringify(C[ch]),w:S[wKey(ch)],i};libBack.i=i;if(SMP[ch])flash('HAY UN SAMPLE: QUÍTALO PARA OÍRLO');else flash(LIB[ch][i][0].toUpperCase());libApply(ch,LIB[ch][i][2])});
$('#libUndo').addEventListener('click',()=>{const b=libBack;if(!b)return;libBack=null;C[b.ch]=Object.assign(CHDEF(b.ch),JSON.parse(b.c));if(MEL(b.ch))S[wKey(b.ch)]=b.w;applyAll();queueWarm();renderCanal();audition(VEL[3]);save();flash('SONIDO ANTERIOR')});
function renderPresets(){$('#presetCard').hidden=MEL(S.ch);$('#presetRow').innerHTML=KITS.map((x,i)=>`<button type="button" class="pre" data-i="${i}">${x[0]}</button>`).join('');renderLib()}
$('#presetRow').addEventListener('click',e=>{const b=e.target.closest('.pre');if(!b)return;const [n,v]=KITS[+b.dataset.i];libBack=null;
  v.forEach((q,d)=>{KP.forEach((k,j)=>{C[d][k]=q[j]});C[d].md=q[6]||0});flash('KIT: '+n.toUpperCase());applyAll();queueWarm();renderCanal();audition();save()});
/* capa: una segunda voz de batería suena a la vez dentro del mismo canal */
/* capa: una segunda voz suena a la vez dentro del mismo canal (baterías: otra batería; sintes: la misma voz a otra altura) */
const LAYO=[['Sin capa',0],['+1 octava',12],['−1 octava',-12],['+5.ª',7],['+2 octavas',24]];
function renderLayer(){const ch=S.ch,mel=MEL(ch),c=C[ch];$('#lyCard').hidden=false;
  if(mel){$('#lyRow').innerHTML=LAYO.map(([n,s])=>`<button type="button" class="pre" data-i="${s}" aria-pressed="${c.lo===s}">${n}</button>`).join('');$('#lyN').textContent=c.lo?(LAYO.find(x=>x[1]===c.lo)||['',0])[0].toLowerCase():'sin capa';$('#lyK').hidden=!c.lo}
  else{$('#lyRow').innerHTML=[['Sin capa',-1]].concat(CH.slice(0,SUBI).map((x,i)=>[x[1],i]).filter(x=>x[1]!==ch)).map(([n,i])=>`<button type="button" class="pre" data-i="${i}" aria-pressed="${c.ly===i}">${n}</button>`).join('');
    $('#lyN').textContent=c.ly>=0?'+ '+CH[c.ly][1]:'sin capa';$('#lyK').hidden=c.ly<0}
  $('#lyLv').value=Math.round(c.lv*100);$('#lyO').textContent=Math.round(c.lv*100);$('#lyNote').textContent=mel?'Suma la misma voz a otra altura (octava o quinta). Su nivel se ajusta aquí. SUB ya tiene su capa de +1 octava en este canal.':'Suma una segunda batería a este canal (por ejemplo Kick + Tom o Snare + Clap). Usa el tono y la caída de esa batería; su nivel se ajusta aquí.'}
$('#lyRow').addEventListener('click',e=>{const b=e.target.closest('.pre');if(!b)return;if(MEL(S.ch))C[S.ch].lo=+b.dataset.i;else C[S.ch].ly=+b.dataset.i;renderLayer();audition();save()});
$('#lyLv').addEventListener('input',e=>{C[S.ch].lv=e.target.value/100;$('#lyO').textContent=e.target.value;saveSoon()});
$('#lyLv').addEventListener('change',()=>audition());
function renderModel(){$('#ctCard').hidden=S.ch!==STI;if(S.ch===STI){$('#ctRow').innerHTML=CHRD.map((n,i)=>`<button type="button" class="pre" data-i="${i}" aria-pressed="${(C[STI].ct|0)===i}">${n[0]}</button>`).join('');$('#ctN').textContent=CHRD[C[STI].ct|0][0].toLowerCase()}
  const ch=S.ch,L=MDL[ch]||[],card=$('#mdCard');card.hidden=L.length<2;if(L.length<2)return;const smp=!!SMP[ch];
  $('#mdRow').innerHTML=L.map((n,i)=>`<button type="button" class="pre" data-i="${i}" aria-pressed="${(C[ch].md|0)===i}">${n}</button>`).join('');$('#mdN').textContent=smp?'no se oye: hay un sample':L[C[ch].md|0].toLowerCase()}
$('#mdRow').addEventListener('click',e=>{const b=e.target.closest('.pre');if(!b)return;C[S.ch].md=+b.dataset.i;renderCanal();queueWarm();audition();save()});
$('#ctRow').addEventListener('click',e=>{const b=e.target.closest('.pre');if(!b)return;C[STI].ct=+b.dataset.i;renderModel();queueWarm();audition();save()});
function renderCanal(){const c=C[S.ch],sub=MEL(S.ch);renderModel();$('#sndCh').textContent=CH[S.ch][1];renderPresets();renderLayer();
  $('#canT').textContent='Canal · '+CH[S.ch][1];$('#canKn').innerHTML=(S.ch===ACI?KA:S.ch===STI?KB:S.ch===LEI?KL:sub?KS:KD).map(([k,l])=>[k,(S.ch===STI||S.ch===LEI)&&c.md&&ENGK[c.md]&&(k==='tn'?ENGK[c.md][0]:k==='br'?ENGK[c.md][1]:0)||l]).map(([k,l])=>kn('c_'+k,l,c[k])).join('');
  const sc=$('#scTog');sc.hidden=S.ch===0;sc.setAttribute('aria-pressed',!!c.sc);$('#subx').hidden=!sub;renderSmp();
  const wv=S.ch===ACI?S.awave:S.ch===LEI?S.lwave:S.wave;$('#waves').hidden=S.ch===STI||((S.ch===LEI||S.ch===SUBI)&&!!c.md);$$('#waves button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.w===wv);b.hidden=S.ch===ACI&&(b.dataset.w==='sine'||b.dataset.w==='triangle')});
  $('#oct').hidden=S.ch!==SUBI||!!c.md;$('#oct').setAttribute('aria-pressed',S.layer);$('#subxT').textContent=S.ch===SUBI?'Sub bass':S.ch===ACI?'Acid 303 · tonalidad':'Stab · tonalidad'}
const idb=()=>new Promise((res,rej)=>{try{const r=indexedDB.open('pocketsub',1);r.onupgradeneeded=()=>r.result.createObjectStore('smp');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}});
const idbDo=(mode,fn)=>idb().then(db=>new Promise((res,rej)=>{const tx=db.transaction('smp',mode),q=fn(tx.objectStore('smp'));tx.oncomplete=()=>res(q&&q.result);tx.onerror=()=>rej(tx.error)}));
/* v3.9 biblioteca de samples. Cada audio se guarda una vez en 'lib:<id>' (el id sale del contenido, así no hay duplicados) y los
   canales y las pistas de audio solo guardan su id (c.sid, S.lanes[x].sid): '' = ninguno, undefined = proyecto antiguo */
const SB=new Map();let LIBX=[];
/* edición no destructiva del canal (c.sm): a-b recorte (0-1), rv invertir, lp bucle, st semitonos. smpCut devuelve el trozo que suena, con bordes de 2 ms sin clic */
const SMD=()=>({a:0,b:1,rv:0,lp:0,st:0});
function smpCut(b,m){if(!b||!m||(m.a<=0&&m.b>=1&&!m.rv))return b;const sr=b.sampleRate,n0=b.length,s0=Math.floor(m.a*n0),n=Math.max(64,Math.floor((m.b-m.a)*n0)),x=new AudioBuffer({numberOfChannels:b.numberOfChannels,length:n,sampleRate:sr}),fd=Math.min(n>>1,Math.floor(.002*sr));
  for(let c=0;c<b.numberOfChannels;c++){const s=b.getChannelData(c),d=x.getChannelData(c);for(let i=0;i<n;i++)d[i]=s[s0+(m.rv?n-1-i:i)]||0;for(let i=0;i<fd;i++){const k=i/fd;if(m.a>0||m.rv)d[i]*=k;d[n-1-i]*=k}}return x}const SMAX=30;
const abId=ab=>{const u=new Uint8Array(ab),n=u.length;let a=2166136261,b=5381;const st=n>4e6?4:1;for(let i=0;i<n;i+=st){a=Math.imul(a^u[i],16777619);b=Math.imul(b,33)+u[i]|0}return's'+(a>>>0).toString(36)+(b>>>0).toString(36)+n.toString(36)};
let persAsk=false;const persist=()=>{if(persAsk)return;persAsk=true;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}};
async function libAdd(name,ab,buf,big){const b=buf||await decodeAB(ab);if(!big&&b.duration>SMAX+.05)throw new Error('long');const id=abId(ab),old=LIBX.find(x=>x.id===id);if(!old){name=String(name||'Sample').slice(0,28);await idbDo('readwrite',st=>st.put({name,ab,dur:b.duration,size:ab.byteLength,big:big?1:0,date:Date.now()},'lib:'+id));persist();LIBX.unshift({id,name,dur:b.duration,size:ab.byteLength,big:big?1:0})}SB.set(id,b);return id}
async function libScan(){const L=[];try{await idb().then(db=>new Promise((res,rej)=>{const q=db.transaction('smp','readonly').objectStore('smp').openCursor(IDBKeyRange.bound('lib:','lib;'));q.onsuccess=()=>{const c=q.result;if(!c)return res();const v=c.value;L.push({id:c.key.slice(4),name:v.name,dur:v.dur||0,size:v.size||0,big:v.big?1:0,date:v.date||0});c.continue()};q.onerror=()=>rej(q.error)}))}catch(e){}LIBX=L.sort((a,b)=>b.date-a.date)}
async function libBuf(id){if(SB.has(id))return SB.get(id);try{const r=await idbDo('readonly',st=>st.get('lib:'+id));if(r&&r.ab){const b=await decodeAB(r.ab);SB.set(id,b);return b}}catch(e){}return null}
const libName=id=>{const x=LIBX.find(x=>x.id===id);return x?x.name:''};
/* pone en memoria los audios que pide el proyecto actual */
let synN=0;async function syncSmp(){const n=++synN,Q=[];C.forEach((c,i)=>Q.push([c.sid||'',b=>{SMP[i]=smpCut(b,c.sm);SMPN[i]=b?libName(c.sid):c.sid?'Falta el audio':''}]));LID.forEach(k=>{const id=S.lanes[k].sid||'';Q.push([id,b=>{LB[k]=b;LN[k]=b?libName(id):''}])});
  for(const [id,f] of Q){const b=id?await libBuf(id):null;if(n!==synN)return;f(b)}
  const use=new Set(Q.map(q=>q[0]));for(const k of [...SB.keys()])if(!use.has(k))SB.delete(k);
  if(sT()==='canal')renderCanal();if(S.tab==='song')renderSong();queueWarm()}
function setSid(i,id,sm){C[i].sm=sm||null;C[i].sid=id;const b=SB.get(id);SMP[i]=smpCut(b,C[i].sm)||null;SMPN[i]=id?libName(id):'';save();renderCanal();queueWarm();if(id&&!b)syncSmp()}
const kb=n=>n>1e6?(n/1e6).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(n/1e3))+' KB';
function renderSmp(){const ch=S.ch;$('#smpN').textContent=SMPN[ch]||'Sintetizado';$('#smpX').disabled=!C[ch].sid;const raw=SB.get(C[ch].sid),e=$('#smpEd');e.hidden=!raw;if(raw){const m=C[ch].sm||SMD();$('#smA').value=Math.round(m.a*1000);$('#smB').value=Math.round(m.b*1000);$('#smS').value=m.st;$('#smRv').setAttribute('aria-pressed',!!m.rv);$('#smLp').setAttribute('aria-pressed',!!m.lp);smOut();drawSmp()}renderSlib()}
function smOut(){const raw=SB.get(C[S.ch].sid),m=C[S.ch].sm||SMD();if(!raw)return;const f=x=>(x*raw.duration).toFixed(2).replace('.',',')+' s';$('#smAo').textContent=f(m.a);$('#smBo').textContent=f(m.b);$('#smSo').textContent=(m.st>0?'+':'')+m.st}
function drawSmp(){const cv=$('#smWv'),raw=SB.get(C[S.ch].sid);if(!raw)return;const R=cv.getBoundingClientRect(),d=window.devicePixelRatio||1,W=Math.round(R.width*d),H=Math.round(R.height*d);if(!W)return;cv.width=W;cv.height=H;const g=cv.getContext('2d'),x=raw.getChannelData(0),m=C[S.ch].sm||SMD(),q=x.length/W,cs=getComputedStyle(document.documentElement),hop=Math.max(1,Math.floor(q/60));
  for(let i=0;i<W;i++){let mn=0,mx=0;for(let j=Math.floor(i*q);j<(i+1)*q&&j<x.length;j+=hop){if(x[j]<mn)mn=x[j];if(x[j]>mx)mx=x[j]}const on=i/W>=m.a&&i/W<=m.b;g.fillStyle=on?CHC[S.ch]:'#8a8f98';g.globalAlpha=on?1:.35;g.fillRect(i,(1-mx)*H/2,1,Math.max(d,(mx-mn)*H/2))}
  g.globalAlpha=1;g.fillStyle=cs.getPropertyValue('--lcdfg').trim()||'#fff';[m.a,m.b].forEach(k=>g.fillRect(Math.min(W-2*d,k*W),0,2*d,H))}
let smT=0;function smSet(o,now){const i=S.ch,c=C[i],raw=SB.get(c.sid);if(!raw)return;const m=Object.assign(SMD(),c.sm,o);if(o.a!=null)m.a=Math.min(o.a,m.b-.005);if(o.b!=null)m.b=Math.max(o.b,m.a+.005);c.sm=m;fixC(c,i);smOut();drawSmp();clearTimeout(smT);const go=()=>{SMP[i]=smpCut(raw,c.sm);if(now)audition()};now?go():smT=setTimeout(go,60);save()}
$('#smpEd').addEventListener('input',e=>{const t=e.target;if(t.id==='smA')smSet({a:t.value/1000});else if(t.id==='smB')smSet({b:t.value/1000});else if(t.id==='smS')smSet({st:+t.value})});
$('#smpEd').addEventListener('change',()=>{smSet({},true);renderSmp()});
$('#smpEd').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const m=C[S.ch].sm||SMD();if(b.id==='smRv')smSet({rv:m.rv?0:1},true);else if(b.id==='smLp')smSet({lp:m.lp?0:1},true);else if(b.id==='smX')smSet(SMD(),true);renderSmp()});
$('#smpx').addEventListener('toggle',()=>{if($('#smpx').open)drawSmp()});
/* grabar con el micro: sin filtros del sistema, 30 s como máximo; el silencio del principio queda recortado, sin borrar nada */
let micR=null;
const lead0=b=>{const x=b.getChannelData(0);let pk=0;for(let i=0;i<x.length;i+=4)pk=Math.max(pk,Math.abs(x[i]));if(pk<.003)return 0;for(let i=0;i<x.length;i++)if(Math.abs(x[i])>pk*.08)return Math.max(0,i/x.length-.008/b.duration);return 0};
async function micGo(){if(micR){micR.stop();return}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){flash('MICRO NO DISPONIBLE AQUÍ');return}ensure();const ch=S.ch,b=$('#smpM'),as=navigator.audioSession,old=as&&as.type;let str=null;
  try{if(as)as.type='play-and-record';str=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});const mt=['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t)),R=micR=new MediaRecorder(str,mt?{mimeType:mt,audioBitsPerSecond:192000}:undefined),parts=[];R.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
    const done=new Promise(q=>R.onstop=q);R.start();let n=0;const iv=setInterval(()=>{n++;b.textContent='■ Parar · '+n+' s';if(n>=SMAX&&micR)micR.stop()},1000);b.textContent='■ Parar · 0 s';b.classList.add('rec');await done;clearInterval(iv);
    const x=await decodeAB(await new Blob(parts,{type:R.mimeType}).arrayBuffer()),ab=toWav(x,0,16),w=ab.buffer||ab;if(x.duration<.03)throw new Error('corto');const buf=await decodeAB(w),k=LIBX.filter(q=>/^Micro /.test(q.name)).length+1,id=await libAdd('Micro '+k,w,buf,x.duration>SMAX);
    if(S.ch!==ch)setCh(ch);setSid(ch,id,{...SMD(),a:lead0(buf)});flash('GRABADO EN '+CH[ch][1]);audition()}
  catch(e){flash(e&&e.name==='NotAllowedError'?'SIN PERMISO PARA EL MICRO':e&&e.name==='NotFoundError'?'NO HAY MICRÓFONO':'NO SE PUDO GRABAR')}
  finally{if(str)str.getTracks().forEach(t=>t.stop());micR=null;b.textContent=MICT;b.classList.remove('rec');try{if(as)as.type=old||'playback'}catch(e){}}}
const MICT='● Grabar micro';$('#smpM').addEventListener('click',micGo);
/* remuestrear: el patrón actual (con mute, solo, efectos y master) se convierte en un sample que hace bucle exacto */
let rsOn=false;$('#smpR').addEventListener('click',async()=>{if(rsOn||wavOn)return;rsOn=true;const b=$('#smpR'),ch=S.ch,o=b.textContent;b.textContent='Calculando…';flash('MUESTREANDO PATRÓN');try{ensure();if(S.play)stop();const bars=C.some((c,i)=>c.len>16&&!c.mute&&has(i))?2:1,w=await renderWav(bars,true),ab=w.buffer||w,buf=await decodeAB(ab),id=await libAdd('Patrón '+PL[S.pat]+' · '+S.bpm,ab,buf);if(S.ch!==ch)setCh(ch);setSid(ch,id);C[ch].dc=1;if(ch<SUBI)C[ch].tn=.5;applyCh(ch);renderCanal();save();flash('PATRÓN EN '+CH[ch][1])}catch(e){flash('NO SE PUDO MUESTREAR')}finally{rsOn=false;b.textContent=o}});
function renderSlib(){const el=$('#slib'),L=LIBX.filter(x=>!x.big);$('#slibN').textContent=LIBX.length?LIBX.length+' · '+kb(LIBX.reduce((a,x)=>a+x.size,0)):'vacía';
  el.innerHTML=L.length?L.map((x,i)=>`<div class="lbi"><button type="button" class="pre lbn" data-u="${i}" aria-pressed="${C[S.ch].sid===x.id}"></button><button type="button" class="lbf" data-x="${i}" aria-label="Borrar de la biblioteca">✕</button></div>`).join(''):'<p class="empty">Aquí aparecerán los audios que cargues.</p>';
  $$('.lbi',el).forEach((r,i)=>{r.querySelector('.lbn').textContent=L[i].name+' · '+L[i].dur.toFixed(1).replace('.',',')+' s'});el._L=L}
let slDel='';
$('#slib').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const L=$('#slib')._L;if(b.dataset.u!=null){const x=L[+b.dataset.u],i=S.ch;await libBuf(x.id);setSid(i,x.id);flash(x.name.toUpperCase());audition();return}
  const x=L[+b.dataset.x];if(slDel!==x.id){slDel=x.id;b.textContent='¿?';flash('TOCA OTRA VEZ PARA BORRAR');setTimeout(()=>{if(slDel===x.id){slDel='';renderSlib()}},3000);return}
  slDel='';await libDel(x.id);flash('BORRADO DE LA BIBLIOTECA')});
async function libDel(id){try{await idbDo('readwrite',st=>st.delete('lib:'+id))}catch(e){}LIBX=LIBX.filter(x=>x.id!==id);SB.delete(id);C.forEach(c=>{if(c.sid===id)c.sid=''});LID.forEach(k=>{if(S.lanes[k].sid===id)S.lanes[k].sid=''});save();syncSmp();renderCanal()}
async function renderKits(){const sel=$('#kitList');if(!sel)return;const prev=sel.value;let keys=[];try{keys=await idbDo('readonly',st=>st.getAllKeys())||[]}catch(e){}const names=keys.filter(k=>typeof k==='string'&&k.startsWith('kit:')).map(k=>k.slice(4)).sort((a,b)=>a.localeCompare(b,'es'));sel.replaceChildren(new Option(names.length?'Elige un kit':'Aún no hay kits',''));names.forEach(n=>sel.add(new Option(n,n)));sel.value=names.includes(prev)?prev:'';$('#kitLoad').disabled=!sel.value;$('#kitDel').disabled=!sel.value}
$('#kitList').addEventListener('change',()=>{$('#kitLoad').disabled=!$('#kitList').value;$('#kitDel').disabled=!$('#kitList').value;$('#kitName').value=$('#kitList').value});
$('#kitSave').addEventListener('click',async()=>{const name=$('#kitName').value.trim().slice(0,32);if(!name){flash('ESCRIBE UN NOMBRE');$('#kitName').focus();return}try{const smp=[];let total=0;for(let i=0;i<6;i++){const r=C[i].sid?await idbDo('readonly',st=>st.get('lib:'+C[i].sid)):null;if(r&&r.ab){total+=r.ab.byteLength;smp.push({name:r.name,ab:r.ab})}else smp.push(null)}if(total>24e6){flash('KIT DEMASIADO GRANDE · MÁX. 24 MB');return}const sound=C.slice(0,6).map(c=>({tn:c.tn,dc:c.dc,drv:c.drv,md:c.md,flt:c.flt}));await idbDo('readwrite',st=>st.put({name,sound,smp,date:Date.now()},'kit:'+name));await renderKits();$('#kitList').value=name;$('#kitLoad').disabled=false;$('#kitDel').disabled=false;flash('KIT GUARDADO')}catch(e){flash('NO HAY ESPACIO PARA GUARDAR EL KIT')}});
$('#kitLoad').addEventListener('click',async()=>{const name=$('#kitList').value;if(!name)return;if(S.play){flash('DETÉN PLAY PARA CAMBIAR KIT');return}try{const k=await idbDo('readonly',st=>st.get('kit:'+name));if(!k||!Array.isArray(k.sound)||k.sound.length!==6||!k.sound.every(x=>x&&typeof x==='object'))throw new Error('bad');const decoded=[];for(let i=0;i<6;i++){const sm=k.smp&&k.smp[i];if(sm&&sm.ab){const buf=await decodeAB(sm.ab);decoded.push({buf,name:sm.name||'Sample',ab:sm.ab})}else decoded.push(null)}const val=(x,d)=>Number.isFinite(+x)?+x:d;for(let i=0;i<6;i++){C[i].tn=clamp(val(k.sound[i].tn,.5),0,1);C[i].dc=clamp(val(k.sound[i].dc,.5),0,1);C[i].drv=clamp(val(k.sound[i].drv,0),0,1);if(k.sound[i].md!=null){C[i].md=k.sound[i].md;C[i].flt=clamp(val(k.sound[i].flt,1),0,1)}fixC(C[i],i);const sm=decoded[i];C[i].sid=sm?await libAdd(sm.name,sm.ab,sm.buf):''}await syncSmp();applyAll();queueWarm();save();renderCanal();flash('KIT APLICADO: '+name.toUpperCase().slice(0,18))}catch(e){flash('NO SE PUDO CARGAR EL KIT')}});
let kitDelArmed=false;$('#kitDel').addEventListener('click',async()=>{const b=$('#kitDel'),name=$('#kitList').value;if(!name)return;if(!kitDelArmed){kitDelArmed=true;b.textContent='¿Seguro?';setTimeout(()=>{kitDelArmed=false;b.textContent='Eliminar'},3000);return}try{await idbDo('readwrite',st=>st.delete('kit:'+name));kitDelArmed=false;await renderKits();$('#kitName').value='';flash('KIT ELIMINADO')}catch(e){flash('NO SE PUDO ELIMINAR')}});
function decodeAB(ab){const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,x=LIVE||new OC(1,1,48000);return new Promise((res,rej)=>{const p=x.decodeAudioData(ab.slice(0),res,rej);if(p&&p.then)p.then(res,rej)})}
/* al arrancar: lleva a la biblioteca los samples de versiones anteriores (claves 0-5 y a1-a4; no se borran) y carga los del proyecto */
(async()=>{await new Promise(q=>setTimeout(q,0));await libScan();let ch=false;for(let i=0;i<SUBI;i++)if(C[i].sid==null){C[i].sid='';ch=true;try{const r=await idbDo('readonly',st=>st.get(i));if(r&&r.ab)C[i].sid=await libAdd(r.name,r.ab)}catch(e){}}
  for(const id of LID)if(S.lanes[id].sid==null){S.lanes[id].sid='';ch=true;try{const r=await idbDo('readonly',st=>st.get(id));if(r&&r.ab)S.lanes[id].sid=await libAdd(r.name,r.ab,null,true)}catch(e){}}
  C.forEach(c=>{if(c.sid==null)c.sid=''});if(ch){histCur=histSer();saveNow()}await syncSmp();renderKits()})();
$('#smpL').addEventListener('click',()=>$('#smpF').click());
$('#smpF').addEventListener('change',async e=>{if(laneTgt){const id=laneTgt;laneTgt=null;return loadLane(id,e)}const f=e.target.files&&e.target.files[0];e.target.value='';const i=S.ch;if(!f)return;if(f.size>12e6){flash('ARCHIVO MUY GRANDE');return}
  try{const id=await libAdd(f.name.replace(/\.[^.]+$/,''),await f.arrayBuffer());setSid(i,id);flash('SAMPLE EN '+CH[i][1]);audition()}catch(err){flash(err&&err.message==='long'?'MÁX. '+SMAX+' SEGUNDOS':err&&err.name==='QuotaExceededError'?'SIN ESPACIO EN EL MÓVIL':'AUDIO NO VÁLIDO')}});
$('#smpX').addEventListener('click',async()=>{setSid(S.ch,'');flash('SAMPLE QUITADO')});
$('#scTog').addEventListener('click',()=>{C[S.ch].sc=C[S.ch].sc?0:1;renderCanal();save()});
$('#waves').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(S.ch===ACI)S.awave=b.dataset.w;else if(S.ch===LEI)S.lwave=b.dataset.w;else S.wave=b.dataset.w;renderCanal();audition();save()});
$('#oct').addEventListener('click',()=>{S.layer=!S.layer;renderCanal();save()});
const rs=$('#root'),ss=$('#scale');
NN.forEach((n,i)=>{const o=document.createElement('option');o.value=i;o.textContent=n+'1';rs.appendChild(o)});
Object.keys(SC).forEach(k=>{const o=document.createElement('option');o.value=k;o.textContent=k;ss.appendChild(o)});
rs.addEventListener('change',()=>{S.root=+rs.value;renderNotes();updGrid();if(S.tab==='pads')renderPads();if(S.tab==='roll')renderRoll();save()});
ss.addEventListener('change',()=>{S.scale=ss.value;S.subSel=0;renderNotes();updGrid();if(S.tab==='pads')renderPads();if(S.tab==='roll')renderRoll();save()});

/* ---------- FX panel: cards + live mini graphs ----------
   'ms' (master) comparte aquí nombres, formatos y dibujo, pero sus mandos están solo en el módulo Master (v4.7) */
const pct=v=>Math.round(v*100)+'%';
const MSD={hum:0,swing:0,mdrive:0,mcut:1,lim:.9167,lig:0,pun:.6,mvol:1,mres:0,mhp:0,mhres:0,mmid:.5,mmf:.45,mair:.5,mwid:.5};
const FXDEF=[
 {id:'ms',n:'Master',ic:IC('ms'),c:'#9fb0c8',k:[['mcut','Low pass',v=>v>=.999?'Off':fmtF(Math.round(Math.min(20000,180*Math.pow(110,v))))],['mres','Resonancia LP',pct],['mhp','High pass',v=>v<=0?'Off':fmtF(Math.round(msHp(v)))],['mhres','Resonancia HP',pct],
   ['mmid','Medios',v=>{const g=msMg(v);return(g>0?'+':'')+g.toFixed(1)+' dB'}],['mmf','Frec. medios',v=>fmtF(msMf(v))],['mair','Brillo',v=>{const g=msAir(v);return(g>0?'+':'')+g.toFixed(1)+' dB'}],
   ['mwid','Ancho estéreo',v=>Math.round(msW(v)*100)+'%'],['mdrive','Drive',pct],['swing','Swing',pct],['hum','Humanizar',pct],['lim','Limitador: techo',v=>((v-1)*12).toFixed(1)+' dB'],['lig','Limitador: entrada',v=>'+'+(v*12).toFixed(1)+' dB'],['pun','Pegada',pct],['mvol','Volumen',v=>toDb(v)]]},
 {id:'rev',n:'Reverb',ic:IC('rev'),c:'#a78bfa',k:[['size','Tamaño',v=>(.3+v*2.2).toFixed(1)+' s'],['mix','Mezcla',pct],['pre','Pre-delay',v=>Math.round(2+v*100)+' ms'],['damp','Tono',v=>fmtF(Math.round(1500*Math.pow(14000/1500,v)))],['lo','Corte graves',v=>fmtF(Math.round(60*Math.pow(800/60,v)))]]},
 {id:'dly',n:'Delay',ic:IC('dly'),c:'#38bdf8',seg:[['div',DIVS.map((d,i)=>[i,d[0]])]],tog:['pp','Ping-pong ↔'],k:[['fb','Feedback',pct],['mix','Mezcla',pct],['tone','Tono',v=>fmtF(Math.round(800*Math.pow(10,v)))]]},
 {id:'sc',n:'Sidechain',ic:IC('sc'),c:'#fb7185',tog:['ghost','Fantasma'],k:[['amt','Cantidad',pct],['att','Ataque',v=>Math.round(1+v*30)+' ms'],['rel','Suelta',v=>Math.round((.04+v*.45)*1000)+' ms'],['ret','Reverb y delay',pct]],note:'El kick baja los canales marcados en Canal (el Sub viene marcado). Reverb y delay: cuánto baja también sus colas. Fantasma: sigue sonando el bombeo aunque el kick esté en mute.'},
 {id:'cho',n:'Chorus / Flanger',ic:IC('cho'),c:'#2dd4bf',seg:[['mode',[['cho','Chorus'],['fla','Flanger']]]],k:[['rate','Velocidad',v=>(.05*Math.pow(100,v)).toFixed(2)+' Hz'],['depth','Profundidad',pct],['fb','Feedback',pct],['mix','Mezcla',pct]]},
 {id:'flt',n:'Filtro LFO',ic:IC('flt'),c:'#fbbf24',seg:[['type',[['lowpass','LP'],['highpass','HP'],['bandpass','BP']]],['shape',[['sine','∿'],['triangle','⋀'],['square','⊓'],['saw','⩘']]],['div',FDIV.map((d,i)=>[i,d[0]])]],
   k:[['freq','Frecuencia',v=>fmtF(Math.round(60*Math.pow(300,v)))],['res','Resonancia',pct],['depth','LFO',v=>'±'+(v*3).toFixed(1)+' oct']]},
 {id:'cr',n:'Bitcrusher',ic:IC('cr'),c:'#e879f9',k:[['bits','Bits',v=>crBits(v)+' bit'],['down','Reducir',v=>'÷'+crDown(v)],['mix','Mezcla',pct]]},
 {id:'cmp',n:'Compresor',ic:IC('cmp'),c:'#34d399',k:[['thr','Umbral',v=>(-40+v*40).toFixed(0)+' dB'],['ratio','Ratio',v=>(1+v*19).toFixed(1)+':1'],['att','Ataque',v=>Math.round(1+v*100)+' ms'],['rel','Suelta',v=>Math.round((.03+v*.97)*1000)+' ms'],['mk','Ganancia',v=>'+'+(v*18).toFixed(1)+' dB']]}];
const FXI={};FXDEF.forEach(d=>{FXI[d.id]=d});
const fxObj=id=>id==='ms'?S:S[id],fxDef=(id,k)=>id==='ms'?MSD[k]:FXD[id][k];
let fxCol=null;const fxCv={};
let fxOpen='rev';
const FXG={rev:['Espacio','#a78bfa'],dly:['Espacio','#a78bfa'],cho:['Color y modulación','#2dd4bf'],flt:['Color y modulación','#2dd4bf'],cr:['Color y modulación','#2dd4bf'],sc:['Dinámica','#fbbf24'],cmp:['Dinámica','#fbbf24']};
const fxOrder=()=>FXCH.flatMap(g=>g[1]).map(id=>FXI[id]);
function fxCard(d){const o=fxObj(d.id),on=o.on;
  const segs=(d.seg||[]).map(([key,opts])=>`<div class="seg fxs" data-fx="${d.id}" data-key="${key}">${opts.map(([v,l])=>`<button data-v="${v}" aria-pressed="${String(o[key])===String(v)}">${l}</button>`).join('')}</div>`).join('');
  const tog=d.tog?`<button class="tg" data-fx="${d.id}" data-act="tog" data-key="${d.tog[0]}" aria-pressed="${!!o[d.tog[0]]}">${d.tog[1]}</button>`:'';
  const kn2=d.k.map(([key,l,f])=>`<div class="k"><label for="k_${d.id}_${key}">${l} <output id="o_${d.id}_${key}">${f(o[key])}</output></label><input id="k_${d.id}_${key}" data-fx="${d.id}" data-key="${key}" type="range" min="0" max="1000" value="${Math.round(o[key]*1000)}" style="--p:${Math.round(o[key]*100)}%"></div>`).join('');
  return`<div class="fxc${on?' on':''}${fxOpen===d.id?'':' sh'}" id="fx_${d.id}" style="--c:${d.c}"><div class="fxh"><span class="fxi" aria-hidden="true">${d.ic}</span><h3>${d.n}</h3>${tog}<button class="tg" data-fx="${d.id}" data-act="on" aria-pressed="${on}">${on?'On':'Off'}</button></div>`+
    `<canvas class="fxg" id="g_${d.id}" aria-hidden="true"></canvas><details class="fxmore" open><summary>Parámetros avanzados</summary><div class="fxparams">${segs}<div class="knobs">${kn2}</div>${d.note?`<p class="note">${d.note}</p>`:''}</div></details></div>`}
const FXSH={rev:'Reverb',dly:'Delay',cho:'Chorus',flt:'Filtro',cr:'Crush',sc:'Sidech.',cmp:'Compres.'},FXCH=[['Envíos',['rev','dly']],['Color',['cho','flt','cr']],['Dinám.',['sc','cmp']]];
function renderFxNav(){$('#fxNav').innerHTML=FXCH.map(([g,ids])=>`<div class="fch"><span class="fcg">${g}</span><div class="fcr" style="--n:${ids.length}">${ids.map(id=>{const d=FXI[id],on=fxObj(id).on;return`<button data-go="${id}" class="fcb${on?' on':''}${fxOpen===id?' sel':''}" style="--c:${d.c}" aria-pressed="${fxOpen===id}"><b aria-hidden="true">${d.ic}</b><span>${FXSH[id]}</span><i class="fcled" role="switch" aria-label="Encender ${d.n}" aria-checked="${on}"></i></button>`}).join('')}</div></div>`).join('')}
function renderFx(){fxCol=null;let lg='';$('#fxList').innerHTML=fxOrder().map(d=>{const g=FXG[d.id],t=g&&g[0]!==lg?`<div class="fxgt" style="--gc:${g[1]}">${g[0]}</div>`:'';if(g)lg=g[0];return t+fxCard(d)}).join('');renderFxNav();FXDEF.forEach(d=>{fxCv[d.id]=null;drawFxG(d.id)})}
function rerenderCard(id){const el=$('#fx_'+id);if(!el)return;const open=!!el.querySelector('.fxmore')?.open;el.outerHTML=fxCard(FXI[id]);const next=$('#fx_'+id);if(next&&next.querySelector('.fxmore'))next.querySelector('.fxmore').open=open;fxCv[id]=null;renderFxNav();drawFxG(id)}
function fxColors(){if(fxCol)return fxCol;const cs=getComputedStyle(document.documentElement);return fxCol={fg:cs.getPropertyValue('--lcdfg').trim()||'#3ee6d0',bg:cs.getPropertyValue('--lcd').trim(),font:getComputedStyle(document.body).fontFamily}}
function fxCanvas(id){let o=fxCv[id];if(!o){const cv=$('#g_'+id);if(!cv)return null;const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1,w=Math.round(r.width*d),h=Math.round(r.height*d);if(!w)return null;
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}o=fxCv[id]={cv,g:cv.getContext('2d'),W:w,H:h,d}}return o}
const fxSeed=n=>{const x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x)};
function drawFxG(id){const C2=fxCanvas(id);if(!C2)return;const{g,W,H,d}=C2,k=fxColors(),col=FXI[id].c,o=fxObj(id),now=ctx?ctx.currentTime:performance.now()/1000;
  g.clearRect(0,0,W,H);g.lineJoin='round';g.font=`${9*d}px ${k.font}`;g.fillStyle=k.fg;g.globalAlpha=.55;
  const lab=(s,x,y)=>{g.globalAlpha=.6;g.fillStyle=k.fg;g.fillText(s,x,y);g.globalAlpha=1};
  if(id==='rev'){const span=3,pre=(.002+o.pre*.1)/span*W,len=(.3+o.size*2.2)/span*W,hh=(H-8)*(.35+o.mix*.65);
    g.globalAlpha=1;g.fillStyle=col;for(let x=0;x<len;x+=3*d){const r=x/len,a=Math.pow(1-r,2.4)*(.55+.45*fxSeed(x));g.globalAlpha=.25+.6*(1-r);g.fillRect(pre+x,H-4-hh*a,2*d,hh*a)}
    g.globalAlpha=1;g.fillStyle=k.fg;g.fillRect(2*d,H-4-(H-8),2*d,H-8);lab('pre '+Math.round(2+o.pre*100)+'ms',pre+6*d,12*d)}
  else if(id==='dly'){const dt=DIVS[o.div][1]*60/S.bpm/4,span=2.2,mid=o.pp?H/2:H-4,fb=o.fb*.85;g.globalAlpha=.3;g.fillStyle=k.fg;g.fillRect(0,mid,W,d);
    g.globalAlpha=1;g.fillStyle=k.fg;const hm=o.pp?H/2-6:H-10;g.fillRect(3*d,mid-hm,3*d,hm);
    for(let n=1;n<24;n++){const x=n*dt/span*W;if(x>W)break;const a=(.35+.65*o.mix)*Math.pow(fb,n-1);if(a<.02)break;const h=Math.min(1,a)*hm,up=!o.pp||n%2;g.fillStyle=col;g.globalAlpha=.9;g.fillRect(x,up?mid-h:mid,4*d,h)}
    g.globalAlpha=1;lab(o.pp?'L ↑  R ↓':Math.round(dt*1000)+' ms',W-60*d,12*d)}
  else if(id==='sc'){const beat=60/S.bpm,ta=.001+o.att*.03,tr=(.04+o.rel*.45)/3;g.strokeStyle=col;g.lineWidth=2*d;g.beginPath();
    for(let x=0;x<=W;x+=2*d){const t=(x/W)*beat*2%beat;let v=1-o.amt*(1-Math.exp(-t/ta));if(t>.015)v=1-(1-(1-o.amt*(1-Math.exp(-.015/ta))))*Math.exp(-(t-.015)/tr);const y=6+(1-v)*(H-12);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
    if(S.play&&ctx){const ph=((now-nextT)/beat%2+2)%2/2;g.globalAlpha=.8;g.fillStyle=k.fg;g.fillRect(ph*W,0,2*d,H);g.globalAlpha=1}lab('-'+Math.round(o.amt*100)+'%',4*d,H-6*d)}
  else if(id==='cho'){const rate=.05*Math.pow(100,o.rate),A=(H/2-6)*(.2+o.depth*.8);g.lineWidth=2*d;
    [[col,1],[k.fg,-1]].forEach(([c,s],j)=>{g.strokeStyle=c;g.globalAlpha=j?.45:1;g.beginPath();for(let x=0;x<=W;x+=2*d){const y=H/2-s*A*Math.sin(x/W*Math.PI*4);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()});
    const ph=((now-(M.lfoT0||0))*rate)%2,x=ph/2*W;g.globalAlpha=1;g.fillStyle=col;g.beginPath();g.arc(x,H/2-A*Math.sin(ph*Math.PI*2),4*d,0,7);g.fill();lab(rate.toFixed(2)+' Hz',W-60*d,12*d)}
  else if(id==='flt'&&fltN){const base=60*Math.pow(300,o.freq),rate=S.bpm/60/FDIV[o.div][1],oct=o.depth*3,ph=((now-(M.lfo2T0||0))*rate)%1;
    const sh=o.shape==='sine'?Math.sin(ph*2*Math.PI):o.shape==='triangle'?1-4*Math.abs(ph-.5):o.shape==='square'?(ph<.5?1:-1):2*ph-1,cur=clamp(base*Math.pow(2,o.on&&ctx?sh*oct:0),20,20000);
    fltN.type=o.type;fltN.Q.value=.5+o.res*14;const resp=f=>{fltN.frequency.value=f;fltN.getFrequencyResponse(FF,EM,EP);g.beginPath();for(let i=0;i<160;i++){const x=i/159*W,db=20*Math.log10(EM[i]||1e-6),y=clamp(H*.35-db*(H*.03),2,H-2);i?g.lineTo(x,y):g.moveTo(x,y)}};
    g.globalAlpha=.18;g.fillStyle=col;const x0=fx2(clamp(base/Math.pow(2,oct),20,20000),W),x1=fx2(clamp(base*Math.pow(2,oct),20,20000),W);g.fillRect(x0,0,x1-x0,H);
    g.globalAlpha=1;g.strokeStyle=col;g.lineWidth=2.2*d;resp(cur);g.stroke();lab(fmtF(Math.round(cur)),4*d,12*d)}
  else if(id==='cr'){const st=Math.max(1,Math.round(Math.pow(2,(crBits(o.bits)-2)/2))),dn=crDown(o.down),N=240;g.strokeStyle=k.fg;g.globalAlpha=.35;g.lineWidth=1.5*d;g.beginPath();
    for(let i=0;i<=N;i++){const x=i/N*W,y=H/2-Math.sin(i/N*Math.PI*2)*(H/2-6);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
    g.globalAlpha=1;g.strokeStyle=col;g.lineWidth=2*d;g.beginPath();let h=0;for(let i=0;i<=N;i++){if(i%dn===0)h=Math.round(Math.sin(i/N*Math.PI*2)*st)/st;const x=i/N*W,y=H/2-h*(H/2-6);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
  else if(id==='cmp'){const thr=-40+o.thr*40,ra=1+o.ratio*19,mk=o.mk*18,X=v=>(v+48)/48*(W-30*d),Y=v=>H-4-(v+48)/48*(H-8);
    g.strokeStyle=k.fg;g.globalAlpha=.3;g.lineWidth=d;g.beginPath();g.moveTo(X(-48),Y(-48));g.lineTo(X(0),Y(0));g.stroke();
    g.globalAlpha=1;g.strokeStyle=col;g.lineWidth=2.2*d;g.beginPath();for(let i=-48;i<=0;i+=1){const out=Math.min(18,(i>thr?thr+(i-thr)/ra:i)+mk);i>-48?g.lineTo(X(i),Y(Math.min(0,out))):g.moveTo(X(i),Y(Math.min(0,out)))}g.stroke();
    const gr=ctx&&M.cmp&&o.on?Math.min(24,-M.cmp.reduction):0;g.fillStyle=k.fg;g.globalAlpha=.2;g.fillRect(W-18*d,4,12*d,H-8);g.globalAlpha=1;g.fillStyle=col;g.fillRect(W-18*d,4,12*d,(H-8)*gr/24);lab('GR '+gr.toFixed(1),W-80*d,H-6*d)}
  else if(id==='ms'&&msN){const msY=db=>clamp(H*.55-db*(H*.03),2,H-2);g.globalAlpha=.25;g.fillStyle=k.fg;g.fillRect(0,msY(0),W,d);[[100,'100'],[1000,'1k'],[10000,'10k']].forEach(([f,l])=>{const x=Math.log(f/FF[0])/Math.log(FF[159]/FF[0])*W;g.globalAlpha=.15;g.fillRect(x,0,d,H);lab(l,x+3*d,H-4*d)});
    msN.lp.frequency.value=Math.min(20000,180*Math.pow(110,o.mcut));msN.lp.Q.value=.7+o.mres*14;msN.hp.frequency.value=msHp(o.mhp);msN.hp.Q.value=.7+(o.mhres||0)*14;msN.mid.frequency.value=msMf(o.mmf);msN.mid.gain.value=msMg(o.mmid);msN.air.gain.value=msAir(o.mair);
    const db=new Float32Array(160);[o.mcut<.999||o.mres?msN.lp:0,o.mhp>0||o.mhres?msN.hp:0,msN.mid,msN.air].filter(Boolean).forEach(n=>{n.getFrequencyResponse(FF,EM,EP);for(let i=0;i<160;i++)db[i]+=20*Math.log10(EM[i]||1e-6)});
    g.beginPath();for(let i=0;i<160;i++){const x=i/159*W,y=msY(db[i]);i?g.lineTo(x,y):g.moveTo(x,y)}g.globalAlpha=1;g.strokeStyle=k.fg;g.lineWidth=2.2*d;g.stroke();g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.globalAlpha=.15;g.fillStyle=k.fg;g.fill()}
  g.globalAlpha=1}
let fltN=null,msN=null;try{const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,oc=new OC(1,128,44100);fltN=oc.createBiquadFilter();const B=t=>{const f=oc.createBiquadFilter();f.type=t;return f};msN={lp:B('lowpass'),hp:B('highpass'),mid:B('peaking'),air:B('highshelf')};msN.hp.Q.value=.7;msN.mid.Q.value=.9;msN.air.frequency.value=9000}catch(e){}
const FXLIVE=['sc','cho','flt','cmp'];
function drawFxLive(){FXLIVE.forEach(drawFxG)}
$('#fxNav').addEventListener('click',e=>{const led=e.target.closest('.fcled'),b=e.target.closest('button');if(!b)return;const id=b.dataset.go;if(led){const o=fxObj(id);if(!o)return;o.on=!o.on;applyMaster();rerenderCard(id);save();return}fxShow(id)});
function fxShow(id){fxOpen=id;renderFxNav();$$('#fxList .fxc').forEach(c=>c.classList.toggle('sh',c.id!=='fx_'+id));fxCv[id]=null;requestAnimationFrame(()=>drawFxG(id))}
$('#fxList').addEventListener('click',e=>{const h=e.target.closest('.fxh');if(!h||e.target.closest('button'))return;const id=h.parentElement.id.slice(3);if(fxOpen!==id)fxShow(id)});
$('#fxList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const box=b.closest('[data-fx]')||b,id=box.dataset.fx,o=fxObj(id);if(!o)return;
  if(b.dataset.act==='on')o.on=!o.on;else if(b.dataset.act==='tog')o[b.dataset.key]=!o[b.dataset.key];
  else if(box.classList.contains('fxs')){const key=box.dataset.key,v=b.dataset.v;o[key]=typeof FXD[id][key]==='number'?+v:v}else return;
  applyMaster();rerenderCard(id);save()});
function setFxVal(id,key,v){const o=fxObj(id);o[key]=v;const f=FXI[id].k.find(x=>x[0]===key),txt=f[2](v);
  [['k_','o_'],['b_','ob_'],['m_','om_']].forEach(([ki,oi])=>{const inp=$('#'+ki+id+'_'+key),out=$('#'+oi+id+'_'+key);if(inp&&+inp.value!==Math.round(v*1000))inp.value=Math.round(v*1000);if(inp)inp.style.setProperty('--p',Math.round(v*100)+'%');if(out)out.textContent=txt});
  applyMaster();if(key==='mvol')updMixUI();else updDock();drawFxG(id);saveSoon()}
$('#fxList').addEventListener('input',e=>{const el=e.target;if(!el.dataset.key||!el.dataset.fx)return;setFxVal(el.dataset.fx,el.dataset.key,el.value/1000)});
const lpos=(d,lo,hi)=>'calc(9px + (100% - 18px) * '+((d-lo)/(hi-lo)).toFixed(4)+')',limThr=()=>(S.lim-1)*12-S.lig*12;
const limTk=(lo,hi,def,defLbl)=>{const st=[];for(let d=lo;d<=hi+1e-9;d+=3)st.push(d);return st.map(d=>`<i class="m" style="left:${lpos(d,lo,hi)}"></i>`).join('')+`<i class="c" style="left:${lpos(def,lo,hi)}"></i>`+st.filter(d=>(d%6===0||d===lo||d===hi)&&Math.abs(d-def)>1.4).map(d=>`<span style="left:${lpos(d,lo,hi)}">${d>0?'+':''}${d}</span>`).join('')+`<span class="c${def===lo?' l':''}" style="left:${lpos(def,lo,hi)}">${defLbl}</span>`};
let limInLv=0,limOpen=true,limGR=0;
const MSP=['mhp','mhres','mcut','mres','mmid','mmf','mair','mwid'],MSY=['pun','mdrive'],TLP=['swing','hum'];
function syncMstTog(){const t=$('#mstTog'),p=$('#mixMstFx');if(t)t.setAttribute('aria-expanded',String(!p.hidden))}
const msKn=keys=>keys.map(key=>{const f=FXI.ms.k.find(x=>x[0]===key);return`<div class="k"><label for="m_ms_${key}">${f[1]} <output id="om_ms_${key}">${f[2](S[key])}</output></label><input id="m_ms_${key}" data-key="${key}" type="range" min="0" max="1000" value="${Math.round(S[key]*1000)}" style="--p:${Math.round(S[key]*100)}%"></div>`}).join('');
/* Swing y Humanizar son del ritmo: van en Herramientas, no en Master (v4.4) */
function renderMstFx(){$('#mstTon').innerHTML=msKn(MSP);$('#mstDyn').innerHTML=msKn(MSY);$('#tlK').innerHTML=msKn(TLP);$('#mstDc').setAttribute('aria-pressed',!!S.dcomp);mstG()}
function mstG(){fxCv.ms=null;if(S.tab==='mst')drawFxG('ms')}
$('#mstDc').addEventListener('click',()=>{S.dcomp=!S.dcomp;$('#mstDc').setAttribute('aria-pressed',S.dcomp);applyAll();save()});
$('#mixMstFx').addEventListener('input',e=>{const el=e.target;if(el.dataset.key)setFxVal('ms',el.dataset.key,el.value/1000)});$('#tlK').addEventListener('input',e=>{const el=e.target;if(el.dataset.key)setFxVal('ms',el.dataset.key,el.value/1000)});
dblTap($('#mixMstFx'),'input[type=range]',el=>setFxVal('ms',el.dataset.key,MSD[el.dataset.key]));dblTap($('#tlK'),'input[type=range]',el=>setFxVal('ms',el.dataset.key,MSD[el.dataset.key]));
function renderMixLim(){const fl=FXI.ms.k.find(x=>x[0]==='lim')[2],fg=FXI.ms.k.find(x=>x[0]==='lig')[2];
  $('#mixLim').innerHTML=`<div class="k"><button type="button" class="limh" id="limTog" aria-expanded="${limOpen}" aria-controls="limBody"><i class="lchev" aria-hidden="true">\u25be</i><span>Limitador</span><output id="ob_ms_lim">${fl(S.lim)}</output></button>
    <div id="limBody"${limOpen?'':' hidden'}><div class="limin" aria-hidden="true" title="Nivel de entrada (de -48 a +12 dB). Raya fina: 0 dB. Raya gruesa: donde empieza a limitar (techo menos entrada). Pasar de 0 dB aqu\u00ed no es un fallo: el limitador lo atenua."><i id="limInBar"></i><u class="lim0" style="left:80%"></u><b id="limThr"></b><span id="limInTx">ENTRADA</span></div>
    <div class="limrow"><span class="limlb">TECHO <small>solo atenua lo que pase de aqu\u00ed</small></span></div>
    <input id="b_ms_lim" data-key="lim" type="range" min="0" max="1000" value="${Math.round(S.lim*1000)}" aria-label="Techo del limitador">
    <div class="limtk" aria-hidden="true">${limTk(-12,0,-1,'-1 \u00b7 def.')}</div>
    <div class="limrow"><span class="limlb">ENTRADA <small>sube la se\u00f1al antes de limitar</small></span><output id="ob_ms_lig">${fg(S.lig)}</output></div>
    <input id="b_ms_lig" data-key="lig" type="range" min="0" max="1000" value="${Math.round(S.lig*1000)}" aria-label="Ganancia de entrada del limitador">
    <div class="limtk" aria-hidden="true">${limTk(0,12,0,'0 \u00b7 def.')}</div></div></div>`}
function paintLimIn(){const b=$('#limInBar'),m=$('#limThr'),t=$('#limInTx');if(!b||!m)return;const db=limInLv>1e-5?20*Math.log10(limInLv):-99,p=clamp((db+48)/60,0,1),th=limThr();
  b.style.transform='scaleX('+p.toFixed(3)+')';m.style.left=(clamp((th+48)/60,0,1)*100).toFixed(2)+'%';b.classList.toggle('over',db>th);b.classList.toggle('hot',db>0);limGR=db>th?db-th:0;if(t)t.textContent='ENTRADA '+(db<-90?'-\u221e':(db>0?'+':'')+db.toFixed(1))+' dB'+(limGR>.05?' \u00b7 RED. '+limGR.toFixed(1)+' dB':'')}
$('#mixLim').addEventListener('input',e=>{const el=e.target;if(el.dataset.key)setFxVal('ms',el.dataset.key,el.value/1000)});
dblTap($('#mixLim'),'input[type=range]',el=>setFxVal('ms',el.dataset.key,MSD[el.dataset.key]));

$('#fxList').addEventListener('change',e=>{if(e.target.dataset.fx==='rev'&&e.target.dataset.key==='size')setIR()});
dblTap($('#fxList'),'input[type=range][data-fx]',el=>{const id=el.dataset.fx,key=el.dataset.key,v=fxDef(id,key);fxObj(id)[key]=v;el.value=Math.round(v*1000);el.dispatchEvent(new Event('input',{bubbles:true}));if(key==='size')setIR()});
window.addEventListener('resize',()=>{for(const k in fxCv)fxCv[k]=null;if(sT()==='fx')FXDEF.forEach(d=>drawFxG(d.id));mstG()});
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.k;if(!k||!K[k])return;K[k](e.target.value/100);const o=$('#o_'+k);if(o)o.textContent=e.target.value;saveSoon()});

/* ---------- skins ---------- */
function skin(n){S.skin=n;document.documentElement.setAttribute('data-skin',n);
  $$('#skins button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===n));eqCol=null;fxCol=null;if(sT()==='fx')FXDEF.forEach(d=>drawFxG(d.id));mstG();readCols();drawLcd()}
/* fondo del chasis (v3.1): ajuste del dispositivo, independiente del color de las luces */
const BGS=[['obs','Obsidiana','#11151f'],['negro','Negro','#1b1d21'],['grafito','Grafito','#2c2f34'],['noche','Azul noche','#152034'],['acero','Gris acero','#4a5058'],['plata','Plata','#cfd2d6']];
function bgSet(n){if(!BGS.some(b=>b[0]===n))n='obs';S.bg=n;const de=document.documentElement;if(n==='negro')de.removeAttribute('data-bg');else de.setAttribute('data-bg',n);const m=$('meta[name="theme-color"]');if(m)m.content=BGS.find(b=>b[0]===n)[2];
  $$('#bgs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===n));skin(S.skin)}
BGS.forEach(s=>{const b=document.createElement('button');b.className='sk';b.dataset.k=s[0];b.textContent=s[1];b.style.setProperty('--cs',s[2]);b.style.setProperty('--ca',s[2]);b.addEventListener('click',()=>{bgSet(s[0]);save()});$('#bgs').appendChild(b)});
/* ---------- DISEÑO (v4.3): Obsidiana o Clásico (el de la v4.0). Es un ajuste del dispositivo. El CSS de Obsidiana va bajo data-ui="obs"; aquí se cambian colores, mandos y dibujos. Cada diseño recuerda sus luces y su fondo ---------- */
const UIS=[['obs','Obsidiana','#11151f','#22d3ee'],['cla','Clásico','#1b1d21','#ff6a1a']],OBM={'#a78bfa':'#a98bff','#38bdf8':'#4db8ff','#fb7185':'#ff764d','#2dd4bf':'#4de0c8','#fbbf24':'#ffd24d','#e879f9':'#ff6ad5','#34d399':'#b6e35a'};let palCla=false;
function palSet(){const cla=!OBS(),de=document.documentElement;de.dataset.ui=S.ui;CHU[S.ui].forEach((c,i)=>{CHC[i]=c;de.style.setProperty('--h'+i,c)});de.style.setProperty('--bcd',cla?'#ff9f43':'#f59e0b');de.style.setProperty('--bcs',cla?'#a98bff':'#a78bfa');
  if(cla===palCla)return false;palCla=cla;const M=cla?OBM:Object.fromEntries(Object.entries(OBM).map(([a,b])=>[b,a])),f=c=>M[c]||c;FXDEF.forEach(d=>{d.c=f(d.c)});for(const k in FXG)FXG[k][1]=f(FXG[k][1]);[BCOL,PCOL].forEach(a=>a.forEach((c,i)=>{a[i]=f(c)}));for(const k in LCOL)LCOL[k]=f(LCOL[k]);return true}
function uiApply(){const ch=palSet();$$('#uis button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===S.ui));knScan();
  mtEl.forEach(e=>{if(e){e._h=undefined;e.style.transform=''}});mkEl.forEach(e=>{if(e){e._k=0;e.style.opacity='0'}});['#vuPk','#vuRms'].forEach(q=>{$(q).style.transform=$(q).style.clipPath=''});cvDirty=eqDirty=true;for(const k in fxCv)fxCv[k]=null;
  if(ch){renderFx();renderSong();if(sT()==='eq')renderEq()}knScan();bgSet(S.bg)}
function uiSet(n){if(n===S.ui||!CHU[n])return;S.look[S.ui]=[S.skin,S.bg];S.ui=n;[S.skin,S.bg]=S.look[n];uiApply();upd();updMixUI();kick();save()}
UIS.forEach(s=>{const b=document.createElement('button');b.className='sk';b.dataset.k=s[0];b.textContent=s[1];b.style.setProperty('--cs',s[2]);b.style.setProperty('--ca',s[3]);b.addEventListener('click',()=>uiSet(s[0]));$('#uis').appendChild(b)});
SKINS.forEach(s=>{const b=document.createElement('button');b.className='sk';b.dataset.k=s[0];b.textContent=s[1];b.style.setProperty('--cs',s[2]);b.style.setProperty('--ca',s[3]);b.addEventListener('click',()=>{skin(s[0]);save()});$('#skins').appendChild(b)});

/* ---------- visuals, style, stage, undo, iOS ---------- */
const cv=$('#scope'),cx=cv.getContext('2d'),tb=new Uint8Array(2048),fbin=new Uint8Array(1024),cols={fg:'#43e3f2',led:'#22d3ee',font:'monospace',sc:'#22d3ee',f0:'#6d28d9',f1:'#8b5cf6',f2:'#ddd6fe'},wf=new Float32Array(2048);
function readCols(){const cs=getComputedStyle(document.documentElement);cols.fg=cs.getPropertyValue('--lcdfg').trim()||cols.fg;cols.led=cs.getPropertyValue('--led').trim()||cols.led;cols.font=getComputedStyle(cv).fontFamily||'monospace';[['sc','--scope'],['f0','--fft0'],['f1','--fft1'],['f2','--fft2']].forEach(([k,v])=>{cols[k]=cs.getPropertyValue(v).trim()||cols[k]})}
let cvDirty=true;function fit(){if(!cvDirty)return;cvDirty=false;const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1,w=Math.round(r.width*d),h=Math.round(r.height*d);if(w&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h}}
const lcdPk=new Float32Array(48);
/* pantalla del diseño Clásico */
function drawLcdC(W,H,d){
  cx.fillStyle=cols.fg;cx.globalAlpha=.08;for(let i=1;i<8;i++)cx.fillRect(Math.round(i*W/8),0,1,H);for(let i=1;i<4;i++)cx.fillRect(0,Math.round(i*H/4),W,1);cx.globalAlpha=1;
  if(S.lcdv==='wave'){cx.globalAlpha=.3;cx.fillRect(0,Math.round(H/2),W,1);cx.globalAlpha=1;
    const lw=Math.max(1.5,H/30);cx.strokeStyle=cols.fg;cx.lineJoin='round';cx.beginPath();
    if(ctx){M.ana.getByteTimeDomainData(tb);let s=0;for(let i=1;i<1024;i++){if(tb[i-1]<128&&tb[i]>=128){s=i;break}}
      for(let i=0;i<1024;i+=2){const x=i/1023*W,y=H/2-(tb[s+i]-128)/128*H*.46;i?cx.lineTo(x,y):cx.moveTo(x,y)}}
    else{cx.moveTo(0,H/2);cx.lineTo(W,H/2)}cx.globalAlpha=.22;cx.lineWidth=lw*3.2;cx.stroke();cx.globalAlpha=1;cx.lineWidth=lw;cx.stroke()}
  else{const B=40,bw=W/B,ny=ctx?ctx.sampleRate/2:22050,lab=10*d;if(ctx)M.ana.getByteFrequencyData(fbin);
    const gr=cx.createLinearGradient(0,H,0,0);gr.addColorStop(0,cols.led);gr.addColorStop(1,cols.fg);
    cx.globalAlpha=.1;cx.fillStyle=cols.led;cx.fillRect(0,0,Math.log(120/30)/Math.log(16000/30)*W,H-lab);cx.globalAlpha=1;
    for(let b=0;b<B;b++){const f0=30*Math.pow(16000/30,b/B),f1=30*Math.pow(16000/30,(b+1)/B),i0=Math.floor(f0/ny*1024),i1=Math.max(i0+1,Math.ceil(f1/ny*1024));
      let m=0;if(ctx)for(let i=i0;i<i1&&i<1024;i++)m=Math.max(m,fbin[i]);
      const v=m/255,hh=H-lab-2,h=Math.max(1,v*v*hh);lcdPk[b]=Math.max(v*v,lcdPk[b]-.024);
      cx.fillStyle=gr;cx.globalAlpha=.9;cx.fillRect(b*bw+1,H-lab-h,Math.max(1,bw-2),h);
      cx.globalAlpha=1;cx.fillStyle=cols.fg;cx.fillRect(b*bw+1,H-lab-lcdPk[b]*hh-2*d,Math.max(1,bw-2),1.5*d)}
    cx.font=`${8*d}px ${cols.font}`;cx.globalAlpha=.6;cx.fillStyle=cols.fg;
    [[100,'100'],[1000,'1k'],[10000,'10k']].forEach(([f,l])=>{const x=Math.log(f/30)/Math.log(16000/30)*W;cx.fillText(l,Math.min(x+2*d,W-18*d),H-2*d)});cx.globalAlpha=1}}
function drawLcd(){if(S.lcdv==='info')return;fit();const W=cv.width,H=cv.height;if(!W)return;cx.clearRect(0,0,W,H);const d=window.devicePixelRatio||1;
  if(!OBS()){drawLcdC(W,H,d);return}
  const hair=Math.max(1,Math.round(d/2)),fnt=9*d;cx.font=`${fnt}px ${cols.font}`;
  if(S.lcdv==='wave'){/* osciloscopio: retícula de 10 x 8 con marcas en los ejes y trazo vectorial con halo */
    const m=H/2,A=H*.44;cx.fillStyle=cols.sc;cx.globalAlpha=.13;for(let i=1;i<10;i++)cx.fillRect(Math.round(i*W/10),0,hair,H);for(let i=1;i<8;i++)cx.fillRect(0,Math.round(i*H/8),W,hair);
    cx.globalAlpha=.4;cx.fillRect(0,Math.round(m),W,hair);cx.fillRect(Math.round(W/2),0,hair,H);for(let i=1;i<50;i++)cx.fillRect(Math.round(i*W/50),Math.round(m-2*d),hair,4*d);for(let i=1;i<16;i++)cx.fillRect(Math.round(W/2-2*d),Math.round(i*H/16),4*d,hair);
    cx.globalAlpha=.7;cx.fillText('+1',3*d,fnt);cx.fillText('−1',3*d,H-3*d);
    cx.strokeStyle=cols.sc;cx.lineJoin='bevel';cx.lineCap='butt';cx.beginPath();
    if(ctx){M.ana.getFloatTimeDomainData(wf);let s=0;for(let i=1;i<1024;i++)if(wf[i-1]<0&&wf[i]>=0){s=i;break}
      const N=1024,q=Math.max(1,Math.round(N/Math.min(W,512)));for(let i=0;i<N;i+=q){const x=i/(N-1)*W,y=m-clamp(wf[s+i],-1.05,1.05)*A;i?cx.lineTo(x,y):cx.moveTo(x,y)}}
    else{cx.moveTo(0,m);cx.lineTo(W,m)}
    cx.globalAlpha=.24;cx.lineWidth=4*d;cx.stroke();cx.globalAlpha=1;cx.lineWidth=1.3*d;cx.stroke()}
  else{/* espectro: bloques con degradado vertical, pico retenido y guías de frecuencia y nivel */
    const B=48,bw=W/B,ny=ctx?ctx.sampleRate/2:22050,lab=12*d,hh=H-lab,sg=Math.max(3,Math.round(3*d)),gp=Math.max(1,Math.round(d*.8)),lx=f=>Math.log(f/30)/Math.log(16000/30)*W;if(ctx)M.ana.getByteFrequencyData(fbin);
    const gr=cx.createLinearGradient(0,hh,0,0);gr.addColorStop(0,cols.f0);gr.addColorStop(.45,cols.f1);gr.addColorStop(1,cols.f2);
    for(let b=0;b<B;b++){const f0=30*Math.pow(16000/30,b/B),f1=30*Math.pow(16000/30,(b+1)/B),i0=Math.floor(f0/ny*1024),i1=Math.max(i0+1,Math.ceil(f1/ny*1024));
      let m=0;if(ctx)for(let i=i0;i<i1&&i<1024;i++)m=Math.max(m,fbin[i]);
      const v=m/255,n=Math.max(1,Math.round(v*v*hh/(sg+gp))),x=Math.round(b*bw),w=Math.max(1,Math.round((b+1)*bw)-x-gp);lcdPk[b]=Math.max(v*v,lcdPk[b]-.024);
      cx.fillStyle=gr;cx.globalAlpha=1;for(let j=0;j<n;j++)cx.fillRect(x,hh-(j+1)*(sg+gp)+gp,w,sg);
      const j=Math.round(lcdPk[b]*hh/(sg+gp));if(j>n){cx.fillStyle=cols.f2;cx.fillRect(x,Math.max(0,hh-j*(sg+gp)+gp),w,Math.max(1,sg/2))}}
    cx.fillStyle=cols.f2;for(let i=1;i<4;i++){cx.globalAlpha=.16;cx.fillRect(0,Math.round(i*hh/4),W,hair)}
    [[50,'50'],[100,'100'],[500,'500'],[1000,'1k'],[5000,'5k'],[10000,'10k']].forEach(([f,l])=>{const x=lx(f);cx.globalAlpha=.22;cx.fillRect(Math.round(x),0,hair,hh);cx.globalAlpha=.8;cx.fillText(l,Math.min(x+2*d,W-20*d),H-2*d)});cx.globalAlpha=1}}
const LV=[['info',''],['wave','ONDA'],['spec','ESPECTRO · 30 Hz – 16 kHz']];
function setLcd(v){cvDirty=true;if(!LV.some(x=>x[0]===v))v='info';S.lcdv=v;$('#lcd').dataset.v=v;$('#md').textContent=LV.find(x=>x[0]===v)[1];drawLcd();kick()}
const lcdNext=()=>{const i=LV.findIndex(x=>x[0]===S.lcdv);setLcd(LV[(i+1)%3][0]);saveSoon()};
/* deslizar el dedo por la pantalla LCD cambia de patrón (← siguiente, → anterior); un toque sigue cambiando info/onda/espectro */
let lcdSw=null,lcdSwiped=false;
$('#lcd').addEventListener('pointerdown',e=>{lcdSw={x:e.clientX,y:e.clientY,id:e.pointerId};lcdSwiped=false});
$('#lcd').addEventListener('pointerup',e=>{const s=lcdSw;lcdSw=null;if(!s||s.id!==e.pointerId)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;
  if(Math.abs(dx)>45&&Math.abs(dy)<35){lcdSwiped=true;if(navigator.vibrate)try{navigator.vibrate(8)}catch(err){}goPat(dx<0?1:-1)}});
$('#lcd').addEventListener('pointercancel',()=>{lcdSw=null});
$('#lcd').addEventListener('click',()=>{if(lcdSwiped){lcdSwiped=false;return}lcdNext()});
/* barra de volumen dentro de la LCD */
const lvEl=$('#lvol'),lvR=$('#lvr'),lvO=$('#lvo'),lvM=$('#lmute');let lvT=0,lvX=0;
['pointerdown','pointerup','click','keydown'].forEach(ev=>lvEl.addEventListener(ev,e=>e.stopPropagation()));
function updLvol(){const p=Math.round(S.ovol*100),m=S.omute||p===0;lvR.value=p;lvO.textContent=m?'MUTE':p+'%';lvM.innerHTML=IC(m?'mute':p<40?'spk1':'spk');lvM.setAttribute('aria-pressed',m);lvM.setAttribute('aria-label',m?'Quitar silencio':'Silenciar')}
lvR.addEventListener('input',()=>{S.ovol=+lvR.value/100;if(S.ovol>0)S.omute=false;applyOut();updLvol();saveSoon()});
lvR.addEventListener('pointerdown',e=>{const n=performance.now();if(n-lvT<320&&Math.abs(e.clientX-lvX)<24){e.preventDefault();S.ovol=1;S.omute=false;applyOut();updLvol();saveSoon();flash('VOLUMEN 100%')}lvT=n;lvX=e.clientX});
lvM.addEventListener('click',()=>{if(S.ovol===0)S.ovol=.8;S.omute=!S.omute;applyOut();updLvol();saveSoon()});
updLvol();
$('#lcd').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();lcdNext()}});
window.addEventListener('resize',()=>{bumpLA();cvDirty=true;drawLcd()});
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{readCols();drawLcd()})}catch(e){}

let wl=null;
function setStage(on){bumpLA();S.stage=on;const de=document.documentElement;
  if(on){de.setAttribute('data-stage','');showTab('seq');
    try{const p=de.requestFullscreen&&de.requestFullscreen();if(p&&p.catch)p.catch(()=>{})}catch(e){}
    reqWL()}
  else{de.removeAttribute('data-stage');
    try{if(document.fullscreenElement){const p=document.exitFullscreen();if(p&&p.catch)p.catch(()=>{})}}catch(e){}
    try{if(wl)wl.release()}catch(e){}wl=null}
  $('#stage').setAttribute('aria-pressed',on);setTimeout(()=>{cvDirty=true;drawLcd()},80)}
$('#stage').addEventListener('click',()=>{setTools(false);setStage(!S.stage)});
/* luces extra (LED de canal, pulso, puntos del LCD): apagadas por defecto para gastar menos; solo queda el cursor del secuenciador */
const lightsB=$('#lightsB');
const setLights=()=>{document.documentElement.dataset.lights=S.lights?'1':'0';lightsB.setAttribute('aria-pressed',S.lights);
  if(!S.lights){pulse=0;if(glowEl)glowEl.style.opacity='0';fl.fill(0);rnLed.forEach(e=>{e.style.opacity=''});chipLed.forEach(e=>{if(e)e.style.opacity=''});try{padEl.forEach(e=>{if(e)e.style.opacity=''})}catch(err){}}updLcd()};
/* latencia del audio: Rápido (pads inmediatos, más riesgo de cortes), Equilibrado, Estable (más margen, tarda más en sonar). Se aplica al recargar. */
const LATN={interactive:'Rápido',balanced:'Equilibrado',playback:'Estable'},latB=$('#latB');
const LATD={interactive:'MENOS búfer · menos retraso · más riesgo de cortes',balanced:'búfer MEDIO · retraso y cortes equilibrados',playback:'MÁS búfer · más retraso · menos cortes'};
const setLat=()=>{latB.innerHTML='<span class="tt"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 8h10M18 8h2M4 16h2M10 16h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="8" r="2.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="16" r="2.2" fill="none" stroke="currentColor" stroke-width="2"/></svg>Audio</span><em class="st">'+LATN[S.lat]+'</em><small>'+LATD[S.lat]+'</small>'};setLat();
/* retardo al desconectar un efecto apagado: más espera = salida más limpia; menos = más riesgo de clics. Se aplica al momento. */
const XFN={fast:'Rápido',normal:'Normal',safe:'Seguro'},fadeB=$('#fadeB');
const XFT={fast:'40 ms · menos espera · más riesgo de clics',normal:'100 ms · equilibrado',safe:'250 ms · más espera · salida más limpia'};
const setXf=()=>{fadeB.innerHTML='<span class="tt"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 12h4l3-7 4 14 3-7h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Cortes</span><em class="st">'+XFN[S.xfade]+'</em><small>'+XFT[S.xfade]+'. Al apagar un efecto espera ese tiempo antes de cortarlo.</small>'};setXf();
fadeB.addEventListener('click',()=>{const o=['fast','normal','safe'];S.xfade=o[(o.indexOf(S.xfade)+1)%3];setXf();saveSoon();flash('CORTES '+XFN[S.xfade].toUpperCase())});
latB.addEventListener('click',()=>{const o=['interactive','balanced','playback'];S.lat=o[(o.indexOf(S.lat)+1)%3];setLat();saveFlush&&saveSoon();flash('AUDIO '+LATN[S.lat].toUpperCase()+' · AL RECARGAR')});
lightsB.addEventListener('click',()=>{S.lights=!S.lights;setLights();saveSoon();flash(S.lights?'LUCES EXTRA: SÍ':'LUCES EXTRA: NO (AHORRA BATERÍA)')});setLights();
$('#stageX').addEventListener('click',()=>setStage(false));
/* pantalla completa (si el navegador la ofrece; en iPhone: Compartir → Añadir a pantalla de inicio) */
const fsB=$('#fs');if(!document.documentElement.requestFullscreen)fsB.hidden=true;
fsB.addEventListener('click',()=>{setTools(false);try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen({navigationUI:'hide'})}catch(e){}});
document.addEventListener('fullscreenchange',()=>fsB.setAttribute('aria-pressed',!!document.fullscreenElement));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.stage)setStage(false)});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&S.stage)setStage(false)});

/* historial global (v2.58): guarda todo el proyecto (patrones, canales, FX, EQ, master, canción, tempo...). Cada cambio que guarda
   se agrupa en un paso tras 0,6 s de calma; snap() cierra el paso anterior antes de una edición suelta; grabar con pads es un solo paso */
var UNDO=[],REDO=[],HMAX=100,histCur=null,histT=0,histHold=false;
/* las bandas de EQ se crean la primera vez que se leen: se leen aquí para que no parezcan un cambio */
const histSer=()=>{C.forEach(eqbOf);eqbOf(S.meq);return JSON.stringify({P:packP(P),C,s:PROJ.map(k=>S[k])})};
function histCommit(){clearTimeout(histT);histT=0;if(!histCur)return false;const n=histSer();if(n===histCur){hBtn();return false}UNDO.push(histCur);if(UNDO.length>HMAX)UNDO.shift();REDO.length=0;histCur=n;hBtn();return true}
var histPtr=new Set();
function histMark(){if(!histCur)return;const u=document.getElementById('undo');if(u)u.disabled=false;if(histHold||histPtr.size)return;clearTimeout(histT);histT=setTimeout(histCommit,600)}
/* mientras haya un dedo apoyado (arrastrando un deslizador, pausando sin soltar...) no se cierra ningún paso: todo el gesto es uno */
document.addEventListener('pointerdown',e=>{if(histT)histCommit();histPtr.add(e.pointerId)},true);
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{histPtr.delete(e.pointerId);if(!histPtr.size&&!histHold&&histCur){clearTimeout(histT);histT=setTimeout(histCommit,300)}},true));
window.addEventListener('blur',()=>histPtr.clear());document.addEventListener('visibilitychange',()=>{if(document.hidden)histPtr.clear()});
const H_FX=['cho','flt','cr','cmp','rev','dly','sc'],H_MS=['hum','mres','mhp','mhres','mmid','mmf','mair','mwid','mdrive','mcut','pun','mvol','lim','lig','swing'],H_SG=['song','lanes','chain','chainSet'],H_SN=['awave','lwave','wave','layer','root','scale'],H_MIX=['vol','pan','mute','solo','rev','dly','sc'];
function histWhat(a,b){const x=JSON.parse(a),y=JSON.parse(b),w=new Set(),ne=(m,n)=>JSON.stringify(m)!==JSON.stringify(n);
  if(ne(x.P,y.P))w.add('SECUENCIA');
  y.C.forEach((c,i)=>Object.keys(c).forEach(k=>{if(ne(c[k],x.C[i]&&x.C[i][k]))w.add(k==='eqb'?'EQ':H_MIX.includes(k)?'MEZCLA':'CANAL')}));
  PROJ.forEach((k,i)=>{if(ne(x.s[i],y.s[i]))w.add(k==='meq'?'EQ MASTER':H_FX.includes(k)?'FX':H_MS.includes(k)?'MASTER':H_SG.includes(k)?'CANCIÓN':k==='bpm'?'TEMPO':'SONIDO')});
  return [...w].slice(0,2).join(' + ')}
function hApply(js){const o=JSON.parse(js),oc=C,osz=S.rev?S.rev.size:0,odm=S.rev?S.rev.damp:0;
  P=unpackP(o.P);C=CH.map((_,i)=>Object.assign(CHDEF(i),o.C[i]||{}));C.forEach(fixC);PROJ.forEach((k,i)=>{if(o.s[i]!==undefined)S[k]=JSON.parse(JSON.stringify(o.s[i]))});
  S.meq=Object.assign({},EQD,S.meq);mergeFx();fixSong();syncSmp();rs.value=S.root;ss.value=S.scale;
  applyAll();if(S.rev&&(S.rev.size!==osz||S.rev.damp!==odm))setIR();
  if(C.some((c,i)=>Object.keys(c).some(k=>k!=='eqb'&&!H_MIX.includes(k)&&JSON.stringify(c[k])!==JSON.stringify(oc[i]&&oc[i][k]))))queueWarm();
  renderFx();renderMixLim();renderMstFx();updDock();renderCanal();updMixUI();if(sT()==='eq'){eqDirty=true;renderEq()}if(S.tab==='song')renderSong();upd();save()}
const hBtn=()=>{$('#undo').disabled=!UNDO.length;$('#redo').disabled=!REDO.length};
function snap(){histCommit()}
function hGo(from,to,msg){histCommit();if(!from.length)return;const prev=histCur;to.push(prev);histCur=from.pop();const w=histWhat(prev,histCur);hApply(histCur);histCur=histSer();hBtn();flash(msg+(w?': '+w:''))}
$('#undo').addEventListener('click',()=>hGo(UNDO,REDO,'DESHECHO'));
$('#redo').addEventListener('click',()=>hGo(REDO,UNDO,'REHECHO'));
document.addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey||e.key.toLowerCase()!=='z')return;const t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)&&t.type!=='range')return;
  e.preventDefault();e.shiftKey?hGo(REDO,UNDO,'REHECHO'):hGo(UNDO,REDO,'DESHECHO')});

/* v3.14 atajos de teclado (ordenador). No actúan mientras se escribe ni sobre un control al que se ha llegado con Tab */
const KSTEP='qwertyuiasdfghjk';
/* con ratón, un botón pulsado suelta el foco: si no, Espacio lo repetiría en vez de hacer Play (v4.4) */
if(matchMedia('(hover:hover) and (pointer:fine)').matches)document.addEventListener('click',e=>{const a=document.activeElement;if(e.detail>0&&a&&a.tagName==='BUTTON')a.blur()},true);
document.addEventListener('keydown',e=>{const t=e.target,k=e.key.length===1?e.key.toLowerCase():e.key,cmd=e.ctrlKey||e.metaKey;if(e.altKey||(t&&(/^(TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable||(t.tagName==='INPUT'&&t.type!=='range'))))return;
  if(cmd){if(e.shiftKey||String(getSelection()))return;if(k==='c'){e.preventDefault();$('#cpT').click()}else if(k==='v'&&CB){e.preventDefault();$('#paste').click()}return}
  if(t&&t!==document.body&&t.matches(':focus-visible')&&(k===' '||k.startsWith('Arrow')))return;
  const i='1234567890'.indexOf(k);
  if(k===' '){e.preventDefault();if(!e.repeat)$('#play').click()}
  else if(k==='Enter'&&t===document.body){if(S.play||paused)$('#stopb').click()}
  else if(e.shiftKey&&(k==='m'||k==='s')){toggleMS(S.ch,k);flash((k==='m'?'MUTE ':'SOLO ')+CH[S.ch][1])}
  else if(i>=0&&k.length===1){if(!e.repeat)selectCh(i)}
  else if(k==='ArrowUp'||k==='ArrowDown'){e.preventDefault();selectCh((S.ch+(k==='ArrowUp'?NCH-1:1))%NCH)}
  else if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();goPat(k==='ArrowRight'?1:-1)}
  else if(k==='Delete'||k==='Backspace'){e.preventDefault();$('#clear').click()}
  else if(k==='+'||k==='-')stepK('bpm',k==='+'?1:-1);
  else if(k.length===1&&KSTEP.includes(k)&&!e.repeat&&['seq','trk'].includes(S.tab))hit(S.ch,KSTEP.indexOf(k)+pgOff)});
function goPat(d){const i=(S.pat+d+NPAT)%NPAT;flash('PATRÓN '+PL[i]);selPat(i)}

function iosFix(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  try{const n=800,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,s)=>{for(let i=0;i<s.length;i++)b[o+i]=s.charCodeAt(i)};
    w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
    v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);b.fill(128,44);
    let s='';b.forEach(x=>{s+=String.fromCharCode(x)});const a=new Audio('data:audio/wav;base64,'+btoa(s));a.loop=true;a.setAttribute('playsinline','');
    const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}

/* ---------- EQ pro: hasta 8 bandas tipo Pro-Q (campana, shelf, cortes hasta 96 dB/oct, notch) ---------- */
let eqTgt=0,eqBand=0;
const eqObj=()=>eqTgt<NCH?C[eqTgt]:S.meq;
const EQMAXB=8,FMIN=10,FMAX=24000,EQR=24,EQFS=48000;
const BCOL=['#fb7185','#fbbf24','#2dd4bf','#38bdf8','#c58bff','#ff7ac8','#9be15d','#ffa94d'];
const EQC={bell:'peaking',ls:'lowshelf',hs:'highshelf',hp:'highpass',lp:'lowpass',nt:'notch'};
const EQN={hp:['Corte grave',IC('hp')],ls:['Shelf grave',IC('ls')],bell:['Campana',IC('bell')],nt:['Notch',IC('nt')],hs:['Shelf agudo',IC('hs')],lp:['Corte agudo',IC('lp')]};
const isCut=t=>t==='hp'||t==='lp',hasG=t=>t==='bell'||t==='ls'||t==='hs'||t==='nt',ntG=b=>b.g>=0?-24:Math.max(-24,b.g),effG=b=>b.t==='nt'?ntG(b):hasG(b.t)?b.g:0,effT=b=>b.t==='nt'&&ntG(b)>-24?'peaking':EQC[b.t],hasQ=t=>t==='bell'||t==='nt';
function eqbOf(o){if(!Array.isArray(o.eqb)){const a=[];EQB.forEach(b=>{const g=gv(o,b.g,0);if(g)a.push({on:1,t:b.t==='lowshelf'?'ls':b.t==='highshelf'?'hs':'bell',f:gv(o,b.f,b.df),g,q:1.1,s:24})});o.eqb=a}return o.eqb}
const bwQ=n=>{const N=2*n,a=[];for(let k=1;k<=n;k++)a.push(1/(2*Math.cos(Math.PI*(2*k-1)/(2*N))));return a};
function mkEq(x){x=x||ctx;const e={x,i:x.createGain(),o:x.createGain(),sig:'',ns:[]};e.i.connect(e.o);return e}
function eqBuild(e,list){try{e.i.disconnect()}catch(_){}e.ns.forEach(a=>a.forEach(n=>{try{n.disconnect()}catch(_){}}));
  e.ns=list.map(b=>{const T=effT(b);if(isCut(b.t))return bwQ(b.s/12).map(q=>{const n=e.x.createBiquadFilter();n.type=T;n.Q.value=20*Math.log10(q);return n});
    const n=e.x.createBiquadFilter();n.type=T;return[n]});
  let prev=e.i;e.ns.forEach(a=>a.forEach(n=>{prev.connect(n);prev=n}));prev.connect(e.o)}
let eqDefaultOn=(()=>{try{return localStorage.getItem('pulsoEqDefaultOn')!=='0'}catch(e){return true}})();
function setEq(e,o,t){const list=eqbOf(o).filter(b=>b.on&&eqDefaultOn),sig=(eqDefaultOn?'1':'0')+list.map(b=>b.t+(isCut(b.t)?b.s:'')+(effT(b)==='peaking'&&b.t==='nt'?'p':'')).join(),rb=sig!==e.sig;if(rb){e.sig=sig;eqBuild(e,list)}
  const mx=e.x.sampleRate*.45;list.forEach((b,k)=>{const f=clamp(b.f,FMIN,mx);e.ns[k].forEach(n=>{if(rb)n.frequency.value=f;else n.frequency.setTargetAtTime(f,t,.02);
    if(hasG(b.t)){if(rb)n.gain.value=effG(b);else n.gain.setTargetAtTime(effG(b),t,.02)}
    if(hasQ(b.t)){if(rb)n.Q.value=b.q;else n.Q.setTargetAtTime(b.q,t,.02)}})})}
function applyCh(i){if(!ctx)return;const c=chs[i],p=C[i],t=ctx.currentTime,any=C.some(x=>x.solo);setEq(c.eq,p,t);
  if(c._drv!==p.drv){c._drv=p.drv;setShape(c.sh,p.drv)}c.dc.gain.setTargetAtTime(S.dcomp?1/drvRms(p.drv,.3):1,t,.03);c.lp.frequency.setTargetAtTime(180*Math.pow(110,p.flt),t,.02);c.vol.gain.setTargetAtTime(p.vol,t,.02);
  if(c.pan.pan)c.pan.pan.setTargetAtTime(i===SUBI?0:p.pan,t,.02);c.rs.gain.setTargetAtTime(p.rev,t,.02);c.ds.gain.setTargetAtTime(p.dly,t,.02);
  c.mg.gain.setTargetAtTime((p.mute||(any&&!p.solo))?0:1,t,.01)}
/* respuesta en frecuencia calculada en JS (RBJ) para dibujar la curva */
function bqCo(T,f,g,Q){const w=2*Math.PI*f/EQFS,c=Math.cos(w),s=Math.sin(w),A=Math.pow(10,g/40);let b0,b1,b2,a0,a1,a2,al;
  if(T==='lowshelf'||T==='highshelf'){al=s/2*Math.SQRT2;const sq=2*Math.sqrt(A)*al;
    if(T==='lowshelf'){b0=A*((A+1)-(A-1)*c+sq);b1=2*A*((A-1)-(A+1)*c);b2=A*((A+1)-(A-1)*c-sq);a0=(A+1)+(A-1)*c+sq;a1=-2*((A-1)+(A+1)*c);a2=(A+1)+(A-1)*c-sq}
    else{b0=A*((A+1)+(A-1)*c+sq);b1=-2*A*((A-1)+(A+1)*c);b2=A*((A+1)+(A-1)*c-sq);a0=(A+1)-(A-1)*c+sq;a1=2*((A-1)-(A+1)*c);a2=(A+1)-(A-1)*c-sq}}
  else{al=s/(2*Q);
    if(T==='peaking'){b0=1+al*A;b1=-2*c;b2=1-al*A;a0=1+al/A;a1=-2*c;a2=1-al/A}
    else if(T==='notch'){b0=1;b1=-2*c;b2=1;a0=1+al;a1=-2*c;a2=1-al}
    else if(T==='lowpass'){b0=(1-c)/2;b1=1-c;b2=b0;a0=1+al;a1=-2*c;a2=1-al}
    else{b0=(1+c)/2;b1=-(1+c);b2=b0;a0=1+al;a1=-2*c;a2=1-al}}
  return[b0/a0,b1/a0,b2/a0,a1/a0,a2/a0]}
function bqDb(co,fr){const w=2*Math.PI*fr/EQFS,c1=Math.cos(w),s1=Math.sin(w),c2=Math.cos(2*w),s2=Math.sin(2*w),nr=co[0]+co[1]*c1+co[2]*c2,ni=-(co[1]*s1+co[2]*s2),dr=1+co[3]*c1+co[4]*c2,di=-(co[3]*s1+co[4]*s2);return 10*Math.log10((nr*nr+ni*ni)/(dr*dr+di*di)+1e-30)}
const bandCos=b=>isCut(b.t)?bwQ(b.s/12).map(q=>bqCo(EQC[b.t],b.f,0,q)):[bqCo(effT(b),b.f,effG(b),b.q)];
const FF=new Float32Array(160).map((_,i)=>20*Math.pow(1000,i/159)),EM=new Float32Array(160),EP=new Float32Array(160);
const NP=220,EF=new Float32Array(NP).map((_,i)=>FMIN*Math.pow(FMAX/FMIN,i/(NP-1)));
const fx2=(f,W)=>Math.log(f/FMIN)/Math.log(FMAX/FMIN)*W,x2f=(x,W)=>FMIN*Math.pow(FMAX/FMIN,clamp(x/W,0,1)),g2y=(g,H)=>H/2-g/EQR*(H/2-8);
const fmtF=f=>f>=1000?(f/1000).toFixed(f>=10000?1:2).replace(/\.?0+$/,'')+' kHz':Math.round(f)+' Hz',fmtG=g=>(g>0?'+':'')+(+g).toFixed(1)+' dB';
const ecv=$('#eqc'),ecx=ecv.getContext('2d');
let eqCol=null,eqDirty=true;const SPF=new Float32Array(1024);
function eqColor(){if(eqCol)return eqCol;const cs=getComputedStyle(document.documentElement);return eqCol={c:eqTgt<NCH?CHC[eqTgt]:cs.getPropertyValue('--lcdfg').trim(),fg:cs.getPropertyValue('--lcdfg').trim(),bg:cs.getPropertyValue('--lcd').trim(),font:getComputedStyle(document.body).fontFamily}}
function drawSpec(W,H,col,d){if(!ctx)return;const a=eqTgt<NCH?chs[eqTgt].ana:M.ana;if(!a)return;a.getFloatFrequencyData(SPF);const ny=ctx.sampleRate/2,N=SPF.length,step=Math.max(2,Math.round(3*d));
  ecx.beginPath();ecx.moveTo(0,H);for(let x=0;x<=W;x+=step){const f=x2f(x,W),b=f/ny*N,i=Math.floor(b),fr=b-i,v0=SPF[Math.min(i,N-1)],v1=SPF[Math.min(i+1,N-1)];
    let db=v0+(v1-v0)*fr;if(!isFinite(db))db=-120;const y=H-clamp((db+100)/80,0,1)*(H-6);ecx.lineTo(x,y)}ecx.lineTo(W,H);ecx.closePath();
  if(!OBS()){ecx.globalAlpha=.28;ecx.fillStyle=col.c;ecx.fill();ecx.globalAlpha=.55;ecx.lineWidth=1.2*d;ecx.strokeStyle=col.fg;ecx.stroke();ecx.globalAlpha=1;return}
  const vg=ecx.createLinearGradient(0,H,0,0);vg.addColorStop(0,cols.f0);vg.addColorStop(.6,cols.f1);vg.addColorStop(1,cols.f2);
  ecx.globalAlpha=.42;ecx.fillStyle=vg;ecx.fill();ecx.globalAlpha=.7;ecx.lineWidth=d;ecx.strokeStyle=cols.f1;ecx.stroke();ecx.globalAlpha=1}
const hY=(b,H)=>g2y(effG(b),H);
function eqHandles(W,H){return eqbOf(eqObj()).map((b,i)=>({x:fx2(b.f,W),y:hY(b,H),i}))}
/* el notch (corte total) es mas estrecho que el paso de muestreo: se anaden puntos alrededor de su frecuencia para que la linea no baile al moverlo */
function freqsOf(list){const x=[...EF];list.forEach(b=>{if(b.on&&b.t==='nt')for(let j=-40;j<=40;j++){const f=b.f*Math.pow(2,j/160);if(f>=FMIN&&f<=FMAX)x.push(f)}});return Float32Array.from(x).sort()}
function curveOf(list,F){F=F||EF;const db=new Float32Array(F.length);list.forEach(b=>{if(!b.on)return;bandCos(b).forEach(co=>{for(let i=0;i<F.length;i++)db[i]+=bqDb(co,F[i])})});return db}
function drawEq(){const d=window.devicePixelRatio||1;if(eqDirty){const r=ecv.getBoundingClientRect(),w=Math.round(r.width*d),h=Math.round(r.height*d);if(!w)return;eqDirty=false;if(ecv.width!==w||ecv.height!==h){ecv.width=w;ecv.height=h}}
  const W=ecv.width,H=ecv.height;if(!W)return;const L=eqbOf(eqObj()),k=eqColor();ecx.clearRect(0,0,W,H);drawSpec(W,H,k,d);
  ecx.font=`${10*d}px ${k.font}`;ecx.lineWidth=d;const hl=OBS()?Math.max(1,d/2):d;
  [[20,'20'],[50,'50'],[100,'100'],[200,'200'],[500,'500'],[1000,'1k'],[2000,'2k'],[5000,'5k'],[10000,'10k'],[20000,'20k']].forEach(([f,l])=>{const x=fx2(f,W);ecx.globalAlpha=/^(100|1k|10k)$/.test(l)?.22:.1;ecx.fillStyle=k.fg;ecx.fillRect(x,0,hl,H);ecx.globalAlpha=.55;ecx.fillText(l,Math.min(x+3*d,W-ecx.measureText(l).width-2*d),H-4*d)});
  [-24,-12,0,12,24].forEach(g=>{const y=g2y(g,H);ecx.globalAlpha=g?.12:.35;ecx.fillStyle=k.fg;ecx.fillRect(0,y,W,hl);ecx.globalAlpha=.55;ecx.fillText((g>0?'+':'')+g+(Math.abs(g)===24||!g?' dB':''),3*d,g===-24?y-4*d:Math.max(y-2*d,10*d))});
  ecx.globalAlpha=.5;ecx.textAlign='right';if(S.tab==='eq')ecx.fillText('línea = ajuste del EQ · área = sonido real',W-4*d,12*d);
  ecx.globalAlpha=.9;ecx.fillStyle=k.c;ecx.font=`bold ${16*d}px ${k.font}`;ecx.fillText(eqTgt<NCH?CH[eqTgt][1]:'MASTER',W-6*d,32*d);ecx.font=`${10*d}px ${k.font}`;ecx.textAlign='start';
  ecx.globalAlpha=1;
  const sel=L[eqBand];if(sel&&sel.on){const FS=freqsOf(L),bd=curveOf([sel],FS);ecx.beginPath();ecx.moveTo(0,H/2);for(let i=0;i<FS.length;i++)ecx.lineTo(fx2(FS[i],W),g2y(clamp(bd[i],-EQR,EQR),H));ecx.lineTo(W,H/2);ecx.closePath();ecx.globalAlpha=.3;ecx.fillStyle=BCOL[eqBand];ecx.fill();ecx.globalAlpha=1}
  const FS2=freqsOf(L),db=curveOf(L,FS2);ecx.beginPath();for(let i=0;i<FS2.length;i++){const x=fx2(FS2[i],W),y=g2y(clamp(db[i],-EQR,EQR),H);i?ecx.lineTo(x,y):ecx.moveTo(x,y)}
  ecx.strokeStyle=k.c;ecx.lineWidth=2.5*d;ecx.stroke();
  ecx.textAlign='center';ecx.textBaseline='middle';ecx.font=`bold ${9*d}px ${k.font}`;
  eqHandles(W,H).forEach(h=>{const b=L[h.i],on=b.on,s=h.i===eqBand,r=(s?11:8)*d;ecx.globalAlpha=on?1:.35;ecx.beginPath();ecx.arc(h.x,h.y,r,0,7);ecx.fillStyle=BCOL[h.i];ecx.fill();
    ecx.lineWidth=(s?3:1.5)*d;ecx.strokeStyle=s?k.fg:k.bg;ecx.stroke();ecx.fillStyle='#0b0f17';ecx.fillText(h.i+1,h.x,h.y+.5*d)});
  ecx.globalAlpha=1;ecx.textAlign='start';ecx.textBaseline='alphabetic'}
const eqMod=o=>eqbOf(o).some(b=>b.on);
const f2s=f=>Math.round(Math.log(f/FMIN)/Math.log(FMAX/FMIN)*1000),s2f=s=>FMIN*Math.pow(FMAX/FMIN,s/1000),q2s=q=>Math.round(Math.log(q/.1)/Math.log(180)*100),s2q=s=>.1*Math.pow(180,s/100);
function renderBand(){const o=eqObj(),L=eqbOf(o);if(eqBand>=L.length)eqBand=L.length-1;const b=L[eqBand],has=!!b;
  $('#eqB').innerHTML=L.map((x,i)=>`<button data-b="${i}" style="--c:${BCOL[i]}" aria-pressed="${i===eqBand}" aria-label="Banda ${i+1}: ${EQN[x.t][0]}"><span>${i+1}</span><small>${x.on?EQN[x.t][1]:IC('off')}</small></button>`).join('')+(L.length<EQMAXB?`<button data-add="1" aria-label="Añadir banda" style="--c:var(--on)"><span>＋</span></button>`:'');
  $('#eqBn').textContent=has?(eqBand+1)+' · '+EQN[b.t][0]:'— toca ＋ o doble toque en la curva';
  $('#eqCtl').hidden=!has;if(!has)return;
  $('#eqTy').innerHTML=Object.keys(EQN).map(t=>`<button data-t="${t}" aria-pressed="${b.t===t}" title="${EQN[t][0]}">${EQN[t][1]}</button>`).join('');
  $('#eqSl').hidden=!isCut(b.t);$('#eqSl').innerHTML=[12,24,48,96].map(s=>`<button data-s="${s}" aria-pressed="${b.s===s}">${s} dB/oct</button>`).join('');
  $('#eqOn').setAttribute('aria-pressed',!!b.on);$('#eqOn').textContent=b.on?'ON':'OFF';
  $('#kg').hidden=!hasG(b.t);$('#kq').hidden=!hasQ(b.t);
  $('#eq_f').value=f2s(b.f);$('#eo_f').textContent=fmtF(b.f);const gs=$('#eq_g'),nt=b.t==='nt';gs.min=-24;gs.max=nt?-.5:24;gs.value=effG(b);$('#eo_g').textContent=fmtG(effG(b));$('#kg label').firstChild.textContent=nt?'Profundidad ':'Ganancia ';$('#eq_q').value=q2s(b.q);$('#eo_q').textContent=(+b.q).toFixed(2)}
function renderEq(){paintEqState();const b=CH.map((c,i)=>[c[1],'var(--h'+i+')',C[i]]).concat([['MST','#9fb0c8',S.meq]]);
  $('#eqT').innerHTML=b.map(([l,c,o],i)=>`<button data-i="${i}" style="--c:${c}" class="${eqMod(o)?'mod':''}" aria-pressed="${eqTgt===i}">${l}</button>`).join('');
  renderBand();drawEq()}
function ensureEqOn(){if(eqDefaultOn)return;eqDefaultOn=true;try{localStorage.setItem('pulsoEqDefaultOn','1')}catch(e){}paintEqStyle();applyAll();flash('EQ ACTIVA')}
/* coste del EQ: cada banda es 1 filtro; los cortes usan pendiente/12 filtros (96 dB/oct = 8). Umbrales orientativos, sin medir en móviles */
const eqCost=o=>eqDefaultOn?eqbOf(o).filter(b=>b.on).reduce((a,b)=>a+(isCut(b.t)?Math.round(b.s/12):1),0):0;
function paintEqCost(){const el=$('#eqCost');if(!el)return;const n=C.reduce((a,c)=>a+eqCost(c),0)+eqCost(S.meq),cur=eqCost(eqObj()),lv=n>=120?'hi':n>=60?'mid':'';
  el.className='note'+(lv?' eqcost '+lv:'');el.textContent='Filtros del EQ: '+n+' en total ('+cur+' en '+(eqTgt<NCH?CH[eqTgt][1]:'MST')+')'+(lv==='hi'?' · ALTO: puede entrecortar el audio en móviles flojos. Baja la pendiente de los cortes (12 o 24 dB/oct).':lv==='mid'?' · Medio: vigila la CPU en móviles flojos.':'')}
function paintEqState(){paintEqCost();const el=$('#eqState');if(!el)return;const n=eqbOf(eqObj()).filter(b=>b.on).length;el.textContent=!eqDefaultOn?'BYPASS GENERAL ACTIVO: ninguna banda suena':n?`${n} ${n>1?'bandas activas':'banda activa'} en ${eqTgt<NCH?CH[eqTgt][1]:'MST'}`:`Sin bandas en ${eqTgt<NCH?CH[eqTgt][1]:'MST'}: EQ desactivada, no usa filtros`}
function eqApply(){paintEqState();if(eqTgt<NCH)applyCh(eqTgt);else applyMaster();const bt=$('#eqT [data-i="'+eqTgt+'"]');if(bt)bt.classList.toggle('mod',eqMod(eqObj()));drawEq();saveSoon()}
function setBand(i,p){const b=eqbOf(eqObj())[i];if(!b)return;if(p.t!=null&&p.t!==b.t){if(p.t==='nt')b.g=-24;else if(b.t==='nt')b.g=0}if(p.f!=null)b.f=clamp(+p.f,FMIN,FMAX);if(p.g!=null)b.g=clamp(Math.round(p.g*2)/2,-EQR,EQR);if(p.q!=null)b.q=clamp(+p.q,.1,18);if(p.s!=null)b.s=p.s;if(b.t==='nt'&&p.g!=null)b.g=Math.min(b.g,-.5);if(p.on!=null){b.on=p.on;if(p.on)ensureEqOn()}if(p.t!=null){b.t=p.t;if(isCut(p.t)&&!b.s)b.s=24}
  eqApply();if(i===eqBand)renderBand()}
function addBand(f,g,t){const L=eqbOf(eqObj());if(L.length>=EQMAXB){flash('MAX 8 BANDAS');return}
  t=t||(f<40?'hp':f>14000?'lp':'bell');L.push({on:1,t,f:clamp(f,FMIN,FMAX),g:t==='nt'?-24:hasG(t)?clamp(Math.round((g||0)*2)/2,-EQR,EQR):0,q:1.1,s:t==='hp'||t==='lp'?24:24});eqBand=L.length-1;ensureEqOn();eqApply();renderBand()}
function delBand(){const L=eqbOf(eqObj());if(eqBand<0||!L[eqBand])return;L.splice(eqBand,1);eqBand=Math.min(eqBand,L.length-1);eqApply();renderBand()}
$('#eqT').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;eqTgt=+b.dataset.i;if(eqTgt<NCH)setCh(eqTgt);eqCol=null;eqBand=0;renderEq()});
$('#eqB').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.add){addBand(1000,0,'bell');return}eqBand=+b.dataset.b;renderBand();drawEq()});
$('#eqTy').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setBand(eqBand,{t:b.dataset.t})});
$('#eqSl').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setBand(eqBand,{s:+b.dataset.s})});
$('#eqOn').addEventListener('click',()=>{const b=eqbOf(eqObj())[eqBand];if(b)setBand(eqBand,{on:b.on?0:1})});
$('#eqDel').addEventListener('click',delBand);
function paintEqStyle(){const b=$('#eqStyle');if(!b)return;b.setAttribute('aria-pressed',String(!eqDefaultOn));b.textContent=eqDefaultOn?'EQ BYPASS · NO':'EQ BYPASS · SÍ'}
$('#eqStyle').addEventListener('click',()=>{eqDefaultOn=!eqDefaultOn;try{localStorage.setItem('pulsoEqDefaultOn',eqDefaultOn?'1':'0')}catch(e){}paintEqStyle();applyAll();flash(eqDefaultOn?'EQ ACTIVA':'BYPASS ACTIVADO')});
(()=>{const g=$('#eq_g'),f=$('#eq_f'),q=$('#eq_q');
  g.addEventListener('input',()=>setBand(eqBand,{g:+g.value}));f.addEventListener('input',()=>setBand(eqBand,{f:s2f(+f.value)}));q.addEventListener('input',()=>setBand(eqBand,{q:s2q(+q.value)}));
  let lg=0;g.addEventListener('pointerup',()=>{const n=Date.now();if(n-lg<300){setBand(eqBand,{g:0});lg=0}else lg=n})})();
const EQP={flat:()=>[],bass:()=>[{t:'ls',f:120,g:6}],mud:()=>[{t:'bell',f:350,g:-5}],air:()=>[{t:'hs',f:8000,g:5}],nosub:()=>[{t:'hp',f:35,s:96}],nobass:()=>[{t:'hp',f:150,s:96}]};
$('#eqP').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const o=eqObj(),L=eqbOf(o);
  if(b.dataset.p==='flat'){L.forEach(x=>{if(x.t==='nt')x.g=-.5;else if(hasG(x.t))x.g=0;else x.on=0});eqBand=Math.min(eqBand,Math.max(0,L.length-1))}
  else{EQP[b.dataset.p]().forEach(x=>{if(L.length<EQMAXB)L.push({on:1,t:x.t,f:x.f,g:x.g||0,q:1.1,s:x.s||24})});eqBand=Math.max(0,L.length-1);ensureEqOn()}
  eqApply();renderBand()});
(()=>{let drag=null,lastTap=0,lx=0,ly=0;const pt=e=>{const r=ecv.getBoundingClientRect(),d=window.devicePixelRatio||1;return{x:(e.clientX-r.left)*d,y:(e.clientY-r.top)*d,W:ecv.width,H:ecv.height,d}};
  ecv.addEventListener('pointerdown',e=>{const p=pt(e);let best=null,bd=1e9;eqHandles(p.W,p.H).forEach(h=>{const dd=Math.hypot(h.x-p.x,h.y-p.y);if(dd<bd){bd=dd;best=h}});
    const now=Date.now(),dbl=now-lastTap<320&&Math.hypot(p.x-lx,p.y-ly)<30*p.d;lastTap=now;lx=p.x;ly=p.y;
    if(best&&bd<26*p.d){drag=best;eqBand=best.i;renderBand();drawEq();ecv.setPointerCapture(e.pointerId)}
    else if(dbl){addBand(x2f(p.x,p.W),clamp((p.H/2-p.y)/(p.H/2-8)*EQR,-EQR,EQR),null);lastTap=0}
    e.preventDefault()});
  ecv.addEventListener('pointermove',e=>{if(!drag)return;const p=pt(e),b=eqbOf(eqObj())[drag.i];if(!b)return;
    setBand(drag.i,hasG(b.t)?{f:x2f(p.x,p.W),g:clamp((p.H/2-p.y)/(p.H/2-8)*EQR,-EQR,EQR)}:{f:x2f(p.x,p.W)})});
  ecv.addEventListener('wheel',e=>{const b=eqbOf(eqObj())[eqBand];if(!b||!hasQ(b.t))return;e.preventDefault();setBand(eqBand,{q:b.q*(e.deltaY<0?1.12:1/1.12)})},{passive:false});
  const end=()=>{drag=null};ecv.addEventListener('pointerup',end);ecv.addEventListener('pointercancel',end)})();
window.addEventListener('resize',()=>{eqDirty=true;if(sT()==='eq')drawEq()});

/* ---------- save / load / export ---------- */
const SK='pulsostudio_slots',PROJ=['dcomp','awave','lwave','song','lanes','hum','mres','mhp','mhres','mmid','mmf','mair','mwid','cho','flt','cr','cmp','bpm','swing','mdrive','mcut','pun','mvol','lim','lig','limv','root','scale','wave','layer','chain','chainSet','rev','dly','sc','meq'];
const getSlots=()=>{try{const a=JSON.parse(localStorage.getItem(SK)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
const putSlots=a=>{try{localStorage.setItem(SK,JSON.stringify(a));return true}catch(e){return false}};
const fname=()=>($('#pname').value||'pulso-studio').replace(/[^\w\- áéíóúñÁÉÍÓÚÑ]+/g,'').trim()||'pulso-studio';
function project(name){const s={};PROJ.forEach(k=>{s[k]=S[k]});return JSON.parse(JSON.stringify({app:'pulso-studio',v:2,name,date:Date.now(),P:packP(P),C,S:s}))}
function loadProject(o){const ok=o&&Array.isArray(o.P)&&o.P.length>=4&&o.P.length<=NPAT&&o.P.every((p,i)=>i>3&&!p||p&&Array.isArray(p.d)&&p.d.length===6&&p.d.every(r=>Array.isArray(r)&&(r.length===16||r.length===32))&&Array.isArray(p.s)&&(p.s.length===16||p.s.length===32)&&Array.isArray(p.sv)&&(p.sv.length===16||p.sv.length===32));
  if(!ok)throw new Error('bad');
  libBack=null;P=unpackP(JSON.parse(JSON.stringify(o.P)));if(!(S.pat<NPAT))S.pat=0;if(Array.isArray(o.C)&&o.C.length>=7){const oc=C;C=CH.map((_,i)=>{const c=Object.assign(CHDEF(i),o.C[i]||{});/* proyecto anterior a v3.9: se quedan los samples cargados, como antes */if(c.sid==null)c.sid=oc[i]&&oc[i].sid;return c})}
  const oL=S.lanes;C.forEach(fixC);if(o.S){migLim(o.S);migPun(o.S);PROJ.forEach(k=>{if(o.S[k]!==undefined)S[k]=o.S[k]});S.dcomp=!!o.S.dcomp};S.meq=Object.assign({},EQD,S.meq);mergeFx();fixSong();LID.forEach(id=>{if(S.lanes[id].sid==null&&oL&&oL[id]&&oL[id].sid)S.lanes[id].sid=oL[id].sid});syncSmp();songUndoState=null;if($('#songUndo'))$('#songUndo').disabled=true;
  if(o.name)$('#pname').value=o.name;rs.value=S.root;ss.value=S.scale;
  applyAll();setIR();queueWarm();renderFx();renderMixLim();renderMstFx();renderCanal();updMixUI();if(sT()==='eq')renderEq();if(S.tab==='song')renderSong();upd();save()}
function renderSlots(){const a=getSlots(),el=$('#plist');
  if(!a.length){el.innerHTML='<p class="empty">Aún no hay proyectos guardados.</p>';return}
  el.innerHTML=a.map((_,i)=>`<div class="pi"><div><b></b><small></small></div><div class="seg"><button class="ld" data-i="${i}">Cargar</button><button class="del" data-i="${i}" aria-label="Borrar proyecto">${IC('bin')}</button></div></div>`).join('');
  $$('.pi',el).forEach((r,i)=>{const x=a[i];r.querySelector('b').textContent=x.name||'Sin nombre';
    r.querySelector('small').textContent=new Date(x.date||0).toLocaleString('es-ES',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})+' · '+((x.data&&x.data.S&&x.data.S.bpm)||'?')+' BPM'})}
$('#psave').addEventListener('click',()=>{const a=getSlots(),name=($('#pname').value.trim()||'Proyecto '+(a.length+1)).slice(0,40);$('#pname').value=name;
  const i=a.findIndex(x=>x.name===name),item={name,date:Date.now(),data:project(name)};if(i>=0)a[i]=item;else a.unshift(item);
  flash(putSlots(a.slice(0,100))?(i>=0?'ACTUALIZADO':'GUARDADO'):'SIN ESPACIO');renderSlots()});
$('#plist').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=getSlots(),i=+b.dataset.i;if(!a[i])return;
  if(b.classList.contains('ld')){try{snap();loadProject(a[i].data);flash('CARGADO: '+a[i].name.toUpperCase().slice(0,14))}catch(err){flash('PROYECTO DAÑADO')}}
  else if(b.hasAttribute('data-arm')){a.splice(i,1);putSlots(a);renderSlots();flash('PROYECTO BORRADO')}
  else{b.setAttribute('data-arm','');b.textContent='¿Seguro?';setTimeout(()=>{if(b.isConnected){b.removeAttribute('data-arm');b.innerHTML=IC('bin')}},3000)}});

let DL=null;const EXT=!window.claude;const canRec=!!window.MediaRecorder&&!!((window.AudioContext||window.webkitAudioContext||{}).prototype||{}).createMediaStreamDestination;
$('#pexp').disabled=true;$('#reccard').hidden=true;$('#prec').hidden=!canRec;
(async()=>{try{if(window.claude&&window.claude.use)DL=await window.claude.use('downloads')}catch(e){DL=null}
  $('#pexp').disabled=!(DL||EXT);$('#pexA').disabled=$('#bakAll').disabled=!(DL||EXT);$('#reccard').hidden=$('#mstExp').hidden=!(DL||EXT);if(!DL&&!EXT){$('#dlnote').hidden=false;$('#dlnote').textContent='Exportar no está disponible en esta vista. Cargar .json sí funciona.'}})();
function dlBlob(filename,data){const b=data instanceof Blob?data:new Blob([data],{type:'application/octet-stream'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);flash('EXPORTADO')}
async function saveFile(filename,data){if(!DL){if(EXT)dlBlob(filename,data);return}try{await DL.save({filename,data});flash('EXPORTADO')}
  catch(e){const c=e&&e.code;flash(c==='declined'?'CANCELADO':c==='rate_limited'?'ESPERA UN MOMENTO':(c==='rejected_extension'||c==='extension_not_enabled')?'FORMATO NO PERMITIDO':'NO SE PUDO EXPORTAR')}}
$('#pexp').addEventListener('click',()=>saveFile(fname()+'.json',JSON.stringify(project($('#pname').value.trim()||'Pulso Studio'),null,1)));
$('#pimp').addEventListener('click',()=>$('#pfile').click());
$('#pfile').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;bMsg('');
  if(await isBak(f))return bakIn(f);try{const o=JSON.parse(await f.text());snap();loadProject(o);flash('CARGADO')}catch(err){flash('ARCHIVO NO VÁLIDO')}});
/* v3.11 copia con audio (.pulso): 'PULSO1', longitud de la cabecera (uint32 LE), cabecera JSON y los audios seguidos. kind: 'project' o 'all' */
const BMAG='PULSO1',isBak=async f=>{try{return await f.slice(0,6).text()===BMAG}catch(e){return false}},bMsg=t=>{const e=$('#bakSt');e.textContent=t;e.hidden=!t};
async function bakOut(all){const it=[],bl=[],have=new Set(),add=(id,name,ab,x)=>{if(have.has(id))return;have.add(id);it.push({id,name,size:ab.byteLength,...x});bl.push(ab)};let miss=0;
  const ids=all?LIBX.map(x=>x.id):[...C.map(c=>c.sid),...LID.map(k=>S.lanes[k].sid)].filter(Boolean);
  for(const id of new Set(ids)){const v=await idbDo('readonly',st=>st.get('lib:'+id));if(v&&v.ab)add(id,v.name,v.ab,{dur:v.dur,big:v.big?1:0});else miss++}
  const h={app:'pulso-studio',kind:all?'all':'project',v:1,date:Date.now(),project:project($('#pname').value.trim()||'Pulso Studio')};
  if(all){h.slots=getSlots();h.fav=S.fav;h.kits=[];const ks=(await idbDo('readonly',st=>st.getAllKeys())||[]).filter(k=>typeof k==='string'&&k.startsWith('kit:'));for(const k of ks){const v=await idbDo('readonly',st=>st.get(k));if(!v)continue;h.kits.push({name:v.name,sound:v.sound,date:v.date,smp:(v.smp||[]).map(x=>{if(!x||!x.ab)return null;const id=abId(x.ab);add(id,x.name,x.ab,{kit:1});return id})})}}
  h.items=it;const u=new TextEncoder().encode(JSON.stringify(h)),n=new Uint8Array(4);new DataView(n.buffer).setUint32(0,u.length,true);return{blob:new Blob([BMAG,n,u,...bl],{type:'application/octet-stream'}),n:it.length,miss}}
async function bakIn(f){bMsg('Leyendo la copia…');try{const n=new DataView(await f.slice(6,10).arrayBuffer()).getUint32(0,true);if(!n||n>f.size||n>60e6)throw new Error('bad');const h=JSON.parse(await f.slice(10,10+n).text());if(h.app!=='pulso-studio'||!Array.isArray(h.items)||!h.project)throw new Error('bad');
  let o=10+n,ok=0,bad=0;const map={},raw={};for(const x of h.items){const ab=await f.slice(o,o+x.size).arrayBuffer();o+=x.size;if(ab.byteLength!==x.size)throw new Error('corta');if(x.kit)raw[x.id]={name:x.name,ab};if(x.kit&&!(x.dur>0))continue;try{map[x.id]=await libAdd(x.name,ab,null,!!x.big||x.dur>SMAX);if(!C.some(c=>c.sid===map[x.id]))SB.delete(map[x.id]);ok++}catch(e){if(e&&e.name==='QuotaExceededError')throw e;bad++}}
  let np=0;if(h.kind==='all'){const a=getSlots();(Array.isArray(h.slots)?h.slots:[]).forEach(x=>{if(!x||!x.data||typeof x.name!=='string')return;const y=a.find(z=>z.name===x.name);if(y&&JSON.stringify(y.data)===JSON.stringify(x.data))return;let nm=x.name;while(a.some(z=>z.name===nm))nm+=' (copia)';a.push({...x,name:nm});np++});if(!putSlots(a))throw Object.assign(new Error('q'),{name:'QuotaExceededError'});
    if(Array.isArray(h.fav))S.fav=[...new Set(S.fav.concat(h.fav.filter(x=>typeof x==='string')))].slice(0,200);
    for(const k of h.kits||[]){if(!k||!k.name)continue;const key='kit:'+String(k.name).slice(0,32);if(await idbDo('readonly',st=>st.getKey(key)))continue;await idbDo('readwrite',st=>st.put({name:k.name,sound:k.sound,date:k.date,smp:(k.smp||[]).map(id=>id&&raw[id]?raw[id]:null)},key))}renderKits();renderSlots()}
  snap();loadProject(h.project);save();flash('COPIA CARGADA');bMsg('Copia cargada: '+ok+(ok===1?' audio':' audios')+(h.kind==='all'?' y '+np+(np===1?' proyecto nuevo':' proyectos nuevos'):'')+'.'+(bad?' '+bad+' no se pudieron leer.':''))}
  catch(e){flash('NO SE PUDO CARGAR');bMsg(e&&e.name==='QuotaExceededError'?'No hay espacio en este dispositivo para toda la copia. Lo que ya estaba guardado sigue igual.':'Este archivo no es una copia válida o está incompleto.')}}
async function bakGo(all,b){const t=b.textContent;b.disabled=true;b.textContent='Preparando…';try{const r=await bakOut(all),d=new Date(),nm=all?'pulso-copia-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'):fname();await saveFile(nm+'.pulso',r.blob);bMsg((all?'Copia completa':'Proyecto con audio')+': '+r.n+(r.n===1?' audio':' audios')+', '+kb(r.blob.size)+'.'+(r.miss?' Faltaban '+r.miss+' que ya no están en la biblioteca.':''))}catch(e){flash('NO SE PUDO EXPORTAR')}b.disabled=false;b.textContent=t}
$('#pexA').addEventListener('click',e=>bakGo(false,e.currentTarget));$('#bakAll').addEventListener('click',e=>bakGo(true,e.currentTarget));$('#bakIn').addEventListener('click',()=>$('#pfile').click());

const b64e=u=>{let t='';for(let i=0;i<u.length;i+=8192)t+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const b64d=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const r=atob(t),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u};
const pipeU=async(u,T)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
async function encBeat(o){const u=new TextEncoder().encode(JSON.stringify(o));if(window.CompressionStream){try{return'PS1:'+b64e(await pipeU(u,new CompressionStream('deflate-raw')))}catch(e){}}return'PS0:'+b64e(u)}
async function decBeat(t){const m=t.replace(/\s+/g,'').match(/PS([01]):([A-Za-z0-9_-]+)/);if(!m)throw new Error('bad');let u=b64d(m[2]);
  if(m[1]==='1'){if(!window.DecompressionStream)throw new Error('nods');u=await pipeU(u,new DecompressionStream('deflate-raw'))}return JSON.parse(new TextDecoder().decode(u))}
$('#shC').addEventListener('click',async()=>{const t=$('#shT');try{t.value=await encBeat(project($('#pname').value.trim()||'Pulso Studio'));t.focus();t.select();let ok=false;
  try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(t.value);ok=true}}catch(e){}flash(ok?'CÓDIGO COPIADO':'CÓDIGO LISTO: CÓPIALO')}catch(e){flash('NO SE PUDO CREAR')}});
/* enlace compartible: la app se abre con #PS1:código y carga ese beat (pregunta antes de sustituir el proyecto) */
$('#shL').addEventListener('click',async()=>{const t=$('#shT');try{const url=location.href.split('#')[0]+'#'+await encBeat(project($('#pname').value.trim()||'Pulso Studio'));t.value=url;
  if(navigator.share){try{await navigator.share({title:'Pulso Studio',text:'Mira mi beat',url});return}catch(e){if(e&&e.name==='AbortError')return}}
  let ok=false;try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(url);ok=true}}catch(e){}t.focus();t.select();flash(ok?'ENLACE COPIADO':'ENLACE LISTO: CÓPIALO')}catch(e){flash('NO SE PUDO CREAR')}});
async function fromHash(){const h=location.hash;if(!/^#PS[01]:/.test(h))return;history.replaceState(null,'',location.pathname+location.search);
  try{const o=await decBeat(h.slice(1));if(!confirm('Este enlace trae un beat. ¿Cargarlo? Sustituye el proyecto actual (puedes deshacer con ↶).'))return;snap();loadProject(o);flash('BEAT DEL ENLACE CARGADO')}catch(e){flash(e&&e.message==='nods'?'NAVEGADOR SIN SOPORTE':'ENLACE NO VÁLIDO')}}
window.addEventListener('hashchange',fromHash);
$('#shI').addEventListener('click',async()=>{const t=$('#shT');if(!t.value.trim()){flash('PEGA UN CÓDIGO');t.focus();return}
  try{const o=await decBeat(t.value);snap();loadProject(o);flash('BEAT IMPORTADO')}catch(e){flash(e&&e.message==='nods'?'NAVEGADOR SIN SOPORTE':'CÓDIGO NO VÁLIDO')}});
let recN=1,recOn=false;
const bitSel=()=>$$('#wavBit button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.b===S.wbit));bitSel();
$('#wavBit').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.wbit=+b.dataset.b;bitSel();saveSoon()});
const recSel=()=>$$('#recN button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===recN));recSel();
$('#recN').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||recOn)return;recN=+b.dataset.n;recSel();paintSrc()});
$('#mstExp').addEventListener('click',()=>{showTab('file');$('#reccard').scrollIntoView({block:'center'})});
$('#prec').addEventListener('click',()=>{if(recOn||!(DL||EXT)||!ensure())return;let rec,dest;
  try{dest=ctx.createMediaStreamDestination();const mt=['audio/webm;codecs=opus','audio/webm','audio/mp4'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
    rec=new MediaRecorder(dest.stream,mt?{mimeType:mt}:undefined)}catch(err){flash('GRABAR NO DISPONIBLE');return}
  M.vol.connect(dest);const chunks=[],b=$('#prec'),ms=recBars()*16*60/S.bpm/4*1000,t0=performance.now();
  rec.ondataavailable=ev=>{if(ev.data&&ev.data.size)chunks.push(ev.data)};
  rec.onstop=async()=>{try{M.vol.disconnect(dest)}catch(err){}recOn=false;b.removeAttribute('data-rec');b.textContent='● Grabar en vivo';
    const type=rec.mimeType||(chunks[0]&&chunks[0].type)||'audio/webm',blob=new Blob(chunks,{type});
    if(!blob.size){flash('GRABACIÓN VACÍA');return}await saveFile(fname()+'.'+(type.includes('mp4')?'mp4':'webm'),blob)};
  recOn=true;b.setAttribute('data-rec','');stop();rec.start();start();
  const iv=setInterval(()=>{b.textContent='● Grabando… '+Math.max(0,Math.ceil((ms+1200-(performance.now()-t0))/1000))+' s'},250);
  setTimeout(()=>{stop();setTimeout(()=>{clearInterval(iv);try{rec.stop()}catch(err){}},1200)},ms)});


/* ---------- offline WAV export (faster than real time, glitch-free) ---------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=u=>{let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
/* 16 bits con dither TPDF, o 24 bits (sin dither: su ruido de cuantización queda por debajo de -140 dB) */
function toWav(buf,skip,bits){bits=bits===24?24:16;const ch=2,by=bits/8,sr=buf.sampleRate,L=buf.getChannelData(0),R=buf.numberOfChannels>1?buf.getChannelData(1):L,n=buf.length-skip,sz=n*ch*by,out=new ArrayBuffer(44+sz),v=new DataView(out);
  const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
  w(0,'RIFF');v.setUint32(4,36+sz,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,ch,true);v.setUint32(24,sr,true);v.setUint32(28,sr*ch*by,true);v.setUint16(32,ch*by,true);v.setUint16(34,bits,true);w(36,'data');v.setUint32(40,sz,true);
  let o=44;for(let i=0;i<n;i++){for(const a of[L,R]){if(by===2){const d=(Math.random()-Math.random())/32768,x=Math.max(-1,Math.min(1,a[i+skip]+d));v.setInt16(o,Math.round(x*32767),true)}
    else{const q=Math.round(Math.max(-1,Math.min(1,a[i+skip]))*8388607);v.setUint8(o,q&255);v.setUint8(o+1,(q>>8)&255);v.setUint8(o+2,(q>>16)&255)}o+=by}}
  return new Uint8Array(out)}
function zip1(name,data){const nm=new TextEncoder().encode(name),c=crc32(data),sz=data.length,lh=new Uint8Array(30+nm.length),cd=new Uint8Array(46+nm.length),ed=new Uint8Array(22);
  const L=new DataView(lh.buffer),D=new DataView(cd.buffer),E=new DataView(ed.buffer);
  L.setUint32(0,0x04034b50,true);L.setUint16(4,20,true);L.setUint16(6,0x0800,true);L.setUint32(14,c,true);L.setUint32(18,sz,true);L.setUint32(22,sz,true);L.setUint16(26,nm.length,true);lh.set(nm,30);
  D.setUint32(0,0x02014b50,true);D.setUint16(4,20,true);D.setUint16(6,20,true);D.setUint16(8,0x0800,true);D.setUint32(16,c,true);D.setUint32(20,sz,true);D.setUint32(24,sz,true);D.setUint16(28,nm.length,true);cd.set(nm,46);
  E.setUint32(0,0x06054b50,true);E.setUint16(8,1,true);E.setUint16(10,1,true);E.setUint32(12,cd.length,true);E.setUint32(16,lh.length+sz,true);
  return new Blob([lh,data,cd,ed],{type:'application/zip'})}
/* volumen integrado (ITU BS.1770 / EBU R128: ponderación K, bloques de 400 ms, puertas -70 y -10 LU) y pico de muestra del WAV ya renderizado; no cuesta nada en directo */
let wavStat=null;
function wavStats(buf,skip){const sr=buf.sampleRate,sb=Math.round(sr*.1),nb=Math.floor((buf.length-skip)/sb);if(nb<4)return null;
  const k1=Math.tan(Math.PI*1681.974450955533/sr),Q1=.7071752369554196,Vh=Math.pow(10,3.999843853973347/20),Vb=Math.pow(Vh,.4996667741545416),d1=1+k1/Q1+k1*k1,
    sh=[(Vh+Vb*k1/Q1+k1*k1)/d1,2*(k1*k1-Vh)/d1,(Vh-Vb*k1/Q1+k1*k1)/d1,2*(k1*k1-1)/d1,(1-k1/Q1+k1*k1)/d1],
    k2=Math.tan(Math.PI*38.13547087602444/sr),Q2=.5003270373238773,d2=1+k2/Q2+k2*k2,hp=[1,-2,1,2*(k2*k2-1)/d2,(1-k2/Q2+k2*k2)/d2],
    e=new Float64Array(nb);let peak=0;
  for(let c=0;c<Math.min(2,buf.numberOfChannels);c++){const x=buf.getChannelData(c);let z1=0,z2=0,w1=0,w2=0;
    for(let i=0;i<nb*sb;i++){const v=x[skip+i],a=Math.abs(v);if(a>peak)peak=a;
      const y=sh[0]*v+z1;z1=sh[1]*v-sh[3]*y+z2;z2=sh[2]*v-sh[4]*y;
      const o=hp[0]*y+w1;w1=hp[1]*y-hp[3]*o+w2;w2=hp[2]*y-hp[4]*o;e[(i/sb)|0]+=o*o}}
  const zs=[];for(let j=0;j+3<nb;j++)zs.push((e[j]+e[j+1]+e[j+2]+e[j+3])/(4*sb));
  const L=z=>-.691+10*Math.log10(z+1e-20),g1=zs.filter(z=>L(z)>-70);let lufs=null;
  if(g1.length){const m1=g1.reduce((a,b)=>a+b,0)/g1.length,g2=g1.filter(z=>L(z)>L(m1)-10);if(g2.length)lufs=L(g2.reduce((a,b)=>a+b,0)/g2.length)}
  return{lufs,peak:peak>0?20*Math.log10(peak):-Infinity}}
const fmtDb=v=>v==null||!isFinite(v)?'–':v.toFixed(1).replace('.',',').replace('-','−');
/* el limitador (3 ms) y el recorte 4x (según navegador) retrasan la señal: se mide con un impulso y se descuenta, para que el WAV empiece en el golpe y encaje en bucle */
async function chainLat(sr){let n=Math.max(32,Math.round(sr*.003));if(Math.round(S.pun*100)>0)try{const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,x=new OC(1,2048,sr),b=x.createBuffer(1,2048,sr),z=x.createBufferSource(),w=x.createWaveShaper();b.getChannelData(0)[256]=.25;z.buffer=b;w.curve=new Float32Array([-1,0,1]);w.oversample='4x';z.connect(w);w.connect(x.destination);z.start(0);
  const d=(await new Promise((res,rej)=>{x.oncomplete=e=>res(e.renderedBuffer);const p=x.startRendering();if(p&&p.then)p.then(res,rej)})).getChannelData(0);let k=256,m=0;for(let i=0;i<2048;i++){const a=Math.abs(d[i]);if(a>m){m=a;k=i}}n+=Math.max(0,k-256)}catch(e){}return n}
/* v4.0 pistas separadas: se calcula cada canal solo (con su EQ, envíos y sidechain, sin los efectos ni el volumen del Master), todas con el mismo inicio y largo */
let stemCh=-1;
function zipN(files){const te=new TextEncoder(),out=[],cd=[];let o=0,cs=0;for(const [name,data] of files){const nm=te.encode(name),c=crc32(data),sz=data.length,h=new Uint8Array(30+nm.length),v=new DataView(h.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint16(12,33,true);v.setUint32(14,c,true);v.setUint32(18,sz,true);v.setUint32(22,sz,true);v.setUint16(26,nm.length,true);h.set(nm,30);
    const d=new Uint8Array(46+nm.length),w=new DataView(d.buffer);w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);w.setUint16(6,20,true);w.setUint16(8,0x800,true);w.setUint16(14,33,true);w.setUint32(16,c,true);w.setUint32(20,sz,true);w.setUint32(24,sz,true);w.setUint16(28,nm.length,true);w.setUint32(42,o,true);d.set(nm,46);out.push(h,data);cd.push(d);o+=h.length+sz;cs+=d.length}
  const e=new Uint8Array(22),x=new DataView(e.buffer);x.setUint32(0,0x06054b50,true);x.setUint16(8,files.length,true);x.setUint16(10,files.length,true);x.setUint32(12,cs,true);x.setUint32(16,o,true);return new Blob([...out,...cd,e],{type:'application/zip'})}
let stOn=false;$('#pstem').addEventListener('click',async()=>{if(stOn||wavOn||!(DL||EXT))return;stOn=true;const b=$('#pstem'),t0=b.textContent;try{ensure();if(S.play)stop();const pats=S.song.on?[...new Set(S.song.bars.slice(0,S.song.len).filter(v=>v>=0))]:S.chain?S.chainSet.map((v,i)=>v?i:-1).filter(i=>i>=0):[S.pat],any=C.some(c=>c.solo),L=[];
    for(let i=0;i<NCH;i++)if(!(C[i].mute||(any&&!C[i].solo))&&pats.some(k=>Array.from({length:NST},(_,q)=>velAt(P[k],i,q)).some(v=>v>0)))L.push([i,CH[i][0]]);if(S.song.on)LID.forEach((id,k)=>{if(LB[id]&&S.lanes[id].on.slice(0,S.song.len).some(Boolean))L.push([id,'Audio '+(k+1)])});
    if(!L.length){flash('NO HAY NADA QUE EXPORTAR');return}const R=[];let pk=0;for(const [i,n] of L){b.textContent='Calculando '+n+' ('+(R.length+1)+' de '+L.length+')…';const x=await renderWav(recBars(),false,i);for(let c=0;c<2;c++){const d=x.getChannelData(c);for(let k=0;k<d.length;k++){const a=Math.abs(d[k]);if(a>pk)pk=a}}R.push([n,x])}
    /* misma ganancia para todas: sumadas conservan la mezcla */const g=pk>0?Math.min(2,.89/pk):1,nm=fname(),F=R.map(([n,x],k)=>{for(let c=0;c<2;c++){const d=x.getChannelData(c);for(let q=0;q<d.length;q++)d[q]*=g}const w=toWav(x,0,S.wbit);return[String(k+1).padStart(2,'0')+' '+n+'.wav',w instanceof Uint8Array?w:new Uint8Array(w.buffer||w)]});
    await saveFile(nm+' pistas.zip',zipN(F))}catch(e){flash('NO SE PUDO EXPORTAR')}finally{stOn=false;stemCh=-1;b.textContent=t0}});
async function renderWav(loops,raw,stem){const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!OC)throw new Error('no offline');
  const sr=LIVE?LIVE.sampleRate:48000,spb=60/S.bpm/4,song=S.song.on&&!raw,steps=(song?S.song.len:raw?loops*2:loops)*16,lead=.15,tail=raw?.1:1.5,off=new OC(2,Math.ceil((lead+steps*spb+tail)*sr),sr);await loadCr(off);
  await warmAll(sr);const skip=Math.floor(lead*sr)+(stem!=null?0:await chainLat(sr));const sv={ctx,M,chs,noise,subV,ohV,kikV,lastF,acV,lastAF};
  try{ctx=off;M={};chs=[];subV=null;ohV=null;kikV=null;lastF=0;acV=null;lastAF=0;build();M.vol.disconnect(M.ana);if(stem!=null){stemCh=typeof stem==='number'?stem:99;M.in.disconnect();M.in.gain.value=.5;M.in.connect(ctx.destination);chs.forEach((c,j)=>{if(j!==stem)c.pan.disconnect()});LID.forEach(id=>{if(id!==stem)M.lg[id].disconnect()})}
    let pp=S.pat;for(let g=0;g<steps;g++){if(!raw)pp=patFor(g,pp);const t=lead+g*spb;if(song&&g%16===0)lanesAt(Math.floor(g/16)%S.song.len,t,off);
      if(pp>=0)playStep(g,t+((g%2)?S.swing*spb*.4:0),pp,spb)}}
  finally{stemCh=-1;({ctx,M,chs,noise,subV,ohV,kikV,lastF,acV,lastAF}=sv)}
  const buf=await new Promise((res,rej)=>{off.oncomplete=e=>res(e.renderedBuffer);const p=off.startRendering();if(p&&p.then)p.then(res,rej)});
  if(stem!=null){const n=buf.length-skip,x=new AudioBuffer({numberOfChannels:2,length:n,sampleRate:sr}),f=Math.floor(.05*sr);for(let c=0;c<2;c++){const d=x.getChannelData(c);d.set(buf.getChannelData(c).subarray(skip));for(let i=0;i<f;i++)d[n-1-i]*=i/f}return x}
  if(raw){/* segunda vuelta: ya trae dentro las colas de la primera, y así el bucle encaja */const n=Math.round(steps/2*spb*sr),x=new AudioBuffer({numberOfChannels:2,length:n,sampleRate:sr}),f=Math.floor(.0015*sr);for(let c=0;c<2;c++){const d=x.getChannelData(c);d.set(buf.getChannelData(c).subarray(skip+n,skip+2*n));for(let i=0;i<f;i++){d[i]*=i/f;d[n-1-i]*=i/f}}return toWav(x,0,16)}
  const n=buf.length,fade=Math.floor(.05*sr);for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<fade;i++)d[n-1-i]*=i/fade}
  try{wavStat=wavStats(buf,skip)}catch(e){wavStat=null}
  return toWav(buf,skip,S.wbit)}
let wavOn=false;
$('#pwav').addEventListener('click',async()=>{if(wavOn||!(DL||EXT))return;wavOn=true;const b=$('#pwav');b.textContent='Calculando…';flash('RENDER WAV');
  try{ensure();if(S.play)stop();const w=await renderWav(recBars()),nm=fname();const ws=$('#wavStat');if(ws&&wavStat){ws.textContent='Último WAV: '+fmtDb(wavStat.lufs)+' LUFS · pico '+fmtDb(wavStat.peak)+' dBFS (de muestra). Referencia habitual en club: −8 a −10 LUFS.';ws.hidden=false}if(DL)await saveFile(nm+'.zip',zip1(nm+'.wav',w));else saveFile(nm+'.wav',new Blob([w],{type:'audio/wav'}))}catch(e){flash('WAV NO DISPONIBLE')}
  finally{wavOn=false;b.textContent='Exportar WAV'}});

function reqWL(){try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{wl=l;try{l.addEventListener('release',()=>{wl=null})}catch(e){}}).catch(()=>{})}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(ctx){const n=ctx.currentTime;queue=queue.filter(q=>q.t>n-.05)}
  cvDirty=true;eqDirty=true;for(const k in fxCv)fxCv[k]=null;kick();if(S.stage&&!wl)reqWL()});
/* ---------- PADS (live play + rec) ---------- */
let padEl=[],padRec=false,padQ=true,padMel=false,laneTgt=null,padOct=0;
const octLim=ch=>[ch===SUBI?0:-1,1],octTxt=o=>'OCT '+(o>0?'+':'')+o;
function sndChips(el,fn){el.innerHTML=[6,7,8,9].map(i=>`<button type="button" data-i="${i}" style="--c:var(--h${i})" aria-pressed="${melCh()===i}">${CH[i][1]}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(!b)return;setCh(+b.dataset.i);updLcd();fn()}}
function renderPads(){const el=$('#pads');padEl=[];
  const [lo,hi]=octLim(melCh());padOct=clamp(padOct,lo,hi);
  el.classList.toggle('keys',padMel);el.classList.toggle('drum',!padMel);$('#padSnd').hidden=!padMel;$('#padOct').hidden=!padMel;
  if(padMel){const m=melCh(),sc=SC[S.scale];sndChips($('#padSnd'),renderPads);$('#padOv').textContent=octTxt(padOct);
    el.innerHTML=sc.map((o,k)=>`<button class="pad" data-k="${k}" style="--c:var(--h${m})" aria-pressed="${S.subSel===k}"><b class="led"></b><b>${nname(NBASE[m]+S.root+o+12*padOct)}</b><small>${CH[m][1]}</small></button>`).join('')}
  else{el.innerHTML=CH.map((c,i)=>`<button class="pad" data-i="${i}" style="--c:var(--h${i})" aria-pressed="${S.ch===i}"><b class="led"></b><b>${c[1]}</b><small>${MEL(i)?nname(NBASE[i]+S.root+SC[S.scale][S.subSel]):''}</small></button>`).join('');
    padEl=$$('.pad .led:first-child',el)}
  $('#padRec').setAttribute('aria-pressed',padRec);$('#padQ').setAttribute('aria-pressed',padQ);$('#padMel').setAttribute('aria-pressed',padMel);$('#padDr').setAttribute('aria-pressed',!padMel)}
function padRecord(ch,off){if(!padRec||!S.play||!ctx||S.gt==null)return;const spb=60/S.bpm/4,fr=(ctx.currentTime-S.gt)/spb;let g=S.g,nd=0;
  if(padQ){if(fr>.5)g++}else{const r=Math.round(fr);g+=r;nd=clamp(Math.round((fr-r)*8),-2,2)}
  const pi=S.pp>=0?S.pp:S.pat,p=P[pi],st=((g%16)+16)%16;
  if(ch<SUBI)p.d[ch][st]=Math.max(p.d[ch][st],2);else{p[NK[ch]][st]=off;p[VK[ch]][st]=2}p.nd[ch][st]=nd;
  if(pi===S.pat){updGrid();renderChips()}saveSoon()}
$('#pads').addEventListener('pointerdown',e=>{const b=e.target.closest('.pad');if(!b)return;e.preventDefault();if(!ensure())return;haptic();const t=ctx.currentTime+.003;
  b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),110);
  if(b.dataset.k!=null){const k=+b.dataset.k,m=melCh(),off=SC[S.scale][k]+12*padOct;S.subSel=k;mel(m,off,t,VEL[3],false,false);padRecord(m,off);$$('#pads .pad').forEach(x=>x.setAttribute('aria-pressed',x===b));renderNotes();return}
  const i=+b.dataset.i;if(S.ch!==i){setCh(i);$$('#pads .pad').forEach(x=>x.setAttribute('aria-pressed',x===b))}
  if(i<SUBI){if(i===3)choke(ohV,t);drum(i,t,VEL[3]);if(i===0&&S.play)duck(t);padRecord(i)}else{const off=SC[S.scale][S.subSel];mel(i,off,t,VEL[3],false,false);padRecord(i,off)}});
$('#pads').addEventListener('contextmenu',e=>e.preventDefault());
$('#padRec').addEventListener('click',()=>{padRec=!padRec;histHold=padRec;if(!padRec)histCommit();if(padRec&&!S.play)start();renderPads();flash(padRec?'REC: TOCA LOS PADS':'REC APAGADO')});
$('#padQ').addEventListener('click',()=>{padQ=!padQ;renderPads();flash(padQ?'CUANTIZAR: SÍ':'CUANTIZAR: NO')});
$('#padMel').addEventListener('click',()=>{padMel=true;if(!MEL(S.ch))setCh(ACI);renderPads()});
$('#padDr').addEventListener('click',()=>{padMel=false;renderPads()});
$('#padOm').addEventListener('click',()=>{padOct--;renderPads()});$('#padOp').addEventListener('click',()=>{padOct++;renderPads()});
/* ---------- DIRECTO (v3.17): efectos mientras se mantiene el dedo ---------- */
const PFX=[['rep','Repetir','1/4',4],['rep','Repetir','1/8',2],['rep','Repetir','1/16',1],['rep','Repetir','1/32',.5],['gate','Corte','1/8',2],['gate','Corte','1/16',1],['lp','Filtro','solo graves'],['hp','Filtro','solo agudos'],['echo','Eco','3/16',3],['tape','Freno','cinta',8]];
$('#pfG').innerHTML=PFX.map((p,i)=>`<button type="button" class="pf" data-p="${i}" data-k="${p[0]}" aria-pressed="false"><b>${p[1]}</b><small>${p[2]}</small><i></i></button>`).join('');
const pfOn=new Map();/* puntero -> {i, amt} */
/* instante de la semicorchea más cercana, para que lo repetido encaje con el ritmo */
function pfT0(){const sr=ctx.sampleRate,now=ctx.currentTime,spb=60/S.bpm/4;if(!S.play||S.gt==null)return Math.round(now*sr);const b=S.gt-((S.g%2)?S.swing*spb*.4:0);return Math.round((b+Math.round((now-b)/spb)*spb+.005)*sr)}
function pfSend(i,on,amt,first){if(!M.perf)return;const [k,,,n]=PFX[i],sr=ctx.sampleRate,st=60/S.bpm/4*sr,m={k,on:on?1:0};if(k==='rep'||k==='gate'){if(!first&&on)return;m.t=pfT0();m.n=Math.round(st*n)}else if(k==='lp')m.c=140*Math.pow(60,amt);else if(k==='hp')m.c=150*Math.pow(40,amt);else if(k==='echo'){m.n=Math.round(st*n);m.fb=.3+amt*.58}else m.n=Math.round(st*n);M.perf.port.postMessage(m)}
const pfAny=(k,no)=>[...pfOn.values()].filter(x=>x!==no&&PFX[x.i][0]===k).pop();
function pfDown(id,i,amt){if(!ensure())return;if(!M.perf){swapPerf();if(!M.perf){flash(ctx._pend?'PULSA STOP Y PLAY PARA ACTIVARLO':'NO DISPONIBLE EN ESTE NAVEGADOR');return}}haptic();const o={i,amt};pfOn.set(id,o);pfSend(i,true,amt,true);paintPf()}
function pfUp(id){const o=pfOn.get(id);if(!o)return;pfOn.delete(id);const q=pfAny(PFX[o.i][0]);if(q)pfSend(q.i,true,q.amt,true);else pfSend(o.i,false,o.amt);if(xyOn!=null)xySend(true);paintPf()}
function pfAll(){[...pfOn.keys()].forEach(pfUp);xyUp()}
function paintPf(){const on=new Map([...pfOn.values()].map(o=>[o.i,o.amt]));$$('#pfG .pf').forEach((b,i)=>{b.setAttribute('aria-pressed',on.has(i));b.lastChild.style.height=on.has(i)&&['lp','hp','echo'].includes(PFX[i][0])?Math.round(on.get(i)*100)+'%':'0'})}
const pfAmt=(e,b)=>{const q=b.getBoundingClientRect();return clamp(1-(e.clientY-q.top)/q.height,0,1)};
$('#pfG').addEventListener('pointerdown',e=>{const b=e.target.closest('.pf');if(!b)return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(err){}pfDown(e.pointerId,+b.dataset.p,pfAmt(e,b))});
$('#pfG').addEventListener('pointermove',e=>{const o=pfOn.get(e.pointerId);if(!o||!['lp','hp','echo'].includes(PFX[o.i][0]))return;const a=pfAmt(e,$$('#pfG .pf')[o.i]);if(Math.abs(a-o.amt)<.01)return;o.amt=a;pfSend(o.i,true,a);paintPf()});
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>$('#pfG').addEventListener(ev,e=>pfUp(e.pointerId)));
$('#pfG').addEventListener('contextmenu',e=>e.preventDefault());
$('#pfG').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){const b=e.target.closest('.pf');if(b){e.preventDefault();pfDown('k'+b.dataset.p,+b.dataset.p,.5)}}});$('#pfG').addEventListener('keyup',e=>{const b=e.target.closest('.pf');if(b)pfUp('k'+b.dataset.p)});
/* pad XY (v4.2): a los lados el filtro (izquierda quita agudos, derecha quita graves, centro limpio) y hacia arriba el eco */
const xyE=$('#xyP');let xyOn=null,xyX=0,xyY=0,xyK=0;
const xyLp=x=>140*Math.pow(120,1+x),xyHp=x=>30*Math.pow(200,x);
function xySend(on){if(!M.perf)return;const P=m=>M.perf.port.postMessage(m),lp=on&&xyX<-.06,hp=on&&xyX>.06,ec=on&&xyY>.04,
  set=(k,o,m)=>{if(o)P({k,on:1,...m});else{const q=pfAny(k);if(q)pfSend(q.i,true,q.amt,true);else P({k,on:0})}};
  set('lp',lp,{c:xyLp(xyX)});set('hp',hp,{c:xyHp(xyX)});set('echo',ec,{n:Math.round(180/S.bpm/4*ctx.sampleRate),fb:.3+xyY*.5,s:Math.min(1,xyY*1.3)})}
function xyPaint(){const on=xyOn!=null;xyE.classList.toggle('on',on);xyE.style.setProperty('--x',((xyX+1)*50).toFixed(1)+'%');xyE.style.setProperty('--y',((1-xyY)*100).toFixed(1)+'%');$('#xyF').textContent=!on||Math.abs(xyX)<=.06?'FILTRO —':xyX<0?'LP '+fmtF(Math.round(xyLp(xyX))):'HP '+fmtF(Math.round(xyHp(xyX)));$('#xyV').textContent=!on||xyY<=.04?'ECO —':'ECO '+Math.round(xyY*100)+'%'}
function xyDown(id){if(!ensure())return false;if(!M.perf){swapPerf();if(!M.perf){flash(ctx._pend?'PULSA STOP Y PLAY PARA ACTIVARLO':'NO DISPONIBLE EN ESTE NAVEGADOR');return false}}xyOn=id;return true}
function xyUp(){if(xyOn==null)return;xyOn=null;xySend(false);xyX=0;xyY=0;xyPaint()}
const xyPos=e=>{const q=xyE.getBoundingClientRect();xyX=clamp((e.clientX-q.left)/q.width*2-1,-1,1);xyY=clamp(1-(e.clientY-q.top)/q.height,0,1);xySend(true);xyPaint()};
xyE.addEventListener('pointerdown',e=>{if(xyOn!=null||e.button)return;e.preventDefault();if(!xyDown(e.pointerId))return;try{xyE.setPointerCapture(e.pointerId)}catch(err){}haptic();xyPos(e)});
xyE.addEventListener('pointermove',e=>{if(xyOn===e.pointerId)xyPos(e)});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>xyE.addEventListener(ev,e=>{if(xyOn===e.pointerId)xyUp()}));
xyE.addEventListener('contextmenu',e=>e.preventDefault());
/* con teclado: las flechas mueven el punto y al soltarlas vuelve al sonido normal */
xyE.addEventListener('keydown',e=>{const m={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(!m)return;e.preventDefault();e.stopPropagation();if(xyOn==null&&!xyDown('k'))return;if(xyOn!=='k')return;if(!e.repeat)xyK++;xyX=clamp(xyX+m[0],-1,1);xyY=clamp(xyY+m[1],0,1);xySend(true);xyPaint()});
xyE.addEventListener('keyup',e=>{if(!/^Arrow/.test(e.key))return;e.stopPropagation();xyK=Math.max(0,xyK-1);if(!xyK&&xyOn==='k')xyUp()});xyE.addEventListener('blur',()=>{xyK=0;if(xyOn==='k')xyUp()});
window.addEventListener('blur',pfAll);document.addEventListener('visibilitychange',()=>{if(document.hidden)pfAll()});
$('#dirM').innerHTML=CH.map((c,i)=>`<button type="button" data-i="${i}" style="--c:var(--h${i})" aria-label="Silenciar ${c[0]}">${c[1]}</button>`).join('');
$('#dirM').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;haptic();toggleMS(+b.dataset.i,'m')});
function paintDir(){if(S.tab!=='dir')return;const any=C.some(c=>c.solo);$$('#dirM button').forEach((b,i)=>b.setAttribute('aria-pressed',!(C[i].mute||(any&&!C[i].solo))))}
/* ---------- MIDI (v4.0): notas y mandos de un teclado o controlador, donde el navegador lo permita ---------- */
let midiA=null,midLearn=0,midSel=null;const MGM={35:0,36:0,37:1,38:1,40:1,39:2,42:3,44:3,46:4,49:4,51:4,41:5,43:5,45:5,47:5,48:5,50:5},MDEF={74:'k_c_tn',71:'k_c_br',72:'k_c_dc',91:'k_c_rev',93:'k_c_dly',7:'lvr'};
const midSt=t=>{$('#midSt').textContent=t};
function midNote(ch,n,v){if(!ensure())return;const t=ctx.currentTime+.002,vv=.3+v/127*.75;let i,off=0;if(ch===9){i=MGM[n];if(i==null)return}else if(!MEL(S.ch)&&ch===0&&DTAB.includes(S.tab)&&S.tab!=='roll'&&!padMel){i=S.ch;off=clamp(n-60,-24,24)}else{i=melCh();off=n-NBASE[i]-S.root;while(off<0)off+=12;while(off>24)off-=12}
  if(i<SUBI){drum(i,t,vv,undefined,false,off)}else mel(i,off,t,vv,v>115,false);padRecord(i,off);const b=$$('#pads .pad')[i];if(b&&S.tab==='pads'&&!padMel){b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),110)}}
function midCC(ch,cc,v){const k=ch+':'+cc;if(midLearn===2&&midSel){S.mmap[k]=midSel;const l=document.querySelector('label[for="'+midSel+'"]');midLearn=0;midSel=null;paintMidi();midSt('Asignado al mando '+cc+': '+(l?l.firstChild.textContent.trim():'control')+'.');save();return}
  const el=document.getElementById(S.mmap[k]||MDEF[cc]||'');if(!el||el.type!=='range')return;const a=+el.min,b=+el.max;el.value=a+(b-a)*v/127;el.dispatchEvent(new Event('input',{bubbles:true}));if(mrB){clearTimeout(midCC.t);midCC.t=setTimeout(mrEnd,350)}}
function midMsg(e){const [s,a,b]=e.data,t=s&0xf0,ch=s&15;if(t===0x90&&b>0)midNote(ch,a,b);else if(t===0xb0)midCC(ch,a,b);else if(s===0xfa||s===0xfb){if(!S.play)$('#play').click()}else if(s===0xfc){if(S.play)$('#stopb').click()}}
function midBind(){if(!midiA)return;const n=[];midiA.inputs.forEach(i=>{i.onmidimessage=S.midi?midMsg:null;if(i.state!=='disconnected')n.push(i.name||'MIDI')});if(S.midi)midSt(n.length?'Conectado: '+n.join(', ')+'.':'MIDI activado. Conecta un teclado o controlador.')}
async function midOn(q){if(!navigator.requestMIDIAccess){midSt('Este navegador no admite MIDI. Funciona en Chrome y Edge (Android y ordenador).');S.midi=false;paintMidi();return}try{midiA=midiA||await navigator.requestMIDIAccess();midiA.onstatechange=midBind;midBind()}catch(e){S.midi=false;midSt(q?'':'El navegador no ha dado permiso para usar MIDI.')}paintMidi()}
function paintMidi(){$('#midB').setAttribute('aria-pressed',!!S.midi);$('#midB').textContent=S.midi?'MIDI: sí':'MIDI: no';$('#midL').disabled=!S.midi;$('#midL').setAttribute('aria-pressed',midLearn>0);$('#midX').disabled=!Object.keys(S.mmap).length;document.documentElement.toggleAttribute('data-learn',midLearn===1)}
$('#midB').addEventListener('click',()=>{S.midi=!S.midi;save();if(S.midi)midOn();else{midBind();midSt('');paintMidi()}});
$('#midL').addEventListener('click',()=>{midLearn=midLearn?0:1;midSel=null;paintMidi();if(midLearn){midSt('Ve a la pantalla que quieras y mueve un control.');flash('MUEVE UN CONTROL DE LA APP')}});
$('#midX').addEventListener('click',()=>{S.mmap={};paintMidi();save();midSt('Asignaciones borradas: vuelven las de fábrica.')});
document.addEventListener('input',e=>{if(midLearn!==1||!(e.isTrusted||e._kn)||e.target.type!=='range'||!e.target.id)return;midSel=e.target.id;midLearn=2;paintMidi();flash('AHORA MUEVE EL MANDO MIDI')},true);
if(!S.mmap||typeof S.mmap!=='object')S.mmap={};for(const k in S.mmap)S.mmap[k]=S.mmap[k].replace(/^[kb]_ms_mvol$/,'dm_ms_mvol').replace(/^k_ms_(lim|lig)$/,'b_ms_$1').replace(/^[kb]_ms_(?!lim$|lig$)/,'m_ms_');paintMidi();if(S.midi)midOn(true);
/* ---------- PIANO ROLL: una nota por paso y pista melodica; mismas notas que la fila NOTA ---------- */
let rollOct=0,rollPg=0,rollPh=-1,rollDrag=null,rollLast=null,rollXY=[0,0],rollVel=2;const VNAME=['','SUAVE · 45%','NORMAL · 75%','FUERTE · 100%'];
function rollChips(){const el=$('#rollSnd');el.innerHTML=CH.map((c,i)=>`<button type="button" data-i="${i}" style="--c:var(--h${i})" aria-pressed="${S.ch===i}">${c[1]}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(!b)return;setCh(+b.dataset.i);updLcd();rollPg=0;renderRoll()}}
const rollBase=ch=>ch<SUBI?-12:0,rollVal=(p,ch,i)=>ch<SUBI?(p.d[ch][i]>0?p.dn[ch][i]:null):(p[NK[ch]][i]>=0?p[NK[ch]][i]:null),rollLbl=(ch,o)=>ch<SUBI?(o>0?'+':'')+o:nname(NBASE[ch]+S.root+o);
function renderRoll(){const el=$('#roll');if(!el)return;
  const ch=S.ch,p=P[S.pat],len=C[ch].len,pages=len>16?Math.ceil(len/16):1,[lo,hi]=octLim(ch);
  rollOct=clamp(rollOct,lo,hi);rollPg=Math.min(rollPg,pages-1);el.style.setProperty('--c','var(--h'+ch+')');$('#rollVelBox').style.setProperty('--c','var(--h'+ch+')');
  rollChips();$('#rollOv').textContent=octTxt(rollOct);$('#rollPg').hidden=pages<2;$$('#rollPg button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pg===rollPg));
  const offs=SC[S.scale].map(o=>o+rollBase(ch)+12*rollOct),rows=offs.length;
  const rowOf=v=>{if(v==null)return -1;let best=0,bd=1e9;offs.forEach((o,k)=>{const dd=Math.abs(o-v);if(dd<bd){bd=dd;best=k}});return best};
  let h='<span></span>';for(let x=0;x<16;x++)h+=`<span class="rh${x%4?'':' b'}" data-x="${x}">${x+1+16*rollPg}</span>`;
  for(let k=rows-1;k>=0;k--){h+=`<span class="rn2">${rollLbl(ch,offs[k])}</span>`;
    for(let x=0;x<16;x++){const i=x+16*rollPg,v=i<len?rollVal(p,ch,i):null,exact=v!=null&&offs[k]===v,ghost=v!=null&&rowOf(v)===k&&!exact,vl=exact?(ch<SUBI?p.d[ch][i]:p[VK[ch]][i]):0;
      h+=`<i class="rc${x%4<2?' g':''}${i>=len?' off':''}${exact?' on v'+vl:''}${ghost?' ov':''}" data-x="${x}" data-o="${offs[k]}"></i>`}}
  el.style.gridTemplateColumns='23px repeat(16,minmax(0,1fr))';el.innerHTML=h;rollPh=-1;rollCursor()}
function rollCursor(){if(S.tab!=='roll')return;const len=C[S.ch].len,g=(S.play||paused)&&S.pp===S.pat?(S.g%len)-16*rollPg:-1,x=g>=0&&g<16?g:-1;if(x===rollPh)return;
  $$('#roll .ph').forEach(c=>c.classList.remove('ph'));if(x>=0)$$('#roll [data-x="'+x+'"]').forEach(c=>c.classList.add('ph'));rollPh=x}
function rollPaint(c){if(!c||c===rollLast||c.classList.contains('off'))return;rollLast=c;
  const ch=S.ch,p=P[S.pat],i=+c.dataset.x+16*rollPg,off=+c.dataset.o,has=c.classList.contains('on')||c.classList.contains('ov');
  if(rollDrag==null)rollDrag=has?'del':'add';
  if(ch<SUBI){const a=p.d[ch];
    if(rollDrag==='add'){if(a[i]>0&&p.dn[ch][i]===off)return;a[i]=a[i]||rollVel;p.dn[ch][i]=off;if(S.aud&&ensure())drum(ch,ctx.currentTime+.005,VEL[rollVel],undefined,false,off)}
    else{if(!a[i]||!has)return;a[i]=0;clrX(p,ch,i)}}
  else{const a=p[NK[ch]];
    if(rollDrag==='add'){if(a[i]===off)return;a[i]=off;p[VK[ch]][i]=rollVel;clrX(p,ch,i);if(S.aud&&ensure())mel(ch,off,ctx.currentTime+.005,VEL[rollVel],false,false)}
    else{if(a[i]<0||!has)return;a[i]=-1;clrX(p,ch,i);if(ch===ACI)p.asl[i]=0}}
  renderRoll();updGrid();renderChips();saveSoon()}
(()=>{const el=$('#roll');
  el.addEventListener('pointerdown',e=>{const c=e.target.closest('.rc');if(!c)return;e.preventDefault();snap();rollDrag=null;rollLast=null;rollXY=[e.clientX,e.clientY];haptic();try{el.setPointerCapture(e.pointerId)}catch(err){}rollPaint(c)});
  el.addEventListener('pointermove',e=>{if(!el.hasPointerCapture||!el.hasPointerCapture(e.pointerId))return;const dx=e.clientX-rollXY[0],dy=e.clientY-rollXY[1],n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/6));
    for(let k=1;k<=n;k++){const t=document.elementFromPoint(rollXY[0]+dx*k/n,rollXY[1]+dy*k/n),c=t&&t.closest?t.closest('#roll .rc'):null;if(c&&c!==rollLast)rollPaint(c)}rollXY=[e.clientX,e.clientY]});
  ['pointerup','pointercancel'].forEach(ev=>el.addEventListener(ev,()=>{rollDrag=null;rollLast=null}));
  el.addEventListener('contextmenu',e=>e.preventDefault())})();
$('#rollVelAll').addEventListener('click',()=>{snap();const ch=S.ch,p=P[S.pat];let n=0;
  for(let i=0;i<C[ch].len;i++){if(ch<SUBI){if(p.d[ch][i]>0){p.d[ch][i]=rollVel;n++}}else if(p[NK[ch]][i]>=0){p[VK[ch]][i]=rollVel;n++}}
  renderRoll();updGrid();renderChips();saveSoon();flash(n?'FUERZA '+VNAME[rollVel]+' · '+n+' NOTAS':'SIN NOTAS')});
$('#rollVel').addEventListener('input',e=>{rollVel=+e.target.value;$('#rollVo').textContent=VNAME[rollVel]});
$('#rollOm').addEventListener('click',()=>{rollOct--;renderRoll()});$('#rollOp').addEventListener('click',()=>{rollOct++;renderRoll()});
$('#rollPg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;rollPg=+b.dataset.pg;renderRoll()});
/* DJ filter: one bipolar knob over master LP / HP. DJHP = tope del filtro de graves (1.4 -> 4,8 kHz; antes .8 -> 460 Hz) */
const DJHP=1.4;
const djOut=v=>v===0?'OFF':v<0?'LP '+fmtF(Math.round(Math.min(20000,180*Math.pow(110,1+v*.75)))):'HP '+fmtF(Math.round(msHp(v*DJHP)));
function djSet(v){if(Math.abs(v)<.04)v=0;setFxVal('ms','mcut',v<0?1+v*.75:1);setFxVal('ms','mhp',v>0?v*DJHP:0);$('#djo').textContent=djOut(v);return v}
(()=>{const r=$('#djf');const v0=S.mhp>0?S.mhp/DJHP:S.mcut<1?(S.mcut-1)/.75:0;r.value=Math.round(v0*100);$('#djo').textContent=djOut(Math.round(v0*100)/100);
  r.addEventListener('input',()=>{const v=djSet(r.value/100);if(v===0)r.value=0});let lt=0;
  r.addEventListener('pointerup',()=>{const n=Date.now();if(n-lt<300){r.value=0;djSet(0);lt=0}else lt=n})})();

/* ---------- MACRO: subidón que desliza el usuario (v2.68) ---------- */
S.sb=Object.assign({rel:'drop',cur:'norm',hit:true,on:{flt:1,rev:1,dly:1,drv:1}},S.sb);S.sb.on=Object.assign({flt:1,rev:1,dly:1,drv:1},S.sb.on);const SBD={fl:.667,q:.384,rp:1,dr:.3,sp:.75};S.sb.p=Object.assign({},SBD,S.sb.p);const sbMax=()=>1+.6*S.sb.p.fl;
const SB_HP=DJHP,SBK=[['flt','Filtro'],['rev','Reverb'],['dly','Delay'],['drv','Drive']],SBCUR={soft:.7,norm:1,exp:2.6};
let sbBase=null,sbP=0,sbRaf=0,sbDown=false;const sbF=$('#sbF');
const sbCap=()=>({mhp:S.mhp,mcut:S.mcut,rm:S.rev.mix,ro:S.rev.on,dm:S.dly.mix,df:S.dly.fb,dop:S.dly.on,dr:S.mdrive});
function sbPos(p){sbF.style.setProperty('--p',(p*100).toFixed(1)+'%');sbF.setAttribute('aria-valuenow',Math.round(p*100));$('#sbO').textContent=Math.round(p*100)+'%'}
function sbBars(){const v={flt:S.mhp/sbMax(),rev:S.rev.mix,dly:S.dly.mix,drv:S.mdrive},tx={flt:S.mhp>0?'HP '+fmtF(Math.round(msHp(S.mhp))):'OFF',rev:pct(S.rev.mix),dly:pct(S.dly.mix),drv:pct(S.mdrive)};
  SBK.forEach(([k])=>{const b=$('#sbb_'+k),o=$('#sbo_'+k);if(b)b.style.width=(clamp(v[k],0,1)*100).toFixed(0)+'%';if(o)o.textContent=tx[k]})}
let sbBaseE=0,sbEm=0,sbK=1,sbAgcT=0;const sbBuf=new Float32Array(2048);
const sbEnergy=()=>{M.ana.getFloatTimeDomainData(sbBuf);let s=0;for(let i=0;i<2048;i++)s+=sbBuf[i]*sbBuf[i];return s/2048};
setInterval(()=>{if(sbBase||!ctx||!M.ana||!S.play)return;const e=sbEnergy();if(e>1e-8)sbBaseE=sbBaseE?sbBaseE*.95+e*.05:e},100);
function sbAgcTick(){if(!sbBase||!ctx||!M.ana||!S.play||!sbBaseE)return;const st=drvRms(sbBase.dr)/drvRms(S.mdrive),e=sbEnergy();if(e<1e-8)return;sbEm=sbEm?sbEm*.93+e*.07:sbBaseE;sbK=clamp(sbK*Math.pow(sbBaseE/sbEm,.15),.3,8);M.sbg.gain.setTargetAtTime(st*sbK,ctx.currentTime,.03)}
function sbAgcStart(){if(sbAgcT)return;sbK=1;sbEm=sbBaseE;sbAgcT=setInterval(sbAgcTick,50)}
function sbAgcStop(){clearInterval(sbAgcT);sbAgcT=0;sbK=1;sbEm=0}
/* ganancia de un seno de amplitud A tras el drive a (salida/entrada en RMS); sirve para compensar el volumen */
const drvRms=(a,A=.12)=>{const k=a*70;let s=0;for(let i=0;i<256;i++){const x=A*Math.sin(i/256*2*Math.PI),y=(1+k)*x/(1+k*Math.abs(x));s+=y*y}return Math.sqrt(s/256)/(A/Math.SQRT2)};
function sbApply(p){const c=Math.pow(clamp(p,0,1),SBCUR[S.sb.cur]||1),b=sbBase,on=S.sb.on,L=(a,m)=>a+(Math.max(a,m)-a)*c;
  if(on.flt){S.mcut=1;const g=.6*c+.4*(1-Math.pow(1-c,2)),pp=S.sb.p,wd=.4+.6*pp.rp,w=clamp(1-Math.abs(g-pp.rp)/wd,0,1);S.mhp=b.mhp+(Math.max(b.mhp,sbMax())-b.mhp)*g;if(ctx&&M.mhp)M.mhp.Q.setTargetAtTime(.7+7.3*pp.q*w,ctx.currentTime,.02)}
  if(on.rev){S.rev.mix=L(b.rm,S.sb.p.sp);if(c>.02)S.rev.on=true}
  if(on.dly){S.dly.mix=L(b.dm,.8*S.sb.p.sp);S.dly.fb=L(b.df,.96*S.sb.p.sp);if(c>.02)S.dly.on=true}
  if(on.drv)S.mdrive=L(b.dr,S.sb.p.dr);
  if(ctx&&M.sbg)M.sbg.gain.setTargetAtTime(drvRms(b.dr)/drvRms(S.mdrive)*sbK,ctx.currentTime,.03);
  applyMaster();sbBars()}
function sbRestore(){const b=sbBase;if(!b)return;S.mhp=b.mhp;S.mcut=b.mcut;S.rev.mix=b.rm;S.rev.on=b.ro;S.dly.mix=b.dm;S.dly.fb=b.df;S.dly.on=b.dop;S.mdrive=b.dr;if(ctx&&M.mhp)M.mhp.Q.setTargetAtTime(.7+S.mhres*14,ctx.currentTime,.03);if(ctx&&M.sbg)M.sbg.gain.setTargetAtTime(1,ctx.currentTime,.03);sbAgcStop();applyMaster()}
function sbSched(p){sbP=p;sbPos(p);if(!sbRaf)sbRaf=requestAnimationFrame(()=>{sbRaf=0;if(sbBase)sbApply(sbP)})}
const sbFrom=e=>{const r=sbF.getBoundingClientRect();return clamp((e.clientX-r.left-22)/Math.max(1,r.width-44),0,1)};
sbF.addEventListener('pointerdown',e=>{e.preventDefault();ensure();try{sbF.setPointerCapture(e.pointerId)}catch(x){}sbDown=true;sbF.classList.remove('rel');if(!sbBase)sbBase=sbCap();sbAgcStart();sbSched(sbFrom(e))});
sbF.addEventListener('pointermove',e=>{if(sbDown)sbSched(sbFrom(e))});
function sbEnd(){if(!sbDown)return;sbDown=false;if(sbRaf){cancelAnimationFrame(sbRaf);sbRaf=0;if(sbBase)sbApply(sbP)}
  if(S.sb.rel==='drop'){sbRestore();sbBase=null;sbF.classList.add('rel');sbPos(0);sbP=0;sbBars();updDock();if(S.sb.hit&&ctx&&ctx.state==='running'){const t=ctx.currentTime+.005;drum(0,t,VEL[3]);drum(4,t,VEL[3])}}
  else{if(sbP<.02){sbRestore();sbBase=null;sbPos(0)}renderFx();renderMixLim();renderMstFx();updDock();saveSoon()}}
['pointerup','pointercancel'].forEach(ev=>sbF.addEventListener(ev,sbEnd));
sbF.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'||e.key==='ArrowUp'?.05:e.key==='ArrowLeft'||e.key==='ArrowDown'?-.05:0;if(!d)return;e.preventDefault();if(!sbBase)sbBase=sbCap();sbAgcStart();sbF.classList.remove('rel');sbSched(clamp(sbP+d,0,1));clearTimeout(sbF._kt);sbF._kt=setTimeout(()=>{sbDown=true;sbEnd()},700)});
$('#sbBars').innerHTML=SBK.map(([k,l])=>`<div class="m"><span>${l}</span><div class="t"><b id="sbb_${k}"></b></div><em id="sbo_${k}"></em></div>`).join('');
$('#sbTg').innerHTML=SBK.map(([k,l])=>`<button type="button" data-k="${k}" aria-pressed="true">${l}</button>`).join('')+'<button type="button" data-k="hit" aria-pressed="true">Golpe al caer</button>';
function updMacro(){$$('#sbRel button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.sb.rel));$$('#sbCur button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.sb.cur));
  $$('#sbTg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==='hit'?!!S.sb.hit:!!S.sb.on[b.dataset.k]));$('#sbHint').textContent=S.sb.rel==='drop'?'al soltar: drop':'al soltar: se queda';if(!sbBase)sbBars()}
$('#sbRel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.sb.rel=b.dataset.v;updMacro();saveSoon()});
$('#sbCur').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.sb.cur=b.dataset.v;updMacro();saveSoon()});
$('#sbTg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;if(k==='hit')S.sb.hit=!S.sb.hit;else S.sb.on[k]=S.sb.on[k]?0:1;updMacro();saveSoon()});
const SBP=[['fl','Filtro tope',v=>'HP '+fmtF(Math.round(msHp(1+.6*v)))],['q','Resonancia',v=>'Q '+(.7+7.3*v).toFixed(1)],['rp','Pico resonancia',v=>v>=.98?'final':v<=.02?'inicio':Math.round(v*100)+'%'],['dr','Drive',v=>pct(v)],['sp','Espacio',v=>pct(v)]];
$('#sbP').innerHTML=SBP.map(([k,l])=>`<div class="k"><label for="sbp_${k}">${l} <output id="sbq_${k}"></output></label><input id="sbp_${k}" data-p="${k}" type="range" min="0" max="1000" value="${Math.round(S.sb.p[k]*1000)}"></div>`).join('')+'<button type="button" id="sbReset" class="sbrs">Valores de fábrica</button>';
function sbpUi(){SBP.forEach(([k,l,f])=>{const o=$('#sbq_'+k),i=$('#sbp_'+k);if(o)o.textContent=f(S.sb.p[k]);if(i&&document.activeElement!==i)i.value=Math.round(S.sb.p[k]*1000)})}
$('#sbP').addEventListener('input',e=>{const el=e.target,k=el.dataset.p;if(!k)return;S.sb.p[k]=el.value/1000;sbpUi();saveSoon()});
dblTap($('#sbP'),'input[type=range]',el=>{const k=el.dataset.p;S.sb.p[k]=SBD[k];sbpUi();saveSoon()});
$('#sbReset').addEventListener('click',()=>{S.sb.p=Object.assign({},SBD);sbpUi();saveSoon();flash('SUBIDÓN: VALORES DE FÁBRICA')});
sbpUi();
updMacro();sbPos(0);
/* ---------- SONG (arrangement + audio lanes) ---------- */
const PCOL=['#2ee6d6','#fb7185','#c58bff','#a6f03d','#fbbf24','#38bdf8','#ff7ac8','#7ee787','#ffa94d','#9fb4ff','#f5a3ff','#d4e157','#5ce0ff','#ff9b8a','#b8f2c9','#e8d5a3'],LCOL={a1:'#38bdf8',a2:'#fbbf24',a3:'#e879f9',a4:'#2dd4bf'};
let songPal=0;
function renderSongPal(){const us=P.map((p,i)=>i<4||!pEmpty(p)||S.song.bars.includes(i)||i===S.pat);if(songPal>=0&&!us[songPal])songPal=0;$('#songPal').innerHTML=[...PL].map((l,i)=>us[i]?`<button type="button" class="sc on" data-pal="${i}" style="--c:${PCOL[i]}" aria-pressed="${songPal===i}" aria-label="Usar patrón ${l}">${l}</button>`:'').join('')+`<button type="button" class="sc" data-pal="-1" aria-pressed="${songPal===-1}" aria-label="Vaciar compás">·</button>`}
let songUndoState=null;
function rememberSong(){songUndoState={bars:[...S.song.bars]};LID.forEach(id=>{songUndoState[id]=[...S.lanes[id].on]});$('#songUndo').disabled=false}
function renderSongOps(n){const src=$('#songSrc'),dst=$('#songDst');if(!src||!dst)return;const a=src.value,b=dst.value;src.replaceChildren();dst.replaceChildren();for(let i=0;i<n;i++){src.add(new Option('Compás '+(i+1),i));dst.add(new Option('Compás '+(i+1),i))}src.value=a!==''&&+a<n?a:'0';dst.value=b!==''&&+b<n?b:(n>1?'1':'0');$('#songUndo').disabled=!songUndoState}
const patMini=p=>{let d='';for(let c=0;c<NCH;c++)for(let i=0;i<16;i++)if(velAt(p,c,i))d+=`M${i} ${c}h.8v.7h-.8z`;return`<svg viewBox="0 0 16 10" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`};
/* qué suena (y se exporta) y cuánto dura: el patrón, la cadena o la canción. Lo dicen Arreglo y Exportar audio */
const chainN=()=>!S.song.on&&S.chain?Math.max(1,S.chainSet.filter(Boolean).length):1;
/* compases a exportar: una vuelta de la cadena son todos sus patrones; tope de 32 compases (como la canción) para no agotar la memoria del móvil */
const recL=()=>[8,4,2,1].find(l=>l===1||(l<=recN&&l*chainN()<=32)),recBars=()=>S.song.on?S.song.len:recL()*chainN();
function playSrc(){const so=S.song.on,ch=!so&&S.chain?S.chainSet.map((v,i)=>v?PL[i]:'').filter(Boolean):[],bars=recBars(),s=Math.round(bars*240/S.bpm);
  return{n:so?'Canción':ch.length>1?'Cadena '+(ch.length>4?ch.length+' patrones':ch.join('+')):'Patrón '+(ch[0]||PL[S.pat]),t:Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),so,void:so&&!S.song.bars.slice(0,S.song.len).some(v=>v>=0)&&!LID.some(id=>LB[id]&&S.lanes[id].on.slice(0,S.song.len).some(Boolean))}}
function paintSrc(){if(S.tab!=='song'&&S.tab!=='file')return;const x=playSrc(),a=x.n+(x.so?' · '+x.t:''),e=x.void?'El arreglo está vacío':x.n+' · '+x.t;
  if($('#arrT').textContent!==a)$('#arrT').textContent=a;if($('#expI').textContent!==e)$('#expI').textContent=e;$$('#recN button').forEach(b=>{const l=+b.dataset.n;b.disabled=x.so||(l>1&&l*chainN()>32);b.setAttribute('aria-pressed',l===recL())})}
function renderSong(){const g=S.song,n=g.len;
  $$('#songMode button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.v==='1')===g.on));
  $$('#songLen button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n));
  /* v4.8: bloques de 8 compases (caben en el móvil sin desplazar de lado). Los patrones iguales seguidos se unen como un clip, con sus notas en miniatura;
     las filas de audio salen solo si la pista tiene audio */
  const mn={},mini=v=>mn[v]||(mn[v]=patMini(P[v])),au=LID.filter(id=>LB[id]||S.lanes[id].sid);let h='';
  for(let o=0;o<n;o+=8){h+='<div class="sgb"><span class="lab"></span>';for(let b=o;b<o+8;b++)h+=`<span class="bn${b%4?'':' b'}">${b+1}</span>`;h+='<span class="lab">PAT</span>';
    for(let b=o;b<o+8;b++){const v=g.bars[b],on=v>=0,L=on&&b>o&&g.bars[b-1]===v,Rr=on&&b<o+7&&g.bars[b+1]===v;h+=`<button class="sc${on?' on':''}${L?' jl':''}${Rr?' jr':''}" data-r="pat" data-b="${b}" style="--c:${on?PCOL[v]:'transparent'}" aria-label="Compás ${b+1}: ${on?'patrón '+PL[v]:'vacío'}">${on?'<b>'+PL[v]+'</b>'+mini(v):'·'}</button>`}
    au.forEach(id=>{const k=LID.indexOf(id);h+=`<span class="lab al" style="--c:${LCOL[id]}">A${k+1}</span>`;for(let b=o;b<o+8;b++)h+=`<button class="sc au${S.lanes[id].on[b]?' on':''}" data-r="${id}" data-b="${b}" style="--c:${LCOL[id]}" aria-label="Audio ${k+1} compás ${b+1}" aria-pressed="${!!S.lanes[id].on[b]}"></button>`});h+='</div>'}
  $('#songGrid').innerHTML=h;paintSrc();
  const openL=new Set($$('#lanes details[open]').map(d=>d.dataset.id));
  $('#lanes').innerHTML=LID.map((id,k)=>{const L=S.lanes[id],nm=LN[id]?LN[id]+' · '+LB[id].duration.toFixed(1)+' s':'Sin audio';return`<details class="lane${LB[id]||L.sid?' has':''}" data-id="${id}" style="--c:${LCOL[id]}"${openL.has(id)?' open':''}><summary class="lh"><b>AUDIO ${k+1}</b><span class="fnm">${nm}</span><div class="seg"><button data-la="load" data-id="${id}">Cargar</button><button data-la="del" data-id="${id}"${LB[id]?'':' disabled'} aria-label="Quitar audio ${k+1}">✕</button></div></summary><div class="lbody"><canvas id="wv_${id}" aria-hidden="true"></canvas>`+
    `<div class="lrow"><label>BPM original<input type="number" inputmode="numeric" min="40" max="240" data-lb="${id}" value="${L.bpm}"></label><label>Bucle<div class="seg" data-ll="${id}">${[1,2,4,8].map(x=>`<button data-n="${x}" aria-pressed="${L.loop===x}">${x}</button>`).join('')}</div></label></div>`+
    `<div class="k"><label for="lv_${id}">Volumen <output id="lvo_${id}">${Math.round(L.vol*100)}</output></label><input id="lv_${id}" type="range" min="0" max="100" value="${Math.round(L.vol*100)}" data-lv="${id}"></div></div></details>`}).join('');
  LID.forEach(drawLane);renderSongPal();renderSongOps(n);paintSongPH()}
function paintSongPH(){$$('#songGrid .sc').forEach(c=>c.classList.toggle('ph',(S.play||paused)&&S.song.on&&+c.dataset.b===S.bar))}
function songEdit(mode){const src=+$('#songSrc').value,dst=+$('#songDst').value,n=S.song.len;if(!Number.isInteger(src)||src<0||src>=n)return;if(mode!=='repeat'&&src===dst){flash('ELIGE OTRO COMPÁS');return}rememberSong();const p=S.song.bars[src],ls=LID.map(id=>S.lanes[id].on[src]),end=mode==='repeat'?n:dst+1,start=mode==='repeat'?src+1:dst;if(mode==='repeat'&&start>=end){songUndoState=null;$('#songUndo').disabled=true;flash('NO HAY COMPASES DESPUÉS');return}for(let i=start;i<end;i++){S.song.bars[i]=p;LID.forEach((id,k)=>{S.lanes[id].on[i]=ls[k]})}if(mode==='move'){S.song.bars[src]=-1;LID.forEach(id=>{S.lanes[id].on[src]=0})}renderSong();$('#songSrc').value=src;$('#songDst').value=dst;save();flash(mode==='move'?'COMPÁS MOVIDO':mode==='repeat'?'REPETIDO AL FINAL':'COMPÁS COPIADO')}
$('#songCopy').addEventListener('click',()=>songEdit('copy'));
$('#songMove').addEventListener('click',()=>songEdit('move'));
$('#songRepeat').addEventListener('click',()=>songEdit('repeat'));
$('#songUndo').addEventListener('click',()=>{if(!songUndoState)return;S.song.bars=[...songUndoState.bars];LID.forEach(id=>{S.lanes[id].on=[...songUndoState[id]]});songUndoState=null;renderSong();save();flash('COMPÁS DESHECHO')});
function drawLane(id){const cv=$('#wv_'+id),b=LB[id];if(!cv)return;const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1,W=Math.round(r.width*d),H=Math.round(r.height*d);if(!W)return;cv.width=W;cv.height=H;
  const g=cv.getContext('2d');g.clearRect(0,0,W,H);if(!b)return;const x=b.getChannelData(0),stp=Math.max(1,Math.floor(x.length/W)),L=S.lanes[id],bo=60/L.bpm*4;g.fillStyle=LCOL[id];
  for(let i=0;i<W;i++){let mn=1,mx=-1;const s=i*stp;for(let j=0;j<stp&&s+j<x.length;j+=4){const v=x[s+j];if(v<mn)mn=v;if(v>mx)mx=v}g.fillRect(i,(1-mx)*H/2,1,Math.max(1,(mx-mn)*H/2))}
  g.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--lcdfg').trim()||'#fff';g.globalAlpha=.5;for(let k=1;k*bo<b.duration;k++){const px=k*bo/b.duration*W;g.fillRect(px,0,d,H)}g.globalAlpha=1}
async function loadLane(id,e){const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;if(f.size>40e6){flash('ARCHIVO MUY GRANDE');return}
  try{const ab=await f.arrayBuffer(),b=await decodeAB(ab),nm=f.name.replace(/\.[^.]+$/,'').slice(0,28);try{S.lanes[id].sid=await libAdd(nm,ab,b,true)}catch(err){flash('SIN ESPACIO PARA GUARDARLO')}LB[id]=b;LN[id]=nm;
    if(!S.lanes[id].on.some(Boolean))for(let i=0;i<S.song.len;i++)S.lanes[id].on[i]=1;flash('AUDIO '+(LID.indexOf(id)+1)+' CARGADO');renderSong();save()}catch(err){flash('AUDIO NO VÁLIDO')}}
$('#lanes').addEventListener('click',e=>{if(e.target.closest('summary button'))e.preventDefault()});
$('#lanes').addEventListener('toggle',e=>{const d=e.target;if(d.open){const c=d.querySelector('canvas');if(c)drawLane(c.id.slice(3))}},true);
let spT=0,spDone=false;
$('#t-song').addEventListener('pointerdown',e=>{const b=e.target.closest('.sc[data-r="pat"]');if(!b)return;spDone=false;clearTimeout(spT);spT=setTimeout(()=>{const v=S.song.bars[+b.dataset.b];if(!(v>=0))return;spDone=true;S.pat=v;showTab('seq');upd();save();flash('EDITANDO PATRÓN '+PL[v])},500)});
['pointerup','pointerleave','pointercancel'].forEach(ev=>$('#t-song').addEventListener(ev,()=>clearTimeout(spT)));
$('#t-song').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(spDone){spDone=false;return}
  if(b.dataset.pal!=null){songPal=+b.dataset.pal;renderSongPal();return}
  if(b.classList.contains('sc')){const r=b.dataset.r,i=+b.dataset.b;if(r==='pat'){S.song.bars[i]=S.song.bars[i]===songPal?-1:songPal}else S.lanes[r].on[i]=S.lanes[r].on[i]?0:1;renderSong();save();return}
  const sm=b.closest('#songMode');if(sm){S.song.on=b.dataset.v==='1';flash(S.song.on?'MODO CANCIÓN':'MODO PATRÓN');renderSong();updLcd();save();return}
  const sl=b.closest('#songLen');if(sl){S.song.len=+b.dataset.n;renderSong();updLcd();save();return}
  const ll=b.closest('[data-ll]');if(ll){S.lanes[ll.dataset.ll].loop=+b.dataset.n;renderSong();save();return}
  if(b.id==='songFill'){const n=S.song.len,U=P.map((p,i)=>pEmpty(p)?-1:i).filter(i=>i>=0).slice(0,n);if(!U.length){flash('NO HAY PATRONES CON NOTAS');return}for(let i=0;i<32;i++)S.song.bars[i]=i<n?U[Math.floor(i*U.length/n)]:-1;renderSong();save();return}
  if(b.id==='songClr'){S.song.bars.fill(-1);renderSong();save();return}
  if(b.dataset.la==='load'){laneTgt=b.dataset.id;const f=$('#smpF');f.accept='audio/*';f.click();return}
  if(b.dataset.la==='del'){const id=b.dataset.id;LB[id]=null;LN[id]='';S.lanes[id].sid='';save();renderSong();flash('AUDIO QUITADO')}});
$('#t-song').addEventListener('change',e=>{const id=e.target.dataset.lb;if(!id)return;S.lanes[id].bpm=clamp(Math.round(+e.target.value)||120,40,240);e.target.value=S.lanes[id].bpm;drawLane(id);save()});
$('#t-song').addEventListener('input',e=>{const id=e.target.dataset.lv;if(!id)return;S.lanes[id].vol=e.target.value/100;$('#lvo_'+id).textContent=e.target.value;applyLanes();saveSoon()});

function upd(){updLcd();renderChips();renderNotes();updGrid();renderPbar();updSteppers();if(S.tab==='roll')renderRoll()}
rs.value=S.root;ss.value=S.scale;
/* ---------- RITMOS de fábrica (v4.10) ----------
   Los datos están en ritmos.js. mkRit monta un proyecto normal, así que se edita, se guarda, se exporta y se deshace como cualquier otro */
const RIT=window.RITMOS||[],RKEY='KSCHOTBAPL',RSTY=[['*','Todos'],['T','Techno'],['A','Acid'],['H','House'],['O','Otros']],NES=['Do','Do#','Re','Re#','Mi','Fa','Fa#','Sol','Sol#','La','La#','Si'];
function mkRit(d){const cs=CH.map((_,i)=>CHDEF(i)),so={awave:'sawtooth',lwave:'sawtooth',wave:'sine',layer:true,dcomp:true,swing:d.sw||0,mdrive:0,mcut:1,mvol:1,lim:.9167,limv:3,...MSX,bpm:d.bpm,root:d.root,scale:'Menor',meq:{...EQD},chain:false,chainSet:[1]},Q=[];
  for(const k in FXD)so[k]={...FXD[k],...((d.fx||{})[k]||{})};Object.assign(so,d.ms||{});
  for(let i=0;i<NCH;i++){const c=cs[i],h=d.ch[RKEY[i]];c.sid='';c.len=16;if(!h)continue;const o=(LIB[i].find(x=>x[0]===h[0])||LIB[i][0])[2],x=h[1]||{};
    if(i<SUBI)['md','dc','tn','flt','drv','rev','dly'].forEach((k,j)=>{c[k]=o[j]});else{const {w,...r}=o;Object.assign(c,{drv:0,flt:1},r);if(w||x.w)so[wKey(i)]=x.w||w}
    const {w,eq,...r}=x;Object.assign(c,r);if(eq)c.eqb=eq.map(([f,g,t,s,q])=>({on:1,f,g,t,s:s||24,q:q||1.09}))}
  const get=k=>{const p=d.p[k];return p._?{...get(p._),...p,_:0}:p},vel={1:1,2:2,3:3,X:3,r:2,t:2,q:2,R:3},rat={r:2,t:3,q:4,R:2};
  for(const L of PL){if(!d.p[L]){Q.push(mk());continue}const s=get(L),p=mk();
    for(let i=0;i<NCH;i++){const r=s[RKEY[i]];if(!r)continue;
      if(i<SUBI)[...r].forEach((x,st)=>{if(!vel[x])return;p.d[i][st]=vel[x];if(rat[x])p.rt[i][st]=rat[x];if(x==='X')p.ac[i][st]=1});
      else{const a=r.split(' ');if(i===ACI&&a.length>16)cs[i].len=32;a.forEach((x,st)=>{const m=/^(\d+)([!+~-]*)(?::(\d))?$/.exec(x);if(!m)return;p[NK[i]][st]=+m[1];p[VK[i]][st]=/[!+]/.test(m[2])?3:m[2].includes('-')?1:2;if(m[2].includes('!'))p.ac[i][st]=1;if(i===ACI&&m[2].includes('~'))p.asl[st]=1;if(m[3])p.rt[i][st]=+m[3]})}
      const mv=s.m&&s.m[RKEY[i]],n=i===ACI&&r.split(' ').length>16?32:16;if(mv)for(let st=0;st<n;st++)if(velAt(p,i,st)){const o=p.lk[i+':'+st]={};for(const k in mv)o[k]=+(mv[k][0]+(mv[k][1]-mv[k][0])*st/(n-1)).toFixed(3)}
      if(s.dn&&s.dn[RKEY[i]])for(const st in s.dn[RKEY[i]])p.dn[i][st]=s.dn[RKEY[i]][st]}
    for(const k in s.lk||{}){const i=RKEY.indexOf(k[0]),q=i+':'+k.slice(1);p.lk[q]={...p.lk[q],...s.lk[k]}}Q.push(p)}
  const b=d.song?[...d.song.replace(/ /g,'')].map(x=>PL.indexOf(x)):null;so.song={on:!!b,len:b?b.length:16,bars:b||[0].concat(new Array(31).fill(-1))};
  so.lanes={};LID.forEach(k=>{so.lanes[k]={...LANED(),sid:''}});return{app:'pulso-studio',v:2,name:d.n,P:Q,C:cs,S:so}}
/* huella del proyecto: si no coincide con la de ningún ritmo cargado ni con la de fábrica, lo que hay es del usuario y se guarda antes de sustituirlo */
const rtSer=()=>{histSer();let h=5381;const t=JSON.stringify([packP(P),C,PROJ.map(k=>S[k])],(k,v)=>v===''||v==null?undefined:v);for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return t.length+'.'+h};
const rtMark=()=>{const h=rtSer();S.rtH=[h,...(Array.isArray(S.rtH)?S.rtH:[]).filter(x=>x!==h)].slice(0,40)};
function rtKeep(to){if(Array.isArray(S.rtH)&&S.rtH.includes(rtSer()))return'';const a=getSlots(),me=project(''),eq=x=>x&&x.data&&['P','C','S'].every(k=>JSON.stringify(x.data[k])===JSON.stringify(me[k]));if(a.some(eq))return'';
  const b=(($('#pname').value.trim()||'Mi proyecto').slice(0,20)+' · antes de '+to).slice(0,37);let nm=b,i=2;while(a.some(x=>x.name===nm))nm=b+' '+i++;me.name=nm;a.unshift({name:nm,date:Date.now(),data:me});return putSlots(a)?nm:null}
let rtSt='*',rtOn=0;
async function loadRit(i){const d=RIT[i];if(!d)return;const n=++rtOn;if(S.play||paused||startW)stop();const kept=rtKeep(d.n);if(kept===null){rtMsg('No queda sitio para guardar lo que tienes. Borra algún proyecto y vuelve a probar.');flash('SIN ESPACIO');return}
  snap();S.pat=0;loadProject(mkRit(d));snap();rtMark();S.rtN=d.n;save();rtMsg(kept?'Lo que tenías está guardado en Proyecto como «'+kept+'».':'');flash(d.n.toUpperCase()+' · '+d.bpm+' BPM');paintRit();
  if(!ensure())return;const sr=ctx.sampleRate;/* deja listas las baterías para que el primer compás entre a tiempo */await Promise.race([warmAll(sr),new Promise(r=>setTimeout(r,2500))]);warmStab(sr);if(n===rtOn&&!S.play)start()}
const rtMsg=t=>{const e=$('#ritSt');e.textContent=t;e.hidden=!t};
function renderRit(){$('#ritSty').innerHTML=RSTY.map(([k,n])=>`<button type="button" data-s="${k}">${n}</button>`).join('');
  const row=(d,i)=>`<button type="button" class="rit${d.song?' rs':''}" data-i="${i}" data-e="${d.e}" aria-pressed="false"><i class="rp" aria-hidden="true"></i><span class="rx"><b>${d.n}</b><small>${d.d}${d.song?' · ':'<br>'}${d.bpm} BPM · ${NES[d.root]} menor</small></span>${d.song?`<span class="rm" aria-hidden="true">${[...d.song.replace(/ /g,'')].map(x=>`<i style="--p:${PCOL[PL.indexOf(x)]}"></i>`).join('')}</span>`:''}</button>`;
  $('#ritT').innerHTML=RIT.map((d,i)=>d.song?row(d,i):'').join('');$('#ritL').innerHTML=RIT.map((d,i)=>d.song?'':row(d,i)).join('')}
function paintRit(){$$('#ritSty button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===rtSt));$$('#t-rit .rit').forEach(b=>{const on=S.play&&RIT[+b.dataset.i].n===S.rtN;b.hidden=rtSt!=='*'&&b.dataset.e!==rtSt;b.setAttribute('aria-pressed',on);b.classList.toggle('cur',RIT[+b.dataset.i].n===S.rtN)});ritPH()}
function ritPH(){$$('#ritT .rm .ph').forEach(e=>e.classList.remove('ph'));if(S.play&&S.song.on&&S.bar>=0){const e=$('#ritT .rit[aria-pressed=true] .rm');if(e&&e.children[S.bar])e.children[S.bar].classList.add('ph')}}
$('#ritSty').addEventListener('click',e=>{const b=e.target.closest('button');if(b){rtSt=b.dataset.s;paintRit()}});
$('#t-rit').addEventListener('click',e=>{const b=e.target.closest('.rit');if(!b)return;const i=+b.dataset.i;if(S.play&&RIT[i].n===S.rtN){rtOn++;stop();return}loadRit(i)});
renderRit();
palSet();paintEqStyle();renderKits();buildMix();buildDock();renderFx();renderMixLim();renderMstFx();renderCanal();bgSet(S.bg);upd();setLcd(S.lcdv);showTab(S.tab);setTimeout(fromHash,0);histCur=histSer();hBtn();if(!localStorage.getItem('pulsostudio1')){/* primera visita: Menú se abre en Ritmos y la pantallita lo dice */rtMark();lastT.menu='rit';ft='HAY TEMAS EN MENÚ';fm=performance.now()+7000;updLcd();setTimeout(updLcd,7050)}
/* ---------- KNOBS (v4.1): los deslizadores de Canal, FX, Master, Macros y editor de paso se dibujan como mandos giratorios. Siguen siendo el mismo <input>: mismos valores, eventos, doble toque, deshacer y MIDI ---------- */
const KNQ='.knobs .k>input[type=range],.dkm .k>input[type=range],.sbp .k>input[type=range]',KVD=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value'),knP=new Map();
function knSet(e){const a=+e.min||0,b=+e.max||100,v=(KVD.get.call(e)-a)/(b-a),z=a<0?-a/(b-a):0,q=e.style;q.setProperty('--v',v.toFixed(4));q.setProperty('--a',Math.min(v,z).toFixed(4));q.setProperty('--b',Math.max(v,z).toFixed(4))}
function knOff(e){if(!e._kn)return;e._kn=0;e.classList.remove('kn');e.parentElement.classList.remove('kk');delete e.value;['--v','--a','--b'].forEach(q=>e.style.removeProperty(q))}
function knInit(e){if(e._kn)return;e._kn=1;e.classList.add('kn');e.parentElement.classList.add('kk');Object.defineProperty(e,'value',{configurable:true,get(){return KVD.get.call(this)},set(x){KVD.set.call(this,x);knSet(this)}});knSet(e)}
const knScan=()=>$$(KNQ).forEach(OBS()?knInit:knOff),knOb=new MutationObserver(knScan);['#canKn','#stpK','#fxList','#mstTon','#mstDyn','#tlK','#dkM','#sbP'].forEach(q=>{const e=$(q);if(e)knOb.observe(e,{childList:true})});uiApply();
document.addEventListener('input',e=>{if(e.target._kn)knSet(e.target)},true);
['mousedown','touchstart'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target._kn)e.preventDefault()},{capture:true,passive:false}));
document.addEventListener('pointerdown',e=>{const el=e.target;if(!el._kn||e.button)return;try{el.setPointerCapture(e.pointerId)}catch(err){}el.focus({preventScroll:true});knP.set(e.pointerId,{el,x:e.clientX,y:e.clientY,v:+el.value,on:false,ch:false})});
document.addEventListener('pointermove',e=>{const k=knP.get(e.pointerId);if(!k)return;const dx=e.clientX-k.x,dy=k.y-e.clientY;if(!k.on){if(Math.abs(dx)<4&&Math.abs(dy)<4)return;k.on=true;k.x=e.clientX;k.y=e.clientY;return}
  const el=k.el,a=+el.min,b=+el.max,n=String(Math.round(clamp(k.v+(dx+dy)/(e.shiftKey?900:180)*(b-a),a,b)));if(n===el.value)return;el.value=n;k.ch=true;const ev=new Event('input',{bubbles:true});ev._kn=1;el.dispatchEvent(ev)});
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,e=>{const k=knP.get(e.pointerId);if(!k)return;knP.delete(e.pointerId);if(k.ch)k.el.dispatchEvent(new Event('change',{bubbles:true}))}));
/* v4.0 sin conexión: sw.js guarda la app. No se activa dentro de otras páginas ni al abrir el archivo suelto */
if('serviceWorker'in navigator&&!window.claude&&(location.protocol==='https:'||location.hostname==='localhost')&&window.top===window)addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(g=>{const f=()=>performance.getEntriesByType('resource').map(x=>x.name).filter(x=>/fonts\.(googleapis|gstatic)\.com/.test(x));const go=()=>{g.active&&g.active.postMessage({fonts:f()});const o=$('#offSt');if(o)o.textContent='Lista para usarse sin conexión.'};(document.fonts&&document.fonts.ready||Promise.resolve()).then(go)}).catch(()=>{})});
})();
