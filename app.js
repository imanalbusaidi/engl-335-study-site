{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],app=$('#app');
const KEY='engl335';let S={q:{},tab:{},fz:0};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const k=t=>esc(t).replace(/\*(.+?)\*/g,'<span class="k">$1</span>');
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const say=t=>$('#say').textContent=t;
const by=id=>CH.find(c=>c.id===id);
const allQ=CH.flatMap(c=>c.q.map((_,i)=>c.id+'.'+i));
const getQ=id=>{const [c,i]=id.split('.');return by(c).q[i]};
const done=c=>c.q.filter((_,i)=>S.q[c.id+'.'+i]===1).length;
const missed=()=>allQ.filter(id=>S.q[id]===0);
const MARK={y:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" stroke-width="3"/></svg>',n:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="3"/></svg>'};

// one question; cb(isRight) runs once after an answer
function ask(el,id,label,cb){
  const [t,right,wrong,why]=getQ(id),tf=wrong===null;
  const R=tf?(right?'True':'False'):right,O=tf?['True','False']:mix([right,...wrong]);
  el.className='q';
  el.innerHTML=`<p class="lb">${label}</p><h3>${esc(t)}</h3><div class="opts">${O.map(o=>`<button class="opt"><span>${esc(o)}</span></button>`).join('')}</div>`;
  $$('.opt',el).forEach((b,i)=>b.onclick=()=>{
    const ok=O[i]===R;S.q[id]=ok?1:0;save();
    $$('.opt',el).forEach((x,j)=>{x.disabled=true;if(O[j]===R){x.classList.add('y');x.insertAdjacentHTML('beforeend',MARK.y)}});
    if(!ok){b.classList.add('n');b.insertAdjacentHTML('beforeend',MARK.n)}
    else burst(el,b);
    const m=ok?'Correct.':'Not this one. The answer is “'+R+'”.';
    el.insertAdjacentHTML('beforeend',`<p class="why ${ok?'':'bad'}"><b>${esc(m)}</b> ${esc(why)}</p>`);
    say(m+' '+why);cb&&cb(ok);
  });
}
function burst(el,b){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const e=el.getBoundingClientRect(),r=b.getBoundingClientRect();
  for(let i=0;i<12;i++){const s=document.createElement('i'),a=i/12*6.28;s.className='sn';
    s.style.cssText=`left:${r.right-e.left-28}px;top:${r.top-e.top+r.height/2}px;--x:${Math.cos(a)*70}px;--y:${Math.sin(a)*60}px`;
    el.append(s);s.onanimationend=()=>s.remove()}
}
function quiz(el,ids,title,again){
  let i=0,good=0;const bad=[];ids=mix(ids);
  const step=()=>{
    if(i>=ids.length)return end();
    el.innerHTML=`<div class="bar"><i style="transform:scaleX(${i/ids.length})"></i></div><div></div><div class="row"></div>`;
    ask(el.children[1],ids[i],`Question ${i+1} of ${ids.length}`,ok=>{
      ok?good++:bad.push(ids[i]);i++;$('.bar i',el).style.transform=`scaleX(${i/ids.length})`;
      const n=document.createElement('button');n.className='b t';n.textContent=i<ids.length?'Next question':'See my score';n.onclick=()=>{step();const q=$('.q,.score',el);q.tabIndex=-1;q.focus({preventScroll:true})};
      el.children[2].append(n);n.focus({preventScroll:true});n.scrollIntoView({block:'nearest',behavior:'smooth'});
    });
  };
  const end=()=>{
    const pc=good/ids.length;
    el.innerHTML=`<p class="score">${good}/${ids.length}</p><h2 style="font-size:32px;margin-top:8px">${pc===1?'Perfect!':pc>=.7?'Very good.':'Keep going.'}</h2><div class="row"><button class="b t" id="rt">${bad.length?`Try my ${bad.length===1?'mistake':bad.length+' mistakes'} again`:'Play again'}</button><button class="b l" id="ag">Start over</button></div>${bad.length?`<div class="miss"><h3 style="font-size:25px">Read these again</h3>${bad.map(id=>{const q=getQ(id);return`<p><b>${esc(q[0])}</b><br>${esc(q[2]===null?(q[1]?'True':'False'):q[1])}. ${esc(q[3])}</p>`}).join('')}</div>`:''}`;
    $('#rt').onclick=()=>quiz(el,bad.length?bad:ids,title,again);$('#ag').onclick=again;
  };step();
}

/* home */
const OWL='<svg viewBox="0 0 80 50" aria-hidden="true"><path class="f fl" d="M36 26Q18 2 0 14Q14 18 16 28Q28 26 36 34Z" fill="#245f86"/><path class="f fr" d="M44 26Q62 2 80 14Q66 18 64 28Q52 26 44 34Z" fill="#245f86"/><path d="M28 14L32 8L40 12L48 8L52 14Q56 40 40 46Q24 40 28 14Z" fill="#0f3d66"/><circle cx="35" cy="19" r="5" fill="#e8faff"/><circle cx="45" cy="19" r="5" fill="#e8faff"/><circle cx="35" cy="19" r="2.2" fill="#06203a"/><circle cx="45" cy="19" r="2.2" fill="#06203a"/><path d="M38 24h4l-2 5z" fill="#7fe0d6"/></svg>';
function home(){
  const spots=[[6,42,46],[16,4,36],[26,52,40],[35,14,50],[44,60,38],[50,0,44],[58,40,54],[67,8,38],[74,56,42],[82,20,48],[90,50,36],[91,-4,34]];
  const W=[80,88,84,94,90,97,92,100,96],n=allQ.filter(q=>S.q[q]===1).length;
  app.innerHTML=`<section id="sky">${Array.from({length:14},(_,i)=>`<i class="flake" style="left:${i*7.3}%;animation-duration:${9+i*1.7%8}s;animation-delay:-${i*2.3}s"></i>`).join('')}
  <div id="hero" class="w"><h1>Restoration and 18th century literature</h1><p>${n?`${n} of ${allQ.length} questions answered correctly. Pick a book.`:'Nine chapters, one tower of books. Pick one to open it.'}</p></div>
  <div id="owls"><div id="moon"></div>${spots.map(([x,y,w],i)=>`<div class="owl" style="left:calc(${x}% - ${w/2}px);top:${y}%;width:${w}px;animation-delay:-${i*1.3}s">${OWL}</div>`).join('')}</div>
  <nav id="stack" aria-label="Chapters">${CH.map((c,i)=>`<a class="bk" href="#${c.id}" style="background:${c.c};width:${W[i]}%;margin-left:${[8,3,10,2,7,0,5,0,3][i]}%;animation-delay:${(8-i)*50}ms"><b>${c.t}</b><small>${done(c)}/${c.q.length}</small></a>`).join('')}</nav><div id="ground"></div></section>
  <section class="band ice"><div class="w"><h2>How to study each book</h2><p>Read the short notes, freeze the key words and thaw them from memory, flip the cards, then take the quiz.</p><div class="row"><a class="b" style="text-decoration:none" href="#${(CH.find(c=>done(c)<c.q.length)||CH[0]).id}">${n?'Continue':'Start with the Restoration'}</a></div></div></section>
  <section class="band"><div class="w">${pract()}</div></section>`;
  bindP();
}
const pract=()=>{const m=missed().length;return`<h2>Practice everything</h2><div class="tiles"><button class="tile" data-go="exam"><b>Mixed exam</b><span>20 questions from all nine chapters</span></button><button class="tile" data-go="miss"><b>My mistakes</b><span>${m?m+' to fix':'None yet. Wrong answers collect here.'}</span></button><a class="tile" href="#timeline"><b>Timeline</b><span>All the dates in the handout</span></a>${Object.entries(MATCH).map(([a,g])=>`<button class="tile" data-go="${a}"><b>${g.t}</b><span>Matching game: ${g.d.toLowerCase()}</span></button>`).join('')}</div>`};
let want=null;
function bindP(){$$('[data-go]').forEach(b=>b.onclick=()=>{want=b.dataset.go;location.hash==='#practice'?route():location.hash='practice'})}
function practice(){
  const g=want;want=null;
  app.innerHTML=`<section class="band"><div class="w" id="pw"></div></section>`;const w=$('#pw');
  if(!g){w.innerHTML=pract();return bindP()}
  const head=t=>`<button class="b l" id="bk">Back to practice</button><h2 style="margin:18px 0">${t}</h2><div id="gm"></div>`;
  w.innerHTML=head(g==='exam'?'Mixed exam':g==='miss'?'My mistakes':MATCH[g].t);
  $('#bk').onclick=()=>practice();
  const el=$('#gm');
  if(g==='exam'){const go=()=>{const a=CH.flatMap(c=>mix(c.q.map((_,i)=>c.id+'.'+i)).slice(0,2)),r=mix(allQ.filter(x=>!a.includes(x))).slice(0,2);quiz(el,[...a,...r],'',go)};go()}
  else if(g==='miss'){const go=()=>{const m=missed();m.length?quiz(el,m,'',go):el.innerHTML='<p>No mistakes to fix. Take a quiz or the mixed exam, and any wrong answer will wait for you here.</p>'};go()}
  else match(el,MATCH[g].p);
}
function match(el,pairs){
  const P=mix(pairs),run=n=>{
    const set=P.slice(n,n+5);let a=null,b=null,left=set.length;
    el.innerHTML=`<p>Tap one on the left, then its partner on the right. Round ${n/5+1} of ${Math.ceil(P.length/5)}.</p><div class="mt"><div>${mix(set).map(p=>`<button data-l="${esc(p[0])}">${esc(p[0])}</button>`).join('')}</div><div>${mix(set).map(p=>`<button data-r="${esc(p[0])}">${esc(p[1])}</button>`).join('')}</div></div><div class="row"></div>`;
    $$('.mt button',el).forEach(x=>x.onclick=()=>{
      const L=x.dataset.l!==undefined;$$(L?'[data-l]':'[data-r]',el).forEach(y=>y.classList.remove('s'));x.classList.add('s');L?a=x:b=x;
      if(!a||!b)return;const A=a,B=b;a=b=null;A.classList.remove('s');B.classList.remove('s');
      if(A.dataset.l===B.dataset.r){for(const y of[A,B]){y.classList.add('ok');y.disabled=true}say('Match');left--;
        if(!left){const more=n+5<P.length,t=document.createElement('button');t.className='b t';t.textContent=more?'Next round':'Play again';t.onclick=()=>more?run(n+5):match(el,pairs);$('.row',el).append(t);if(!more)$('.row',el).insertAdjacentHTML('beforebegin','<h3 style="font-size:28px;margin-top:20px">All matched, Asol!</h3>');t.focus()}}
      else{say('Not a match');for(const y of[A,B]){y.classList.add('bad');setTimeout(()=>y.classList.remove('bad'),400)}}
    })};run(0);
}
function timeline(){
  app.innerHTML=`<section class="band"><div class="w"><h2>Every date in the handout</h2><p>Hide the events and say them before you tap.</p><div class="row"><button class="b" id="hd">Hide the events</button></div><ol class="st" style="margin-top:26px">${TIME.map(([d,t])=>`<li><b class="d">${d}</b><span class="k" style="color:inherit;font-weight:400">${esc(t)}</span></li>`).join('')}</ol></div></section>
  <section class="band ice"><div class="w src"><h2 style="margin-bottom:18px">References in the handout</h2><ul style="padding-left:20px;margin:0">${[...SRC['mac-flecknoe'].slice(-1),...REFS].map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div></section>`;
  const l=$('.st');let on=false;$('#hd').onclick=e=>{on=!on;l.classList.toggle('fz',on);$$('.k',l).forEach(x=>x.style.color=on?'':'inherit');e.target.textContent=on?'Show all events':'Hide the events';ice(l,on)};
}
// freeze or thaw key words inside a box
function ice(box,on){$$('.k',box).forEach(x=>{x.classList.remove('th');if(on){x.tabIndex=0;x.setAttribute('role','button');x.setAttribute('aria-label','Hidden key word, tap to show')}else{x.removeAttribute('tabindex');x.removeAttribute('role');x.removeAttribute('aria-label')}})}
const thaw=e=>{const x=e.target.closest?.('.fz .k:not(.th)');if(x&&(e.type==='click'||e.key==='Enter'||e.key===' ')){e.preventDefault();x.classList.add('th');x.removeAttribute('aria-label');x.style.color=''}};
document.addEventListener('click',thaw);document.addEventListener('keydown',thaw);

/* chapter */
function chapter(c){
  const tabs=[['learn','Learn'],['cards','Cards'],['quiz','Quiz'],...(c.id==='mac-flecknoe'?[['poem','Poem']]:[]),['text','Handout text']];
  app.innerHTML=`<section id="ch" style="background:${c.c}"><div class="w"><a class="bkl" href="#home">All books</a><h1>${c.t}</h1><p class="sub">${c.s}</p>
  <button class="scene" aria-describedby="cap"><svg viewBox="0 0 400 240" aria-hidden="true">${SC[c.id]}</svg><span>${c.tap}</span></button><p id="cap">${c.cap}</p></div></section>
  <div id="tabs"><div class="w" role="tablist">${tabs.map(([a,b])=>`<button role="tab" id="t-${a}" data-t="${a}" aria-controls="pane">${b}</button>`).join('')}</div></div><div class="w" id="pane" role="tabpanel"></div>`;
  $('.scene').onclick=e=>e.currentTarget.classList.toggle('on');
  const V={learn,cards,quiz:qz,poem,text};
  const show=(t,jump)=>{S.tab[c.id]=t;save();$$('[role=tab]').forEach(b=>{const s=b.dataset.t===t;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1});$('#pane').setAttribute('aria-labelledby','t-'+t);$('#pane').className='w';V[t]($('#pane'),c,show);if(jump){const y=$('#ch').offsetHeight+$('#ch').offsetTop-56;if(scrollY>y)scrollTo(0,y)}};
  $$('[role=tab]').forEach(b=>{b.onclick=()=>show(b.dataset.t,1);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=tabs[(tabs.findIndex(t=>t[0]===b.dataset.t)+d+tabs.length)%tabs.length][0];show(n,1);$('#t-'+n).focus()}}});
  show(tabs.some(t=>t[0]===S.tab[c.id])?S.tab[c.id]:'learn');
}
const block=b=>`<section class="sec"><h2>${esc(b.h)}</h2>${b.hook?`<p class="hook">${esc(b.hook)}</p>`:''}${b.verse?`<blockquote class="vr">${esc(b.verse)}</blockquote>`:''}${b.vs?`<div class="vs">${b.vs.map(v=>`<div><h3>${esc(v[0])}</h3><p>${k(v[1])}</p></div>`).join('')}</div>`:''}${b.steps?`<ol class="st">${b.steps.map(v=>`<li><b class="d">${esc(v[0])}</b>${k(v[1])}</li>`).join('')}</ol>`:''}${b.who?`<div class="wh">${b.who.map(v=>`<div><h3>${esc(v[0])}</h3><p>${k(v[1])}</p></div>`).join('')}</div>`:''}${b.quote?b.quote.map(v=>`<div class="qt"><blockquote class="vr">${esc(v[0])}</blockquote><p>${k(v[1])}</p></div>`).join(''):''}${b.p?`<ul class="p">${b.p.map(p=>`<li>${k(p)}</li>`).join('')}</ul>`:''}${b.chips?`<div class="chips">${b.chips.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}${b.note?`<p class="note">${esc(b.note)}</p>`:''}${b.ck!==undefined?`<div data-ck="${b.ck}"></div>`:''}</section>`;
function learn(el,c,show){
  el.innerHTML=`<div id="fz"><p>Freeze the key words, say each one from memory, then tap it to thaw.</p><button class="b" id="fb"></button></div>${c.learn.map(block).join('')}<div class="row"><button class="b t" id="nx">Next: flashcards</button></div>`;
  const set=()=>{el.classList.toggle('fz',!!S.fz);$('#fb').textContent=S.fz?'Thaw all':'Freeze key words';$('#fb').setAttribute('aria-pressed',!!S.fz);ice(el,S.fz)};
  $('#fb').onclick=()=>{S.fz=S.fz?0:1;save();set()};set();
  $$('[data-ck]',el).forEach(d=>ask(d,c.id+'.'+d.dataset.ck,'Quick check'));
  $('#nx').onclick=()=>show('cards',1);
}
function cards(el,c,show){
  let D=mix(c.cards),i=0,known=0,total=D.length;
  const draw=()=>{
    if(!D.length){el.innerHTML=`<p class="score">${total}</p><h2 style="font-size:32px">You know every card.</h2><div class="row"><button class="b t" id="gq">Next: quiz</button><button class="b l" id="ga">Go again</button></div>`;$('#gq').onclick=()=>show('quiz',1);$('#ga').onclick=()=>cards(el,c,show);return}
    const [q,a]=D[0];
    el.innerHTML=`<div class="bar"><i style="transform:scaleX(${known/total})"></i></div><p style="margin-bottom:12px">${known} of ${total} known. Tap the card to turn it.</p><button id="card" aria-label="${esc(q).replace(/"/g,'&quot;')}"><span><span>${esc(q)}</span><span class="bk2" aria-hidden="true">${esc(a)}</span></span></button><div class="row"><button class="b t" id="kn">I know it</button><button class="b l" id="ag">Show it again later</button></div>`;
    $('#card').onclick=e=>{if(e.currentTarget.classList.toggle('f'))say(a)};
    $('#kn').onclick=()=>{D.shift();known++;draw()};$('#ag').onclick=()=>{D.push(D.shift());draw()};
  };draw();
}
function qz(el,c){const go=()=>quiz(el,c.q.map((_,i)=>c.id+'.'+i),c.t,go);go()}
function text(el,c){
  el.innerHTML=`<div class="src"><p style="color:var(--soft)">The words of the handout itself, for checking exact phrases.${c.id==='mac-flecknoe'?' The full poem is in the Poem tab.':''}</p>${SRC[c.id].map(t=>t.length<75&&!/[.,;!]$/.test(t)&&!/^(protag|antag)/i.test(t)?`<h3>${esc(t)}</h3>`:`<p>${esc(t)}</p>`).join('')}</div>`;
}
function poem(el){
  const Q=by('mac-flecknoe').learn.find(b=>b.quote).quote,H={1:0,2:0,43:1,44:1,106:2,107:2,216:3,217:3};
  el.innerHTML=`<h2 style="font-size:32px">A Satire upon the True-blue Protestant Poet T.S.</h2><p style="margin-top:8px">All ${POEM.length} lines. Tap a coloured line to read its explanation.</p><p class="note" style="margin-top:14px">In the last lines, the poem in the handout says “young prophet’s part”, but its annotation page writes “young poet’s part”.</p>
  <ol class="poem">${POEM.map((l,i)=>`<li><small>${(i+1)%5?'':i+1}</small><span ${H[i+1]!==undefined?`class="hl" role="button" tabindex="0" data-h="${H[i+1]}"`:''}>${esc(l)}</span></li>`).join('')}</ol>`;
  $$('.hl',el).forEach(x=>{const f=()=>{const o=$('.an',el),n=x.dataset.h;if(o){const same=o.dataset.h===n;o.remove();if(same)return}const last=$$(`.hl[data-h="${n}"]`,el).pop();const a=document.createElement('div');a.className='an';a.dataset.h=n;a.innerHTML=k(Q[n][1]);last.parentNode.append(a);say(a.textContent)};x.onclick=f;x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});
}
let first=true;
function route(){
  const h=location.hash.slice(1),c=by(h);
  c?chapter(c):h==='practice'?practice():h==='timeline'?timeline():home();
  scrollTo(0,0);if(!first)app.focus({preventScroll:true});first=false;
}
addEventListener('hashchange',route);route();
}
