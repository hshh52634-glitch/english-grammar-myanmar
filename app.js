const LS={theme:'engmm.theme',read:'engmm.read',visits:'engmm.visits',settings:'engmm.settings',admin:'engmm.admin',quizBest:'engmm.quizBest'};
const state={theme:localStorage.getItem(LS.theme)||'light',read:JSON.parse(localStorage.getItem(LS.read)||'[]'),visits:+(localStorage.getItem(LS.visits)||0),settings:JSON.parse(localStorage.getItem(LS.settings)||'{}'),admin:sessionStorage.getItem(LS.admin)==='1',quizBest:+(localStorage.getItem(LS.quizBest)||0)};
state.visits++;localStorage.setItem(LS.visits,state.visits);
if(!state.settings.password)state.settings.password='eng12345';
const save=()=>{localStorage.setItem(LS.theme,state.theme);localStorage.setItem(LS.read,JSON.stringify(state.read));localStorage.setItem(LS.settings,JSON.stringify(state.settings));};
const applyTheme=()=>{document.documentElement.setAttribute('data-theme',state.theme);const b=document.getElementById('themeBtn');if(b)b.textContent=state.theme==='dark'?'☀️':'🌙';};
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function enhanceCode(){document.querySelectorAll('pre').forEach(pre=>{if(pre.dataset.enh)return;pre.dataset.enh='1';const btn=document.createElement('button');btn.className='copy-btn';btn.textContent='Copy';btn.onclick=e=>{e.stopPropagation();const code=pre.querySelector('code');const txt=code?code.textContent:pre.textContent;navigator.clipboard.writeText(txt).then(()=>{btn.textContent='✓';setTimeout(()=>btn.textContent='Copy',1300);});};pre.appendChild(btn);});}

const pageEl=document.getElementById('page'),titleEl=document.getElementById('topbarTitle');
const ROUTE_TITLES={menu:'ပင်မစာမျက်နှာ',lessons:'သင်ခန်းစာများ',test:'Grammar စမ်းသပ်ရန်',examples:'ဥပမာ Grammar များ',usage:'အသုံးချပုံများ',contact:'ဆက်သွယ်ရန်',websites:'Database Websites',about:'အကြောင်း',admin:'စီမံခန့်ခွဲမှု'};
function closeSidebar(){document.getElementById('sidebar').classList.remove('open');document.getElementById('overlay').classList.remove('show');}

function router(){
  const hash=location.hash.replace(/^#\/?/,'')||'menu';
  const[name,param]=hash.split('/');
  const route=name||'menu';
  document.querySelectorAll('.nav a').forEach(a=>{a.classList.toggle('active',a.dataset.route===route);});
  titleEl.textContent=ROUTE_TITLES[route]||'English Grammar မြန်မာ';
  closeSidebar();
  switch(route){
    case 'menu':renderMenu();break;
    case 'lessons':renderLessons();break;
    case 'lesson':renderLesson(param);break;
    case 'test':renderTest();break;
    case 'examples':renderExamples();break;
    case 'usage':renderUsage();break;
    case 'contact':renderContact();break;
    case 'websites':renderWebsites();break;
    case 'about':renderAbout();break;
    case 'admin':renderAdmin();break;
    default:renderMenu();
  }
  window.scrollTo({top:0,behavior:'instant'});
}

function renderMenu(){
  const pct=Math.round(state.read.length/LESSONS.length*100);
  const ann=state.settings.announcement?`<div class="note">📢 ${esc(state.settings.announcement)}</div>`:'';
  pageEl.innerHTML=`
    <div class="menu-hero">
      <h1>${esc(state.settings.title||'English Grammar မြန်မာ')}</h1>
      <p>အခြေခံမှ ကျွမ်းကျင်သည်အထိ — လွယ်ကူနားလည်စွာ သင်ယူပါ</p>
      <div class="progress-wrap">
        <div class="progress-bar"><i style="width:${pct}%"></i></div>
        <div class="progress-txt">သင်ခန်းစာ ${state.read.length}/${LESSONS.length} ပြီးမြောက် (${pct}%)</div>
      </div>
    </div>
    ${ann}
    <div class="grid grid-2">
      <a class="menu-card" href="#/lessons"><div class="mc-ico">📚</div><div><b>သင်ခန်းစာများ</b><small>အခြေခံမှ Master အထိ သင်ခန်းစာ ${LESSONS.length} ခု</small></div></a>
      <a class="menu-card" href="#/test"><div class="mc-ico">🎯</div><div><b>Grammar စမ်းသပ်ရန်</b><small>မေးခွန်း ${QUIZ_QUESTIONS.length} ခုဖြင့် အမှတ်တွက်ပါ</small></div></a>
      <a class="menu-card" href="#/examples"><div class="mc-ico">📝</div><div><b>ဥပမာ Grammar များ</b><small>ပုံသေနည်းနှင့် ဥပမာစာကြောင်းများ</small></div></a>
      <a class="menu-card" href="#/usage"><div class="mc-ico">🛠</div><div><b>အသုံးချပုံများ</b><small>နေ့စဉ်သုံး၊ Email၊ Interview</small></div></a>
      <a class="menu-card" href="#/websites"><div class="mc-ico">🌐</div><div><b>Database Websites</b><small>Grammar လေ့လာရန် ဝဘ်ဆိုက်များ</small></div></a>
      <a class="menu-card" href="#/contact"><div class="mc-ico">✉️</div><div><b>ဆက်သွယ်ရန်</b><small>အကြံပြုချက်/မေးခွန်းများ ပို့ရန်</small></div></a>
    </div>
    <h2>သင်ခန်းစာ အကျဉ်းချုပ်</h2>
    <div class="lesson-list">
      ${LESSONS.map(l=>`<a class="lesson-item ${state.read.includes(l.id)?'done':''}" href="#/lesson/${l.id}"><div class="lesson-num">${state.read.includes(l.id)?'✓':l.id}</div><div><b>${l.title}</b><small>${l.sub}</small></div><span class="arrow">›</span></a>`).join('')}
    </div>`;
  enhanceCode();
}

function renderLessons(){
  pageEl.innerHTML=`
    <h1>📚 သင်ခန်းစာများ</h1>
    <p class="lead">အင်္ဂလိပ်သဒ္ဒါကို အခြေခံမှ စတင်၍ အဆင့်ဆင့် လေ့လာနိုင်ပါသည်။</p>
    <div class="lesson-list">
      ${LESSONS.map(l=>`<a class="lesson-item ${state.read.includes(l.id)?'done':''}" href="#/lesson/${l.id}"><div class="lesson-num">${state.read.includes(l.id)?'✓':l.id}</div><div><b>${l.title}</b><small>${l.sub}</small></div><span class="arrow">›</span></a>`).join('')}
    </div>
    <div class="lesson-nav"><a class="btn primary" href="#/test">🎯 Grammar စမ်းသပ်ရန်</a></div>`;
}

function renderLesson(id){
  const lesson=LESSONS.find(l=>l.id===+id);
  if(!lesson){location.hash='#/lessons';return;}
  if(!state.read.includes(lesson.id)){state.read.push(lesson.id);save();}
  const prev=LESSONS.find(l=>l.id===lesson.id-1),next=LESSONS.find(l=>l.id===lesson.id+1);
  pageEl.innerHTML=`
    <div class="badge">သင်ခန်းစာ ${lesson.id} / ${LESSONS.length}</div>
    <h1 style="margin-top:10px">${lesson.title}</h1>
    <p class="lead">${lesson.sub}</p>
    <hr style="border:none;border-top:1px solid var(--border);margin:20px 0">
    ${lesson.body}
    <div class="lesson-nav">
      ${prev?`<a class="btn" href="#/lesson/${prev.id}">← ${prev.title}</a>`:'<span></span>'}
      ${next?`<a class="btn primary" href="#/lesson/${next.id}">${next.title} →</a>`:`<a class="btn primary" href="#/test">🎯 စမ်းသပ်ရန် →</a>`}
    </div>`;
  enhanceCode();
}

let quizState={idx:0,score:0,answered:false,finished:false};
function renderTest(){
  quizState={idx:0,score:0,answered:false,finished:false};
  drawQuiz();
}
function drawQuiz(){
  if(quizState.finished){
    const total=QUIZ_QUESTIONS.length;
    const pct=Math.round(quizState.score/total*100);
    if(quizState.score>state.quizBest){
      state.quizBest=quizState.score;localStorage.setItem(LS.quizBest,state.quizBest);
    }
    pageEl.innerHTML=`
      <h1>🎯 စမ်းသပ်မှု ရလဒ်</h1>
      <div class="quiz-card" style="text-align:center">
        <div style="font-size:42px;font-weight:800;color:var(--accent)">${quizState.score} / ${total}</div>
        <div style="font-size:18px;font-weight:600;margin:8px 0">${pct}%</div>
        <p class="lead">${pct>=80?'🌟 အလွန်ကောင်းပါတယ်!':pct>=50?'👍 ကောင်းပါတယ်၊ ဆက်ကြိုးစားပါ':'📚 သင်ခန်းစာများ ပြန်လေ့လာပါ'}</p>
        <div class="lesson-nav" style="justify-content:center">
          <button class="btn primary" onclick="renderTest()">🔄 ပြန်စမ်းရန်</button>
          <a class="btn" href="#/lessons">📚 သင်ခန်းစာများ</a>
        </div>
      </div>`;
    return;
  }
  const q=QUIZ_QUESTIONS[quizState.idx];
  const total=QUIZ_QUESTIONS.length;
  pageEl.innerHTML=`
    <h1>🎯 Grammar စမ်းသပ်ရန်</h1>
    <p class="lead">မေးခွန်း ${quizState.idx+1} / ${total} &nbsp;•&nbsp; အကောင်းဆုံးရမှတ် — ${state.quizBest}/${total}</p>
    <div class="quiz-card">
      <div class="quiz-q">${esc(q.q)}</div>
      <div id="opts">
        ${q.opts.map((o,i)=>`<button class="opt-btn" onclick="answerQuiz(${i})">${String.fromCharCode(65+i)}. ${esc(o)}</button>`).join('')}
      </div>
      <div id="quizFeedback" style="margin-top:12px"></div>
      <div id="quizNext" style="margin-top:14px"></div>
    </div>`;
}
window.answerQuiz=function(i){
  if(quizState.answered) return;
  quizState.answered=true;
  const q=QUIZ_QUESTIONS[quizState.idx];
  const btns=document.querySelectorAll('#opts .opt-btn');
  btns.forEach((b,idx)=>{
    if(idx===q.ans) b.classList.add('correct');
    if(idx===i && i!==q.ans) b.classList.add('wrong');
  });
  const ok=(i===q.ans);
  if(ok) quizState.score++;
  document.getElementById('quizFeedback').innerHTML=`<div class="msg ${ok?'ok':'err'}">${ok?'✅ မှန်ကန်ပါသည်!':'❌ မှားပါသည် — အဖြေမှန်: '+esc(q.opts[q.ans])}</div><div class="note" style="margin-top:10px">💡 ${esc(q.exp)}</div>`;
  const isLast=quizState.idx===QUIZ_QUESTIONS.length-1;
  document.getElementById('quizNext').innerHTML=`<button class="btn primary" onclick="nextQuiz()">${isLast?'📊 ရလဒ်ကြည့်ရန်':'နောက်မေးခွန်း →'}</button>`;
};
window.nextQuiz=function(){
  if(quizState.idx===QUIZ_QUESTIONS.length-1){quizState.finished=true;}
  else{quizState.idx++;quizState.answered=false;}
  drawQuiz();
};

function renderExamples(){
  pageEl.innerHTML=`
    <h1>📝 ဥပမာ Grammar များ</h1>
    <p class="lead">ပုံသေနည်းများနှင့် ဥပမာစာကြောင်းများ။ Copy နှိပ်ပြီး အသုံးပြုနိုင်ပါသည်။</p>
    ${EXAMPLES.map(g=>`
      <h2>${g.cat}</h2>
      ${g.items.map(it=>`
        <div class="card" style="margin-bottom:14px">
          <b style="font-size:14.5px">${esc(it.q)}</b>
          <div style="font-size:12.5px;color:var(--accent);margin:4px 0 8px">${esc(it.f)}</div>
          <pre style="margin-bottom:8px"><code>${esc(it.en)}</code></pre>
          <small style="color:var(--muted)">မြန်မာ — ${esc(it.my)}</small>
        </div>`).join('')}
    `).join('')}`;
  enhanceCode();
}

function renderUsage(){
  pageEl.innerHTML=`
    <h1>🛠 အသုံးချပုံများ</h1>
    <p class="lead">နေ့စဉ်ဘဝတွင် အင်္ဂလိပ်သဒ္ဒါကို လက်တွေ့မည်သို့ အသုံးချမည်ကို လေ့လာပါ။</p>
    ${USAGE_SECTIONS.map(sec=>`
      <h2>${sec.title}</h2>
      ${sec.items.map(it=>`
        <div class="card" style="margin-bottom:12px">
          <b style="font-size:14.5px">${esc(it.en)}</b>
          <small style="display:block;color:var(--muted);margin-top:4px">${esc(it.my)}</small>
        </div>`).join('')}
    `).join('')}`;
  enhanceCode();
}

function renderWebsites(){
  pageEl.innerHTML=`
    <h1>🌐 Database Websites</h1>
    <p class="lead">အင်္ဂလိပ်သဒ္ဒါနှင့် အဘိဓာန်လေ့လာရန် အသုံးဝင်သော ဝဘ်ဆိုက်များ။</p>
    <div class="grid grid-2">
      ${WEBSITES.map(w=>`<a class="site-card" href="${w.url}" target="_blank" rel="noopener"><div class="site-icon">${w.icon}</div><div><b>${w.name}</b><small>${w.desc}</small></div><span class="ext">↗</span></a>`).join('')}
    </div>`;
}

function renderContact(){
  const c=state.settings.contact||{};
  pageEl.innerHTML=`
    <h1>✉️ ဆက်သွယ်ရန်</h1>
    <p class="lead">အကြံပြုချက်၊ မေးခွန်းများ သို့မဟုတ် အမှားတွေ့ရှိပါက ဆက်သွယ်နိုင်ပါသည်။</p>
    <div class="card">
      <h2 style="margin-top:0">ဆက်သွယ်ရန် အချက်အလက်</h2>
      <p><b>📧 Email:</b> ${esc(c.email||'your-email@example.com')}</p>
      <p><b>📱 Telegram / Phone:</b> ${esc(c.phone||'+95 9 xxx xxx xxx')}</p>
      <p><b>🌐 Facebook / Page:</b> ${esc(c.fb||'https://facebook.com/yourpage')}</p>
      <p><b>💬 မှတ်ချက်:</b> ${esc(c.note||'အကြံပြုချက်များကို ကြိုဆိုပါသည်။')}</p>
    </div>
    <div class="note tip">💡 ဆက်သွယ်ရန် အချက်အလက်များကို Admin ထဲမှ ပြောင်းလဲနိုင်ပါသည်။</div>`;
}

function renderAbout(){
  pageEl.innerHTML=`
    <h1>ℹ️ အကြောင်း</h1>
    <p class="lead">English Grammar မြန်မာ စာအုပ်</p>
    <div class="card">
      <h2 style="margin-top:0">ဤ App အကြောင်း</h2>
      <p>ဤဝဘ်အက်ပ်သည် မြန်မာလူငယ်များ အင်္ဂလိပ်သဒ္ဒါကို အခြေခံမှ ကျွမ်းကျင်သည်အထိ လွယ်ကူစွာ လေ့လာနိုင်ရန် ဖန်တီးထားပါသည်။</p>
      <ul>
        <li>သင်ခန်းစာ ${LESSONS.length} ခု</li>
        <li>Grammar စမ်းသပ်မေးခွန်း ${QUIZ_QUESTIONS.length} ခု</li>
        <li>ဥပမာများနှင့် လက်တွေ့အသုံးချပုံများ</li>
        <li>Offline အသုံးပြုနိုင်ခြင်း (PWA)</li>
      </ul>
    </div>
    <h2>ဗားရှင်း</h2>
    <p><span class="badge">v1.0.0</span> English Grammar မြန်မာ</p>`;
}

function renderAdmin(){
  if(!state.admin){
    pageEl.innerHTML=`
      <h1>⚙️ စီမံခန့်ခွဲမှု</h1>
      <p class="lead">စီမံခန့်ခွဲသူ ဝင်ရောက်ရန် လိုအပ်ပါသည်။</p>
      <div class="card" style="max-width:420px">
        <div class="field"><label>စကားဝှက်</label><input type="password" class="admin-input" id="adminPass" placeholder="စကားဝှက်"></div>
        <button class="btn primary" id="adminLogin">ဝင်ရောက်ပါ</button>
        <div id="adminMsg" style="margin-top:12px"></div>
      </div>`;
    document.getElementById('adminLogin').onclick=()=>{
      const v=document.getElementById('adminPass').value;
      if(v===state.settings.password){state.admin=true;sessionStorage.setItem(LS.admin,'1');renderAdmin();}
      else{document.getElementById('adminMsg').innerHTML='<div class="msg err">❌ စကားဝှက် မှားနေပါသည်</div>';}
    };
    return;
  }
  const c=state.settings.contact||{};
  pageEl.innerHTML=`
    <h1>⚙️ စီမံခန့်ခွဲမှု</h1>
    <div class="stat-grid">
      <div class="stat"><b>${state.visits}</b><small>ဝင်ရောက်မှု</small></div>
      <div class="stat"><b>${state.read.length}</b><small>ပြီးမြောက်သင်ခန်းစာ</small></div>
      <div class="stat"><b>${state.quizBest}/${QUIZ_QUESTIONS.length}</b><small>စမ်းသပ်ရမှတ်</small></div>
      <div class="stat"><b>${Math.round(state.read.length/LESSONS.length*100)}%</b><small>တိုးတက်မှု</small></div>
    </div>
    <div class="card" style="margin-bottom:18px">
      <h2 style="margin-top:0">ဆိုက် ဆက်တင်များ</h2>
      <div class="field"><label>ဆိုက် ခေါင်းစဉ်</label><input class="admin-input" id="setTitle" value="${esc(state.settings.title||'English Grammar မြန်မာ')}"></div>
      <div class="field"><label>ကြေညာချက်</label><input class="admin-input" id="setAnnounce" value="${esc(state.settings.announcement||'')}" placeholder="ကြေညာချက်..."></div>
      <div class="field"><label>စကားဝှက် အသစ်</label><input class="admin-input" id="setPass" type="password" placeholder="မပြောင်းလိုပါက ဗလာထားပါ"></div>
      <div class="field"><label>Contact Email</label><input class="admin-input" id="setEmail" value="${esc(c.email||'')}" placeholder="email@example.com"></div>
      <div class="field"><label>Contact Phone / Telegram</label><input class="admin-input" id="setPhone" value="${esc(c.phone||'')}" placeholder="+95..."></div>
      <button class="btn primary" id="saveSettings">💾 သိမ်းဆည်းပါ</button>
      <div id="saveMsg" style="margin-top:10px"></div>
    </div>
    <div class="card">
      <h2 style="margin-top:0">ဒေတာ စီမံခန့်ခွဲမှု</h2>
      <div style="display:flex;gap:9px;flex-wrap:wrap">
        <button class="btn danger" id="resetProgress">🔄 တိုးတက်မှု ပြန်သတ်မှတ်</button>
        <button class="btn danger" id="resetAll">🗑 ဒေတာအားလုံး ရှင်းလင်း</button>
        <button class="btn" id="logoutAdmin">🚪 ထွက်ရန်</button>
      </div>
    </div>`;
  document.getElementById('saveSettings').onclick=()=>{
    const t=document.getElementById('setTitle').value.trim();
    const a=document.getElementById('setAnnounce').value.trim();
    const p=document.getElementById('setPass').value.trim();
    state.settings.title=t||'English Grammar မြန်မာ';
    state.settings.announcement=a;
    if(p) state.settings.password=p;
    state.settings.contact={email:document.getElementById('setEmail').value.trim(),phone:document.getElementById('setPhone').value.trim(),fb:(state.settings.contact&&state.settings.contact.fb)||''};
    save();
    document.getElementById('brandTitle').textContent=state.settings.title;
    document.getElementById('saveMsg').innerHTML='<div class="msg ok">✅ သိမ်းဆည်းပြီးပါပြီ'+(p?' (စကားဝှက် အသစ်ပြောင်းပြီး)':'')+'</div>';
    document.getElementById('setPass').value='';
  };
  document.getElementById('resetProgress').onclick=()=>{
    if(!confirm('တိုးတက်မှု ပြန်သတ်မှတ်မှာ သေချာပါသလား?')) return;
    state.read=[];state.quizBest=0;localStorage.setItem(LS.quizBest,0);save();renderAdmin();
  };
  document.getElementById('resetAll').onclick=()=>{
    if(!confirm('ဒေတာအားလုံး ရှင်းလင်းမှာ သေချာပါသလား?')) return;
    localStorage.clear();sessionStorage.clear();location.reload();
  };
  document.getElementById('logoutAdmin').onclick=()=>{
    state.admin=false;sessionStorage.removeItem(LS.admin);renderAdmin();
  };
}

function toggleTheme(){state.theme=state.theme==='dark'?'light':'dark';applyTheme();save();}
window.toggleTheme=toggleTheme;
window.renderTest=renderTest;
applyTheme();
if(state.settings.title)document.getElementById('brandTitle').textContent=state.settings.title;
document.getElementById('hamburger').onclick=()=>{document.getElementById('sidebar').classList.toggle('open');document.getElementById('overlay').classList.toggle('show');};
document.getElementById('overlay').onclick=closeSidebar;
document.getElementById('themeBtn').onclick=toggleTheme;
window.addEventListener('hashchange',router);
if(!location.hash)location.hash='#/menu';
router();
if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{});});}
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;const b=document.getElementById('installBtn');if(b)b.style.display='inline-flex';});
window.installApp=async()=>{if(!deferredPrompt){alert('Chrome menu (⋮) → "Install app" ကို နှိပ်ပါ');return;}deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;};
window.addEventListener('appinstalled',()=>{const b=document.getElementById('installBtn');if(b)b.style.display='none';});
