/* Chalk & Talk Quest: Differentiation Forest MVP
   Scenes: char -> pet -> intro (storybook) -> map (treasure map) -> road (dodge run) -> forest (walk + talk)
           -> flappy (river / canyon / vines) -> back to forest -> guide boss -> map */
{
const $=id=>document.getElementById(id);
const cv=$('cv'),cx=cv.getContext('2d'),W=960,H=540,DPR=Math.min(2.5,window.devicePixelRatio||1);
cv.width=W*DPR;cv.height=H*DPR;
const INK='#222',FELL='"IM Fell English", Georgia, serif',HAND='Caveat, cursive',PH='"Patrick Hand", sans-serif';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* ---------- art ---------- */
const loadImg=src=>{const i=new Image();i.src=src;return i};
const IMG={leeho:loadImg('assets/leeho.png'),rissa:loadImg('assets/rissa.png'),dog:loadImg('assets/dachshund.png')};
const ready=i=>i.complete&&i.naturalWidth>0;
function sprite(c,im,x,feet,h,o={}){if(!ready(im))return false;const w=h*im.naturalWidth/im.naturalHeight;c.save();if(o.alpha!=null)c.globalAlpha=o.alpha;if(o.filter)c.filter=o.filter;
  c.translate(x,feet);if(o.flip)c.scale(-1,1);if(o.rot)c.rotate(o.rot);c.drawImage(im,-w/2,-h,w,h);c.restore();return true}
const hero=(c,x,feet,h,o)=>sprite(c,IMG[S.char||'leeho'],x,feet,h,o);
const pup=(c,x,feet,h,sad,o={})=>sprite(c,IMG.dog,x,feet,h,Object.assign({filter:sad?'grayscale(.7) brightness(.85)':undefined},o));

/* placeholder NPCs in the same flat, outlined style (to be replaced by Lulu's drawings) */
const LOOK={
  guide:{skin:'#c98e62',top:'#b9a06a',pants:'#6d5a3a',hat:'safari',hair:'#3b2a1a',name:'Ranger Ama'},
  jules:{skin:'#e0b48a',top:'stripes',pants:'#2e4a7a',hat:'sailor',hair:'#5a3a1a',name:'Jules'},
  bertrand:{skin:'#a86f48',top:'#d9493a',pants:'#4a4a4a',hat:'band',hair:'#1d1d1d',name:'Big Bertrand',big:1},
  mango:{gorilla:1,name:'Mango'}};
function npc(c,key,x,feet,h){const L=LOOK[key],s=h/100;c.save();c.translate(x,feet);c.scale(s,s);c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=s>2?5.5/s:2.6;
  const P=(f,fn)=>{c.fillStyle=f;c.beginPath();fn();c.fill();c.stroke()};
  if(L.gorilla){P('#3a3330',()=>c.ellipse(0,-42,26,30,0,0,7));P('#3a3330',()=>c.ellipse(-27,-30,9,26,.3,0,7));P('#3a3330',()=>c.ellipse(27,-30,9,26,-.3,0,7));
    P('#3a3330',()=>c.ellipse(-12,-6,10,8,0,0,7));P('#3a3330',()=>c.ellipse(12,-6,10,8,0,0,7));P('#3a3330',()=>c.arc(0,-78,15,0,7));P('#9c8a78',()=>c.ellipse(0,-74,10,8,0,0,7));P('#8c7a6a',()=>c.ellipse(0,-44,15,18,0,0,7));
    c.fillStyle=INK;c.beginPath();c.arc(-5,-81,1.8,0,7);c.arc(5,-81,1.8,0,7);c.arc(-3,-73,1.2,0,7);c.arc(3,-73,1.2,0,7);c.fill();c.restore();return}
  const bw=L.big?30:22;
  P(L.pants,()=>{c.rect(-bw/2,-46,bw/2-1,44);c.rect(1,-46,bw/2-1,44)});P('#333',()=>{c.rect(-bw/2-2,-4,bw/2+2,5);c.rect(1,-4,bw/2+2,5)});
  P(L.top==='stripes'?'#f4f2ea':L.top,()=>c.rect(-bw/2-2,-80,bw+4,36));
  if(L.top==='stripes'){c.strokeStyle='#2e4a7a';c.lineWidth=3;for(let y=-74;y<-46;y+=7){c.beginPath();c.moveTo(-bw/2,y);c.lineTo(bw/2,y);c.stroke()}c.strokeStyle=INK;c.lineWidth=s>2?5.5/s:2.6}
  P(L.skin,()=>c.rect(-bw/2-9,-78,7,L.big?34:28));P(L.skin,()=>c.rect(bw/2+2,-78,7,L.big?34:28));
  if(L.big){P(L.skin,()=>c.ellipse(-bw/2-6,-70,8,9,0,0,7));P(L.skin,()=>c.ellipse(bw/2+6,-70,8,9,0,0,7))}
  P(L.skin,()=>c.arc(0,-92,12,0,7));
  c.fillStyle=L.hair;c.beginPath();c.arc(0,-96,12,Math.PI,0);c.fill();
  if(L.hat==='safari'){P('#c8b27a',()=>c.ellipse(0,-101,20,5,0,0,7));P('#c8b27a',()=>{c.moveTo(-10,-101);c.quadraticCurveTo(0,-118,10,-101)})}
  if(L.hat==='sailor'){P('#f4f2ea',()=>c.rect(-11,-110,22,9));P('#2e4a7a',()=>c.rect(-12,-102,24,3))}
  if(L.hat==='band'){P('#d9493a',()=>c.rect(-12,-99,24,4))}
  c.fillStyle=INK;c.beginPath();c.arc(-4,-92,1.6,0,7);c.arc(4,-92,1.6,0,7);c.fill();c.beginPath();c.arc(0,-88,3.5,.2,Math.PI-.2);c.stroke();
  c.restore()}
function pine(c,x,y,s,shade){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#0003';c.beginPath();c.ellipse(4,2,18,6,0,0,7);c.fill();
  c.fillStyle='#6b4423';c.fillRect(-3,-12,6,14);const L=['#5fae3e','#6cbc45','#7ccb4f'],D=['#2f7a2c','#36852f','#3f9135'];
  for(let k=0;k<3;k++){const yb=-10-k*14,w=20-k*5,ht=24;c.fillStyle=shade?D[k]:L[k];c.beginPath();c.moveTo(-w,yb);c.lineTo(0,yb-ht);c.lineTo(0,yb+2);c.closePath();c.fill();
    c.fillStyle=D[k];c.beginPath();c.moveTo(w,yb);c.lineTo(0,yb-ht);c.lineTo(0,yb+2);c.closePath();c.fill();c.strokeStyle='#1d4a1c';c.lineWidth=1.2;c.beginPath();c.moveTo(-w,yb);c.lineTo(0,yb-ht);c.lineTo(w,yb);c.stroke()}
  c.restore()}
function carSide(c,x,y,s,crashA){c.save();c.translate(x,y);c.scale(s,s);if(crashA)c.rotate(crashA);c.strokeStyle=INK;c.lineWidth=2.5;c.fillStyle='#f6efe0';
  c.beginPath();c.moveTo(-38,0);c.lineTo(-38,-18);c.quadraticCurveTo(-24,-46,6,-44);c.quadraticCurveTo(26,-44,34,-20);c.lineTo(40,-16);c.lineTo(40,0);c.closePath();c.fill();c.stroke();
  c.fillStyle='#c4482f';c.fillRect(-38,-10,78,5);c.fillStyle='#dceaf3';c.beginPath();c.rect(-24,-38,22,16);c.rect(2,-38,22,16);c.fill();c.stroke();
  c.fillStyle='#e8c9a6';c.beginPath();c.arc(-13,-29,5,0,7);c.fill();c.stroke();c.fillStyle=S.char==='rissa'?'#9a5cb8':'#333';c.beginPath();c.arc(-13,-31,5.5,Math.PI,0);c.fill();
  if(!S.away){c.fillStyle='#2a2522';c.beginPath();c.ellipse(14,-28,6,5,0,0,7);c.fill();c.fillStyle='#a8642c';c.beginPath();c.ellipse(18,-26,3,2,0,0,7);c.fill()}
  c.fillStyle='#333';[-22,24].forEach(a=>{c.beginPath();c.arc(a,0,9,0,7);c.fill();c.stroke();c.fillStyle='#bbb';c.beginPath();c.arc(a,0,3.5,0,7);c.fill();c.fillStyle='#333'});c.restore()}
function label(t,x,y,sz,font,col){cx.font=`700 ${sz||26}px ${font||HAND}`;cx.textAlign='center';if(col==='#fff'){cx.lineWidth=4;cx.strokeStyle='#000a';cx.strokeText(t,x,y)}cx.fillStyle=col||INK;cx.fillText(t,x,y)}
function paper(){cx.fillStyle='#f3ecd9';cx.fillRect(0,0,W,H)}
const offscreen=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w*DPR;o.height=h*DPR;const g=o.getContext('2d');g.scale(DPR,DPR);fn(g);return o};

/* ---------- maths content: reworded 9709-style, calculator-free ---------- */
const QTXT='d&sup2;y/dx&sup2; = 12x&sup2; + p. Minimum points at (1, 2) and (&minus;1, 2). Find the other stationary point and its nature.';
const STEPS=[
 {type:'mcq',prompt:'<b>Step 1.</b> Integrate d&sup2;y/dx&sup2; to get dy/dx. Is this step good?',
  options:['dy/dx = 4x&sup3; + px','dy/dx = 4x&sup3; + px + c','dy/dx = 4x&sup3; + p + c','dy/dx = 24x'],correct:1,
  hint:'Check by going backwards: differentiate each option. Which one gives back exactly 12x&sup2; + p? And think about what differentiating does to a constant.'},
 {type:'num',prompt:'<b>Step 2.</b> Using dy/dx = 4x&sup3; + px + c and the minimum points (1, 2) and (&minus;1, 2), what is the value of p?',answer:-4,
  hint:'What is the gradient at a minimum point? Use that fact at x = 1 and at x = &minus;1 to write two equations, then combine them.'},
 {type:'mcq',prompt:'<b>Step 3.</b> Which line gives the other stationary point and its nature?',
  options:['(0, 0), maximum','(0, 3), maximum','(0, 3), minimum','(0, &minus;3), maximum'],correct:1,
  hint:'Integrate once more (new constant!) and use a point you know is on the curve. Which other x makes dy/dx zero? Then look at the sign of d&sup2;y/dx&sup2; there.'}];
const RES=['dy/dx = 4x&sup3; + px + c','dy/dx = 0 at x = &plusmn;1 gives p = &minus;4 and c = 0, so dy/dx = 4x&sup3; &minus; 4x','y = x&#8308; &minus; 2x&sup2; + 3: other stationary point (0, 3), a maximum'];
const card=k=>`<div class="card"><b>Question:</b> ${QTXT}${k>0?'<br><b>Working so far:</b><br>'+RES.slice(0,k).map((r,i)=>`Step ${i+1}: ${r}`).join('<br>'):''}</div>`;
const THEORY=[
 {q:'What does dy/dx tell you about a curve?',o:['The area under the curve','The gradient of the curve at a point','Where the curve crosses the y-axis','The highest value of y'],c:1,h:'Think about what "rate of change" looks like on a graph.'},
 {q:'At a stationary point, dy/dx equals...',o:['1','0','the y-coordinate','it is undefined'],c:1,h:'Picture the very top of a hill. How steep is the ground right there?'},
 {q:'Differentiate x&#8319; with respect to x.',o:['x&#8319;&#8314;&sup1;/(n+1)','nx&#8319;','nx&#8319;&#8315;&sup1;','x&#8319;&#8315;&sup1;'],c:2,h:'Try it on x&sup3; first. What happens to the power, and what appears in front?'},
 {q:'d&sup2;y/dx&sup2; &gt; 0 at a stationary point. What kind of point is it?',o:['Maximum','Minimum','Point of inflexion','You cannot tell'],c:1,h:'Think of y = x&sup2;. What is its second derivative, and what shape is the bottom of the curve?'},
 {q:'What is the derivative of a constant, like 7?',o:['7','7x','1','0'],c:3,h:'Sketch the line y = 7. How steep is it?'},
 {q:'A tangent has gradient m. What is the gradient of the normal?',o:['m','&minus;m','1/m','&minus;1/m'],c:3,h:'The normal is perpendicular to the tangent. What do the gradients of perpendicular lines multiply to?'},
 {q:'Which rule do you use to differentiate (2x + 1)&#8309;?',o:['Chain rule','Product rule','Quotient rule','Power rule only'],c:0,h:'Is it two things multiplied, one divided by another, or one function sitting inside another?'},
 {q:'Differentiate (2x + 1)&#8309;.',o:['5(2x + 1)&#8308;','10(2x + 1)&#8308;','(2x + 1)&#8310;/12','10(2x + 1)&#8309;'],c:1,h:'Deal with the outside power first, then ask: what is the derivative of the inside bracket?'},
 {q:'Which rule do you use to differentiate x&sup2; sin x?',o:['Chain rule','Product rule','Quotient rule','Power rule only'],c:1,h:'Look at how the two parts are joined together.'},
 {q:'Product rule: d/dx (uv) = ...',o:['u&prime;v&prime;','u v&prime; + v u&prime;','u v&prime; &minus; v u&prime;','(u v&prime; &minus; v u&prime;)/v&sup2;'],c:1,h:'Each part gets one turn at being differentiated. Are the two results added or subtracted?'},
 {q:'Quotient rule: d/dx (u/v) = ...',o:['u&prime;/v&prime;','(v u&prime; &minus; u v&prime;)/v&sup2;','(u v&prime; &minus; v u&prime;)/v&sup2;','(v u&prime; + u v&prime;)/v&sup2;'],c:1,h:'The order of the subtraction on top matters: which term starts with the bottom function?'},
 {q:'If dy/dx &gt; 0 for every x, the function is...',o:['increasing','decreasing','constant','stationary everywhere'],c:0,h:'A positive gradient: is the curve heading uphill or downhill as x grows?'},
 {q:'Differentiate &radic;x.',o:['2&radic;x','1/(2&radic;x)','&radic;x/2','(2/3)x<sup>3/2</sup>'],c:1,h:'Rewrite &radic;x as x to a power first, then use the power rule.'}];
let theoryBag=[];const nextTheory=()=>{if(!theoryBag.length)theoryBag=THEORY.map((_,i)=>i).sort(()=>Math.random()-.5);return THEORY[theoryBag.pop()]};

/* helpers in the forest: chat, lesson, warm-up, real step, then a flappy phase */
const HELP=[
 {key:'jules',col:13,ob:'river',ocols:[16,17],phase:'boat',
  talk:[['N','Ahoy! The river ahead is wild, and my boat only carries people who can <b>integrate</b>.'],['P','Integrate? We need to get from d&sup2;y/dx&sup2; back to dy/dx...'],
        ['N','Exactly. Integrating undoes one differentiation. Raise each power by one, divide by the new power, and a constant k becomes kx.'],
        ['N','And never forget <b>+ c</b>. Differentiating wipes constants out, so we have to bring one back.'],['P','Okay, let me try.']],
  warm:{type:'mcq',prompt:'Warm-up: integrate 6x with respect to x.',options:['3x&sup2;','3x&sup2; + c','6','6x&sup2; + c'],correct:1,hint:'Raise the power by one and divide by the new power. Is anything missing at the end?'},
  go:'Hop in! The rapids are rough. Tap to pull the oars and keep us off the rocks!'},
 {key:'bertrand',col:32,ob:'rock',ocols:[35,36],phase:'glider',
  talk:[['N','HALT! This boulder only moves for someone who understands <b>stationary points</b>.'],['P','The question says there are minimum points at x = 1 and x = &minus;1.'],
        ['N','A minimum is a stationary point, so the gradient there is <b>zero</b>. That gives you dy/dx = 0 at both x-values.'],
        ['N','Two points, two equations. Add them or subtract them and the unknowns fall out.'],['P','Got it. Two equations.']],
  warm:{type:'num',prompt:'Warm-up: dy/dx = 2x&sup3; + kx and the curve is stationary at x = 2. Find k.',answer:-8,hint:'Stationary means dy/dx = 0. Substitute x = 2 and solve for k.'},
  go:'Good! I cannot lift this boulder, but I can throw you over it. Grab the glider and tap to stay in the air!'},
 {key:'mango',col:51,ob:'logs',ocols:[54,55],phase:'vine',
  talk:[['N','Ooh ooh! Fallen trees everywhere. Only a <b>maximum-or-minimum</b> expert gets past.'],['P','I need y itself now, then the other stationary point.'],
        ['N','Integrate again for y, with a new constant d. Use a point on the curve to find d.'],
        ['N','Then solve dy/dx = 0 for every x and check d&sup2;y/dx&sup2;: negative means <b>maximum</b>, positive means <b>minimum</b>.'],['P','Let me work it out.']],
  warm:{type:'num',prompt:'Warm-up: dy/dx = 4x(x&sup2; &minus; 1). Apart from x = &plusmn;1, which x makes dy/dx = 0?',answer:0,hint:'A product is zero when one of its factors is zero. Look at each factor.'},
  go:'Hold on to my vines! Tap to swing higher and dodge the trunks!'}];
const GUIDE_COL=61,FCOLS=64,T=32,FW=FCOLS*T,OY=14;

/* ---------- state ---------- */
const KEY='ctq4';
const fresh=()=>({char:null,player:'',pet:'Biscuit',food:3,away:false,diffDone:false,pendingFood:0,mapD:0,
  steps:STEPS.map(()=>({heli:null,att:0,wrong:0,first:null})),theory:{att:0,wrong:0,crashes:0,runs:0},log:[],demo:true,last:Date.now(),warned:false});
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.steps)S=fresh();
const save=()=>{S.last=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const rate=()=>S.demo?1/7200:1/86400; // days of food per real second (test: 2 h = 1 day)
if(S.char&&!S.away)S.food-=Math.max(0,(Date.now()-S.last)/1000)*rate();
const stamp=()=>new Date().toLocaleString([],{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const addLog=t=>{S.log.unshift(stamp()+': '+t);if(S.log.length>80)S.log.length=80;save()};
const record=(i,ok)=>{const s=S.steps[i];s.att++;if(!ok)s.wrong++;if(s.first===null)s.first=ok;save()};
const weak=()=>{const w=S.steps.map((s,i)=>s.wrong>0?i:-1).filter(i=>i>=0);return w.length?w:[0,1,2]};
const heroName=()=>S.char==='rissa'?'Rissa':'Lee Ho',his=()=>S.char==='rissa'?'her':'his';
let scene=S.char?'map':'char';const keys={};

/* ---------- dialogue: visual-novel box with portraits ---------- */
const dlg=$('dlg');let dlgOpen=false,CAST=null;
function setCast(npcKey){CAST={npc:npcKey};$('pL').src=IMG[S.char||'leeho'].src;const c=$('pR').getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,420,840);npc(c,npcKey,210,835,690)}
function show(who,html,buttons){dlgOpen=true;dlg.hidden=false;$('who').textContent=who||'';$('txt').innerHTML=html;$('fb').textContent='';$('fb').className='fb';
  $('vn').hidden=!CAST;if(CAST){const me=who===heroName();$('pL').classList.toggle('dim',!me);$('pR').classList.toggle('dim',me)}
  const o=$('opts');o.innerHTML='';(buttons||[]).forEach(([t,fn])=>{const b=document.createElement('button');b.innerHTML=t;b.onclick=fn;if(buttons.length===1)b.className='solo';o.appendChild(b)});$('dlgIn').scrollTop=0;o.querySelector('button')?.focus()}
function close(){dlgOpen=false;dlg.hidden=true;CAST=null;$('vn').hidden=true}
function talk(who,lines,then){let i=0;const next=()=>{if(i<lines.length)show(who,lines[i++],[['Next &#9656;',next]]);else then()};next()}
function chat(npcKey,lines,then){let i=0;const nm=LOOK[npcKey].name;const next=()=>{if(i<lines.length){const [sp,t]=lines[i++];show(sp==='P'?heroName():nm,t,[['Next &#9656;',next]])}else then()};next()}
const norm=v=>parseFloat(String(v).replace(/[−–]/g,'-').replace(/\s/g,''));
/* test: one try, report result. practice: nudge with a hint and retry until right */
function ask(who,q,test,done){
  const finish=ok=>{const o=$('opts');o.querySelectorAll('button,input').forEach(e=>e.disabled=true);const c=document.createElement('button');c.textContent='Continue';c.onclick=()=>done(ok);o.appendChild(c);c.focus()};
  const judge=(ok,btn)=>{const fb=$('fb');q.onTry&&q.onTry(ok);
    if(ok){fb.className='fb ok';fb.textContent='Correct, that step is good.';btn&&btn.classList.add('ok');finish(true)}
    else if(test){fb.className='fb no';fb.textContent='Not quite. That step needs work.';btn&&btn.classList.add('no');finish(false)}
    else{fb.className='fb no';fb.innerHTML='Not yet. Hint: '+q.hint;btn&&(btn.classList.add('no'),btn.disabled=true)}return ok};
  if(q.type==='mcq')show(who,q.prompt,q.options.map((t,i)=>[t,e=>judge(i===q.correct,e.currentTarget)]));
  else{show(who,q.prompt,[]);const r=document.createElement('div');r.className='row';r.innerHTML='<input inputmode="decimal" aria-label="Your answer" placeholder="your answer"><button>Check</button>';
    $('opts').appendChild(r);const inp=r.querySelector('input'),b=r.querySelector('button');
    const go=()=>{if(inp.value.trim()==='')return;if(!judge(Math.abs(norm(inp.value)-q.answer)<1e-9)&&!test)inp.select()};b.onclick=go;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};inp.focus()}}
STEPS.forEach((s,i)=>s.onTry=ok=>record(i,ok));
const stepQ=k=>Object.assign({},STEPS[k],{prompt:card(k)+STEPS[k].prompt});
function conceptQ(title,lead,done){const t=nextTheory();ask(title,{type:'mcq',prompt:lead+'<br><br>'+t.q,options:t.o,correct:t.c,hint:t.h,onTry:ok=>{S.theory.att++;if(!ok)S.theory.wrong++;save()}},false,done)}

/* ---------- treasure map: one continuous route ---------- */
const ISLES=[
 {k:'home',name:'Home Harbour',x:140,y:350,rx:90,ry:62,land:'#d8c27c',deco:'house'},
 {k:'forest',name:'Differentiation Forest',x:350,y:215,rx:120,ry:80,land:'#a9bd63',deco:'pines'},
 {k:'store1',name:'Store',x:470,y:345,rx:48,ry:34,land:'#d2bb76',deco:'hut'},
 {k:'city',name:'Integration City',x:605,y:225,rx:105,ry:70,land:'#cdb06c',deco:'towers'},
 {k:'store2',name:'Store',x:700,y:370,rx:44,ry:32,land:'#d2bb76',deco:'hut'},
 {k:'cove',name:'Circular Measure Cove',x:820,y:260,rx:80,ry:58,land:'#c9b878',deco:'palms'},
 {k:'peaks',name:'Trigonometry Peaks',x:790,y:440,rx:90,ry:48,land:'#c7a66a',deco:'peaks'}];
const ROUTE=[[140,360],[200,320],[260,270],[330,232],[400,262],[455,330],[470,350],[520,320],[580,250],[605,240],[650,300],[690,360],[700,375],[760,320],[815,270],[820,265],[830,330],[810,400],[790,440]];
const STOPS={home:0,forest:3,store1:6,city:9,store2:12,cove:15,peaks:18};
const RL=[0];for(let i=1;i<ROUTE.length;i++)RL.push(RL[i-1]+Math.hypot(ROUTE[i][0]-ROUTE[i-1][0],ROUTE[i][1]-ROUTE[i-1][1]));
const NODE_D=Object.fromEntries(Object.entries(STOPS).map(([k,i])=>[k,RL[i]]));
const posAt=d=>{d=clamp(d,0,RL[RL.length-1]);let i=1;while(i<RL.length-1&&RL[i]<d)i++;const t=(d-RL[i-1])/(RL[i]-RL[i-1]||1);return{x:ROUTE[i-1][0]+(ROUTE[i][0]-ROUTE[i-1][0])*t,y:ROUTE[i-1][1]+(ROUTE[i][1]-ROUTE[i-1][1])*t}};
const maxD=()=>S.diffDone?NODE_D.city:NODE_D.forest;
const status=k=>k==='home'?'done':k==='forest'?(S.diffDone?'done':'open'):k==='store1'?(S.diffDone?'open':'locked'):k==='city'?(S.diffDone?'next':'locked'):'locked';
let car={d:S.mapD||0,target:null,near:'home',runFlag:false,face:1,warnAt:-1};
function islePoly(I){seed=I.x*7+I.y;const pts=[];for(let a=0;a<6.28;a+=.22){const r=.78+rnd()*.32;pts.push([I.x+Math.cos(a)*I.rx*r,I.y+Math.sin(a)*I.ry*r])}return pts}
let MAPBG=null;
function buildMap(){MAPBG=offscreen(W,H,g=>{
  const sea=g.createLinearGradient(0,0,0,H);sea.addColorStop(0,'#2a86ad');sea.addColorStop(1,'#46b2c9');g.fillStyle=sea;g.fillRect(0,0,W,H);
  g.strokeStyle='#ffffff55';g.lineWidth=2;seed=3;for(let i=0;i<60;i++){const x=rnd()*W,y=rnd()*H;g.beginPath();g.arc(x,y,6,Math.PI*1.1,Math.PI*1.9);g.stroke()}
  // torn parchment
  seed=11;g.beginPath();const E=[];for(let x=28;x<=932;x+=14)E.push([x,18+rnd()*10]);for(let y=18;y<=522;y+=14)E.push([928+rnd()*8,y]);for(let x=932;x>=28;x-=14)E.push([x,512+rnd()*10]);for(let y=522;y>=18;y-=14)E.push([24+rnd()*8,y]);
  E.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();const pg=g.createRadialGradient(480,270,120,480,270,560);pg.addColorStop(0,'#f3e3b6');pg.addColorStop(.7,'#e4c98d');pg.addColorStop(1,'#b88a4a');
  g.fillStyle=pg;g.fill();g.strokeStyle='#7a5228';g.lineWidth=3;g.stroke();g.save();g.clip();
  seed=5;for(let i=0;i<40;i++){g.fillStyle=`rgba(120,80,30,${.03+rnd()*.05})`;g.beginPath();g.arc(rnd()*W,rnd()*H,10+rnd()*60,0,7);g.fill()}
  g.strokeStyle='#8a6a3a33';g.lineWidth=1;for(let x=60;x<W;x+=60){g.beginPath();g.moveTo(x,20);g.lineTo(x,520);g.stroke()}for(let y=60;y<H;y+=60){g.beginPath();g.moveTo(20,y);g.lineTo(940,y);g.stroke()}
  g.strokeStyle='#7a5228';g.lineWidth=2;g.strokeRect(48,40,864,460);g.lineWidth=1;g.strokeRect(54,46,852,448);
  ISLES.forEach(I=>{const P=islePoly(I),path=()=>{g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()};
    g.save();path();g.strokeStyle='#7a522855';g.lineWidth=9;g.setLineDash([3,6]);g.stroke();g.restore();
    path();g.fillStyle=I.land;g.fill();g.strokeStyle='#6b4a22';g.lineWidth=2;g.stroke();
    g.save();path();g.clip();g.fillStyle='#8aa64a66';seed=I.x;for(let i=0;i<6;i++){g.beginPath();g.arc(I.x+(rnd()-.5)*I.rx,I.y+(rnd()-.5)*I.ry,10+rnd()*20,0,7);g.fill()}g.restore();
    const d=I.deco;seed=I.y;
    if(d==='pines')for(let i=0;i<9;i++)pine(g,I.x-80+i*20+rnd()*6,I.y-10+((i%3)-1)*22+rnd()*8,.55,i%2);
    if(d==='towers')[[-50,40],[-25,58],[0,48],[25,66],[50,38]].forEach(([dx,h])=>{g.fillStyle='#e9dfc6';g.strokeStyle='#5a4426';g.lineWidth=1.5;g.fillRect(I.x+dx-9,I.y+10-h,18,h);g.strokeRect(I.x+dx-9,I.y+10-h,18,h);for(let y=I.y+14-h;y<I.y;y+=9){g.strokeRect(I.x+dx-4,y,7,4)}});
    if(d==='house'){g.fillStyle='#efe2c4';g.strokeStyle='#5a4426';g.lineWidth=1.6;g.fillRect(I.x-58,I.y-28,34,22);g.strokeRect(I.x-58,I.y-28,34,22);g.fillStyle='#b5543a';g.beginPath();g.moveTo(I.x-63,I.y-26);g.lineTo(I.x-41,I.y-44);g.lineTo(I.x-19,I.y-26);g.closePath();g.fill();g.stroke()}
    if(d==='hut'){g.fillStyle='#efe2c4';g.strokeStyle='#5a4426';g.lineWidth=1.5;g.fillRect(I.x+6,I.y-24,22,16);g.strokeRect(I.x+6,I.y-24,22,16);g.fillStyle='#9b6a3a';g.beginPath();g.moveTo(I.x+2,I.y-22);g.lineTo(I.x+17,I.y-34);g.lineTo(I.x+32,I.y-22);g.closePath();g.fill();g.stroke()}
    if(d==='palms')for(let i=0;i<4;i++){const x=I.x-40+i*22,y=I.y+8;g.strokeStyle='#6b4a22';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+4,y-14,x+2,y-24);g.stroke();g.strokeStyle='#4f7a2a';for(let a=-2;a<=2;a++){g.beginPath();g.moveTo(x+2,y-24);g.quadraticCurveTo(x+2+a*7,y-32,x+2+a*11,y-22);g.stroke()}}
    if(d==='peaks')for(let i=0;i<5;i++){const x=I.x-55+i*26,h=26+(i%2)*14;g.fillStyle='#b9a27a';g.strokeStyle='#5a4426';g.lineWidth=1.5;g.beginPath();g.moveTo(x-16,I.y+12);g.lineTo(x,I.y+12-h);g.lineTo(x+16,I.y+12);g.closePath();g.fill();g.stroke();g.fillStyle='#f4efe3';g.beginPath();g.moveTo(x-5,I.y+12-h+9);g.lineTo(x,I.y+12-h);g.lineTo(x+5,I.y+12-h+9);g.fill()}});
  // compass rose
  g.save();g.translate(860,452);g.strokeStyle='#5a3a1a';g.lineWidth=1.5;g.beginPath();g.arc(0,0,34,0,7);g.stroke();g.beginPath();g.arc(0,0,27,0,7);g.stroke();
  for(let k=0;k<8;k++){g.save();g.rotate(k*Math.PI/4);const L=k%2?24:42;g.fillStyle=k%2?'#c9a060':'#7a4a20';g.beginPath();g.moveTo(0,-L);g.lineTo(6,0);g.lineTo(-6,0);g.closePath();g.fill();g.stroke();g.restore()}
  g.font=`700 22px ${FELL}`;g.fillStyle='#5a3a1a';g.textAlign='center';g.fillText('N',0,-48);g.restore();
  // title ribbon
  g.fillStyle='#e9d29c';g.strokeStyle='#6b4a22';g.lineWidth=2;g.beginPath();g.moveTo(300,52);g.lineTo(660,52);g.lineTo(680,72);g.lineTo(660,92);g.lineTo(300,92);g.lineTo(280,72);g.closePath();g.fill();g.stroke();
  g.font=`400 34px ${FELL}`;g.fillStyle='#5a3a1a';g.textAlign='center';g.fillText('The Chalk & Talk Isles',480,83);
  g.restore()})}
function flag(x,y,st){cx.strokeStyle='#3a2a1a';cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,y-30);cx.stroke();
  cx.fillStyle=st==='done'?'#3f8a3a':st==='locked'?'#2a2a2a':'#d03a2a';cx.beginPath();cx.moveTo(x,y-30);cx.quadraticCurveTo(x+12,y-34,x+20,y-26);cx.quadraticCurveTo(x+10,y-22,x,y-19);cx.closePath();cx.fill();cx.stroke()}
function drawMap(){if(!MAPBG)buildMap();cx.drawImage(MAPBG,0,0,W,H);
  cx.save();cx.setLineDash([7,7]);cx.strokeStyle='#8a2a1a';cx.lineWidth=3;cx.beginPath();ROUTE.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.stroke();cx.restore();
  const md=maxD();cx.save();cx.strokeStyle='#8a2a1a';cx.lineWidth=4;cx.beginPath();for(let d=0;d<=md;d+=6){const p=posAt(d);d?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y)}cx.stroke();cx.restore();
  ISLES.forEach(I=>{const p=posAt(NODE_D[I.k]),st=status(I.k);flag(p.x+2,p.y-4,st);
    cx.font=`400 ${I.k.startsWith('store')?17:21}px ${FELL}`;cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='#f3e3b6';const ty=I.y+I.ry*.95+16;cx.strokeText(I.name,I.x,ty);cx.fillStyle='#3a2a1a';cx.fillText(I.name,I.x,ty);
    if(I.k==='store1'&&S.pendingFood>0){cx.font=`700 18px ${HAND}`;cx.fillStyle='#8a2a1a';cx.fillText('food waiting!',I.x,ty+18)}});
  if(S.away){const p=posAt(0);pup(cx,p.x+40,p.y-8,30,true);label('z z',p.x+62,p.y-40,18)}
  const p=posAt(car.d);carSide(cx,p.x,p.y+6,.62);
  cx.font=`400 18px ${FELL}`;cx.fillStyle='#3a2a1a';cx.textAlign='center';cx.fillText('Arrow keys to travel the route, or tap a flag',480,486)}
function stepMap(dt){if(dlgOpen)return;const prev=car.d;let v=0;
  if(car.target!=null){const dd=car.target-car.d;if(Math.abs(dd)<3){car.d=car.target;car.target=null}else v=Math.sign(dd)}
  else{v=((keys.right||keys.up)?1:0)-((keys.left||keys.down)?1:0)}
  if(v){car.d=clamp(car.d+v*170*dt,0,maxD());if(v>0&&car.d>=maxD()-.5&&car.warnAt!==maxD()){car.warnAt=maxD()}}
  S.mapD=car.d;
  const mid=(NODE_D.home+NODE_D.forest)/2;if(car.d<mid-40)car.runFlag=false;
  if(prev<mid&&car.d>=mid&&!car.runFlag&&!S.away){car.runFlag=true;car.target=null;startRoad();return}
  let hit=null;for(const k in NODE_D)if(Math.abs(NODE_D[k]-car.d)<4)hit=k;
  if(hit&&hit!==car.near){car.near=hit;car.target=null;keys.left=keys.right=keys.up=keys.down=false;arrive(hit)}if(!hit)car.near=null}
function mapClick(x,y){let best=null,bd=60;ISLES.forEach(I=>{const p=posAt(NODE_D[I.k]),d=Math.min(Math.hypot(p.x-x,p.y-20-y),Math.hypot(I.x-x,I.y-y));if(d<bd){bd=d;best=I.k}});
  if(!best)return;const st=status(best);if(st==='locked'){show(ISLES.find(I=>I.k===best).name,best==='store1'?'This store opens once you clear Differentiation Forest.':'This island is locked. Clear the chapters before it to sail here.',[['OK',close]]);return}
  if(Math.abs(NODE_D[best]-car.d)<4){car.near=null;arrive(best);return}car.target=clamp(NODE_D[best],0,maxD())}
function arrive(k){
  if(k==='forest')forestGate();
  else if(k==='store1'){if(S.away)show('Store','Your dog is at home recovering. Bring them back first.',[['OK',close]]);
    else if(S.pendingFood>0){S.food=Math.max(0,S.food)+S.pendingFood;addLog(`Fed ${S.pet}: ${S.pendingFood} days of food`);S.pendingFood=0;S.warned=false;save();
      show('Store',`Crunch crunch! ${esc(S.pet)} is full: <b>${S.food.toFixed(1)} days</b> of food. That lasts until your next chapter is due.`,[['Yay',close]])}
    else show('Store',S.diffDone?'Sold out for now. The next store restocks when you finish Integration City.':'Clear Differentiation Forest to earn food here.',[['OK',close]])}
  else if(k==='home'){if(S.away)show('Home',`${esc(S.pet)} ran out of food and came home to recover. Your teacher has been notified.<br>To bring ${esc(S.pet)} back, redo your weak steps: <b>${weak().map(i=>'step '+(i+1)).join(', ')}</b>.`,[['Start rescue mission',()=>{close();enterForest('rescue',0)}],['Later',close]]);
    else show('Home',`Home sweet home. ${esc(S.pet)} has <b>${Math.max(0,S.food).toFixed(1)} days</b> of food left.`,[['OK',close]])}
  else if(k==='city')show('Integration City','Integration City is being built right now. It opens in the next update!',[['OK',close]])}

/* ---------- storybook intro: old book on a desk, drag the corner to turn ---------- */
let B=null,DESK=null;
const PAGES=()=>[
 {pic:'play',txt:`Once upon a time, in a little house at the end of a winding road, lived ${heroName()} and a small dachshund called ${S.pet}. Every afternoon they raced across the meadow, chasing the same old red ball.`},
 {pic:'study',txt:`${S.pet} was always there. On sunny days, on rainy days, and through long nights of homework, curled up at ${heroName()}'s feet while the lamp burned late.`},
 {pic:'bowl',txt:`But one morning the food bowl was empty. In this land, food only comes to those who master their chapters, one island at a time.`},
 {pic:'road',txt:`So ${heroName()} picked up ${his()} pencil, whistled for ${S.pet}, and set off down the road toward Differentiation Forest. Our story begins...`}];
function startIntro(){B={page:0,t:0,open:0,typed:0,turn:0,dir:1,drag:null,anim:0,pages:PAGES()};scene='intro'}
function endIntro(){B=null;scene='map';talk('Welcome',[`${esc(S.player||'Hi')}${S.player?', meet':'! Meet'} ${esc(S.pet)}! They have <b>3 days</b> of food. Finish chapters to earn more.`,'Use the arrow keys (or tap a flag) to travel the map. Your first stop is <b>Differentiation Forest</b>.'],close)}
function turnTo(dir){if(!B||B.anim)return;if(dir>0&&B.page>=B.pages.length-1){endIntro();return}if(dir<0&&B.page===0)return;B.dir=dir;B.anim=1}
function introClick(){if(!B)return;if(B.open<1){B.open=1;return}const p=B.pages[B.page];if(B.typed<p.txt.length){B.typed=p.txt.length;return}turnTo(1)}
function buildDesk(){DESK=offscreen(W,H,g=>{const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#5b3a22');gr.addColorStop(1,'#3a2414');g.fillStyle=gr;g.fillRect(0,0,W,H);
  seed=21;g.strokeStyle='#00000026';for(let i=0;i<90;i++){g.lineWidth=1+rnd()*2;const y=rnd()*H;g.beginPath();g.moveTo(0,y);for(let x=0;x<=W;x+=40)g.lineTo(x,y+Math.sin(x/120+i)*4);g.stroke()}
  const v=g.createRadialGradient(480,270,200,480,270,620);v.addColorStop(0,'#0000');v.addColorStop(1,'#000a');g.fillStyle=v;g.fillRect(0,0,W,H)})}
const BK={x0:34,x1:926,y0:18,y1:522,sp:480};
function pageBg(g,x0,x1,left){const gr=g.createLinearGradient(x0,0,x1,0);const e='#cdb48a',m='#f4ead2';if(left){gr.addColorStop(0,e);gr.addColorStop(.06,m);gr.addColorStop(.9,'#eee2c4');gr.addColorStop(1,'#cdb78f')}else{gr.addColorStop(0,'#cdb78f');gr.addColorStop(.1,'#eee2c4');gr.addColorStop(.94,m);gr.addColorStop(1,e)}g.fillStyle=gr;g.fillRect(x0,BK.y0+10,x1-x0,BK.y1-BK.y0-20)}
function scroll(g,x,y,flip){g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.strokeStyle='#8a5a3a';g.lineWidth=2.2;g.beginPath();g.moveTo(0,-120);g.bezierCurveTo(-14,-90,14,-60,0,-30);g.bezierCurveTo(-14,0,14,30,0,60);g.bezierCurveTo(-14,90,14,110,0,130);g.stroke();
  [-120,-30,60,130].forEach(yy=>{g.beginPath();g.arc(6,yy,6,Math.PI,Math.PI*2.6);g.stroke()});g.restore()}
const ILL=document.createElement('canvas'),MSK=document.createElement('canvas');
function redraw(cv2,w,h,fn){if(cv2.width!==w*DPR){cv2.width=w*DPR;cv2.height=h*DPR}const g=cv2.getContext('2d');g.setTransform(DPR,0,0,DPR,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);fn(g);return cv2}
function illustration(kind,t){const w=780,h=270;return redraw(ILL,w,h,g=>{
  if(kind==='play'){const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#a9d6ea');sky.addColorStop(1,'#e7f2d8');g.fillStyle=sky;g.fillRect(0,0,w,h);
    g.fillStyle='#f6d36a';g.beginPath();g.arc(110,60,30,0,7);g.fill();g.fillStyle='#8cc65a';g.beginPath();g.moveTo(0,190);g.quadraticCurveTo(200,140,420,180);g.quadraticCurveTo(620,215,780,170);g.lineTo(780,270);g.lineTo(0,270);g.fill();
    g.fillStyle='#6fb048';g.beginPath();g.moveTo(0,230);g.quadraticCurveTo(390,200,780,235);g.lineTo(780,270);g.lineTo(0,270);g.fill();[640,690,600].forEach((x,i)=>pine(g,x,190+i*6,1.3,i%2));
    const ph=(t*.9)%1,bx=300+ph*220,by=200-Math.sin(ph*Math.PI)*120;hero(g,250,262,200);pup(g,420+Math.sin(t*2.4)*70,262,58,false);g.fillStyle='#c4482f';g.strokeStyle=INK;g.beginPath();g.arc(bx,by,9,0,7);g.fill();g.stroke()}
  if(kind==='study'){g.fillStyle='#2c2a3a';g.fillRect(0,0,w,h);g.fillStyle='#3a3548';g.fillRect(0,200,w,70);g.fillStyle='#1c2440';g.fillRect(90,40,120,110);g.strokeStyle='#8a6a4a';g.lineWidth=5;g.strokeRect(90,40,120,110);g.beginPath();g.moveTo(150,40);g.lineTo(150,150);g.stroke();
    g.fillStyle='#f6e7a8';g.beginPath();g.arc(180,70,14,0,7);g.fill();const lamp=g.createRadialGradient(470,120,10,470,120,240);lamp.addColorStop(0,'#ffe9a866');lamp.addColorStop(1,'#0000');g.fillStyle=lamp;g.fillRect(0,0,w,h);
    g.fillStyle='#7a5434';g.fillRect(380,170,240,14);g.fillRect(392,184,10,80);g.fillRect(598,184,10,80);g.fillStyle='#f4efe0';g.fillRect(440,160,70,10);g.strokeStyle='#5a3a1a';g.lineWidth=3;g.beginPath();g.moveTo(590,170);g.lineTo(580,110);g.lineTo(552,98);g.stroke();
    g.fillStyle='#f6d36a';g.beginPath();g.moveTo(540,92);g.lineTo(566,88);g.lineTo(560,112);g.closePath();g.fill();hero(g,330,262,205);pup(g,500,262,50,false,{alpha:.95});g.font=`700 26px ${HAND}`;g.fillStyle='#f6e7a8';g.fillText('z',548+Math.sin(t*2)*4,212-(t*18%30))}
  if(kind==='bowl'){g.fillStyle='#efe0c0';g.fillRect(0,0,w,h);g.fillStyle='#d7c29a';g.fillRect(0,190,w,80);g.strokeStyle='#c4ad83';for(let x=0;x<w;x+=60){g.beginPath();g.moveTo(x,190);g.lineTo(x-40,270);g.stroke()}
    g.fillStyle='#b5543a';g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.ellipse(420,244,50,15,0,0,7);g.fill();g.stroke();g.fillStyle='#7a3424';g.beginPath();g.ellipse(420,238,38,8,0,0,7);g.fill();
    pup(g,300,262,62,true);hero(g,580,262,200);g.font=`700 44px ${HAND}`;g.fillStyle='#5a3a1a';g.fillText('?',412,180+Math.sin(t*3)*5)}
  if(kind==='road'){const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#f3c98a');sky.addColorStop(1,'#f7e6c0');g.fillStyle=sky;g.fillRect(0,0,w,h);g.fillStyle='#f6d36a';g.beginPath();g.arc(640,90,34,0,7);g.fill();
    g.fillStyle='#8cc65a';g.fillRect(0,150,w,120);g.fillStyle='#c99a5c';g.beginPath();g.moveTo(0,270);g.quadraticCurveTo(260,180,600,160);g.lineTo(640,168);g.quadraticCurveTo(300,200,90,270);g.fill();
    for(let i=0;i<9;i++)pine(g,560+i*26,150+(i%3)*8,1.1,i%2);const k=(t%6)/6,cxp=80+k*430,cyp=262-k*90;carSide(g,cxp,cyp,1.1-k*.5)}})}
function drawIntro(dt){if(!DESK)buildDesk();B.t+=dt;if(B.open<1)B.open=Math.min(1,B.open+dt*.8);
  if(B.anim){const tgt=B.anim===1?1:0;B.turn+=(tgt-B.turn)*Math.min(1,dt*7)+(tgt?dt*.6:-dt*.6);B.turn=clamp(B.turn,0,1);
    if(B.anim===1&&B.turn>=1){B.page+=B.dir;B.turn=0;B.anim=0;B.typed=B.dir<0?B.pages[B.page].txt.length:0}else if(B.anim===2&&B.turn<=0){B.turn=0;B.anim=0}}
  const p=B.pages[B.page];if(B.open>=1&&!B.turn&&!B.drag)B.typed=Math.min(p.txt.length,B.typed+dt*45);
  cx.drawImage(DESK,0,0,W,H);
  cx.fillStyle='#0007';cx.fillRect(BK.x0+10,BK.y0+14,BK.x1-BK.x0,BK.y1-BK.y0);
  cx.fillStyle='#5e3720';cx.strokeStyle='#2a170b';cx.lineWidth=3;cx.beginPath();cx.roundRect(BK.x0,BK.y0,BK.x1-BK.x0,BK.y1-BK.y0,10);cx.fill();cx.stroke();
  pageBg(cx,BK.x0+14,BK.sp,true);pageBg(cx,BK.sp,BK.x1-14,false);
  cx.strokeStyle='#a68457';cx.lineWidth=1;for(let i=1;i<5;i++){cx.beginPath();cx.moveTo(BK.x1-14+i*1.6,BK.y0+12+i);cx.lineTo(BK.x1-14+i*1.6,BK.y1-12-i);cx.stroke();cx.beginPath();cx.moveTo(BK.x0+14-i*1.6,BK.y0+12+i);cx.lineTo(BK.x0+14-i*1.6,BK.y1-12-i);cx.stroke()}
  if(B.open>=1){
    cx.strokeStyle='#8a5a3a';cx.lineWidth=1.4;[[70,450],[510,890]].forEach(([a,b])=>{cx.beginPath();cx.moveTo(a,48);cx.lineTo(b,48);cx.stroke();cx.beginPath();cx.moveTo(a,494);cx.lineTo(b,494);cx.stroke()});
    // text in two columns across the spread
    cx.font=`400 23px ${FELL}`;cx.fillStyle='#3b2a1a';cx.textAlign='left';const words=p.txt.split(' '),lines=[];let cur='';words.forEach(w=>{const tst=cur?cur+' '+w:w;if(cx.measureText(tst).width>365){lines.push(cur);cur=w}else cur=tst});lines.push(cur);
    let shown=Math.floor(B.typed),k=0;lines.forEach((ln,i)=>{const col=i<4?0:1,row=i<4?i:i-4,x=col?512:78,y=80+row*28;const part=ln.slice(0,Math.max(0,shown-k));k+=ln.length+1;if(part)cx.fillText(part,x,y)});
    const ill=illustration(p.pic,B.t);const ix=90,iy=188,iw=780,ih=270;
    const m=redraw(MSK,iw,ih,g=>{g.drawImage(ill,0,0,iw,ih);g.globalCompositeOperation='destination-in';g.save();g.translate(iw/2,ih/2);g.scale(1,ih/iw);const r=g.createRadialGradient(0,0,iw*.3,0,0,iw*.52);r.addColorStop(0,'#000');r.addColorStop(1,'#0000');g.fillStyle=r;g.fillRect(-iw,-iw,iw*2,iw*2);g.restore()});
    cx.drawImage(m,ix,iy,iw,ih);cx.save();cx.globalCompositeOperation='multiply';cx.fillStyle='#f3e2bc55';cx.fillRect(ix,iy,iw,ih);cx.restore();
    scroll(cx,66,iy+ih/2-6,false);scroll(cx,894,iy+ih/2-6,true);
    cx.font=`400 18px ${FELL}`;cx.textAlign='center';cx.fillStyle='#6b4a2a';cx.fillText('~ '+(B.page*2+1)+' ~',270,512);cx.fillText('~ '+(B.page*2+2)+' ~',690,512);
    if(B.typed>=p.txt.length&&!B.turn){const a=.55+.45*Math.sin(B.t*4);cx.globalAlpha=a;cx.font=`700 22px ${HAND}`;cx.fillStyle='#6b3a1a';cx.textAlign='right';cx.fillText(B.page===B.pages.length-1?'Begin the adventure  ›':'drag the corner or click to turn  ›',880,476);cx.globalAlpha=1;
      cx.fillStyle='#d8c39a';cx.strokeStyle='#8a6a3a';cx.beginPath();cx.moveTo(BK.x1-14,BK.y1-12);cx.lineTo(BK.x1-44,BK.y1-12);cx.lineTo(BK.x1-14,BK.y1-42);cx.closePath();cx.fill();cx.stroke()}}
  // spine shadow over the spread
  const sg=cx.createLinearGradient(BK.sp-26,0,BK.sp+26,0);sg.addColorStop(0,'#0000');sg.addColorStop(.5,'#0004');sg.addColorStop(1,'#0000');cx.fillStyle=sg;cx.fillRect(BK.sp-26,BK.y0+10,52,BK.y1-BK.y0-20);
  // turning page
  if(B.turn>0){const dir=B.dir,k=B.turn,sx=Math.cos(k*Math.PI);cx.save();cx.translate(BK.sp,0);cx.scale(dir>0?sx:-sx,1);const pw=BK.x1-14-BK.sp;
    const g2=cx.createLinearGradient(0,0,pw,0);g2.addColorStop(0,'#d9c49a');g2.addColorStop(1,(dir>0?sx:-sx)>0?'#f4ead2':'#e2d2ae');cx.fillStyle=g2;cx.fillRect(0,BK.y0+10,pw,BK.y1-BK.y0-20);cx.strokeStyle='#a68457';cx.strokeRect(0,BK.y0+10,pw,BK.y1-BK.y0-20);
    cx.strokeStyle='#c9b58c';for(let y=90;y<480;y+=30){cx.beginPath();cx.moveTo(40,y);cx.lineTo(pw-40,y);cx.stroke()}cx.restore();
    cx.fillStyle=`rgba(0,0,0,${.25*Math.sin(k*Math.PI)})`;cx.fillRect(dir>0?BK.x0+14:BK.sp,BK.y0+10,BK.sp-BK.x0-14,BK.y1-BK.y0-20)}
  // cover opening
  if(B.open<1){const k=B.open,sx=Math.cos(k*Math.PI);cx.save();cx.translate(BK.sp,0);cx.scale(sx,1);cx.fillStyle=sx>0?'#6e4126':'#4e2d18';cx.strokeStyle='#2a170b';cx.lineWidth=3;
    cx.beginPath();cx.roundRect(0,BK.y0,BK.x1-BK.sp,BK.y1-BK.y0,8);cx.fill();cx.stroke();
    if(sx>0){cx.strokeStyle='#d1a85a';cx.lineWidth=2;cx.strokeRect(28,BK.y0+28,BK.x1-BK.sp-56,BK.y1-BK.y0-56);cx.strokeRect(36,BK.y0+36,BK.x1-BK.sp-72,BK.y1-BK.y0-72);cx.font=`400 46px ${FELL}`;cx.fillStyle='#e9cf98';cx.textAlign='center';
      cx.fillText('Chalk & Talk',223,230);cx.font=`italic 400 28px ${FELL}`;cx.fillText('The Tale of '+heroName(),223,290);cx.fillText('and '+S.pet,223,326)}cx.restore()}}

/* ---------- road run (home -> forest): dodge flying school supplies ---------- */
const LANES=[290,370,450],ROAD_DUR=45,CXR=190;let RD=null;
function startRoad(){RD={t:0,drive:0,lane:1,y:LANES[1],obs:[],spawn:1.5,crash:0,inv:0,scroll:0,dodged:0,hits:0,pu:false,pd:false};scene='road';keys.up=keys.down=keys.left=keys.right=false;S.theory.runs++;save();
  show('On the road',`Differentiation Forest is <b>45 seconds</b> away and school supplies are flying at you!<br>Change lanes with <b>&uarr; and &darr;</b> (or tap above or below the car). Crash, and you fix the car by answering a <b>concept question</b>.`,
    [['Start driving',close]].concat(S.diffDone?[['Skip the journey',()=>{close();endRoad(true)}]]:[]))}
function endRoad(skipped){const r=RD;RD=null;scene='map';car.d=NODE_D.forest;car.near='forest';car.target=null;car.runFlag=true;S.mapD=car.d;
  if(skipped){forestGate();return}addLog(`Drove to the forest: dodged ${r.dodged}, crashed ${r.hits}`);show('You made it!',`Dodged <b>${r.dodged}</b> flying supplies and crashed <b>${r.hits}</b> time${r.hits===1?'':'s'}.`,[['Enter Differentiation Forest',forestGate]])}
function stepRoad(dt){if(dlgOpen)return;RD.t+=dt;
  if(RD.crash>0){RD.crash-=dt*1.4;if(RD.crash<=0){RD.crash=0;S.theory.crashes++;conceptQ('Roadside repair','Your car flipped over! Answer to fix it.',()=>{close();RD.inv=1.8;RD.obs=RD.obs.filter(o=>o.x>CXR+320)})}return}
  if(keys.up&&!RD.pu)RD.lane=Math.max(0,RD.lane-1);if(keys.down&&!RD.pd)RD.lane=Math.min(2,RD.lane+1);RD.pu=keys.up;RD.pd=keys.down;
  RD.y+=(LANES[RD.lane]-RD.y)*Math.min(1,dt*12);RD.inv=Math.max(0,RD.inv-dt);RD.drive+=dt;const prog=RD.drive/ROAD_DUR,sp=300+220*prog;RD.scroll+=sp*dt;
  if((RD.spawn-=dt)<=0&&prog<.93){const ls=[0,1,2].sort(()=>Math.random()-.5).slice(0,Math.random()<.25+prog*.35?2:1);
    ls.forEach((l,k)=>{const type=['pencil','eraser','ruler','book'][Math.floor(Math.random()*4)];RD.obs.push({type,lane:l,x:W+60+k*70,rot:Math.random()*6,spin:(Math.random()-.5)*(type==='eraser'||type==='book'?8:3),ph:Math.random()*6,extra:Math.random()*80,w:{pencil:110,eraser:50,ruler:130,book:60}[type]})});
    RD.spawn=1.15-.55*prog+Math.random()*.35}
  RD.obs.forEach(o=>{o.x-=(sp+o.extra)*dt;o.rot+=o.spin*dt;o.y=LANES[o.lane]+Math.sin(RD.t*4+o.ph)*7;if(!o.passed&&o.x<CXR-70){o.passed=true;RD.dodged++}
    if(!o.hit&&RD.inv<=0&&Math.abs(o.x-CXR)<o.w*.4+38&&Math.abs(o.y-RD.y)<30){o.hit=true;RD.crash=1;RD.hits++}});
  RD.obs=RD.obs.filter(o=>o.x>-120&&!o.hit);if(prog>=1)endRoad(false)}
function supply(o){cx.save();cx.translate(o.x,o.y);cx.rotate(o.rot);cx.strokeStyle=INK;cx.lineWidth=2;
  if(o.type==='pencil'){cx.fillStyle='#f2c84b';cx.fillRect(-42,-7,78,14);cx.strokeRect(-42,-7,78,14);cx.fillStyle='#cfd3d6';cx.fillRect(36,-7,8,14);cx.strokeRect(36,-7,8,14);cx.fillStyle='#f4a7b9';cx.fillRect(44,-7,11,14);cx.strokeRect(44,-7,11,14);
    cx.fillStyle='#e8c89a';cx.beginPath();cx.moveTo(-42,-7);cx.lineTo(-60,0);cx.lineTo(-42,7);cx.closePath();cx.fill();cx.stroke();cx.fillStyle=INK;cx.beginPath();cx.moveTo(-54,-2.5);cx.lineTo(-60,0);cx.lineTo(-54,2.5);cx.fill()}
  if(o.type==='eraser'){cx.fillStyle='#f4a7b9';cx.beginPath();cx.roundRect(-25,-14,50,28,6);cx.fill();cx.stroke();cx.fillStyle='#5a8fd0';cx.fillRect(-4,-14,22,28);cx.strokeRect(-4,-14,22,28)}
  if(o.type==='ruler'){cx.fillStyle='#f6f0d0';cx.fillRect(-65,-9,130,18);cx.strokeRect(-65,-9,130,18);cx.lineWidth=1;cx.beginPath();for(let i=-60;i<=60;i+=8){cx.moveTo(i,-9);cx.lineTo(i,i%16===0?-1:-4)}cx.stroke()}
  if(o.type==='book'){cx.fillStyle=['#c4482f','#3f6fb0','#3f7d3a'][Math.floor(o.ph)%3];cx.fillRect(-28,-20,56,40);cx.strokeRect(-28,-20,56,40);cx.fillStyle='#fffaf0';cx.fillRect(20,-17,6,34)}cx.restore()}
function drawRoad(){const sc=RD.scroll,prog=Math.min(1,RD.drive/ROAD_DUR);const sky=cx.createLinearGradient(0,0,0,250);sky.addColorStop(0,'#9fd3ea');sky.addColorStop(1,'#e8f4e0');cx.fillStyle=sky;cx.fillRect(0,0,W,250);
  cx.fillStyle='#7cbf4f';cx.beginPath();cx.moveTo(0,250);for(let x=0;x<=W;x+=10)cx.lineTo(x,205+Math.sin((x+sc*.15)/90)*16);cx.lineTo(W,250);cx.fill();
  for(let i=0;i<12;i++){const x=((i*110-sc*.5)%1320+1320)%1320-120;pine(cx,x,246,1.1+(i%3)*.15,i%2)}
  cx.fillStyle='#c99a5c';cx.fillRect(0,245,W,252);cx.strokeStyle='#8a6232';cx.lineWidth=3;cx.beginPath();cx.moveTo(0,247);cx.lineTo(W,247);cx.moveTo(0,495);cx.lineTo(W,495);cx.stroke();
  cx.strokeStyle='#f4e6c8';cx.setLineDash([34,26]);cx.lineDashOffset=sc%60;[330,410].forEach(y=>{cx.beginPath();cx.moveTo(0,y);cx.lineTo(W,y);cx.stroke()});cx.setLineDash([]);cx.fillStyle='#7cbf4f';cx.fillRect(0,497,W,43);
  RD.obs.forEach(supply);const blink=RD.inv>0&&Math.floor(RD.t*12)%2;cx.globalAlpha=blink?.4:1;carSide(cx,CXR,RD.y+22,1.25,RD.crash>0?(1-RD.crash)*Math.PI:0);cx.globalAlpha=1;
  progressBar('Home','Forest',prog);label(`${Math.max(0,Math.ceil(ROAD_DUR-RD.drive))} s to go   |   dodged ${RD.dodged}   |   crashes ${RD.hits}`,W/2,112,26)}
function progressBar(a,b,prog,col){cx.strokeStyle=col||INK;cx.lineWidth=3;cx.beginPath();cx.moveTo(170,62);cx.lineTo(790,62);cx.stroke();cx.fillStyle='#3f8a3a';cx.fillRect(170,58,620*prog,8);
  cx.font=`700 24px ${HAND}`;cx.fillStyle=col||INK;cx.textAlign='right';cx.fillText(a,158,70);cx.textAlign='left';cx.fillText(b,802,70);prog=prog*620/660;cx.fillStyle='#fffaf0';cx.strokeStyle=INK;cx.beginPath();cx.arc(170+660*prog,62,11,0,7);cx.fill();cx.stroke()}

/* ---------- flappy phases after each helper: river, canyon, vines ---------- */
const FL_DUR=22,FLX=230;let FP=null;
const PHZ={boat:{title:'Row across the rapids!',a:'River bank',b:'Far bank'},glider:{title:'Glide over the boulder canyon!',a:'Boulder',b:'Other side'},vine:{title:'Swing through the fallen trees!',a:'Logs',b:'Clearing'}};
function startFlappy(kind,done){FP={kind,t:0,drive:0,y:250,vy:0,pipes:[],spawn:.8,inv:0,crash:0,passed:0,hits:0,done,started:false,flapLatch:false};scene='flappy';
  show(PHZ[kind].title,'Tap, click, press <b>Space</b> or <b>&uarr;</b> to rise. Let go to sink. Hit an obstacle, and you answer a concept question to carry on.',[['Go!',()=>{close();FP.started=true}]])}
function flap(){if(FP&&FP.started&&!dlgOpen&&!FP.crash)FP.vy=-360}
function stepFlappy(dt){if(dlgOpen||!FP.started)return;FP.t+=dt;
  if(FP.crash>0){FP.crash-=dt*1.6;if(FP.crash<=0){FP.crash=0;S.theory.crashes++;conceptQ('Quick fix','Ouch! Answer to get going again.',()=>{close();FP.y=250;FP.vy=-120;FP.inv=2;FP.pipes=FP.pipes.filter(p=>p.x>FLX+300)})}return}
  if(keys.up&&!FP.flapLatch)flap();FP.flapLatch=!!keys.up;
  FP.vy+=980*dt;FP.y+=FP.vy*dt;FP.inv=Math.max(0,FP.inv-dt);FP.drive+=dt;const prog=FP.drive/FL_DUR,sp=210+60*prog,gap=200-40*prog;
  if((FP.spawn-=dt)<=0&&prog<.9){const gnd=FP.kind==='boat'?440:500;FP.pipes.push({x:W+50,c:140+Math.random()*(gnd-300),gap,w:74,seed:Math.random()});FP.spawn=1.55-.35*prog}
  FP.pipes.forEach(p=>{p.x-=sp*dt;if(!p.passed&&p.x+p.w/2<FLX-20){p.passed=true;FP.passed++}});FP.pipes=FP.pipes.filter(p=>p.x>-100);
  const ground=FP.kind==='boat'?440:500,hitPipe=FP.pipes.some(p=>Math.abs(p.x-FLX)<p.w/2+18&&(FP.y-20<p.c-p.gap/2||FP.y+16>p.c+p.gap/2));
  if(FP.inv<=0&&(hitPipe||FP.y>ground||FP.y<24)){FP.crash=1;FP.hits++}
  if(FP.inv>0){FP.y=clamp(FP.y,40,ground-10)}
  if(prog>=1){const f=FP;FP=null;scene='forest';addLog(`${PHZ[f.kind].title} passed ${f.passed}, crashed ${f.hits}`);f.done(f)}}
function drawFlappy(){const k=FP.kind,prog=Math.min(1,FP.drive/FL_DUR),sc=FP.t*240;
  const sky=cx.createLinearGradient(0,0,0,H);if(k==='vine'){sky.addColorStop(0,'#2f6a2c');sky.addColorStop(1,'#5f9a3c')}else if(k==='glider'){sky.addColorStop(0,'#f2b880');sky.addColorStop(1,'#f6dfb0')}else{sky.addColorStop(0,'#9fd3ea');sky.addColorStop(1,'#dff0e8')}
  cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  if(k!=='vine')for(let i=0;i<14;i++){const x=((i*90-sc*.3)%1260+1260)%1260-150;pine(cx,x,k==='boat'?440:470,1.2+(i%3)*.2,i%2)}
  else for(let i=0;i<8;i++){const x=((i*150-sc*.3)%1200+1200)%1200-120;cx.fillStyle='#24521f';cx.fillRect(x,0,30,H)}
  if(k==='boat'){cx.fillStyle='#3f8fbf';cx.fillRect(0,440,W,100);cx.strokeStyle='#cfeaf5';cx.lineWidth=2;for(let i=0;i<20;i++){const x=((i*60-sc)%1200+1200)%1200-60;cx.beginPath();cx.arc(x,470+(i%3)*20,10,Math.PI*1.1,Math.PI*1.9);cx.stroke()}}
  if(k==='glider'){cx.fillStyle='#b8865a';cx.beginPath();cx.moveTo(0,H);for(let x=0;x<=W;x+=30)cx.lineTo(x,500+Math.sin((x+sc)/60)*14);cx.lineTo(W,H);cx.fill()}
  if(k==='vine'){cx.fillStyle='#3d7a2f';cx.fillRect(0,500,W,40)}
  FP.pipes.forEach(p=>{const top=p.c-p.gap/2,bot=p.c+p.gap/2,x=p.x-p.w/2;cx.strokeStyle=INK;cx.lineWidth=2.5;
    if(k==='boat'){cx.fillStyle='#7d7a72';cx.beginPath();cx.roundRect(x,bot,p.w,440-bot+20,16);cx.fill();cx.stroke();cx.fillStyle='#6b4423';cx.fillRect(x+p.w/2-8,0,16,top-16);cx.strokeRect(x+p.w/2-8,0,16,top-16);
      cx.fillStyle='#3f8a35';cx.beginPath();cx.ellipse(p.x,top-14,p.w*.62,20,0,0,7);cx.fill();cx.stroke()}
    if(k==='glider'){cx.fillStyle='#a77a52';cx.beginPath();cx.moveTo(x,H);cx.lineTo(x+8,bot+10);cx.lineTo(p.x,bot);cx.lineTo(x+p.w-8,bot+12);cx.lineTo(x+p.w,H);cx.closePath();cx.fill();cx.stroke();
      cx.fillStyle='#8e6440';cx.beginPath();cx.moveTo(x,0);cx.lineTo(x+p.w,0);cx.lineTo(x+p.w-10,top-14);cx.lineTo(p.x,top);cx.lineTo(x+10,top-10);cx.closePath();cx.fill();cx.stroke()}
    if(k==='vine'){cx.fillStyle='#7a5230';cx.fillRect(x+10,bot,p.w-20,H-bot);cx.strokeRect(x+10,bot,p.w-20,H-bot);cx.fillRect(x+10,0,p.w-20,top);cx.strokeRect(x+10,0,p.w-20,top);
      cx.fillStyle='#4f9a3a';cx.beginPath();cx.ellipse(p.x,bot+4,p.w*.7,16,0,0,7);cx.fill();cx.stroke();cx.beginPath();cx.ellipse(p.x,top-4,p.w*.7,16,0,0,7);cx.fill();cx.stroke()}});
  const blink=FP.inv>0&&Math.floor(FP.t*12)%2;cx.save();cx.globalAlpha=blink?.45:1;cx.translate(FLX,FP.y);cx.scale(1.35,1.35);cx.rotate(FP.crash>0?(1-FP.crash)*2:clamp(FP.vy/900,-.4,.5));
  if(k==='boat'){cx.fillStyle='#8a5a34';cx.strokeStyle=INK;cx.lineWidth=2.5;cx.beginPath();cx.moveTo(-44,0);cx.lineTo(44,0);cx.lineTo(32,18);cx.lineTo(-32,18);cx.closePath();cx.fill();cx.stroke();
    npc(cx,'jules',-24,2,42);hero(cx,10,4,54);pup(cx,32,2,20,false)}
  if(k==='glider'){cx.fillStyle='#e9e2cf';cx.strokeStyle=INK;cx.lineWidth=2.5;cx.beginPath();cx.moveTo(-60,-44);cx.quadraticCurveTo(0,-66,60,-44);cx.lineTo(0,-38);cx.closePath();cx.fill();cx.stroke();
    cx.beginPath();cx.moveTo(-10,-40);cx.lineTo(0,-30);cx.lineTo(10,-40);cx.stroke();hero(cx,0,24,54);pup(cx,22,22,18,false)}
  if(k==='vine'){cx.strokeStyle='#3f7a2a';cx.lineWidth=4;cx.beginPath();cx.moveTo(-30,-400);cx.lineTo(0,-46);cx.stroke();npc(cx,'mango',-28,22,50);hero(cx,12,26,52);pup(cx,30,24,18,false)}
  cx.restore();progressBar(PHZ[k].a,PHZ[k].b,prog,k==='vine'?'#fff':INK);label(`${Math.max(0,Math.ceil(FL_DUR-FP.drive))} s to go   |   passed ${FP.passed}   |   crashes ${FP.hits}`,W/2,112,26,undefined,k==='vine'?'#fff':INK);
  if(!FP.started)return;if(FP.drive<2.5)label('Tap, click, Space or ↑ to rise',W/2,160,26,undefined,k==='vine'?'#fff':INK)}

/* ---------- Differentiation Forest: long scrolling path ---------- */
let J=null,FOREST=null,BACKDROP=null;
const DECOR=[[6,5],[9,10],[11,5],[21,10],[24,5],[27,10],[29,5],[40,5],[43,10],[46,5],[58,10],[59,5],[4,10],[19,5],[39,10],[48,10]];
function buildForest(){FOREST=offscreen(FW,H,g=>{seed=42;g.fillStyle='#78b84a';g.fillRect(0,0,FW,H);
  for(let i=0;i<260;i++){g.fillStyle=rnd()<.5?'#6aa840':'#86c457';g.beginPath();g.ellipse(rnd()*FW,rnd()*H,10+rnd()*40,6+rnd()*14,0,0,7);g.fill()}
  // rocky cliff along the top
  g.fillStyle='#8f8576';g.beginPath();g.moveTo(0,0);for(let x=0;x<=FW;x+=40)g.lineTo(x,44+Math.sin(x/90)*12+rnd()*10);g.lineTo(FW,0);g.fill();g.strokeStyle='#6b6255';g.lineWidth=2;for(let x=0;x<FW;x+=70){g.beginPath();g.moveTo(x,6);g.lineTo(x+20,38);g.stroke()}
  // dirt path through rows 6..9
  const y0=OY+6*T-6,y1=OY+10*T+6;g.fillStyle='#a8743f';g.beginPath();g.moveTo(0,y0);for(let x=0;x<=FW;x+=20)g.lineTo(x,y0+Math.sin(x/70)*8);for(let x=FW;x>=0;x-=20)g.lineTo(x,y1+Math.sin(x/80+1)*8);g.fill();
  g.fillStyle='#bd8a52';g.beginPath();g.moveTo(0,y0+24);for(let x=0;x<=FW;x+=20)g.lineTo(x,y0+24+Math.sin(x/70)*6);for(let x=FW;x>=0;x-=20)g.lineTo(x,y1-24+Math.sin(x/80+1)*6);g.fill();
  for(let i=0;i<220;i++){g.fillStyle='#8a5d32';g.beginPath();g.arc(rnd()*FW,y0+rnd()*(y1-y0),1.5+rnd()*2.5,0,7);g.fill()}
  // the river (always there; a bridge appears once Jules is done)
  const rx=HELP[0].ocols[0]*T;const wg=g.createLinearGradient(rx,0,rx+2*T,0);wg.addColorStop(0,'#3d8fc0');wg.addColorStop(.5,'#5fb0d8');wg.addColorStop(1,'#3d8fc0');g.fillStyle=wg;g.fillRect(rx,0,2*T,H);
  g.strokeStyle='#d6eef8';g.lineWidth=2;for(let y=10;y<H;y+=24){g.beginPath();g.moveTo(rx+8,y);g.quadraticCurveTo(rx+T,y-8,rx+2*T-8,y);g.stroke()}
  // dense pines outside the path
  const trees=[];for(let c=0;c<FCOLS;c++)for(let r=0;r<16;r++){if(r>=5&&r<=10)continue;if(HELP[0].ocols.includes(c))continue;if(r<1)continue;trees.push([c*T+16+(rnd()-.5)*12,r*T+OY+28+(rnd()-.5)*8,1+rnd()*.35])}
  DECOR.forEach(([c,r])=>trees.push([c*T+16,r*T+OY+30,1.05]));trees.sort((a,b)=>a[1]-b[1]).forEach(([x,y,s],i)=>pine(g,x,y,s,i%3===0))})}
function buildBackdrop(){BACKDROP=offscreen(W,H,g=>{const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#9fd3ea');sky.addColorStop(.6,'#dff0e0');sky.addColorStop(1,'#cfe6c0');g.fillStyle=sky;g.fillRect(0,0,W,H);
  g.fillStyle='#8f8576';g.beginPath();g.moveTo(0,230);[[120,120],[260,190],[380,90],[520,180],[650,110],[800,170],[960,120]].forEach(([x,y])=>g.lineTo(x,y));g.lineTo(960,300);g.lineTo(0,300);g.fill();
  g.fillStyle='#78b84a';g.fillRect(0,290,W,250);seed=9;for(let i=0;i<26;i++)pine(g,rnd()*W,300+rnd()*30,1.3+rnd()*.5,i%2);
  g.fillStyle='#b98250';g.beginPath();g.ellipse(480,500,520,90,0,0,7);g.fill();for(let i=0;i<8;i++)pine(g,i<4?40+i*60:700+i*40,470+rnd()*40,2,i%2)})}
function blocked(c,r){if(c<0||c>=FCOLS||r<5||r>10||c===0||c===FCOLS-1)return true;if(DECOR.some(([a,b])=>a===c&&b===r))return true;
  for(let i=0;i<3;i++)if(HELP[i].ocols.includes(c)&&!J.cleared[i])return true;return false}
const startCol=i=>i===0?2:HELP[i-1].ocols[1]+2;
function enterForest(mode,from){close();const need=mode==='rescue'?weak():null;const cleared=HELP.map((h,i)=>need?!need.includes(i):i<from);
  const first=cleared.indexOf(false);const col=startCol(first<0?3:first);J={mode,cleared,p:{x:Math.min(col,GUIDE_COL-2)+.5,y:7.5},trail:[],t:0,cam:0,face:1};scene='forest';
  addLog(mode==='rescue'?'Rescue mission started':`Entered the forest at step ${from+1}`)}
function near(){const p=J.p,list=HELP.map((h,i)=>({x:h.col,i})).concat([{x:GUIDE_COL,i:'g'}]);return list.find(n=>Math.hypot(n.x+.5-p.x,7.5-p.y)<1.7)}
function stepForest(dt){J.t+=dt;if(dlgOpen){J.moving=false;return}let dx=(keys.right?1:0)-(keys.left?1:0),dy=(keys.down?1:0)-(keys.up?1:0);J.moving=!!(dx||dy);
  if(J.moving){const l=Math.hypot(dx,dy),v=3.6*dt;dx=dx/l*v;dy=dy/l*v;if(dx)J.face=dx>0?1:-1;const p=J.p,h=.28;
    const free=(x,y)=>![[x-h,y-h],[x+h,y-h],[x-h,y+h],[x+h,y+h]].some(([a,b])=>blocked(Math.floor(a),Math.floor(b)));
    if(free(p.x+dx,p.y))p.x+=dx;if(free(p.x,p.y+dy))p.y+=dy;J.trail.push({x:p.x,y:p.y});if(J.trail.length>60)J.trail.shift()}
  J.cam+=(clamp(J.p.x*T-W/2,0,FW-W)-J.cam)*Math.min(1,dt*6)}
function drawForest(){if(!FOREST)buildForest();cx.drawImage(FOREST,J.cam*DPR,0,W*DPR,H*DPR,0,0,W,H);cx.save();cx.translate(-J.cam,0);
  const y0=5*T+OY,hh=6*T;
  HELP.forEach((h,i)=>{const x=h.ocols[0]*T,ww=2*T;
    if(h.ob==='river'&&J.cleared[i]){cx.fillStyle='#a77b4f';cx.strokeStyle=INK;cx.lineWidth=1.5;for(let y=y0+20;y<y0+hh-10;y+=14){cx.beginPath();cx.rect(x-6,y,ww+12,11);cx.fill();cx.stroke()}}
    if(h.ob==='rock'&&!J.cleared[i]){cx.fillStyle='#9a958a';cx.strokeStyle=INK;cx.lineWidth=2.5;cx.beginPath();cx.ellipse(x+ww/2,y0+hh/2,ww*.85,hh/2+6,0,0,7);cx.fill();cx.stroke();cx.fillStyle='#b9b4a8';cx.beginPath();cx.ellipse(x+ww/2-10,y0+hh/2-30,ww*.4,40,0,0,7);cx.fill()}
    if(h.ob==='logs'&&!J.cleared[i]){cx.strokeStyle=INK;cx.lineWidth=2.5;for(let k=0;k<4;k++){cx.save();cx.translate(x+ww/2,y0+26+k*46);cx.rotate(k%2?.35:-.3);cx.fillStyle='#8a5a34';cx.beginPath();cx.rect(-48,-12,96,24);cx.fill();cx.stroke();cx.fillStyle='#d7b07a';cx.beginPath();cx.ellipse(48,0,6,12,0,0,7);cx.fill();cx.stroke();cx.restore()}}
    const nx=h.col*T+16,ny=7*T+OY+30;npc(cx,h.key,nx,ny,56);if(!J.cleared[i]){cx.fillStyle='#fffaf0';cx.strokeStyle=INK;cx.lineWidth=2;cx.beginPath();cx.arc(nx,ny-76,11,0,7);cx.fill();cx.stroke();label('!',nx,ny-68,22,undefined,'#c4482f')}
    cx.font=`16px ${PH}`;cx.fillStyle='#fff';cx.textAlign='center';cx.strokeStyle='#0008';cx.lineWidth=3;cx.strokeText(LOOK[h.key].name,nx,ny+16);cx.fillText(LOOK[h.key].name,nx,ny+16)});
  const gx=GUIDE_COL*T+16,gy=7*T+OY+30;npc(cx,'guide',gx,gy,58);cx.font=`16px ${PH}`;cx.fillStyle='#fff';cx.strokeStyle='#0008';cx.lineWidth=3;cx.strokeText('Ranger Ama',gx,gy+16);cx.fillText('Ranger Ama',gx,gy+16);
  cx.fillStyle='#f4efe3';cx.strokeStyle=INK;cx.lineWidth=2.5;cx.beginPath();cx.ellipse(gx+10,gy-130,34,17,0,0,7);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(gx-36,gy-150);cx.lineTo(gx+56,gy-150);cx.moveTo(gx+10,gy-150);cx.lineTo(gx+10,gy-146);cx.moveTo(gx+42,gy-130);cx.lineTo(gx+70,gy-136);cx.stroke();
  const tr=J.trail[Math.max(0,J.trail.length-22)]||J.p;if(!S.away||J.mode==='rescue')pup(cx,tr.x*T,tr.y*T+OY+16,32,S.food<1,{flip:J.face<0});
  hero(cx,J.p.x*T,J.p.y*T+OY+16,66,{flip:J.face<0,rot:J.moving?Math.sin(J.t*14)*.04:0});
  const n=near();if(n&&!dlgOpen)label(matchMedia('(pointer:coarse)').matches?'tap Talk':'press E to talk',J.p.x*T,J.p.y*T+OY-58,22,undefined,'#fff');
  cx.restore();cx.fillStyle='#0006';cx.fillRect(0,0,W,40);label(J.mode==='rescue'?'Rescue mission: redo your weak steps':'Differentiation Forest',W/2,30,28,undefined,'#fff');
  const done=J.cleared.filter(Boolean).length;cx.font=`18px ${PH}`;cx.fillStyle='#fff';cx.textAlign='right';cx.fillText(`obstacles cleared ${done}/3`,W-14,27)}
function interact(){if(scene!=='forest'||dlgOpen)return;const n=near();if(!n)return;
  if(n.i==='g'){setCast('guide');
    if(!J.cleared.every(Boolean)){chat('guide',[['N','Clear every obstacle on the way first. Look for the people with a <b>!</b> above them.']],close);return}
    if(J.mode==='rescue'){S.away=false;S.food=3;S.warned=false;addLog(`Rescue complete: ${S.pet} is back with 3 days of food`);save();chat('guide',[['N',`You did it! ${esc(S.pet)} is back and wagging. Here are <b>3 days of food</b> to keep going.`]],()=>{close();scene='map'});return}
    if(J.mode==='practice'){chat('guide',[['N','Great practice. Back to the map!']],()=>{close();scene='map'});return}
    chat('guide',[['N','You made it through the forest! Now prove it: one more go at the full question, step by step. Hints are on this time.'],['P','Ready.']],()=>heliTest(true,winForest));return}
  const i=n.i,h=HELP[i];if(J.cleared[i]){setCast(h.key);chat(h.key,[['N','The way is open. Keep going!']],close);return}
  setCast(h.key);chat(h.key,[[h.talk[0][0],card(i)+h.talk[0][1]]].concat(h.talk.slice(1)),()=>ask(LOOK[h.key].name,h.warm,false,()=>ask(LOOK[h.key].name,stepQ(i),false,()=>
    chat(h.key,[['N',h.go]],()=>{close();startFlappy(h.phase,()=>{J.cleared[i]=true;J.p.x=h.ocols[1]+2.5;J.p.y=7.5;J.trail=[];J.cam=clamp(J.p.x*T-W/2,0,FW-W);addLog(`Cleared obstacle ${i+1}`);
      show('Made it!',['Across the river!','Over the boulder!','Through the fallen trees!'][i]+(i<2?' Keep walking: the next helper is further along the path.':' The guide is waiting at the end of the path.'),[['Continue',close]])})}))))}

/* ---------- guide, helicopter test, win ---------- */
function heliTest(retry,onPass){let i=0;const next=()=>{if(i>=STEPS.length){onPass();return}const k=i;
  ask('Ranger Ama',stepQ(k),!retry,ok=>{if(!retry&&S.steps[k].heli===null){S.steps[k].heli=ok?'pass':'fail';save()}
    if(ok){i++;next()}else{addLog(`Helicopter check failed at step ${k+1}`);chat('guide',[['N',`No helicopter yet. Step ${k+1} needs work, so we walk. The people in the forest will explain the steps, and you start right at the part you need.`]],()=>enterForest('normal',k))}})};next()}
function forestGate(){setCast('guide');
  if(S.away){chat('guide',[['N',`You cannot enter without ${esc(S.pet)}. Go home first: your teacher has set a rescue mission.`]],close);return}
  if(S.diffDone){chat('guide',[['N','Welcome back! The forest is already yours. Want to practise?']],()=>show('Ranger Ama','Pick one:',[['Helicopter question',()=>heliTest(true,()=>chat('guide',[['N','Sharp as ever!']],close))],['Walk the forest',()=>enterForest('practice',0)],['Leave',close]]));return}
  chat('guide',[['N','Hey there! I am Ranger Ama, guide of Differentiation Forest.'],['P','We need to get through. My dog is hungry.'],
    ['N',`I can fly you straight across in my helicopter, but only if you can solve this on paper, no calculator:<br><br>${QTXT}`],['N','Check each step with me as you go. Get them all right and we fly!']],
    ()=>show('Ranger Ama','What will it be?',[['Take the helicopter (full question)',()=>heliTest(false,winForest)],['Walk through the forest',()=>enterForest('normal',0)],['Leave',close]]))}
function winForest(){const first=!S.diffDone;S.diffDone=true;if(first){S.pendingFood=7;addLog('Cleared Differentiation Forest')}save();scene='map';car.d=NODE_D.forest;car.near='forest';S.mapD=car.d;setCast('guide');
  chat('guide',[['N',first?`Into the helicopter! You cleared <b>Differentiation Forest</b>. You earned <b>7 days of food</b> for ${esc(S.pet)}: collect it at the Store, just along the route.`:'Nice practice run. Off you go!']],close)}

/* ---------- hunger ---------- */
function toast(t){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>e.hidden=true,4000)}
function hunger(dt){if(!S.char||S.away||['char','pet','intro'].includes(scene))return;S.food-=dt*rate();
  if(S.food<1&&!S.warned){S.warned=true;toast(`Woof woof, I'm hungry! (${S.pet})`);addLog(`${S.pet} is hungry: under 1 day of food`)}
  if(S.food<=0){S.food=0;S.away=true;addLog(`${S.pet} ran out of food and went home. Teacher notified. Weak steps: ${weak().map(i=>i+1).join(', ')}`);save();
    RD=null;FP=null;if(scene!=='forest'||J.mode!=='rescue')scene='map';close();show('Oh no!',`${esc(S.pet)} ran out of food and went home to recover. Your teacher has been notified. Travel back to Home Harbour to start the rescue mission.`,[['OK',close]])}}
function hud(){$('hud').hidden=!S.char||['char','pet','intro'].includes(scene);$('petName').textContent=S.pet+(S.away?' (at home)':'');const f=Math.max(0,S.food);
  $('meterFill').style.width=Math.min(100,f/7*100)+'%';$('meter').classList.toggle('low',f<1);$('foodTxt').textContent=f.toFixed(1)+' days of food';$('demoBtn').textContent='Test time (2h = 1 day): '+(S.demo?'on':'off');$('demoBtn').setAttribute('aria-pressed',S.demo)}

/* ---------- character select, splash, pet ---------- */
const drawPick=b=>{const c=b.querySelector('canvas').getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,540,810);sprite(c,IMG[b.dataset.c],270,790,760)};
document.querySelectorAll('.pick').forEach(b=>{drawPick(b);IMG[b.dataset.c].addEventListener('load',()=>drawPick(b));b.onclick=()=>{S.char=b.dataset.c;splash(b.dataset.c)}});
let spT=null;
function splash(c){const sp=$('splash'),im=$('spImg');sp.className='splash '+c;im.src=IMG[c].src;$('spName').textContent=c==='leeho'?'LEE HO':'RISSA';
  $('spQuote').textContent=c==='leeho'?'“Let’s Maths, Actually.”':'“Let’s pull the all‑nighter.”';
  [im,$('spName'),$('spQuote')].forEach(e=>{e.style.animation='none';void e.offsetWidth;e.style.animation=''});sp.hidden=false;clearTimeout(spT);spT=setTimeout(endSplash,2900)}
function endSplash(){clearTimeout(spT);if($('splash').hidden)return;$('splash').hidden=true;scene='pet'}
$('splash').onclick=endSplash;$('petBack').onclick=()=>{scene='char'};
const drawDogPrev=()=>{const c=$('dogPrev').getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,600,360);sprite(c,IMG.dog,300,350,330)};drawDogPrev();IMG.dog.addEventListener('load',drawDogPrev);
$('petNext').onclick=()=>{S.player=($('nameIn').value.trim()||'').slice(0,20);S.pet=($('petIn').value.trim()||'Biscuit').slice(0,14);S.food=3;S.last=Date.now();
  addLog(`${S.player||'Student'} started as ${heroName()} with ${S.pet}`);save();startIntro()};

/* ---------- input ---------- */
const KM={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(KM[e.code]){keys[KM[e.code]]=true;if(['forest','map','road','flappy','intro'].includes(scene))e.preventDefault()}
  if(scene==='forest'&&(e.code==='KeyE'||e.code==='Space')&&!dlgOpen){e.preventDefault();interact()}
  if(scene==='flappy'&&e.code==='Space'&&!e.repeat){e.preventDefault();flap()}
  if(scene==='intro'&&!dlgOpen){if(['Space','Enter','ArrowRight'].includes(e.code)){e.preventDefault();introClick()}if(e.code==='ArrowLeft')turnTo(-1)}});
addEventListener('keyup',e=>{if(KM[e.code])keys[KM[e.code]]=false});
document.querySelectorAll('#pad button').forEach(b=>{const k=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();keys[k]=true;if(scene==='flappy'&&k==='up')flap()};['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false))});
$('talkBtn').onclick=interact;$('skipBtn').onclick=endIntro;
const toLocal=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
cv.addEventListener('pointerdown',e=>{const p=toLocal(e);
  if(scene==='intro'&&B&&B.open>=1&&!B.anim){B.drag={x0:p.x,moved:0,dir:p.x>BK.sp?1:-1};cv.setPointerCapture(e.pointerId);return}
  if(scene==='flappy'){flap();return}
  if(scene==='road'&&RD&&!dlgOpen&&!RD.crash){RD.lane=p.y<RD.y?Math.max(0,RD.lane-1):Math.min(2,RD.lane+1);return}
  if(scene==='map'&&!dlgOpen)mapClick(p.x,p.y)});
cv.addEventListener('pointermove',e=>{if(!(scene==='intro'&&B&&B.drag))return;const p=toLocal(e),d=B.drag;d.moved=Math.max(d.moved,Math.abs(p.x-d.x0));
  if(d.moved>8){if(d.dir>0&&B.page>=B.pages.length-1){B.turn=clamp((d.x0-p.x)/400,0,1);B.dir=1}else if(d.dir<0&&B.page===0){B.turn=0}else{B.dir=d.dir;B.turn=clamp(d.dir>0?(d.x0-p.x)/400:(p.x-d.x0)/400,0,1)}}});
cv.addEventListener('pointerup',()=>{if(!(scene==='intro'&&B&&B.drag))return;const d=B.drag;B.drag=null;
  if(d.moved<=8){B.turn=0;introClick();return}if(B.turn>.35){if(B.dir>0&&B.page>=B.pages.length-1){B.turn=0;endIntro();return}B.anim=1}else B.anim=2});
cv.addEventListener('click',()=>{if(scene==='intro'&&B&&B.open<1)B.open=1});
$('demoBtn').onclick=()=>{S.demo=!S.demo;save();hud()};

/* ---------- teacher view ---------- */
function summary(){const st=S.steps.map((s,i)=>`Step ${i+1}: helicopter ${s.heli||'not tried'}, ${s.att} attempts, ${s.wrong} wrong, first try ${s.first===null?'-':s.first?'correct':'wrong'}`).join('\n');
  return `Chalk & Talk Quest, student report\nStudent: ${S.player||'Student'}\nCharacter: ${heroName()}, pet: ${S.pet}\nDifferentiation Forest: ${S.diffDone?'cleared':'in progress'}\nFood left: ${Math.max(0,S.food).toFixed(1)} days${S.away?' (pet at home, rescue needed)':''}\n${st}\nConcept questions: ${S.theory.att} answered, ${S.theory.wrong} wrong (${S.theory.crashes} crashes, ${S.theory.runs} journeys)\nWeak steps: ${S.steps.some(s=>s.wrong)?weak().map(i=>i+1).join(', '):'none yet'}`}
$('teachBtn').onclick=()=>{const rows=S.steps.map((s,i)=>`<tr><td>Step ${i+1}</td><td>${s.heli||'-'}</td><td class="n">${s.att}</td><td class="n">${s.wrong}</td><td>${s.first===null?'-':s.first?'yes':'no'}</td></tr>`).join('');
  $('tvBody').innerHTML=`<p>Student: <b>${esc(S.player||'Student')}</b>. Plays as <b>${heroName()}</b> with <b>${esc(S.pet)}</b>. Differentiation Forest: <b>${S.diffDone?'cleared':'in progress'}</b>. Food left: <b>${Math.max(0,S.food).toFixed(1)} days</b>${S.away?' (pet at home: rescue needed)':''}.</p>
  <table><thead><tr><th>Step</th><th>Helicopter</th><th class="n">Attempts</th><th class="n">Wrong</th><th>First try right</th></tr></thead><tbody>${rows}</tbody></table>
  <p>Concept questions (road and obstacle runs): <b>${S.theory.att}</b> answered, <b>${S.theory.wrong}</b> wrong. Crashes: ${S.theory.crashes}. Journeys: ${S.theory.runs}.</p>
  <p>Weak steps: <b>${S.steps.some(s=>s.wrong)?weak().map(i=>'step '+(i+1)).join(', '):'none yet'}</b></p><h3 style="margin:8px 0 0">Notifications</h3><ul class="log">${S.log.slice(0,30).map(l=>'<li>'+esc(l)+'</li>').join('')||'<li>None yet</li>'}</ul>`;$('tv').hidden=false};
$('tvClose').onclick=()=>$('tv').hidden=true;
$('introBtn').onclick=()=>{$('tv').hidden=true;close();startIntro()};
$('copyBtn').onclick=async()=>{try{await navigator.clipboard.writeText(summary());$('copyBtn').textContent='Copied'}catch(e){$('copyBtn').textContent='Copy blocked'}setTimeout(()=>$('copyBtn').textContent='Copy summary',1500)};
$('resetBtn').onclick=()=>{S=fresh();save();scene='char';car={d:0,target:null,near:'home',runFlag:false,face:1,warnAt:-1};RD=null;FP=null;J=null;$('tv').hidden=true;close()};

/* ---------- loop ---------- */
let last=performance.now(),saveT=0;
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;cx.setTransform(DPR,0,0,DPR,0,0);
  $('scrChar').hidden=scene!=='char';$('scrPet').hidden=scene!=='pet';$('pad').hidden=!['forest','map','road','flappy'].includes(scene)||dlgOpen;$('talkBtn').hidden=scene!=='forest'||dlgOpen;$('skipBtn').hidden=scene!=='intro';
  hunger(dt);
  if(CAST&&scene!=='map'&&scene!=='intro'){if(!BACKDROP)buildBackdrop();cx.drawImage(BACKDROP,0,0,W,H)}
  else if(CAST&&scene==='map'){if(!BACKDROP)buildBackdrop();cx.drawImage(BACKDROP,0,0,W,H)}
  else if(scene==='map'){stepMap(dt);drawMap()}
  else if(scene==='road'&&RD){stepRoad(dt);if(RD)drawRoad()}
  else if(scene==='flappy'&&FP){stepFlappy(dt);if(FP)drawFlappy()}
  else if(scene==='forest'&&J){stepForest(dt);drawForest()}
  else if(scene==='intro'&&B)drawIntro(dt);else paper();
    hud();if((saveT+=dt)>2){saveT=0;save()}requestAnimationFrame(loop)}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{MAPBG=null});
requestAnimationFrame(loop);
}
