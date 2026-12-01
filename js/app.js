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
  return `<h2>Day ${d.n} · ${esc(d.dl)}</h2><p style="margin:0 0 6px;font-weight:700">${esc(d.title)}</p>
  <div class="daybar"><span id="dp${d.n}">0 / ${ps.length}</span><div class="bar"><i id="db${d.n}"></i></div></div>
  <p class="goal">${esc(d.goal)}</p>
  <ol class="sched">${d.blocks.map((b,i)=>`<li class="blk" data-day="${d.n}" data-s="${b.s}" data-e="${b.e}">
   <div class="time">${b.s}<small>${b.s===b.e?'':'to '+b.e}</small></div>
   <div><span class="kind k-${b.type}">${KIND[b.type]}</span><h4>${b.title}</h4>
   ${b.steps.length?`<ul class="steps">${b.steps.map(s=>`<li>${s}</li>`).join('')}</ul>`:''}
   ${b.probs.length?`<ul class="probs">${b.probs.map(p=>probHTML(p,b.type==='mock')).join('')}</ul>`:''}
   </div></li>`).join('')}</ol>
  <p style="margin-top:22px">${d.n<5?`<a class="btn" style="text-decoration:none;display:inline-flex;align-items:center" href="#day${d.n+1}">Next: Day ${d.n+1} →</a>`:`<a class="btn" style="text-decoration:none;display:inline-flex;align-items:center" href="#exam">Next: Exam day →</a>`}</p>`;
}

DAYS.forEach(d=>{document.getElementById('v-day'+d.n).innerHTML=dayHTML(d)});
}
