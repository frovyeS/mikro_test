import React,{useEffect,useMemo,useRef,useState}from'react';
import{createRoot}from'react-dom/client';
import'./style.css';

const P={
display:'<rect x="3" y="4" width="18" height="12" rx="2.5"/><path d="M8 20h8M12 16v4"/>',
touch:'<circle cx="12" cy="12" r="2.5"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.7 4.7a10.4 10.4 0 0 0 0 14.6M19.3 4.7a10.4 10.4 0 0 1 0 14.6"/>',
keyboard:'<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M8 14.5h8"/>',
pointer:'<rect x="6.5" y="3" width="11" height="18" rx="5.5"/><path d="M12 7v3.5"/>',
microphone:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
speaker:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
camera:'<path d="M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
vibration:'<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.5 9v6M19.5 9v6M2 11v2M22 11v2"/>',
sensors:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3"/><circle cx="12" cy="12" r="1.5"/>',
browser:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
network:'<path d="M3 9.5a13 13 0 0 1 18 0M6 13a8.5 8.5 0 0 1 12 0M9 16.4a4 4 0 0 1 6 0M12 20h.01"/>',
storage:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
home:'<path d="M4 11l8-6.5 8 6.5M6 9.5V19h12V9.5"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
auto:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/>',
download:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
play:'<path d="M8 5.5v13l10.5-6.5z"/>',
alert:'<path d="M12 4l9 15.5H3z"/><path d="M12 10v4M12 17h.01"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
chevL:'<path d="M14.5 5.5L8 12l6.5 6.5"/>',
chevR:'<path d="M9.5 5.5l6.5 6.5-6.5 6.5"/>',
shield:'<path d="M12 3l7.5 3v5.5c0 4.3-3 7.8-7.5 9.5-4.5-1.7-7.5-5.2-7.5-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
trash:'<path d="M5 7h14M10 4h4M7 7l.8 12.5h8.4L17 7M10 11v5M14 11v5"/>',
expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
dash:'<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
lock:'<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
pulse:'<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
ban:'<circle cx="12" cy="12" r="9"/><path d="M5.7 5.7l12.6 12.6"/>'};
const Ic=({n,s=20})=><svg className="ic" viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{__html:P[n]}}/>;
const Logo=()=><svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="var(--acc)"/><circle cx="16" cy="16" r="7" fill="none" stroke="#fff" strokeWidth="2.2"/><circle cx="16" cy="16" r="2.6" fill="#fff"/></svg>;

const CAT=[['display','Ekran','Renk, gradient ve ölçek gözlemi'],['touch','Dokunmatik','Çoklu dokunma ve sürükleme'],['keyboard','Klavye','Tuş algılama'],['pointer','Fare / İşaretçi','Tıklama, hareket ve kaydırma'],['microphone','Mikrofon','Canlı giriş seviyesi'],['speaker','Hoparlör','Kısa test tonu'],['camera','Kamera','Canlı önizleme'],['vibration','Titreşim','Kısa titreşim komutu'],['sensors','Sensörler','Yön ve hareket verisi'],['browser','Tarayıcı','Özellik desteği özeti'],['network','Bağlantı','Çevrimiçi durumu ve bağlantı bilgisi'],['storage','Depolama','Yerel depolama doğrulaması']];
const ST={'Not tested':['Test edilmedi','','clock'],Ready:['Hazır','','clock'],Running:['Çalışıyor','live','pulse'],Passed:['Geçti','good','check'],'Needs attention':['Dikkat gerekli','warn','alert'],Unsupported:['Desteklenmiyor','','dash'],'Permission denied':['İzin reddedildi','bad','lock'],Unavailable:['Belirsiz','','help'],Cancelled:['İptal edildi','','ban'],Error:['Hata','bad','x']};
const FLT=['Not tested','Passed','Needs attention','Unsupported','Permission denied','Unavailable','Cancelled','Error'];
const THEMES=[['system','Sistem','auto'],['light','Açık','sun'],['dark','Koyu','moon']];
const NAV=[['home','Genel bakış','home'],['tests','Testler','list'],['caps','Yetenekler','chip']];
const ls={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const caps=()=>{const w=window,n=navigator,d=x=>typeof w[x]!=='undefined',gl=t=>{try{return!!document.createElement('canvas').getContext(t)}catch{return false}},de=document.documentElement;return[
['Grafik',{Canvas:d('HTMLCanvasElement'),WebGL:gl('webgl'),WebGL2:gl('webgl2'),WebGPU:!!n.gpu}],
['Çalışma ortamı',{JavaScript:true,'Web Workers':d('Worker'),'Service Worker':!!n.serviceWorker,'Güvenli bağlam':w.isSecureContext}],
['Depolama',{IndexedDB:!!w.indexedDB,LocalStorage:(()=>{try{return!!w.localStorage}catch{return false}})()}],
['Medya ve ses',{MediaDevices:!!n.mediaDevices,getUserMedia:!!n.mediaDevices?.getUserMedia,AudioContext:!!(w.AudioContext||w.webkitAudioContext)}],
['Giriş',{'Pointer Events':d('PointerEvent'),'Touch Events':'ontouchstart'in w,Titreşim:!!n.vibrate}],
['Sistem',{'Tam ekran':!!(de.requestFullscreen||de.webkitRequestFullscreen),'Web Share':!!n.share,Bildirimler:d('Notification'),'Wake Lock':!!n.wakeLock}]]};

function useTheme(){const[p,setP]=useState(()=>ls.get('mt-theme')||'system');useEffect(()=>{ls.set('mt-theme',p);const mq=matchMedia('(prefers-color-scheme: dark)'),ap=()=>{const t=p==='system'?(mq.matches?'dark':'light'):p;document.documentElement.dataset.theme=t;document.querySelector('meta[name=theme-color]')?.setAttribute('content',t==='dark'?'#0e0e10':'#f5f5f7')};ap();mq.addEventListener('change',ap);return()=>mq.removeEventListener('change',ap)},[p]);return[p,setP]}
function useOnline(){const[o,s]=useState(navigator.onLine);useEffect(()=>{const f=()=>s(navigator.onLine);addEventListener('online',f);addEventListener('offline',f);return()=>{removeEventListener('online',f);removeEventListener('offline',f)}},[]);return o}
function useVp(){const[v,s]=useState([innerWidth,innerHeight]);useEffect(()=>{const f=()=>s([innerWidth,innerHeight]);addEventListener('resize',f);return()=>removeEventListener('resize',f)},[]);return v}

const Badge=({s})=>{const[l,t,i]=ST[s]||ST['Not tested'];return<span className={`badge ${t}`}><Ic n={i} s={14}/>{l}</span>};
const KV=({rows})=><dl className="kv">{rows.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
const Seg=({v,set,items,label})=><div className="seg" role="radiogroup" aria-label={label}>{items.map(([k,l,i])=><button key={k} role="radio" aria-checked={v===k} className={v===k?'on':''} onClick={()=>set(k)}><Ic n={i} s={16}/>{l}</button>)}</div>;
const Ring=({v,t})=>{const r=54,c=2*Math.PI*r;return<svg viewBox="0 0 128 128" className="ring" role="img" aria-label={`${t} testin ${v} tanesi tamamlandı`}><circle cx="64" cy="64" r={r} className="trk"/><circle cx="64" cy="64" r={r} className="val" strokeDasharray={c} strokeDashoffset={c*(1-v/t)} transform="rotate(-90 64 64)"/><text x="64" y="68" textAnchor="middle" className="n">{v}</text><text x="64" y="88" textAnchor="middle" className="of">/ {t}</text></svg>};

const COL=[['Siyah','#000'],['Beyaz','#fff'],['Kırmızı','#f00'],['Yeşil','#0f0'],['Mavi','#00f'],['Camgöbeği','#0ff'],['Eflatun','#f0f'],['Sarı','#ff0'],['Gri','#888'],['Gradient','linear-gradient(90deg,#000,#fff,#f00,#0f0,#00f)']];
function Display(){const[i,setI]=useState(0),ref=useRef(null),go=d=>setI(x=>(x+d+COL.length)%COL.length);useEffect(()=>{const k=e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);const fs=()=>{const e=ref.current;(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e)};
return<><div ref={ref} className="colorbox" style={{background:COL[i][1]}} onClick={()=>go(1)}/><div className="ctl"><button className="icon-btn" onClick={()=>go(-1)} aria-label="Önceki renk"><Ic n="chevL"/></button><b>{COL[i][0]} <small>{i+1} / {COL.length}</small></b><button className="icon-btn" onClick={()=>go(1)} aria-label="Sonraki renk"><Ic n="chevR"/></button><button className="btn" onClick={fs}><Ic n="expand" s={18}/>Tam ekran</button></div><p className="hint">Renk geçişlerinde bant, leke veya ölü piksel ara. Tam ekranda dokunarak ya da ok tuşlarıyla renk değiştir.</p></>}

function Touch(){const[pt,setPt]=useState({}),[mx,setMx]=useState(0),[tr,setTr]=useState([]),pos=e=>{const r=e.currentTarget.getBoundingClientRect();return{x:Math.round(e.clientX-r.left),y:Math.round(e.clientY-r.top),t:e.pointerType}},rm=e=>setPt(s=>{const n={...s};delete n[e.pointerId];return n});
return<><div className="area" onPointerDown={e=>{e.currentTarget.setPointerCapture?.(e.pointerId);const p=pos(e),n={...pt,[e.pointerId]:p};setPt(n);setMx(m=>Math.max(m,Object.keys(n).length));setTr(a=>[...a.slice(-11),p])}} onPointerMove={e=>{if(pt[e.pointerId]){const p=pos(e);setPt(s=>({...s,[e.pointerId]:p}));setTr(a=>a.length&&Math.hypot(a[a.length-1].x-p.x,a[a.length-1].y-p.y)<24?a:[...a.slice(-11),p])}}} onPointerUp={rm} onPointerCancel={rm}><span>Bu alana dokun veya sürükle</span>{tr.map((p,i)=><i key={i} className="dot old" style={{left:p.x,top:p.y}}/>)}{Object.entries(pt).map(([id,p])=><i key={id} className="dot" style={{left:p.x,top:p.y}}/>)}</div>
<KV rows={[['Şu an aktif',Object.keys(pt).length],['En fazla eşzamanlı',mx],['Donanımın bildirdiği',navigator.maxTouchPoints||0],['Son giriş türü',tr.length?tr[tr.length-1].t:'Belirsiz']]}/></>}

const BN=['Sol','Orta','Sağ','Geri','İleri'];
function Pointer(){const[s,setS]=useState({x:0,y:0,type:'Belirsiz',b:[],wheel:0,clicks:0}),mv=(e,x={})=>{const r=e.currentTarget.getBoundingClientRect();setS(v=>({...v,x:Math.round(e.clientX-r.left),y:Math.round(e.clientY-r.top),type:e.pointerType||v.type,...x}))};
return<><div className="area" onPointerMove={mv} onPointerDown={e=>mv(e,{b:[...new Set([...s.b,e.button])],clicks:s.clicks+1})} onWheel={e=>setS(v=>({...v,wheel:Math.round(e.deltaY)}))} onContextMenu={e=>e.preventDefault()}><span>Alanın içinde hareket et, tıkla ve kaydır</span></div><KV rows={[['Konum',`${s.x}, ${s.y}`],['Aygıt türü',s.type],['Algılanan düğmeler',s.b.map(b=>BN[b]||b).join(', ')||'Henüz yok'],['Tıklama sayısı',s.clicks],['Kaydırma (son değer)',s.wheel]]}/></>}

function Keys(){const[dn,setDn]=useState([]),[seen,setSeen]=useState([]);useEffect(()=>{document.activeElement?.blur?.();const kd=e=>{e.preventDefault();setDn(d=>d.includes(e.code)?d:[...d,e.code]);setSeen(s=>s.includes(e.code)?s:[...s,e.code])},ku=e=>setDn(d=>d.filter(x=>x!==e.code)),bl=()=>setDn([]);addEventListener('keydown',kd);addEventListener('keyup',ku);addEventListener('blur',bl);return()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('blur',bl)}},[]);
return<><div className="area"><div className="chips">{dn.length?dn.map(k=><kbd key={k} className="on">{k}</kbd>):<span>Bir tuşa bas</span>}</div></div><KV rows={[['Test edilen tuş sayısı',seen.length],['Son tuşlar',seen.slice(-8).join(', ')||'Henüz yok']]}/><p className="hint">Basılan tuşlar kaydedilmez, yalnızca bu ekranda gösterilir. Tuş yakalama açıkken testi fareyle veya dokunarak bitir.</p></>}

function Mic({done}){const[l,setL]=useState(0);useEffect(()=>{let s,ctx,raf,dead=false;(async()=>{try{if(!navigator.mediaDevices?.getUserMedia)return done('Unsupported','Tarayıcı mikrofon erişimini desteklemiyor.');s=await navigator.mediaDevices.getUserMedia({audio:true});if(dead){s.getTracks().forEach(t=>t.stop());return}ctx=new(window.AudioContext||window.webkitAudioContext)();const an=ctx.createAnalyser();an.fftSize=256;ctx.createMediaStreamSource(s).connect(an);const a=new Uint8Array(an.fftSize),loop=()=>{an.getByteTimeDomainData(a);setL(Math.sqrt(a.reduce((t,v)=>t+(v-128)**2,0)/a.length)/128);raf=requestAnimationFrame(loop)};loop()}catch(e){done(e.name==='NotAllowedError'?'Permission denied':'Error',e.message||'Mikrofon açılamadı.')}})();return()=>{dead=true;cancelAnimationFrame(raf);s?.getTracks().forEach(t=>t.stop());ctx?.close().catch(()=>{})}},[]);
return<><div className="meter" role="meter" aria-label="Mikrofon seviyesi" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(Math.min(l*300,100))}><i style={{width:`${Math.min(l*300,100)}%`}}/></div><p className="hint">Mikrofona konuş veya el çırp; çubuk hareket etmeli. Ses kaydedilmez, test kapanınca mikrofon durur.</p></>}

function Cam({done}){const v=useRef(null);useEffect(()=>{let s,dead=false;(async()=>{try{if(!navigator.mediaDevices?.getUserMedia)return done('Unsupported','Tarayıcı kamera erişimini desteklemiyor.');s=await navigator.mediaDevices.getUserMedia({video:true});if(dead){s.getTracks().forEach(t=>t.stop());return}v.current.srcObject=s}catch(e){done(e.name==='NotAllowedError'?'Permission denied':'Error',e.message||'Kamera açılamadı.')}})();return()=>{dead=true;s?.getTracks().forEach(t=>t.stop())}},[]);return<><video ref={v} autoPlay playsInline muted/><p className="hint">Canlı önizleme. Görüntü kaydedilmez, test kapanınca kamera durur.</p></>}

function Speaker({done}){const[on,setOn]=useState(false),r=useRef(null),AC=window.AudioContext||window.webkitAudioContext;useEffect(()=>{if(!AC)done('Unsupported','Web Audio API’si desteklenmiyor.');return()=>{clearTimeout(r.current?.t);try{r.current?.o.stop();r.current?.c.close()}catch{}}},[]);
const play=()=>{try{const c=new AC(),o=c.createOscillator(),g=c.createGain();o.frequency.value=440;g.gain.value=.035;o.connect(g);g.connect(c.destination);o.start();setOn(true);r.current={c,o,t:setTimeout(()=>{try{o.stop();c.close()}catch{}setOn(false)},700)}}catch(e){done('Error',e.message)}};
return<><button className="btn pri" onClick={play} disabled={on}><Ic n="play" s={18}/>{on?'Ton çalıyor':'Test tonunu çal'}</button><p className="hint">Düşük seviyede, 440 Hz’lik kısa bir ton çalınır. Önce cihazının ses seviyesini kontrol et.</p></>}

function Vib({done}){useEffect(()=>{if(!navigator.vibrate)done('Unsupported','Titreşim API’si desteklenmiyor.')},[]);return<><button className="btn pri" onClick={()=>navigator.vibrate?.(200)}><Ic n="vibration" s={18}/>Titreşim gönder</button><p className="hint">Cihazı elinde tut ve titreşimi hissedip hissetmediğini işaretle. Bazı cihazlar sessiz modda titreşimi engeller.</p></>}

const f1=n=>typeof n==='number'?n.toFixed(1):'Veri yok',cl=n=>Math.max(-45,Math.min(45,n||0))/45*54;
function Sensors({done}){const[on,setOn]=useState(false),[v,setV]=useState({}),[got,setGot]=useState(false);
const go=async()=>{if(!('DeviceOrientationEvent'in window)&&!('DeviceMotionEvent'in window))return done('Unsupported','Sensör olay API’leri desteklenmiyor.');try{for(const E of[window.DeviceOrientationEvent,window.DeviceMotionEvent])if(E&&typeof E.requestPermission==='function'&&await E.requestPermission()!=='granted')return done('Permission denied','Sensör izni verilmedi.')}catch(e){return done('Permission denied',e.message||'Sensör izni alınamadı.')}setOn(true)};
useEffect(()=>{if(!on)return;const o=e=>{setGot(true);setV(s=>({...s,alpha:e.alpha,beta:e.beta,gamma:e.gamma}))},m=e=>{setGot(true);setV(s=>({...s,x:e.acceleration?.x,y:e.acceleration?.y,z:e.acceleration?.z}))};addEventListener('deviceorientation',o);addEventListener('devicemotion',m);return()=>{removeEventListener('deviceorientation',o);removeEventListener('devicemotion',m)}},[on]);
if(!on)return<><button className="btn pri" onClick={go}><Ic n="sensors" s={18}/>Sensörlere izin ver ve başlat</button><p className="hint">iPhone ve iPad gibi cihazlar sensör erişimi için izin ister. Veriler yalnızca bu ekranda gösterilir.</p></>;
return<><svg className="bubble" viewBox="0 0 160 160" role="img" aria-label="Eğim göstergesi"><circle cx="80" cy="80" r="70" className="bz"/><path d="M80 14v132M14 80h132" className="bz"/><circle cx="80" cy="80" r="14" className="bz"/><circle cx={80+cl(v.gamma)} cy={80+cl(v.beta)} r="9" className="bd"/></svg><div className="sens">{[['alpha','Yön (α)'],['beta','Eğim (β)'],['gamma','Yatış (γ)'],['x','İvme X'],['y','İvme Y'],['z','İvme Z']].map(([k,l])=><div key={k}><small>{l}</small><b>{f1(v[k])}</b></div>)}</div>{!got&&<p className="hint">Henüz veri gelmedi. Cihazı hareket ettir; sensör yoksa sonucu “Emin değilim” olarak işaretle.</p>}</>}

function Browser({caps:c}){const all=c.flatMap(([,o])=>Object.values(o)),n=navigator,mq=q=>matchMedia(q).matches;return<KV rows={[['Desteklenen özellik',`${all.filter(Boolean).length} / ${all.length}`],['Dil',n.languages?.join(', ')||n.language],['Mantıksal çekirdek',n.hardwareConcurrency||'Belirsiz'],['Bellek (yaklaşık)',n.deviceMemory?`${n.deviceMemory} GB`:'Belirsiz'],['Çerezler',n.cookieEnabled?'Açık':'Kapalı'],['Sistem görünümü',mq('(prefers-color-scheme: dark)')?'Koyu':'Açık'],['Hareketi azalt',mq('(prefers-reduced-motion: reduce)')?'Açık':'Kapalı'],['Tarayıcı kimliği',n.userAgent]]}/>}
function Net({online}){const c=navigator.connection||{};return<KV rows={[['Durum',online?'Çevrimiçi':'Çevrimdışı'],['Bağlantı türü',c.effectiveType||'Belirsiz'],['Tahmini hız',c.downlink?`${c.downlink} Mb/sn`:'Belirsiz'],['Gecikme',c.rtt!=null?`${c.rtt} ms`:'Belirsiz'],['Veri tasarrufu',c.saveData==null?'Belirsiz':c.saveData?'Açık':'Kapalı']]}/>}
function Store(){const[r,setR]=useState(null);useEffect(()=>{let dead=false;(async()=>{const o=[],t=async(n,f)=>{try{o.push([n,(await f())?'Çalışıyor':'Başarısız'])}catch{o.push([n,'Kullanılamıyor'])}},kv=s=>()=>{s.setItem('mt-probe','1');const ok=s.getItem('mt-probe')==='1';s.removeItem('mt-probe');return ok};
await t('LocalStorage',kv(localStorage));await t('SessionStorage',kv(sessionStorage));await t('IndexedDB',()=>new Promise((res,rej)=>{const q=indexedDB.open('mt-probe');q.onsuccess=()=>{q.result.close();indexedDB.deleteDatabase('mt-probe');res(true)};q.onerror=()=>rej(q.error)}));
try{const e=await navigator.storage.estimate();o.push(['Kullanılan / kota',`${(e.usage/1048576).toFixed(1)} MB / ${Math.round(e.quota/1048576)} MB`])}catch{o.push(['Kota bilgisi','Belirsiz'])}
if(!dead)setR(o)})();return()=>{dead=true}},[]);return r?<KV rows={r}/>:<p className="hint">Kontrol ediliyor</p>}

function Sheet({id,onClose,onSave,online,capsState}){const c=CAT.find(x=>x[0]===id),done=(s,m)=>onSave(id,s,m);useEffect(()=>{const k=e=>{if(e.key==='Escape'&&id!=='keyboard')onClose()};addEventListener('keydown',k);document.body.style.overflow='hidden';return()=>{removeEventListener('keydown',k);document.body.style.overflow=''}},[id]);
const body={display:<Display/>,touch:<Touch/>,keyboard:<Keys/>,pointer:<Pointer/>,microphone:<Mic done={done}/>,speaker:<Speaker done={done}/>,camera:<Cam done={done}/>,vibration:<Vib done={done}/>,sensors:<Sensors done={done}/>,browser:<Browser caps={capsState}/>,network:<Net online={online}/>,storage:<Store/>}[id];
return<div className="scrim" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="sheet" role="dialog" aria-modal="true" aria-label={c[1]}><header><span className="tile"><Ic n={id} s={22}/></span><div><h2>{c[1]}</h2><p>{c[2]}</p></div><button className="icon-btn" onClick={onClose} aria-label="Kapat"><Ic n="x"/></button></header><div className="sheet-body">{body}</div><footer><button className="btn pri" onClick={()=>done('Passed','Kullanıcı test alanını kontrol edip sorunsuz olarak işaretledi.')}><Ic n="check" s={18}/>Sorun yok</button><button className="btn" onClick={()=>done('Needs attention','Kullanıcı test sırasında bir sorun gözlemledi.')}>Sorun var</button><button className="btn" onClick={()=>done('Unavailable','Kullanıcı sonuçtan emin değil.')}>Emin değilim</button></footer></section></div>}

function App(){const[pref,setPref]=useTheme(),[view,setView]=useState('home'),[results,setResults]=useState(()=>{try{return JSON.parse(ls.get('mt-results')||'{}')}catch{return{}}}),[active,setActive]=useState(''),[q,setQ]=useState(''),[flt,setFlt]=useState(''),capsState=useMemo(caps,[]),online=useOnline(),vp=useVp();
useEffect(()=>{ls.set('mt-results',JSON.stringify(results))},[results]);
const st=id=>results[id]?.status||'Not tested',save=(id,status,summary)=>{setResults(r=>({...r,[id]:{status,summary,time:new Date().toISOString(),note:''}}));setActive('')};
const done=Object.keys(results).filter(k=>['Passed','Needs attention'].includes(st(k))).length,next=CAT.find(([id])=>!results[id])?.[0],cnt=s=>CAT.filter(([id])=>st(id)===s).length;
const list=CAT.filter(([id,n,d])=>(!q||`${n} ${d}`.toLocaleLowerCase('tr').includes(q.toLocaleLowerCase('tr')))&&(!flt||st(id)===flt));
const all=capsState.flatMap(([,o])=>Object.values(o)),ok=all.filter(Boolean).length;
const report=()=>{const b=new Blob([JSON.stringify({created:new Date().toISOString(),device:{viewport:[innerWidth,innerHeight],screen:[screen.width,screen.height],dpr:devicePixelRatio,touch:'ontouchstart'in window,language:navigator.language,online},results},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='mikro-test-raporu.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
const reset=()=>{if(confirm('Kayıtlı tüm test sonuçları silinsin mi?'))setResults({})};
const Nav=()=>NAV.map(([k,l,i])=><button key={k} className={`nav ${view===k?'on':''}`} aria-current={view===k?'page':undefined} onClick={()=>setView(k)}><Ic n={i}/>{l}</button>);
return<div className="app">
<aside className="side"><div className="brand"><Logo/><div><b>Mikro Test</b><small>Cihaz tanılama</small></div></div><nav aria-label="Ana menü">{Nav()}</nav><div className="side-foot"><Seg v={pref} set={setPref} items={THEMES} label="Görünüm"/><button className="btn wide" onClick={report}><Ic n="download" s={18}/>Raporu indir</button></div></aside>
<main>
{view==='home'&&<><h1 className="title">Genel bakış</h1>
<section className="card hero"><Ring v={done} t={CAT.length}/><div><h2>{done===CAT.length?'Tüm testler tamamlandı':'Cihazını test et'}</h2><p>Ekran, giriş aygıtları ve tarayıcı yeteneklerini kontrollü şekilde keşfet.</p><div className="row"><button className="btn pri" onClick={()=>next?setActive(next):setView('tests')}><Ic n="play" s={18}/>{next?'Sıradaki testi başlat':'Testlere git'}</button><button className="btn" onClick={()=>setView('tests')}>Tüm testler</button></div></div></section>
<div className="cols"><section className="card"><h3>Cihaz özeti</h3><KV rows={[['Görüntü alanı',`${vp[0]} × ${vp[1]}`],['Ekran',`${screen.width} × ${screen.height}`],['Piksel oranı',devicePixelRatio],['Dokunmatik',navigator.maxTouchPoints>0||'ontouchstart'in window?'Var':'Yok'],['Bağlantı',online?'Çevrimiçi':'Çevrimdışı'],['Dil',navigator.language],['Platform',navigator.platform||'Belirsiz'],['Güvenli bağlam',isSecureContext?'Evet':'Hayır']]}/></section>
<section className="card"><h3>Sonuçlar</h3><KV rows={[['Geçti',cnt('Passed')],['Dikkat gerekli',cnt('Needs attention')],['Test edilmedi',cnt('Not tested')],['Diğer',CAT.length-cnt('Passed')-cnt('Needs attention')-cnt('Not tested')]]}/><div className="row"><button className="btn" onClick={report}><Ic n="download" s={18}/>Raporu indir</button><button className="btn" onClick={reset} disabled={!Object.keys(results).length}><Ic n="trash" s={18}/>Sonuçları sil</button></div></section></div>
<section className="card note"><Ic n="shield" s={24}/><div><b>Gizlilik öncelikli</b><p>Kamera ve mikrofon yalnızca sen başlattığında açılır; test kapanınca akışlar durur. Hiçbir veri sunucuya gönderilmez, sonuçlar yalnızca bu cihazda saklanır. Sonuçlar gözlem temellidir ve kesin donanım teşhisi değildir.</p></div></section>
<section className="card m-only"><h3>Görünüm</h3><Seg v={pref} set={setPref} items={THEMES} label="Görünüm"/></section></>}
{view==='tests'&&<><h1 className="title">Testler</h1><div className="bar"><label className="search"><Ic n="search" s={18}/><input type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Test ara" aria-label="Test ara"/></label><select value={flt} onChange={e=>setFlt(e.target.value)} aria-label="Duruma göre filtrele"><option value="">Tüm durumlar</option>{FLT.map(s=><option key={s} value={s}>{ST[s][0]}</option>)}</select></div>
<div className="grid">{list.map(([id,n,d])=>{const r=results[id];return<article className="card test" key={id}><div className="top"><span className="tile"><Ic n={id} s={22}/></span><Badge s={st(id)}/></div><h3>{n}</h3><p>{d}</p>{r?.summary&&<p className="last">{r.summary}</p>}<div className="foot"><small>{r?.time?new Date(r.time).toLocaleString('tr-TR',{dateStyle:'medium',timeStyle:'short'}):'Henüz çalıştırılmadı'}</small><button className="btn pri sm" onClick={()=>setActive(id)}>{r?'Tekrarla':'Başlat'}</button></div></article>})}</div>
{!list.length&&<p className="empty">Eşleşen test yok. Aramayı veya durum filtresini değiştir.</p>}</>}
{view==='caps'&&<><h1 className="title">Yetenekler</h1><p className="sub">{all.length} özelliğin {ok} tanesi bu tarayıcıda destekleniyor.</p>{capsState.map(([g,o])=><section key={g} className="group"><h3>{g}</h3><div className="card list">{Object.entries(o).map(([k,v])=><div className="li" key={k}><span>{k}</span><span className={`pill ${v?'good':''}`}><Ic n={v?'check':'dash'} s={14}/>{v?'Destekleniyor':'Desteklenmiyor'}</span></div>)}</div></section>)}</>}
</main>
<nav className="tabs" aria-label="Sekmeler">{Nav()}</nav>
{active&&<Sheet id={active} onClose={()=>setActive('')} onSave={save} online={online} capsState={capsState}/>}
</div>}
createRoot(document.getElementById('root')).render(<App/>);
