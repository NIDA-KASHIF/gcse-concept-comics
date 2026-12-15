/* Concept Comics app: home → subject → lesson. Routes use the URL hash:
   #s-<subject>  subject page      #l-<lesson id>  lesson reader */
var S = {view:'home', subj:null, L:null, i:0, simple:false, ans:{}, q:''};
var P = load();
function load(){ try{ return JSON.parse(localStorage.getItem('cc-progress')||'{}') }catch(e){ return {} } }
function save(){ try{ localStorage.setItem('cc-progress', JSON.stringify(P)) }catch(e){} }
try{ S.simple = localStorage.getItem('cc-simple')==='1' }catch(e){}
var app = document.getElementById('app');

/* ---------- helpers ---------- */
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') }
function mk(s){
  return esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,function(m,a,b){
      var k=a.toLowerCase(); return '<button class="term" data-k="'+esc(k)+'" onclick="showTerm(this.dataset.k)">'+(b||a)+'</button>';
    });
}
function plain(s){ return s.replace(/\*\*/g,'').replace(/`/g,'').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,function(m,a,b){return b||a}) }
function subj(id){ return SUBJECTS.filter(function(s){return s.id===id})[0] }
function setTheme(sb){ var r=document.documentElement.style; r.setProperty('--accent', sb? sb.c : '#3a86ff'); r.setProperty('--tint', sb? sb.t : '#eaf2ff') }
function lessonList(sb){ var a=[]; sb.topics.forEach(function(t){ t.lessons.forEach(function(l){ a.push({id:l[0],title:l[1],emoji:l[2],topic:t}) }) }); return a }
function ready(sb){ return lessonList(sb).filter(function(l){return LESSONS[l.id]}) }
function countChecks(L){ return L.steps.filter(function(s){return s.k==='c'}).length }
function go(h){ if(location.hash.slice(1)===h) route(); else location.hash=h }

/* ---------- routing ---------- */
function route(){
  stopSpeech(); closeSheet();
  var h=location.hash.slice(1);
  if(h.indexOf('l-')===0 && LESSONS[h.slice(2)]){ openLesson(h.slice(2)); }
  else if(h.indexOf('s-')===0 && subj(h.slice(2))){ S.view='subject'; S.subj=subj(h.slice(2)); setTheme(S.subj); render(); }
  else { S.view='home'; S.subj=null; setTheme(null); render(); }
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', route);

/* ---------- home ---------- */
function home(){
  var total=0, avail=0, done=0;
  SUBJECTS.forEach(function(sb){ lessonList(sb).forEach(function(l){ total++; if(LESSONS[l.id]){avail++; if(P[l.id]&&P[l.id].done) done++} }) });
  var h='<div class="wrap"><section class="hero"><h1 class="bang">Hard GCSE ideas, <span>one panel at a time</span></h1>'+
    '<p>Comic lessons for Pearson Edexcel GCSE, ages 14–16. Pick a subject, read a panel, tap any word you don’t know, flip on <b>Simpler</b> if it feels heavy, and check yourself as you go.</p>'+
    '<p style="font-size:15px;opacity:.8">'+avail+' of '+total+' lessons ready · '+done+' completed on this device</p>'+
    '<div class="search"><input id="q" type="search" placeholder="Search lessons, e.g. binary, osmosis, Armada" value="'+esc(S.q)+'" oninput="S.q=this.value;showResults()" aria-label="Search lessons"></div>'+
    '<div class="results" id="results"></div></section><div class="grid">';
  SUBJECTS.forEach(function(sb){
    var all=lessonList(sb), r=all.filter(function(l){return LESSONS[l.id]}), d=r.filter(function(l){return P[l.id]&&P[l.id].done}).length;
    h+='<button class="card" onclick="go(\'s-'+sb.id+'\')"><div class="art" style="background:'+sb.t+'"><span class="tag" style="background:'+sb.c+';color:#fff">'+sb.code+'</span>'+sb.icon+'</div>'+
      '<div class="body"><h3>'+sb.name+'</h3><div class="meta">'+sb.topics.length+' topics · '+r.length+' of '+all.length+' lessons ready'+(d?' · '+d+' done':'')+'</div>'+
      '<div class="bar" aria-hidden="true"><i style="width:'+(r.length/all.length*100)+'%;background:'+sb.c+'"></i></div></div></button>';
  });
  h+='</div><h2 class="sec bang">How the comics are built</h2><div class="how">'+
    '<div><b>🧩 One idea per panel</b><p>No walls of text. Each panel teaches a single step, in a sensible order.</p></div>'+
    '<div><b>🪄 Simpler switch</b><p>Hard sentences have an easier version, one tap away.</p></div>'+
    '<div><b>✅ Checkpoints</b><p>Every wrong answer explains the mistake behind it, not just “wrong”.</p></div>'+
    '<div><b>🔤 Tap-to-define</b><p>Underlined key terms open a short, exam-ready definition.</p></div>'+
    '<div><b>🔊 Read aloud</b><p>Any panel can be read out, which helps weaker readers.</p></div>'+
    '<div><b>🃏 Flashcards</b><p>Each lesson ends with key-term cards for quick recall.</p></div>'+
    '</div></div><footer><div class="wrap">Concept Comics · designed and built by Nida Kashif · Follows the Pearson Edexcel GCSE (9–1) specifications. Not endorsed by Pearson; always check details with your teacher and the official specification.</div></footer>';
  app.innerHTML=h; showResults();
}
function showResults(){
  var box=document.getElementById('results'); if(!box) return;
  var q=S.q.trim().toLowerCase(); if(q.length<2){ box.innerHTML=''; return }
  var hits=[];
  SUBJECTS.forEach(function(sb){ lessonList(sb).forEach(function(l){
    var L=LESSONS[l.id], hay=(l.title+' '+l.topic.title+' '+(L?Object.keys(L.terms).join(' '):'')).toLowerCase();
    if(hay.indexOf(q)>-1) hits.push({l:l,sb:sb,ok:!!L});
  }) });
  box.innerHTML = hits.length? '<div class="topic" style="margin:8px 0">'+hits.slice(0,12).map(function(x){ return rowHTML(x.l, x.sb) }).join('')+'</div>' : '<p>No lessons match “'+esc(S.q)+'”.</p>';
}
function rowHTML(l, sb){
  var L=LESSONS[l.id], p=P[l.id]||{};
  var st = !L? '<span class="st soon">Coming soon</span>' : p.done? '<span class="st done">✓ '+p.best+'/'+countChecks(L)+'</span>' : p.i>0? '<span class="st go">Continue</span>' : '<span class="st go">Start</span>';
  return '<button class="lrow" '+(L?'onclick="go(\'l-'+l.id+'\')"':'disabled')+'><span class="e">'+l.emoji+'</span><span class="t">'+esc(l.title)+
    '<small>'+(sb?sb.name+' · ':'')+'Topic '+l.topic.n+(L?' · ~'+L.mins+' min':'')+'</small></span>'+st+'</button>';
}

/* ---------- subject page ---------- */
function subject(){
  var sb=S.subj, r=ready(sb).length, all=lessonList(sb).length;
  var h='<div class="wrap"><div class="rbar"><button class="ghost" onclick="go(\'\')">← All subjects</button></div>'+
    '<div class="shead"><div class="big" style="background:'+sb.t+'">'+sb.icon+'</div><div><h1 class="bang">'+sb.name+'</h1>'+
    '<p>Pearson Edexcel GCSE (9–1) · '+sb.code+' · '+r+' of '+all+' lessons ready</p></div></div>'+
    '<div class="papers">'+sb.papers.map(function(p){return '<span>'+p+'</span>'}).join('')+'</div>'+
    (sb.note?'<div class="note">ℹ️ '+sb.note+'</div>':'');
  sb.topics.forEach(function(t){
    var rr=t.lessons.filter(function(l){return LESSONS[l[0]]}).length;
    h+='<section class="topic"><div class="th"><span class="n">'+t.n+'</span><h3>'+t.title+'</h3><small>'+rr+'/'+t.lessons.length+'</small></div>'+
      t.lessons.map(function(l){ return rowHTML({id:l[0],title:l[1],emoji:l[2],topic:t}) }).join('')+'</section>';
  });
  app.innerHTML=h+'<div style="height:30px"></div></div>';
}

/* ---------- reader ---------- */
function openLesson(id){
  var L=LESSONS[id]; S.L=L; S.subj=subj(L.subject); S.view='lesson'; S.ans={};
  var p=P[id]||{}; S.i=(p.i && !p.done && p.i<L.steps.length)? p.i : 0;
  setTheme(S.subj); render();
}
function reader(){
  var L=S.L, n=L.steps.length, st=L.steps[S.i];
  var h='<div class="wrap"><div class="rbar"><button class="ghost" onclick="go(\'s-'+L.subject+'\')" aria-label="Back to topics">← '+S.subj.name+'</button>'+
    '<div class="title">'+L.emoji+' '+esc(L.title)+'</div>'+
    '<button class="switch" role="switch" aria-checked="'+S.simple+'" onclick="toggleSimple()"><span class="knob"></span>Simpler</button>'+
    '<button class="ghost" onclick="openDesign(\''+L.id+'\')" title="Design notes" aria-label="Design notes">🛠</button></div>'+
    '<div class="prog" aria-hidden="true"><i style="width:'+((S.i+1)/n*100)+'%"></i></div><div class="stage">';
  h += st.k==='p'? panelHTML(st) : st.k==='c'? checkHTML(st) : recapHTML(st);
  h+='</div></div><nav class="nav"><div class="wrap">'+
    '<button class="btn" onclick="prev()" '+(S.i===0?'disabled':'')+'>← Back</button>'+
    '<button class="btn yel sm" onclick="speak()">🔊 Read</button>'+
    '<span class="count">'+(S.i+1)+' / '+n+'</span>'+
    '<button class="btn pri" onclick="next()" '+(canNext()?'':'disabled')+'>'+(S.i===n-1?'Finish 🎉':'Next →')+'</button></div></nav>';
  app.innerHTML=h;
}
function canNext(){ var st=S.L.steps[S.i]; if(st.k!=='c') return true; var a=S.ans[S.i]; return !!(a&&a.solved) }
function txt(line){ return (S.simple && line.s)? line.s : line.t }
function panelHTML(st){
  var h='<div class="panel"><div class="cap">'+mk(st.cap)+'</div>'+(st.vis?'<div class="visual">'+visHTML(st.vis)+'</div>':'')+'<div class="bubbles">';
  st.lines.forEach(function(l){
    h+='<div class="line '+l.w+'"><div><div class="av">'+AV[l.w]+'</div><div class="who">'+NAMES[l.w]+'</div></div><div class="bub">'+mk(txt(l))+'</div></div>';
  });
  return h+'</div>'+(st.tip?'<div class="tip">💡 <b>Exam tip:</b> '+mk(st.tip)+'</div>':'')+'</div>';
}
function visHTML(v){
  var t=v.t;
  if(t==='emoji') return '<div class="emoji" aria-hidden="true">'+v.v+'</div>';
  if(t==='cards') return '<div class="cards">'+v.items.map(function(c){return '<div class="mini"><div class="i" aria-hidden="true">'+c[0]+'</div><b>'+mk(c[1])+'</b><span>'+mk(c[2])+'</span></div>'}).join('')+'</div>';
  if(t==='eq') return '<div><div class="eq">'+v.l.map(function(x){return '<span class="c">'+x+'</span>'}).join('<span>+</span>')+
    '<span class="arr"><span>'+(v.over||'')+'</span><b>'+(v.arrow||'→')+'</b></span>'+v.r.map(function(x){return '<span class="c">'+x+'</span>'}).join('<span>+</span>')+'</div>'+(v.sub?'<div class="eqsub">'+v.sub+'</div>':'')+'</div>';
  if(t==='bin'){
    var cols=v.cols||[128,64,32,16,8,4,2,1], bits=v.bits.split(''), used=[];
    var h='<div><table class="bin" aria-label="Binary place values"><tr>'+cols.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr><tr>'+
      bits.map(function(b,i){ if(b==='1') used.push(cols[i]); return '<td class="'+(b==='1'?'on':'')+'">'+b+'</td>'}).join('')+'</tr></table>';
    if(v.sum){ var s=used.reduce(function(a,b){return a+b},0); h+='<div class="binsum">'+used.join(' + ').replace(/\+ -/g,'− ')+' = '+s+'</div>' }
    return h+(v.note?'<div class="binsum" style="font-weight:700;font-size:14px">'+mk(v.note)+'</div>':'')+'</div>';
  }
  if(t==='add'){
    var d=function(x){ return parseInt(x,2) };
    return '<div class="add" aria-label="Binary addition"><div class="carry">&nbsp;&nbsp;'+v.carry.split('').map(function(c){return c==='1'?'1':'&nbsp;'}).join('')+' <small>← carries</small></div>'+
      '<div>&nbsp;&nbsp;'+v.a+' <small>('+d(v.a)+')</small></div><div>+&nbsp;'+v.b+' <small>('+d(v.b)+')</small></div>'+
      '<div class="res">'+(v.ovf?'<span class="ovf">1</span>':'&nbsp;')+'&nbsp;'+v.c+' <small>'+(v.ovf?'(overflow!)':'('+d(v.c)+')')+'</small></div></div>';
  }
  if(t==='tl') return '<ul class="tl">'+v.items.map(function(x){return '<li><span class="d">'+mk(x[0])+'</span><span class="t">'+mk(x[1])+'</span></li>'}).join('')+'</ul>';
  if(t==='svg') return '<div class="svgv">'+SVG[v.v]+'</div>';
  if(t==='code'){
    var hl=v.hl||[];
    var lines=v.v.split('\n').map(function(ln,i){ var e=esc(ln).replace(/(#.*)$/,'<span class="cm">$1</span>'); return hl.indexOf(i+1)>-1? '<span class="hl">'+e+'</span>' : e });
    return '<div style="width:100%"><pre class="codev" aria-label="Code">'+lines.join('\n')+'</pre>'+(v.out!==undefined?'<pre class="outv"><b>OUTPUT</b>'+esc(v.out)+'</pre>':'')+'</div>';
  }
  if(t==='table') return '<div style="overflow-x:auto;max-width:100%"><table class="tbl">'+(v.head?'<tr>'+v.head.map(function(x){return '<th>'+mk(x)+'</th>'}).join('')+'</tr>':'')+
    v.rows.map(function(r){return '<tr>'+r.map(function(x){return '<td'+(v.center?' class="c"':'')+'>'+mk(String(x))+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>';
  if(t==='arr') return '<div class="arrs">'+v.rows.map(function(r){
    return '<div class="arow"><span class="cells">'+r.c.map(function(x,i){
      if(x==='|') return '<span class="gap"></span>';
      var cls=(r.h&&r.h.indexOf(i)>-1)?'h':(r.o&&r.o.indexOf(i)>-1)?'o':(r.x&&r.x.indexOf(i)>-1)?'x':'';
      return '<span class="'+cls+'">'+x+'</span>' }).join('')+'</span>'+(r.n?'<small>'+mk(r.n)+'</small>':'')+'</div>' }).join('')+'</div>';
  if(t==='flow') return '<div class="flow">'+v.items.map(function(x,i){
    var shape=x[0], label=mk(x[1]);
    var box = shape==='io'? '<div class="fs io"><span>'+label+'</span></div>' : '<div class="fs '+shape+'">'+label+'</div>';
    return (i?'<div class="ar">↓'+(x[2]?' <span class="br">'+x[2]+'</span>':'')+'</div>':'')+box }).join('')+'</div>';
  return '';
}
function checkHTML(st){
  var a=S.ans[S.i]||{picked:[]};
  var h='<div class="check"><span class="lbl">Checkpoint</span><h3>'+mk(st.q)+'</h3>';
  st.o.forEach(function(o,j){
    var picked=a.picked.indexOf(j)>-1, cls=picked?(o[1]?'right':'wrong'):'';
    h+='<button class="opt '+cls+'" onclick="pick('+j+')" '+(a.solved||picked?'disabled':'')+'>'+mk(o[0])+'</button>';
  });
  h+='<div aria-live="polite">';
  if(a.picked.length){ var last=st.o[a.picked[a.picked.length-1]]; h+='<div class="fb '+(last[1]?'ok':'no')+'">'+(last[1]?'✅ ':'❌ ')+mk(last[2])+(last[1]?'':' Try again.')+'</div>' }
  return h+'</div></div>';
}
function pick(j){
  var st=S.L.steps[S.i], a=S.ans[S.i]||(S.ans[S.i]={picked:[]});
  a.picked.push(j); if(st.o[j][1]){ a.solved=true; if(a.picked.length===1) a.first=true }
  render();
}
function recapHTML(st){
  return '<div class="panel recap"><div class="cap">📌 Remember this</div><div style="padding:14px 16px"><ul>'+
    st.points.map(function(p){return '<li>'+mk(p)+'</li>'}).join('')+'</ul></div>'+
    (st.tip?'<div class="tip">💡 <b>Exam tip:</b> '+mk(st.tip)+'</div>':'')+'</div>';
}
function next(){
  if(!canNext()) return; stopSpeech();
  if(S.i===S.L.steps.length-1){ finish(); return }
  S.i++; P[S.L.id]=Object.assign({},P[S.L.id],{i:S.i}); save(); render(); window.scrollTo(0,0);
}
function prev(){ if(S.i>0){ stopSpeech(); S.i--; render(); window.scrollTo(0,0) } }
function toggleSimple(){ S.simple=!S.simple; try{localStorage.setItem('cc-simple',S.simple?'1':'0')}catch(e){} render() }

/* ---------- end ---------- */
function finish(){
  var L=S.L, total=countChecks(L), score=0;
  L.steps.forEach(function(s,i){ if(s.k==='c' && S.ans[i] && S.ans[i].first) score++ });
  var old=P[L.id]||{}; P[L.id]={done:true,i:0,best:Math.max(score,old.best||0)}; save();
  S.view='end'; S.score=score; S.total=total; render(); window.scrollTo(0,0);
}
function nextLesson(L){
  var list=ready(subj(L.subject)), i=list.map(function(x){return x.id}).indexOf(L.id);
  return list[i+1]||null;
}
function end(){
  var L=S.L, nx=nextLesson(L);
  var msg = S.score===S.total? 'Perfect! Every checkpoint right first time.' : (S.score>=S.total-1? 'Nice work! Have another look at the one you missed.' : 'Good effort. Read it once more and the ideas will stick.');
  var h='<div class="wrap"><div class="endbox"><div style="font-size:60px">🎉</div><h1 class="bang">Lesson complete!</h1>'+
    '<div class="score">'+S.score+' / '+S.total+' first try</div><p>'+msg+'</p></div>'+
    '<h2 class="sec bang">Flashcards: tap to flip</h2><div class="flash">';
  Object.keys(L.terms).forEach(function(k){
    h+='<button class="fc" onclick="this.classList.toggle(\'flip\')"><div class="in"><div class="f">'+esc(k)+'</div><div class="bk">'+esc(L.terms[k])+'</div></div></button>';
  });
  h+='</div><div class="endrow"><button class="btn" onclick="openLesson(\''+L.id+'\')">↺ Read again</button>'+
    '<button class="btn" onclick="go(\'s-'+L.subject+'\')">All '+S.subj.name+' topics</button>'+
    (nx?'<button class="btn pri" onclick="go(\'l-'+nx.id+'\')">Next: '+esc(nx.title)+' →</button>':'')+'</div></div>';
  app.innerHTML=h;
}

/* ---------- sheets ---------- */
function openSheet(html){ var sc=document.getElementById('scrim'); document.getElementById('sheet').innerHTML=html; sc.hidden=false; var b=sc.querySelector('.x'); if(b) b.focus() }
function closeSheet(){ document.getElementById('scrim').hidden=true }
function showTerm(k){
  var d=(S.L && S.L.terms[k]) || findTerm(k) || 'Definition coming soon.';
  openSheet('<button class="btn sm x" onclick="closeSheet()">Close</button><h3 class="bang" style="text-transform:capitalize">'+esc(k)+'</h3><p style="font-size:18px">'+esc(d)+'</p>');
}
function findTerm(k){ for(var id in LESSONS){ if(LESSONS[id].terms[k]) return LESSONS[id].terms[k] } }
function openDesign(id){
  var L=LESSONS[id], d=L.design||{}, li=function(a){return '<ul>'+a.map(function(x){return '<li>'+mk(x)+'</li>'}).join('')+'</ul>'};
  openSheet('<button class="btn sm x" onclick="closeSheet()">Close</button><h3 class="bang">🛠 Design notes</h3><p><b>'+esc(L.title)+'</b><br><small>'+subj(L.subject).name+' '+subj(L.subject).code+' · '+esc(L.spec)+'</small></p>'+
    (d.obj?'<h4>Learning objective</h4><p>'+mk(d.obj)+'</p>':'')+(d.prior?'<h4>Prior knowledge assumed</h4><p>'+mk(d.prior)+'</p>':'')+
    (d.seq?'<h4>Why this order?</h4><p>'+mk(d.seq)+'</p>':'')+(d.mis?'<h4>Misconceptions targeted</h4>'+li(d.mis):'')+(d.dec?'<h4>Design decisions</h4>'+li(d.dec):'')+
    '<h4>Quality review checklist</h4><ul class="ok-list">'+CHECKLIST.map(function(c){return '<li><b>'+c[0]+'</b> '+c[1]+'</li>'}).join('')+'</ul>');
}
function openAbout(){
  openSheet('<button class="btn sm x" onclick="closeSheet()">Close</button><h3 class="bang">How it works</h3>'+
    '<p>Each lesson is a short comic. <b>Zara</b> asks the questions real students ask; <b>Kip</b> the robot explains.</p>'+
    '<ul><li>Choose a subject, then a topic, then a lesson.</li><li>Use <b>Next</b> / <b>Back</b>, swipe, or the ← → keys.</li>'+
    '<li>Tap <span style="border-bottom:2px dashed #3a86ff;font-weight:800">underlined words</span> for a definition.</li>'+
    '<li>Turn on <b>Simpler</b> for easier wording, or press <b>🔊 Read</b> to hear a panel.</li>'+
    '<li>Answer each checkpoint to move on. Progress is saved on this device.</li></ul>'+
    '<h4>Quality checklist used for every panel</h4><ul class="ok-list">'+CHECKLIST.map(function(c){return '<li><b>'+c[0]+'</b> '+c[1]+'</li>'}).join('')+'</ul>');
}

/* ---------- read aloud ---------- */
function stopSpeech(){ try{ window.speechSynthesis && speechSynthesis.cancel() }catch(e){} }
function speak(){
  if(!('speechSynthesis' in window)){ openSheet('<button class="btn sm x" onclick="closeSheet()">Close</button><p>Read aloud isn’t supported in this browser.</p>'); return }
  if(speechSynthesis.speaking){ stopSpeech(); return }
  var st=S.L.steps[S.i], parts=[];
  if(st.k==='p'){ parts.push(plain(st.cap)); st.lines.forEach(function(l){ parts.push(NAMES[l.w]+' says: '+plain(txt(l))) }); if(st.tip) parts.push('Exam tip: '+plain(st.tip)) }
  else if(st.k==='c'){ parts.push(plain(st.q)); st.o.forEach(function(o,i){ parts.push('Option '+(i+1)+': '+plain(o[0])) }) }
  else { parts.push('Remember this.'); st.points.forEach(function(p){parts.push(plain(p))}); if(st.tip) parts.push('Exam tip: '+plain(st.tip)) }
  var u=new SpeechSynthesisUtterance(parts.join('. ')); u.lang='en-GB'; u.rate=0.95; speechSynthesis.speak(u);
}

/* ---------- input ---------- */
document.addEventListener('keydown',function(e){
  if(e.key==='Escape') closeSheet();
  if(S.view!=='lesson' || !document.getElementById('scrim').hidden) return;
  if(e.key==='ArrowRight') next(); if(e.key==='ArrowLeft') prev();
});
var tx=null, ty=null;
app.addEventListener('touchstart',function(e){ if(S.view==='lesson'){ tx=e.touches[0].clientX; ty=e.touches[0].clientY } },{passive:true});
app.addEventListener('touchend',function(e){
  if(tx===null) return; var dx=e.changedTouches[0].clientX-tx, dy=e.changedTouches[0].clientY-ty; tx=null;
  if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.5){ dx<0? next() : prev() }
});

function render(){ if(S.view==='home') home(); else if(S.view==='subject') subject(); else if(S.view==='lesson') reader(); else end() }
route();
