// How to Ruin Your Life — Responsibly: landing script (shelf, book popups, exercises, FAQ)
const BOOKS = [
  {t:"How to Stop Making Memories and Start Liking Other People's", pain:"Phones, social media & doomscrolling — the #1 thing people say they want to quit.", real:"Reclaim ~2 hours a day with friction design: grayscale, notifications off, apps off the home screen, and one protected phone-free hour."},
  {t:"How to Stop Saving and Start Shopping Your Feelings Away, One Box at a Time", pain:"Cost-of-living anxiety — the worry that just being alive is unaffordable.", real:"A spending plan that survives real life: automate the essentials first, then spend the rest guilt-free."},
  {t:"How to Stop Budgeting and Start Splitting Every Burrito Into Four Easy Payments", pain:"Debt and overspending that people think about every single day.", real:"Kill high-interest debt with the avalanche method on autopilot — and a 48-hour rule for impulse buys."},
  {t:"How to Stop Eating and Start Feeding Your Feelings", pain:"Sugar and fast food — the top things Americans tried to cut in 2025.", real:"Spot emotional eating, then run three realistic food swaps that stick instead of a doomed all-or-nothing diet."},
  {t:"How to Stop Doing It Today and Start Leaving It to Your Heirs", pain:"Procrastination and lack of discipline — including 'I'll start Monday' forever.", real:"The 2-minute start plus commitment devices that beat willpower on your worst day."},
  {t:"How to Stop Coping and Start Drinking About It", pain:"Using alcohol to cope — a habit a third of people tried to cut back.", real:"Map your triggers, build better swaps, and use dry-curious tools — with a real off-ramp to support when it's more than a habit."},
  {t:"How to Stop Breathing and Start Vaping", pain:"Vaping and smoking — consistently the most-searched 'quit' goals.", real:"A realistic quit plan with nicotine tapering, replacement rituals, and when to get clinical help."},
  {t:"How to Stop Resting and Start Burning Out", pain:"Anxiety, stress and burnout — the quiet epidemic behind the hustle.", real:"Recovery as a skill: boundaries, a real off-switch for your nervous system, and permission to stop."},
  {t:"How to Stop Making Sense and Start Saying 'Um'", pain:"Communication — people searching 'how to be articulate' at record highs.", real:"Cut filler words, structure a point, and speak so people actually listen — with drills you can do alone."},
  {t:"How to Stop Saying No and Start Earning a Eulogy That Says \"Always Available\"", pain:"People-pleasing, over-committing and missing boundaries.", real:"Ready-made scripts to say no without the guilt spiral — and reclaim your calendar."},
  {t:"How to Stop Investing and Start Betting Your Rent on a Parlay", pain:"Sports betting sold as 'investing' — one of the loudest money habits of 2026.", real:"See the house edge for what it is, build a boring automatic savings habit instead, and know where to get real help when it has gone past a habit."},
  {t:"How to Stop Connecting and Start Texting 'u up?'", pain:"Dating and relationships — a top online frustration.", real:"Dating with intent: a profile that filters right, better first dates, and real conversation over breadcrumbing."},
  {t:"How to Stop Moving and Start Rotting (Comfortably)", pain:"Fitness, health and 'I'll get in shape someday.'", real:"The minimum effective dose of movement you'll actually keep — habit-stacked, not heroic."},
  {t:"How to Stop Sleeping and Start Scrolling Till 3 AM", pain:"Sleep lost to phones and 'bedtime procrastination.'", real:"A wind-down routine and a bedroom your brain trusts — so sleep stops being a negotiation."},
  {t:"How to Stop Focusing and Start Opening 40 Tabs", pain:"Shattered attention and the inability to focus longer than a reel.", real:"Deep-work blocks, single-tasking, and a tab/notification system that protects your attention."},
  {t:"How to Stop Upskilling and Start Asking AI to Write Your Farewell Email", pain:"Reskilling anxiety and the race to work with AI.", real:"Use AI as leverage, not a crutch — concrete workflows that make you faster without going soft."},
  {t:"How to Stop Adulting and Start Ghosting the IRS", pain:"Taxes, forms and life admin — 'entering the same numbers into different forms.'", real:"Tame taxes and life admin in one focused weekly block, with checklists so nothing ambushes you."},
  {t:"How to Stop Feeling and Start Exploding at Random", pain:"Emotional intelligence and self-regulation — a top in-demand skill.", real:"Name it to tame it: practical emotional regulation so feelings inform you instead of hijacking you."},
  {t:"How to Stop Trying and Start Quitting on Day 3", pain:"Learning a language / new skill and bailing by week two.", real:"Habits plus spaced repetition designed to survive the motivation cliff — small, daily, unskippable."},
  {t:"How to Stop Growing and Start Peaking in High School", pain:"Staying relevant — lifelong learning and critical thinking.", real:"Build a personal learning engine: a system to keep leveling up for decades, not cramming once."},
  {t:"How to Stop Talking to Humans and Start Getting Rejected by Robots at 3 A.M.", pain:"A frozen job market: ghost listings, bot rejections and application #400.", real:"Get past the robots by reaching real people: a short outreach routine you can repeat, and fewer, sharper applications instead of more of them."},
  {t:"How to Stop Making Plans and Start Protecting Your Peace From Everyone You Love", pain:"Cancelling plans to 'protect your peace', and feeling lonelier every week.", real:"Small, regular plans that survive a tired week, and words for saying what you need instead of disappearing."},
  {t:"How to Stop Calling Your Friends and Start Venting to a Chatbot at 2 A.M.", pain:"Swapping friends, and sometimes real support, for a chatbot that never sleeps.", real:"Use AI for what it's good at, keep people for what they're good at, and know when to reach a real professional."}
];

// Attention Pack (first series) — shown with a badge in the library.
const ATTENTION = {5:"Attention Pack", 1:"Attention Pack",
  2:"Money Pack", 3:"Money Pack", 16:"Career Pack", 21:"Career Pack", 10:"People Pack", 22:"People Pack"};

// Ready volumes (sampler written; on sale first) stay in colour. Every other volume is shown
// black-and-white with a "Soon..." stamp until it is released. Edit this list as volumes ship.
const READY = new Set([1, 2, 3, 5, 10, 16, 21, 22]);

const variants = ["v-ink","v-yellow","v-paper"];
const grid = document.getElementById('grid'), gridSoon = document.getElementById('grid-soon');
const PRERENDERED = grid.querySelector('.cover');
if (!PRERENDERED) BOOKS.forEach((b,i)=>{
  const no = String(i+1).padStart(2,'0');
  const v = variants[i%3];
  const triStroke = (v==='v-yellow'||v==='v-paper') ? '#15120d' : '#ffd60a';
  const el = document.createElement('a');
  el.href = '#book-'+no; el.dataset.i = i;
  const soon = !READY.has(i+1);
  el.className = 'cover '+v+(soon?' soon':'');
  el.setAttribute('aria-label',(soon?'Coming soon: ':'Open: ')+b.t);
  el.innerHTML = `
    <div class="spine"><span>RUIN&nbsp;RESPONSIBLY</span><span>No.${no}</span></div>
    <div>
      <div class="no">${no}</div>
      <div class="ttl${b.t.length>72?' xlong':b.t.length>52?' long':''}">${b.t.replace(/^How to /,'How to <br>')}</div>
    </div>
    <div class="foot">
      <svg class="mini-tri" viewBox="0 0 24 24" fill="none"><path d="M12 3L22 20H2L12 3Z" stroke="${triStroke}" stroke-width="2.4" stroke-linejoin="round"/></svg>
      <span>The anti-self-help series</span>
    </div>
    ${ATTENTION[i+1] ? `<div class="status">${ATTENTION[i+1]}</div>` : ''}
    ${soon ? `<div class="soon-tag" aria-hidden="true">Soon…</div>` : ''}
    <div class="open-hint">Flip it over ▸</div>`;
  (soon ? gridSoon : grid).appendChild(el);
});
document.querySelectorAll('.cover[data-i]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openModal(+el.dataset.i);}));
if (/^#book-\d+$/.test(location.hash)) { const k = parseInt(location.hash.slice(6),10)-1; history.replaceState(null,'',location.pathname+location.search+'#library'); if (BOOKS[k]) setTimeout(()=>openModal(k),0); }
document.getElementById('soon-count').textContent = gridSoon.children.length + ' more volumes';


// ---- Popup extras for ready volumes: the free sampler page + one hands-on exercise each.
// Sampler links are the draft pages for now; swap for the site URLs at launch.
const SAMPLER = {
  1:"https://claude.ai/artifact/5w1uu7NvsQjjQyoikAjz8T",
  5:"https://claude.ai/artifact/7u3ZS4Er5V3AMi3EwSLqrw",
  14:"https://claude.ai/artifact/GsywD6UafS6De72Qp133Ts",
  15:"https://claude.ai/artifact/6gp7Cv3UqbWwFrb3Kezxex"
};
const escH=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad2=n=>String(n).padStart(2,'0');
const nfmt=n=>n>=100?Math.round(n).toLocaleString('en-US'):(Math.round(n*10)/10).toLocaleString('en-US');
const clock12=m=>{m=((m%1440)+1440)%1440;const h=Math.floor(m/60),mm=Math.round(m%60);return ((h%12)||12)+':'+pad2(mm)+(h<12?' a.m.':' p.m.')};
let tryTimer=null;
function timerUI(box,mins,done){
  const total=mins*60;let left=total;
  box.insertAdjacentHTML('beforeend','<div class="clock" aria-live="off"></div><div class="bar"><i></i></div><div class="row"><button class="t go" type="button">Start</button><button class="t" type="button">Reset</button></div><p class="msg" aria-live="polite"></p>');
  const c=box.querySelector('.clock'),b=box.querySelector('.bar i'),[go,rs]=box.querySelectorAll('button.t'),msg=box.querySelector('.msg');
  const draw=()=>{c.textContent=Math.floor(left/60)+':'+pad2(Math.floor(left%60));b.style.width=(100*(total-left)/total)+'%'};
  const stop=()=>{clearInterval(tryTimer);tryTimer=null;go.textContent=left>0&&left<total?'Resume':'Start'};
  go.onclick=()=>{if(tryTimer){stop();return}if(left<=0)left=total;msg.textContent='';const end=Date.now()+left*1000;go.textContent='Pause';
    tryTimer=setInterval(()=>{left=Math.max(0,(end-Date.now())/1000);draw();if(left<=0){stop();go.textContent='Again';msg.textContent=done}},250)};
  rs.onclick=()=>{stop();left=total;msg.textContent='';draw()};draw();
}
const TRY = {
  // Vol. 01: what the feed really costs a year
  1(box){box.innerHTML='<div class="seg">Try it now · 30 seconds</div><h4>The scroll bill</h4><p class="lab">Your screen-time page has the real number. A guess works too.</p>'+
    '<label for="t1">Minutes a day on the feeds</label><input id="t1" inputmode="decimal" placeholder="e.g. 150" autocomplete="off"><div class="res" aria-live="polite"></div>';
    const i=box.querySelector('#t1'),r=box.querySelector('.res');
    i.oninput=()=>{let v=parseFloat(String(i.value).replace(',','.'));if(/h/i.test(i.value)&&!/m/i.test(i.value))v*=60;
      if(!(v>0)){r.innerHTML='';return}v=Math.min(v,1440);const yr=v*365/60,cut=Math.min(30,v/2),back=cut*365/60;
      r.innerHTML='<div><b>'+nfmt(yr)+' h</b>a year</div><div><b>'+nfmt(yr/16)+'</b>waking days a year</div><div><b>'+nfmt(back)+' h</b>back a year if you cut '+nfmt(cut)+' min a day</div>'}},
  // Vol. 05: shrink the task to its worst-day version, then do it for two minutes
  5(box){box.innerHTML='<div class="seg">Try it now · 2 minutes</div><h4>The worst-day version</h4><p class="lab">Picture yourself on a bad day: 4:40 p.m., phone at 4%, on the couch. Shrink the task until that person could still do it.</p>'+
    '<label for="t5a">The task you keep not doing</label><input id="t5a" placeholder="e.g. write the report" autocomplete="off">'+
    '<label for="t5b">The worst-day version</label><input id="t5b" placeholder="e.g. open the file and type the title" autocomplete="off"><p class="note" aria-live="polite"></p>';
    const a=box.querySelector('#t5a'),b=box.querySelector('#t5b'),n=box.querySelector('.note');
    const upd=()=>{n.innerHTML=b.value.trim()?'Your two minutes: <b>'+escH(b.value.trim())+'</b>. Press start and do only that. Stopping after it counts.':''};a.oninput=b.oninput=upd;
    timerUI(box,2,'Time. Stop here or keep going. Both count.')},
  // Vol. 14: work the night backwards from the alarm
  14(box){box.innerHTML='<div class="seg">Try it now · 20 seconds</div><h4>Your night, backwards</h4><p class="lab">Adults need 7 or more hours (AASM/SRS). Start from the alarm.</p>'+
    '<label for="t14a">Alarm goes off at</label><input id="t14a" type="time">'+
    '<label for="t14b">Sleep you\'re aiming for</label><select id="t14b"><option value="">pick one</option>'+['7','7.5','8','8.5','9'].map(h=>'<option value="'+h+'">'+h+' hours</option>').join('')+'</select><div class="res" aria-live="polite"></div>';
    const w=box.querySelector('#t14a'),h=box.querySelector('#t14b'),r=box.querySelector('.res');
    const upd=()=>{if(!w.value||!h.value){r.innerHTML='';return}const [H,M]=w.value.split(':').map(Number),lo=H*60+M-parseFloat(h.value)*60;
      r.innerHTML='<div><b>'+clock12(lo-480)+'</b>last coffee (our suggestion; earlier is better)</div><div><b>'+clock12(lo-60)+'</b>phone goes to its charger, out of reach</div><div><b>'+clock12(lo)+'</b>lights out</div>'};w.oninput=h.oninput=upd},
  // Vol. 15: one tab, ten minutes, and a parking lot for every "quick check" that shows up
  15(box){box.innerHTML='<div class="seg">Try it now · 10 minutes</div><h4>The one-tab sprint</h4><p class="lab">Close every tab you don\'t need for one task. When an urge to check something shows up, park it here instead of opening it.</p>'+
    '<label for="t15">Parking lot (one per line)</label><textarea id="t15" placeholder="check the group chat&#10;look up that actor"></textarea><p class="note" aria-live="polite"></p>';
    const t=box.querySelector('#t15'),n=box.querySelector('.note');
    t.oninput=()=>{const k=t.value.split('\n').filter(x=>x.trim()).length;n.textContent=k?k+(k===1?' switch':' switches')+' you didn\'t make. Each one would have cost you a restart.':''};
    timerUI(box,10,'Ten minutes, one tab. Now open the parking lot and deal with it in one go.')}
};
const modal = document.getElementById('modal');
function openModal(i){
  const b = BOOKS[i];
  document.getElementById('m-no').textContent = 'No. '+String(i+1).padStart(2,'0');
  document.getElementById('m-joke').textContent = b.t;
  document.getElementById('m-pain').textContent = b.pain;
  document.getElementById('m-real').innerHTML = (READY.has(i+1) ? '' : '<div class="m-soon">Soon… not released yet</div>') + b.real;
  const tryBox=document.getElementById('m-try'),cta=document.getElementById('m-cta');
  clearInterval(tryTimer);tryTimer=null;tryBox.innerHTML='';tryBox.className='';cta.innerHTML='';
  if(READY.has(i+1)){
    if(TRY[i+1]){tryBox.className='try';TRY[i+1](tryBox);}
    if(SAMPLER[i+1])cta.innerHTML='<a class="btn" href="'+SAMPLER[i+1]+'" target="_blank" rel="noopener">Read the free sampler →</a><span class="sub">6–9 min · free · no email</span>';
  }
  modal.classList.add('show');
  document.body.style.overflow='hidden';
}
function closeModal(){clearInterval(tryTimer);tryTimer=null;modal.classList.remove('show');document.body.style.overflow='';}
modal.querySelectorAll('[data-close]').forEach(e=>e.addEventListener('click',closeModal));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

// Email capture: until the real form endpoint is wired in, don't submit to a placeholder URL.
const capture = document.getElementById('capture');
capture.addEventListener('submit', e=>{
  if (capture.getAttribute('action').includes('{{')) {
    e.preventDefault();
    document.getElementById('capture-msg').textContent = 'Signup isn\'t connected yet (preview). Nothing was sent.';
  }
});
// Same for the pre-order button while {{LAVA_LINK}} is a placeholder.
document.querySelectorAll('[data-placeholder-link]').forEach(a=>{
  a.addEventListener('click', e=>{
    if (a.getAttribute('href').includes('{{')) { e.preventDefault(); alert('Pre-order link not connected yet (preview).'); }
  });
});

// FAQ
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click',()=>{
    const item=q.parentElement;
    const a=item.querySelector('.faq-a');
    const open=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(it=>{it.classList.remove('open');it.querySelector('.faq-a').style.maxHeight=null;});
    if(!open){item.classList.add('open');a.style.maxHeight=a.scrollHeight+'px';}
  });
});
