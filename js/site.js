(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const C=window.BEAT||{}, calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let framed=false; try{framed=self!==top}catch(e){framed=true}
const BASE=new URL('.',document.baseURI).href;
const store={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
const wa=t=>'https://wa.me/'+(C.WHATSAPP||'919946363311')+'?text='+encodeURIComponent(t);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let off=[]; // clean-up for the current page
const on=(t,e,f,o)=>{t.addEventListener(e,f,o);off.push(()=>t.removeEventListener(e,f,o))};
const every=(ms,f)=>{const i=setInterval(f,ms);off.push(()=>clearInterval(i));return i};
const seen=(el,f,o={threshold:.25})=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);f(e.target)}}),o);(Array.isArray(el)?el:[el]).forEach(x=>io.observe(x));off.push(()=>io.disconnect())};
const raf=f=>{let q=0;return()=>{if(!q)q=requestAnimationFrame(()=>{q=0;f()})}};

/* ---------- headings that grow from thin to bold ---------- */
function ramp(el){
  if(el.dataset.r)return; el.dataset.r=1;
  const t=el.textContent.trim(), n=t.replace(/\s/g,'').length, lo=+(el.dataset.lo||200), hi=880; let k=0;
  el.setAttribute('aria-label',t);
  const words=t.split(/\s+/).map(w=>{const s=document.createElement('span');s.className='wd';
    for(const ch of w){const i=document.createElement('i');i.textContent=ch;i.style.setProperty('--w',Math.round(lo+(hi-lo)*Math.pow(k/Math.max(1,n-1),.85)));i.style.setProperty('--n',k);k++;s.append(i)}return s});
  el.textContent=''; const hold=document.createElement('span'); hold.setAttribute('aria-hidden','true');
  words.forEach((w,i)=>{hold.append(w);if(i<words.length-1)hold.append(' ')}); el.append(hold); el.classList.add('ramp','done');
  if(calm)return;
  // keep the line breaks of the final state while the letters gain weight
  const lines=[];let y=null; words.forEach(w=>{const o=w.offsetTop;if(y===null||Math.abs(o-y)>6){lines.push([]);y=o}lines.at(-1).push(w)});
  hold.textContent=''; lines.forEach((l,i)=>{const s=document.createElement('span');s.className='ln';l.forEach((w,j)=>{s.append(w);if(j<l.length-1)s.append(' ')});hold.append(s);if(i<lines.length-1)hold.append(' ')});
  el.classList.remove('done');el.classList.add('thin');
  seen(el,()=>{el.classList.remove('thin');setTimeout(()=>el.classList.add('done'),1000+n*22)},{threshold:.3});
}

/* ---------- home hero ---------- */
function hero(){
  const h=$('.hero');if(!h)return; const ps=$$('.pn',h),now=$('.now',h),D=JSON.parse($('#hero-data').textContent);let i=0,stop=calm,hold=false;
  const set=n=>{i=n;ps.forEach((p,j)=>{p.classList.toggle('on',j===n);p.setAttribute('aria-pressed',j===n)});const d=D[n];if(!now)return;now.dataset.s=d.s;$('img',now).src='img/logo-'+d.s+'-white.svg';$('img',now).alt=d.n;$('p',now).textContent=d.t;const a=$('a',now);a.href=d.u;a.textContent='Enter '+d.n.replace('Beat ','')};
  ps.forEach((p,j)=>{on(p,'click',()=>{set(j);stop=true;lab()});on(p,'pointerenter',e=>{if(e.pointerType==='mouse'){hold=true;set(j)}});on(p,'pointerleave',()=>hold=false)});
  const b=$('.pz',h),lab=()=>b.textContent=stop?'Play slides':'Pause slides';on(b,'click',()=>{stop=!stop;lab()});lab();
  every(4600,()=>{if(!stop&&!hold&&!document.hidden&&scrollY<innerHeight*.7)set((i+1)%ps.length)});
}

/* ---------- numbers ---------- */
function nums(){ if(calm)return; $$('.nums b').forEach(b=>{const v=+b.dataset.v,s=b.dataset.x||'';seen(b,()=>{const t0=performance.now(),w=+getComputedStyle(b.parentNode).getPropertyValue('--w')||700;const f=t=>{const p=Math.min(1,(t-t0)/1500),e=1-(1-p)**4;b.textContent=Math.round(v*e).toLocaleString('en-IN')+s;b.style.fontWeight=100+(w-100)*e;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}) }

/* ---------- journey ribbon ---------- */
function journey(){
  const j=$('.jr');if(!j)return; const trk=$('.trk',j),li=$$('li',j);let draw=()=>{},mode='',w=0;
  const stops='<stop offset="0" stop-color="#fff"/><stop offset=".2" stop-color="#2563ec"/><stop offset=".4" stop-color="#00c92b"/><stop offset=".6" stop-color="#ffb300"/><stop offset=".8" stop-color="#e11d43"/><stop offset="1" stop-color="#e6077e"/>';
  const svg=(W,H,d,v)=>{$('svg',trk)?.remove();trk.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><defs><linearGradient id="jg"${v?' x1="0" y1="0" x2="0" y2="1"':''}>${stops}</linearGradient><clipPath id="jc"><rect width="${W}" height="${H}"/></clipPath></defs><path d="${d}" fill="#ffffff1f"/><path d="${d}" fill="url(#jg)" clip-path="url(#jc)"/><circle r="10" fill="#fff"/></svg>`)};
  // a ribbon along f(t), thickening from start to end
  const ribbon=(L,f,t,v)=>{let a='',b='';for(let x=0;x<=L;x+=8){const d=(f(x+1)-f(x-1))/2,l=Math.hypot(1,d),h=t(x)/2,n=h*d/l,m=h/l,P=(p,q)=>v?q.toFixed(1)+' '+p.toFixed(1):p.toFixed(1)+' '+q.toFixed(1);a+=(a?'L':'M')+P(x+n,f(x)-m);b='L'+P(x-n,f(x)+m)+b}return a+b+'Z'};
  const wide=()=>{const W=230+(li.length-1)*440+470,H=560,X=i=>230+i*440,y=x=>H/2+118*Math.cos(Math.PI*(x-230)/440),t=x=>2+Math.pow(x/W,1.5)*66;
    trk.style.width=W+'px';svg(W,H,ribbon(W,y,t));li.forEach((l,i)=>{l.style.cssText='left:'+(X(i)-40)+'px;'+(i%2?'bottom':'top')+':10px'});const rect=$('#jc rect',j),dot=$('circle',j);
    if(calm){j.classList.add('flat');dot.remove();return()=>{}}
    return()=>{const r=j.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight))),x=120+p*(W-160),z=parseFloat(getComputedStyle(trk).zoom)||1,vw=innerWidth/z;
      rect.setAttribute('width',x);dot.setAttribute('cx',x);dot.setAttribute('cy',y(x));dot.setAttribute('r',12+p*34);trk.style.transform=`translateX(${-Math.max(0,Math.min(W-vw,x-vw*.5))}px)`;li.forEach((l,i)=>l.classList.toggle('hit',x>X(i)-50))}};
  const tall=()=>{li.forEach(l=>l.style.cssText='');trk.style.transform='';trk.style.width='';const H=trk.offsetHeight,W=84,x=y=>38+15*Math.sin(y/92),t=y=>2+Math.pow(y/H,1.3)*42;
    svg(W,H,ribbon(H,x,t,true),true);const rect=$('#jc rect',j),dot=$('circle',j);if(calm){dot.remove();return()=>{}}
    return()=>{const r=trk.getBoundingClientRect(),y=Math.max(6,Math.min(H-24,innerHeight*.62-r.top)),p=y/H;rect.setAttribute('height',y);dot.setAttribute('cy',y);dot.setAttribute('cx',x(y));dot.setAttribute('r',8+p*20);li.forEach(l=>l.classList.toggle('hit',y>l.offsetTop+4))}};
  const build=()=>{const m=innerWidth<=760||innerHeight<=560?'v':'h';if(m===mode&&(m==='h'||innerWidth===w))return;mode=m;w=innerWidth;j.classList.remove('flat');j.classList.toggle('vert',m==='v');li.forEach(l=>l.classList.toggle('hit',calm));j.classList.toggle('live',!calm);draw=raf(m==='v'?tall():wide());draw()};
  build();fonts.then(()=>{if(mode==='v'){mode='';build()}});
  on(window,'scroll',()=>draw(),{passive:true});on(window,'resize',()=>{build();draw()});
}

/* ---------- course finder ---------- */
const P={
 FinEdge:{n:'FinEdge AI',s:'finance',u:'school-of-finance.html',m:6,d:'AI corporate accounting with data analysis, in 6 months.',tag:['money','data'],bg:['com','mgt','work'],w:'You learn accounting and GST, then use Excel, SQL and Power BI to explain the numbers.'},
 InsightPro:{n:'SAP InsightPro',s:'business',u:'school-of-business.html',m:4,d:'SAP with data analysis, in 4 months.',tag:['erp','data'],bg:['com','mgt','work'],w:'You learn the SAP modules companies run on, then report on that data with SQL and Power BI.'},
 GrowthX:{n:'GrowthX AI',s:'marketing',u:'school-of-marketing.html',m:4,d:'Digital marketing with data analysis, in 4 months.',tag:['brand','data'],bg:['any','mgt','work','com','tech'],w:'You learn to run SEO and paid campaigns, and to read the analytics that show what worked.'},
 LaunchPad:{n:'LaunchPad AI',s:'tech',u:'school-of-tech.html',m:6,d:'Python full stack, digital marketing and Creator X, in 6 months.',tag:['build','brand','media'],bg:['tech','work','any'],w:'You learn to build an app, launch it and promote it with your own content.'},
 PeoplePro:{n:'PeoplePro AI',s:'people',u:'school-of-people.html',m:6,d:'HR management, SAP HR and data analysis, in 6 months.',tag:['people','erp','data'],bg:['mgt','com','any'],w:'You learn recruitment and payroll, run them in SuccessFactors, and report with HR dashboards.'},
 DA:{n:'Data Analytics',s:'tech',u:'school-of-tech.html',m:4,d:'Excel, SQL, Power BI and Python for analysis, in 4 months.',tag:['data'],bg:['any','tech','com','mgt','work'],w:'You go deep on one skill that every industry now asks for.'},
 PY:{n:'Python Full Stack',s:'tech',u:'school-of-tech.html',m:6,d:'Front end, back end and databases, in 6 months.',tag:['build'],bg:['tech','any'],w:'You learn to design, code and deploy complete web applications.'},
 CX:{n:'CreatorX',s:'media',u:'school-of-media.html',m:3,d:'Content creation, video editing and AI video, in 3 months.',tag:['media','brand'],bg:['any','school','work'],w:'You shoot, edit and publish from the first weeks, and leave with a showreel.'},
 GA:{n:'Gulf Accounting',s:'finance',u:'school-of-finance.html',m:3,d:'GCC VAT and accounting practice, in 3 months.',tag:['money'],bg:['com','work'],w:'You learn the accounting and VAT work that Gulf employers hire for.'},
 HR:{n:'HR Management',s:'people',u:'school-of-people.html',m:6,d:'Recruitment, payroll and compliance, in 6 months.',tag:['people'],bg:['mgt','any','com'],w:'You learn the full employee life cycle, from hiring to exit.'},
 GHR:{n:'Global HR Management',s:'people',u:'school-of-people.html',m:3,d:'HR practice for multinational and Gulf workplaces, in 3 months.',tag:['people'],bg:['work','mgt'],w:'You learn how HR runs across countries, including UAE practice.'},
 HRA:{n:'HR Analytics',s:'people',u:'school-of-people.html',m:3,d:'Hiring, attrition and cost, measured and presented, in 3 months.',tag:['people','data'],bg:['mgt','work'],w:'You learn to answer people questions with data that managers trust.'},
 BBA:{n:'BBA in Entrepreneurship and Family Business',s:'business',u:'school-of-business.html',m:36,d:'A 3-year degree programme for class 12 students and pass-outs.',tag:['people','brand','money','build'],bg:['school'],w:'You can join straight after class 12 and build a real venture while you study.'}};
const Q=[{q:'Where are you starting from?',k:'bg',max:1,o:[['school','Class 12'],['com','Commerce or accounting'],['mgt','BBA or MBA'],['tech','BCA, B.Tech or IT'],['any','Any other degree'],['work','Already working or running a business']]},
 {q:'What would you enjoy doing all day? Pick up to two.',k:'tag',max:2,o:[['money','Accounts, tax and money'],['data','Finding answers in data'],['build','Building apps and software'],['people','Hiring and looking after people'],['brand','Growing brands and campaigns'],['media','Shooting and editing video'],['erp','Running company systems like SAP']]},
 {q:'How long can you give it?',k:'m',max:1,o:[['4','Up to 4 months'],['6','Around 6 months'],['36','I want a degree']]}];
const SN={tech:'School of Tech',finance:'School of Finance',marketing:'School of Marketing',business:'School of Business',people:'School of People and Culture',media:'School of Media'};
function finder(){
  const r=$('#fq');if(!r)return; let st=0,A={bg:[],tag:[],m:[]};
  const score=p=>{let s=0,h=p.tag.filter(t=>A.tag.includes(t)).length;s+=h*4+(h===A.tag.length?3:0)-(p.tag.length-h)*.9;if(p.bg.includes(A.bg[0]))s+=2;const m=+A.m[0];if(m===36)s+=p.m===36?30:0;else if(p.m===36)s-=40;else if(p.m<=m)s+=m===6&&p.m===6?3.4:1.5;else s-=3;return s};
  const prog=()=>`<div class="prog" aria-hidden="true">${Q.map((_,i)=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div>`;
  const draw=focus=>{
    if(st<3){const q=Q[st];r.innerHTML=prog()+`<fieldset><legend tabindex="-1">${q.q}</legend><div class="ops">${q.o.map(([v,t])=>`<button type="button" class="op" data-v="${v}" aria-pressed="${A[q.k].includes(v)}">${t}</button>`).join('')}</div></fieldset><div class="fnav">${st?'<button type="button" class="btn line" data-b>Back</button>':''}${q.max>1?'<button type="button" class="btn" data-n>Continue</button>':''}</div>`}
    else{const top=Object.values(P).map(p=>[score(p),p]).sort((a,b)=>b[0]-a[0]),x=top[0][1],y=A.bg[0]==='school'&&x!==P.BBA?P.BBA:top[1][1];
      r.innerHTML=prog()+`<div class="res" data-s="${x.s}"><p style="font-weight:600;color:var(--ct)">Your best match, at the ${SN[x.s]}</p><h3 tabindex="-1">${x.n}</h3><p>${x.d} ${x.w}</p><div class="row"><a class="btn" href="${wa('Hi Beat, the course finder suggested '+x.n+'. Please share the batch dates and fees.')}">Ask about ${x.n} on WhatsApp</a><a class="btn line" href="${x.u}">See the school</a></div><p class="alt">Also worth a look: <a class="tl" href="${y.u}">${y.n}</a>. ${y.d}</p></div><div class="fnav"><button type="button" class="btn line" data-b>Back</button><button type="button" class="btn line" data-z>Start again</button></div>`}
    if(focus){$('legend,h3',r)?.focus({preventScroll:true});const t=r.getBoundingClientRect().top;if(innerWidth<=900&&(t<72||t>innerHeight*.5))scrollTo({top:scrollY+t-84,behavior:calm?'auto':'smooth'})}};
  on(r,'click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.v){const q=Q[st],a=A[q.k];if(q.max===1){A[q.k]=[b.dataset.v];b.setAttribute('aria-pressed','true');setTimeout(()=>{st++;draw(true)},260)}
      else{const i=a.indexOf(b.dataset.v);i>-1?a.splice(i,1):(a.push(b.dataset.v),a.length>q.max&&a.shift());$$('.op',r).forEach(o=>o.setAttribute('aria-pressed',a.includes(o.dataset.v)))}}
    else if('n'in b.dataset){if(A.tag.length){st++;draw(true)}else{$('legend',r).textContent='Pick at least one thing you enjoy, then continue.'}}
    else if('b'in b.dataset){st--;draw(true)} else if('z'in b.dataset){st=0;A={bg:[],tag:[],m:[]};draw(true)}});
  draw();
}

/* ---------- scrollers, videos ---------- */
function scrollers(){ $$('[data-sc]').forEach(b=>{const s=$('#'+b.dataset.sc);on(b,'click',()=>s.scrollBy({left:(+b.dataset.d)*Math.min(s.clientWidth*.8,620),behavior:calm?'auto':'smooth'}))});
  $$('.cf.tv a').forEach(a=>on(a,'click',e=>{if(framed||e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopPropagation();const t=$('.t',a);t.classList.add('play');t.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.id}?autoplay=1" title="${esc($('h3',a).textContent)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`})) }

/* ---------- enquiry ---------- */
function forms(){ $$('form.f').forEach(f=>{
  const K='beat-enq',saved=JSON.parse(store.get(K)||'{}');$$('input,select,textarea',f).forEach(e=>{if(saved[e.name]&&!(e.name==='course'&&e.value))e.value=saved[e.name]});
  on(f,'input',e=>{e.target.closest('div').classList.remove('bad');store.set(K,JSON.stringify(Object.fromEntries(new FormData(f))))});
  on(f,'submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),bad=(n,b)=>{const el=f.elements[n];el.closest('div').classList.toggle('bad',b);el.setAttribute('aria-invalid',b);return b};
    const b=[bad('name',d.name.trim().length<2),bad('phone',d.phone.replace(/\D/g,'').length<8),bad('course',!d.course)];if(b.some(Boolean)){$('.bad input,.bad select',f).focus();return}
    const msg=`Hi Beat, I would like to know more.\nName: ${d.name}\nPhone: ${d.phone}\nRight now: ${d.who||''}\nInterested in: ${d.course}\nMode: ${d.mode}${d.message?'\nMessage: '+d.message:''}`;
    const ok=$('.ok',f)||f.appendChild(Object.assign(document.createElement('div'),{className:'ok'}));ok.setAttribute('role','status');
    if(C.FORM_ENDPOINT){ok.textContent='Sending your enquiry…';try{const r=await fetch(C.FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});if(!r.ok)throw 0;ok.innerHTML='<strong>Enquiry sent.</strong> A career counsellor will call you back.';f.reset();store.set(K,'{}');return}catch(x){}}
    ok.innerHTML=`<strong>One step left, ${esc(d.name.trim().split(' ')[0])}.</strong> Your enquiry is written out and ready. Send it to our counsellors on WhatsApp, or call ${C.PHONE||''}.<div class="row"><a class="btn" href="${esc(wa(msg))}">Send on WhatsApp</a></div>`;$('a',ok).focus()})}) }

/* ---------- school demos ---------- */
function pixels(){ const c=$('#pix');if(!c)return;const x=c.getContext('2d');let cols,rows,S,g=[],m=null,go=false;const col=getComputedStyle(c).getPropertyValue('--c').trim()||'#2563ec';
  const size=()=>{const r=c.getBoundingClientRect();c.width=r.width;c.height=r.height;S=Math.max(26,r.width/18);cols=Math.ceil(r.width/S);rows=Math.ceil(r.height/S);g=Array.from({length:cols*rows},(_,i)=>{const cx=i%cols;return Math.random()<.72-cx/cols*1.05?1:0});paint()};
  const paint=()=>{x.clearRect(0,0,c.width,c.height);g.forEach((v,i)=>{if(v>.02){x.globalAlpha=Math.min(1,v);x.fillStyle=col;x.fillRect((i%cols)*S,Math.floor(i/cols)*S,S+.6,S+.6)}});x.globalAlpha=1};
  const loop=()=>{let live=false;g=g.map((v,i)=>{if(m){const d=Math.hypot(i%cols-m[0],Math.floor(i/cols)-m[1]);if(d<3.2&&v>.02){live=true;return Math.max(0,v-.14)}}return v});paint();if(live)requestAnimationFrame(loop);else go=false};
  const box=c.parentNode;on(box,'pointermove',e=>{const r=c.getBoundingClientRect();m=[(e.clientX-r.left)/S,(e.clientY-r.top)/S];if(!go){go=true;requestAnimationFrame(loop)}});on(box,'pointerleave',()=>{m=null;setTimeout(size,900)});on(window,'resize',size);size() }
function sql(){ const r=$('#sql');if(!r)return;const D=[
  ['Which course sold most?','SELECT course, COUNT(*) AS joined\nFROM admissions\nGROUP BY course\nORDER BY joined DESC;',[['Analytics',48],['Full stack',31],['Data science',22],['AI basics',17]],''],
  ['Where do leads come from?','SELECT source, COUNT(*) AS leads\nFROM enquiries\nGROUP BY source\nORDER BY leads DESC;',[['Instagram',126],['Search',94],['Referral',61],['Walk-in',29]],''],
  ['What is our pass rate?','SELECT batch,\n  ROUND(100.0 * SUM(passed) / COUNT(*)) AS pct\nFROM exams\nGROUP BY batch;',[['Batch A',88],['Batch B',81],['Batch C',93]],'%']];let tk=0;
  r.innerHTML=`<div class="ops">${D.map((d,i)=>`<button type="button" class="op" data-i="${i}" aria-pressed="false">${d[0]}</button>`).join('')}</div><div class="sql" aria-live="off"></div><div class="hb"></div>`;
  const run=i=>{const d=D[i],my=++tk,o=$('.sql',r),h=$('.hb',r),mx=Math.max(...d[2].map(v=>v[1]));$$('.op',r).forEach((b,j)=>b.setAttribute('aria-pressed',j===i));h.innerHTML='';o.textContent='';let n=calm?d[1].length:0;
    const type=()=>{if(my!==tk)return;n+=3;o.textContent=d[1].slice(0,n);if(n<d[1].length)return setTimeout(type,18);h.innerHTML=d[2].map(v=>`<div><span>${v[0]}</span><i style="width:0"></i><b>${v[1]}${d[3]}</b></div>`).join('');requestAnimationFrame(()=>requestAnimationFrame(()=>$$('i',h).forEach((e,k)=>e.style.width=d[2][k][1]/mx*100+'%')))};type()};
  on(r,'click',e=>{const b=e.target.closest('[data-i]');if(b)run(+b.dataset.i)});seen(r,()=>run(0)) }
const inr=n=>(n<0?'−':'')+'₹'+Math.abs(Math.round(n)).toLocaleString('en-IN');
const slider=(id,l,min,max,v,st)=>`<label class="sl" for="${id}"><span>${l} <b data-o="${id}"></b></span><input type="range" id="${id}" min="${min}" max="${max}" step="${st}" value="${v}"></label>`;
function pnl(){ const r=$('#pnl');if(!r)return;r.innerHTML=slider('rv','Sales this month',100000,1000000,500000,10000)+slider('cg','Cost of goods, share of sales',20,90,55,1)+slider('ex','Rent, salaries and other costs',50000,500000,150000,5000)+`<div class="hb" style="margin:6px 0 18px"></div><div class="out"><div><span>Net result</span><div class="big" id="np"></div></div><div style="max-width:30ch;align-self:end" id="nt" role="status"></div></div>`;
  const f=()=>{const s=+$('#rv').value,c=+$('#cg').value,e=+$('#ex').value,g=s*(1-c/100),n=g-e;$('[data-o=rv]').textContent=inr(s);$('[data-o=cg]').textContent=c+'%';$('[data-o=ex]').textContent=inr(e);$('.hb',r).style.setProperty('--x',1);$('.hb',r).innerHTML=[['Sales',s],['Gross profit',g],['Net result',Math.max(0,n)]].map(v=>`<div style="grid-template-columns:112px 1fr"><span>${v[0]}</span><i style="width:${v[1]/1e6*100}%"></i></div>`).join('');$('#np').textContent=inr(n);const be=e/(1-c/100);$('#nt').textContent=n>=0?`That is ${(n/s*100).toFixed(1)}% of sales kept as profit.`:`A loss. You need ${inr(be)} in sales to break even.`};
  on(r,'input',f);f() }
function ads(){ const r=$('#ads');if(!r)return;r.innerHTML=slider('bg','Ad budget',5000,100000,25000,1000)+slider('cp','Cost per click',3,40,12,1)+slider('cv','Visitors who enquire',1,20,6,1)+`<div class="hb" style="margin:6px 0 18px"></div><div class="out"><div><span>Cost per lead</span><div class="big" id="cl"></div></div><div style="max-width:30ch;align-self:end" id="ct" role="status"></div></div>`;
  const f=()=>{const b=+$('#bg').value,c=+$('#cp').value,v=+$('#cv').value,k=b/c,l=k*v/100;$('[data-o=bg]').textContent=inr(b);$('[data-o=cp]').textContent=inr(c);$('[data-o=cv]').textContent=v+'%';const L=x=>Math.max(1,Math.log10(Math.max(1.1,x))/Math.log10(34000)*100);$('.hb',r).innerHTML=[['Clicks',k],['Leads',l]].map(q=>`<div><span>${q[0]}</span><i style="width:${L(q[1])}%"></i><b>${Math.round(q[1]).toLocaleString('en-IN')}</b></div>`).join('');$('#cl').textContent=inr(b/Math.max(l,.01));$('#ct').textContent=`Add one point to the enquiry rate and each lead costs ${inr(c/((v+1)/100))}. Often a better page beats a bigger budget.`};
  on(r,'input',f);f() }
function flow(){ const r=$('#flow');if(!r)return;const D=r.dataset.k==='business'?[['Order','SAP SD','A customer order comes in with prices, delivery dates and a credit check.','Order value'],['Buy','SAP MM','Stock runs low, so a purchase order goes to a vendor and the goods are received.','Stock on hand'],['Bill','SAP SD and FI','The delivery is invoiced and the amount lands in the customer account.','Days to invoice'],['Post','SAP FICO','Revenue and cost land in the ledger by profit centre.','Profit by product line'],['Report','Power BI','Sales, stock and margin on one dashboard that a director can read in a minute.','Gross margin']]:[['Hire','SuccessFactors Recruiting','A manager raises a request. You post the job, shortlist and make the offer.','Time to hire'],['Onboard','Employee master data','The joiner gets a record, a position and a salary structure that every other step will use.','Joiners ready on day one'],['Pay','Payroll, PF and ESI','Attendance and salary meet here. You run payroll and work out statutory deductions.','Payroll errors per run'],['Post','SAP FICO','Salary cost lands in the ledger by cost centre, so finance and HR see the same figure.','Staff cost by department'],['Report','Power BI','Attrition, cost and hiring speed on one dashboard that a director can read in a minute.','Attrition rate']];
  r.innerHTML=`<div class="flow">${D.map((d,i)=>`<button type="button" data-i="${i}" aria-pressed="false">${d[0]}</button>`).join('')}</div><div role="status"></div>`;
  const s=i=>{$$('button',r).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));const d=D[i];$('[role=status]',r).innerHTML=`<h3 style="font-size:clamp(26px,3vw,44px);font-weight:${350+i*120}">${d[1]}</h3><p style="margin:14px 0 22px">${d[2]}</p><div class="out"><div><span>The number you own here</span><div style="font:700 24px/1.2 var(--disp);margin-top:4px">${d[3]}</div></div></div>`};
  on(r,'click',e=>{const b=e.target.closest('[data-i]');if(b)s(+b.dataset.i)});s(0) }

/* ---------- School of Media ---------- */
function media(){ const h=$('.mh');if(!h)return;
  const tc=$('#tc'),t0=performance.now();every(80,()=>{const t=(performance.now()-t0)/1000,p=n=>String(Math.floor(n)).padStart(2,'0');tc.textContent=`${p(t/60%60)}:${p(t%60)}:${p(t%1*25)}`});
  const m=$('.mega',h),v=$('.vf',h),fit=()=>{const sp=$$('span',m),two=innerWidth<=1080,wd=e=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect().width};sp.forEach(e=>e.style.fontSize='');m.style.fontSize='100px';if(two){sp.forEach(e=>e.style.fontSize=100*innerWidth*.955/wd(e)+'px')}else m.style.fontSize=100*innerWidth/wd(m)+'px'};fonts.then(fit);on(window,'resize',fit);on(h,'pointermove',e=>{const r=h.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;m.style.setProperty('--bx',30+x*40+'%');m.style.setProperty('--by',20+y*50+'%');v.style.transform=`translate(${e.clientX-r.left-v.offsetWidth/2}px,${e.clientY-r.top-v.offsetHeight/2}px)`});
  scenes();
  grade();reel();claps();feed() }
function grade(){const g=$('.gw');if(!g)return;const pic=$('.pic',g),im=$('.af img',g),ti=$('.af i',g),wh=$('.whl',g),pk=$('#puck'),br=$('#br'),L={Teal:[186,.62,1.15,1.1],Golden:[38,.7,1.08,1.2],Neon:[305,.95,1.25,1.7],Noir:[0,0,1.45,0]};let a=186,d=.62,c=1.15,sa=1.1;
  const draw=()=>{pk.style.left=50+Math.cos((a-90)*Math.PI/180)*d*50+'%';pk.style.top=50+Math.sin((a-90)*Math.PI/180)*d*50+'%';pk.style.background=`hsl(${a} ${d*100}% 55%)`;ti.style.background=`hsl(${a} 95% 48%)`;ti.style.opacity=d*.8;im.style.filter=`contrast(${c}) saturate(${sa}) brightness(${br.value/100})`};
  const mark=n=>$$('.looks button',g).forEach(b=>b.setAttribute('aria-pressed',b.textContent===n));
  const at=e=>{const r=wh.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;a=(Math.atan2(y,x)*180/Math.PI+450)%360;d=Math.min(1,Math.hypot(x,y));sa=Math.max(sa,1);mark('');draw()};let dn=false;
  on(wh,'pointerdown',e=>{dn=true;wh.setPointerCapture(e.pointerId);at(e)});on(wh,'pointermove',e=>dn&&at(e));on(wh,'pointerup',()=>dn=false);on(wh,'pointercancel',()=>dn=false);
  on(pk,'keydown',e=>{const k={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(!k)return;e.preventDefault();a=(a+k[0]+360)%360;d=Math.max(0,Math.min(1,d+k[1]));sa=Math.max(sa,1);mark('');draw()});
  on($('.looks',g),'click',e=>{const b=e.target.closest('button');if(!b)return;[a,d,c,sa]=L[b.textContent];mark(b.textContent);draw()});on(br,'input',draw);on($('#cut'),'input',e=>pic.style.setProperty('--cut',e.target.value+'%'));draw()}
function reel(){const r=$('.edt');if(!r)return;const bs=$$('.clp button',r),vw=$('.vw',r),tt=$('#scrn strong'),bar=$('#scrn u'),tip=$('#tip'),pl=$('#ply');let seq=['media','media-camera','media-podcast'],run=0;
  const src=n=>$(`.clp [data-c="${n}"] img`,r).getAttribute('src');
  const frame=(n,k)=>{vw.innerHTML=n?`<img class="m${k%4}" src="${src(n)}" alt="">`:''};
  const mark=()=>{bs.forEach(b=>{const i=seq.indexOf(b.dataset.c);b.setAttribute('aria-pressed',i>-1);b.dataset.n=i>-1?i+1:''});pl.disabled=!seq.length;tip.textContent=seq.length?`${seq.length} ${seq.length===1?'shot':'shots'} in your reel.`+(seq.length<3?' Add a few more for a better rhythm.':''):'Tap a shot to start your reel.'};
  const title=()=>tt.textContent=$('#rt').value;
  const stop=()=>{run++;pl.textContent='Play my reel';r.classList.remove('play');bar.style.cssText=''};
  on($('.clp',r),'click',e=>{const b=e.target.closest('button');if(!b)return;stop();const i=seq.indexOf(b.dataset.c);i>-1?seq.splice(i,1):seq.push(b.dataset.c);frame(seq.at(-1),0);mark()});
  on(pl,'click',()=>{if(r.classList.contains('play'))return stop();const my=++run,ms=+$('#sp').value,list=ms<500?[...seq,...seq]:seq;let k=0;r.classList.add('play');pl.textContent='Stop';tip.textContent='Playing your reel.';bar.style.cssText=`transition:width ${ms*list.length}ms linear`;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(my===run)bar.style.width='100%'}));
    const step=()=>{if(my!==run)return;if(k>=list.length){stop();tip.textContent='That is a cut. In CreatorX you learn to make it a good one.';return}frame(list[k],k);k++;setTimeout(step,ms)};step();if(innerWidth<=900)$('#scrn').scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})});
  on($('#rt'),'input',title);title();frame('media',0);mark();off.push(()=>run++)}
function claps(){const l=$$('.clap li');if(!l.length)return;if(calm)return l.forEach(x=>x.classList.add('shut'));const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);setTimeout(()=>e.target.classList.add('shut'),300+(innerWidth>900?l.indexOf(e.target)*420:0))}),{threshold:.45});l.forEach(x=>{io.observe(x);on(x,'click',()=>{x.classList.remove('shut');setTimeout(()=>x.classList.add('shut'),320)})});off.push(()=>io.disconnect())}
function feed(){const f=$('.feed');if(!f)return;const b=$$('.rls button',f),r=$$('.rl',f),g=$$('.pgr i',f);let k=0,t=0,vis=false;
  const go=n=>{k=n;b.forEach((x,i)=>{x.setAttribute('aria-pressed',i===n);x.parentNode.classList.toggle('on',i===n)});r.forEach((x,i)=>{x.classList.toggle('on',i===n);x.classList.toggle('gone',i<n)});g.forEach((x,i)=>{x.className='';void x.offsetWidth;x.className=i<n?'full':i===n&&!calm?'run':''});clearTimeout(t);if(!calm)t=setTimeout(function q(){if(!vis||document.hidden)return t=setTimeout(q,800);go((k+1)%b.length)},3600)};
  const io=new IntersectionObserver(e=>vis=e[0].isIntersecting);io.observe(f);b.forEach((x,i)=>on(x,'click',()=>go(i)));go(0);off.push(()=>{clearTimeout(t);io.disconnect()})}

/* ---------- why Beat: ten shapes that rebuild themselves for each reason ---------- */
function pres(){$$('.mapw').forEach(m=>{if(calm)m.classList.add('in');else seen(m,x=>x.classList.add('in'),{threshold:.25});$$('.pl3 li',m.parentNode).forEach(li=>{on(li,'pointerenter',()=>m.dataset.h=li.dataset.k);on(li,'pointerleave',()=>delete m.dataset.h);on(li,'focusin',()=>m.dataset.h=li.dataset.k)})})}
function simtabs(){$$('.sims').forEach(x=>{const t=$$('[role=tab]',x),p=$$('.sp',x);const show=d=>{d.classList.remove('in');requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('in')))};
  const go=(n,f)=>{t.forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1});p.forEach((d,i)=>{d.hidden=i!==n;if(i===n)show(d)});if(f)t[n].focus()};
  t.forEach((b,i)=>{on(b,'click',()=>go(i));on(b,'keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go((i+d+t.length)%t.length,true)}})});if(t.length)t.forEach((b,i)=>b.tabIndex=i?-1:0);
  if(calm)p.forEach(d=>d.classList.add('in'));else seen(x,()=>show(p.find(d=>!d.hidden)),{threshold:.2})})}
function certs(){const l=$$('.cts li');if(!l.length)return;if(calm)return l.forEach(x=>x.classList.add('in'));seen(l,x=>x.classList.add('in'),{threshold:.3})}
function why(){const w=$('.why2');if(!w)return;const st=$('.stage',w),sh=$$('i',st),li=$$('li',w),T='#2563ec',G='#00c92b',Y='#ffb300',R='#e11d43',M='#e6077e',P='#4d3593',W='#fff';
  // left, top, width, height (percent), corner radius (percent; 50 and over means round), colour, rotation
  const F=[
   [[6,22,56,56,50,T],[38,22,56,56,50,M],[47,47,6,6,50,W],[49,49,2,2,50,W],[49,49,2,2,50,W],[49,49,2,2,50,W],[49,49,2,2,50,W],[49,49,2,2,50,W],[49,49,2,2,50,W],[49,49,2,2,50,W]],
   [[10,10,80,80,50,P],[22,22,56,56,50,W],[33,33,34,34,50,R],[43,43,14,14,50,W],[46,32,48,4,50,Y,-38],[85,7,13,5,50,Y,-82],[87,16,13,5,50,Y,6],[48,48,4,4,50,R],[48,48,4,4,50,R],[48,48,4,4,50,R]],
   [[8,72,26,20,12,T],[37,72,26,20,12,G],[66,72,26,20,12,Y],[8,49,26,20,12,R],[37,49,26,20,12,M],[66,49,26,20,12,P],[22,26,26,20,12,Y],[52,26,26,20,12,T],[37,3,26,20,12,G],[46,9,8,8,50,W]],
   [[33,33,34,34,50,P],[40,2,20,20,50,T],[76,28,20,20,50,G],[63,72,20,20,50,Y],[17,72,20,20,50,R],[4,28,20,20,50,M],[41,48,4,4,50,W],[48,48,4,4,50,W],[55,48,4,4,50,W],[48,48,4,4,50,W]],
   [[6,6,42,42,14,T],[52,6,42,42,14,G],[6,52,42,42,14,Y],[52,52,42,42,14,M],[15,27,24,12,10,W],[62,16,22,16,16,W],[61,35,24,4,50,W],[17,63,20,20,50,W],[69,62,8,22,50,W],[62,69,22,8,50,W]],
   [[4,82,17,14,10,T],[23,68,17,28,8,G],[42,54,17,42,8,Y],[61,40,17,56,8,R],[80,26,17,70,8,M],[83,8,11,11,50,P],[81.5,20,14,6,40,P],[8,76,9,3,50,W],[46,48,9,3,50,W],[65,34,9,3,50,W]]];
  let k=-1;const go=n=>{if(n===k)return;k=n;st.dataset.k=n;li.forEach((l,i)=>l.classList.toggle('on',i===n));F[n].forEach((f,i)=>{const e=sh[i].style;e.left=f[0]+'%';e.top=f[1]+'%';e.width=f[2]+'%';e.height=f[3]+'%';e.borderRadius=f[4]>=50?'999px':f[4]+'%';e.background=f[5];e.transform=`rotate(${f[6]||0}deg)`;e.transitionDelay=i*35+'ms'})};
  const f=raf(()=>{const m=innerHeight*(innerWidth<=900?.68:.5);let n=0;li.forEach((l,i)=>{if(l.getBoundingClientRect().top<m)n=i});go(n)});on(window,'scroll',f,{passive:true});on(window,'resize',f);f();
  li.forEach((l,i)=>on(l,'pointerenter',e=>{if(e.pointerType==='mouse')go(i)}))}

/* ---------- programmes, one at a time ---------- */
function tabs(){const p=$('#pgs');if(!p)return;const t=$$('[role=tab]',p),x=$$('.px',p);const go=(n,foc)=>{t.forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1});x.forEach((d,i)=>d.hidden=i!==n);if(foc)t[n].focus()};
  t.forEach((b,i)=>{on(b,'click',()=>go(i));on(b,'keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go((i+d+t.length)%t.length,true)}})});go(0)}

/* ---------- sliders with one item in the spotlight ---------- */
function covers(){$$('.cf').forEach(c=>{const u=$('ul',c),li=$$('li',u),n=$('.cfn',c);let k=-1,user=false;
  const pos=i=>li[i].offsetLeft-(u.clientWidth-li[i].offsetWidth)/2;
  const draw=raf(()=>{const m=u.scrollLeft+u.clientWidth/2;let b=0,bd=1e9;li.forEach((l,i)=>{const d=(l.offsetLeft+l.offsetWidth/2-m)/l.offsetWidth,q=Math.max(-2.5,Math.min(2.5,d));l.style.setProperty('--d',q.toFixed(3));l.style.setProperty('--a',Math.abs(q).toFixed(3));l.style.zIndex=10-Math.round(Math.abs(q)*3);if(Math.abs(d)<bd){bd=Math.abs(d);b=i}});if(b!==k){k=b;li.forEach((l,i)=>l.classList.toggle('on',i===b));n.textContent=`${b+1} of ${li.length}`}});
  const go=(i,s=true)=>u.scrollTo({left:pos((i+li.length)%li.length),behavior:s&&!calm?'smooth':'instant'});
  on(u,'scroll',draw,{passive:true});on(window,'resize',()=>{go(Math.max(0,k),false);draw()});
  $$('.cfc button',c).forEach(b=>on(b,'click',()=>{user=true;go(k+ +b.dataset.d)}));
  li.forEach((l,i)=>{on(l,'click',e=>{if(i!==k){e.preventDefault();e.stopPropagation();user=true;go(i)}},true);const a=$('a',l);if(a)on(a,'focus',()=>{if(i!==k&&a.matches(':focus-visible'))go(i)})});on(u,'pointerdown',()=>user=true);
  go(+c.dataset.start||0,false);draw();if(c.dataset.auto&&!calm){let v=false;const io=new IntersectionObserver(e=>v=e[0].isIntersecting,{threshold:.4});io.observe(c);off.push(()=>io.disconnect());every(3400,()=>{if(v&&!user&&!document.hidden)go(k+1)})}})}

/* ---------- School of Media: scenes driven by the scroll ---------- */
function scenes(){const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=t=>t*t*(3-2*t),all=$$('.pinx');if(calm)all.forEach(x=>x.classList.add('still'));
  const jobs=[],near=(el,f)=>jobs.push(()=>{const r=el.getBoundingClientRect();if(r.bottom>-200&&r.top<innerHeight+200)f(r)}),pin=(s,f)=>{const el=$(s);if(el)near(el,r=>f(cl(-r.top/(r.height-innerHeight)),r))};
  // moving words, two rows in opposite directions
  const k=$$('.kin div');near($('.kin'),r=>{const t=innerHeight-r.top;k[0].style.transform=`translateX(${-t*.75}px)`;k[1].style.transform=`translateX(${-k[1].scrollWidth*.5+t*.75}px)`});
  // page position as a video playhead
  const pb=$('.play-bar'),pt=$('b',pb);jobs.push(()=>{const m=document.documentElement.scrollHeight-innerHeight,p=cl(scrollY/m),s=Math.round(p*60);pb.classList.toggle('on',scrollY>innerHeight*.9);pb.style.setProperty('--p',p);pt.textContent=`00:${String(s).padStart(2,'0')}`;pt.style.transform=`translateX(${p*(innerWidth-60)}px)`});
  // into the camera screen: the picture inside the screen grows until it is the whole page
  const fl=$('.fly'),bg=$('.bg',fl),lc=$('.lcd',fl),t1=$('h2',fl),t2=$('.on2',fl),st=$('.st',fl);const fly=p=>{const W=st.clientWidth,H=st.clientHeight,w=Math.max(W,H*1.778),h=w/1.778,B=[.14*w,.344*h,.253*w,.293*h],cx=B[0]+B[2]/2,cy=B[1]+B[3]/2,ox=cl(W/2-cx,W-w,0),oy=(H-h)/2,t=ez(cl((p-.1)/.68)),K=1.04*Math.max(W/B[2],H/B[3]),z=Math.pow(K,t),px=(cx+ox)*(1-t)+W/2*t,py=(cy+oy)*(1-t)+H/2*t,m=t*t*t*t;
    bg.style.cssText=`width:${w}px;height:${h}px;transform:translate(${px-cx*z}px,${py-cy*z}px) scale(${z})`;const a=[px-B[2]*z/2,py-B[3]*z/2,B[2]*z,B[3]*z],F=[0,0,W,H],q=a.map((v,i)=>v+(F[i]-v)*m);lc.style.cssText=`left:${q[0]}px;top:${q[1]}px;width:${q[2]}px;height:${q[3]}px;rotate:${1-t}deg;--e:${t}`;t1.style.opacity=1-cl(p*4-.3);t1.style.transform=`translateX(${p*260}px)`;t2.style.opacity=cl((p-.8)*8)};if(calm)fly(0);else pin('.fly',fly);
  // the grade wipes across by itself until someone takes hold of it
  const cu=$('#cut'),pc=$('.gw .pic');let held=false;on(cu,'input',()=>held=true);if(!calm)near(pc,r=>{if(held)return;const v=88-66*ez(cl((innerHeight-r.top)/(innerHeight*1.15)));cu.value=v;pc.style.setProperty('--cut',v+'%')});
  // script to screen
  const s2=$('.s2s'),fr=$('.fr5',s2),pr=$('pre',fr),ly=$$('.fr5>div',s2),li=$$('li',s2),TX='INT. STUDIO - DAY\n\nTwo friends. Two microphones.\n\n          HOST\n     How did you start?\n\n          GUEST\n     With a phone and a\n     bad idea.\n\n          HOST\n     (laughing)\n     Start there.';
  const s2s=p=>{const v=p*5;pr.textContent=TX.slice(0,Math.round(cl(v/.72+.12)*TX.length));let bar=0,bo=0;ly.forEach((l,i)=>{const x=ez(cl((v-(i+.8))/.5));l.style.setProperty('--x',x);if(x>0&&x<1){bar=x;bo=1}});fr.style.setProperty('--bar',bar);fr.style.setProperty('--bo',bo);$('.fin img',fr).style.transform=`scale(${1.1+cl((v-4)/1)*.35})`;const n=cl(Math.floor(v+.0-.05),0,4);li.forEach((l,i)=>l.classList.toggle('on',i===n))};if(calm)s2s(1);else pin('.s2s',s2s);
  // the film roll
  const ro=$('.strip'),fs=$$('li',ro),wv=$$('.x3 div i',ro),bl=$$('.x5 b',ro),co=$$('.x6 div i',ro);const draw=(q,i)=>{fs[i].style.setProperty('--q',q);if(i===2)wv.forEach((b,j)=>b.style.transform=`scaleY(${(.08+Math.abs(Math.sin(j*.55+q*15)*Math.sin(j*.21+q*9))*.92).toFixed(3)})`);if(i===4)bl.forEach((b,j)=>{const t=cl(q*1.25-j*.045),u=t*2.5,y=Math.abs(Math.cos(u*Math.PI))*Math.exp(-u*.5);b.style.left=10+t*80+'%';b.style.top=72-y*44+'%';b.style.opacity=1-j*.12});if(i===5)co.forEach((b,j)=>{const w=.35+.65*Math.abs(Math.sin(j*.32+q*5));b.style.background=`hsl(${j*30+q*140} ${Math.round(cl(q*1.6)*88)}% 54%)`;b.style.transform=`scaleY(${w})`})};
  if(calm)fs.forEach((_,i)=>draw(.55,i));else pin('.roll',p=>{ro.style.transform=`translateX(${-p*(ro.offsetWidth-innerWidth)}px)`;fs.forEach((f,i)=>{const r=f.getBoundingClientRect();draw(cl((innerWidth-r.left)/(innerWidth+r.width)),i)})});
  // the phone turns to face you, the posters stand up
  const ph=$('.phn'),po=$$('.pst2');if(!calm){const pw=ph.parentNode;near(pw,r=>ph.style.setProperty('--s',ez(cl((innerHeight-r.top)/(innerHeight*.72)))));const ul=$('.now2 ul');near(ul,r=>po.forEach((x,i)=>{const s=ez(cl((innerHeight*(1-(innerWidth>900?i*.1:0))-r.top)/(innerHeight*.6)));x.style.setProperty('--s',s);x.classList.toggle('mv',s<1)}))}
  // credits, then the iris opens on the enquiry form
  const ps=$$('.crds p'),ir=$('.iris');if(!calm)pin('.crds',(p,r)=>{const a=cl((innerHeight-r.top)/r.height*1.0);ps.forEach((x,i)=>{const t=1-cl((p-.02-i*.09)/.24);x.style.transform=`translateX(${(i%2?1:-1)*t*t*60}vw)`;$('b',x).style.setProperty('--w',Math.round(100+800*(1-t)))});ir.style.clipPath=`circle(${ez(cl((p-.68)/.3))*75}% at 50% 50%)`});
  const run=()=>jobs.forEach(f=>f()),f=raf(run);on(window,'scroll',f,{passive:true});on(window,'resize',f);run();fonts.then(run)}

function centres(){const s=$('.seg');if(!s)return;on(s,'click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',s).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.ctr li').forEach(l=>l.hidden=b.dataset.g!=='all'&&l.dataset.g!==b.dataset.g)})}
function lms(){const b=$('#lms');if(!b)return;if(C.LMS_URL){b.innerHTML=`<p class="lead">Taking you to the learning portal. If nothing happens, use the button.</p><div class="row" style="margin-top:26px"><a class="btn white" href="${esc(C.LMS_URL)}">Open the LMS</a></div>`;if(!framed)setTimeout(()=>location.href=C.LMS_URL,1400)}}

/* ---------- page set-up ---------- */
const fonts=Promise.race([document.fonts?document.fonts.load('700 20px Archivo').catch(()=>{}):0,new Promise(r=>setTimeout(r,900))]);
function init(){ fonts.then(()=>$$('main h1:not(.plain),main h2:not(.plain)').forEach(ramp));hero();nums();pres();simtabs();certs();why();tabs();covers();journey();finder();scrollers();forms();pixels();sql();pnl();ads();flow();media();centres();lms();head();
  $$('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa)) }
const hd=$('.hd');let ly=0;
function head(){hd.classList.remove('open','up');const s=document.body.dataset.solid==='1';hd.classList.toggle('solid',s||scrollY>60);$$('.nav>a,.drop a').forEach(a=>{new URL(a.href).pathname===cur&&!new URL(a.href).hash?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')})}
addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('solid',document.body.dataset.solid==='1'||y>60);if(Math.abs(y-ly)>8){const u=y>ly&&y>500;hd.classList.toggle('up',u);if(u&&!hd.classList.contains('open'))dt.open=false;ly=y}},{passive:true});
const dt=$('.nav details');dt.addEventListener('toggle',()=>hd.classList.toggle('menu',dt.open&&!hd.classList.contains('open')));$$('.drop a').forEach((a,i)=>{const f=()=>{$$('.pv>div').forEach((d,k)=>d.classList.toggle('on',k===i));$$('.drop a').forEach(x=>x.classList.toggle('on',x===a))};a.addEventListener('pointerenter',f);a.addEventListener('focus',f)});
$('.mb').addEventListener('click',()=>{const o=hd.classList.toggle('open');$('.mb').setAttribute('aria-expanded',o);$('.nav details').open=o;document.documentElement.style.overflow=o?'hidden':''});
document.addEventListener('click',e=>{const d=$('.nav details');if(d.open&&!hd.classList.contains('open')&&!e.target.closest('.nav details,.mb'))d.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('.nav details').open=false;if(hd.classList.contains('open'))$('.mb').click()}});

/* ---------- moving between pages: a pulse line crosses, swells to fill the screen, then parts ---------- */
const wipe=(()=>{const el=$('.wipe'),pa=$('path',el),lg=$('img',el)||el.appendChild(Object.assign(document.createElement('img'),{alt:''})),K=['tech','finance','marketing','business','people','media'];['beat',...K].forEach(k=>{const i=new Image();i.src='img/logo-'+k+'-white.svg'});
  const g=(x,c,w,h)=>h*Math.exp(-(((x-c)/w)**2)),e=x=>50-g(x,470,24,5)+g(x,520,16,4)-g(x,565,26,17)+g(x,618,24,12)-g(x,690,32,5),X=[];for(let x=0;x<=1200;x+=10)X.push(x);
  const line=(d,to=1200,m=1)=>X.filter(x=>x<=to).map(x=>x+' '+(50+(e(x)-50)*m+d).toFixed(2)),band=(h,to)=>{const m=Math.max(.12,1-h/34),a=line(-h,to,1),b=line(h,to,m).reverse();return 'M'+a.join('L')+'L'+b.join('L')+'Z'},gap=h=>'M0 -2L1200 -2L'+line(-h).reverse().join('L')+'ZM0 102L1200 102L'+line(h).reverse().join('L')+'Z';
  const run=(ms,f)=>new Promise(r=>{let on=true;const t0=performance.now(),tick=()=>{if(!on)return;f(Math.min(1,(performance.now()-t0)/ms));requestAnimationFrame(tick)};tick();setTimeout(()=>{on=false;f(1);r()},ms)});
  const hold=ms=>new Promise(r=>setTimeout(r,ms)),reset=()=>{el.className='wipe';pa.setAttribute('d','')};
  const key=u=>{const k=u.pathname.split('/').pop().replace('.html','').replace('school-of-','');return K.includes(k)?k:''},paint=s=>{s?el.dataset.s=s:delete el.dataset.s;lg.src='img/logo-'+(s||'beat')+'-white.svg'};
  return{reset,key,cover(s){paint(s);el.className='wipe on name'+(calm?' calm':'');if(!calm)pa.setAttribute('d','M0 -2H1200V102H0Z')},async close(u){paint(key(u));if(calm){el.className='wipe on calm';await hold(30);el.classList.add('name');await hold(520);return}el.className='wipe on';
      await run(300,p=>pa.setAttribute('d',band(.35+p*.9,p*1210)));setTimeout(()=>el.classList.add('name'),240);await run(400,p=>pa.setAttribute('d',band(1.25+Math.pow(p,2.6)*72,1200)));await hold(620)},
    async open(){if(calm){el.classList.add('open');await hold(260);reset();return}el.classList.add('open');await run(520,p=>pa.setAttribute('d',gap((1-Math.pow(1-p,2.4))*72)));reset()}}})();

let cur=new URL(document.baseURI).pathname,busy=false;const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
async function go(url,push=true){ if(busy)return;busy=true;const u=new URL(url,BASE);
  let shut=Promise.resolve();try{const got=fetch(u.href.split('#')[0]).then(r=>{if(!r.ok)throw 0;return r.text()});shut=wipe.close(u).catch(()=>{});document.documentElement.style.overflow='';
    const [html]=await Promise.all([got,shut]);const doc=new DOMParser().parseFromString(html,'text/html'),mn=$('main',doc);if(!mn)throw 0;
    off.forEach(f=>f());off=[];$('main').replaceWith(document.adoptNode(mn));document.title=doc.title;for(const k of['s','solid','page'])doc.body.dataset[k]?document.body.dataset[k]=doc.body.dataset[k]:delete document.body.dataset[k];
    cur=u.pathname;if(!framed&&push)history.pushState({},'',u.href);document.documentElement.style.scrollBehavior='auto';scrollTo(0,0);init();const t=u.hash&&$(u.hash);if(t)t.scrollIntoView();document.documentElement.style.scrollBehavior='';
    $('main').focus({preventScroll:true});await wipe.open();busy=false}
  catch(e){await shut;store.set('beat-wipe',wipe.key(u)||'beat');busy=false;location.href=u.href} }
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;const h=a.getAttribute('href');
  if(h[0]==='#'){const t=$(h);if(t){e.preventDefault();hd.classList.contains('open')&&$('.mb').click();t.scrollIntoView();t.querySelector('input,button')?.focus({preventScroll:true})}return}
  if(/^[a-z]+:/i.test(h)||h.startsWith('//'))return;const u=new URL(h,BASE);e.preventDefault();$('.nav details').open=false;if(hd.classList.contains('open'))$('.mb').click();
  if(u.pathname===cur){const t=u.hash&&$(u.hash);t?t.scrollIntoView():scrollTo(0,0);return}go(u.href)});
if(!framed)addEventListener('popstate',()=>go(location.href,false));

/* ---------- opening animation, first visit only ---------- */
const intro=$('.intro');
if(intro&&!calm&&!store.get('beat-in')&&document.body.dataset.page==='home'){store.set('beat-in','1');intro.classList.add('on');document.documentElement.style.overflow='hidden';let d=false;const end=()=>{if(d)return;d=true;intro.classList.add('go');document.documentElement.style.overflow='';init();setTimeout(()=>intro.remove(),750)};intro.addEventListener('click',end);setTimeout(end,2100)}
else{intro?.remove();const wk=store.get('beat-wipe');if(wk){store.set('beat-wipe','');wipe.cover(wk==='beat'?'':wk)}init();if(wk)setTimeout(()=>wipe.open(),350)}
})();
