/* Genera las capturas del manual (manual/img) con Chrome sin pantalla.
   Uso:  1) python -m http.server 5179   (desde la carpeta del proyecto)
         2) node tools/capturas-manual.js
   Necesita Chrome en la ruta de Windows habitual y Node 22 o superior (usa WebSocket y fetch propios).
   Las capturas salen a 390x844 con el aspecto Obsidiana, a doble resolución. */
const { spawn } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const URL = process.env.APP || 'http://localhost:5179/index.html';
const OUT = path.join(__dirname, '..', 'manual', 'img');
const PORT = 9333, sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'pulso-cap-'));
  const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + prof, '--hide-scrollbars',
    '--autoplay-policy=no-user-gesture-required', '--no-first-run', '--window-size=390,844', ...(process.platform === 'linux' ? ['--no-sandbox'] : []), 'about:blank'], { stdio: 'ignore' });
  let tabs;
  for (let i = 0; i < 40; i++) { try { tabs = await (await fetch('http://127.0.0.1:' + PORT + '/json')).json(); if (tabs.find(t => t.type === 'page')) break } catch (e) {} await sleep(250) }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id) } };
  const send = (method, params = {}) => new Promise(res => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })) });
  const ev = async expr => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(expr.slice(0, 80) + ' -> ' + JSON.stringify(r.result.exceptionDetails.exception || r.result.exceptionDetails)); return r.result.result.value };
  const shot = async (name, clip) => { const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 84, ...(clip ? { clip: { x: clip.x, y: clip.y, width: clip.w, height: clip.h, scale: 1 } } : {}) }); fs.writeFileSync(path.join(OUT, name), Buffer.from(r.result.data, 'base64')); console.log('ok', name) };
  const rect = async sel => ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});const r=e.getBoundingClientRect();return{x:Math.max(0,r.left-4),y:Math.max(0,r.top+scrollY-4),w:Math.min(innerWidth,r.width+8),h:r.height+8}})()`);

  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  const load = async () => { await send('Page.navigate', { url: URL }); await sleep(1800); await ev(`(()=>{const s=document.createElement('style');s.textContent='*{transition:none!important;animation:none!important}';document.head.appendChild(s);
    window.$$=s=>[...document.querySelectorAll(s)];window.wait=ms=>new Promise(r=>setTimeout(r,ms));
    window.go=async(g,t,d)=>{$$('#tabs button').find(b=>b.dataset.g===g).click();await wait(250);if(t){const b=$$('#subs button').find(x=>x.dataset.t===t);if(b){b.click();await wait(300)}}
      const q=s=>document.querySelector(s),open=q('#sndTog').getAttribute('aria-expanded')==='true';
      if(d==='closed'&&open){q('#sndTog').click();await wait(250)}
      if(d&&d!=='closed'){if(!open){q('#sndTog').click();await wait(250)}$$('#sndTabs button').find(b=>b.dataset.t===d).click();await wait(450)}
      window.scrollTo(0,0)};return 1})()`) };
  await load(); await ev('localStorage.clear()'); await load();

  // 1. Crear y secuenciador
  await ev(`go('groove','seq','closed')`);
  await shot('01-crear.jpg');
  const head = await ev(`(()=>{const a=document.querySelector('.trans').getBoundingClientRect(),b=document.querySelector('.prow').getBoundingClientRect();return{x:0,y:a.top-6,w:innerWidth,h:b.bottom-a.top+12}})()`);
  await shot('02-transporte.jpg', head);
  await shot('03-rejilla.jpg', await rect('#grid'));
  await ev(`document.querySelector('#modeB').click()`); await sleep(500);
  await shot('04-modos.jpg');
  await ev(`document.querySelector('#modeB').click();document.querySelector('#toolB').click()`); await sleep(500);
  await shot('04b-herramientas.jpg');
  await ev(`document.querySelector('#toolX').click()`);
  await load();
  await ev(`(async()=>{await go('groove','trk','closed');$$('#tch button').find(b=>b.textContent==='ACID').click();await wait(200);window.scrollTo(0,0)})()`);
  const st = await ev(`(()=>{const r=$$('#tg .step')[3].getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()`), mouse = type => send('Input.dispatchMouseEvent', { type, x: st.x, y: st.y, button: 'left', clickCount: 1 });
  await mouse('mousePressed'); await sleep(700); await mouse('mouseReleased');
  await ev(`(async()=>{await wait(200);const k=document.querySelector('#lk_tn');k.value=80;k.dispatchEvent(new Event('input',{bubbles:true}));await wait(200);window.scrollTo(0,0)})()`);
  await shot('03b-pista.jpg');
  await load(); await ev('localStorage.clear()'); await load();
  await ev(`go('groove','dir','closed')`); await shot('05e-directo.jpg');

  // 2. Pads y piano roll
  await ev(`go('groove','pads','closed')`); await shot('05-pads.jpg');
  await ev(`(async()=>{document.querySelector('#padMel').click();await wait(300);$$('#padSnd button').find(b=>b.textContent==='ACID').click();await wait(400)})()`);
  await shot('05b-pads-notas.jpg');
  await ev(`go('synth',null,'closed')`);
  await ev(`(async()=>{$$('#rollSnd button').find(b=>b.textContent==='ACID').click();await wait(400)})()`);
  await shot('05c-piano-roll.jpg');
  await ev(`(async()=>{$$('#rollSnd button').find(b=>b.textContent==='KICK').click();await wait(400)})()`);
  await shot('05d-piano-roll-bateria.jpg');

  // 3. Canción, proyecto y aspecto
  await ev(`go('menu','rit')`); await ev(`(async()=>{document.querySelector('#ritT .rit').click();await wait(4500)})()`); await shot('01b-ritmos.jpg');
  await load(); await ev('localStorage.clear()'); await load();
  await ev(`go('menu','song')`); await shot('06-cancion.jpg');
  await ev(`go('menu','file')`); await shot('07-proyecto.jpg');
  await ev(`(async()=>{window.scrollTo(0,document.querySelector('#reccard').getBoundingClientRect().top+scrollY-125);await wait(300)})()`); await shot('07b-exportar.jpg'); await ev(`window.scrollTo(0,0)`);
  await ev(`go('menu','look')`); await shot('08-aspecto.jpg');
  await ev(`document.querySelector('#uis button[data-k=cla]').click()`); await ev(`go('mixer','mix')`); await shot('08c-clasico.jpg'); await ev(`document.querySelector('#uis button[data-k=obs]').click()`); await ev(`go('menu','look')`);
  await ev(`window.scrollTo(0,document.body.scrollHeight)`); await sleep(300); await shot('08b-aspecto-manual.jpg');

  // 4. Panel Sonido (se agranda el panel para que se vea mas contenido)
  const dock = async (tab, extra) => { await ev(`go('groove','seq','${tab}')`); await ev(`(async()=>{const b=document.querySelector('#sndBody');b.style.maxHeight='600px';b.scrollTop=0;await wait(300)})()`); if (extra) await ev(extra); await sleep(200) };
  await dock('macro'); await shot('09-macro.jpg');
  await ev(`(async()=>{const b=document.querySelector('#sndBody');b.scrollTop=b.scrollHeight;await wait(300)})()`); await shot('10-macro-ajustes.jpg');
  await dock('canal'); await shot('11-canal.jpg');
  await ev(`(async()=>{const b=document.querySelector('#sndBody'),c=document.querySelector('#libCard');b.scrollTop+=c.getBoundingClientRect().top-b.getBoundingClientRect().top-8;await wait(300)})()`); await shot('11b-sonidos.jpg');
  await ev(`(async()=>{const c=new OfflineAudioContext(1,48000,48000),n=48000,w=new DataView(new ArrayBuffer(44+n*2)),t=(o,s)=>[...s].forEach((x,i)=>w.setUint8(o+i,x.charCodeAt(0)));t(0,'RIFF');w.setUint32(4,36+n*2,true);t(8,'WAVEfmt ');w.setUint32(16,16,true);w.setUint16(20,1,true);w.setUint16(22,1,true);w.setUint32(24,48000,true);w.setUint32(28,96000,true);w.setUint16(32,2,true);w.setUint16(34,16,true);t(36,'data');w.setUint32(40,n*2,true);for(let i=0;i<n;i++)w.setInt16(44+i*2,Math.sin(i/30)*Math.exp(-i/9000)*26000,true);
    const d=new DataTransfer();d.items.add(new File([w.buffer],'Mi golpe.wav',{type:'audio/wav'}));const f=document.querySelector('#smpF');f.files=d.files;f.dispatchEvent(new Event('change',{bubbles:true}));await wait(1200);const s=document.querySelector('#smpx');s.open=true;await wait(300);const b=document.querySelector('#sndBody');b.scrollTop+=s.getBoundingClientRect().top-b.getBoundingClientRect().top-8;await wait(400)})()`); await shot('11c-sample.jpg');
  await load(); await ev('localStorage.clear()'); await load();
  // 5. Módulos Mixer, Master y FX (pantalla completa)
  const top = sel => `(async()=>{window.scrollTo(0,document.querySelector('${sel}').getBoundingClientRect().top+scrollY-150);await wait(300)})()`;
  await ev(`go('mixer')`); await ev(`(async()=>{document.querySelector('#play').click();await wait(2600)})()`);
  await shot('12-mix.jpg');
  await ev(`(async()=>{document.querySelector('#mc7 .nm2').click();document.querySelector('#sndTabs [data-t=eqd]').click();await wait(200);document.querySelector('#eqP [data-p=nosub]').click();await wait(900)})()`); await shot('12a-mix-canal.jpg');
  await ev(`(async()=>{document.querySelector('#undo').click();document.querySelector('#sndTabs [data-t=canal]').click();document.querySelector('#sndTog').click();window.scrollTo(0,0);await wait(300)})()`);
  await ev(`go('master')`); await sleep(1200); await shot('12b-mix-master.jpg');
  await ev(top('#mixLim')); await shot('12c-master-limitador.jpg');
  await ev(`document.querySelector('#stopb').click()`);
  await ev(`go('fx','fx')`); await ev(`(async()=>{$$('.fxnav button').find(b=>b.textContent.includes('Reverb')).click();await wait(500)})()`);
  await shot('13-fx.jpg');
  await ev(`go('fx','eq')`); await sleep(300);
  await shot('14-eq.jpg');

  // 6. Horizontal y ordenador
  await send('Emulation.setDeviceMetricsOverride', { width: 844, height: 390, deviceScaleFactor: 2, mobile: true }); await load(); await ev(`go('groove','seq')`); await sleep(400); await shot('15-horizontal.jpg');
  await ev(`go('fx','eq')`); await ev(`(async()=>{$$('#eqT button').find(b=>b.textContent.startsWith('KICK')).click();await wait(400)})()`); await shot('15b-horizontal-eq.jpg');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1.5, mobile: false }); await load(); await ev(`go('groove','seq')`); await sleep(400); await shot('16-ordenador.jpg');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1.5, mobile: false }); await ev(`go('fx','fx')`); await sleep(500); await shot('16b-ordenador-fx.jpg');

  ws.close(); ch.kill();
  try { fs.rmSync(prof, { recursive: true, force: true }) } catch (e) {}
  process.exit(0);
})().catch(e => { console.error('ERROR', e.message); process.exit(1) });
