'use strict';
/* ================= i18n ================= */
const I18N={
bn:{newProject:'নতুন প্রজেক্ট',history:'প্রজেক্ট হিস্টোরি',noProjects:'এখনও কোনো প্রজেক্ট নেই।',ph:'আপনার আইডিয়া লিখুন…',preview:'প্রিভিউ',editProject:'এডিট প্রজেক্ট',downloadCode:'ডাউনলোড কোড',exportProject:'এক্সপোর্ট প্রজেক্ট',settings:'সেটিংস',locker:'API লকার',notConnected:'সংযুক্ত নয়',connected:'সংযুক্ত',engine:'AI ইঞ্জিন',connect:'সার্ভার কানেক্ট',editKeys:'API Key এডিট',saveKeys:'API Key সেভ',testKey:'কানেকশন টেস্ট',lockNote:'Key গুলো আপনার PIN দিয়ে এনক্রিপ্ট হয়ে শুধু এই ব্রাউজারে থাকে। ডাউনলোড করা প্রজেক্টে কখনো যায় না।',saveChanges:'সেভ চেঞ্জেস',zipAll:'সম্পূর্ণ ZIP ডাউনলোড',singleFile:'এক ফাইল (ডাবল-ক্লিকে খোলে)',pagesTitle:'GitHub Pages-এ পাবলিশ করুন',pages:['GitHub-এ নতুন repository খুলুন।','ZIP খুলে সব ফাইল (.github ও .nojekyll সহ) আপলোড করুন।','Settings → Pages-এ Source হিসেবে “GitHub Actions” বাছুন।','main branch-এ push করুন; সাইট নিজে পাবলিশ হবে।','সাইট: https://<username>.github.io/<repository>/'],
stA:'আপনার প্রয়োজন বিশ্লেষণ করছি…',stD:'স্ট্রাকচার ও ডিজাইন সাজাচ্ছি…',stC:'কোড লিখছি…',stT:'কোড টেস্ট করছি…',stF:'ত্রুটি ঠিক করছি…',ok:'✓ রানটাইম টেস্ট পাস করেছে',bad:'⚠ টেস্টে সমস্যা আছে — প্রিভিউ লুকানো। “ঠিক করো” লিখুন বা এডিট করুন।',plan:'ডেভেলপমেন্ট প্ল্যান',fixNote:'নিচের ত্রুটি স্বয়ংক্রিয়ভাবে ঠিক করা হয়েছে',
needKey:'প্রথমে Settings → API লকারে Key সেভ করুন।',saved:'সেভ হয়েছে',rename:'নতুন নাম দিন',delConfirm:'এই প্রজেক্ট ও চ্যাট স্থায়ীভাবে মুছবেন?',deleted:'মুছে ফেলা হয়েছে',keyEdit:'নতুন Key বসান, তারপর “সেভ” চাপুন।',serverOk:'Server Connected Successfully',net:'এআই সার্ভারের সাথে যোগাযোগ করা যায়নি (ইন্টারনেট/Key দেখুন)।',attErr:'এই ফাইল সাপোর্ট করে না বা খুব বড়।',micErr:'এই ব্রাউজারে ভয়েস ইনপুট নেই।',tooBig:'ব্রাউজার স্টোরেজ ভরে গেছে — পুরনো প্রজেক্ট মুছুন।',
vNew:'প্রথমবার: একটি PIN বানান (৪+ অক্ষর)। এটি দিয়েই আপনার Key এনক্রিপ্ট হবে। PIN ভুলে গেলে Key আবার দিতে হবে।',vOld:'লকার খুলতে PIN দিন।',pinLbl:'PIN',pinNew:'নতুন PIN',pinAgain:'PIN আবার লিখুন',create:'লকার তৈরি করুন',open:'লকার খুলুন',resetLocker:'লকার রিসেট',wrongPin:'ভুল PIN!',pinMis:'দুটি PIN মেলেনি / খুব ছোট।',resetConfirm:'লকার রিসেট করলে সব সংরক্ষিত Key মুছে যাবে। নিশ্চিত?',noCrypto:'এই ব্রাউজারে এনক্রিপশন সাপোর্ট নেই। Chrome-এ খুলুন।',noKeyForEngine:'এই ইঞ্জিনের Key সেভ নেই।',
types:{website:'ওয়েবসাইট',webapp:'ওয়েব অ্যাপ্লিকেশন',responsive_webapp:'মোবাইল রেসপন্সিভ ওয়েব অ্যাপ',android:'অ্যান্ড্রয়েড অ্যাপ (PWA)',video:'অ্যানিমেশন ভিডিও'},defTitle:'নতুন প্রজেক্ট',stThink:'এআই ভাবছে ও লিখছে…',stFiles:'%1টি ফাইল লেখা হলো',stScenes:'%1টি দৃশ্যের স্ক্রিপ্ট ও ডিজাইন তৈরি হলো',cancel:'বাতিল',resend:'এডিট করে পাঠান',busy:'এআই এখনও কাজ করছে, একটু অপেক্ষা করুন।',resentNew:'নতুন বার্তা হিসেবে পাঠানো হলো',limitHint:'💡 ফ্রি লিমিট শেষ। এটা সাধারণত ১–২ ঘণ্টায় নিজে রিসেট হয়, তখন অ্যাপ আবার নিজে gemini-3.8-flash দিয়ে চলবে। অপেক্ষা না করতে চাইলে সেটিংসে আরেকটি Key (যেমন Groq/OpenRouter — ফ্রি পাওয়া যায়) যোগ করুন; অ্যাপ নিজে সেটায় চলে যাবে।',voiceLbl:'কণ্ঠ (কথা বলার ভয়েস)',voicePrev:'শুনে দেখুন',limitSwitch:'%1-এর লিমিট শেষ, অন্য মডেল/প্রোভাইডারে যাচ্ছি…',retrying:'%1 ব্যস্ত আছে, আবার চেষ্টা করছি (%2)…',viaModel:'(ব্যস্ততার কারণে বিকল্প মডেল %1 ব্যবহার হয়েছে।)',codeOnlyNote:'ℹ আপনি কোড লিখতে বা ঠিক করতে বলেননি, তাই আমি কিছু বদলাইনি। বদলাতে চাইলে বলুন (যেমন: “ঠিক করে দাও”)।',vDownload:'ভিডিও ডাউনলোড',vPlay:'ভিডিও চালান',vScript:'স্ক্রিপ্ট এডিট',vCaps:'ক্যাপশন',vPrep:'প্রস্তুত হচ্ছে…',vVoiceN:'ভয়েস তৈরি হচ্ছে %1/%2…',vVoiceOk:'ভয়েস: %1 ✓',vVoiceBrowser:'ভয়েস: ব্রাউজারের নিজস্ব (ডাউনলোড করা ভিডিওতে ভয়েস যাবে না — ভয়েসসহ ভিডিওর জন্য Gemini বা OpenAI Key দিন)',vRec:'রেকর্ড হচ্ছে… %1% — ট্যাবটি খোলা ও সামনে রাখুন',vSaved:'ভিডিও ডাউনলোড হয়েছে',vNoRec:'এই ব্রাউজারে ভিডিও রেকর্ডিং নেই। Chrome ব্যবহার করুন।',vScenes:'টি দৃশ্য',vSaveScript:'সেভ করুন',vSceneN:'দৃশ্য',vTitleLbl:'ভিডিওর নাম',tapPlay:'ট্যাপ করে ভিডিও চালান',openTab:'নতুন ট্যাবে চালান',tapRun:'ট্যাপ করে চালান ও টেস্ট করুন',filesN:'টি ফাইল',needFix:'টেস্ট পাস করেনি, তাই প্রিভিউ বন্ধ। “ঠিক করো” লিখুন।',autoEng:'অটো (সেরা চালু থাকা Key ব্যবহার করবে)',savedKeys:'সেভ করা প্রোভাইডার ও মডেল',newKeyLbl:'নতুন API Key (যেকোনো প্রোভাইডার — নিজে চিনে নেবে)',detected:'%1 চিনতে পেরেছি, সেভ হয়েছে',unknownKey:'এই Key চেনা গেল না। সমর্থিত: Gemini (AIza…), OpenAI (sk-…), Claude (sk-ant-…), OpenRouter (sk-or-…), Groq (gsk_…)',noProv:'এখনও কোনো Key সেভ নেই। নিচে একটা Key বসান।',viaNote:'%1 কাজ করেনি, তাই %2 দিয়ে উত্তর দেওয়া হয়েছে।',copied:'কপি হয়েছে',thanks:'ফিডব্যাকের জন্য ধন্যবাদ',},
en:{newProject:'New Project',history:'Project History',noProjects:'No projects yet.',ph:'Describe your idea…',preview:'Preview',editProject:'Edit Project',downloadCode:'Download Code',exportProject:'Export Project',settings:'Settings',locker:'API Locker',notConnected:'Not connected',connected:'Connected',engine:'AI engine',connect:'Connect Server',editKeys:'Edit API Key',saveKeys:'Save API Key',testKey:'Test Connection',lockNote:'Keys are encrypted with your PIN and kept only in this browser. They never go into downloaded projects.',saveChanges:'Save Changes',zipAll:'Download complete ZIP',singleFile:'Single file (double-click to open)',pagesTitle:'Publish on GitHub Pages',pages:['Create a new repository on GitHub.','Unzip and upload every file (including .github and .nojekyll).','Settings → Pages → Source: “GitHub Actions”.','Push to main; the workflow publishes the site.','Live at https://<username>.github.io/<repository>/'],
stA:'Analyzing your requirements…',stD:'Planning structure and design…',stC:'Writing code…',stT:'Testing the generated code…',stF:'Fixing errors…',ok:'✓ Runtime check passed',bad:'⚠ The check found problems — preview hidden. Ask me to fix it or edit the code.',plan:'Development plan',fixNote:'The errors below were fixed automatically',
needKey:'First save a key in Settings → API Locker.',saved:'Saved',rename:'New project name',delConfirm:'Permanently delete this project and chat?',deleted:'Deleted',keyEdit:'Paste the new key, then press Save.',serverOk:'Server Connected Successfully',net:'Could not reach the AI service (check internet / key).',attErr:'Unsupported or too large.',micErr:'Voice input is not supported here.',tooBig:'Browser storage is full — delete old projects.',
vNew:'First time: create a PIN (4+ characters). Your keys are encrypted with it. If you forget it you must re-enter your keys.',vOld:'Enter your PIN to open the locker.',pinLbl:'PIN',pinNew:'New PIN',pinAgain:'Repeat PIN',create:'Create locker',open:'Open locker',resetLocker:'Reset locker',wrongPin:'Wrong PIN!',pinMis:'PINs do not match / too short.',resetConfirm:'Resetting deletes all saved keys. Sure?',noCrypto:'Encryption is not available in this browser. Open in Chrome.',noKeyForEngine:'No key saved for this engine.',
types:{website:'Website',webapp:'Web Application',responsive_webapp:'Mobile Responsive Web App',android:'Android App (PWA)',video:'Animation video'},defTitle:'New Project',stThink:'AI is thinking and writing…',stFiles:'%1 file(s) written',stScenes:'Storyboard ready: %1 scenes',cancel:'Cancel',resend:'Edit & resend',busy:'The AI is still working, please wait.',resentNew:'Sent as a new message',limitHint:'💡 Free limit reached. It normally resets by itself within 1–2 hours and the app then goes back to gemini-3.8-flash on its own. To avoid waiting, add another key in Settings (e.g. Groq/OpenRouter have free tiers); the app switches to it automatically.',voiceLbl:'Voice (used to speak)',voicePrev:'Preview',limitSwitch:'%1 hit its limit, switching to another model/provider…',retrying:'%1 is busy, retrying (%2)…',viaModel:'(Backup model %1 was used because the main one was busy.)',codeOnlyNote:'ℹ You did not ask me to write or fix code, so I changed nothing. Tell me if you want changes (e.g. “fix it”).',vDownload:'Download video',vPlay:'Play video',vScript:'Edit script',vCaps:'Captions',vPrep:'Preparing…',vVoiceN:'Generating voice %1/%2…',vVoiceOk:'Voice: %1 ✓',vVoiceBrowser:'Voice: browser voice (the downloaded video will have no voice — add a Gemini or OpenAI key for a video with voice)',vRec:'Recording… %1% — keep this tab open and in front',vSaved:'Video downloaded',vNoRec:'Video recording is not available in this browser. Use Chrome.',vScenes:'scenes',vSaveScript:'Save',vSceneN:'Scene',vTitleLbl:'Video title',tapPlay:'Tap to play the video',openTab:'Open in new tab',tapRun:'Tap to run & test',filesN:'files',needFix:'Check failed, so preview is off. Type “fix it”.',autoEng:'Auto (uses the best working key)',savedKeys:'Saved providers & models',newKeyLbl:'New API key (any provider — detected automatically)',detected:'%1 detected and saved',unknownKey:'Key not recognised. Supported: Gemini (AIza…), OpenAI (sk-…), Claude (sk-ant-…), OpenRouter (sk-or-…), Groq (gsk_…)',noProv:'No keys saved yet. Paste one below.',viaNote:'%1 failed, so the answer came from %2.',copied:'Copied',thanks:'Thanks for the feedback',}};

/* ================= helpers ================= */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:v}catch{return d}},set(k,v){try{localStorage.setItem(k,v);return true}catch{return false}},del(k){try{localStorage.removeItem(k)}catch{}}};
const S={lang:ls.get('gs_lang','bn'),mode:ls.get('gs_mode','gosuraiya'),projects:[],uid:null,user:null,cur:null,busy:false,pending:[],edit:null,device:'desktop',pdoc:''};
const VK=()=>'gs_vault_'+S.uid,PK=()=>'gs_projects_'+S.uid;
const t=k=>(I18N[S.lang][k]!==undefined?I18N[S.lang][k]:I18N.en[k]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IC={menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',sliders:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>',eye:'<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',code:'<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',dl:'<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"/>',box:'<path d="M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',tablet:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>',desktop:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',refresh:'<path d="M21 12a9 9 0 11-3-6.7L21 8M21 3v5h-5"/>',save:'<path d="M5 3h11l4 4v13a1 1 0 01-1 1H5a1 1 0 01-1-1V4a1 1 0 011-1zM8 3v5h7V3M8 21v-7h8v7"/>',edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z"/>',trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/>',vol:'<path d="M11 5L6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/>',up:'<path d="M7 11v9H4v-9h3zM7 11l4-8a2 2 0 012 2v4h6a2 2 0 012 2.3l-1.2 7A2 2 0 0117.8 20H7"/>',down:'<path d="M17 13V4h3v9h-3zM17 13l-4 8a2 2 0 01-2-2v-4H5a2 2 0 01-2-2.3l1.2-7A2 2 0 016.2 4H17"/>',check:'<path d="M5 12l5 5 9-10"/>',ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',play:'<path d="M7 4l13 8-13 8V4z"/>',pause:'<path d="M8 5v14M16 5v14"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/>',vid:'<rect x="3" y="5" width="14" height="14" rx="2"/><path d="M17 10l4-2v8l-4-2"/>'};
const svg=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
$$('i[data-ic]').forEach(e=>{e.outerHTML=svg(e.dataset.ic)});
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('show'),2800)}
function md(src){const bl=[];let s=esc(src||'').replace(/```(\w*)\n?([\s\S]*?)```/g,(_,l,c)=>{bl.push(c.replace(/\n$/,''));return '\u0000'+(bl.length-1)+'\u0000'});const o=[];let li=null;const inl=x=>x.replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');const cl=()=>{if(li){o.push('</'+li+'>');li=null}};for(const ln of s.split('\n')){let m;if((m=ln.match(/^\s*[-*]\s+(.*)/))){if(li!=='ul'){cl();o.push('<ul>');li='ul'}o.push('<li>'+inl(m[1])+'</li>')}else if((m=ln.match(/^\s*\d+[.)]\s+(.*)/))){if(li!=='ol'){cl();o.push('<ol>');li='ol'}o.push('<li>'+inl(m[1])+'</li>')}else if((m=ln.match(/^#{1,4}\s+(.*)/))){cl();o.push('<p><b>'+inl(m[1])+'</b></p>')}else if(!ln.trim())cl();else{cl();o.push('<p>'+inl(ln)+'</p>')}}cl();return o.join('').replace(/\u0000(\d+)\u0000/g,(_,i)=>'<pre><code>'+bl[+i]+'</code></pre>')}
const slug=s=>(String(s||'project').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40))||'project';
const norm=p=>String(p).replace(/^\.?\//,'');

/* ================= encrypted API locker ================= */
const enc=new TextEncoder(),dec=new TextDecoder();
const b64=u=>{let s='';u=new Uint8Array(u);for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s)},unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const V={key:null,salt:null,data:null,ready:Promise.resolve()};
/* Device copy: keys are also stored encrypted with a non-extractable key kept in IndexedDB, so they survive restarts without asking the PIN every time. */
const DK=()=>'gs_vdev_'+S.uid;
const idb=(mode,fn)=>new Promise((res,rej)=>{try{const o=indexedDB.open('gs_dev',1);o.onupgradeneeded=()=>o.result.createObjectStore('k');o.onerror=()=>rej(o.error);o.onsuccess=()=>{const tx=o.result.transaction('k',mode),st=tx.objectStore('k'),rq=fn(st);tx.oncomplete=()=>res(rq&&rq.result);tx.onerror=()=>rej(tx.error)}}catch(e){rej(e)}});
async function devKey(create){const id='dev_'+S.uid;let k=await idb('readonly',st=>st.get(id)).catch(()=>null);if(k||!create)return k||null;k=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);await idb('readwrite',st=>st.put(k,id));return k}
async function devWrite(){try{if(!V.data||!S.uid)return;const k=await devKey(true);if(!k)return;const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,enc.encode(JSON.stringify(V.data)));ls.set(DK(),JSON.stringify({iv:b64(iv),ct:b64(ct)}))}catch{}}
async function devRead(){try{const raw=ls.get(DK());if(!raw)return null;const k=await devKey(false);if(!k)return null;const r=JSON.parse(raw);return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(r.iv)},k,unb64(r.ct))))}catch{return null}}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch{}
async function deriveKey(pin,salt){const km=await crypto.subtle.importKey('raw',enc.encode(pin),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:250000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function vaultWrite(){if(!V.key){await devWrite();return}const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},V.key,enc.encode(JSON.stringify(V.data)));ls.set(VK(),JSON.stringify({salt:b64(V.salt),iv:b64(iv),ct:b64(ct)}));await devWrite()}
async function vaultCreate(pin){V.salt=crypto.getRandomValues(new Uint8Array(16));V.key=await deriveKey(pin,V.salt);V.data={};await vaultWrite()}
async function vaultOpen(pin){const r=JSON.parse(ls.get(VK()));const salt=unb64(r.salt);const key=await deriveKey(pin,salt);const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(r.iv)},key,unb64(r.ct));V.salt=salt;V.key=key;V.data=JSON.parse(dec.decode(pt));const dv=await devRead();if(dv)V.data=dv;await vaultWrite()}
const PROVS={
 gemini:{label:'Google Gemini',re:/^AIza/,model:'gemini-3.8-flash'},
 openai:{label:'OpenAI (ChatGPT)',re:/^sk-(?!ant-|or-)/,model:'gpt-4o'},
 anthropic:{label:'Anthropic (Claude)',re:/^sk-ant-/,model:'claude-sonnet-5-5'},
 openrouter:{label:'OpenRouter',re:/^sk-or-/,model:'google/gemini-2.5-flash'},
 groq:{label:'Groq',re:/^gsk_/,model:'llama-3.3-70b-versatile'}
};
const PIDS=Object.keys(PROVS);
const detect=k=>PIDS.find(id=>PROVS[id].re.test(k))||null;
const modelOf=id=>{const m=ls.get('gs_m_'+id,'');return m&&!(id==='gemini'&&/gemini-(1\.|2\.0)/.test(m))?m:PROVS[id].model};
const engineSel=()=>ls.get('gs_engine2','auto');
function providerOrder(){const have=PIDS.filter(id=>V.data&&V.data[id]);const e=engineSel();return e!=='auto'&&have.includes(e)?[e,...have.filter(x=>x!==e)]:have}
let vaultWaiter=null;
async function ensureUnlocked(){ // opens settings in locked state and resolves when unlocked
  await V.ready;if(V.data)return true;
  return new Promise(res=>{vaultWaiter=res;A.openSettings()});
}
function renderProvList(){const have=PIDS.filter(id=>V.data&&V.data[id]);$('#provList').innerHTML=have.length?have.map(id=>'<div class="prow"><div class="ptl"><b>'+esc(PROVS[id].label)+'</b><small>••••'+esc(V.data[id].slice(-4))+'</small></div><input class="f" data-model="'+id+'" value="'+esc(modelOf(id))+'" spellcheck="false" aria-label="Model"><button class="ib" data-rmp="'+id+'" aria-label="Remove">'+svg('trash')+'</button></div>').join(''):'<p class="tiny">'+t('noProv')+'</p>'}
function renderVault(){
  const has=!!ls.get(VK()),open=!!V.data;
  $('#vaultLocked').classList.toggle('hidden',open);$('#vaultOpen').classList.toggle('hidden',!open);
  $('#vaultInfo').textContent=has?t('vOld'):t('vNew');
  $('#pinLbl').textContent=has?t('pinLbl'):t('pinNew');
  $('#pin2').classList.toggle('hidden',has);$('#pin2').placeholder=t('pinAgain');
  $('#unlockBtn').textContent=has?t('open'):t('create');
  $('#resetBtn').classList.toggle('hidden',!has);
  if(open){const sel=$('#engine');sel.innerHTML='<option value="auto">'+esc(t('autoEng'))+'</option>'+PIDS.map(id=>'<option value="'+id+'">'+esc(PROVS[id].label)+'</option>').join('');sel.value=engineSel();if(sel.value!==engineSel())sel.value='auto';const vs=$('#voiceSel');vs.innerHTML=voiceOpts();vs.value=prefVoice().id;renderProvList()}
}
function setStat(on){const e=$('#stat');e.className='st '+(on?'on':'off');e.textContent=t(on?'connected':'notConnected')}
function kmsg(x,ok){const m=$('#kmsg');m.textContent=x;m.className='msg '+(ok?'ok':'err')}

/* ================= AI engines ================= */
const SYSTEM_BASE=`
CONVERSATION FIRST: by default just talk. Greetings, questions, advice, explanations, opinions, brainstorming and design tips get kind "answer": a normal helpful reply with NO app and NO code blocks. Use kind "project" ONLY when the user clearly asks you to build/create/make/change/fix an app, website, game or page. If the user asks for a code snippet or to write some code (not a whole app), write it inside "message" as a markdown code block with kind "answer". Never start building just because a topic is mentioned, and never ask the user to confirm things you can answer yourself.
NEVER WRITE OR CHANGE CODE UNLESS ASKED: if the user pastes code, an error message or a file without explicitly asking you to write, fix, change or build something, do NOT output files and do NOT rewrite their code. Reply with kind "answer": say in simple words what the code does, point out the real problems you can see (quote the line), then ask what they want (for example "চাইলে ঠিক করে দিই?"). Only produce code or files when they clearly ask for it.
VIDEO: use kind "video" ONLY when the user explicitly asks for a video, animation, animated explainer, reel or ad. Never for normal chat. Put the whole storyboard in "video" and a short friendly summary in "message". The app renders the storyboard as a 2D animated video with AI voice-over and background music. Storyboard schema:
{"title":"..","aspect":"16:9"|"9:16"|"1:1","language":"bn"|"en","voice":{"gender":"female"|"male"},"music":{"mood":"happy"|"calm"|"epic"|"tech"|"emotional"|"off","bpm":60-140},"theme":{"bg":["#hex","#hex"],"accent":"#hex","text":"#hex"},"scenes":[{"narration":"what the voice says: natural, 1-3 sentences, in the video's language","caption":"optional on-screen subtitle override","duration":optional minimum seconds,"bg":["#hex","#hex"] optional,"transition":"fade"|"slide"|"zoom"|"wipe","layers":[...]}]}
Layer types (x,y = centre as % of canvas width/height; size = text or emoji height as % of canvas height; shape/bars w,h are in % of canvas HEIGHT; for text, w = max width in % of canvas width):
{"type":"text","text":"..","x":50,"y":40,"size":8,"color":"#fff","weight":700,"w":80,"anim":"fadeUp","loop":"none","delay":0.3}
{"type":"emoji","char":"🚀","x":70,"y":55,"size":22,"anim":"pop","loop":"float","delay":0.5}
{"type":"shape","shape":"circle"|"rect"|"rounded"|"triangle"|"star"|"ring"|"heart","x":20,"y":50,"w":14,"h":14,"fill":"#hex","anim":"pop","loop":"pulse"}
{"type":"bars","x":50,"y":62,"w":70,"h":34,"values":[3,5,8],"labels":["A","B","C"],"fill":"#hex","delay":0.5}
{"type":"particles","kind":"stars"|"bubbles"|"confetti"|"snow","count":40}
anim (entrance) = fadeIn|fadeUp|slideLeft|slideRight|slideUp|pop|zoom|typewriter|none. loop = none|float|pulse|spin|bounce|wiggle|sway. delay in seconds: stagger layers 0.3-0.4 s apart.
Video rules: 4-10 scenes (about 30-75 seconds in total). Every scene has one headline text layer plus 1-4 visual layers (emoji, shapes, bars) and usually a particles layer. Keep text inside 8-92% of the width and 10-80% of the height (subtitles use the bottom 12%). No overlapping text. One consistent palette with strong contrast. Use emoji as characters and props. Open with a hook scene and finish with a call-to-action scene. The narration must match what is on screen.
OUTPUT CONTRACT (strict): reply with ONE JSON object only:
{"kind":"answer"|"question"|"project"|"video","message":"reply in the user's language (Bengali if they wrote Bengali), markdown allowed","projectType":"website"|"webapp"|"responsive_webapp"|"android"|null,"title":"short title (project only)","plan":["steps (project only)"],"files":[{"path":"index.html","content":"FULL file"}],"video":{storyboard, only when kind is video}}
Rules:
- "answer": general questions, design advice, explanations. No files. Do NOT build an app unless asked.
- "question": only if a missing detail would make the build wrong (max 3 short questions). Otherwise build.
- "project": build or modify. "files" must hold the COMPLETE content of every new/changed file (never snippets, never "...unchanged"). New projects always include index.html, style.css, script.js linked by relative paths. Extra files (manifest.json, sw.js, assets/*.svg) allowed.
- Never put API keys or secrets in any file.
- Code must run by opening index.html directly: no build step, no TODO placeholders. Every button, form, tab and nav item must really work (state in JS, validation, localStorage in try/catch).
- Mobile-first, responsive, accessible. Deliberate palette (CSS variables), font pairing (include Hind Siliguri / Noto Sans Bengali for Bengali), spacing scale, hover/focus states, inline SVG icons, realistic content.
- If the user reports a bug, find the root cause in the current files and return corrected full files; explain simply (Bengali if they use Bengali).
- Be honest: never claim code is tested or finished beyond what it does. The platform runs an automatic runtime check.
PROJECT TYPES (never confuse): website = marketing/content site with sections, SEO meta, validated contact form. webapp = functional app (dashboard, shop with cart, tracker) with data model, CRUD, search/filter, localStorage persistence. responsive_webapp = mobile-first app: bottom nav, 44px touch targets, safe-area insets, manifest.json, simple sw.js. android = a real APK cannot be built here: deliver a PWA/Capacitor-ready mobile web app and say so clearly in "message"; never claim an APK was built.
Before generating silently decide: type, audience, screens, data model, navigation, palette, typography; summarise in "plan".`;
const MODE_TXT={gosuraiya:'You are এআই সুরাইয়া (AI Suraiya), a senior full-stack architect and friendly assistant inside the app "Suraiya+Salma". Requirements first, then structure, then clean, working code. Favour correctness and functionality over speed.',salma:'You are সালমা AI (Salma AI), a senior product designer, front-end engineer and friendly assistant inside the app "Suraiya+Salma". Visual hierarchy, spacing, typography, motion and UX flow come first, backed by clean working code. Give professional UI/UX suggestions and apply them.'};
function systemPrompt(){
  let s=MODE_TXT[S.mode]+'\nUI language preference: '+(S.lang==='bn'?'Bengali':'English')+'.\n'+SYSTEM_BASE;
  const f=S.cur&&S.cur.files;if(f&&Object.keys(f).length){s+='\n\nCURRENT PROJECT FILES (continue this project, keep what works):\n';let b=70000;for(const[p,c]of Object.entries(f)){const x=c.length>b?c.slice(0,Math.max(0,b))+'\n/* truncated */':c;s+='\n=== FILE: '+p+' ===\n'+x+'\n';b-=x.length;if(b<=0)break}}
  if(S.cur&&S.cur.video)s+='\n\nCURRENT VIDEO STORYBOARD (when the user asks to change the video, return the COMPLETE updated storyboard in "video"):\n'+JSON.stringify(S.cur.video);
  return s;
}
function parseJson(text){let x=String(text||'').trim().replace(/^```(?:json)?\s*/i,'').replace(/```\s*$/,'');try{return JSON.parse(x)}catch{}const a=x.indexOf('{'),b=x.lastIndexOf('}');if(a>=0&&b>a){try{return JSON.parse(x.slice(a,b+1))}catch{}}return null}
function salvage(text){const m=String(text).match(/"message"\s*:\s*"((?:[^"\\]|\\.)*)/);if(m){try{return{kind:'answer',message:JSON.parse('"'+m[1]+'"')}}catch{return{kind:'answer',message:m[1].replace(/\\n/g,'\n')}}}return{kind:'answer',message:String(text).replace(/^```(?:json)?/i,'').trim()}}
function normalize(r){if(!r||typeof r!=='object')return{kind:'answer',message:String(r||''),files:[],plan:[]};const o={kind:['answer','question','project','video'].includes(r.kind)?r.kind:(Array.isArray(r.files)&&r.files.length?'project':'answer'),message:String(r.message||''),projectType:['website','webapp','responsive_webapp','android'].includes(r.projectType)?r.projectType:null,title:String(r.title||'').slice(0,120),plan:Array.isArray(r.plan)?r.plan.slice(0,15).map(String):[],files:[]};if(Array.isArray(r.files))for(const f of r.files.slice(0,40))if(f&&typeof f.path==='string'&&typeof f.content==='string'&&/^[\w\-./]{1,120}$/.test(f.path)&&!f.path.includes('..')&&!f.path.startsWith('/'))o.files.push({path:f.path,content:f.content});if(o.kind==='project'&&!o.files.length)o.kind='answer';if(o.kind==='video'){o.video=normalizeVideo(r.video);if(!o.video)o.kind='answer'}return o}
async function http(url,opt){let r;try{r=await fetch(url,opt)}catch{const e=new Error(t('net'));e.net=true;throw e}const d=await r.json().catch(()=>({}));if(!r.ok){const m=(d.error&&(d.error.message||d.error))||('HTTP '+r.status);const e=new Error(String(m));e.status=r.status;throw e}return d}
function oaiMsgs(sys,msgs,atts,vision){const m=[{role:'system',content:sys},...msgs.map(x=>({role:x.role,content:x.content}))];if(atts&&atts.length){const last=m[m.length-1];const parts=[{type:'text',text:last.content}];for(const a of atts){if(a.dataUrl&&/^data:image\//.test(a.dataUrl)){if(vision)parts.push({type:'image_url',image_url:{url:a.dataUrl}})}else if(a.dataUrl&&/^data:application\/pdf/.test(a.dataUrl)){if(vision==='pdf')parts.push({type:'file',file:{filename:a.name,file_data:a.dataUrl}})}else if(a.text)parts.push({type:'text',text:'\n[Attached file: '+a.name+']\n'+a.text.slice(0,60000)})}last.content=parts.some(p=>p.type!=='text')?parts:parts.map(p=>p.text).join('\n')}return m}
async function oaiChat(url,key,model,sys,msgs,atts,o){const body={model,messages:oaiMsgs(sys,msgs,atts,o.vision)};body[o.tokKey]=o.max;if(o.json)body.response_format={type:'json_object'};const d=await http(url,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify(body)});const text=(d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content)||'';return normalize(parseJson(text)||{kind:'answer',message:text})}
const CHAT={
 openai:(k,m,s,ms,a)=>oaiChat('https://api.openai.com/v1/chat/completions',k,m,s,ms,a,{vision:'pdf',tokKey:'max_completion_tokens',max:16000,json:true}),
 openrouter:(k,m,s,ms,a)=>oaiChat('https://openrouter.ai/api/v1/chat/completions',k,m,s,ms,a,{vision:true,tokKey:'max_tokens',max:16000,json:false}),
 groq:(k,m,s,ms,a)=>oaiChat('https://api.groq.com/openai/v1/chat/completions',k,m,s,ms,a,{vision:false,tokKey:'max_tokens',max:8000,json:true}),
 async gemini(k,m,s,ms,atts){const contents=ms.map(x=>({role:x.role==='assistant'?'model':'user',parts:[{text:x.content}]}));if(atts&&atts.length){const last=contents[contents.length-1];for(const a of atts){const mm=a.dataUrl&&a.dataUrl.match(/^data:([^;]+);base64,(.*)$/);if(mm)last.parts.push({inlineData:{mimeType:mm[1],data:mm[2]}});else if(a.text)last.parts.push({text:'\n[Attached file: '+a.name+']\n'+a.text.slice(0,60000)})}}const d=await http('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(m)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':k},body:JSON.stringify({systemInstruction:{parts:[{text:s}]},contents,generationConfig:{responseMimeType:'application/json',maxOutputTokens:30000}})});const c0=d.candidates&&d.candidates[0],text=c0&&c0.content&&c0.content.parts?c0.content.parts.map(p=>p.text||'').join(''):'';if(!text.trim()){const e=new Error('Gemini: empty reply'+(c0&&c0.finishReason?' ('+c0.finishReason+')':'')+(d.promptFeedback&&d.promptFeedback.blockReason?' ('+d.promptFeedback.blockReason+')':''));e.net=true;throw e}return normalize(parseJson(text)||salvage(text))},
 async anthropic(k,m,s,ms,atts){const msgs=ms.map(x=>({role:x.role,content:x.content}));while(msgs.length&&msgs[0].role!=='user')msgs.shift();if(atts&&atts.length){const last=msgs[msgs.length-1];const parts=[];for(const a of atts){const mm=a.dataUrl&&a.dataUrl.match(/^data:([^;]+);base64,(.*)$/);if(mm&&/^image\/(png|jpe?g|gif|webp)$/.test(mm[1]))parts.push({type:'image',source:{type:'base64',media_type:mm[1],data:mm[2]}});else if(mm&&mm[1]==='application/pdf')parts.push({type:'document',source:{type:'base64',media_type:mm[1],data:mm[2]}});else if(a.text)parts.push({type:'text',text:'\n[Attached file: '+a.name+']\n'+a.text.slice(0,60000)})}parts.push({type:'text',text:last.content});last.content=parts}const d=await http('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':k,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:m,max_tokens:16000,system:s,messages:msgs})});const text=(d.content||[]).map(p=>p.text||'').join('');return normalize(parseJson(text)||{kind:'answer',message:text})}
};
const TEST={
 openai:(k,m)=>http('https://api.openai.com/v1/models/'+encodeURIComponent(m),{headers:{Authorization:'Bearer '+k}}),
 gemini:(k,m)=>http('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(m),{headers:{'x-goog-api-key':k}}),
 anthropic:(k,m)=>http('https://api.anthropic.com/v1/models/'+encodeURIComponent(m),{headers:{'x-api-key':k,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'}}),
 openrouter:(k)=>http('https://openrouter.ai/api/v1/auth/key',{headers:{Authorization:'Bearer '+k}}),
 groq:(k,m)=>http('https://api.groq.com/openai/v1/models/'+encodeURIComponent(m),{headers:{Authorization:'Bearer '+k}})
};
// Tries the chosen provider first, then every other saved key if it fails (no credits, quota, bad key, network…)
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const transient=e=>!/credit|billing|insufficient|invalid api|api key not valid|permission/i.test(e.message)&&(e.net||[408,429,500,502,503,504].includes(e.status)||/high demand|overload|unavailable|try again|temporar|timeout/i.test(e.message));
const FALLBACK_MODELS={gemini:[],openai:['gpt-4o-mini'],anthropic:['claude-haiku-5-5'],openrouter:[],groq:[]};
// Gemini backup models are discovered from the live model list of the user's own key (never hard-coded, so retired models can't appear).
async function geminiBackups(key,primary){
  try{let c=JSON.parse(ls.get('gs_gem_models','null'));if(!c||Date.now()-c.t>6*3600e3){const d=await http('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200',{headers:{'x-goog-api-key':key}});const ver=n=>{const m=n.match(/gemini-(\d+(?:\.\d+)?)/);return m?parseFloat(m[1]):0};const names=(d.models||[]).filter(x=>(x.supportedGenerationMethods||[]).includes('generateContent')).map(x=>x.name.replace(/^models\//,'')).filter(n=>/^gemini-.*flash/.test(n)&&!/tts|image|live|audio|embed|robotics|computer|thinking|exp/.test(n));names.sort((x,y)=>ver(y)-ver(x)||x.length-y.length);c={t:Date.now(),names};ls.set('gs_gem_models',JSON.stringify(c))}
    return c.names.filter(n=>n!==primary).slice(0,3)}catch{return []}
}
const gone=e=>e.status===404||/no longer available|deprecated|retired|not found|not supported|does not exist/i.test(e.message);
const quotaErr=e=>e.status===429||/quota|rate.?limit|resource.?exhausted|limit/i.test(e.message);
const COOL={};const cooled=k=>(COOL[k]||0)>Date.now();
// Per provider: retry short "busy" errors, but on quota/limit errors jump straight to the next model (each has its own quota),
// then to the next saved provider. Models that just failed are skipped for a while so later questions are fast.
async function askAI(msgs,atts){
  const order=providerOrder();if(!order.length)throw new Error(t('noKeyForEngine'));
  const sys=systemPrompt(),errs=[],DELAYS=[800,2000,4000];
  for(const id of order){
    let models=[modelOf(id),...FALLBACK_MODELS[id]].filter((m,i,a)=>m&&a.indexOf(m)===i);let discovered=false;
    if(id==='gemini'){const ex=await geminiBackups(V.data.gemini,modelOf('gemini'));for(const x of ex)if(!models.includes(x))models.push(x)}
    const fresh=models.filter(m=>!cooled(id+'|'+m));if(fresh.length)models=fresh;let lastErr=null;
    models:for(const m of models){
      for(let n=0;;n++){
        try{const r=await CHAT[id](V.data[id],m,sys,msgs,atts);if(r.kind==='answer'&&!r.message.trim()&&!r.files.length){const e=new Error('empty reply');e.net=true;throw e}const notes=[];if(errs.length)notes.push(t('viaNote').replace('%1',errs.map(e=>e.l).join(', ')).replace('%2',PROVS[id].label));if(m!==modelOf(id))notes.push(t('viaModel').replace('%1',m));if(notes.length)r.note=notes.join(' ');return r}
        catch(e){
          lastErr=e;
          if(gone(e)){COOL[id+'|'+m]=Date.now()+864e5;if(id==='gemini'&&!discovered){discovered=true;ls.del('gs_gem_models');const extra=await geminiBackups(V.data.gemini,m);for(const x of extra)if(!models.includes(x))models.push(x)}continue models}
          if(quotaErr(e)&&!/high demand/i.test(e.message)){COOL[id+'|'+m]=Date.now()+120000;stepNote(t('limitSwitch').replace('%1',PROVS[id].label+' · '+m));continue models}
          if(transient(e)&&n<DELAYS.length){stepNote(t('retrying').replace('%1',PROVS[id].label).replace('%2',n+1));await sleep(DELAYS[n]);continue}
          if(transient(e)){COOL[id+'|'+m]=Date.now()+60000;continue models}
          break models; // bad key / no credits: go to the next provider
        }
      }
    }
    errs.push({l:PROVS[id].label,m:lastErr?lastErr.message:''});
  }
  const all=errs.map(e=>e.l+': '+e.m).join('\n');throw new Error(all+(/quota|limit|exhausted/i.test(all)?'\n\n'+t('limitHint'):''));
}

/* ================= preview / tests ================= */
const SHIM='<script>(function(){function mk(){var d={};return{getItem:function(k){return k in d?d[k]:null},setItem:function(k,v){d[k]=String(v)},removeItem:function(k){delete d[k]},clear:function(){d={}},key:function(i){return Object.keys(d)[i]||null},get length(){return Object.keys(d).length}}}["localStorage","sessionStorage"].forEach(function(n){try{window[n].getItem("x")}catch(e){try{Object.defineProperty(window,n,{value:mk(),configurable:true})}catch(_){}}});function r(m,l){try{parent.postMessage({__gs:1,msg:String(m),line:l||0},"*")}catch(e){}}window.addEventListener("error",function(e){if(e.target&&e.target!==window&&/IMG|LINK|SCRIPT/.test(e.target.tagName)){r("Failed to load resource: "+(e.target.src||e.target.href),0);return}r(e.message,e.lineno)},true);window.addEventListener("unhandledrejection",function(e){r("Unhandled promise rejection: "+(e.reason&&e.reason.message||e.reason),0)});var ce=console.error;console.error=function(){r(Array.prototype.slice.call(arguments).join(" "),0);ce.apply(console,arguments)};})();<\/script>';
const b64s=s=>{const u=enc.encode(String(s));let b='';for(let i=0;i<u.length;i++)b+=String.fromCharCode(u[i]);return btoa(b)};
function inlineAll(files,withShim){
  let h=files['index.html']||'<!doctype html><html><body><p>index.html missing</p></body></html>';const g=p=>files[norm(p)];
  h=h.replace(/<link\b[^>]*?href=["']([^"':]+\.css)["'][^>]*>/gi,(m,p)=>g(p)!=null?'<style>\n'+g(p)+'\n</style>':m);
  h=h.replace(/<script\b([^>]*?)\ssrc=["']([^"':]+\.js)["']([^>]*)>\s*<\/script>/gi,(m,a,p,b)=>g(p)!=null?'<script'+a+b+'>\n'+String(g(p)).replace(/<\/script/gi,'<\\/script')+'\n<\/script>':m);
  h=h.replace(/(src|href)=["']([^"':]+\.svg)["']/gi,(m,at,p)=>g(p)!=null?at+'="data:image/svg+xml;base64,'+b64s(g(p))+'"':m);
  if(!withShim)return h;return /<head[^>]*>/i.test(h)?h.replace(/<head[^>]*>/i,m=>m+SHIM):SHIM+h;
}
function staticCheck(files){const e=[],idx=files['index.html'];if(!idx)return['index.html is missing'];if(!/<!doctype html>/i.test(idx))e.push('index.html has no <!doctype html>');if(!/<meta[^>]+viewport/i.test(idx))e.push('no responsive viewport meta tag');if(!/<title>[^<]+<\/title>/i.test(idx))e.push('no <title>');for(const m of idx.matchAll(/(?:href|src)=["']([^"':#?]+\.(?:css|js|json|svg|png|jpg|webp))["']/gi)){const r=norm(m[1]);if(!(r in files))e.push('index.html references "'+r+'" but that file was not generated')}if(!/<link[^>]+stylesheet/i.test(idx)&&!/<style[\s>]/i.test(idx))e.push('No stylesheet is linked');for(const[p,c]of Object.entries(files)){if(/\.(js|html|css)$/.test(p)&&/\.\.\.\s*(rest|unchanged|existing)|TODO:?\s*implement|\/\/\s*\.\.\./i.test(c))e.push(p+' contains placeholder text instead of real code');if(p.endsWith('.json')){try{JSON.parse(c)}catch{e.push(p+' is not valid JSON')}}}return e}
function runTest(files){return new Promise(res=>{const errors=staticCheck(files);if(!files['index.html'])return res({ok:false,errors});const fr=document.createElement('iframe');fr.setAttribute('sandbox','allow-scripts allow-forms allow-modals');fr.style.cssText='position:fixed;left:-9999px;width:1024px;height:768px;border:0';const rt=[];const on=e=>{if(e.source===fr.contentWindow&&e.data&&e.data.__gs&&!/service ?worker|ResizeObserver|Script error/i.test(e.data.msg))rt.push(e.data.msg+(e.data.line?' (line '+e.data.line+')':''))};addEventListener('message',on);let done=false;const fin=()=>{if(done)return;done=true;removeEventListener('message',on);fr.remove();const all=errors.concat([...new Set(rt)].slice(0,6));res({ok:!all.length,errors:all})};fr.addEventListener('load',()=>setTimeout(fin,1800));setTimeout(fin,6000);fr.srcdoc=inlineAll(files,true);document.body.appendChild(fr)})}

/* ================= ZIP ================= */
const crcT=(()=>{const T=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[n]=c>>>0}return T})();
const crc32=u=>{let c=~0;for(let i=0;i<u.length;i++)c=crcT[(c^u[i])&255]^(c>>>8);return(~c)>>>0};
function zipBlob(entries){const ch=[],ce=[];let off=0;const d=new Date(),dt=((d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1))&0xffff,dd=(((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate())&0xffff;for(const e of entries){const nm=enc.encode(e.name),data=enc.encode(e.data),crc=crc32(data),sz=data.length;const lh=new DataView(new ArrayBuffer(30));lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);lh.setUint16(10,dt,true);lh.setUint16(12,dd,true);lh.setUint32(14,crc,true);lh.setUint32(18,sz,true);lh.setUint32(22,sz,true);lh.setUint16(26,nm.length,true);ch.push(new Uint8Array(lh.buffer),nm,data);const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(12,dt,true);c.setUint16(14,dd,true);c.setUint32(16,crc,true);c.setUint32(20,sz,true);c.setUint32(24,sz,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);ce.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+sz}let cs=0;for(const c of ce)cs+=c.length;const en=new DataView(new ArrayBuffer(22));en.setUint32(0,0x06054b50,true);en.setUint16(8,entries.length,true);en.setUint16(10,entries.length,true);en.setUint32(12,cs,true);en.setUint32(16,off,true);return new Blob([...ch,...ce,new Uint8Array(en.buffer)],{type:'application/zip'})}
const WF=`name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: .
      - id: deployment
        uses: actions/deploy-pages@v4
`;
function saveBlob(b,n){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}

/* ================= projects (saved in this browser) ================= */
function persist(){const c=S.cur;if(!c)return true;c.updatedAt=Date.now();const i=S.projects.findIndex(p=>p.id===c.id);if(i>=0)S.projects[i]=c;else S.projects.unshift(c);S.projects.sort((a,b)=>b.updatedAt-a.updatedAt);const ok=ls.set(PK(),JSON.stringify(S.projects));try{idb('readwrite',st=>st.put(JSON.stringify(S.projects),'proj_'+S.uid)).catch(()=>{})}catch{}if(!ok)toast(t('tooBig'));renderList();return ok}
function renderList(){$('#noP').classList.toggle('hidden',S.projects.length>0);$('#plist').innerHTML=S.projects.map(p=>`<li class="pi ${S.cur&&S.cur.id===p.id?'on':''}" data-id="${esc(p.id)}"><button class="pn" data-act="open"><b>${esc(p.title)}</b><small>${esc(t('types')[p.type]||'')}</small></button><button class="ib" data-act="rename" aria-label="Rename">${svg('edit')}</button><button class="ib" data-act="del" aria-label="Delete">${svg('trash')}</button></li>`).join('')}
$('#plist').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const id=b.closest('.pi').dataset.id,p=S.projects.find(x=>x.id===id);if(!p)return;if(b.dataset.act==='open'){S.cur=p;if(p.mode)S.mode=p.mode;refreshAll();A.closeDrawer()}if(b.dataset.act==='rename'){const n=(prompt(t('rename'),p.title)||'').trim().slice(0,120);if(n){p.title=n;ls.set(PK(),JSON.stringify(S.projects));renderList();toast(t('saved'))}}if(b.dataset.act==='del'&&confirm(t('delConfirm'))){S.projects=S.projects.filter(x=>x.id!==id);ls.set(PK(),JSON.stringify(S.projects));if(S.cur&&S.cur.id===id)S.cur=null;refreshAll();toast(t('deleted'))}});

/* ================= chat UI ================= */
function bubble(m,idx){const r=document.createElement('div');r.className='row '+(m.role==='user'?'user':'ai');let h='<div class="bub">'+(m.role==='user'?(looksLikeCode(m.content)?'<pre class="ucode">'+esc(m.content)+'</pre>':'<p>'+esc(m.content).replace(/\n/g,'<br>')+'</p>'):md(m.content));if(m.attachments&&m.attachments.length)h+='<div class="chips">'+m.attachments.map(a=>'<span class="chip">📎 '+esc(a)+'</span>').join('')+'</div>';if(m.plan&&m.plan.length)h+='<div class="plan"><b>'+t('plan')+'</b><ol>'+m.plan.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ol></div>';if(m.files&&m.files.length)h+='<div class="chips">'+m.files.map(f=>'<span class="chip">'+esc(f)+'</span>').join('')+'</div>';if(m.check)h+='<div class="check '+(m.check.ok?'ok':'w')+'">'+t(m.check.ok?'ok':'bad')+(m.check.ok||!m.check.errors.length?'':'<br><small>'+m.check.errors.slice(0,4).map(esc).join('<br>')+'</small>')+'</div>';if(m.role==='assistant'&&m.video&&S.cur&&S.cur.video&&idx!==undefined){const sb=S.cur.video,lastV=S.cur.messages.reduce((a,x,i)=>x.video?i:a,-1),tot=Math.round(vTimeline(sb,null).total);h+='<div class="pcard">'+(idx===lastV?'<div class="pthumb vth" data-a="playVideo" role="button" tabindex="0" aria-label="'+esc(t('vPlay'))+'"><canvas class="vthumb"></canvas><span class="play"><b>▶ '+esc(t('tapPlay'))+'</b></span></div>':'')+'<div class="pinfo"><b>'+esc(sb.title||S.cur.title)+'</b><small>'+sb.scenes.length+' '+esc(t('vScenes'))+' · ~'+tot+'s · '+esc(sb.aspect)+'</small></div><div class="pbtns"><button class="btn p" data-a="playVideo">'+svg('play')+' '+esc(t('vPlay'))+'</button><button class="btn g" data-a="downloadVideo">'+svg('dl')+' '+esc(t('vDownload'))+'</button><button class="btn g" data-a="editScript">'+svg('edit')+' '+esc(t('vScript'))+'</button></div></div>'}
  if(m.role==='assistant'&&m.files&&m.files.length&&S.cur&&idx!==undefined){const ok=!!S.cur.verified,lastIdx=S.cur.messages.reduce((a,x,i)=>x.files&&x.files.length?i:a,-1),thumb=ok&&idx===lastIdx;h+='<div class="pcard">'+(thumb?'<div class="pthumb" data-a="preview" role="button" tabindex="0" aria-label="'+esc(t('preview'))+'"><span class="play"><b>▶ '+esc(t('tapRun'))+'</b></span></div>':'')+'<div class="pinfo"><b>'+esc(S.cur.title)+'</b><small>'+esc(t('types')[S.cur.type]||'')+' · '+Object.keys(S.cur.files).length+' '+esc(t('filesN'))+'</small></div><div class="pbtns">'+(ok?'<button class="btn p" data-a="preview">'+svg('eye')+' '+esc(t('preview'))+'</button><button class="btn g" data-a="openTab">'+svg('ext')+' '+esc(t('openTab'))+'</button>':'')+'<button class="btn g" data-a="editProject">'+svg('code')+' '+esc(t('editProject'))+'</button>'+(ok?'<button class="btn g" data-a="downloadCode">'+svg('dl')+' '+esc(t('downloadCode'))+'</button><button class="btn g" data-a="exportProject">'+svg('box')+' '+esc(t('exportProject'))+'</button>':'')+'</div>'+(ok?'':'<p class="tiny" style="padding:0 14px 12px">'+esc(t('needFix'))+'</p>')+'</div>'}
if(m.note)h+='<div class="tiny" style="margin-top:8px">ℹ '+esc(m.note)+'</div>';if(m.role==='user'&&idx!==undefined){r.dataset.idx=idx;h+='<div class="fbar u"><button data-ub="copy" aria-label="Copy">'+svg('copy')+'</button><button data-ub="edit" aria-label="Edit">'+svg('edit')+'</button></div>'}
  if(m.role==='assistant'&&idx!==undefined){r.dataset.idx=idx;h+='<div class="fbar"><button data-fb="copy" aria-label="Copy">'+svg('copy')+'</button><button data-fb="speak" aria-label="Read aloud">'+svg('vol')+'</button><button data-fb="up" class="'+(m.fb==='up'?'on':'')+'" aria-label="Like">'+svg('up')+'</button><button data-fb="down" class="'+(m.fb==='down'?'on':'')+'" aria-label="Dislike">'+svg('down')+'</button></div>'}r.innerHTML=h+'</div>';
  const vcv=r.querySelector('canvas.vthumb');if(vcv&&S.cur&&S.cur.video)vThumb(vcv,S.cur.video);
  const th=r.querySelector('.pthumb:not(.vth)');
  if(th&&S.cur){const f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts');f.tabIndex=-1;f.setAttribute('aria-hidden','true');f.title='thumbnail';f.srcdoc=inlineAll(S.cur.files,true);th.prepend(f);const fit=()=>{if(th.clientWidth)f.style.transform='scale('+(th.clientWidth/1280)+')'};if(window.ResizeObserver)new ResizeObserver(fit).observe(th);fit()}
  return r}
const down=()=>{const c=$('#chat');requestAnimationFrame(()=>{c.scrollTop=c.scrollHeight})};
function renderMsgs(){const b=$('#msgs');b.innerHTML='';const has=S.cur&&S.cur.messages.length;$('#welcome').classList.toggle('hidden',!!has);if(has)S.cur.messages.forEach((m,i)=>b.appendChild(bubble(m,i)));down()}
function updActions(){}
function applyLang(){document.documentElement.lang=S.lang;$$('[data-t]').forEach(e=>{e.textContent=t(e.dataset.t)});$('#input').placeholder=t('ph');$$('[data-t-ph]').forEach(e=>{e.placeholder=t(e.dataset.tPh)});$('#langBtn').textContent=S.lang==='bn'?'EN':'বাং';$('#pagesSteps').innerHTML=t('pages').map(s=>'<li>'+esc(s)+'</li>').join('');$$('.modes button').forEach(b=>b.classList.toggle('on',b.dataset.mode===S.mode));renderVault();renderList()}
function refreshAll(){applyLang();renderMsgs();updActions();S.pending=[];renderAtt()}
let typEl=null;
const STEP_IC={think:'spark',code:'edit',test:'eye',fix:'refresh',video:'vid'};
function showTyping(){typEl=document.createElement('div');typEl.className='row ai';typEl.innerHTML='<div class="bub"><div class="stps" id="stps"></div></div>';$('#msgs').appendChild(typEl);$('#welcome').classList.add('hidden');addStep('think',t('stThink'),'think')}
function addStep(id,label,ic){const box=$('#stps');if(!box)return;box.querySelectorAll('.stp.on').forEach(e=>{e.classList.remove('on');e.classList.add('done');const tm=e.querySelector('.tm');if(tm)tm.textContent=Math.floor((Date.now()-stStart)/1000)+'s';const s=e.querySelector('.sic');s.className='sic';s.innerHTML=svg('check')});const d=document.createElement('div');d.className='stp on';d.dataset.id=id;d.innerHTML='<span class="sic ic-'+ic+'">'+svg(STEP_IC[ic]||'spark')+'</span><span class="lbl">'+esc(label)+'</span><span class="tm">0s</span>';box.appendChild(d);stTimer();down()}
const stage=k=>{if(k==='stT')addStep('test',t('stT'),'test');else if(k==='stF')addStep('fix',t('stF'),'fix')};
let stTick=null,stStart=0,stLabel='';
function stepNote(m){const e=document.querySelector('.stp.on .lbl');if(e)e.textContent=m}
function stTimer(){clearInterval(stTick);stStart=Date.now();stTick=setInterval(()=>{const e=document.querySelector('.stp.on .tm');if(e)e.textContent=Math.floor((Date.now()-stStart)/1000)+'s'},250)}
const hideTyping=()=>{clearInterval(stTick);if(typEl)typEl.remove();typEl=null};

/* reply toolbar: copy / read aloud / like / dislike */
function copyText(s){if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(s);return new Promise(r=>{const a=document.createElement('textarea');a.value=s;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch{}a.remove();r()})}
let SPK={ac:null,src:null,btn:null};
function spkStop(){try{SPK.src&&(SPK.src.onended=null,SPK.src.stop())}catch{}try{SPK.ac&&SPK.ac.close()}catch{}try{window.speechSynthesis&&speechSynthesis.cancel()}catch{}SPK.src=SPK.ac=null;$$('[data-fb=speak]').forEach(x=>x.classList.remove('on'))}
async function speakAI(text,btn){
  const was=btn.classList.contains('on');spkStop();if(was)return;
  const clean=text.replace(/```[\s\S]*?```/g,' ').replace(/[*`#]/g,'').trim().slice(0,1800);if(!clean)return;
  const prov=['gemini','openai'].find(p=>V.data&&V.data[p]);if(!prov)return speak(text,btn);
  btn.classList.add('on');const tok={};SPK.btn=tok;
  try{const AC=window.AudioContext||window.webkitAudioContext,ac=new AC();SPK.ac=ac;const vo=prefVoice(),key='spk|'+prov+'|'+vo.id+'|'+clean;let buf=VC.get(key);if(!buf){buf=await VTTS[prov](ac,clean,vo);VC.set(key,buf)}
    if(SPK.btn!==tok||SPK.ac!==ac)return;const src=ac.createBufferSource();src.buffer=buf;src.connect(ac.destination);src.onended=()=>{btn.classList.remove('on')};SPK.src=src;src.start()}
  catch(e){if(SPK.btn===tok){btn.classList.remove('on');spkStop();speak(text,btn)}}
}
function speak(text,btn){const ss=window.speechSynthesis;if(!ss)return toast(t('micErr'));if(ss.speaking){ss.cancel();$$('[data-fb=speak]').forEach(x=>x.classList.remove('on'));return}const u=new SpeechSynthesisUtterance(text.replace(/```[\s\S]*?```/g,' ').replace(/[*`#]/g,''));u.lang=S.lang==='bn'?'bn-BD':'en-US';u.onend=u.onerror=()=>btn.classList.remove('on');btn.classList.add('on');ss.speak(u)}
$('#msgs').addEventListener('click',e=>{const b=e.target.closest('[data-fb]');if(!b)return;const row=b.closest('.row'),m=S.cur&&S.cur.messages[+row.dataset.idx];if(!m)return;const k=b.dataset.fb;if(k==='copy'){copyText(m.content).then(()=>{b.innerHTML=svg('check');setTimeout(()=>{b.innerHTML=svg('copy')},1500)});toast(t('copied'))}else if(k==='speak'){speakAI(m.content,b)}else{m.fb=m.fb===k?null:k;$$('[data-fb=up],[data-fb=down]',row).forEach(x=>x.classList.toggle('on',m.fb===x.dataset.fb));persist();if(m.fb)toast(t('thanks'))}});

$('#msgs').addEventListener('click',e=>{
  const b=e.target.closest('[data-ub]');if(!b)return;const row=b.closest('.row'),m=S.cur&&S.cur.messages[+row.dataset.idx];if(!m)return;const k=b.dataset.ub;
  if(k==='copy'){copyText(m.content).then(()=>{b.innerHTML=svg('check');setTimeout(()=>{b.innerHTML=svg('copy')},1500)});toast(t('copied'))}
  else if(k==='edit'){const bub=row.querySelector('.bub');bub.innerHTML='';bub.classList.add('editing');const ta=document.createElement('textarea');ta.className='f ed-area';ta.value=m.content;ta.rows=Math.min(12,Math.max(3,m.content.split('\n').length));bub.appendChild(ta);const bar=document.createElement('div');bar.className='ed-btns';bar.innerHTML='<button class="btn g" data-ub="cancel">'+esc(t('cancel'))+'</button><button class="btn p" data-ub="resend">'+svg('send')+' '+esc(t('resend'))+'</button>';bub.appendChild(bar);ta.focus()}
  else if(k==='cancel'){renderMsgs()}
  else if(k==='resend'){const ta=row.querySelector('.ed-area'),v=ta&&ta.value.trim();if(!v)return;if(S.busy)return toast(t('busy'));$('#input').value=v;renderMsgs();send();toast(t('resentNew'))}
});

/* attachments */
function renderAtt(){const r=$('#att');r.classList.toggle('hidden',!S.pending.length);r.innerHTML=S.pending.map((a,i)=>'<div class="ac">'+(a.dataUrl&&a.dataUrl.startsWith('data:image')?'<img src="'+a.dataUrl+'" alt="">':'📄')+'<span>'+esc(a.name)+'</span><button data-rm="'+i+'" aria-label="Remove">×</button></div>').join('')}
$('#att').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(b){S.pending.splice(+b.dataset.rm,1);renderAtt()}});
const readAs=(f,h)=>new Promise((s,j)=>{const r=new FileReader();r.onload=()=>s(r.result);r.onerror=j;r[h](f)});
async function shrink(f){const u=await readAs(f,'readAsDataURL');if(f.type==='image/gif'||f.size<600000)return u;const im=await new Promise((s,j)=>{const i=new Image();i.onload=()=>s(i);i.onerror=j;i.src=u});const k=Math.min(1,1600/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);return cv.toDataURL('image/jpeg',.85)}
$('#file').addEventListener('change',async e=>{for(const f of[...e.target.files].slice(0,6-S.pending.length)){try{if(/^image\/(png|jpe?g|webp|gif)$/.test(f.type))S.pending.push({name:f.name,dataUrl:await shrink(f)});else if(f.type==='application/pdf'&&f.size<14e6)S.pending.push({name:f.name,dataUrl:await readAs(f,'readAsDataURL')});else if(f.size<300000&&(f.type.startsWith('text/')||/\.(txt|md|csv|json|html|css|js|xml)$/i.test(f.name)))S.pending.push({name:f.name,text:await readAs(f,'readAsText')});else toast(t('attErr'))}catch{toast(t('attErr'))}}e.target.value='';renderAtt()});

/* send */
const BUILD_RE=/বানাও|বানিয়ে|বানান|তৈরি|লিখ|লেখ|ঠিক|ফিক্স|সংশোধ|বদল|পরিবর্তন|যোগ|যুক্ত|মুছ|সরাও|আপডেট|এডিট|উন্নত|সুন্দর|করো|করুন|দাও|দিন|চাই|build|create|make|write|fix|update|change|edit|add|remove|improve|convert|refactor|redesign|modify|generate|implement|debug|solve/i;
const isCodeLine=l=>/[{};<>=]|=>|\(\)/.test(l);
function looksLikeCode(s){if(/```/.test(s))return true;const L=String(s).split('\n');if(L.length<4)return false;const c=L.filter(l=>isCodeLine(l)||/\b(function|const|var|let|def|import|return|class)\b/.test(l)).length;return c>=3&&c/L.length>.3}
const wantsChange=s=>BUILD_RE.test(String(s).replace(/```[\s\S]*?```/g,' ').split('\n').filter(l=>!isCodeLine(l)).join(' '));
const CODE_HINT='\n\n[system note: the user pasted code or an error but did not ask for any change. Reply with kind "answer" only: explain briefly and point out real problems, then ask what they want. Do not output files.]';
const history=(extra,hint)=>{const m=S.cur.messages.map(x=>({role:x.role,content:x.role==='assistant'&&x.files&&x.files.length?x.content+'\n[files written: '+x.files.join(', ')+']':x.content}));if(extra)m.push({role:'user',content:extra});if(hint&&m.length)m[m.length-1].content+=hint;return m.slice(-24)};
async function send(){
  if(S.busy)return;const inp=$('#input'),text=inp.value.trim(),atts=S.pending.slice();if(!text&&!atts.length)return;
  if(!(await ensureUnlocked()))return;
  if(!providerOrder().length){toast(t('needKey'));return A.openSettings()}
  S.busy=true;$('#send').disabled=true;inp.value='';grow();S.pending=[];renderAtt();
  if(!S.cur)S.cur={id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:t('defTitle'),type:null,files:{},verified:false,messages:[],createdAt:Date.now(),mode:S.mode};
  S.cur.mode=S.mode;
  S.cur.messages.push({role:'user',content:text||(S.lang==='bn'?'(ফাইল সংযুক্ত)':'(file attached)'),attachments:atts.map(a=>a.name),t:Date.now()});renderMsgs();persist();showTyping();
  try{
    const codeOnly=looksLikeCode(text)&&!wantsChange(text);
    let r=await askAI(history(null,codeOnly?CODE_HINT:''),atts);
    if(codeOnly&&(r.kind==='project'||r.kind==='video'))r={kind:'answer',message:(r.message||'')+'\n\n'+t('codeOnlyNote'),files:[],plan:[]};
    const am={role:'assistant',content:r.message||'…',t:Date.now()};if(r.note)am.note=r.note;
    if(r.kind==='project'){let n=0,test;const wr=new Set();
      for(;;){r.files.forEach(f=>{S.cur.files[f.path]=f.content;wr.add(f.path)});if(r.projectType)S.cur.type=r.projectType;if(r.title&&(S.cur.messages.length<=2||S.cur.title===t('defTitle')||S.cur.title===I18N.bn.defTitle||S.cur.title===I18N.en.defTitle))S.cur.title=r.title;if(n===0&&r.plan.length)am.plan=r.plan;addStep('files',t('stFiles').replace('%1',r.files.length),'code');stage('stT');test=await runTest(S.cur.files);if(test.ok||n>=2)break;n++;stage('stF');const r2=await askAI(history('Automatic runtime check found these problems in the current project files. Fix the root causes and return the complete corrected files:\n- '+test.errors.join('\n- ')),[]);if(r2.kind!=='project')break;r=r2;if(r2.message)am.content+='\n\n'+t('fixNote')+':\n'+r2.message}
      am.files=[...wr];am.check={ok:test.ok,errors:test.errors};S.cur.verified=test.ok}
    else if(r.kind==='video'&&r.video){addStep('scenes',t('stScenes').replace('%1',r.video.scenes.length),'video');S.cur.video=r.video;S.cur.type='video';if(r.video.title&&(S.cur.title===I18N.bn.defTitle||S.cur.title===I18N.en.defTitle||S.cur.messages.length<=2))S.cur.title=r.video.title;am.video=true}
    S.cur.messages.push(am);hideTyping();renderMsgs();updActions();persist();
  }catch(e){hideTyping();$('#msgs').appendChild(bubble({role:'assistant',content:'⚠ '+e.message}));down()}
  finally{S.busy=false;$('#send').disabled=false}
}
function grow(){const i=$('#input');i.style.height='auto';i.style.height=Math.min(i.scrollHeight,160)+'px'}
$('#input').addEventListener('input',grow);
$('#input').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&matchMedia('(hover:hover)').matches){e.preventDefault();send()}});
let rec=null;
function mic(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return toast(t('micErr'));if(rec){rec.stop();return}rec=new SR();rec.lang=S.lang==='bn'?'bn-BD':'en-US';rec.interimResults=true;const base=$('#input').value;rec.onresult=e=>{let s='';for(const r of e.results)s+=r[0].transcript;$('#input').value=(base?base+' ':'')+s;grow()};rec.onend=rec.onerror=()=>{rec=null;$('#mic').classList.remove('rec')};$('#mic').classList.add('rec');rec.start()}

/* editor */
function openEditor(){if(!S.cur)return;const k=Object.keys(S.cur.files);S.edit={files:{...S.cur.files},active:k.includes('index.html')?'index.html':k[0]};$('#ptitle').value=S.cur.title;drawTabs();$('#ed').classList.remove('hidden')}
function drawTabs(){$('#tabs').innerHTML=Object.keys(S.edit.files).map(p=>'<button data-f="'+esc(p)+'" class="'+(p===S.edit.active?'on':'')+'">'+esc(p)+'</button>').join('');$('#code').value=S.edit.files[S.edit.active]||''}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){S.edit.active=b.dataset.f;drawTabs()}});
$('#code').addEventListener('input',e=>{if(S.edit)S.edit.files[S.edit.active]=e.target.value});
$('#code').addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();const a=e.target;a.setRangeText('  ',a.selectionStart,a.selectionEnd,'end');S.edit.files[S.edit.active]=a.value}});
async function saveEditor(){S.cur.files={...S.edit.files};S.cur.title=$('#ptitle').value.trim().slice(0,120)||S.cur.title;const r=await runTest(S.cur.files);S.cur.verified=r.ok;persist();renderMsgs();toast(r.ok?t('saved')+' ✓':t('saved')+' — '+r.errors[0]);$('#ed').classList.add('hidden')}

/* preview */
function setDev(d){S.device=d;$('#stageV').className='stage-v '+d;$$('.dev button').forEach(b=>b.classList.toggle('on',b.dataset.dev===d))}
$$('.dev button').forEach(b=>b.addEventListener('click',()=>setDev(b.dataset.dev)));

/* downloads */
const dlFile=n=>{const c=S.cur&&S.cur.files[n];if(c==null)return toast(n+' —');saveBlob(new Blob([c],{type:'text/plain;charset=utf-8'}),n)};
function dlSingle(){saveBlob(new Blob([inlineAll(S.cur.files,false)],{type:'text/html;charset=utf-8'}),slug(S.cur.title)+'.html')}
function zip(){const c=S.cur,s=slug(c.title),en=[];for(const[p,x]of Object.entries(c.files))en.push({name:s+'/'+p,data:x});const lab=I18N.en.types[c.type]||'Web project';en.push({name:s+'/README.md',data:'# '+c.title+'\n\n'+lab+' — generated with Suraiya+Salma.\n\n## Run\nOpen `index.html` in Chrome.\n\n## Publish on GitHub Pages\n1. Create a GitHub repository and upload every file here (keep `.github` and `.nojekyll`).\n2. Settings → Pages → Source: GitHub Actions.\n3. Push to `main`. Live at `https://<username>.github.io/<repository>/`.\n\nNo API keys are included in this project.\n'},{name:s+'/.nojekyll',data:''},{name:s+'/.github/workflows/pages.yml',data:WF});saveBlob(zipBlob(en),s+'.zip')}

/* ================= actions ================= */
const A={
 openDrawer:()=>{$('#drawer').classList.add('open');$('#scrim').classList.add('show')},
 closeDrawer:()=>{$('#drawer').classList.remove('open');$('#scrim').classList.remove('show')},
 newProject:()=>{try{vStop()}catch{}S.cur=null;refreshAll();A.closeDrawer()},
 toggleLang:()=>{S.lang=S.lang==='bn'?'en':'bn';ls.set('gs_lang',S.lang);applyLang();if(S.cur)renderMsgs()},
 pickFile:()=>$('#file').click(),mic,send,
 openSettings:()=>{if(!(window.crypto&&crypto.subtle)){toast(t('noCrypto'));return}renderVault();kmsg('',true);setStat(false);$('#settings').classList.remove('hidden')},
 closeSettings:()=>{$('#settings').classList.add('hidden');if(vaultWaiter){vaultWaiter(!!V.data);vaultWaiter=null}},
 unlock:async()=>{const has=!!ls.get(VK()),pin=$('#pin').value;try{if(has){await vaultOpen(pin)}else{if(pin.length<4||pin!==$('#pin2').value){toast(t('pinMis'));return}await vaultCreate(pin)}$('#pin').value='';$('#pin2').value='';renderVault();if(vaultWaiter){const w=vaultWaiter;vaultWaiter=null;$('#settings').classList.add('hidden');w(true)}}catch{toast(t('wrongPin'))}},
 resetVault:()=>{if(confirm(t('resetConfirm'))){ls.del(VK());ls.del(DK());V.key=V.data=null;renderVault()}},
 preview:()=>{if(!S.cur||!S.cur.verified)return;S.pdoc=inlineAll(S.cur.files,true);$('#pf').srcdoc=S.pdoc;setDev(S.device);$('#pv').classList.remove('hidden')},
 closePreview:()=>{$('#pv').classList.add('hidden');$('#pf').srcdoc=''},
 reloadPreview:()=>{$('#pf').srcdoc='';setTimeout(()=>{$('#pf').srcdoc=S.pdoc},30)},
 editProject:openEditor,closeEditor:()=>$('#ed').classList.add('hidden'),saveEditor,
 downloadCode:dlSingle,exportProject:()=>$('#ex').classList.remove('hidden'),closeExport:()=>$('#ex').classList.add('hidden'),
 zip,dlSingle,dlHtml:()=>dlFile('index.html'),dlCss:()=>dlFile('style.css'),dlJs:()=>dlFile('script.js')
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const f=A[el.dataset.a];if(f)f()});
$$('.modes button').forEach(b=>b.addEventListener('click',()=>{S.mode=b.dataset.mode;ls.set('gs_mode',S.mode);applyLang()}));
$('#pin').addEventListener('keydown',e=>{if(e.key==='Enter')A.unlock()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){['pv','ed','ex'].forEach(id=>$('#'+id).classList.add('hidden'));A.closeSettings();A.closeDrawer()}});
/* ================= VIDEO STUDIO: 2D animation + AI voice + background music ================= */
const ASPECTS={'16:9':[1280,720],'9:16':[720,1280],'1:1':[960,960]};
const V_ANIM=['fadeIn','fadeUp','slideLeft','slideRight','slideUp','pop','zoom','typewriter','none'];
const V_LOOP=['none','float','pulse','spin','bounce','wiggle','sway'];
const V_MOODS=['happy','calm','epic','tech','emotional','off'];
const V_TRANS=['fade','slide','zoom','wipe'];
const V_SHAPES=['circle','rect','rounded','triangle','star','ring','heart'];
const vclamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const vnum=(v,d)=>{v=Number(v);return Number.isFinite(v)?v:d};
const vcol=(c,d)=>typeof c==='string'&&/^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\)|[a-z]{3,20})$/i.test(c.trim())?c.trim():d;
const vsleep=ms=>new Promise(r=>setTimeout(r,ms));
const vEst=txt=>Math.max(1.2,String(txt||'').trim().split(/\s+/).filter(Boolean).length*0.42+0.4);
const vFmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

/* ---------- storyboard validation (the AI output is untrusted) ---------- */
function normLayer(L){
  if(!L||typeof L!=='object')return null;
  const base={x:vclamp(vnum(L.x,50),-10,110),y:vclamp(vnum(L.y,50),-10,110),delay:vclamp(vnum(L.delay,0),0,20),dur:vclamp(vnum(L.dur,.6),.15,3),
    anim:V_ANIM.includes(L.anim)?L.anim:'fadeIn',loop:V_LOOP.includes(L.loop)?L.loop:'none'};
  switch(L.type){
    case 'text':return typeof L.text==='string'&&L.text.trim()?{...base,type:'text',text:L.text.slice(0,220),size:vclamp(vnum(L.size,7),1.5,40),color:vcol(L.color,null),weight:vclamp(vnum(L.weight,700),300,900),w:vclamp(vnum(L.w,84),10,100)}:null;
    case 'emoji':return typeof L.char==='string'&&L.char.trim()?{...base,type:'emoji',char:Array.from(L.char.trim()).slice(0,6).join(''),size:vclamp(vnum(L.size,16),3,70)}:null;
    case 'shape':return{...base,type:'shape',shape:V_SHAPES.includes(L.shape)?L.shape:'circle',w:vclamp(vnum(L.w,14),1,120),h:vclamp(vnum(L.h,vnum(L.w,14)),1,120),fill:vcol(L.fill,null),opacity:vclamp(vnum(L.opacity,1),.05,1)};
    case 'bars':{const values=(Array.isArray(L.values)?L.values:[]).slice(0,8).map(v=>Math.max(0,vnum(v,0)));if(!values.length)return null;return{...base,type:'bars',values,labels:(Array.isArray(L.labels)?L.labels:[]).slice(0,8).map(s=>String(s).slice(0,16)),w:vclamp(vnum(L.w,60),10,120),h:vclamp(vnum(L.h,34),8,80),fill:vcol(L.fill,null)}}
    case 'particles':return{type:'particles',kind:['stars','bubbles','confetti','snow'].includes(L.kind)?L.kind:'stars',count:vclamp(Math.round(vnum(L.count,36)),5,90)};
  }
  return null;
}
function normalizeVideo(v){
  if(!v||typeof v!=='object'||!Array.isArray(v.scenes))return null;
  const th=v.theme&&typeof v.theme==='object'?v.theme:{};const thbg=Array.isArray(th.bg)?th.bg:[];
  const out={title:String(v.title||'').slice(0,120),aspect:ASPECTS[v.aspect]?v.aspect:'16:9',lang:v.language==='en'?'en':'bn',
    voice:{gender:v.voice&&v.voice.gender==='male'?'male':'female',id:''},
    music:{mood:V_MOODS.includes(v.music&&v.music.mood)?v.music.mood:'happy',bpm:vclamp(vnum(v.music&&v.music.bpm,100),60,140)},
    theme:{bg:[vcol(thbg[0],'#0b1020'),vcol(thbg[1],'#1b1f5e')],accent:vcol(th.accent,'#6366f1'),text:vcol(th.text,'#ffffff')},scenes:[]};
  for(const s of v.scenes.slice(0,14)){
    if(!s||typeof s!=='object')continue;
    const sc={narration:String(s.narration||'').slice(0,600),caption:String(s.caption||'').slice(0,200),duration:vclamp(vnum(s.duration,0),0,25),
      bg:Array.isArray(s.bg)&&s.bg.length>=2?[vcol(s.bg[0],out.theme.bg[0]),vcol(s.bg[1],out.theme.bg[1])]:null,
      transition:V_TRANS.includes(s.transition)?s.transition:'fade',layers:[]};
    for(const L of(Array.isArray(s.layers)?s.layers:[]).slice(0,22)){const n=normLayer(L);if(n)sc.layers.push(n)}
    const vis=sc.layers.filter(l=>l.type!=='particles');
    if(vis.length>1&&vis.every(l=>l.delay===0))vis.forEach((l,i)=>{l.delay=+(0.25+i*0.35).toFixed(2)});
    if(!vis.length&&sc.narration)sc.layers.push({type:'text',text:sc.narration.slice(0,120),x:50,y:44,size:6,color:null,weight:700,w:80,delay:.2,dur:.7,anim:'fadeUp',loop:'none'});
    out.scenes.push(sc);
  }
  return out.scenes.length?out:null;
}

/* ---------- drawing ---------- */
const VF='"Hind Siliguri","Noto Sans Bengali","Segoe UI","Inter",system-ui,sans-serif';
const EF='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
const E={out:p=>1-Math.pow(1-p,3),back:p=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)},inout:p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2};
const vrand=seed=>{const s=Math.sin(seed*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const vSeg=typeof Intl!=='undefined'&&Intl.Segmenter?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
const vGr=s=>vSeg?Array.from(vSeg.segment(s),x=>x.segment):Array.from(s);
const vRGB=new Map();let vPx=null;
function vRgba(c,a){let k=vRGB.get(c);if(!k){try{if(!vPx){vPx=document.createElement('canvas');vPx.width=vPx.height=1}const x=vPx.getContext('2d',{willReadFrequently:true});x.clearRect(0,0,1,1);x.fillStyle='#000';x.fillStyle=c;x.fillRect(0,0,1,1);const d=x.getImageData(0,0,1,1).data;k=[d[0],d[1],d[2]]}catch{k=[99,102,241]}vRGB.set(c,k)}return'rgba('+k[0]+','+k[1]+','+k[2]+','+a+')'}
function vRR(ctx,x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function vWrap(ctx,text,maxW){const words=String(text).split(/\s+/).filter(Boolean),lines=[];let line='';for(const w of words){const test=line?line+' '+w:w;if(ctx.measureText(test).width>maxW&&line){lines.push(line);line=w}else line=test}if(line)lines.push(line);return lines}
function vEnter(L,tm,W,H){
  if(tm<L.delay)return null;
  const p=vclamp((tm-L.delay)/L.dur,0,1),e=E.out(p);const r={a:1,s:1,dx:0,dy:0,p};
  switch(L.anim){case'fadeIn':r.a=e;break;case'fadeUp':r.a=e;r.dy=(1-e)*H*.06;break;case'slideLeft':r.a=e;r.dx=-(1-e)*W*.2;break;case'slideRight':r.a=e;r.dx=(1-e)*W*.2;break;case'slideUp':r.a=e;r.dy=(1-e)*H*.25;break;case'pop':r.s=Math.max(.001,E.back(p));r.a=Math.min(1,p*4);break;case'zoom':r.s=.6+.4*e;r.a=e;break}
  return r;
}
function vLoop(L,tm,H){const r={dx:0,dy:0,rot:0,s:1};switch(L.loop){case'float':r.dy=Math.sin(tm*2)*H*.012;break;case'pulse':r.s=1+Math.sin(tm*3)*.05;break;case'spin':r.rot=tm*.9;break;case'bounce':r.dy=-Math.abs(Math.sin(tm*3))*H*.03;break;case'wiggle':r.rot=Math.sin(tm*5)*.08;break;case'sway':r.rot=Math.sin(tm*1.5)*.06;r.dx=Math.sin(tm*1.5)*H*.01;break}return r}
function vShapePath(ctx,k,w,h){
  ctx.beginPath();
  if(k==='circle')ctx.ellipse(0,0,w/2,h/2,0,0,Math.PI*2);
  else if(k==='rect')ctx.rect(-w/2,-h/2,w,h);
  else if(k==='rounded')vRR(ctx,-w/2,-h/2,w,h,Math.min(w,h)*.22);
  else if(k==='triangle'){ctx.moveTo(0,-h/2);ctx.lineTo(w/2,h/2);ctx.lineTo(-w/2,h/2);ctx.closePath()}
  else if(k==='star'){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?.45:1;const x=Math.cos(a)*r*w/2,y=Math.sin(a)*r*h/2;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath()}
  else if(k==='ring')ctx.ellipse(0,0,w/2,h/2,0,0,Math.PI*2);
  else if(k==='heart'){const x=w/2,y=h/2;ctx.moveTo(0,y*.9);ctx.bezierCurveTo(-x*1.3,y*.2,-x*.9,-y*1.0,0,-y*.35);ctx.bezierCurveTo(x*.9,-y*1.0,x*1.3,y*.2,0,y*.9);ctx.closePath()}
}
function vLayer(ctx,L,tm,W,H,idx,theme){
  const en=vEnter(L,tm,W,H);if(!en)return;const lf=vLoop(L,tm+idx*.37,H);
  ctx.save();ctx.globalAlpha*=en.a;ctx.translate(L.x/100*W+en.dx+lf.dx,L.y/100*H+en.dy+lf.dy);ctx.rotate(lf.rot);const sc=en.s*lf.s;ctx.scale(sc,sc);
  if(L.type==='text'){
    let size=L.size*H/100,lines;const maxW=L.w/100*W,min=size*.55;
    for(let k=0;k<9;k++){ctx.font=L.weight+' '+size+'px '+VF;lines=vWrap(ctx,L.text,maxW);if(lines.length*size*1.28<=H*.55||size<=min)break;size*=.92}
    ctx.font=L.weight+' '+size+'px '+VF;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.shadowColor='rgba(0,0,0,.45)';ctx.shadowBlur=size*.22;ctx.shadowOffsetY=size*.05;ctx.fillStyle=L.color||theme.text;
    const lh=size*1.28,y0=-(lines.length*lh)/2+lh/2;
    if(L.anim==='typewriter'){
      const all=lines.map(vGr),total=all.reduce((a,g)=>a+g.length,0),shown=Math.floor(vclamp((tm-L.delay)/Math.max(L.dur,total*.045),0,1)*total);let left=shown;
      lines.forEach((ln,i)=>{const g=all[i],n=Math.min(left,g.length);left-=n;const part=g.slice(0,n).join('');if(part){ctx.textAlign='left';ctx.fillText(part,-ctx.measureText(ln).width/2,y0+i*lh)}});
    }else lines.forEach((ln,i)=>ctx.fillText(ln,0,y0+i*lh));
  }else if(L.type==='emoji'){
    ctx.font=(L.size*H/100)+'px '+EF;ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=H*.015;ctx.shadowOffsetY=H*.006;ctx.fillText(L.char,0,0);
  }else if(L.type==='shape'){
    const w=L.w*H/100,h=L.h*H/100,fill=L.fill||theme.accent;ctx.globalAlpha*=L.opacity;vShapePath(ctx,L.shape,w,h);
    if(L.shape==='ring'){ctx.lineWidth=Math.min(w,h)*.12;ctx.strokeStyle=fill;ctx.shadowColor=fill;ctx.shadowBlur=h*.12;ctx.stroke()}
    else{ctx.fillStyle=fill;ctx.shadowColor=vRgba(fill,.55);ctx.shadowBlur=h*.22;ctx.fill()}
  }else if(L.type==='bars'){
    const w=L.w*H/100,h=L.h*H/100,n=L.values.length,max=Math.max(...L.values,1e-9),slot=w/n,bw=slot*.64,fill=L.fill||theme.accent,fs=Math.max(10,h*.09);
    ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=Math.max(1,H*.002);ctx.beginPath();ctx.moveTo(-w/2,h/2);ctx.lineTo(w/2,h/2);ctx.stroke();
    L.values.forEach((v,i)=>{
      const bp=E.out(vclamp((tm-L.delay-i*.15)/.8,0,1)),bh=bp*(v/max)*h*.86,x=-w/2+slot*i+(slot-bw)/2;
      ctx.save();ctx.globalAlpha*=.6+.4*(n>1?i/(n-1):1);ctx.fillStyle=fill;ctx.shadowColor=vRgba(fill,.5);ctx.shadowBlur=h*.08;vRR(ctx,x,h/2-bh,bw,Math.max(bh,1),Math.min(bw*.25,10));ctx.fill();ctx.restore();
      ctx.font='600 '+fs+'px '+VF;ctx.textAlign='center';ctx.textBaseline='top';ctx.fillStyle='rgba(255,255,255,.85)';if(L.labels[i])ctx.fillText(L.labels[i],x+bw/2,h/2+fs*.5);
      if(bp>.9){ctx.textBaseline='bottom';ctx.fillStyle='#fff';ctx.fillText(String(v),x+bw/2,h/2-bh-fs*.3)}
    });
  }
  ctx.restore();
}
function vParticles(ctx,L,tm,W,H,idx,theme){
  const pal=[theme.accent,'#f59e0b','#ec4899','#22d3ee','#a3e635'];
  for(let i=0;i<L.count;i++){
    const r1=vrand(i*3.1+idx),r2=vrand(i*5.7+idx*2),r3=vrand(i*7.3+idx*3);ctx.save();
    if(L.kind==='stars'){ctx.globalAlpha=.25+.75*Math.abs(Math.sin(tm*(.6+r3*2)+i));ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(r1*W,r2*H,(.6+r3*2)*H/720,0,Math.PI*2);ctx.fill()}
    else if(L.kind==='bubbles'){const y=H*(1-((tm*.05*(.5+r3)+r2)%1));ctx.globalAlpha=.28;ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(1,H*.0025);ctx.beginPath();ctx.arc(r1*W+Math.sin(tm+i)*W*.02,y,(4+r3*14)*H/720,0,Math.PI*2);ctx.stroke()}
    else if(L.kind==='snow'){const y=H*(((tm*.06*(.5+r3)+r2)%1));ctx.globalAlpha=.7;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(r1*W+Math.sin(tm*.8+i)*W*.02,y,(1.5+r3*3.5)*H/720,0,Math.PI*2);ctx.fill()}
    else{const y=H*(((tm*.12*(.6+r3)+r2)%1));ctx.translate(r1*W+Math.sin(tm+i)*W*.03,y);ctx.rotate(tm*(1+r3*3)+i);ctx.fillStyle=pal[i%pal.length];ctx.globalAlpha=.9;const s=(5+r3*8)*H/720;ctx.fillRect(-s/2,-s/4,s,s/2)}
    ctx.restore();
  }
}
function vScene(ctx,s,tm,W,H,theme){
  const sc=s.sc,bg=sc.bg||theme.bg,a=.6+tm*.04,r=Math.hypot(W,H)/2;
  const g=ctx.createLinearGradient(W/2-Math.cos(a)*r,H/2-Math.sin(a)*r,W/2+Math.cos(a)*r,H/2+Math.sin(a)*r);g.addColorStop(0,bg[0]);g.addColorStop(1,bg[1]);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  for(let k=0;k<2;k++){const ox=W*(.3+.4*k+.08*Math.sin(tm*.4+k*2)),oy=H*(.35+.3*k+.06*Math.cos(tm*.3+k)),rg=ctx.createRadialGradient(ox,oy,0,ox,oy,Math.max(W,H)*.55);rg.addColorStop(0,vRgba(theme.accent,.30));rg.addColorStop(1,vRgba(theme.accent,0));ctx.fillStyle=rg;ctx.fillRect(0,0,W,H)}
  sc.layers.forEach((L,i)=>{if(L.type==='particles')vParticles(ctx,L,tm,W,H,i,theme)});
  ctx.save();const k=1+.04*(tm/Math.max(s.dur,1));ctx.translate(W/2,H/2);ctx.scale(k,k);ctx.translate(-W/2,-H/2);
  sc.layers.forEach((L,i)=>{if(L.type!=='particles')vLayer(ctx,L,tm,W,H,i,theme)});ctx.restore();
  const vg=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.hypot(W,H)*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.42)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
}
function vCaption(ctx,text,W,H,alpha){
  const fs=H*(W<H?.034:.042);ctx.save();ctx.globalAlpha=vclamp(alpha,0,1);ctx.font='600 '+fs+'px '+VF;const lines=vWrap(ctx,text,W*.84),lh=fs*1.35,pad=fs*.55;
  const bw=Math.min(W*.9,Math.max(...lines.map(l=>ctx.measureText(l).width))+pad*2),bh=lines.length*lh+pad*.9,x=(W-bw)/2,y=H*.93-bh;
  ctx.fillStyle='rgba(0,0,0,.58)';vRR(ctx,x,y,bw,bh,fs*.5);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
  lines.forEach((l,i)=>ctx.fillText(l,W/2,y+pad*.45+lh*i+lh/2));ctx.restore();
}
function vRender(ctx,tl,tm,W,H,opts){
  const sc=tl.scenes;let i=sc.findIndex(s=>tm<s.start+s.dur);if(i<0)i=sc.length-1;
  const cur=sc[i],local=Math.max(0,tm-cur.start),T=.7;
  ctx.save();ctx.clearRect(0,0,W,H);
  if(i>0&&local<T){
    const prev=sc[i-1],p=E.inout(local/T),kind=cur.sc.transition;
    ctx.save();if(kind==='slide')ctx.translate(-p*W*.25,0);vScene(ctx,prev,prev.dur+local,W,H,tl.theme);ctx.restore();
    ctx.save();
    if(kind==='fade')ctx.globalAlpha=p;
    else if(kind==='slide')ctx.translate((1-p)*W,0);
    else if(kind==='zoom'){ctx.globalAlpha=p;const z=1.25-.25*p;ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-W/2,-H/2)}
    else if(kind==='wipe'){ctx.beginPath();ctx.rect(0,0,W*p,H);ctx.clip()}
    vScene(ctx,cur,local,W,H,tl.theme);ctx.restore();
  }else vScene(ctx,cur,local,W,H,tl.theme);
  if(!opts||opts.captions!==false){const c=cur.caps.find(c=>tm>=c.t0-.05&&tm<c.t1+.15);if(c)vCaption(ctx,c.text,W,H,(tm-c.t0+.05)/.25)}
  const dark=Math.max(vclamp(1-tm/.5,0,1),vclamp((tm-(tl.total-.9))/.9,0,1));
  if(dark>0){ctx.fillStyle='rgba(0,0,0,'+dark+')';ctx.fillRect(0,0,W,H)}
  ctx.restore();
}
function vCapsOf(sc,at,vd){
  const txt=(sc.caption||sc.narration||'').trim();if(!txt)return[];
  const parts=sc.caption?[txt]:txt.split(/(?<=[।.!?])\s+/).filter(Boolean);
  const tot=parts.reduce((a,p)=>a+p.length,0)||1;let acc=0;
  return parts.map(p=>{const a=acc/tot;acc+=p.length;return{text:p,t0:at+a*vd,t1:at+(acc/tot)*vd+(sc.caption?.4:0)}});
}
function vTimeline(sb,bufs){
  let t0=0;const scenes=[];
  sb.scenes.forEach((sc,i)=>{
    const has=!!(bufs&&bufs[i]),vd=has?bufs[i].duration:vEst(sc.narration),dur=Math.max(sc.duration||0,vd+1.1,3),voiceAt=t0+.45;
    scenes.push({sc,start:t0,dur,vd,voiceAt,has,caps:vCapsOf(sc,voiceAt,vd)});t0+=dur;
  });
  return{scenes,total:t0+.6,theme:sb.theme};
}
async function vFonts(){try{await Promise.race([Promise.all([document.fonts.load('700 40px "Hind Siliguri"'),document.fonts.load('400 40px "Hind Siliguri"')]),vsleep(2000)])}catch{}}
function vThumb(cv,sb){
  const[W,H]=ASPECTS[sb.aspect]||ASPECTS['16:9'];cv.width=W/2;cv.height=H/2;const ctx=cv.getContext('2d');
  const draw=()=>{const tl=vTimeline(sb,null),s=tl.scenes[0];ctx.save();ctx.scale(.5,.5);vRender(ctx,tl,Math.min(2.6,s.dur*.75),W,H,{captions:false});ctx.restore()};
  draw();try{document.fonts.ready.then(draw)}catch{}
}

/* ---------- music (generated live with WebAudio) ---------- */
const vm2f=m=>440*Math.pow(2,(m-69)/12);
const vNoise=(ac,sec)=>{const n=Math.floor(ac.sampleRate*sec),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return b};
const vImpulse=(ac,sec,decay)=>{const n=Math.floor(ac.sampleRate*sec),b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,decay)}return b};
const V_MUSIC={
  happy:{prog:[[48,0],[43,0],[45,1],[41,0]],step:.5,wave:'triangle',pad:'triangle',kick:[1,0,1,0],hat:true,clap:true},
  calm:{prog:[[48,0],[45,1],[41,0],[43,0]],step:1,wave:'sine',pad:'sine',kick:null,hat:false,clap:false,slow:true},
  epic:{prog:[[45,1],[41,0],[48,0],[43,0]],step:.5,wave:'sawtooth',pad:'sawtooth',kick:[1,0,0,0],hat:false,clap:false,low:true},
  tech:{prog:[[50,1],[46,0],[41,0],[48,0]],step:.25,wave:'square',pad:'sawtooth',kick:[1,1,1,1],hat:true,clap:true},
  emotional:{prog:[[45,1],[41,0],[48,0],[43,0]],step:1,wave:'triangle',pad:'sine',kick:null,hat:false,clap:false,slow:true}
};
function vMusic(ac,out,mood,bpm,t0,total){
  const cfg=V_MUSIC[mood];if(!cfg)return;
  const beat=60/bpm,bar=beat*4;
  const rev=ac.createConvolver();rev.buffer=vImpulse(ac,2.2,2.5);const wet=ac.createGain();wet.gain.value=.3;const dry=ac.createGain();dry.gain.value=.85;
  const bus=ac.createGain();bus.connect(dry);bus.connect(rev);rev.connect(wet);dry.connect(out);wet.connect(out);
  const noise=vNoise(ac,1);
  const osc=(type,f,t,dur,peak,dest,a)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+(a||.01));g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.05)};
  const kick=t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.0001,t+.32);o.connect(g);g.connect(out);o.start(t);o.stop(t+.35)};
  const nz=(t,type,f,dur,peak)=>{const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;fl.type=type;fl.frequency.value=f;g.gain.setValueAtTime(peak,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(g);g.connect(out);s.start(t);s.stop(t+dur+.02)};
  const nbar=Math.ceil(total/bar)+1;
  for(let b=0;b<nbar;b++){
    const tb=t0+b*bar;if(tb>t0+total)break;const[root,minor]=cfg.prog[b%cfg.prog.length],chord=[0,minor?3:4,7];
    const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=cfg.low?700:1100;lp.connect(bus);
    for(const iv of chord)for(const det of[-7,7]){const o=ac.createOscillator(),g=ac.createGain();o.type=cfg.pad;o.frequency.value=vm2f(root+12+iv);o.detune.value=det;g.gain.setValueAtTime(.0001,tb);g.gain.linearRampToValueAtTime(.032,tb+Math.min(1,bar*.3));g.gain.setValueAtTime(.032,tb+Math.max(.1,bar-.5));g.gain.linearRampToValueAtTime(.0001,tb+bar+.25);o.connect(g);g.connect(lp);o.start(tb);o.stop(tb+bar+.3)}
    if(cfg.slow)osc('sine',vm2f(root-12),tb,bar,.16,bus,.05);else for(let k=0;k<4;k++)osc('sine',vm2f(root-12),tb+k*beat,beat*.9,.16,bus,.02);
    const notes=[0,chord[1],7,12,12+chord[1],19],seq=[0,1,2,3,4,3,2,1],steps=Math.round(4/cfg.step);
    for(let s=0;s<steps;s++)osc(cfg.wave,vm2f(root+24+notes[seq[s%seq.length]]),tb+s*cfg.step*beat,cfg.step*beat*(cfg.step>=1?1.8:1.4),cfg.wave==='square'?.028:.055,bus,.006);
    if(cfg.kick)for(let k=0;k<4;k++)if(cfg.kick[k])kick(tb+k*beat);
    if(cfg.hat)for(let s=0;s<8;s++)nz(tb+s*beat/2,'highpass',7000,.05,s%2?.025:.045);
    if(cfg.clap)for(const k of[1,3])nz(tb+k*beat,'bandpass',1500,.12,.07);
  }
}
function vWhoosh(ac,out,t){
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=vNoise(ac,.8);f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(400,t);f.frequency.exponentialRampToValueAtTime(4000,t+.6);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.13,t+.25);g.gain.exponentialRampToValueAtTime(.0001,t+.7);s.connect(f);f.connect(g);g.connect(out);s.start(t);s.stop(t+.8);
}
function vAudio(ac,tl,sb,bufs,mediaDest){
  const master=ac.createGain(),comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);comp.connect(mediaDest);
  const t0=ac.currentTime+.4,base=.55,duck=.2;
  const musicG=ac.createGain();musicG.gain.value=base;musicG.connect(master);
  const mood=sb.music.mood;if(mood!=='off')vMusic(ac,musicG,mood,sb.music.bpm,t0,tl.total);
  const voiceG=ac.createGain();voiceG.gain.value=1.15;voiceG.connect(master);
  tl.scenes.forEach((s,i)=>{
    if(i>0)vWhoosh(ac,master,t0+s.start-.05);
    const b=bufs&&bufs[i];if(b){const src=ac.createBufferSource();src.buffer=b;src.connect(voiceG);src.start(t0+s.voiceAt);
      musicG.gain.setTargetAtTime(duck,t0+s.voiceAt-.15,.08);musicG.gain.setTargetAtTime(base,t0+s.voiceAt+b.duration+.15,.3)}
  });
  master.gain.setValueAtTime(1,t0);master.gain.setTargetAtTime(0,t0+tl.total-.9,.3);
  return t0;
}

/* ---------- voice (AI text-to-speech) ---------- */
const VC=new Map();
const VOICES=[
 {id:'f1',g:'female',name:{bn:'সুরাইয়া',en:'Suraiya'},gem:'Kore',oai:'nova'},
 {id:'f2',g:'female',name:{bn:'সালমা',en:'Salma'},gem:'Aoede',oai:'shimmer'},
 {id:'f3',g:'female',name:{bn:'নুসরাত',en:'Nusrat'},gem:'Leda',oai:'coral'},
 {id:'m1',g:'male',name:{bn:'রাফি',en:'Rafi'},gem:'Charon',oai:'onyx'},
 {id:'m2',g:'male',name:{bn:'তানভীর',en:'Tanvir'},gem:'Puck',oai:'echo'},
 {id:'m3',g:'male',name:{bn:'আরিফ',en:'Arif'},gem:'Fenrir',oai:'fable'}];
const voiceById=id=>VOICES.find(v=>v.id===id)||VOICES[0];
const prefVoice=()=>voiceById(ls.get('gs_voice','f1'));
const voiceOf=sb=>sb&&sb.voice&&sb.voice.id&&VOICES.some(v=>v.id===sb.voice.id)?voiceById(sb.voice.id):prefVoice();
const voiceLabel=v=>(v.g==='male'?'👨 ':'👩 ')+v.name[S.lang]+' — '+(S.lang==='bn'?(v.g==='male'?'পুরুষ':'নারী'):(v.g==='male'?'Male':'Female'));
const voiceOpts=()=>VOICES.map(v=>'<option value="'+v.id+'">'+esc(voiceLabel(v))+'</option>').join('');
function vPcm(ac,b64,rate){const bin=atob(b64),n=bin.length>>1,buf=ac.createBuffer(1,n,rate||24000),ch=buf.getChannelData(0);for(let i=0;i<n;i++){let v=bin.charCodeAt(2*i)|(bin.charCodeAt(2*i+1)<<8);if(v>=32768)v-=65536;ch[i]=v/32768}return buf}
const VTTS={
  async gemini(ac,text,vo){
    const model=ls.get('gs_tts_gemini','')||'gemini-3.8-flash-tts',voice=vo.gem;
    const body={contents:[{parts:[{text:'Say in a warm, clear, professional narrator voice: '+text}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{voice}}}};
    let d;
    for(let a=0;a<2;a++){try{d=await http('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':V.data.gemini},body:JSON.stringify(body)});break}catch(e){if(a===0&&/429|quota|rate/i.test(e.message)){await vsleep(9000);continue}throw e}}
    const part=d&&d.candidates&&d.candidates[0]&&d.candidates[0].content&&(d.candidates[0].content.parts||[]).find(p=>p.inlineData);
    if(!part)throw new Error('Gemini TTS: no audio returned');
    const bin=atob(part.inlineData.data),mt=part.inlineData.mimeType||'';
    if(/^RIFF/.test(bin.slice(0,4))||/wav|mpeg|mp3/i.test(mt)){const u=Uint8Array.from(bin,c=>c.charCodeAt(0));return await ac.decodeAudioData(u.buffer)}
    return vPcm(ac,part.inlineData.data,+((mt.match(/rate=(\d+)/)||[])[1])||24000);
  },
  async openai(ac,text,vo){
    const models=[ls.get('gs_tts_openai','')||'gpt-4o-mini-tts','tts-1'];let last='';
    for(const model of models){
      const body={model,voice:vo.oai,input:text,response_format:'mp3'};if(/mini-tts/.test(model))body.instructions='Speak as a warm, clear, professional narrator for an explainer video.';
      let r;try{r=await fetch('https://api.openai.com/v1/audio/speech',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+V.data.openai},body:JSON.stringify(body)})}catch{throw new Error(t('net'))}
      if(r.ok)return await ac.decodeAudioData(await r.arrayBuffer());
      const j=await r.json().catch(()=>({}));last=(j.error&&j.error.message)||('HTTP '+r.status);if(r.status===401||r.status===429)break;
    }
    throw new Error('OpenAI TTS: '+last);
  }
};
async function vVoices(sb,ac,onStatus){
  const bufs=new Array(sb.scenes.length).fill(null),order=['gemini','openai'].filter(p=>V.data&&V.data[p]);
  if(!order.length)return{bufs,mode:'browser',err:''};
  let used=null,err='',n=sb.scenes.length;
  for(let i=0;i<n;i++){
    const text=sb.scenes[i].narration.trim();if(!text)continue;onStatus(t('vVoiceN').replace('%1',i+1).replace('%2',n));
    for(const p of order){
      const vx=voiceOf(sb),key=p+'|'+vx.id+'|'+text;
      if(VC.has(key)){bufs[i]=VC.get(key);used=used||p;break}
      try{const b=await VTTS[p](ac,text,vx);VC.set(key,b);bufs[i]=b;used=used||p;break}catch(e){err=e.message}
    }
  }
  const missing=bufs.reduce((a,b,i)=>a+((!b&&sb.scenes[i].narration.trim())?1:0),0);
  return{bufs,mode:used||'browser',err,missing};
}

/* ---------- player / recorder ---------- */
const VR={token:0,ac:null,raf:0,rec:null,mode:null};
function vMime(){const c=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];return c.find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m))||''}
function vStatus(msg){const e=$('#vStatus');if(e)e.textContent=msg||''}
function vUi(){
  const run=VR.mode==='play'||VR.mode==='record';const p=$('#vPlay');if(!p)return;
  const paused=VR.ac&&VR.ac.state==='suspended';p.innerHTML=svg(run&&!paused?'pause':'play');
  $('#vDl').disabled=VR.mode==='record'||(VR.mode&&VR.mode.startsWith('prep'));p.disabled=VR.mode==='record'||(VR.mode&&VR.mode.startsWith('prep'));
}
function vStop(){
  VR.token++;cancelAnimationFrame(VR.raf);
  try{if(VR.rec&&VR.rec.state!=='inactive'){VR.rec.ondataavailable=null;VR.rec.onstop=null;VR.rec.stop()}}catch{}
  VR.rec=null;try{VR.ac&&VR.ac.close()}catch{}VR.ac=null;try{window.speechSynthesis&&speechSynthesis.cancel()}catch{}VR.mode=null;vUi();
}
async function vStart(record){
  const sb=S.cur&&S.cur.video;if(!sb)return;
  if(record&&!(window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream)){toast(t('vNoRec'));return}
  vStop();const token=VR.token,[W,H]=ASPECTS[sb.aspect]||ASPECTS['16:9'],cv=$('#vCanvas');cv.width=W;cv.height=H;const ctx=cv.getContext('2d');
  const AC=window.AudioContext||window.webkitAudioContext,ac=new AC();VR.ac=ac;try{await ac.resume()}catch{}
  VR.mode=record?'prep-record':'prep';vUi();vStatus(t('vPrep'));await vFonts();
  let vo;try{vo=await vVoices(sb,ac,m=>{if(VR.token===token)vStatus(m)})}catch(e){vo={bufs:[],mode:'browser',err:e.message}}
  if(VR.token!==token)return;
  vStatus(vo.mode==='browser'||vo.missing?t('vVoiceBrowser')+(vo.err?' — '+vo.err:''):t('vVoiceOk').replace('%1',vo.mode==='gemini'?'Gemini':'OpenAI'));
  const tl=vTimeline(sb,vo.bufs),mediaDest=ac.createMediaStreamDestination(),t0=vAudio(ac,tl,sb,vo.bufs,mediaDest);
  let rec=null;const chunks=[];let mime='';
  if(record){
    const stream=cv.captureStream(30);mediaDest.stream.getAudioTracks().forEach(tr=>stream.addTrack(tr));mime=vMime();
    rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:6e6,audioBitsPerSecond:192e3}:{});
    rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};rec.start(1000);VR.rec=rec;
  }
  VR.mode=record?'record':'play';vUi();
  const spoken=new Set();
  const finish=async()=>{
    cancelAnimationFrame(VR.raf);
    if(record&&rec){
      await new Promise(res=>{rec.onstop=res;try{rec.stop()}catch{res()}});
      const type=(rec.mimeType||mime||'video/webm').split(';')[0],blob=new Blob(chunks,{type}),ext=/mp4/.test(type)?'mp4':'webm';
      saveBlob(blob,slug(sb.title||S.cur.title)+'.'+ext);toast(t('vSaved'));
    }
    try{ac.close()}catch{}VR.ac=null;VR.rec=null;VR.mode=null;vUi();vStatus(record?t('vSaved'):'');
  };
  const frame=()=>{
    if(VR.token!==token)return;
    const now=ac.currentTime-t0,tm=Math.max(0,now);
    vRender(ctx,tl,tm,W,H,{captions:$('#vCaps').checked});
    $('#vFill').style.width=Math.min(100,tm/tl.total*100)+'%';$('#vTime').textContent=vFmt(tm)+' / '+vFmt(tl.total);
    if(record)vStatus(t('vRec').replace('%1',Math.min(99,Math.round(tm/tl.total*100))));
    if(vo.mode==='browser'&&!record)tl.scenes.forEach((s,i)=>{if(now>=s.voiceAt&&!spoken.has(i)&&s.sc.narration){spoken.add(i);try{const u=new SpeechSynthesisUtterance(s.sc.narration);u.lang=sb.lang==='en'?'en-US':'bn-BD';speechSynthesis.speak(u)}catch{}}});
    if(now>=tl.total){finish();return}
    VR.raf=requestAnimationFrame(frame);
  };
  VR.raf=requestAnimationFrame(frame);
}
function vOpen(record){
  const sb=S.cur&&S.cur.video;if(!sb)return;
  $('#vTitle').textContent=sb.title||S.cur.title;$('#vVoice').innerHTML=voiceOpts();$('#vVoice').value=voiceOf(sb).id;$('#vMood').value=sb.music.mood;
  $('#vp').classList.remove('hidden');vStart(!!record);
}
Object.assign(A,{
  playVideo:()=>vOpen(false),downloadVideo:()=>vOpen(true),
  vDownload:()=>vStart(true),vRestart:()=>vStart(false),
  vToggle:()=>{if(!VR.ac||VR.mode!=='play')return vStart(false);if(VR.ac.state==='running'){VR.ac.suspend();try{speechSynthesis.pause()}catch{}}else{VR.ac.resume();try{speechSynthesis.resume()}catch{}}setTimeout(vUi,50)},
  vClose:()=>{vStop();$('#vp').classList.add('hidden');vStatus('')},
  editScript:()=>{
    const sb=S.cur&&S.cur.video;if(!sb)return;
    $('#vsTitle').value=sb.title;
    $('#vsList').innerHTML=sb.scenes.map((s,i)=>'<label class="lbl" for="vsn'+i+'">'+esc(t('vSceneN'))+' '+(i+1)+'</label><textarea id="vsn'+i+'" class="f" data-sc="'+i+'" rows="3" maxlength="600">'+esc(s.narration)+'</textarea>').join('');
    $('#vs').classList.remove('hidden');
  },
  closeScript:()=>$('#vs').classList.add('hidden'),
  saveScript:()=>{
    const sb=S.cur&&S.cur.video;if(!sb)return;
    $$('#vsList textarea').forEach(ta=>{const s=sb.scenes[+ta.dataset.sc];if(s)s.narration=ta.value.slice(0,600)});
    sb.title=$('#vsTitle').value.trim().slice(0,120)||sb.title;if(S.cur.title===I18N.bn.defTitle||S.cur.title===I18N.en.defTitle)S.cur.title=sb.title;
    persist();renderMsgs();$('#vs').classList.add('hidden');toast(t('saved'));
  }
});
$('#vVoice').addEventListener('change',e=>{if(!S.cur||!S.cur.video)return;const vv=voiceById(e.target.value);S.cur.video.voice.id=vv.id;S.cur.video.voice.gender=vv.g;persist();vStart(false)});
$('#vMood').addEventListener('change',e=>{if(!S.cur||!S.cur.video)return;S.cur.video.music.mood=V_MOODS.includes(e.target.value)?e.target.value:'happy';persist();vStart(false)});

/* ================= start: no login, straight into the app ================= */
function enterApp(u){S.uid=u.uid;S.user=u;S.projects=[];try{S.projects=JSON.parse(ls.get(PK(),'[]'))||[]}catch{}S.projects.forEach(p=>{if(!p.files)p.files={};if(!p.messages)p.messages=[]});S.cur=null;V.key=V.data=null;V.ready=devRead().then(d=>{if(d&&S.uid===u.uid&&!V.data){V.data=d;try{renderVault();renderProvList()}catch{}}});refreshAll();if(!S.projects.length)idb('readonly',st=>st.get('proj_'+u.uid)).then(v=>{if(v&&S.uid===u.uid&&!S.projects.length){const a=JSON.parse(v);if(a&&a.length){S.projects=a;S.projects.forEach(p=>{if(!p.files)p.files={};if(!p.messages)p.messages=[]});ls.set(PK(),v);refreshAll()}}}).catch(()=>{})}
async function boot(){applyLang();renderMsgs();updActions();enterApp({uid:'guest',email:null})}
Object.assign(A,{
 previewVoice:()=>{const b=$('#voicePrev');b.classList.remove('on');speakAI(S.lang==='bn'?'আসসালামু আলাইকুম, আমি আপনার সহকারী। কীভাবে সাহায্য করতে পারি?':'Hello, I am your assistant. How can I help you today?',b)},
 editKeys:()=>{const k=$('#kNew');k.disabled=false;k.value='';$('#saveKeys').disabled=false;k.focus();kmsg(t('keyEdit'),true)},
 saveKeys:async()=>{const v=$('#kNew').value.trim();if(!v)return kmsg(t('keyEdit'),false);const id=detect(v);if(!id)return kmsg(t('unknownKey'),false);V.data[id]=v;await vaultWrite();$('#kNew').value='';$('#kNew').disabled=true;$('#saveKeys').disabled=true;renderProvList();kmsg(t('detected').replace('%1',PROVS[id].label)+' ✓',true);A.connect()},
 connect:async()=>{const typed=!$('#kNew').disabled&&$('#kNew').value.trim();let jobs;if(typed){const id=detect(typed);if(!id)return kmsg(t('unknownKey'),false);jobs=[[id,typed]]}else{jobs=PIDS.filter(i=>V.data[i]).map(i=>[i,V.data[i]])}if(!jobs.length){setStat(false);return kmsg(t('noKeyForEngine'),false)}kmsg('…',true);const res=await Promise.all(jobs.map(async([id,k])=>{try{await TEST[id](k,modelOf(id));return{id,ok:true}}catch(e){return{id,ok:false,m:e.message}}}));const good=res.filter(r=>r.ok),bad=res.filter(r=>!r.ok).map(r=>'✗ '+PROVS[r.id].label+': '+r.m).join(' | ');setStat(good.length>0);kmsg((good.length?t('serverOk')+' ('+good.map(r=>PROVS[r.id].label).join(', ')+')':'')+(good.length&&bad?' — ':'')+bad,good.length>0)},
 testKey:()=>A.connect(),
 openTab:()=>{if(!S.cur||!S.cur.verified)return;const u=URL.createObjectURL(new Blob([inlineAll(S.cur.files,false)],{type:'text/html;charset=utf-8'}));window.open(u,'_blank');setTimeout(()=>URL.revokeObjectURL(u),60000)}
});
document.addEventListener('keydown',e=>{const el=e.target.closest&&e.target.closest('[role=button][data-a]');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const f=A[el.dataset.a];if(f)f()}});
$('#voiceSel').addEventListener('change',e=>{ls.set('gs_voice',e.target.value);A.previewVoice()});
$('#engine').addEventListener('change',e=>ls.set('gs_engine2',e.target.value));
$('#provList').addEventListener('change',e=>{const m=e.target.dataset.model;if(m)ls.set('gs_m_'+m,e.target.value.trim())});
$('#provList').addEventListener('click',async e=>{const b=e.target.closest('[data-rmp]');if(!b)return;delete V.data[b.dataset.rmp];await vaultWrite();renderProvList()});
boot();
