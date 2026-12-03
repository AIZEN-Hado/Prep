// App: state, rendering, routing and progress. Data lives in data.js.
{
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let S=store.get('infy5-state',{done:{},redo:{},custom:[]});
const save=()=>store.set('infy5-state',S);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// ---- render the five days ----
const ALL={};DAYS.forEach(d=>d.blocks.forEach(b=>b.probs.forEach(p=>{p.day=d.n;ALL[p.k]=p})));
const KIND={rest:'Rest',learn:'Learn',solve:'Solve',review:'Review',mock:'Mock test'};

function probHTML(p,hideHint){
  const done=S.done[p.k],rd=S.redo[p.k];
  return `<li class="pr${done?' done':''}" data-k="${p.k}"><div class="row">
  <label><input type="checkbox" data-act="done" ${done?'checked':''}><span class="nm"><a href="${p.url}" target="_blank" rel="noopener">${esc(p.label)}</a></span></label>
  <span class="tag ${p.d}">${{E:'Easy',M:'Medium',H:'Hard'}[p.d]}</span><span class="mins">${p.m} min</span>${p.bonus?'<span class="bonus">bonus</span>':''}
  <button type="button" class="rd${rd?' on':''}" data-act="redo" aria-pressed="${rd?'true':'false'}">↺ ${rd?'On redo':'Redo'}</button></div>
  <details><summary>${hideHint?'Hint (open only after the timer ends)':'Hint'}</summary><p>${esc(p.hint)}</p></details></li>`;
}

function dayHTML(d){
  const ps=d.blocks.flatMap(b=>b.probs);
  return `<h2>${esc(d.lab)} · ${esc(d.dl)}</h2><p style="margin:0 0 6px;font-weight:700">${esc(d.title)}</p>
  <div class="daybar"><span id="dp${d.n}">0 / ${ps.length}</span><div class="bar"><i id="db${d.n}"></i></div></div>
  <p class="goal">${esc(d.goal)}</p>
  <ol class="sched">${d.blocks.map((b,i)=>`<li class="blk" data-day="${d.n}" data-s="${b.s}" data-e="${b.e}">
   <div class="time">${b.s}<small>${b.s===b.e?'':'to '+b.e}</small></div>
   <div><span class="kind k-${b.type}">${KIND[b.type]}</span><h4>${b.title}</h4>
   ${b.steps.length?`<ul class="steps">${b.steps.map(s=>`<li>${s}</li>`).join('')}</ul>`:''}
   ${b.probs.length?`<ul class="probs">${b.probs.map(p=>probHTML(p,b.type==='mock')).join('')}</ul>`:''}
   </div></li>`).join('')}</ol>
  <p style="margin-top:22px">${d.n<DAYS.length?`<a class="btn" style="text-decoration:none;display:inline-flex;align-items:center" href="#day${d.n+1}">Next: ${esc(DAYS[d.n].lab)} →</a>`:`<a class="btn" style="text-decoration:none;display:inline-flex;align-items:center" href="#exam">Next: Exam day →</a>`}</p>`;
}

DAYS.forEach(d=>{document.getElementById('v-day'+d.n).innerHTML=dayHTML(d)});
// ---- overview table, code templates, copy buttons ----
document.getElementById('glance').innerHTML=DAYS.map(d=>{const ps=d.blocks.flatMap(b=>b.probs);const core=ps.filter(p=>!p.bonus).length;
 return `<tr><td><a href="#day${d.n}">${esc(d.lab)}</a></td><td>${esc(d.dl)}</td><td>${esc(d.topics)}</td><td>${core} core${ps.length>core?' + '+(ps.length-core)+' bonus':''}</td></tr>`}).join('')+
 '<tr><td><a href="#exam">Exam</a></td><td>Sun 6 Dec</td><td>Warm-up, cheat sheet, the 180-minute plan</td><td>—</td></tr>';

document.getElementById('tpl').innerHTML=TPL.map((t,i)=>`<div style="margin:14px 0"><b>${esc(t[0])}</b><pre><button type="button" class="cp" data-i="${i}">Copy</button><code id="code${i}"></code></pre></div>`).join('');
TPL.forEach((t,i)=>{document.getElementById('code'+i).textContent=t[1]});
document.addEventListener('click',e=>{
  const t=e.target.closest('button.cp');if(!t)return;
  const code=TPL[+t.dataset.i][1];
  try{navigator.clipboard.writeText(code).then(()=>{t.textContent='Copied';setTimeout(()=>t.textContent='Copy',1500)},()=>{t.textContent='Select & copy'})}catch(err){t.textContent='Select & copy'}
});
// ---- tabs and hash routing ----
const pad=n=>String(n).padStart(2,'0');
function todayKey(){const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
const tabs=[['plan','Plan',''],...DAYS.map(d=>['day'+d.n,d.lab,d.dl.slice(4)]),['exam','Exam','6 Dec'],['toolkit','Toolkit',''],['redo','Redo','']];
document.getElementById('tabs').innerHTML=tabs.map(t=>`<a href="#${t[0]}" data-v="${t[0]}">${t[1]}${t[2]?`<span class="d">${t[2]}</span>`:''}</a>`).join('');

function route(){
  let v=(location.hash||'').slice(1);
  if(!tabs.some(t=>t[0]===v)){const d=DAYS.find(x=>x.date===todayKey());v=location.hash?'plan':(d?'day'+d.n:(todayKey()==='2026-12-06'?'exam':'plan'))}
  document.querySelectorAll('section.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
  document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.v===v));
  const on=document.querySelector('#tabs a.on');if(on)on.scrollIntoView({block:'nearest',inline:'center'});
  if(v==='redo')renderRedo();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
// ---- progress ----
function refresh(){
  const all=Object.values(ALL);const solved=all.filter(p=>S.done[p.k]).length;
  document.getElementById('solved').textContent=solved+' / '+all.length;
  renderStrip();
  document.getElementById('redoN').textContent=Object.keys(S.redo).filter(k=>S.redo[k]).length+S.custom.length;
  DAYS.forEach(d=>{const ps=d.blocks.flatMap(b=>b.probs);const n=ps.filter(p=>S.done[p.k]).length;
    document.getElementById('dp'+d.n).textContent=n+' / '+ps.length+' solved';document.getElementById('db'+d.n).style.width=(100*n/ps.length)+'%'});
  document.querySelectorAll('.pr[data-k]').forEach(li=>{const k=li.dataset.k;li.classList.toggle('done',!!S.done[k]);
    const cb=li.querySelector('[data-act=done]');if(cb)cb.checked=!!S.done[k]});
  document.querySelectorAll('.pr[data-k] [data-act=redo]').forEach(b=>{const k=b.closest('[data-k]').dataset.k;
    b.classList.toggle('on',!!S.redo[k]);b.textContent='\u21ba '+(S.redo[k]?'On redo':'Redo');b.setAttribute('aria-pressed',S.redo[k]?'true':'false')});
}
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.act==='done'){const k=t.closest('[data-k]').dataset.k;S.done[k]=t.checked;save();refresh()}});
// ---- redo list ----
function renderRedo(){
  const items=Object.keys(S.redo).filter(k=>S.redo[k]&&ALL[k]).map(k=>ALL[k]);
  document.getElementById('redoList').innerHTML=items.length?items.map(p=>probHTML(p,false)).join(''):'<li class="empty">Nothing yet. Tap ↺ Redo on any problem you needed help with.</li>';
  document.getElementById('customList').innerHTML=S.custom.map((c,i)=>`<li class="pr"><div class="row"><span style="flex:1">${esc(c)}</span><button type="button" class="rd" data-del="${i}">Remove</button></div></li>`).join('');
}
document.addEventListener('click',e=>{
  const t=e.target.closest('button[data-act=redo]');if(!t)return;
  const k=t.closest('[data-k]').dataset.k;S.redo[k]=!S.redo[k];save();renderRedo();refresh();
});
document.addEventListener('click',e=>{
  const t=e.target.closest('button[data-del]');if(!t)return;
  S.custom.splice(+t.dataset.del,1);save();renderRedo();refresh();
});
document.getElementById('addForm').addEventListener('submit',e=>{e.preventDefault();const v=document.getElementById('addIn').value.trim();if(!v)return;S.custom.push(v);document.getElementById('addIn').value='';save();renderRedo();refresh()});
let armed=false;
document.getElementById('resetBtn').addEventListener('click',e=>{const m=document.getElementById('resetMsg');
  if(!armed){armed=true;e.target.textContent='Tap again to confirm';m.textContent='This clears every tick and your redo list.';setTimeout(()=>{armed=false;e.target.textContent='Clear all progress on this device';m.textContent=''},4000);return}
  S={done:{},redo:{},custom:[]};save();renderRedo();refresh();armed=false;e.target.textContent='Clear all progress on this device';m.textContent='Cleared.'});
// ---- five-day strip ----
function renderStrip(){
  const tk=todayKey();
  const items=DAYS.map(d=>{const ps=d.blocks.flatMap(b=>b.probs);const n=ps.filter(p=>S.done[p.k]).length;return {h:'#day'+d.n,l:d.lab,dt:d.dl.slice(4),pct:100*n/ps.length,today:d.date===tk}});
  items.push({h:'#exam',l:'Exam',dt:'6 Dec',pct:0,today:tk==='2026-12-06'});
  document.getElementById('strip').innerHTML=items.map(x=>`<a class="sd${x.today?' today':''}" href="${x.h}"><i><em style="width:${x.pct}%"></em></i><span class="sl">${x.l}</span><span class="sdate">${x.dt}</span></a>`).join('');
}
// ---- countdown and "now" highlight ----
function markNow(){
  const now=new Date(),hm=pad(now.getHours())+':'+pad(now.getMinutes());const tk=todayKey();
  document.querySelectorAll('.blk.now').forEach(x=>x.classList.remove('now'));
  const d=DAYS.find(x=>x.date===tk);if(d){document.querySelectorAll(`.blk[data-day="${d.n}"]`).forEach(b=>{if(hm>=b.dataset.s&&hm<b.dataset.e)b.classList.add('now')})}
  const exam=new Date(2026,11,6);const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const days=Math.round((exam-today)/864e5);
  document.getElementById('cd').textContent=days>0?days:days===0?'0':'✓';document.getElementById('cdl').textContent=days>1?'days to exam':days===1?'day to exam':days===0?'exam is today — good luck':'done';
}

renderRedo();refresh();markNow();route();setInterval(markNow,60000);
}
