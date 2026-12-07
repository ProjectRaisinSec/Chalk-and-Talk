/* Chalk & Talk Quest: Differentiation Forest + Integration City
   Scenes: char -> pet -> intro (storybook) -> map (treasure map) -> road (dodge run) -> forest (walk + talk)
           -> flappy (river / canyon / vines) -> back to forest -> guide boss -> map */
{
const $=id=>document.getElementById(id);
const cv=$('cv'),cx=cv.getContext('2d'),W=960,H=540;let DPR=Math.min(2.5,window.devicePixelRatio||1);
cv.width=W*DPR;cv.height=H*DPR;
const INK='#222',FELL='"IM Fell English", Georgia, serif',HAND='Caveat, cursive',PH='"Patrick Hand", sans-serif';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* ---------- art ---------- */
const loadImg=src=>{const i=new Image();i.src=src;return i};
const IMG={leeho:loadImg('assets/leeho.png'),rissa:loadImg('assets/rissa.png'),dog:loadImg('assets/dachshund.png'),guide:loadImg('assets/guide.png'),julia:loadImg('assets/julia.png'),bond:loadImg('assets/bond.png'),zayn:loadImg('assets/zayn.png'),zaynCity:loadImg('assets/zayn-city.png'),mango:loadImg('assets/mango.png'),mangoPort:loadImg('assets/mango-port.png'),mangoPortThumbs:loadImg('assets/mango-port-thumbs.png'),haru:loadImg('assets/haru.png'),haruSnow:loadImg('assets/haru-winter.png'),blaise:loadImg('assets/blaise.png'),dogHungry:loadImg('assets/dog-hungry.png'),dogLove:loadImg('assets/dog-love.png')};
const HALF={guide:1,julia:1,bond:1,zayn:1,mango:1}; // half-body drawings (cut at the hips)
const ready=i=>i.complete&&i.naturalWidth>0;
const MIP=new Map();
function mip(im,px){let w=im.naturalWidth,h=im.naturalHeight;if(px>=h*.6)return im;let L=MIP.get(im);if(!L){L=[im];MIP.set(im,L)}let k=0,src=im;
  while(h/2>=px*1.15){k++;if(!L[k]){const c2=document.createElement('canvas');c2.width=Math.max(1,Math.round(w/2));c2.height=Math.max(1,Math.round(h/2));const g=c2.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(L[k-1],0,0,c2.width,c2.height);L[k]=c2}src=L[k];w=src.width;h=src.height}return src}
function sprite(c,im,x,feet,h,o={}){if(!ready(im))return false;const w=h*im.naturalWidth/im.naturalHeight;const src=mip(im,h*Math.abs(c.getTransform().d));c.save();if(o.alpha!=null)c.globalAlpha=o.alpha;if(o.filter)c.filter=o.filter;
  c.translate(x,feet);if(o.flip)c.scale(-1,1);if(o.rot)c.rotate(o.rot);c.imageSmoothingQuality='high';c.drawImage(src,-w/2,-h,w,h);c.restore();return true}
const hero=(c,x,feet,h,o)=>sprite(c,IMG[S.char||'leeho'],x,feet,h,o);
const pup=(c,x,feet,h,sad,o={})=>sprite(c,IMG.dog,x,feet,h,Object.assign({filter:sad?'grayscale(.7) brightness(.85)':undefined},o));

/* placeholder NPCs in the same flat, outlined style (to be replaced by Lulu's drawings) */
const LOOK={
  guide:{skin:'#c98e62',top:'#b9a06a',pants:'#6d5a3a',hat:'safari',hair:'#3b2a1a',name:'Ranger Kavi'},
  bond:{skin:'#e8c4a0',top:'#1b1b1b',pants:'#1b1b1b',hat:'band',hair:'#d8b04a',name:'Kavi Bond'},
  julia:{skin:'#e0b48a',top:'stripes',pants:'#2e4a7a',hat:'sailor',hair:'#c9a45a',name:'Julia'},
  zayn:{skin:'#e3ad86',top:'#2f6a2a',pants:'#6b5a3a',hat:'safari',hair:'#1d1d1d',name:'Zayn Strong',big:1},
  zaynCity:{skin:'#e3ad86',top:'#1b1b1b',pants:'#1b1b1b',hat:'safari',hair:'#1d1d1d',name:'Zayn Strong'},
  mango:{gorilla:1,name:'Mango'},
  haru:{skin:'#e0b48a',top:'#6b6f7a',pants:'#3a3d48',hat:'bun',hair:'#d8d8d8',name:'Sensei Haru'},
  yuki:{skin:'#e8c4a0',top:'#e8f2f8',pants:'#5a6a8a',hat:'hood',hair:'#1d1f2b',name:'Yuki'},
  tora:{skin:'#c98e62',top:'#f1e6d0',pants:'#2b2b45',hat:'band',hair:'#1d1d1d',name:'Tora',big:1},
  haruSnow:{skin:'#f0d2b4',top:'#1d1d1d',pants:'#1d1d1d',hair:'#e8e8e8',name:'Sensei Haru'},
  mangoPort:{skin:'#f4f4f4',top:'#4a78c0',pants:'#d8c8a8',hair:'#1d1d1d',name:'Mango',big:1},
  mangoPortThumbs:{skin:'#f4f4f4',top:'#4a78c0',pants:'#d8c8a8',hair:'#1d1d1d',name:'Mango',big:1},
  blaise:{skin:'#e8c4a0',top:'#2e6fb8',pants:'#1d1f2b',hat:'band',hair:'#7a5a3a',name:'Coach Blaise'},
  sora:{skin:'#e0b48a',top:'#f2c84b',pants:'#3a3d48',hat:'bun',hair:'#1d1d1d',name:'Sora'},
  rafi:{skin:'#c98e62',top:'#e8d8b0',pants:'#7a5a3a',hat:'safari',hair:'#2a1d12',name:'Rafi'},
  leila:{skin:'#d8a878',top:'#2aa198',pants:'#e8d8b0',hat:'bun',hair:'#2a1d12',name:'Leila'},
  sahara:{skin:'#e8c4a0',top:'#c9a46a',pants:'#5a4a3a',hat:'safari',hair:'#d8d8d8',name:'Professor Sahara',big:1}};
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
  if(L.hat==='bun'){P(L.hair,()=>c.arc(0,-108,6,0,7));c.strokeStyle=INK;c.beginPath();c.moveTo(-8,-99);c.quadraticCurveTo(-12,-80,-6,-76);c.stroke()}
  if(L.hat==='hood'){P('#1d1f2b',()=>c.arc(0,-92,13.5,0,7));P(L.skin,()=>c.rect(-9,-96,18,7))}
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
let OS=0;const offscreen=(w,h,fn)=>{const k=OS||DPR;const o=document.createElement('canvas');o.width=Math.round(w*k);o.height=Math.round(h*k);const g=o.getContext('2d');g.scale(k,k);fn(g);return o};

/* ---------- content: helpers, warm-ups and concept pools. The final questions are GENERATED (see QUESTION GENERATORS) ---------- */
/* Chapter 1, Differentiation Forest (final questions are generated) */
const CB=lines=>'<div class="copy">'+lines.map(l=>{const a=l[0]==='!';if(a)l=l.slice(1);const [m,n]=l.split('|');return `<div class="ln${a?' ans':''}"><span>${m}</span>${n?`<i>&larr; ${n}</i>`:''}</div>`}).join('')+'</div>';
const QTXT='';
const STEPS=[];
const RES=[];
const HELP=[
 {key:'julia',col:13,ob:'river',ocols:[16,17],phase:'boat',
  talk:[['N','Ahoy! The river ahead is wild, and my boat only carries people who can <b>differentiate</b> anything.'],['P','Even 3/x? There is no power to bring down.'],
        ['N','There is! Rewrite it as a power first: 3/x = 3x<sup>&minus;1</sup>. Then bring the power down and lower it by one.'],
        ['N','Here is how I would write it in my book:'+CB(['y = x&sup2; + 2/x','y = x&sup2; + 2x<sup>&minus;1</sup>|rewrite as a power','dy/dx = 2x &minus; 2x<sup>&minus;2</sup>|power down, lower by 1','dy/dx = 2x &minus; 2/x&sup2;','At x = 2: dy/dx = 4 &minus; 2/4','!dy/dx = 3.5'])],
        ['P','Rewrite, differentiate, substitute. Okay, let me try.']],
  warm:{type:'mcq',prompt:'Warm-up: differentiate 4x&sup3; &minus; 2x + 1/(2x) with respect to x.',options:['12x&sup2; &minus; 2 &minus; 1/(2x&sup2;)','12x&sup2; &minus; 2 + 1/(2x&sup2;)','12x&sup2; &minus; 1/(2x&sup2;)','12x&sup2; &minus; 2 &minus; 2/x&sup2;'],correct:0,hint:'Write 1/(2x) as (1/2)x<sup>&minus;1</sup> first. What happens to the power and the sign when you differentiate?'},
  go:'Hop in! The rapids are rough. Tap to pull the oars and keep us off the rocks!'},
 {key:'zayn',col:32,ob:'rock',ocols:[35,36],phase:'glider',
  talk:[['N','HALT! This boulder only moves for someone who understands <b>normals</b>.'],['P','The normal is the line at right angles to the curve, right?'],
        ['N','Exactly. If the tangent has gradient m, the normal has gradient &minus;1/m. So if the tangent has gradient 4, the normal has gradient &minus;1/4.'],
        ['N','Then use y &minus; y&#8321; = m(x &minus; x&#8321;). In my book it looks like this:'+CB(['Normal: gradient 3, through (2, 5)','y &minus; 5 = 3(x &minus; 2)|y &minus; y&#8321; = m(x &minus; x&#8321;)','y &minus; 5 = 3x &minus; 6','!y = 3x &minus; 1'])],
        ['N','Always find the point first: put the x-value into the curve to get y.'],['P','Negative reciprocal, then the point. Got it.']],
  warm:{type:'num',prompt:'Warm-up: a tangent has gradient &minus;4. What is the gradient of the normal?',answer:.25,hint:'Perpendicular gradients multiply to &minus;1.'},
  go:'Good! Even I cannot lift this boulder, but my hot-air balloon can lift you over it. Climb in, and tap to fire the burner!'},
 {key:'mango',col:51,ob:'logs',ocols:[54,55],phase:'vine',
  talk:[['N','Hmm. Fallen trees everywhere. Only someone who can find where a line <b>meets a curve again</b> gets past.'],['P','So I set the curve equal to the normal?'],
        ['N','Yes. Clear the fractions to get a quadratic, then factorise:'+CB(['Where does y = x + 2/x meet y = 3?','x + 2/x = 3','x&sup2; + 2 = 3x|multiply by x','x&sup2; &minus; 3x + 2 = 0','(x &minus; 1)(x &minus; 2) = 0','!x = 1 or x = 2'])],
        ['N','If you already know one root, the other one is the new point. Then find its y-coordinate.'],['P','Let me work it out.']],
  warm:{type:'num',prompt:'Warm-up: x&sup2; &minus; 5x + 4 = 0 has one root x = 1. What is the other root?',answer:4,hint:'Factorise into two brackets, one of them (x &minus; 1).'},
  go:'Zayn lent me the balloon. Hop in the basket with me, and tap to fire the burner over the fallen trees!'}];

/* Chapter 2, Integration City: boss is Q11 (area between y = 2x^2 + 6x + 7 and y = 2x + 13); Q4 is a warm-up */
const QTXT_I='';
const STEPS_I=[];
const RES_I=[];
const HELP_I=[
 {key:'haru',col:13,ob:'gate',ocols:[16,17],phase:'climb',
  talk:[['N','Welcome to Integration City. The gate opens only for those who can find where two graphs <b>meet</b>.'],['P','The curve and the line cross twice in the diagram.'],
        ['N','At a crossing point both graphs have the same y, so set them equal:'+CB(['y = x&sup2; + 1 and y = 2x + 4','x&sup2; + 1 = 2x + 4','x&sup2; &minus; 2x &minus; 3 = 0','(x &minus; 3)(x + 1) = 0','x = 3 or x = &minus;1','y = 10 or y = 2|y from the line','!(3, 10) and (&minus;1, 2)'])],
        ['N','If every term has a common factor, divide it out first: 3x&sup2; &minus; 6x &minus; 9 = 0 becomes x&sup2; &minus; 2x &minus; 3 = 0.'],['P','Let me work it out.']],
  warm:{type:'num',prompt:'Warm-up: y = x&sup2; meets y = x + 2 at two points. What is the positive x-coordinate?',answer:2,hint:'Set x&sup2; = x + 2, rearrange to = 0 and factorise.'},
  go:'The gate is open. Now climb the construction site to the rooftop, and watch out for the rolling drums!'},
 {key:'zaynCity',col:32,ob:'fence',ocols:[35,36],phase:'climb',
  talk:[['N','Zayn Strong. Undercover tonight. Only someone who can <b>integrate</b> gets past this bamboo fence.'],['P','I need to integrate to find an area.'],
        ['N','Raise each power by one and divide by the new power. Roots become powers first:'+CB(['&int; (6x&sup2; + 4&radic;x) dx','= &int; (6x&sup2; + 4x<sup>1/2</sup>) dx|&radic;x = x<sup>1/2</sup>','= 6x&sup3;/3 + 4x<sup>3/2</sup>/(3/2) + c','!= 2x&sup3; + (8/3)x<sup>3/2</sup> + c'])],
        ['N','A known point finds c:'+CB(['y = 2x&sup3; + c passes through (1, 5)','5 = 2(1)&sup3; + c','!c = 3'])],
        ['N','For the area between two graphs: &int; (top &minus; bottom) dx between the x-values where they meet. Between y = 9 and y = x&sup2;, that is &int; from &minus;3 to 3 of (9 &minus; x&sup2;) dx.'],['P','Top minus bottom. Got it.']],
  warm:{type:'num',prompt:'Warm-up: dy/dx = 6&radic;x &minus; 2x, and y = 1 when x = 1. Find y when x = 4.',answer:14,hint:'Integrate to get y with a + c (&radic;x = x<sup>1/2</sup>). Use x = 1, y = 1 to find c, then substitute x = 4.'},
  go:'Nice. The street is fenced off, so up the girders you go. Jump the drums!'},
 {key:'tora',col:51,ob:'crates',ocols:[54,55],phase:'climb',
  talk:[['N','HUP! I guard the last alley. Show me you can <b>evaluate</b> a definite integral without slipping.'],['P','Substitute the top limit, then subtract the bottom limit.'],
        ['N','Yes. Square brackets, then top minus bottom:'+CB(['&int; from 1 to 3 of 2x dx','= [x&sup2;] from 1 to 3','= 3&sup2; &minus; 1&sup2;','!= 8'])],
        ['N','Use brackets for a negative limit:'+CB(['[x&sup3; + x] from &minus;1 to 2','= (8 + 2) &minus; ((&minus;1)&sup3; + (&minus;1))|brackets!','= 10 &minus; (&minus;2)','!= 12'])],
        ['N','An area must come out positive. A negative answer usually means you did bottom minus top.'],['P','Brackets for the bottom limit.']],
  warm:{type:'mcq',prompt:'Warm-up: evaluate the integral of (4 &minus; x&sup2;) from x = 0 to x = 2.',options:['16/3','8','8/3','4'],correct:0,hint:'Integrate to 4x &minus; x&sup3;/3, then substitute 2 and 0.'},
  go:'Strong mind! One last tower to climb. The exit is on the roof!'}];

/* Chapter 3, Progression Port: AP and GP. Boss is Q5 (AP 12 - p, 2p, 4p - 5); Q3 (GP) in the warm-ups */
const QTXT_S='';
const STEPS_S=[];
const RES_S=[];
const THEORY_S=[
 {q:'In an arithmetic progression, each term is found by...',o:['adding the same number each time','multiplying by the same number each time','squaring the previous term','adding the two previous terms'],c:0,h:'Think of 5, 14, 23, ... What happens from one term to the next?'},
 {q:'In a geometric progression, each term is found by...',o:['multiplying by the same number each time','adding the same number each time','dividing by n','subtracting the first term'],c:0,h:'Think of 64, 48, 36, 27, ... What do you do to get from one term to the next?'},
 {q:'The nth term of an AP with first term a and common difference d is...',o:['a + (n &minus; 1)d','a + nd','ar&#8319;&#8315;&sup1;','n/2 [2a + (n &minus; 1)d]'],c:0,h:'The first term needs zero steps of d. How many steps does the nth term need?'},
 {q:'The nth term of a GP with first term a and common ratio r is...',o:['ar&#8319;&#8315;&sup1;','ar&#8319;','a + (n &minus; 1)r','a/(1 &minus; r)'],c:0,h:'The first term is a, which is ar&#8304;. What power does the nth term need?'},
 {q:'A GP has a sum to infinity only when...',o:['&minus;1 &lt; r &lt; 1','r &gt; 1','r = 1','r is a whole number'],c:0,h:'The terms must keep shrinking towards zero. What does that need from r?'},
 {q:'The sum to infinity of a GP is...',o:['a/(1 &minus; r)','a/(r &minus; 1)','a(1 &minus; r&#8319;)','ar/(1 &minus; r)'],c:0,h:'Try it on 1 + 1/2 + 1/4 + ..., which adds up to 2.'},
 {q:'Sum of the first n terms of an AP:',o:['n/2 [2a + (n &minus; 1)d]','n[2a + (n &minus; 1)d]','a + (n &minus; 1)d','n/2 (a + d)'],c:0,h:'Pair the first and last terms: each pair has the same total.'},
 {q:'A GP has terms 36 then 27. What is the common ratio?',o:['3/4','4/3','&minus;9','9'],c:0,h:'Divide a term by the one before it.'},
 {q:'For an AP, three consecutive terms a, b, c satisfy...',o:['2b = a + c','b&sup2; = ac','b = a + c','a + b = c'],c:0,h:'The middle term is the average of its neighbours.'},
 {q:'If n must be a whole number and you get n &lt; 44.9, the largest n is...',o:['44','45','44.9','43'],c:0,h:'Which whole numbers are less than 44.9?'}];
const HELP_S=[
 {key:'julia',col:13,ob:'net',ocols:[16,17],phase:'sling',
  talk:[['N','Welcome to Progression Port! The nets are down, and they only lift for someone who knows <b>progressions</b>.'],['P','Arithmetic adds the same amount each time, and geometric multiplies, right?'],
        ['N','Exactly. In an AP the <b>common difference</b> stays the same:'+CB(['x, 8, 3x are in an AP','8 &minus; x = 3x &minus; 8|term 2 &minus; term 1 = term 3 &minus; term 2','16 = 4x','!x = 4'])],
        ['N','In a GP the <b>common ratio</b> stays the same:'+CB(['48, 12, 3, ...','r = 12 &divide; 48|a term &divide; the one before','!r = 1/4'])],['P','Differences for AP, ratios for GP.']],
  warm:{type:'num',prompt:'Warm-up: a GP has third term 18 and fourth term 6. Find the common ratio.',answer:1/3,hint:'Divide the fourth term by the third term. A fraction is fine.'},
  go:'Help me launch coconuts at those crates to free the nets! Drag back the slingshot and let go.'},
 {key:'zayn',col:32,ob:'barrels',ocols:[35,36],phase:'sling',
  talk:[['N','Barrels everywhere! Only someone who can <b>add up</b> a progression moves them.'],['P','There are formulas for the sum, aren&rsquo;t there?'],
        ['N','For an AP: S<sub>n</sub> = n/2 [2a + (n &minus; 1)d].'+CB(['2, 5, 8, ...   a = 2, d = 3','S&#8321;&#8320; = 10/2 [2(2) + 9(3)]','= 5 &times; 31','!S&#8321;&#8320; = 155'])],
        ['N','For a GP with &minus;1 &lt; r &lt; 1: S&#8734; = a/(1 &minus; r). Only know later terms? Find r first, then a:'+CB(['2nd term 12, 3rd term 6','r = 6 &divide; 12 = 1/2','a = 12 &divide; 1/2 = 24|a &times; r = 12','S&#8734; = 24 &divide; (1 &minus; 1/2)','!S&#8734; = 48'])],['P','Ratio first, then the first term.']],
  warm:{type:'num',prompt:'Warm-up: the same GP (third term 18, fourth term 6). Find its sum to infinity.',answer:243,hint:'Find r, then the first term using ar&sup2; = 18. Then use a/(1 &minus; r).'},
  go:'Strong work! Now knock those barrels off the pier with the slingshot!'},
 {key:'mangoPort',col:51,ob:'anchor',ocols:[54,55],phase:'sling',
  talk:[['N','Hmm. A giant anchor blocks the jetty. Only someone who can find <b>how many terms</b> may pass.'],['P','I write the nth term and compare it with the limit?'],
        ['N','Yes. The nth term is a + (n &minus; 1)d. Solve the inequality, then round <b>down</b>:'+CB(['How many terms of 2, 5, 8, ... are &lt; 50?','2 + 3(n &minus; 1) &lt; 50','3(n &minus; 1) &lt; 48','n &minus; 1 &lt; 16','n &lt; 17','!16 terms|n must be whole'])],['P','Round down. Got it.']],
  warm:{type:'num',prompt:'Warm-up: an AP starts 3, 7, 11, ... Which term is 43?',answer:11,hint:'Solve 3 + 4(n &minus; 1) = 43.'},
  go:'Last one. Sling coconuts at the crates holding the anchor!'}];


/* Chapter 4, Pascal Peaks: binomial expansion (final questions are generated) */
const QTXT_B='';
const STEPS_B=[];
const RES_B=[];
const HELP_B=[
 {key:'blaise',col:13,ob:'snowdrift',ocols:[16,17],phase:'ski',
  talk:[['N','Welcome to Pascal Peaks! This snowdrift only clears for someone who knows their <b>binomial coefficients</b>.'],['P','The numbers from Pascal&rsquo;s triangle?'],
        ['N','Yes. Each number is the sum of the two above it, and row n gives the coefficients of (1 + x)<sup>n</sup>:'+CB(['Row 4:   1   4   6   4   1','(1 + x)<sup>4</sup> = 1 + 4x + 6x&sup2; + 4x&sup3; + x<sup>4</sup>|read the row'])],
        ['N','For a big row, use <sup>n</sup>C<sub>r</sub> = n! / (r!(n &minus; r)!):'+CB(['<sup>6</sup>C<sub>2</sub> = 6! / (2! 4!)','= (6 &times; 5) / (2 &times; 1)|the 4! cancels','!= 15'])],
        ['P','Pascal for small rows, nCr for big ones.']],
  warm:{type:'num',prompt:'Warm-up: find <sup>8</sup>C<sub>3</sub>.',answer:56,hint:'<sup>8</sup>C<sub>3</sub> = (8 &times; 7 &times; 6) / (3 &times; 2 &times; 1).'},
  go:'Snowdrift cleared! Now ski down the slope, and dodge everything in your way.'},
 {key:'sora',col:32,ob:'icewall',ocols:[35,36],phase:'ski',
  talk:[['N','Brr! This ice wall melts only for someone who remembers to <b>raise the number as well</b>.'],['P','What do you mean?'],
        ['N','In (1 + 3x)<sup>n</sup> the whole bracket (3x) is raised to the power, not just the x:'+CB(['(1 + 3x)<sup>4</sup>','= 1 + <sup>4</sup>C<sub>1</sub>(3x) + <sup>4</sup>C<sub>2</sub>(3x)&sup2; + <sup>4</sup>C<sub>3</sub>(3x)&sup3; + ...','= 1 + 4(3x) + 6(9x&sup2;) + 4(27x&sup3;) + ...|(3x)&sup2; = 9x&sup2;, not 3x&sup2;','!= 1 + 12x + 54x&sup2; + 108x&sup3; + ...'])],
        ['N','So each coefficient is the number from <sup>n</sup>C<sub>r</sub> times the number from the power.'],['P','Raise the 3 as well. Got it.']],
  warm:{type:'mcq',prompt:'Warm-up: what is the term in x&sup2; in the expansion of (1 + 2x)<sup>5</sup>?',options:['40x&sup2;','10x&sup2;','20x&sup2;','80x&sup2;'],correct:0,hint:'It is <sup>5</sup>C<sub>2</sub>(2x)&sup2;. Work out <sup>5</sup>C<sub>2</sub> and (2x)&sup2; separately.'},
  go:'The ice is melting! Down the slope you go. Watch the rocks!'},
 {key:'yuki',col:51,ob:'crevasse',ocols:[54,55],phase:'ski',
  talk:[['N','Careful, a crevasse! You cross it by <b>estimating</b> with your expansion.'],['P','How does an expansion help with a number like 1.03<sup>4</sup>?'],
        ['N','Pick x so that the bracket becomes your number, then substitute:'+CB(['1.03<sup>4</sup> using (1 + 3x)<sup>4</sup> = 1 + 12x + 54x&sup2; + 108x&sup3; + ...','1 + 3x = 1.03|match the bracket','x = 0.01','&asymp; 1 + 0.12 + 0.0054 + 0.000108','!&asymp; 1.125508'])],
        ['N','x is tiny, so each term is much smaller than the one before. That is why a few terms are enough.'],['P','Match the bracket, then substitute.']],
  warm:{type:'num',prompt:'Warm-up: you want (1 + 2x)<sup>9</sup> to become 1.04<sup>9</sup>. Which value of x do you use?',answer:.02,hint:'Solve 1 + 2x = 1.04.'},
  go:'Last run! Ski down and the crevasse bridge is yours.'}];
const THEORY_B=[
 {q:'How many terms are there in the full expansion of (1 + x)<sup>9</sup>?',o:['10','9','8','11'],c:0,h:'Count the powers from x<sup>0</sup> up to x<sup>9</sup>.'},
 {q:'Which row of Pascal&rsquo;s triangle gives the coefficients of (a + b)<sup>4</sup>?',o:['1 4 6 4 1','1 3 3 1','1 5 10 10 5 1','1 4 4 1'],c:0,h:'Row 2 is 1 2 1 and row 3 is 1 3 3 1. Add neighbours to get the next row.'},
 {q:'<sup>5</sup>C<sub>2</sub> = ?',o:['10','20','5','15'],c:0,h:'(5 &times; 4) / (2 &times; 1).'},
 {q:'In (1 + 2x)<sup>6</sup>, the x&sup2; term is <sup>6</sup>C<sub>2</sub> &times; ...',o:['(2x)&sup2;','2x&sup2;','x&sup2;','2&sup2;x'],c:0,h:'The whole bracket 2x is squared.'},
 {q:'Each number inside Pascal&rsquo;s triangle is...',o:['the sum of the two numbers above it','the product of the two numbers above it','double the number above it','one more than the number above it'],c:0,h:'Look at 1 2 1 &rarr; 1 3 3 1. Where does each 3 come from?'},
 {q:'<sup>n</sup>C<sub>0</sub> is always equal to...',o:['1','0','n','n!'],c:0,h:'Every row of Pascal&rsquo;s triangle starts with the same number.'},
 {q:'<sup>n</sup>C<sub>r</sub> and <sup>n</sup>C<sub>n&minus;r</sub> are...',o:['equal','opposite in sign','always different','reciprocals'],c:0,h:'Pascal&rsquo;s triangle is symmetrical.'},
 {q:'To estimate 1.06<sup>5</sup> using (1 + 2x)<sup>5</sup>, use x =',o:['0.03','0.06','0.3','0.6'],c:0,h:'Solve 1 + 2x = 1.06.'},
 {q:'Why can we stop after a few terms when x is small?',o:['Later terms are very small','Later terms are always zero','Later terms cancel out','Later terms are negative'],c:0,h:'What happens to 0.001&sup2; and 0.001&sup3;?'},
 {q:'(2x)&sup3; = ?',o:['8x&sup3;','2x&sup3;','6x&sup3;','6x'],c:0,h:'(2x)(2x)(2x).'}];
const ALT_B={qtxt:'(a) Expand (1 + 3x)<sup>7</sup> in ascending powers of x, up to and including the term in x&sup3;, simplifying each coefficient. (b) Using your expansion with a suitable value of x, estimate 1.003<sup>7</sup> correct to 6 significant figures.',fig:null,
 steps:[{type:'num',prompt:'<b>Step 1.</b> Find the coefficient of x in the expansion of (1 + 3x)<sup>7</sup>.',answer:21,hint:'The x term is <sup>7</sup>C<sub>1</sub>(3x).'},
  {type:'mcq',prompt:'<b>Step 2.</b> Which is the expansion up to and including the term in x&sup3;?',options:['1 + 21x + 189x&sup2; + 945x&sup3;','1 + 21x + 63x&sup2; + 105x&sup3;','1 + 7x + 21x&sup2; + 35x&sup3;','1 + 21x + 189x&sup2; + 315x&sup3;'],correct:0,hint:'Each term is <sup>7</sup>C<sub>r</sub>(3x)<sup>r</sup>: (3x)&sup2; = 9x&sup2; and (3x)&sup3; = 27x&sup3;.'},
  {type:'mcq',prompt:'<b>Step 3.</b> Estimate 1.003<sup>7</sup> correct to 6 significant figures.',options:['1.02119','1.02100','1.02118','1.00210'],correct:0,hint:'Solve 1 + 3x = 1.003 for x, substitute into each term, add, then round.'}],
 res:['The x term is <sup>7</sup>C<sub>1</sub>(3x) = 21x, so the coefficient is 21','(1 + 3x)<sup>7</sup> = 1 + 21x + 189x&sup2; + 945x&sup3; + ...','x = 0.001: 1 + 0.021 + 0.000189 + 0.000000945 = 1.021189945, so 1.02119 to 6 s.f.']};

/* Chapter 5, Quadratic Desert (final questions are generated: genQA / genQB) */
const HELP_Q=[
 {key:'rafi',col:13,ob:'cactus',ocols:[16,17],phase:'dune',
  talk:[['N','Salaam, traveller! I am Rafi, explorer of the dunes. These cacti only part for someone who can read a quadratic&rsquo;s <b>discriminant</b>.'],['P','The b&sup2; &minus; 4ac part of the formula?'],
        ['N','Exactly. It tells you how many roots there are before you solve anything: positive means 2 roots, zero means 1 repeated root, negative means no real roots.'],
        ['N','Here is how I would write it in my book:'+CB(['x&sup2; + 10x + k = 0 has equal roots','b&sup2; &minus; 4ac = 0|equal roots','10&sup2; &minus; 4(1)(k) = 0','100 &minus; 4k = 0','!k = 25'])],
        ['N','If k appears in two places, you get a quadratic in k:'+CB(['x&sup2; + kx + (k + 8) = 0, repeated roots','k&sup2; &minus; 4(k + 8) = 0','k&sup2; &minus; 4k &minus; 32 = 0','(k &minus; 8)(k + 4) = 0','!k = 8 or k = &minus;4'])],['P','Discriminant first, then solve. Got it.']],
  warm:{type:'num',prompt:'Warm-up: find the discriminant of x&sup2; + 3x &minus; 4.',answer:25,hint:'b&sup2; &minus; 4ac with a = 1, b = 3, c = &minus;4. Careful with the two minus signs.'},
  go:'The cacti are parting! Grab a sandboard and race to the next dune.'},
 {key:'leila',col:32,ob:'quicksand',ocols:[35,36],phase:'dune',
  talk:[['N','Stop! Quicksand. I am Leila, and I only lay planks for someone who can <b>solve</b> a quadratic.'],['P','Factorise, then set each bracket to zero?'],
        ['N','Yes. When the x&sup2; term has a number in front, the brackets need it too:'+CB(['3x&sup2; &minus; 7x + 2 = 0','(3x &minus; 1)(x &minus; 2) = 0|multiply back to check','3x &minus; 1 = 0 or x &minus; 2 = 0','!x = 1/3 or x = 2'])],
        ['N','Some equations hide a quadratic. Swap x&sup2; for u:'+CB(['x&sup2; + 2 &minus; 15/x&sup2; = 0','x<sup>4</sup> + 2x&sup2; &minus; 15 = 0|multiply by x&sup2;','u&sup2; + 2u &minus; 15 = 0|u = x&sup2;','(u + 5)(u &minus; 3) = 0','u = 3 (u = &minus;5 has no real x)','!x = &plusmn;&radic;3'])],['P','Brackets, then each one equals zero.']],
  warm:{type:'mcq',prompt:'Warm-up: solve 2x&sup2; &minus; 5x &minus; 3 = 0.',options:['x = 3 or x = &minus;1/2','x = &minus;3 or x = 1/2','x = 3 or x = &minus;2','x = 3/2 or x = &minus;1'],correct:0,hint:'Look for (2x + ?)(x &minus; ?). Multiply your brackets back out to check.'},
  go:'Planks are down! Board across the dunes, and jump everything in your way.'},
 {key:'sahara',col:51,ob:'pillar',ocols:[54,55],phase:'dune',
  talk:[['N','Ah, a visitor. I am Professor Sahara. This fallen pillar moves only for someone who can solve a quadratic <b>inequality</b>.'],['P','Like x&sup2; &minus; 4x + 3 &lt; 0?'],
        ['N','Yes. Never just divide or square-root. Find the roots, sketch the curve, then read off the answer:'+CB(['x&sup2; &minus; 4x + 3 &lt; 0','(x &minus; 1)(x &minus; 3) &lt; 0','roots x = 1 and x = 3','&cup; shape: below the axis between the roots|sketch it!','!1 &lt; x &lt; 3'])],
        ['N','For &gt; 0 it is the two outside parts: x &lt; 1 or x &gt; 3.'],['P','Sketch, then read it off.']],
  warm:{type:'mcq',prompt:'Warm-up: solve (x &minus; 2)(x + 5) &gt; 0.',options:['x &lt; &minus;5 or x &gt; 2','&minus;5 &lt; x &lt; 2','x &gt; 2','x &lt; 2 or x &gt; 5'],correct:0,hint:'Roots at x = 2 and x = &minus;5. A &cup; shape is above the axis outside its roots.'},
  go:'The pillar is rolling away! One last dune run to the pyramid.'}];
const THEORY_Q=[
 {q:'A quadratic has discriminant b&sup2; &minus; 4ac &lt; 0. How many real roots?',o:['None','One','Two','Three'],c:0,h:'Under the square root in the formula there would be a negative number.'},
 {q:'Equal (repeated) roots means the discriminant is...',o:['0','1','negative','positive'],c:0,h:'Then &plusmn;&radic;(b&sup2; &minus; 4ac) adds nothing, so both roots are the same.'},
 {q:'The discriminant of 2x&sup2; + x &minus; 3 is...',o:['25','&minus;23','23','7'],c:0,h:'1&sup2; &minus; 4(2)(&minus;3) = 1 + 24.'},
 {q:'(x &minus; 1)(x &minus; 4) &lt; 0 is true when...',o:['1 &lt; x &lt; 4','x &lt; 1 or x &gt; 4','x &lt; 4','x &gt; 1'],c:0,h:'A &cup; shape dips below the axis between its roots.'},
 {q:'The roots of 3x&sup2; &minus; 7x + 2 = 0 are...',o:['1/3 and 2','3 and 2','&minus;1/3 and &minus;2','1/3 and &minus;2'],c:0,h:'(3x &minus; 1)(x &minus; 2) = 0.'},
 {q:'x<sup>4</sup> &minus; 5x&sup2; + 4 = 0 becomes which quadratic with u = x&sup2;?',o:['u&sup2; &minus; 5u + 4 = 0','u&sup2; &minus; 5u&sup2; + 4 = 0','u<sup>4</sup> &minus; 5u + 4 = 0','u &minus; 5u + 4 = 0'],c:0,h:'x<sup>4</sup> = (x&sup2;)&sup2; = u&sup2;.'},
 {q:'If u = x&sup2; and you find u = &minus;9, then...',o:['there is no real x','x = &minus;3','x = 3','x = &plusmn;3'],c:0,h:'A real number squared is never negative.'},
 {q:'The graph of y = x&sup2; &minus; 6x + 5 crosses the x-axis at...',o:['x = 1 and x = 5','x = &minus;1 and x = &minus;5','x = 6 and x = 5','x = 0 and x = 5'],c:0,h:'Factorise: (x &minus; 1)(x &minus; 5).'},
 {q:'For x&sup2; &minus; 6x + k = 0 to have equal roots, k =',o:['9','36','6','3'],c:0,h:'36 &minus; 4k = 0.'},
 {q:'The graph of a quadratic with a positive x&sup2; term is shaped like...',o:['&cup; (a valley)','&cap; (a hill)','a straight line','an S'],c:0,h:'Try y = x&sup2;: it opens upwards.'}];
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
const THEORY_I=[
 {q:'Integrate x&#8319; with respect to x (n &ne; &minus;1).',o:['x&#8319;&#8314;&sup1;/(n+1) + c','nx&#8319;&#8315;&sup1;','x&#8319;&#8314;&sup1; + c','x&#8319;/(n+1) + c'],c:0,h:'Integrating undoes differentiating. What would you differentiate to get x&#8319;?'},
 {q:'Why do we add + c to an indefinite integral?',o:['Differentiating wipes out constants, so any constant could have been there','It stands for "curve"','It is only needed for definite integrals','It makes the answer bigger'],c:0,h:'What happens to a constant when you differentiate it?'},
 {q:'For a curve above the x-axis, the definite integral from a to b gives...',o:['the area between the curve and the x-axis from a to b','the gradient at x = b','the x-intercepts of the curve','the highest point of the curve'],c:0,h:'Think of adding up lots of very thin strips under the curve.'},
 {q:'Integrate (ax + b)&#8319; with respect to x (n &ne; &minus;1).',o:['(ax + b)&#8319;&#8314;&sup1; / (a(n+1)) + c','(ax + b)&#8319;&#8314;&sup1; / (n+1) + c','a(ax + b)&#8319;&#8314;&sup1; / (n+1) + c','na(ax + b)&#8319;&#8315;&sup1;'],c:0,h:'Differentiate your answer: does the chain rule&rsquo;s extra factor of a cancel out?'},
 {q:'Do you need + c in a definite integral?',o:['No, it cancels out','Yes, always','Only when the answer is negative','Only when n = &minus;1'],c:0,h:'Write F(b) + c &minus; (F(a) + c). What happens to the c?'},
 {q:'Evaluate the integral of 3x&sup2; from x = 0 to x = 2.',o:['8','12','6','4'],c:0,h:'Integrate first, then substitute the top limit and subtract the bottom limit.'},
 {q:'If a curve lies below the x-axis between a and b, its definite integral is...',o:['negative','positive','zero','undefined'],c:0,h:'Think about the sign of y in each thin strip.'},
 {q:'Integrate 1/x&sup2; with respect to x.',o:['&minus;1/x + c','1/x + c','&minus;2/x&sup3; + c','x&sup3;/3 + c'],c:0,h:'Rewrite 1/x&sup2; as x to a negative power first.'},
 {q:'Integrate &radic;x with respect to x.',o:['(2/3)x<sup>3/2</sup> + c','(3/2)x<sup>3/2</sup> + c','1/(2&radic;x) + c','x<sup>1/2</sup>/2 + c'],c:0,h:'Write &radic;x as a power of x, raise the power by one, divide by the new power.'},
 {q:'Integration is the reverse of...',o:['differentiation','multiplication','factorising','substitution'],c:0,h:'Which process does integrating undo?'}];

/* ---------- diagrams drawn from the real equations ---------- */
function diagram(kind){let X,Y,o='';const W2=300,H2=230;
  const P=pts=>pts.map(([x,y],i)=>(i?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1)).join(' ');
  const plot=(f,a,b,st=.04)=>{const p=[];for(let x=a;x<=b+1e-9;x+=st)p.push([x,f(x)]);return p};
  const txt=(x,y,t,c,a,extra)=>`<text x="${X(x).toFixed(1)}" y="${Y(y).toFixed(1)}" fill="${c||'#222'}" text-anchor="${a||'start'}" ${extra||''}>${t}</text>`;
  const axes=(x0,x1,y0,y1)=>`<path d="${P([[x0,0],[x1,0]])}" stroke="#222" marker-end="url(#ar)"/><path d="${P([[0,y0],[0,y1]])}" stroke="#222" marker-end="url(#ar)"/>`+txt(x1,0,'x','#222','start','dx="4" dy="4"')+txt(0,y1,'y','#222','start','dx="8" dy="10"')+`<text x="${X(0)-14}" y="${Y(0)+15}">O</text>`;
  const dot=(x,y)=>`<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4" fill="#222"/>`;
  if(kind==='q7'){X=x=>34+x*33;Y=y=>212-y*22;const f=x=>x+3/x;
    o+=axes(-.7,7.7,-.5,9);o+=`<path d="${P(plot(f,.42,7.3))}" stroke="#c4282a" stroke-width="2.5" fill="none"/>`;
    o+=`<path d="${P([[-.6,3.2],[7.4,7.2]])}" stroke="#222" stroke-width="1.8"/>`;
    o+=dot(1,4)+dot(6,6.5)+txt(1.15,3.05,'P(1, 4)')+txt(6,7.15,'Q','#222','middle')+txt(.55,8.3,'y = x + 3/x','#c4282a')+txt(2.4,6.2,'normal at P','#222')}
  if(kind==='q11'){X=x=>150+x*34;Y=y=>212-y*8.6;const f=x=>2*x*x+6*x+7,g=x=>2*x+13;
    const reg=plot(g,-3,1).concat(plot(f,-3,1).reverse());o+=`<path d="${P(reg)}Z" fill="#bdbdbd"/>`;
    o+=axes(-4.3,4.1,-1.2,23);o+=`<path d="${P(plot(f,-4.05,1.55))}" stroke="#222" stroke-width="2" fill="none"/><path d="${P([[-4.2,4.6],[2.6,18.2]])}" stroke="#222" stroke-width="2"/>`;
    o+=txt(4.3,13.4,'y = 2x + 13','#222','end')+txt(-4.15,19.2,'y = 2x&sup2; + 6x + 7')}
  if(kind==='q7b'){X=x=>34+x*33;Y=y=>212-y*22;const f=x=>x+4/x;
    o+=axes(-.7,7.7,-.5,9);o+=`<path d="${P(plot(f,.52,7.3))}" stroke="#c4282a" stroke-width="2.5" fill="none"/>`;
    o+=`<path d="${P([[-.6,14/3-.2],[7.4,7.4/3+14/3]])}" stroke="#222" stroke-width="1.8"/>`;
    o+=dot(1,5)+dot(6,20/3)+txt(1.35,4.0,'P(1, 5)')+txt(6,7.35,'Q','#222','middle')+txt(.7,8.4,'y = x + 4/x','#c4282a')+txt(2.6,6.55,'normal at P','#222')}
  if(kind==='q11b'){X=x=>165+x*42;Y=y=>205-y*12.4;const f=x=>2*x*x+4*x+3,g=x=>2*x+7;
    const reg=plot(g,-2,1).concat(plot(f,-2,1).reverse());o+=`<path d="${P(reg)}Z" fill="#bdbdbd"/>`;
    o+=axes(-3.6,2.9,-.6,15.5);o+=`<path d="${P(plot(f,-3.25,1.6))}" stroke="#222" stroke-width="2" fill="none"/><path d="${P([[-3.4,.2],[2.6,12.2]])}" stroke="#222" stroke-width="2"/>`;
    o+=txt(2.85,8.3,'y = 2x + 7','#222','end')+txt(-3.5,13.6,'y = 2x&sup2; + 4x + 3')}
  return `<svg class="fig2" viewBox="0 0 ${W2} ${H2}" role="img" aria-label="Diagram"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#222"/></marker></defs><g font-family="Patrick Hand, sans-serif" font-size="13" stroke-linecap="round">${o}</g></svg>`}


/* Second-try versions of each boss question (same steps, new numbers) for the guide at the end of a walk */
const ALT_D={qtxt:'A curve has equation y = x + 4/x, x &ne; 0. The point P on the curve has x-coordinate 1. (a) Find the gradient of the curve at P. (b) Find the equation of the normal at P, in the form y = mx + c. (c) Find the point where the normal meets the curve again.',fig:'q7b',
 steps:[{type:'num',prompt:'<b>Step 1.</b> Find the gradient of the curve at P (where x = 1).',answer:-3,hint:'Write 4/x as 4x<sup>&minus;1</sup> before you differentiate, then substitute x = 1.'},
  {type:'mcq',prompt:'<b>Step 2.</b> Which is the equation of the normal at P?',options:['y = x/3 + 14/3','y = &minus;3x + 8','y = 3x + 2','y = &minus;x/3 + 16/3'],correct:0,hint:'Find the y-coordinate of P first. The normal&rsquo;s gradient is the negative reciprocal of the curve&rsquo;s gradient.'},
  {type:'mcq',prompt:'<b>Step 3.</b> Where does the normal meet the curve again?',options:['(6, 20/3)','(6, 7)','(&minus;6, 8/3)','(4, 6)'],correct:0,hint:'Set x + 4/x equal to the normal, multiply through by 3x, and solve. You already know x = 1 is a root.'}],
 res:['dy/dx = 1 &minus; 4/x&sup2;, so the gradient at P is &minus;3','P is (1, 5); the normal has gradient 1/3: y = x/3 + 14/3','x + 4/x = x/3 + 14/3 gives x&sup2; &minus; 7x + 6 = 0, so x = 6 and the point is (6, 20/3)']};
const ALT_I={qtxt:'The diagram shows the curve y = 2x&sup2; + 4x + 3 and the straight line y = 2x + 7. (a) Find the coordinates of the points where the curve and the line intersect. (b) Find the area of the shaded region bounded by the curve and the line.',fig:'q11b',
 steps:[{type:'mcq',prompt:'<b>Step 1.</b> Where do the curve and the line intersect?',options:['(&minus;2, 3) and (1, 9)','(2, 11) and (&minus;1, 5)','(&minus;2, 3) and (1, 8)','(&minus;1, 5) and (2, 11)'],correct:0,hint:'Set 2x&sup2; + 4x + 3 equal to 2x + 7, rearrange to = 0, divide by 2 and factorise. Then put each x into the line.'},
  {type:'mcq',prompt:'<b>Step 2.</b> Which integral gives the shaded area?',options:['&int; from &minus;2 to 1 of (4 &minus; 2x &minus; 2x&sup2;) dx','&int; from &minus;2 to 1 of (2x&sup2; + 2x &minus; 4) dx','&int; from &minus;2 to 1 of (2x&sup2; + 6x + 10) dx','&int; from 3 to 9 of (4 &minus; 2x &minus; 2x&sup2;) dx'],correct:0,hint:'Which graph is on top between the crossing points? Area = &int; (top &minus; bottom) dx between their x-values.'},
  {type:'mcq',prompt:'<b>Step 3.</b> Evaluate the area of the shaded region.',options:['9','27/2','&minus;9','9/2'],correct:0,hint:'Integrate to 4x &minus; x&sup2; &minus; 2x&sup3;/3, then top limit minus bottom limit. Brackets for x = &minus;2.'}],
 res:['2x&sup2; + 4x + 3 = 2x + 7 gives x&sup2; + x &minus; 2 = 0, so x = &minus;2 or 1: points (&minus;2, 3) and (1, 9)','The line is above the curve, so area = &int; from &minus;2 to 1 of (4 &minus; 2x &minus; 2x&sup2;) dx','[4x &minus; x&sup2; &minus; 2x&sup3;/3] from &minus;2 to 1 = 7/3 &minus; (&minus;20/3) = 9']};
const ALT_S={qtxt:'The first three terms of an arithmetic progression are p + 1, 3p and 4p + 2, where p is a constant. (a) Find p. (b) Find the sum of the first 20 terms. (c) Find how many terms of the progression are less than 300.',fig:null,
 steps:[{type:'num',prompt:'<b>Step 1.</b> Find the value of p.',answer:3,hint:'Term 2 minus term 1 equals term 3 minus term 2. Write that as an equation in p.'},
  {type:'mcq',prompt:'<b>Step 2.</b> The AP is 4, 9, 14, ... Find the sum of the first 20 terms.',options:['1030','2060','99','1035'],correct:0,hint:'Use S = n/2 [2a + (n &minus; 1)d] with a = 4 and d = 5.'},
  {type:'num',prompt:'<b>Step 3.</b> How many terms of the progression are less than 300?',answer:60,hint:'Solve 4 + 5(n &minus; 1) &lt; 300 and take the largest whole n.'}],
 res:['3p &minus; (p + 1) = (4p + 2) &minus; 3p gives p = 3, so the AP is 4, 9, 14, ... with d = 5','S&#8322;&#8320; = 20/2 &times; [2(4) + 19(5)] = 1030','4 + 5(n &minus; 1) &lt; 300 gives n &lt; 60.2, so 60 terms']};
/* ---------- chapters ---------- */
const CHAP={
  diff:{id:'diff',name:'Differentiation Forest',place:'forest',store:'store1',theme:'forest',guide:'guide',qtxt:QTXT,steps:STEPS,res:RES,help:HELP,theory:THEORY,fig:'q7',alt:ALT_D,walk:'Walk through the forest',
    gate:q=>[['N','Hey there! I am Ranger Kavi, guide of Differentiation Forest.'],['P','We need to get through. My dog is hungry.'],['N',`I can fly you straight across in my helicopter, but only if you can solve this on paper, no calculator:<div class="cardRow"><div>${q}</div>${CHAP.diff.svg||diagram('q7')}</div>`],['N','Check each step with me as you go. Get them all right and we fly!']],
    end:'You made it through the forest!'},
  int:{id:'int',name:'Integration City',place:'city',store:'store2',theme:'city',guide:'bond',qtxt:QTXT_I,steps:STEPS_I,res:RES_I,help:HELP_I,theory:THEORY_I,fig:'q11',alt:ALT_I,walk:'Sneak through the city',
    gate:q=>[['N','Bond. <b>Kavi Bond.</b> Welcome to Integration City.'],['P','Kavi? From the forest? Since when do you wear a tuxedo?'],['N','Since the city went into shadow mode. Here, only people who can <b>integrate</b> get through.'],['N',`Solve this on paper, no calculator, and my helicopter flies you over the rooftops:<div class="cardRow"><div>${q}</div>${CHAP.int.svg||diagram('q11')}</div>`],['N','Check each step with me as you go.']],
    end:'You made it through the city!'},
  seq:{id:'seq',name:'Progression Port',place:'cove',store:null,theme:'port',guide:'guide',qtxt:QTXT_S,steps:STEPS_S,res:RES_S,help:HELP_S,theory:THEORY_S,fig:null,alt:ALT_S,walk:'Walk along the harbour',
    gate:q=>[['N','Ahoy! Ranger Kavi, harbour master today. Welcome to Progression Port.'],['P','Another island, another question?'],['N','This one is all about <b>arithmetic and geometric progressions</b>.'],['N',`Solve this on paper, no calculator, and my helicopter flies you across the bay:<br><br>${q}`],['N','Check each step with me as you go.']],
    end:'You made it along the harbour!'},
  bin:{id:'bin',name:'Pascal Peaks',place:'peaks',store:null,theme:'snow',guide:'haruSnow',qtxt:QTXT_B,steps:STEPS_B,res:RES_B,help:HELP_B,theory:THEORY_B,fig:null,alt:ALT_B,walk:'Hike up the mountain',
    gate:q=>[['N','Brrr! Sensei Haru here. You met me in Integration City, but up here I wrap up warm. Welcome to <b>Pascal Peaks</b>.'],['P','Snow now? What is the maths up here?'],['N','<b>Binomial expansions.</b> Patterns from Pascal&rsquo;s triangle, and a neat trick for estimating powers.'],['N',`Solve this on paper, no calculator, and my helicopter lifts you over the summit:<br><br>${q}`],['N','Check each step with me as you go.']],
    end:'You made it over the peaks!'},
  quad:{id:'quad',name:'Quadratic Desert',place:'desert',store:null,theme:'desert',guide:'guide',qtxt:'',steps:[],res:[],help:HELP_Q,theory:THEORY_Q,fig:null,alt:null,walk:'Cross the desert on foot',
    gate:q=>[['N','Phew, it is hot! Ranger Kavi again, in my element out here. Welcome to <b>Quadratic Desert</b>.'],['P','Sand everywhere. What is the maths here?'],['N','<b>Quadratics.</b> Discriminants, solving, hidden quadratics and inequalities. The foundation of everything else in Pure 1.'],['N',`Solve this on paper, no calculator, and my helicopter flies you over the dunes:<br><br>${q}`],['N','Check each step with me as you go.']],
    end:'You made it across the desert!'}};
let CH='diff';const C=()=>CHAP[CH],G=()=>C().guide,GN=()=>LOOK[G()].name;
let ALT=false;const V=()=>ALT&&C().alt?C().alt:C();
const card=k=>`<div class="card"><div class="cardRow"><div><b>Question:</b> ${V().qtxt}${k>0?'<br><b>Working so far:</b><br>'+V().res.slice(0,k).map((r,i)=>`Step ${i+1}: ${r}`).join('<br>'):''}</div>${V().svg||(V().fig?diagram(V().fig):'')}</div></div>`;
const bags={};const nextTheory=ch=>{const pool=CHAP[ch].theory;if(!bags[ch]||!bags[ch].length)bags[ch]=pool.map((_,i)=>i).sort(()=>Math.random()-.5);return pool[bags[ch].pop()]};
const GUIDE_COL=61,FCOLS=64,T=32,FW=FCOLS*T,OY=14;


/* ---------- state ---------- */
const KEY='ctq6';
const blankSteps=()=>[0,1,2].map(()=>({heli:null,att:0,wrong:0,first:null}));
const fresh=()=>({char:null,player:'',pet:'Biscuit',food:3,away:false,done:{diff:false,int:false,seq:false,bin:false,quad:false},pend:{store1:0,store2:0},mapD:0,
  st:{diff:blankSteps(),int:blankSteps(),seq:blankSteps(),bin:blankSteps(),quad:blankSteps()},theory:{att:0,wrong:0,crashes:0,runs:0},log:[],demo:true,last:Date.now(),warned:false,owned:['leeho'],started:false});
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
/* repair any old, partial or corrupted save so the game always starts cleanly */
function sanitize(x){const F=fresh();if(!x||typeof x!=='object'||Array.isArray(x))return F;
  const num=(v,d)=>typeof v==='number'&&isFinite(v)?v:d,str=(v,d)=>typeof v==='string'?v.slice(0,40):d,arr=(v)=>Array.isArray(v)?v:[];
  const o=Object.assign({},F,x);o.food=Math.max(0,Math.min(60,num(x.food,F.food)));o.last=num(x.last,Date.now());if(o.last>Date.now())o.last=Date.now();
  o.player=str(x.player,'');o.pet=str(x.pet,F.pet)||F.pet;o.char=['leeho','rissa'].includes(x.char)?x.char:null;o.away=!!x.away;o.demo=x.demo!==false;o.warned=!!x.warned;
  o.done={};o.st={};Object.keys(F.done).forEach(k=>{o.done[k]=!!(x.done&&x.done[k]);const st=x.st&&Array.isArray(x.st[k])&&x.st[k].length===3?x.st[k]:null;o.st[k]=st?st.map(e=>Object.assign({heli:null,att:0,wrong:0,first:null},e&&typeof e==='object'?e:{})):blankSteps()});
  o.pend=Object.assign({},F.pend,x.pend&&typeof x.pend==='object'?x.pend:{});o.theory=Object.assign({},F.theory,x.theory&&typeof x.theory==='object'?x.theory:{});
  o.log=arr(x.log).filter(l=>typeof l==='string').slice(0,200);o.seen=arr(x.seen).filter(l=>typeof l==='string').slice(-300);
  o.owned=arr(x.owned).filter(c=>['leeho','rissa'].includes(c));if(!o.owned.includes('leeho'))o.owned.unshift('leeho');if(o.char&&!o.owned.includes(o.char))o.owned.push(o.char);
  o.started=x.started===undefined?!!o.char:!!x.started;if(!o.char)o.started=false;o.mapD=num(x.mapD,0);return o}
S=sanitize(S);
const save=()=>{S.last=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const rate=()=>S.demo?1/7200:1/86400; // days of food per real second (test: 2 h = 1 day)
if(S.char&&!S.away)S.food-=Math.max(0,(Date.now()-S.last)/1000)*rate();
const stamp=()=>new Date().toLocaleString([],{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const addLog=t=>{S.log.unshift(stamp()+': '+t);if(S.log.length>80)S.log.length=80;save()};
const record=(ch,i,ok)=>{const s=S.st[ch][i];s.att++;if(!ok)s.wrong++;if(s.first===null)s.first=ok;save()};
const weak=ch=>{const w=S.st[ch].map((s,i)=>s.wrong>0?i:-1).filter(i=>i>=0);return w.length?w:[0,1,2]};
const wrongs=ch=>S.st[ch].reduce((a,s)=>a+s.wrong,0);
const rescueCh=()=>['int','seq','bin','quad'].reduce((m,c)=>wrongs(c)>wrongs(m)?c:m,'diff');
const heroName=()=>S.player||(S.char==='rissa'?'Rissa':'Lee Ho'),his=()=>S.char==='rissa'?'her':'his';
let scene=S.char?'map':'char';const keys={};

/* ---------- dialogue: visual-novel box with portraits ---------- */
const dlg=$('dlg');let dlgOpen=false,CAST=null;
function setCast(npcKey){CAST={npc:npcKey};$('pL').src=IMG[S.char||'leeho'].src;const im=IMG[npcKey],has=im&&ready(im);$('pRi').hidden=!has;$('pR').hidden=has;
  if(has){$('pRi').src=im.src;$('pRi').classList.toggle('half',!!HALF[npcKey])}else{const c=$('pR').getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,420,840);npc(c,npcKey,210,835,690)}}
/* safety net: if anything throws, log it and bring the player back to a working map */
let RECOVERING=false;
function recover(err){console.warn('Recovered from error:',err);if(RECOVERING)return;RECOVERING=true;
  try{RD=null;TR=null;FP=null;CL=null;SG=null;SK=null;DU=null;PT=null;ALT=false;keys.left=keys.right=keys.up=keys.down=false;if(scene!=='char'&&scene!=='pet'&&scene!=='intro')scene='map';close();toast('Oops, something went wrong. You are back on the map.');try{addLog('Recovered from an error: '+String(err&&err.message||err).slice(0,80))}catch(e){}}catch(e){}
  setTimeout(()=>{RECOVERING=false},500)}
let DGEN=0;
function show(who,html,buttons){dlgOpen=true;const gen=++DGEN;dlg.hidden=false;$('who').textContent=who||'';$('txt').innerHTML=html;$('fb').textContent='';$('fb').className='fb';
  $('vn').hidden=!CAST;if(CAST){const me=who===heroName();[['pL',me],['pR',!me],['pRi',!me],['spL',me],['spR',!me]].forEach(([id,on])=>{const e=$(id);e.classList.toggle('speak',on);e.classList.toggle('quiet',!on)})}
  const o=$('opts');o.innerHTML='';(buttons||[]).forEach(([t,fn])=>{const b=document.createElement('button');b.innerHTML=t;b.onclick=e=>{if(gen!==DGEN||b._used)return;b._used=true;try{fn(e)}catch(err){recover(err)}};if(buttons.length===1)b.className='solo';o.appendChild(b)});$('dlgIn').scrollTop=0;o.querySelector('button')?.focus()}
function close(){dlgOpen=false;dlg.hidden=true;CAST=null;$('vn').hidden=true}
function talk(who,lines,then){let i=0;const next=()=>{if(i<lines.length)show(who,lines[i++],[['Next &#9656;',next]]);else then()};next()}
function chat(npcKey,lines,then){let i=0;const nm=LOOK[npcKey].name;const next=()=>{if(i<lines.length){const [sp,t]=lines[i++];show(sp==='P'?heroName():nm,t,[['Next &#9656;',next]])}else then()};next()}
const norm=v=>{const t=String(v).replace(/[−–]/g,'-').replace(/\s/g,'');const m=t.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);return m?parseFloat(m[1])/parseFloat(m[2]):parseFloat(t)};
/* test: one try, report result. practice: nudge with a hint and retry until right */
function ask(who,q,test,done){
  const finish=ok=>{const o=$('opts');o.querySelectorAll('button,input').forEach(e=>e.disabled=true);const c=document.createElement('button');c.textContent='Continue';c.onclick=()=>{if(c._used)return;c._used=true;try{done(ok)}catch(err){recover(err)}};o.appendChild(c);c.focus()};
  const judge=(ok,btn)=>{const fb=$('fb');q.onTry&&q.onTry(ok);
    if(ok){fb.className='fb ok';fb.textContent='Correct, that step is good.';btn&&btn.classList.add('ok');finish(true)}
    else if(test){fb.className='fb no';fb.textContent='Not quite. That step needs work.';btn&&btn.classList.add('no');finish(false)}
    else{fb.className='fb no';fb.innerHTML='Not yet. Hint: '+q.hint;btn&&(btn.classList.add('no'),btn.disabled=true);$('opts').querySelectorAll('button').forEach(x=>{if(!x.disabled)x._used=false})}return ok};
  const leave=()=>{if(test)return;const o=$('opts'),l=document.createElement('button');l.className='leave';l.innerHTML='Leave for now';l.onclick=()=>{ALT=false;close();toast('No problem. Come back and try again any time.')};o.appendChild(l)};
  if(q.type==='mcq'){const ord=q.options.map((_,i)=>i);for(let i=ord.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ord[i],ord[j]]=[ord[j],ord[i]]}show(who,q.prompt,ord.map(i=>[q.options[i],e=>judge(i===q.correct,e.currentTarget)]));leave()}
  else{show(who,q.prompt,[]);const r=document.createElement('div');r.className='row';r.innerHTML='<input inputmode="decimal" aria-label="Your answer" placeholder="your answer"><button>Check</button>';
    $('opts').appendChild(r);const inp=r.querySelector('input'),b=r.querySelector('button');
    const go=()=>{if(inp.value.trim()==='')return;if(!judge(Math.abs(norm(inp.value)-q.answer)<.006)&&!test)inp.select()};b.onclick=go;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};leave();inp.focus()}}
Object.values(CHAP).forEach(ch=>[ch.steps,ch.alt?ch.alt.steps:[]].forEach(st=>st.forEach((s,i)=>s.onTry=ok=>record(ch.id,i,ok))));
/* ================= QUESTION GENERATORS (v2) =================
 * Each area has question families modelled on the styles of two real papers
 * (CSE Grade 13 Pure 1 2026 and Cambridge 9709/12 June 2026). The numbers are
 * always new, so no paper is copied and every playthrough is a fresh question.
 * A family returns {fam, sig, qtxt, svg, steps[3], res[3], work[3]} where
 * work[k] is the copybook working for step k (used as a worked example for a
 * similar question when the student is stuck). Exact fractions throughout. */
const gcdI=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const Q=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcdI(n,d);return{n:n/g,d:d/g}};
const qA=(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d),qS=(a,b)=>Q(a.n*b.d-b.n*a.d,a.d*b.d),qM=(a,b)=>Q(a.n*b.n,a.d*b.d),qD=(a,b)=>Q(a.n*b.d,a.d*b.n);
const qV=a=>a.n/a.d,qEq=(a,b)=>a.n===b.n&&a.d===b.d,qI=k=>Q(k);
const MN='−',SUP=['⁰','¹','²','³','⁴','⁵','⁶','⁷','⁸','⁹'];
const qs=a=>(a.n<0?MN:'')+Math.abs(a.n)+(a.d>1?'/'+a.d:'');           // "−7/3"
const qsP=a=>a.n<0||a.d>1?'('+qs(a)+')':qs(a);                            // brackets when substituting
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const nCr=(n,r)=>{let v=1;for(let i=1;i<=r;i++)v=v*(n-r+i)/i;return Math.round(v)};
// polynomial / line formatting: terms [[Q coef, power]], highest power first
function poly(terms,v='x'){let s='';terms.forEach(([c,p])=>{if(c.n===0)return;const neg=c.n<0,ab=Q(Math.abs(c.n),c.d);
  let body=p===0?qs(ab):(ab.n===1&&ab.d===1?'':ab.d>1?'('+qs(ab)+')':String(ab.n))+v+(p>1?SUP[p]:'');
  s+=s?(neg?' '+MN+' ':' + ')+body:(neg?MN:'')+body});return s||'0'}
const lineStr=(m,c)=>'y = '+poly([[m,1],[c,0]]);
const ptStr=(x,y)=>`(${qs(x)}, ${qs(y)})`;
function uniq(correct,cands){const out=[correct];for(const c of cands)if(out.length<4&&!out.includes(c))out.push(c);let k=1;while(out.length<4&&k<50){const t=correct.replace(/(\d+)(?!.*\d)/,m=>String(+m+k));k++;if(!out.includes(t))out.push(t)}return out}
/* ---------- tiny SVG plotter for generated diagrams ---------- */
function gplot(o){const W2=300,H2=230,pd=16,[x0,x1]=o.xr,[y0,y1]=o.yr;const X=x=>pd+(x-x0)/(x1-x0)*(W2-2*pd),Y=y=>H2-pd-(y-y0)/(y1-y0)*(H2-2*pd);
  const path=(f,a,b)=>{let d='',pen=false;for(let i=0;i<=240;i++){const x=a+(b-a)*i/240,y=f(x);if(!isFinite(y)||y<y0-(y1-y0)||y>y1+(y1-y0)){pen=false;continue}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1)+' ';pen=true}return d};
  let g='';if(o.shade){const{top,bot,a,b}=o.shade;let d='';for(let i=0;i<=80;i++){const x=a+(b-a)*i/80;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(top(x)).toFixed(1)+' '}for(let i=80;i>=0;i--){const x=a+(b-a)*i/80;d+='L'+X(x).toFixed(1)+' '+Y(bot(x)).toFixed(1)+' '}g+=`<path d="${d}Z" fill="#bdbdbd"/>`}
  if(y0<0&&y1>0)g+=`<path d="M${X(x0)} ${Y(0)}L${X(x1)} ${Y(0)}" stroke="#222" marker-end="url(#ar)"/><text x="${X(x1)-6}" y="${Y(0)+15}">x</text>`;
  if(x0<0&&x1>0)g+=`<path d="M${X(0)} ${Y(y0)}L${X(0)} ${Y(y1)}" stroke="#222" marker-end="url(#ar)"/><text x="${X(0)+7}" y="${Y(y1)+12}">y</text><text x="${X(0)-12}" y="${Y(0)+14}">O</text>`;
  (o.curves||[]).forEach(c=>{g+=`<path d="${path(c.f,c.a??x0,c.b??x1)}" stroke="${c.col||'#222'}" stroke-width="${c.w||2}" fill="none"/>`});
  (o.pts||[]).forEach(p=>{g+=`<circle cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="4" fill="#222"/>`;if(p.t)g+=`<text x="${(X(p.x)+(p.dx??7)).toFixed(1)}" y="${(Y(p.y)+(p.dy??-7)).toFixed(1)}" text-anchor="${p.an||'start'}">${p.t}</text>`});
  (o.labels||[]).forEach(l=>{g+=`<text x="${X(l.x).toFixed(1)}" y="${Y(l.y).toFixed(1)}" fill="${l.col||'#222'}" text-anchor="${l.an||'start'}">${l.t}</text>`});
  return `<svg class="fig2" viewBox="0 0 ${W2} ${H2}" role="img" aria-label="Diagram"><defs><clipPath id="gc"><rect x="0" y="0" width="${W2}" height="${H2}"/></clipPath><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#222"/></marker></defs><g clip-path="url(#gc)" font-family="Patrick Hand, sans-serif" font-size="13" stroke-linecap="round">${g}</g></svg>`}
const yRange=(vals,pad=1.5)=>{const lo=Math.min(...vals,0),hi=Math.max(...vals,0);return[lo-pad-(hi-lo)*.12,hi+pad+(hi-lo)*.12]};

/* ---------- Differentiation ---------- */
// D1 (CSE style): y = px + k/x, normal at x = a meets the curve again
function genD1(){for(let t=0;t<400;t++){const p=pick([1,1,2,3]),k=pick([-12,-10,-9,-8,-6,-5,-4,-3,-2,2,3,4,5,6,8,9,10,12]),a=pick([1,1,2,-1,-2,3]);
  if(p===1&&k===3&&a===1)continue;                                         // the paper's own numbers
  const yP=qA(qI(p*a),Q(k,a)),g=qS(qI(p),Q(k,a*a));if(!g.n||g.d>4||yP.d>2)continue;
  const m=Q(-g.d,g.n),pm=qS(qI(p),m);if(!pm.n)continue;const c=qS(yP,qM(m,qI(a))),x2=qD(qI(k),qM(pm,qI(a)));
  if(x2.d!==1||x2.n===a||!x2.n||Math.abs(x2.n)>12)continue;const y2=qA(qM(qI(p),x2),qD(qI(k),x2));if(y2.d>6||c.d>6||Math.abs(qV(c))>40)continue;
  const cur=poly([[qI(p),1]])+(k>0?' + ':' '+MN+' ')+Math.abs(k)+'/x';
  const A=pm,B=Q(-c.n,c.d),L=A.d*B.d/gcdI(A.d,B.d);let iA=A.n*L/A.d,iB=B.n*L/B.d,iC=k*L;const gg=gcdI(gcdI(iA,iB),iC)*(iA<0?-1:1);iA/=gg;iB/=gg;iC/=gg;
  const f=x=>p*x+k/x,ln=x=>qV(m)*x+qV(c);
  const xs=[a,x2.n],xr=[Math.min(...xs,0)-1.4,Math.max(...xs,0)+1.4],yr=yRange([qV(yP),qV(y2),qV(c)]);
  const svg=gplot({xr,yr,curves:[{f,col:'#c4282a',w:2.5,a:xr[0],b:-.05},{f,col:'#c4282a',w:2.5,a:.05,b:xr[1]},{f:ln}],pts:[{x:a,y:qV(yP),t:'P'},{x:x2.n,y:qV(y2),t:'Q'}],labels:[{x:xr[1]-.2,y:yr[1]-(yr[1]-yr[0])*.08,t:'y = '+cur,col:'#c4282a',an:'end'}]});
  return{fam:'D1',sig:`D1:${p},${k},${a}`,svg,
   qtxt:`A curve has equation y = ${cur}, x &ne; 0. The point P on the curve has x-coordinate ${a<0?MN+(-a):a}. (a) Find the gradient of the curve at P. (b) Find the equation of the normal to the curve at P, in the form y = mx + c. (c) Find the coordinates of the point Q where the normal meets the curve again.`,
   steps:[{type:'num',prompt:'<b>Step 1.</b> Find the gradient of the curve at P.',answer:qV(g),ans:qs(g),hint:`Write ${Math.abs(k)}/x as ${Math.abs(k)}x<sup>${MN}1</sup>, differentiate, then substitute x = ${qs(qI(a))}.`},
    {type:'mcq',prompt:'<b>Step 2.</b> Which is the equation of the normal at P?',options:uniq(lineStr(m,c),[lineStr(g,qS(yP,qM(g,qI(a)))),lineStr(Q(-m.n,m.d),qA(yP,qM(m,qI(a)))),lineStr(m,qA(c,qI(1)))]),correct:0,hint:'Find the y-coordinate of P first. The normal&rsquo;s gradient is the negative reciprocal of the curve&rsquo;s gradient.'},
    {type:'mcq',prompt:'<b>Step 3.</b> Where does the normal meet the curve again?',options:uniq(ptStr(x2,y2),[ptStr(x2,qA(y2,qI(1))),ptStr(Q(-x2.n),Q(-y2.n,y2.d)),ptStr(qI(a),yP)]),correct:0,hint:`Set the curve equal to the normal, clear the fractions and solve. x = ${qs(qI(a))} is P, so you want the other root.`}],
   res:[`dy/dx = ${p} ${k>0?MN:'+'} ${Math.abs(k)}/x&sup2;, so the gradient at P is ${qs(g)}`,`P is ${ptStr(qI(a),yP)}; the normal has gradient ${qs(m)}: ${lineStr(m,c)}`,`${cur} = ${poly([[m,1],[c,0]])} gives ${poly([[qI(iA),2],[qI(iB),1],[qI(iC),0]])} = 0, so Q is ${ptStr(x2,y2)}`],
   work:[[`y = ${poly([[qI(p),1]])} ${k>0?'+':MN} ${Math.abs(k)}x<sup>${MN}1</sup>|rewrite as a power`,`dy/dx = ${p} ${k>0?MN:'+'} ${Math.abs(k)}x<sup>${MN}2</sup>|power down, lower by 1`,`At x = ${qs(qI(a))}: dy/dx = ${p} ${k>0?MN:'+'} ${Math.abs(k)}/${qsP(qI(a))}&sup2;`,`!dy/dx = ${qs(g)}`],
     [`At x = ${qs(qI(a))}: y = ${qs(yP)}, so P = ${ptStr(qI(a),yP)}`,`normal gradient = ${MN}1 &divide; ${qsP(g)} = ${qs(m)}|negative reciprocal`,`y ${MN} ${qsP(yP)} = ${qs(m)}(x ${MN} ${qsP(qI(a))})|y ${MN} y&#8321; = m(x ${MN} x&#8321;)`,`!${lineStr(m,c)}`],
     [`${cur} = ${poly([[m,1],[c,0]])}`,`${poly([[qI(iA),2],[qI(iB),1],[qI(iC),0]])} = 0|multiply out the fractions`,`(x ${a<0?'+':MN} ${Math.abs(a)})(x ${x2.n<0?'+':MN} ${Math.abs(x2.n)}) = 0`,`x = ${qs(qI(a))} (that is P) or x = ${qs(x2)}`,`y = ${qs(y2)}|from the curve`,`!Q = ${ptStr(x2,y2)}`]]}}}
// D2 (tangent version): y = x² + k/x, tangent at x = a meets the curve again
function genD2(){for(let t=0;t<400;t++){const a=pick([1,2,-1,-2]),k=pick([-16,-12,-8,-6,-4,-3,-2,2,3,4,6,8,12,16]);
  const r=Q(-k,a*a);if(r.d!==1||r.n===a||!r.n||Math.abs(r.n)>8)continue;const yP=qA(qI(a*a),Q(k,a)),g=qS(qI(2*a),Q(k,a*a));if(!g.n||yP.d>2||g.d>2)continue;
  const c=qS(yP,qM(g,qI(a))),yQ=qA(qM(r,r),qD(qI(k),r));if(yQ.d>4)continue;
  const cur='x&sup2;'+(k>0?' + ':' '+MN+' ')+Math.abs(k)+'/x',f=x=>x*x+k/x,ln=x=>qV(g)*x+qV(c);
  const xs=[a,r.n],xr=[Math.min(...xs,0)-1.3,Math.max(...xs,0)+1.3],yr=yRange([qV(yP),qV(yQ)],2.5);
  const svg=gplot({xr,yr,curves:[{f,col:'#c4282a',w:2.5,a:xr[0],b:-.05},{f,col:'#c4282a',w:2.5,a:.05,b:xr[1]},{f:ln}],pts:[{x:a,y:qV(yP),t:'P'},{x:r.n,y:qV(yQ),t:'Q'}]});
  const cubic=poly([[qI(1),3],[Q(-g.n,g.d),2],[Q(-c.n,c.d),1],[qI(k),0]]);
  return{fam:'D2',sig:`D2:${k},${a}`,svg,
   qtxt:`A curve has equation y = ${cur}, x &ne; 0. The point P on the curve has x-coordinate ${qs(qI(a))}. (a) Find the gradient of the curve at P. (b) Find the equation of the tangent to the curve at P. (c) The tangent meets the curve again at Q. Find the coordinates of Q.`,
   steps:[{type:'num',prompt:'<b>Step 1.</b> Find the gradient of the curve at P.',answer:qV(g),ans:qs(g),hint:`Write ${Math.abs(k)}/x as ${Math.abs(k)}x<sup>${MN}1</sup>, differentiate both terms, then substitute x = ${qs(qI(a))}.`},
    {type:'mcq',prompt:'<b>Step 2.</b> Which is the equation of the tangent at P?',options:uniq(lineStr(g,c),[lineStr(Q(-g.d,g.n),qA(yP,qM(Q(g.d,g.n),qI(a)))),lineStr(g,qA(yP,qM(g,qI(a)))),lineStr(Q(-g.n,g.d),qA(yP,qM(g,qI(a))))]),correct:0,hint:'The tangent has the same gradient as the curve at P. Use y &minus; y&#8321; = m(x &minus; x&#8321;) through P.'},
    {type:'mcq',prompt:'<b>Step 3.</b> Where does the tangent meet the curve again?',options:uniq(ptStr(r,yQ),[ptStr(Q(-r.n),qA(qM(r,r),qD(qI(-k),r))),ptStr(r,qA(yQ,qI(2))),ptStr(qI(a),yP)]),correct:0,hint:`Multiply by x to get a cubic. The tangent touches at P, so (x ${a<0?'+':MN} ${Math.abs(a)})&sup2; is a factor.`}],
   res:[`dy/dx = 2x ${k>0?MN:'+'} ${Math.abs(k)}/x&sup2;, so the gradient at P is ${qs(g)}`,`P is ${ptStr(qI(a),yP)}: ${lineStr(g,c)}`,`${cubic} = 0 is (x ${a<0?'+':MN} ${Math.abs(a)})&sup2;(x ${r.n<0?'+':MN} ${Math.abs(r.n)}) = 0, so Q is ${ptStr(r,yQ)}`],
   work:[[`y = x&sup2; ${k>0?'+':MN} ${Math.abs(k)}x<sup>${MN}1</sup>|rewrite as a power`,`dy/dx = 2x ${k>0?MN:'+'} ${Math.abs(k)}x<sup>${MN}2</sup>`,`At x = ${qs(qI(a))}: dy/dx = ${2*a<0?MN+(-2*a):2*a} ${k>0?MN:'+'} ${Math.abs(k)}/${qsP(qI(a))}&sup2;`,`!dy/dx = ${qs(g)}`],
     [`P = ${ptStr(qI(a),yP)}`,`tangent gradient = ${qs(g)}|same as the curve`,`y ${MN} ${qsP(yP)} = ${qs(g)}(x ${MN} ${qsP(qI(a))})`,`!${lineStr(g,c)}`],
     [`${cur} = ${poly([[g,1],[c,0]])}`,`${cubic} = 0|multiply by x`,`(x ${a<0?'+':MN} ${Math.abs(a)})&sup2;(x ${r.n<0?'+':MN} ${Math.abs(r.n)}) = 0|P is a double root`,`x = ${qs(r)}, y = ${qs(yQ)}`,`!Q = ${ptStr(r,yQ)}`]]}}}

/* ---------- Integration ---------- */
// I1 (CSE style): parabola and straight line, area between them
function genI1(){for(let t=0;t<400;t++){const A=pick([1,2,2,3]),p=ri(-4,2),w=pick([2,3,3,4]),q=p+w,m=ri(-2,3),n=ri(1,14);if(q>4)continue;
  if(A===2&&p===-3&&q===1&&m===2&&n===13)continue;
  const yp=m*p+n,yq=m*q+n,b=m-A*(p+q),c0=n+A*p*q;if(Math.min(yp,yq)<-8||Math.max(yp,yq)>30)continue;
  const area=Q(A*w*w*w,6),crv=poly([[qI(A),2],[qI(b),1],[qI(c0),0]]),ln=poly([[qI(m),1],[qI(n),0]]),ig=poly([[qI(-A),2],[qI(A*(p+q)),1],[qI(-A*p*q),0]]),igN=poly([[qI(A),2],[qI(-A*(p+q)),1],[qI(A*p*q),0]]);
  const F=x=>Q(-A*x*x*x*2+3*A*(p+q)*x*x-6*A*p*q*x,6),Fq=F(q),Fp=F(p);
  const f=x=>A*x*x+b*x+c0,l=x=>m*x+n,xr=[Math.min(p,0)-1.2,Math.max(q,0)+1.2],yr=yRange([yp,yq,f(xr[0]),f(xr[1])].map(v=>Math.max(-12,Math.min(40,v))));
  const svg=gplot({xr,yr,shade:{top:l,bot:f,a:p,b:q},curves:[{f},{f:l}],pts:[{x:p,y:yp},{x:q,y:yq}],labels:[{x:xr[1]-.1,y:l(xr[1]-.1)+(yr[1]-yr[0])*.06,t:'y = '+ln,an:'end'}]});
  const lim=(a,b2,e)=>`&int; from ${qs(qI(a))} to ${qs(qI(b2))} of (${e}) dx`;
  return{fam:'I1',sig:`I1:${A},${p},${q},${m},${n}`,svg,
   qtxt:`The diagram shows the curve y = ${crv} and the straight line y = ${ln}. (a) Find the coordinates of the points where the curve and the line intersect. (b) Find the area of the shaded region bounded by the curve and the line.`,
   steps:[{type:'mcq',prompt:'<b>Step 1.</b> Where do the curve and the line intersect?',options:uniq(`(${qs(qI(p))}, ${qs(qI(yp))}) and (${qs(qI(q))}, ${qs(qI(yq))})`,[`(${qs(qI(-p))}, ${qs(qI(-m*p+n))}) and (${qs(qI(-q))}, ${qs(qI(-m*q+n))})`,`(${qs(qI(p))}, ${qs(qI(yq))}) and (${qs(qI(q))}, ${qs(qI(yp))})`,`(${qs(qI(p))}, ${qs(qI(yp+A))}) and (${qs(qI(q))}, ${qs(qI(yq+A))})`]),correct:0,hint:'Set the curve equal to the line, rearrange to = 0, divide by any common factor and factorise. Then put each x into the line.'},
    {type:'mcq',prompt:'<b>Step 2.</b> Which integral gives the shaded area?',options:uniq(lim(p,q,ig),[lim(p,q,igN),lim(yp,yq,ig),lim(p,q,poly([[qI(A),2],[qI(b+m),1],[qI(c0+n),0]]))]),correct:0,hint:'Which graph is on top between the crossing points? Area = &int; (top &minus; bottom) dx between their x-values.'},
    {type:'num',prompt:'<b>Step 3.</b> Find the area of the shaded region. (A fraction like 9/2 is fine.)',answer:qV(area),ans:qs(area),hint:'Integrate each term, then top limit minus bottom limit. Use brackets for a negative limit. An area is positive.'}],
   res:[`${crv} = ${ln} gives (x ${p<0?'+':MN} ${Math.abs(p)})(x ${q<0?'+':MN} ${Math.abs(q)}) = 0: points (${qs(qI(p))}, ${qs(qI(yp))}) and (${qs(qI(q))}, ${qs(qI(yq))})`,`The line is above the curve, so area = ${lim(p,q,ig)}`,`The area is ${qs(area)}`],
   work:[[`${crv} = ${ln}`,`${poly([[qI(A),2],[qI(b-m),1],[qI(c0-n),0]])} = 0`,A>1?`${poly([[qI(1),2],[qI(-(p+q)),1],[qI(p*q),0]])} = 0|divide by ${A}`:`(x ${p<0?'+':MN} ${Math.abs(p)})(x ${q<0?'+':MN} ${Math.abs(q)}) = 0`,`x = ${qs(qI(p))} or x = ${qs(qI(q))}`,`y = ${qs(qI(yp))} or y = ${qs(qI(yq))}|y from the line`,`!(${qs(qI(p))}, ${qs(qI(yp))}) and (${qs(qI(q))}, ${qs(qI(yq))})`],
     [`between x = ${qs(qI(p))} and x = ${qs(qI(q))} the line is on top|try a value in between`,`top ${MN} bottom = (${ln}) ${MN} (${crv})`,`= ${ig}`,`!${lim(p,q,ig)}`],
     [`&int; (${ig}) dx = ${poly([[Q(-A,3),3],[Q(A*(p+q),2),2],[qI(-A*p*q),1]])}`,`at x = ${qs(qI(q))}: ${qs(Fq)}`,`at x = ${qs(qI(p))}: ${qs(Fp)}|brackets for negatives`,`${qs(Fq)} ${MN} ${qsP(Fp)}`,`!= ${qs(area)}`]]}}}
// I2 (Cambridge style): curve and the x-axis
function genI2(){for(let t=0;t<400;t++){const A=pick([1,2,3]),p=ri(-3,2),w=pick([2,3,3,4]),q=p+w;if(q>5||p===0&&q===0)continue;
  const b=A*(p+q),c0=-A*p*q,crv=poly([[qI(-A),2],[qI(b),1],[qI(c0),0]]),area=Q(A*w*w*w,6);
  const F=x=>Q(-2*A*x*x*x+3*b*x*x+6*c0*x,6),Fq=F(q),Fp=F(p),f=x=>-A*x*x+b*x+c0,top=f((p+q)/2);
  const xr=[Math.min(p,0)-1.2,Math.max(q,0)+1.2],yr=yRange([top,f(xr[0]),f(xr[1])].map(v=>Math.max(-top*.8-2,v)),1);
  const svg=gplot({xr,yr,shade:{top:f,bot:()=>0,a:p,b:q},curves:[{f}],pts:[{x:p,y:0,t:qs(qI(p)),dy:16,an:'middle'},{x:q,y:0,t:qs(qI(q)),dy:16,an:'middle'}]});
  const lim=(a,b2,e)=>`&int; from ${qs(qI(a))} to ${qs(qI(b2))} of (${e}) dx`;
  return{fam:'I2',sig:`I2:${A},${p},${q}`,svg,
   qtxt:`The diagram shows the curve y = ${crv}. (a) Find the coordinates of the points where the curve crosses the x-axis. (b) Find the area of the shaded region enclosed by the curve and the x-axis.`,
   steps:[{type:'mcq',prompt:'<b>Step 1.</b> Where does the curve cross the x-axis?',options:uniq(`(${qs(qI(p))}, 0) and (${qs(qI(q))}, 0)`,[`(${qs(qI(-p))}, 0) and (${qs(qI(-q))}, 0)`,`(0, ${qs(qI(p))}) and (0, ${qs(qI(q))})`,`(${qs(qI(p))}, 0) and (${qs(qI(-q))}, 0)`]),correct:0,hint:'On the x-axis y = 0. Take out a common factor and factorise.'},
    {type:'mcq',prompt:'<b>Step 2.</b> Which integral gives the shaded area?',options:uniq(lim(p,q,crv),[lim(p,q,poly([[qI(A),2],[qI(-b),1],[qI(-c0),0]])),lim(0,q,crv),lim(p,q,poly([[qI(-A),2],[qI(b),1]]))]),correct:0,hint:'The region is above the x-axis, between the two crossing points. Integrate the curve between them.'},
    {type:'num',prompt:'<b>Step 3.</b> Find the area of the shaded region. (A fraction like 9/2 is fine.)',answer:qV(area),ans:qs(area),hint:'Integrate each term, then top limit minus bottom limit. Use brackets for a negative limit.'}],
   res:[`${crv} = 0 gives x = ${qs(qI(p))} or ${qs(qI(q))}`,`Area = ${lim(p,q,crv)}`,`The area is ${qs(area)}`],
   work:[[`${crv} = 0`,`${poly([[qI(1),2],[qI(-(p+q)),1],[qI(p*q),0]])} = 0|divide by ${MN}${A}`,`(x ${p<0?'+':MN} ${Math.abs(p)})(x ${q<0?'+':MN} ${Math.abs(q)}) = 0`,`!(${qs(qI(p))}, 0) and (${qs(qI(q))}, 0)`],
     [`region above the x-axis|y &gt; 0 between the roots`,`from x = ${qs(qI(p))} to x = ${qs(qI(q))}`,`!${lim(p,q,crv)}`],
     [`&int; (${crv}) dx = ${poly([[Q(-A,3),3],[Q(b,2),2],[qI(c0),1]])}`,`at x = ${qs(qI(q))}: ${qs(Fq)}`,`at x = ${qs(qI(p))}: ${qs(Fp)}`,`${qs(Fq)} ${MN} ${qsP(Fp)}`,`!= ${qs(area)}`]]}}}

/* ---------- Sequences (AP / GP) ---------- */
const lin=(u,c,v='p')=>poly([[qI(u),1],[qI(c),0]],v);
// S1 (CSE style): terms in p, then a sum and "how many terms are less than L"
function genS1(){for(let t=0;t<600;t++){const p=ri(3,9),u=pick([2,3]),v=pick([3,4,5]),a=ri(2,9);const c1=a+p,d=u*p-a,t3=a+2*d,e=v*p-t3,K=2*u+1-v;
  if(d<=0||e<=0||!K||(c1===12&&u===2&&v===4&&e===5))continue;
  const n=pick([10,12,15,20]),S=n*(2*a+(n-1)*d)/2;let N=0,Lim=0;for(const NN of [20,25,30,35,40,45,50,60].sort(()=>Math.random()-.5)){const lo=a+(NN-1)*d,hi=a+NN*d;const L50=Math.ceil((lo+1)/50)*50;if(L50<=hi&&L50>lo){N=NN;Lim=L50;break}}if(!N)continue;
  const T1=`${c1} ${MN} p`,T2=`${u}p`,T3=`${v}p ${MN} ${e}`;
  return{fam:'S1',sig:`S1:${p},${u},${v},${a},${n},${Lim}`,svg:'',
   qtxt:`The first three terms of an arithmetic progression are ${T1}, ${T2} and ${T3}, where p is a constant. (a) Find the value of p. (b) Find the sum of the first ${n} terms. (c) Find how many terms of the progression are less than ${Lim}.`,
   steps:[{type:'num',prompt:'<b>Step 1.</b> Find the value of p.',answer:p,ans:String(p),hint:'In an AP, term 2 &minus; term 1 = term 3 &minus; term 2. Write that as an equation in p.'},
    {type:'mcq',prompt:`<b>Step 2.</b> The AP is ${a}, ${a+d}, ${a+2*d}, ... Find the sum of the first ${n} terms.`,options:uniq(String(S),[String(2*S),String(n*(2*a+n*d)/2),String(a+(n-1)*d)]),correct:0,hint:`Use S = n/2 [2a + (n &minus; 1)d] with a = ${a} and d = ${d}.`},
    {type:'num',prompt:`<b>Step 3.</b> How many terms of the progression are less than ${Lim}?`,answer:N,ans:String(N),hint:`Solve a + (n &minus; 1)d &lt; ${Lim}, then take the largest whole n.`}],
   res:[`p = ${p}, so the AP is ${a}, ${a+d}, ${a+2*d}, ... with d = ${d}`,`S = ${n}/2 &times; [2(${a}) + ${n-1}(${d})] = ${S}`,`${a} + ${d}(n &minus; 1) &lt; ${Lim} gives ${N} terms`],
   work:[[`${T2} ${MN} (${T1}) = (${T3}) ${MN} ${T2}|term 2 ${MN} term 1 = term 3 ${MN} term 2`,`${lin(u+1,-c1)} = ${lin(v-u,-e)}`,`${lin(K,0)} = ${c1-e}`,`!p = ${p}`],
     [`a = ${a}, d = ${d}`,`S = ${n}/2 [2(${a}) + ${n-1}(${d})]`,`= ${n/2} &times; ${2*a+(n-1)*d}`,`!= ${S}`],
     [`${a} + (n ${MN} 1)(${d}) &lt; ${Lim}`,`n ${MN} 1 &lt; ${Lim-a}/${d} = ${+((Lim-a)/d).toFixed(2)}`,`n &lt; ${+((Lim-a)/d+1).toFixed(2)}`,`!${N} terms|round down`]]}}}
// S2 (Cambridge style): 2nd, 4th and last terms given
function genS2(){for(let t=0;t<300;t++){const a=ri(20,90),d=pick([-2,-3,-4,-5,-6,2,3,4,5]),n=ri(15,40),T2=a+d,T4=a+3*d,TL=a+(n-1)*d;if(Math.abs(TL)>200)continue;
  const S12=6*(2*a+11*d);
  return{fam:'S2',sig:`S2:${a},${d},${n}`,svg:'',
   qtxt:`The second, fourth and last terms of an arithmetic progression are ${qs(qI(T2))}, ${qs(qI(T4))} and ${qs(qI(TL))} respectively. (a) Find the common difference. (b) Find the sum of the first 12 terms. (c) Find the number of terms in the progression.`,
   steps:[{type:'num',prompt:'<b>Step 1.</b> Find the common difference d.',answer:d,ans:String(d),hint:'From the 2nd term to the 4th term you add d twice.'},
    {type:'num',prompt:'<b>Step 2.</b> Find the sum of the first 12 terms.',answer:S12,ans:String(S12),hint:'Find the first term a (2nd term minus d), then use S = n/2 [2a + (n &minus; 1)d].'},
    {type:'num',prompt:`<b>Step 3.</b> How many terms are in the progression? (The last term is ${qs(qI(TL))}.)`,answer:n,ans:String(n),hint:'Solve a + (n &minus; 1)d = last term.'}],
   res:[`2d = ${qs(qI(T4))} ${MN} ${qsP(qI(T2))}, so d = ${d}`,`a = ${a}, S&#8321;&#8322; = 6 &times; [2(${a}) + 11(${d})] = ${S12}`,`${a} + (n ${MN} 1)(${d}) = ${qs(qI(TL))} gives n = ${n}`],
   work:[[`a + d = ${qs(qI(T2))}, a + 3d = ${qs(qI(T4))}`,`2d = ${qs(qI(T4-T2))}|subtract`,`!d = ${d}`],
     [`a = ${qs(qI(T2))} ${MN} ${qsP(qI(d))} = ${a}`,`S&#8321;&#8322; = 12/2 [2(${a}) + 11(${d})]`,`= 6 &times; ${2*a+11*d}`,`!= ${S12}`],
     [`${a} + (n ${MN} 1)(${d}) = ${qs(qI(TL))}`,`(n ${MN} 1)(${d}) = ${qs(qI(TL-a))}`,`n ${MN} 1 = ${n-1}`,`!n = ${n}`]]}}}

/* ---------- Binomial ---------- */
// B1 (CSE style): (1 + bx)^n to x^3, then estimate (1.00b)^n
function genB1(){for(let t=0;t<100;t++){const b=pick([2,3,4]),n=ri(5,9);if(b===2&&n===9)continue;
  const c1=n*b,c2=nCr(n,2)*b*b,c3=nCr(n,3)*b**3,X=(1+b/1000).toFixed(3),num=1e9+c1*1e6+c2*1e3+c3,est=(Math.round(num/1e4)/1e5).toFixed(5);
  const ex=(k1,k2,k3)=>`1 + ${k1}x + ${k2}x&sup2; + ${k3}x&sup3;`,two=(1+c1/1000).toFixed(5);
  const e2=(Math.round(num/1e4)/1e5+.00001).toFixed(5),e3=(Math.floor(num/1e4)/1e5===+est?(Math.round(num/1e4)/1e5-.00001):Math.floor(num/1e4)/1e5).toFixed(5);
  return{fam:'B1',sig:`B1:${b},${n}`,svg:'',
   qtxt:`(a) Expand (1 + ${b}x)<sup>${n}</sup> in ascending powers of x, up to and including the term in x&sup3;, simplifying each coefficient. (b) Using your expansion with a suitable value of x, estimate ${X}<sup>${n}</sup> correct to 6 significant figures.`,
   steps:[{type:'num',prompt:`<b>Step 1.</b> Find the coefficient of x in the expansion of (1 + ${b}x)<sup>${n}</sup>.`,answer:c1,ans:String(c1),hint:`The x term is <sup>${n}</sup>C<sub>1</sub>(${b}x).`},
    {type:'mcq',prompt:'<b>Step 2.</b> Which is the expansion up to and including the term in x&sup3;?',options:uniq(ex(c1,c2,c3),[ex(c1,nCr(n,2)*b,nCr(n,3)*b),ex(n,nCr(n,2),nCr(n,3)),ex(c1,c2,nCr(n,3)*b*b)]),correct:0,hint:`Each term is <sup>${n}</sup>C<sub>r</sub>(${b}x)<sup>r</sup>. Raise the ${b} as well.`},
    {type:'mcq',prompt:`<b>Step 3.</b> Estimate ${X}<sup>${n}</sup> correct to 6 significant figures.`,options:uniq(est,[e2,two,e3]),correct:0,hint:`Choose x so that 1 + ${b}x = ${X}. Substitute it into every term, add, then round.`}],
   res:[`The x term is <sup>${n}</sup>C<sub>1</sub>(${b}x) = ${c1}x`,`(1 + ${b}x)<sup>${n}</sup> = ${ex(c1,c2,c3)} + ...`,`x = 0.001: ${(num/1e9).toFixed(9)} &asymp; ${est}`],
   work:[[`x term = <sup>${n}</sup>C<sub>1</sub>(${b}x)`,`= ${n} &times; ${b}x`,`!coefficient = ${c1}`],
     [`(1 + ${b}x)<sup>${n}</sup> = 1 + <sup>${n}</sup>C<sub>1</sub>(${b}x) + <sup>${n}</sup>C<sub>2</sub>(${b}x)&sup2; + <sup>${n}</sup>C<sub>3</sub>(${b}x)&sup3;`,`= 1 + ${n}(${b}x) + ${nCr(n,2)}(${b*b}x&sup2;) + ${nCr(n,3)}(${b**3}x&sup3;)|raise the ${b} too`,`!= ${ex(c1,c2,c3)} + ...`],
     [`1 + ${b}x = ${X}|match the bracket`,`x = 0.001`,`1 + ${c1}(0.001) + ${c2}(0.001)&sup2; + ${c3}(0.001)&sup3;`,`= ${(num/1e9).toFixed(9)}`,`!&asymp; ${est}|6 s.f.`]]}}}
// B2 (Cambridge style): (a + bx)^n first three terms, then a product
function genB2(){for(let t=0;t<200;t++){const a=pick([2,3]),b=pick([1,-1,2,-2]),n=pick(a===2?[3,4,5]:[3,4]),k=pick([-3,-2,-1,1,2,3]);
  const T0=a**n,T1=n*a**(n-1)*b,T2=nCr(n,2)*a**(n-2)*b*b,ans=T2+k*T1;if(Math.abs(ans)>400)continue;
  const br=`${a} ${b<0?MN:'+'} ${Math.abs(b)===1?'':Math.abs(b)}x`,tt=(x0,x1,x2)=>poly([[qI(x0),0]])+(x1<0?' '+MN+' ':' + ')+Math.abs(x1)+'x'+(x2<0?' '+MN+' ':' + ')+Math.abs(x2)+'x&sup2;';
  const kb=`1 ${k<0?MN:'+'} ${Math.abs(k)===1?'':Math.abs(k)}x`;
  return{fam:'B2',sig:`B2:${a},${b},${n},${k}`,svg:'',
   qtxt:`(a) Find the first three terms, in ascending powers of x, in the expansion of (${br})<sup>${n}</sup>. (b) Hence find the coefficient of x&sup2; in the expansion of (${kb})(${br})<sup>${n}</sup>.`,
   steps:[{type:'num',prompt:`<b>Step 1.</b> Find the coefficient of x in the expansion of (${br})<sup>${n}</sup>.`,answer:T1,ans:String(T1),hint:`The x term is <sup>${n}</sup>C<sub>1</sub> &times; ${a}<sup>${n-1}</sup> &times; (${b}x). Watch the sign.`},
    {type:'mcq',prompt:`<b>Step 2.</b> Which are the first three terms of (${br})<sup>${n}</sup>?`,options:uniq(tt(T0,T1,T2),[tt(T0,T1,nCr(n,2)*a**(n-2)*b),tt(1,n*b,nCr(n,2)*b*b),tt(a,T1,T2)]),correct:0,hint:`Term r is <sup>${n}</sup>C<sub>r</sub> &times; ${a}<sup>${n}&minus;r</sup> &times; (${b}x)<sup>r</sup>. Both the ${a} and the ${b} get powers.`},
    {type:'num',prompt:`<b>Step 3.</b> Find the coefficient of x&sup2; in (${kb})(${br})<sup>${n}</sup>.`,answer:ans,ans:String(ans),hint:'x&sup2; comes from 1 &times; (the x&sup2; term) and from the x in the first bracket &times; (the x term). Add them.'}],
   res:[`The x term is ${n} &times; ${a}<sup>${n-1}</sup> &times; ${qsP(qI(b))}x = ${T1}x`,`(${br})<sup>${n}</sup> = ${tt(T0,T1,T2)} + ...`,`x&sup2;: 1(${T2}) + ${qsP(qI(k))}(${T1}) = ${ans}`],
   work:[[`x term = <sup>${n}</sup>C<sub>1</sub> &times; ${a}<sup>${n-1}</sup> &times; (${b}x)`,`= ${n} &times; ${a**(n-1)} &times; ${qsP(qI(b))}x`,`!coefficient = ${T1}`],
     [`${a}<sup>${n}</sup> = ${T0}`,`<sup>${n}</sup>C<sub>2</sub> &times; ${a}<sup>${n-2}</sup> &times; (${b}x)&sup2; = ${nCr(n,2)} &times; ${a**(n-2)} &times; ${b*b}x&sup2;|square the ${b} too`,`!${tt(T0,T1,T2)} + ...`],
     [`(${kb})(${tt(T0,T1,T2)} + ...)`,`x&sup2;: 1 &times; ${T2}x&sup2; and ${qsP(qI(k))}x &times; ${T1}x`,`${T2} + ${qsP(qI(k*T1))}`,`!= ${ans}`]]}}}

/* ---------- Quadratics ---------- */
const brk=(a,s)=>`(${a===1?'':a}x ${s<0?'+':MN} ${Math.abs(s)})`;          // (ax − s)
const ineq=(lo,hi,inside)=>inside?`${qs(lo)} &lt; x &lt; ${qs(hi)}`:`x &lt; ${qs(lo)} or x &gt; ${qs(hi)}`;
// QA (CSE style): equal roots, solve, then an inequality with the same quadratic
function genQA(){for(let t=0;t<300;t++){const m=ri(2,7)*pick([1,-1]),a=pick([2,3]),s=pick([1,2].filter(v=>gcdI(v,a)===1)),r=pick([-3,-2,2,3,4,5,6]),lt=Math.random()<.6;
  if(Math.abs(m)===3||(a===2&&s===1&&r===4))continue;const k=m*m,r1=Q(s,a),lo=qV(r1)<r?r1:qI(r),hi=qV(r1)<r?qI(r):r1;
  const B=-(a*r+s),C=s*r,qd=poly([[qI(a),2],[qI(B),1],[qI(C),0]]),eqk=poly([[qI(1),2],[qI(-2*m),1]])+' + k';
  return{fam:'QA',sig:`QA:${m},${a},${s},${r},${lt}`,svg:'',
   qtxt:`(a) Find the value of the constant k such that the equation ${eqk} = 0 has equal roots. (b) Solve the equation ${qd} = 0. (c) Hence solve the inequality ${qd} ${lt?'&lt;':'&gt;'} 0.`,
   steps:[{type:'num',prompt:`<b>Step 1.</b> Find k so that ${eqk} = 0 has equal roots.`,answer:k,ans:String(k),hint:'Equal roots means the discriminant b&sup2; &minus; 4ac is exactly 0.'},
    {type:'mcq',prompt:`<b>Step 2.</b> Solve ${qd} = 0.`,options:uniq(`x = ${qs(r1)} or x = ${qs(qI(r))}`,[`x = ${qs(Q(-s,a))} or x = ${qs(qI(-r))}`,`x = ${qs(qI(s))} or x = ${qs(Q(r,a))}`,`x = ${qs(r1)} or x = ${qs(qI(-r))}`]),correct:0,hint:`Factorise into two brackets: one of them starts with ${a}x.`},
    {type:'mcq',prompt:`<b>Step 3.</b> Solve ${qd} ${lt?'&lt;':'&gt;'} 0.`,options:uniq(ineq(lo,hi,lt),[ineq(lo,hi,!lt),`${qs(Q(-hi.n,hi.d))} &lt; x &lt; ${qs(Q(-lo.n,lo.d))}`,`x &gt; ${qs(hi)}`]),correct:0,hint:`The graph is a &cup; shape crossing the x-axis at your two roots. Where is it ${lt?'below':'above'} the axis?`}],
   res:[`b&sup2; &minus; 4ac = ${4*m*m} &minus; 4k = 0, so k = ${k}`,`${brk(a,s)}${brk(1,r)} = 0, so x = ${qs(r1)} or x = ${r}`,`${qd} ${lt?'&lt;':'&gt;'} 0 when ${ineq(lo,hi,lt)}`],
   work:[[`equal roots: b&sup2; ${MN} 4ac = 0|discriminant`,`(${qs(qI(-2*m))})&sup2; ${MN} 4(1)(k) = 0`,`${4*m*m} ${MN} 4k = 0`,`!k = ${k}`],
     [`${qd} = 0`,`${brk(a,s)}${brk(1,r)} = 0|check: multiply back out`,`${a}x = ${s} or x = ${qs(qI(r))}`,`!x = ${qs(r1)} or x = ${qs(qI(r))}`],
     [`roots: x = ${qs(lo)} and x = ${qs(hi)}`,`&cup; shape (x&sup2; term positive)|sketch it!`,`${lt?'below':'above'} the x-axis ${lt?'between':'outside'} the roots`,`!${ineq(lo,hi,lt)}`]]}}}
// QB (Cambridge style): repeated roots with k in two places, a hidden quadratic, and an inequality
function genQB(){for(let t=0;t<400;t++){
  const mm=pick([1,2]),k1=pick([6,8,10,12,5,7,9]),k2=4*mm-k1;if((k1*k2)%4)continue;const c=-k1*k2/4;if(!c)continue;
  const tt=pick([1,2,3]),sq=tt*tt,a=pick([1,2,3]),w=pick([1,2,3,4,5,6,8,9].filter(v=>v!==a*sq)),b=w-a*sq,cc=sq*w;if(a===3&&sq===4&&w===4||!b)continue;
  const p=ri(-5,1),q=p+pick([2,3,4,5]),gt=Math.random()<.5;if(q===0&&p===0)continue;
  const eqk=`x&sup2; + kx + ${mm===1?'':mm}k ${c<0?MN:'+'} ${Math.abs(c)}`.replace('+ 1k','+ k'),hid=`${a===1?'':a}x&sup2; ${b<0?MN:'+'} ${Math.abs(b)} ${MN} ${cc}/x&sup2;`,iq=poly([[qI(1),2],[qI(-(p+q)),1],[qI(p*q),0]]);
  const ka=Math.max(k1,k2),kb=Math.min(k1,k2);
  return{fam:'QB',sig:`QB:${mm},${k1},${tt},${a},${w},${p},${q},${gt}`,svg:'',
   qtxt:`(a) Find the values of the constant k for which the equation ${eqk} = 0 has repeated roots. (b) Solve the equation ${hid} = 0. (c) Find the set of values of x for which ${iq} ${gt?'&gt;':'&lt;'} 0.`,
   steps:[{type:'mcq',prompt:`<b>Step 1.</b> For which values of k does ${eqk} = 0 have repeated roots?`,options:uniq(`k = ${qs(qI(ka))} or k = ${qs(qI(kb))}`,[`k = ${qs(qI(-ka))} or k = ${qs(qI(-kb))}`,`k = ${qs(qI(ka))} only`,`k = ${qs(qI(ka+kb))} or k = ${qs(qI(ka*kb))}`]),correct:0,hint:'Repeated roots: b&sup2; &minus; 4ac = 0. Here b = k and c contains k too, so you get a quadratic in k.'},
    {type:'num',prompt:`<b>Step 2.</b> Solve ${hid} = 0. Give the positive value of x.`,answer:tt,ans:String(tt),hint:'Multiply every term by x&sup2;. You get a quadratic in x&sup2;: let u = x&sup2; and solve for u first.'},
    {type:'mcq',prompt:`<b>Step 3.</b> Find the set of values of x for which ${iq} ${gt?'&gt;':'&lt;'} 0.`,options:uniq(ineq(qI(p),qI(q),!gt),[ineq(qI(p),qI(q),gt),ineq(qI(-q),qI(-p),!gt),`x &gt; ${qs(qI(q))}`]),correct:0,hint:`Factorise to find where the graph crosses the x-axis, then sketch the &cup; shape. Where is it ${gt?'above':'below'} the axis?`}],
   res:[`k&sup2; &minus; 4(${mm===1?'':mm}k ${c<0?MN:'+'} ${Math.abs(c)}) = 0 gives (k ${ka<0?'+':MN} ${Math.abs(ka)})(k ${kb<0?'+':MN} ${Math.abs(kb)}) = 0`,`u = x&sup2;: ${poly([[qI(a),2],[qI(b),1],[qI(-cc),0]],'u')} = 0 gives u = ${sq} (u = ${qs(Q(-w,a))} has no real x), so x = &plusmn;${tt}`,`${iq} ${gt?'&gt;':'&lt;'} 0 when ${ineq(qI(p),qI(q),!gt)}`],
   work:[[`repeated roots: b&sup2; ${MN} 4ac = 0`,`k&sup2; ${MN} 4(1)(${mm===1?'':mm}k ${c<0?MN:'+'} ${Math.abs(c)}) = 0`,`${poly([[qI(1),2],[qI(-4*mm),1],[qI(-4*c),0]],'k')} = 0`,`(k ${ka<0?'+':MN} ${Math.abs(ka)})(k ${kb<0?'+':MN} ${Math.abs(kb)}) = 0`,`!k = ${qs(qI(ka))} or k = ${qs(qI(kb))}`],
     [`${hid} = 0`,`${poly([[qI(a),4],[qI(b),2],[qI(-cc),0]])} = 0|multiply by x&sup2;`,`${poly([[qI(a),2],[qI(b),1],[qI(-cc),0]],'u')} = 0|u = x&sup2;`,`u = ${sq} or u = ${qs(Q(-w,a))}|x&sup2; can&rsquo;t be negative`,`!x = &plusmn;${tt}`],
     [`${iq} = (x ${p<0?'+':MN} ${Math.abs(p)})(x ${q<0?'+':MN} ${Math.abs(q)})`,`crosses at x = ${qs(qI(p))} and x = ${qs(qI(q))}`,`&cup; shape: ${gt?'above':'below'} the axis ${gt?'outside':'between'}|sketch it!`,`!${ineq(qI(p),qI(q),!gt)}`]]}}}
const GEN={diff:[genD1,genD2],int:[genI1,genI2],seq:[genS1,genS2],bin:[genB1,genB2],quad:[genQA,genQB]};
/* a fresh question the student has never seen (signatures are remembered in the save) */
function newQ(ch,avoid){const fams=GEN[ch];for(let t=0;t<40;t++){const q=pick(fams)();if(!q)continue;if(avoid&&q.sig===avoid)continue;if(S.seen&&S.seen.includes(q.sig)&&t<30)continue;
  if(!S.seen)S.seen=[];S.seen.push(q.sig);if(S.seen.length>300)S.seen.shift();
  // hint = a nudge + a copybook worked example of a SIMILAR question (same family, different numbers)
  let sib=null;for(let s=0;s<20&&!sib;s++){const c=GEN[ch][['D1','I1','S1','B1','QA'].includes(q.fam)?0:1]();if(c&&c.sig!==q.sig)sib=c}
  q.steps.forEach((st,k)=>{st.hint=st.hint+(sib?'<br>Here is a similar one worked out:'+CB(sib.work[k]):'');st.onTry=ok=>record(ch,k,ok)});return q}
  return null}
function useQ(ch){const q=newQ(ch),a=newQ(ch,q&&q.sig);Object.assign(CHAP[ch],{qtxt:q.qtxt,steps:q.steps,res:q.res,fig:null,svg:q.svg,qfam:q.fam,alt:{qtxt:a.qtxt,steps:a.steps,res:a.res,fig:null,svg:a.svg}})}

const stepQ=k=>Object.assign({},V().steps[k],{prompt:card(k)+V().steps[k].prompt});
function conceptQ(ch,title,lead,done){const t=nextTheory(ch);ask(title,{type:'mcq',prompt:lead+'<br><br>'+t.q,options:t.o,correct:t.c,hint:t.h,onTry:ok=>{S.theory.att++;if(!ok)S.theory.wrong++;save()}},false,done)}

/* ---------- treasure map: one continuous route ---------- */
const ISLES=[
 {k:'home',name:'Home Harbour',x:140,y:350,rx:90,ry:62,land:'#d8c27c',deco:'house'},
 {k:'forest',name:'Differentiation Forest',x:350,y:215,rx:120,ry:80,land:'#a9bd63',deco:'pines'},
 {k:'store1',name:'Store',x:470,y:345,rx:48,ry:34,land:'#d2bb76',deco:'hut'},
 {k:'city',name:'Integration City',x:605,y:225,rx:105,ry:70,land:'#cdb06c',deco:'towers'},
 {k:'store2',name:'Store',x:700,y:370,rx:44,ry:32,land:'#d2bb76',deco:'hut'},
 {k:'cove',name:'Progression Port',x:820,y:260,rx:80,ry:58,land:'#c9b878',deco:'palms'},
 {k:'peaks',name:'Pascal Peaks',x:790,y:440,rx:90,ry:48,land:'#dfe8ee',deco:'peaks'},
 {k:'desert',name:'Quadratic Desert',x:455,y:440,rx:88,ry:38,land:'#ecc77a',deco:'pyramids'}];
const ROUTE=[[140,360],[200,320],[260,270],[330,232],[400,262],[455,330],[470,350],[520,320],[580,250],[605,240],[650,300],[690,360],[700,375],[760,320],[815,270],[820,265],[830,330],[810,400],[790,440],[720,468],[630,472],[540,458],[455,445]];
const STOPS={home:0,forest:3,store1:6,city:9,store2:12,cove:15,peaks:18,desert:22};
const RL=[0];for(let i=1;i<ROUTE.length;i++)RL.push(RL[i-1]+Math.hypot(ROUTE[i][0]-ROUTE[i-1][0],ROUTE[i][1]-ROUTE[i-1][1]));
const NODE_D=Object.fromEntries(Object.entries(STOPS).map(([k,i])=>[k,RL[i]]));
const posAt=d=>{d=clamp(d,0,RL[RL.length-1]);let i=1;while(i<RL.length-1&&RL[i]<d)i++;const t=(d-RL[i-1])/(RL[i]-RL[i-1]||1);return{x:ROUTE[i-1][0]+(ROUTE[i][0]-ROUTE[i-1][0])*t,y:ROUTE[i-1][1]+(ROUTE[i][1]-ROUTE[i-1][1])*t}};
const maxD=()=>S.done.bin?NODE_D.desert:S.done.seq?NODE_D.peaks:S.done.int?NODE_D.cove:S.done.diff?NODE_D.city:NODE_D.forest;
const status=k=>({home:'done',forest:S.done.diff?'done':'open',store1:S.done.diff?'open':'locked',city:S.done.int?'done':S.done.diff?'open':'locked',store2:S.done.int?'open':'locked',cove:S.done.seq?'done':S.done.int?'open':'locked',peaks:S.done.bin?'done':S.done.seq?'open':'locked',desert:S.done.quad?'done':S.done.bin?'open':'locked'})[k]||'locked';
const ROADS=[{a:'home',b:'forest',ch:'diff',night:false,from:'Home',to:'Forest'},{a:'store2',b:'cove',ch:'seq',night:false,from:'Store',to:'Port'},{a:'store1',b:'city',ch:'int',night:true,from:'Store',to:'City'},{a:'cove',b:'peaks',ch:'bin',night:false,from:'Port',to:'Peaks'},{a:'peaks',b:'desert',ch:'quad',night:false,from:'Peaks',to:'Desert'}];
let car={d:S.mapD||0,target:null,near:'home',flags:{},face:1};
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
    g.save();path();g.clip();g.fillStyle=I.k==='peaks'?'#ffffffaa':I.k==='desert'?'#f7dc9a99':'#8aa64a66';seed=I.x;for(let i=0;i<6;i++){g.beginPath();g.arc(I.x+(rnd()-.5)*I.rx,I.y+(rnd()-.5)*I.ry,10+rnd()*20,0,7);g.fill()}g.restore();
    const d=I.deco;seed=I.y;
    if(d==='pines')for(let i=0;i<9;i++)pine(g,I.x-80+i*20+rnd()*6,I.y-10+((i%3)-1)*22+rnd()*8,.55,i%2);
    if(d==='towers')[[-50,40],[-25,58],[0,48],[25,66],[50,38]].forEach(([dx,h])=>{g.fillStyle='#e9dfc6';g.strokeStyle='#5a4426';g.lineWidth=1.5;g.fillRect(I.x+dx-9,I.y+10-h,18,h);g.strokeRect(I.x+dx-9,I.y+10-h,18,h);for(let y=I.y+14-h;y<I.y;y+=9){g.strokeRect(I.x+dx-4,y,7,4)}});
    if(d==='house'){g.fillStyle='#efe2c4';g.strokeStyle='#5a4426';g.lineWidth=1.6;g.fillRect(I.x-58,I.y-28,34,22);g.strokeRect(I.x-58,I.y-28,34,22);g.fillStyle='#b5543a';g.beginPath();g.moveTo(I.x-63,I.y-26);g.lineTo(I.x-41,I.y-44);g.lineTo(I.x-19,I.y-26);g.closePath();g.fill();g.stroke()}
    if(d==='hut'){g.fillStyle='#efe2c4';g.strokeStyle='#5a4426';g.lineWidth=1.5;g.fillRect(I.x+6,I.y-24,22,16);g.strokeRect(I.x+6,I.y-24,22,16);g.fillStyle='#9b6a3a';g.beginPath();g.moveTo(I.x+2,I.y-22);g.lineTo(I.x+17,I.y-34);g.lineTo(I.x+32,I.y-22);g.closePath();g.fill();g.stroke()}
    if(d==='palms')for(let i=0;i<4;i++){const x=I.x-40+i*22,y=I.y+8;g.strokeStyle='#6b4a22';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+4,y-14,x+2,y-24);g.stroke();g.strokeStyle='#4f7a2a';for(let a=-2;a<=2;a++){g.beginPath();g.moveTo(x+2,y-24);g.quadraticCurveTo(x+2+a*7,y-32,x+2+a*11,y-22);g.stroke()}}
    if(d==='pyramids')[[-40,22],[0,32],[38,18]].forEach(([dx,h])=>{const x=I.x+dx,y=I.y+10;g.fillStyle='#d9a64a';g.strokeStyle='#6b4a1a';g.lineWidth=1.5;g.beginPath();g.moveTo(x-h,y);g.lineTo(x,y-h);g.lineTo(x+h,y);g.closePath();g.fill();g.stroke();g.fillStyle='#b9832e';g.beginPath();g.moveTo(x,y-h);g.lineTo(x+h,y);g.lineTo(x+h*.3,y);g.closePath();g.fill()});
    if(d==='peaks')for(let i=0;i<5;i++){const x=I.x-55+i*26,h=26+(i%2)*14;g.fillStyle='#9aa7b4';g.strokeStyle='#4a5664';g.lineWidth=1.5;g.beginPath();g.moveTo(x-16,I.y+12);g.lineTo(x,I.y+12-h);g.lineTo(x+16,I.y+12);g.closePath();g.fill();g.stroke();g.fillStyle='#f4efe3';g.beginPath();g.moveTo(x-5,I.y+12-h+9);g.lineTo(x,I.y+12-h);g.lineTo(x+5,I.y+12-h+9);g.fill()}});
  // compass rose
  g.save();g.translate(112,150);g.strokeStyle='#5a3a1a';g.lineWidth=1.5;g.beginPath();g.arc(0,0,34,0,7);g.stroke();g.beginPath();g.arc(0,0,27,0,7);g.stroke();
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
    if(S.pend[I.k]>0){cx.font=`700 18px ${HAND}`;cx.fillStyle='#8a2a1a';cx.fillText('food waiting!',I.x,ty+18)}});
  if(S.away){const p=posAt(0);pup(cx,p.x+40,p.y-8,30,true);label('z z',p.x+62,p.y-40,18)}
  const p=posAt(car.d);carSide(cx,p.x,p.y+6,.62);
  cx.font=`400 18px ${FELL}`;cx.fillStyle='#3a2a1a';cx.textAlign='center';cx.fillText('Arrow keys to travel the route, or tap a flag',200,486)}
function stepMap(dt){if(dlgOpen)return;const prev=car.d;let v=0;
  if(car.target!=null){const dd=car.target-car.d;if(Math.abs(dd)<3){car.d=car.target;car.target=null}else v=Math.sign(dd)}
  else{v=((keys.right||keys.up)?1:0)-((keys.left||keys.down)?1:0)}
  if(v)car.d=clamp(car.d+v*170*dt,0,maxD());S.mapD=car.d;
  for(const R of ROADS){const mid=(NODE_D[R.a]+NODE_D[R.b])/2;if(car.d<mid-40)car.flags[R.ch]=false;
    if(prev<mid&&car.d>=mid&&!car.flags[R.ch]&&!S.away){car.flags[R.ch]=true;car.target=null;startTrans(R);return}}
  let hit=null;for(const k in NODE_D)if(Math.abs(NODE_D[k]-car.d)<4)hit=k;
  if(hit&&hit!==car.near){car.near=hit;car.target=null;keys.left=keys.right=keys.up=keys.down=false;arrive(hit)}if(!hit)car.near=null}
function mapClick(x,y){let best=null,bd=60;ISLES.forEach(I=>{const p=posAt(NODE_D[I.k]),d=Math.min(Math.hypot(p.x-x,p.y-20-y),Math.hypot(I.x-x,I.y-y));if(d<bd){bd=d;best=I.k}});
  if(!best)return;const st=status(best);if(st==='locked'){show(ISLES.find(I=>I.k===best).name,{store1:'This store opens once you clear Differentiation Forest.',city:'Integration City opens once you clear Differentiation Forest.',store2:'This store opens once you clear Integration City.',cove:'Progression Port opens once you clear Integration City.',peaks:'Pascal Peaks opens once you clear Progression Port.',desert:'Quadratic Desert opens once you clear Pascal Peaks.'}[best]||'This island is locked. Clear the chapters before it to sail here. Coming in a future update!',[['OK',close]]);return}
  if(Math.abs(NODE_D[best]-car.d)<4){car.near=null;arrive(best);return}car.target=clamp(NODE_D[best],0,maxD())}
function feed(store){if(S.away){show('Store','Your dog is at home recovering. Bring them back first.',[['OK',close]]);return}
  if(S.pend[store]>0){S.food=Math.max(0,S.food)+S.pend[store];addLog(`Fed ${S.pet}: ${S.pend[store]} days of food`);S.pend[store]=0;S.warned=false;save();
    show('Store',`Crunch crunch! ${esc(S.pet)} is full: <b>${S.food.toFixed(1)} days</b> of food. That lasts until your next chapter is due.`,[['Yay',close]])}
  else show('Store',store==='store1'?(S.done.diff?'Sold out. The next store restocks when you clear Integration City.':'Clear Differentiation Forest to earn food here.'):(S.done.int?'Sold out. More chapters are coming soon!':'Clear Integration City to earn food here.'),[['OK',close]])}
function arrive(k){
  if(k==='forest')gate('diff');else if(k==='city')gate('int');else if(k==='cove')gate('seq');else if(k==='peaks')gate('bin');else if(k==='desert')gate('quad');
  else if(k==='store1'||k==='store2')feed(k);
  else if(k==='home'){if(S.away)rescueVisit();
    else show('Home',`Home sweet home. ${esc(S.pet)} has <b>${Math.max(0,S.food).toFixed(1)} days</b> of food left.`,[['OK',close]])}}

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
function buildDesk(){DESK=offscreen(W,H,g=>{
  // worn painted table: dark teal paint over brown wood
  const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#16292d');gr.addColorStop(.5,'#1f3a3f');gr.addColorStop(1,'#122226');g.fillStyle=gr;g.fillRect(0,0,W,H);
  seed=21;for(let i=0;i<7;i++){const y=i*84+rnd()*10;g.strokeStyle='#0a1517';g.lineWidth=2;g.beginPath();g.moveTo(0,y);g.lineTo(W,y+rnd()*6-3);g.stroke()}
  for(let i=0;i<160;i++){g.strokeStyle=`rgba(${rnd()<.5?'8,20,22':'70,110,112'},${.12+rnd()*.18})`;g.lineWidth=.6+rnd()*1.4;const y=rnd()*H,x=rnd()*W,l=60+rnd()*260;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.3,y+rnd()*4-2,x+l*.7,y+rnd()*4-2,x+l,y+rnd()*3);g.stroke()}
  for(let i=0;i<55;i++){const x=rnd()*W,y=rnd()*H,rx=8+rnd()*60,ry=2+rnd()*7;g.fillStyle=`rgba(${110+rnd()*40|0},${74+rnd()*20|0},${40},${.25+rnd()*.35})`;g.beginPath();g.ellipse(x,y,rx,ry,rnd()*.2-.1,0,7);g.fill()}
  for(let i=0;i<900;i++){g.fillStyle=`rgba(200,220,215,${rnd()*.08})`;g.fillRect(rnd()*W,rnd()*H,1.2,1.2)}
  const lt=g.createRadialGradient(480,250,60,480,270,560);lt.addColorStop(0,'rgba(255,214,150,.16)');lt.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=lt;g.fillRect(0,0,W,H);
  const v=g.createRadialGradient(480,270,240,480,270,640);v.addColorStop(0,'#0000');v.addColorStop(1,'#000d');g.fillStyle=v;g.fillRect(0,0,W,H);
  // the old book: cover board, page block, torn aged pages
  g.fillStyle='#0009';g.filter='blur(10px)';g.beginPath();g.ellipse(480,BK.y1+14,450,26,0,0,7);g.fill();g.filter='none';
  g.fillStyle='#2e1c12';g.beginPath();g.roundRect(BK.x0-16,BK.y0+18,BK.x1-BK.x0+32,BK.y1-BK.y0+12,10);g.fill();
  for(let i=0;i<14;i++){const k=i/13;g.strokeStyle=i%2?'#4a311d':'#6a4a2c';g.lineWidth=1.4;g.beginPath();g.moveTo(BK.x0-8+k*6,BK.y1+16-k*14);g.quadraticCurveTo(BK.sp-40,BK.y1+20-k*14,BK.sp,BK.y1+4-k*10);g.quadraticCurveTo(BK.sp+40,BK.y1+20-k*14,BK.x1+8-k*6,BK.y1+16-k*14);g.stroke()}
  [0,1].forEach(side=>{const P=pagePath(side);g.save();g.fillStyle='#000a';g.filter='blur(3px)';g.translate(0,3);g.fill(P);g.restore();
    g.save();g.clip(P);const x0=side?BK.sp:BK.x0,x1=side?BK.x1:BK.sp,cxp=(x0+x1)/2;
    const pg=g.createRadialGradient(cxp,270,40,cxp,270,330);pg.addColorStop(0,'#ece0c4');pg.addColorStop(.55,'#dfcca5');pg.addColorStop(1,'#b48d55');g.fillStyle=pg;g.fillRect(x0-20,0,x1-x0+40,H);
    seed=side?77:55;for(let i=0;i<70;i++){const x=x0+rnd()*(x1-x0),y=BK.y0+rnd()*(BK.y1-BK.y0),r=4+rnd()*46;const st=g.createRadialGradient(x,y,0,x,y,r);st.addColorStop(0,`rgba(120,80,35,${.03+rnd()*.07})`);st.addColorStop(1,'rgba(120,80,35,0)');g.fillStyle=st;g.fillRect(x-r,y-r,r*2,r*2)}
    for(let i=0;i<600;i++){g.fillStyle=`rgba(90,60,30,${rnd()*.18})`;g.fillRect(x0+rnd()*(x1-x0),BK.y0+rnd()*(BK.y1-BK.y0),1+rnd(),1+rnd())}
    g.strokeStyle='rgba(95,58,22,.55)';g.lineWidth=34;g.filter='blur(12px)';g.stroke(P);g.filter='none';
    const gut=g.createLinearGradient(BK.sp-60,0,BK.sp+60,0);gut.addColorStop(0,'#0000');gut.addColorStop(.5,'rgba(60,35,15,.3)');gut.addColorStop(1,'#0000');g.fillStyle=gut;g.fillRect(BK.sp-60,0,120,H);g.restore();
    g.strokeStyle='#4a2a12';g.lineWidth=2.2;g.stroke(P);g.strokeStyle='rgba(40,20,8,.5)';g.lineWidth=5;g.filter='blur(1.5px)';g.stroke(P);g.filter='none'})})}
const BK={x0:70,x1:890,y0:42,y1:498,sp:480};
// torn page outline (side 0 = left, 1 = right); seeded so it never changes between frames
function pagePath(side){seed=side?311:173;const P=new Path2D(),o=side?BK.x1:BK.x0,s=BK.sp,dx=side?-1:1,n=60;
  const rag=(t,amp)=>{let v=rnd()*amp;if(rnd()<.08)v+=6+rnd()*14*(1-t*.7);return v};
  P.moveTo(s,BK.y0+20);
  for(let i=0;i<=n;i++){const t=i/n,x=s-dx*t*(s-o)*dx*dx;const xx=side?s+t*(o-s):s-t*(s-o);const y=BK.y0+20-16*Math.pow(t,.5)+rag(t,4+6*t);P.lineTo(xx,y)}
  for(let i=1;i<=n*.7;i++){const t=i/(n*.7);P.lineTo(o+dx*rag(1-t,4+8*(1-t)),BK.y0+4+t*(BK.y1-BK.y0-8))}
  for(let i=1;i<=n;i++){const t=i/n;const xx=side?o-t*(o-s):o+t*(s-o);P.lineTo(xx,BK.y1-6+8*Math.pow(1-t,.6)*.6-rag(1-t,3+4*(1-t))-10*t*t)}
  P.closePath();return P}
let PAGECLIP=null;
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
  if(B.open>=1){
    if(!PAGECLIP){PAGECLIP=new Path2D();PAGECLIP.addPath(pagePath(0));PAGECLIP.addPath(pagePath(1))}cx.save();cx.clip(PAGECLIP);
    // text in two columns across the spread
    cx.font=`400 23px ${FELL}`;cx.fillStyle='#3b2a1a';cx.textAlign='left';const words=p.txt.split(' '),lines=[];let cur='';words.forEach(w=>{const tst=cur?cur+' '+w:w;if(cx.measureText(tst).width>340){lines.push(cur);cur=w}else cur=tst});lines.push(cur);
    let shown=Math.floor(B.typed),k=0;lines.forEach((ln,i)=>{const col=i<4?0:1,row=i<4?i:i-4,x=col?516:108,y=94+row*28;const part=ln.slice(0,Math.max(0,shown-k));k+=ln.length+1;if(part)cx.fillText(part,x,y)});
    const ill=illustration(p.pic,B.t);const ix=104,iy=206,iw=752,ih=260;
    const m=redraw(MSK,iw,ih,g=>{g.drawImage(ill,0,0,iw,ih);g.globalCompositeOperation='destination-in';g.save();g.translate(iw/2,ih/2);g.scale(1,ih/iw);const r=g.createRadialGradient(0,0,iw*.3,0,0,iw*.52);r.addColorStop(0,'#000');r.addColorStop(1,'#0000');g.fillStyle=r;g.fillRect(-iw,-iw,iw*2,iw*2);g.restore()});
    cx.save();cx.filter='sepia(.5) saturate(.75) contrast(.95)';cx.globalAlpha=.92;cx.drawImage(m,ix,iy,iw,ih);cx.restore();cx.save();cx.globalCompositeOperation='multiply';cx.fillStyle='#d9c39a66';cx.fillRect(ix,iy,iw,ih);cx.restore();
    scroll(cx,96,iy+ih/2-6,false);scroll(cx,864,iy+ih/2-6,true);
    cx.font=`400 18px ${FELL}`;cx.textAlign='center';cx.fillStyle='#6b4a2a';cx.fillText('~ '+(B.page*2+1)+' ~',280,486);cx.fillText('~ '+(B.page*2+2)+' ~',680,486);
    if(B.typed>=p.txt.length&&!B.turn){const a=.55+.45*Math.sin(B.t*4);cx.globalAlpha=a;cx.font=`700 22px ${HAND}`;cx.fillStyle='#6b3a1a';cx.textAlign='right';cx.fillText(B.page===B.pages.length-1?'Begin the adventure  ›':'drag the corner or click to turn  ›',860,462);cx.globalAlpha=1;
      cx.fillStyle='#c9ae80';cx.strokeStyle='#6b4a22';cx.beginPath();cx.moveTo(BK.x1-20,BK.y1-16);cx.lineTo(BK.x1-52,BK.y1-16);cx.lineTo(BK.x1-20,BK.y1-48);cx.closePath();cx.fill();cx.stroke()}
    cx.restore()}
  // spine shadow over the spread
  const sg=cx.createLinearGradient(BK.sp-26,0,BK.sp+26,0);sg.addColorStop(0,'#0000');sg.addColorStop(.5,'rgba(50,28,10,.22)');sg.addColorStop(1,'#0000');cx.fillStyle=sg;cx.fillRect(BK.sp-26,BK.y0+10,52,BK.y1-BK.y0-20);
  // turning page
  if(B.turn>0){const dir=B.dir,k=B.turn,sx=Math.cos(k*Math.PI);cx.save();cx.translate(BK.sp,0);cx.scale(dir>0?sx:-sx,1);const pw=BK.x1-14-BK.sp;
    const g2=cx.createLinearGradient(0,0,pw,0);g2.addColorStop(0,'#b9955e');g2.addColorStop(.25,'#dccaa3');g2.addColorStop(.85,(dir>0?sx:-sx)>0?'#e6d7b6':'#cfb98d');g2.addColorStop(1,'#a47a45');cx.fillStyle=g2;cx.fillRect(0,BK.y0+8,pw,BK.y1-BK.y0-14);cx.strokeStyle='#4a2a12';cx.lineWidth=2;cx.strokeRect(0,BK.y0+8,pw,BK.y1-BK.y0-14);
    cx.strokeStyle='rgba(110,80,45,.35)';for(let y=90;y<480;y+=30){cx.beginPath();cx.moveTo(40,y);cx.lineTo(pw-40,y);cx.stroke()}cx.restore();
    cx.fillStyle=`rgba(0,0,0,${.25*Math.sin(k*Math.PI)})`;cx.fillRect(dir>0?BK.x0+14:BK.sp,BK.y0+10,BK.sp-BK.x0-14,BK.y1-BK.y0-20)}
  // cover opening
  if(B.open<1){const k=B.open,sx=Math.cos(k*Math.PI);cx.save();cx.translate(BK.sp,0);cx.scale(sx,1);cx.fillStyle=sx>0?'#4b2c19':'#3a2213';cx.strokeStyle='#2a170b';cx.lineWidth=3;
    cx.beginPath();cx.roundRect(0,BK.y0,BK.x1-BK.sp,BK.y1-BK.y0,8);cx.fill();cx.stroke();
    if(sx>0){cx.save();seed=9;for(let i=0;i<40;i++){cx.fillStyle=`rgba(${rnd()<.5?'20,10,4':'120,80,50'},${.15+rnd()*.25})`;cx.beginPath();cx.ellipse(rnd()*(BK.x1-BK.sp),BK.y0+rnd()*(BK.y1-BK.y0),4+rnd()*30,2+rnd()*8,rnd()*3,0,7);cx.fill()}cx.restore();cx.strokeStyle='#b8924a';cx.lineWidth=2;cx.strokeRect(28,BK.y0+28,BK.x1-BK.sp-56,BK.y1-BK.y0-56);cx.strokeRect(36,BK.y0+36,BK.x1-BK.sp-72,BK.y1-BK.y0-72);cx.font=`400 46px ${FELL}`;cx.fillStyle='#d6b778';cx.textAlign='center';
      cx.fillText('Chalk & Talk',223,230);cx.font=`italic 400 28px ${FELL}`;cx.fillText('The Tale of '+heroName(),223,290);cx.fillText('and '+S.pet,223,326)}cx.restore()}}

/* ---------- road runs between islands: dodge flying school supplies ---------- */
const LANES=[290,370,450],ROAD_DUR=45,CXR=190;let RD=null,TR=null;
function startTrans(road){const p=posAt(car.d);TR={t:0,x:p.x,y:p.y,road};scene='trans';keys.up=keys.down=keys.left=keys.right=false}
function iris(x,y,r){cx.save();cx.fillStyle='#111';cx.beginPath();cx.rect(0,0,W,H);const rr=Math.max(0,r);cx.moveTo(x+rr,y);cx.arc(x,y,rr,0,Math.PI*2,true);cx.fill('evenodd');cx.restore()}
function drawTrans(dt){TR.t+=dt;const t=TR.t;
  if(t<.9){const k=t/.9,s=1+k*k*3.2;cx.save();cx.translate(TR.x,TR.y);cx.scale(s,s);cx.translate(-TR.x,-TR.y);drawMap();cx.restore();iris(TR.x,TR.y,1100*Math.pow(1-k,1.6))}
  else{if(!TR){scene='map';return}if(!RD)initRoad(TR.road);drawRoad();const k=clamp((t-.9)/.6,0,1);iris(CXR,RD.y,10+1100*Math.pow(k,1.6));if(t>=1.5){TR=null;scene='road';roadIntro()}}}
function initRoad(road){RD={road,t:0,drive:0,lane:1,y:LANES[1],obs:[],spawn:1.5,crash:0,inv:0,scroll:0,dodged:0,hits:0,pu:false,pd:false};keys.up=keys.down=keys.left=keys.right=false;S.theory.runs++;save()}
function roadIntro(){if(!RD)return;const R=RD.road;
  show(R.night?'Night drive':'On the road',`${CHAP[R.ch].name} is <b>45 seconds</b> away and school supplies are flying at you!<br>Change lanes with <b>&uarr; and &darr;</b> (or tap above or below the car). Crash, and you fix the car by answering a <b>concept question</b>.`,
    [['Start driving',close]].concat(S.done[R.ch]?[['Skip the journey',()=>{close();endRoad(true)}]]:[['Express key',()=>expressAsk('Express key','Developers only: type the key to skip this drive.',()=>{close();addLog('Express key used on the road');endRoad(true)},roadIntro)]]))}
function endRoad(skipped){if(!RD)return;const r=RD,R=r.road;RD=null;scene='map';car.d=NODE_D[R.b];car.near=R.b;car.target=null;car.flags[R.ch]=true;S.mapD=car.d;
  if(skipped){gate(R.ch);return}addLog(`Drove to ${CHAP[R.ch].name}: dodged ${r.dodged}, crashed ${r.hits}`);show('You made it!',`Dodged <b>${r.dodged}</b> flying supplies and crashed <b>${r.hits}</b> time${r.hits===1?'':'s'}.`,[[`Enter ${CHAP[R.ch].name}`,()=>gate(R.ch)]])}
function stepRoad(dt){if(dlgOpen)return;RD.t+=dt;
  if(RD.crash>0){RD.crash-=dt*1.4;if(RD.crash<=0){RD.crash=0;S.theory.crashes++;conceptQ(RD.road.ch,'Roadside repair','Your car flipped over! Answer to fix it.',()=>{close();RD.inv=1.8;RD.obs=RD.obs.filter(o=>o.x>CXR+320)})}return}
  if(keys.up&&!RD.pu)RD.lane=Math.max(0,RD.lane-1);if(keys.down&&!RD.pd)RD.lane=Math.min(2,RD.lane+1);RD.pu=keys.up;RD.pd=keys.down;
  RD.y+=(LANES[RD.lane]-RD.y)*Math.min(1,dt*12);RD.inv=Math.max(0,RD.inv-dt);RD.drive+=dt;const prog=RD.drive/ROAD_DUR,sp=470+260*prog;RD.scroll+=sp*dt;
  if((RD.spawn-=dt)<=0&&prog<.93){const ls=[0,1,2].sort(()=>Math.random()-.5).slice(0,Math.random()<.4+prog*.35?2:1);
    ls.forEach((l,k)=>{const type=['pencil','eraser','ruler','book'][Math.floor(Math.random()*4)];RD.obs.push({type,lane:l,x:W+60+k*70,rot:Math.random()*6,spin:(Math.random()-.5)*(type==='eraser'||type==='book'?8:3),ph:Math.random()*6,extra:Math.random()*80,w:{pencil:110,eraser:50,ruler:130,book:60}[type]})});
    RD.spawn=.8-.38*prog+Math.random()*.25}
  RD.obs.forEach(o=>{o.x-=(sp+o.extra)*dt;o.rot+=o.spin*dt;o.y=LANES[o.lane]+Math.sin(RD.t*4+o.ph)*7;if(!o.passed&&o.x<CXR-70){o.passed=true;RD.dodged++}
    if(!o.hit&&RD.inv<=0&&Math.abs(o.x-CXR)<o.w*.4+38&&Math.abs(o.y-RD.y)<30){o.hit=true;RD.crash=1;RD.hits++}});
  RD.obs=RD.obs.filter(o=>o.x>-120&&!o.hit);if(prog>=1)endRoad(false)}
function supply(o){cx.save();cx.translate(o.x,o.y);cx.rotate(o.rot);cx.strokeStyle=INK;cx.lineWidth=2;
  if(o.type==='pencil'){cx.fillStyle='#f2c84b';cx.fillRect(-42,-7,78,14);cx.strokeRect(-42,-7,78,14);cx.fillStyle='#cfd3d6';cx.fillRect(36,-7,8,14);cx.strokeRect(36,-7,8,14);cx.fillStyle='#f4a7b9';cx.fillRect(44,-7,11,14);cx.strokeRect(44,-7,11,14);
    cx.fillStyle='#e8c89a';cx.beginPath();cx.moveTo(-42,-7);cx.lineTo(-60,0);cx.lineTo(-42,7);cx.closePath();cx.fill();cx.stroke();cx.fillStyle=INK;cx.beginPath();cx.moveTo(-54,-2.5);cx.lineTo(-60,0);cx.lineTo(-54,2.5);cx.fill()}
  if(o.type==='eraser'){cx.fillStyle='#f4a7b9';cx.beginPath();cx.roundRect(-25,-14,50,28,6);cx.fill();cx.stroke();cx.fillStyle='#5a8fd0';cx.fillRect(-4,-14,22,28);cx.strokeRect(-4,-14,22,28)}
  if(o.type==='ruler'){cx.fillStyle='#f6f0d0';cx.fillRect(-65,-9,130,18);cx.strokeRect(-65,-9,130,18);cx.lineWidth=1;cx.beginPath();for(let i=-60;i<=60;i+=8){cx.moveTo(i,-9);cx.lineTo(i,i%16===0?-1:-4)}cx.stroke()}
  if(o.type==='book'){cx.fillStyle=['#c4482f','#3f6fb0','#3f7d3a'][Math.floor(o.ph)%3];cx.fillRect(-28,-20,56,40);cx.strokeRect(-28,-20,56,40);cx.fillStyle='#fffaf0';cx.fillRect(20,-17,6,34)}cx.restore()}
function tower(c,x,base,w,h,lit,seedv){c.fillStyle=lit?'#2a2346':'#1c1832';c.fillRect(x,base-h,w,h);c.fillStyle='#ffd77a';for(let yy=base-h+10;yy<base-8;yy+=14)for(let xx=x+6;xx<x+w-6;xx+=12)if(((xx*7+yy*13+seedv)%5)<2)c.fillRect(xx,yy,5,6)}
function drawRoad(){const R=RD.road,sc=RD.scroll,prog=Math.min(1,RD.drive/ROAD_DUR),night=R.night;
  const sky=cx.createLinearGradient(0,0,0,250);if(night){sky.addColorStop(0,'#0c0f2e');sky.addColorStop(1,'#3a2456')}else{sky.addColorStop(0,'#9fd3ea');sky.addColorStop(1,'#e8f4e0')}cx.fillStyle=sky;cx.fillRect(0,0,W,250);
  if(night){cx.fillStyle='#f4ecc8';cx.beginPath();cx.arc(890,160,22,0,7);cx.fill();for(let i=0;i<14;i++){const x=((i*95-sc*.35)%1330+1330)%1330-140,h=60+((i*37)%5)*22;tower(cx,x,248,70,h,i%2,i*31)}
    for(let i=0;i<10;i++){const x=((i*140-sc*.5)%1400+1400)%1400-140;cx.fillStyle=i%2?'#ff4f9a':'#3fe0ff';cx.shadowColor=cx.fillStyle;cx.shadowBlur=12;cx.fillRect(x,170+(i%3)*14,26,40);cx.shadowBlur=0}}
  else{cx.fillStyle='#7cbf4f';cx.beginPath();cx.moveTo(0,250);for(let x=0;x<=W;x+=10)cx.lineTo(x,205+Math.sin((x+sc*.15)/90)*16);cx.lineTo(W,250);cx.fill();for(let i=0;i<12;i++){const x=((i*110-sc*.5)%1320+1320)%1320-120;pine(cx,x,246,1.1+(i%3)*.15,i%2)}}
  cx.fillStyle=night?'#34344a':'#c99a5c';cx.fillRect(0,245,W,252);cx.strokeStyle=night?'#ff4f9a':'#8a6232';cx.lineWidth=3;cx.beginPath();cx.moveTo(0,247);cx.lineTo(W,247);cx.moveTo(0,495);cx.lineTo(W,495);cx.stroke();
  cx.strokeStyle=night?'#3fe0ff':'#f4e6c8';cx.setLineDash([34,26]);cx.lineDashOffset=sc%60;[330,410].forEach(y=>{cx.beginPath();cx.moveTo(0,y);cx.lineTo(W,y);cx.stroke()});cx.setLineDash([]);cx.fillStyle=night?'#1c1832':'#7cbf4f';cx.fillRect(0,497,W,43);
  RD.obs.forEach(supply);const blink=RD.inv>0&&Math.floor(RD.t*12)%2;cx.globalAlpha=blink?.4:1;carSide(cx,CXR,RD.y+22,1.25,RD.crash>0?(1-RD.crash)*Math.PI:0);cx.globalAlpha=1;
  const col=night?'#fff':INK;progressBar(R.from,R.to,prog,col);label(`${Math.max(0,Math.ceil(ROAD_DUR-RD.drive))} s to go   |   dodged ${RD.dodged}   |   crashes ${RD.hits}`,W/2,112,26,undefined,col)}
function progressBar(a,b,prog,col){cx.strokeStyle=col||INK;cx.lineWidth=3;cx.beginPath();cx.moveTo(170,62);cx.lineTo(790,62);cx.stroke();cx.fillStyle='#3f8a3a';cx.fillRect(170,58,620*prog,8);
  cx.font=`700 24px ${HAND}`;cx.fillStyle=col||INK;cx.textAlign='right';cx.fillText(a,158,70);cx.textAlign='left';cx.fillText(b,802,70);cx.fillStyle='#fffaf0';cx.strokeStyle=INK;cx.beginPath();cx.arc(170+620*prog,62,11,0,7);cx.fill();cx.stroke()}

/* ---------- action phases after each helper ---------- */
const FL_DUR=22,FLX=230;let FP=null;
const PHZ={boat:{title:'Row across the rapids!',a:'River bank',b:'Far bank'},glider:{title:'Float over the boulder canyon!',a:'Boulder',b:'Other side'},vine:{title:'Float over the fallen trees!',a:'Logs',b:'Clearing'},
  roof:{title:'Leap across the rooftops!',a:'Gate',b:'Last roof',night:1},kite:{title:'Fly the kite past the neon signs!',a:'Fence',b:'Far street',night:1},bamboo:{title:'Dash through the bamboo grove!',a:'Alley',b:'Grove exit',night:1}};
const GROUND=k=>k==='boat'?440:500;
const BALLOON=k=>k==='glider'||k==='vine';
function startFlappy(kind,done){if(kind==='climb'){startClimb(done);return}if(kind==='ski'){startSki(done);return}if(kind==='dune'){startDune(done);return}if(kind==='sling'){startSling(done);return}
FP={kind,ch:CH,t:0,drive:0,y:250,vy:0,pipes:[],spawn:.8,inv:0,crash:0,passed:0,hits:0,done,started:false,flapLatch:false};scene='flappy';
  show(PHZ[kind].title,'Tap, click, press <b>Space</b> or <b>&uarr;</b> to rise. Let go to sink. Hit an obstacle, and you answer a concept question to carry on.',[['Go!',()=>{close();FP.started=true}]])}
function flap(){if(FP&&FP.started&&!dlgOpen&&!FP.crash){FP.vy=BALLOON(FP.kind)?-270:-360;FP.burn=.35}}
function stepFlappy(dt){if(dlgOpen||!FP.started)return;FP.t+=dt;
  if(FP.crash>0){FP.crash-=dt*1.6;if(FP.crash<=0){FP.crash=0;S.theory.crashes++;conceptQ(FP.ch,'Quick fix','Ouch! Answer to get going again.',()=>{close();FP.y=250;FP.vy=-120;FP.inv=2;FP.pipes=FP.pipes.filter(p=>p.x>FLX+300)})}return}
  if(keys.up&&!FP.flapLatch)flap();FP.flapLatch=!!keys.up;
  FP.vy+=(BALLOON(FP.kind)?620:980)*dt;FP.y+=FP.vy*dt;FP.burn=Math.max(0,(FP.burn||0)-dt);FP.inv=Math.max(0,FP.inv-dt);FP.drive+=dt;const prog=FP.drive/FL_DUR,sp=210+60*prog,gap=200-40*prog,gnd=GROUND(FP.kind);
  if((FP.spawn-=dt)<=0&&prog<.9){FP.pipes.push({x:W+50,c:140+Math.random()*(gnd-300),gap,w:74,seed:Math.random()});FP.spawn=1.55-.35*prog}
  FP.pipes.forEach(p=>{p.x-=sp*dt;if(!p.passed&&p.x+p.w/2<FLX-20){p.passed=true;FP.passed++}});FP.pipes=FP.pipes.filter(p=>p.x>-100);
  const bl=BALLOON(FP.kind),up=bl?54:20,dn=bl?16:16,hw=bl?20:18;const hitPipe=FP.pipes.some(p=>Math.abs(p.x-FLX)<p.w/2+hw&&(FP.y-up<p.c-p.gap/2||FP.y+dn>p.c+p.gap/2));
  if(FP.inv<=0&&(hitPipe||FP.y+dn>gnd+10||FP.y-up<10)){FP.crash=1;FP.hits++}
  if(FP.inv>0){FP.y=clamp(FP.y,40,gnd-10)}
  if(prog>=1){const f=FP;FP=null;scene='forest';addLog(`${PHZ[f.kind].title} passed ${f.passed}, crashed ${f.hits}`);f.done(f)}}
function balloon(withMango){const C2=['#f2c84b','#e8762a','#c4282a','#6b3fa0','#2e6fb8','#f2c84b'];
  // envelope: vertical stripes inside a teardrop
  cx.save();cx.beginPath();cx.moveTo(0,-12);cx.bezierCurveTo(-46,-30,-46,-100,0,-102);cx.bezierCurveTo(46,-100,46,-30,0,-12);cx.closePath();cx.save();cx.clip();
  for(let i=0;i<6;i++){cx.fillStyle=C2[i];cx.beginPath();cx.ellipse(0,-58,48-i*8,52,0,0,7);cx.fill()}cx.fillStyle='#fff3';cx.beginPath();cx.ellipse(-14,-74,10,22,-.3,0,7);cx.fill();cx.restore();
  cx.strokeStyle=INK;cx.lineWidth=2.5;cx.stroke();cx.restore();
  cx.strokeStyle='#5a3a1a';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(-14,-14);cx.lineTo(-18,6);cx.moveTo(14,-14);cx.lineTo(18,6);cx.stroke();
  if(FP.burn>0){cx.fillStyle='#ffb347';cx.beginPath();cx.moveTo(-5,-4);cx.quadraticCurveTo(0,-26-Math.random()*8,5,-4);cx.fill();cx.fillStyle='#fff3b0';cx.beginPath();cx.moveTo(-2,-4);cx.quadraticCurveTo(0,-16,2,-4);cx.fill()}
  if(withMango){if(!sprite(cx,IMG.mango,-10,30,34))npc(cx,'mango',-8,30,26)}hero(cx,withMango?8:-2,34,40);pup(cx,withMango?16:12,14,14,false);
  cx.fillStyle='#a6743f';cx.strokeStyle=INK;cx.lineWidth=2;cx.beginPath();cx.roundRect(-20,6,40,22,3);cx.fill();cx.stroke();cx.strokeStyle='#7a5230';cx.lineWidth=1;for(let x=-16;x<20;x+=6){cx.beginPath();cx.moveTo(x,8);cx.lineTo(x,26);cx.stroke()}cx.beginPath();cx.moveTo(-20,14);cx.lineTo(20,14);cx.stroke()}
function lantern(c,x,y,r){c.fillStyle='#e0402a';c.shadowColor='#ff7a4a';c.shadowBlur=14;c.beginPath();c.ellipse(x,y,r,r*1.15,0,0,7);c.fill();c.shadowBlur=0;c.strokeStyle='#5a1a10';c.lineWidth=1.5;c.stroke();c.fillStyle='#2a1a10';c.fillRect(x-r*.5,y-r*1.2,r,3);c.fillRect(x-r*.5,y+r*1.1,r,3)}
function drawFlappy(){const k=FP.kind,prog=Math.min(1,FP.drive/FL_DUR),sc=FP.t*240,night=PHZ[k].night,gnd=GROUND(k);
  const sky=cx.createLinearGradient(0,0,0,H);
  if(night){sky.addColorStop(0,'#0b0e2a');sky.addColorStop(1,k==='bamboo'?'#18361f':'#3a2456')}else if(k==='vine'){sky.addColorStop(0,'#2f6a2c');sky.addColorStop(1,'#5f9a3c')}else if(k==='glider'){sky.addColorStop(0,'#f2b880');sky.addColorStop(1,'#f6dfb0')}else{sky.addColorStop(0,'#9fd3ea');sky.addColorStop(1,'#dff0e8')}
  cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  if(night&&k!=='bamboo'){cx.fillStyle='#f4ecc8';cx.beginPath();cx.arc(880,190,26,0,7);cx.fill();for(let i=0;i<14;i++){const x=((i*95-sc*.3)%1330+1330)%1330-140;tower(cx,x,gnd,70,90+((i*37)%5)*30,i%2,i*17)}}
  if(k==='bamboo')for(let i=0;i<16;i++){const x=((i*70-sc*.3)%1120+1120)%1120-60;cx.fillStyle='#1f4a26';cx.fillRect(x,0,14,H);cx.fillStyle='#2c5e32';for(let y=40;y<H;y+=70)cx.fillRect(x-2,y,18,4)}
  if(!night&&k!=='vine')for(let i=0;i<14;i++){const x=((i*90-sc*.3)%1260+1260)%1260-150;pine(cx,x,k==='boat'?440:470,1.2+(i%3)*.2,i%2)}
  if(k==='vine')for(let i=0;i<8;i++){const x=((i*150-sc*.3)%1200+1200)%1200-120;cx.fillStyle='#24521f';cx.fillRect(x,0,30,H)}
  if(k==='boat'){cx.fillStyle='#3f8fbf';cx.fillRect(0,440,W,100);cx.strokeStyle='#cfeaf5';cx.lineWidth=2;for(let i=0;i<20;i++){const x=((i*60-sc)%1200+1200)%1200-60;cx.beginPath();cx.arc(x,470+(i%3)*20,10,Math.PI*1.1,Math.PI*1.9);cx.stroke()}}
  if(k==='glider'){cx.fillStyle='#b8865a';cx.beginPath();cx.moveTo(0,H);for(let x=0;x<=W;x+=30)cx.lineTo(x,500+Math.sin((x+sc)/60)*14);cx.lineTo(W,H);cx.fill()}
  if(k==='vine'){cx.fillStyle='#3d7a2f';cx.fillRect(0,500,W,40)}
  if(night){cx.fillStyle=k==='bamboo'?'#1a2a18':'#141228';cx.fillRect(0,500,W,40)}
  FP.pipes.forEach(p=>{const top=p.c-p.gap/2,bot=p.c+p.gap/2,x=p.x-p.w/2;cx.strokeStyle=INK;cx.lineWidth=2.5;
    if(k==='boat'){cx.fillStyle='#7d7a72';cx.beginPath();cx.roundRect(x,bot,p.w,440-bot+20,16);cx.fill();cx.stroke();cx.fillStyle='#6b4423';cx.fillRect(x+p.w/2-8,0,16,top-16);cx.strokeRect(x+p.w/2-8,0,16,top-16);
      cx.fillStyle='#3f8a35';cx.beginPath();cx.ellipse(p.x,top-14,p.w*.62,20,0,0,7);cx.fill();cx.stroke()}
    if(k==='glider'){cx.fillStyle='#a77a52';cx.beginPath();cx.moveTo(x,H);cx.lineTo(x+8,bot+10);cx.lineTo(p.x,bot);cx.lineTo(x+p.w-8,bot+12);cx.lineTo(x+p.w,H);cx.closePath();cx.fill();cx.stroke();
      cx.fillStyle='#8e6440';cx.beginPath();cx.moveTo(x,0);cx.lineTo(x+p.w,0);cx.lineTo(x+p.w-10,top-14);cx.lineTo(p.x,top);cx.lineTo(x+10,top-10);cx.closePath();cx.fill();cx.stroke()}
    if(k==='vine'){cx.fillStyle='#7a5230';cx.fillRect(x+10,bot,p.w-20,H-bot);cx.strokeRect(x+10,bot,p.w-20,H-bot);cx.fillRect(x+10,0,p.w-20,top);cx.strokeRect(x+10,0,p.w-20,top);
      cx.fillStyle='#4f9a3a';cx.beginPath();cx.ellipse(p.x,bot+4,p.w*.7,16,0,0,7);cx.fill();cx.stroke();cx.beginPath();cx.ellipse(p.x,top-4,p.w*.7,16,0,0,7);cx.fill();cx.stroke()}
    if(k==='roof'){cx.fillStyle='#2e2a48';cx.fillRect(x-6,bot,p.w+12,H-bot);cx.strokeRect(x-6,bot,p.w+12,H-bot);cx.fillStyle='#4a2f3f';cx.beginPath();cx.moveTo(x-16,bot+4);cx.lineTo(p.x,bot-18);cx.lineTo(x+p.w+16,bot+4);cx.closePath();cx.fill();cx.stroke();
      cx.fillStyle='#ffd77a';for(let yy=bot+18;yy<H-10;yy+=20)for(let xx=x+4;xx<x+p.w;xx+=18)cx.fillRect(xx,yy,7,8);
      cx.strokeStyle='#ccc';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(p.x,0);cx.lineTo(p.x,top-26);cx.stroke();lantern(cx,p.x,top-12,13);lantern(cx,p.x-24,top-40,9);lantern(cx,p.x+24,top-44,9)}
    if(k==='kite'){[[0,top],[bot,H]].forEach(([y0,y1])=>{const col=(p.seed>.5)!==(y0>0)?'#ff4f9a':'#3fe0ff';cx.fillStyle='#1c1832';cx.fillRect(x,y0,p.w,y1-y0);cx.strokeStyle=col;cx.lineWidth=3;cx.shadowColor=col;cx.shadowBlur=16;cx.strokeRect(x+5,y0+5,p.w-10,y1-y0-10);cx.shadowBlur=0;
      cx.fillStyle=col;cx.font=`700 22px sans-serif`;cx.textAlign='center';const ty=y0>0?y0+34:y1-16;cx.fillText(p.seed>.5?'数':'積',p.x,ty)})}
    if(k==='bamboo'){[[0,top],[bot,H]].forEach(([y0,y1])=>{for(let s=0;s<3;s++){const bx=x+6+s*22;cx.fillStyle=s%2?'#5aa848':'#4b9a3c';cx.fillRect(bx,y0,16,y1-y0);cx.strokeStyle='#1d3a18';cx.lineWidth=1.5;cx.strokeRect(bx,y0,16,y1-y0);for(let yy=y0+20;yy<y1;yy+=42){cx.beginPath();cx.moveTo(bx,yy);cx.lineTo(bx+16,yy);cx.stroke()}}})}});
  const blink=FP.inv>0&&Math.floor(FP.t*12)%2;cx.save();cx.globalAlpha=blink?.45:1;cx.translate(FLX,FP.y);if(!BALLOON(k))cx.scale(1.35,1.35);cx.rotate(BALLOON(k)?(FP.crash>0?(1-FP.crash)*1.2:Math.sin(FP.t*2)*.04):0);cx.rotate(BALLOON(k)?0:FP.crash>0?(1-FP.crash)*2:clamp(FP.vy/900,-.4,.5));
  if(k==='boat'){if(ready(IMG.julia))sprite(cx,IMG.julia,-24,10,36);else npc(cx,'julia',-24,10,40);hero(cx,10,14,54);pup(cx,32,10,20,false);
    cx.fillStyle='#8a5a34';cx.strokeStyle=INK;cx.lineWidth=2.5;cx.beginPath();cx.moveTo(-46,0);cx.lineTo(46,0);cx.lineTo(34,18);cx.lineTo(-34,18);cx.closePath();cx.fill();cx.stroke()}
  if(BALLOON(k)){cx.save();cx.scale(.7,.7);balloon(k==='vine');cx.restore()}
  if(k==='roof'||k==='bamboo'){cx.strokeStyle='#c4282a';cx.lineWidth=4;cx.beginPath();cx.moveTo(-6,-40);cx.quadraticCurveTo(-30,-44-Math.sin(FP.t*12)*6,-52,-36);cx.stroke();hero(cx,0,24,54);pup(cx,24,22,18,false)}
  if(k==='kite'){cx.fillStyle='#c4282a';cx.strokeStyle=INK;cx.lineWidth=2.5;cx.beginPath();cx.moveTo(0,-110);cx.lineTo(34,-70);cx.lineTo(0,-30);cx.lineTo(-34,-70);cx.closePath();cx.fill();cx.stroke();
    cx.strokeStyle='#f4ecc8';cx.beginPath();cx.moveTo(0,-110);cx.lineTo(0,-30);cx.moveTo(-34,-70);cx.lineTo(34,-70);cx.stroke();cx.strokeStyle='#888';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(0,-30);cx.lineTo(0,-46);cx.stroke();hero(cx,0,24,54);pup(cx,24,22,18,false)}
  cx.restore();const col=night||k==='vine'?'#fff':INK;progressBar(PHZ[k].a,PHZ[k].b,prog,col);label(`${Math.max(0,Math.ceil(FL_DUR-FP.drive))} s to go   |   passed ${FP.passed}   |   crashes ${FP.hits}`,W/2,112,26,undefined,col);
  if(!FP.started)return;if(FP.drive<2.5)label('Tap, click, Space or ↑ to rise',W/2,160,26,undefined,col)}

/* ---------- Integration City phase: girder climb (platform climber) ---------- */
const FLR=[{y0:492,s:0,a:0,b:960,dir:-1},{y0:384,s:.035,a:30,b:880,dir:1},{y0:276,s:-.035,a:100,b:920,dir:-1},{y0:168,s:.035,a:80,b:860,dir:1}];
const fy=(i,x)=>FLR[i].y0+FLR[i].s*(x-480);
const LADS=[{f:0,x:800},{f:1,x:160},{f:2,x:780}],DOORX=110,CRANEX=220;let CL=null;
function startClimb(done){CL={p:{x:60,f:0,y:fy(0,60),vy:0,air:false,climb:null,face:1,inv:0},bar:[],spawn:1,t:0,hits:0,done,started:false,ch:CH,win:0};scene='climb';
  show('Climb to the rooftop!',`Reach the green <b>EXIT</b> on the top girder. <b>&larr; &rarr;</b> walk, <b>&uarr; &darr;</b> climb ladders, <b>Space</b> jumps over the rolling &int; drums. On a phone, use the arrows and tap the screen to jump. Three bumps and you answer a concept question.`,[['Go!',()=>{close();CL.started=true}]])}
function cJump(){if(!CL||!CL.started||dlgOpen)return;const p=CL.p;if(!p.air&&!p.climb){p.vy=-420;p.air=true}}
function stepClimb(dt){if(!CL.started||dlgOpen)return;const c=CL,p=c.p;c.t+=dt;p.inv=Math.max(0,p.inv-dt);
  if(c.win){c.win-=dt;if(c.win<=0){const g=CL;CL=null;scene='forest';addLog(`Girder climb: rooftop reached, ${g.hits} bumps`);g.done(g)}return}
  // player
  if(p.climb){const L=p.climb;if(keys.up)p.y-=120*dt;if(keys.down)p.y+=120*dt;
    if(p.y<=fy(L.f+1,L.x)){p.f=L.f+1;p.y=fy(p.f,p.x);p.climb=null}else if(p.y>=fy(L.f,L.x)){p.f=L.f;p.y=fy(p.f,p.x);p.climb=null}}
  else{const F=FLR[p.f];let dx=(keys.right?1:0)-(keys.left?1:0);if(dx)p.face=dx;p.x=clamp(p.x+dx*215*dt,F.a+14,F.b-14);
    if(!p.air){const up=LADS.find(L=>L.f===p.f&&Math.abs(p.x-L.x)<18),dn=LADS.find(L=>L.f+1===p.f&&Math.abs(p.x-L.x)<18);
      if(keys.up&&up){p.climb=up;p.x=up.x;p.y-=2}else if(keys.down&&dn){p.climb=dn;p.x=dn.x;p.f=dn.f;p.y+=2}else p.y=fy(p.f,p.x)}
    else{p.vy+=1300*dt;p.y+=p.vy*dt;const g=fy(p.f,p.x);if(p.y>=g){p.y=g;p.vy=0;p.air=false}}}
  if(p.f===3&&!p.climb&&p.x<DOORX+24){c.win=1;return}
  // drums
  if((c.spawn-=dt)<=0){c.spawn=1.9+Math.random()*.9;c.bar.push({x:CRANEX,f:3,y:fy(3,CRANEX)-14,vy:0,fall:false,r:14,rot:0,sp:150+Math.random()*40})}
  c.bar.forEach(b=>{const F=FLR[b.f];
    if(b.fall){b.vy+=1100*dt;b.y+=b.vy*dt;b.x+=FLR[b.f+1].dir*40*dt;if(b.y>=fy(b.f,b.x)-b.r){b.y=fy(b.f,b.x)-b.r;b.fall=false;b.vy=0}}
    else{b.x+=F.dir*b.sp*dt;b.rot+=F.dir*b.sp*dt/b.r;b.y=fy(b.f,b.x)-b.r;if(b.f>0&&(b.x<F.a-4||b.x>F.b+4)){b.f--;b.fall=true}else if(b.f===0&&b.x<-30)b.dead=true}
    if(!b.dead&&p.inv<=0&&Math.abs(b.x-p.x)<b.r+10&&p.y>b.y-b.r+5&&p.y-50<b.y+b.r){c.hits++;p.inv=1.5;if(!p.climb){p.vy=-220;p.air=true}
      if(c.hits%3===0){S.theory.crashes++;conceptQ(c.ch,'Hard hat check','Three bumps! Answer to get a fresh hard hat.',()=>{close();if(CL)CL.bar=[]})}}});
  c.bar=c.bar.filter(b=>!b.dead)}
function girder(i){const F=FLR[i],y1=fy(i,F.a),y2=fy(i,F.b);cx.save();cx.shadowColor='#ff4f8b';cx.shadowBlur=12;cx.fillStyle='#c2185b';
  cx.beginPath();cx.moveTo(F.a,y1);cx.lineTo(F.b,y2);cx.lineTo(F.b,y2+14);cx.lineTo(F.a,y1+14);cx.closePath();cx.fill();cx.shadowBlur=0;
  cx.strokeStyle='#ff9ec0';cx.lineWidth=1.5;cx.beginPath();for(let x=F.a;x<F.b-20;x+=24){cx.moveTo(x,fy(i,x)+1);cx.lineTo(x+12,fy(i,x+12)+13);cx.lineTo(x+24,fy(i,x+24)+1)}cx.stroke();cx.restore()}
function drawClimb(){if(!CL)return;const c=CL,p=c.p;const sky=cx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#0b0e2a');sky.addColorStop(1,'#2a1f4a');cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  for(let i=0;i<14;i++)tower(cx,i*72-20,H,66,200+((i*53)%5)*50,i%2,i*11);cx.fillStyle='#0b0e2a88';cx.fillRect(0,0,W,H);
  cx.fillStyle='#f4f1d0';cx.shadowColor='#f4f1d0';cx.shadowBlur=18;cx.beginPath();cx.arc(780,80,24,0,7);cx.fill();cx.shadowBlur=0;
  // crane
  cx.strokeStyle='#ffd84f';cx.lineWidth=4;cx.shadowColor='#ffd84f';cx.shadowBlur=8;cx.beginPath();cx.moveTo(30,H);cx.lineTo(30,34);cx.lineTo(420,34);cx.moveTo(30,60);cx.lineTo(420,34);cx.stroke();
  cx.lineWidth=1.5;cx.beginPath();for(let x=30;x<420;x+=26){cx.moveTo(x,34);cx.lineTo(x+13,44);cx.lineTo(x+26,34)}cx.stroke();cx.shadowBlur=0;
  const hy=fy(3,CRANEX)-34+Math.sin(c.t*3)*3;cx.strokeStyle='#ddd';cx.lineWidth=2;cx.beginPath();cx.moveTo(CRANEX,38);cx.lineTo(CRANEX,hy);cx.stroke();cx.strokeStyle='#ffd84f';cx.lineWidth=3;cx.beginPath();cx.arc(CRANEX,hy+6,6,0,Math.PI);cx.stroke();
  // ladders
  LADS.forEach(L=>{const y1=fy(L.f+1,L.x),y2=fy(L.f,L.x);cx.save();cx.strokeStyle='#3fe0ff';cx.shadowColor='#3fe0ff';cx.shadowBlur=8;cx.lineWidth=3;cx.beginPath();cx.moveTo(L.x-12,y1);cx.lineTo(L.x-12,y2);cx.moveTo(L.x+12,y1);cx.lineTo(L.x+12,y2);for(let y=y1+10;y<y2;y+=14){cx.moveTo(L.x-12,y);cx.lineTo(L.x+12,y)}cx.stroke();cx.restore()});
  for(let i=0;i<4;i++)girder(i);
  // exit door + pet
  const dy=fy(3,DOORX);cx.fillStyle='#1a3b2a';cx.fillRect(DOORX-20,dy-62,40,62);cx.save();cx.strokeStyle='#5cff8a';cx.shadowColor='#5cff8a';cx.shadowBlur=12;cx.lineWidth=3;cx.strokeRect(DOORX-20,dy-62,40,62);cx.restore();
  cx.save();cx.shadowColor='#5cff8a';cx.shadowBlur=10;label('EXIT',DOORX,dy-72,20,undefined,'#5cff8a');cx.restore();pup(cx,DOORX-46,dy,24,false);
  // drums
  c.bar.forEach(b=>{cx.save();cx.translate(b.x,b.y);cx.rotate(b.rot);cx.fillStyle='#2b2340';cx.strokeStyle='#ff9a3f';cx.shadowColor='#ff9a3f';cx.shadowBlur=8;cx.lineWidth=3;cx.beginPath();cx.arc(0,0,b.r,0,7);cx.fill();cx.stroke();cx.shadowBlur=0;
    cx.fillStyle='#ffd84f';cx.font=`700 18px serif`;cx.textAlign='center';cx.fillText('∫',0,6);cx.restore()});
  // player
  const blink=p.inv>0&&Math.floor(p.inv*10)%2===0;if(!blink&&!hero(cx,p.x,p.y+2,58,{flip:p.face<0})){cx.fillStyle='#fff';cx.fillRect(p.x-10,p.y-50,20,50)}
  label(`Bumps ${c.hits}`,890,34,22,undefined,'#fff');label('← → walk   ↑ ↓ ladders   Space jump',480,530,18,undefined,'#fff');
  if(c.win){cx.fillStyle=`rgba(255,255,255,${.6-c.win*.5})`;cx.fillRect(0,0,W,H);label('Rooftop reached!',480,270,48,undefined,'#fff')}}

/* ---------- Progression Port phase: slingshot (Angry Birds-style) ---------- */
const SL={x:170,y:410},GR=470;let SG=null;
function startSling(done){const k=CH,blocks=[],targets=[];const base=640+Math.floor(Math.random()*3)*20;
  [[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[1,2],[2,2],[1,3]].forEach(([c,r])=>blocks.push({x:base+c*48,y:GR-(r+1)*44,w:44,h:42,vx:0,vy:0,fall:false,rot:0,vr:0}));
  [[base+70,GR-66],[base+22,GR-150],[base+70,GR-194]].forEach(([x,y],i)=>targets.push({x,y,r:16,hit:false,label:['AP','GP','S\u221e'][i]}));
  SG={blocks,targets,ball:null,shots:4,drag:null,aim:{a:-.35,p:.35},t:0,done,started:false,ch:k,used:0,msg:''};scene='sling';
  show('Slingshot!','Knock down all <b>3 jars</b> (AP, GP, S&infin;). Drag back from the slingshot and let go, or use <b>&larr; &rarr;</b> to aim, <b>&uarr; &darr;</b> for power and <b>Space</b> to fire. You have 4 coconuts. Run out, and a concept question earns you more.',[['Go!',()=>{close();SG.started=true}]])}
function launch(vx,vy){if(!SG||SG.ball||SG.shots<=0||dlgOpen)return;SG.ball={x:SL.x,y:SL.y-40,vx,vy,r:13,life:0};SG.shots--;SG.used++}
const aimVel=()=>{const s=380+SG.aim.p*620;return[Math.cos(SG.aim.a)*s,Math.sin(SG.aim.a)*s]};
function settle(b){return b.y+b.h>=GR}
function stepSling(dt){if(!SG.started||dlgOpen)return;SG.t+=dt;
  if(!SG.ball&&!SG.drag){if(keys.left)SG.aim.a=Math.max(-1.35,SG.aim.a-dt*1.2);if(keys.right)SG.aim.a=Math.min(.1,SG.aim.a+dt*1.2);if(keys.up)SG.aim.p=Math.min(1,SG.aim.p+dt*.7);if(keys.down)SG.aim.p=Math.max(.1,SG.aim.p-dt*.7)}
  const b=SG.ball;if(b){b.life+=dt;b.vy+=900*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.y+b.r>GR){b.y=GR-b.r;b.vy*=-.35;b.vx*=.7}
    SG.blocks.forEach(k=>{if(!k.fall&&b.x+b.r>k.x&&b.x-b.r<k.x+k.w&&b.y+b.r>k.y&&b.y-b.r<k.y+k.h){k.fall=true;k.vx=b.vx*.35;k.vy=-120;k.vr=(Math.random()-.5)*6;knock(k);b.spent=true}});if(b.spent){SG.ball=null;return}
    SG.targets.forEach(t=>{if(!t.hit&&Math.hypot(b.x-t.x,b.y-t.y)<b.r+t.r){t.hit=true}});
    if(b.x>W+40||b.x<-40||b.life>4||(Math.abs(b.vx)<15&&b.y>=GR-b.r-1))SG.ball=null}
  SG.blocks.forEach(k=>{if(k.fall){k.vy+=900*dt;k.x+=k.vx*dt;k.y+=k.vy*dt;k.rot+=k.vr*dt;if(k.y+k.h>GR){k.y=GR-k.h;k.vy*=-.2;k.vx*=.6;k.vr*=.5;if(Math.abs(k.vy)<30){k.vy=0;k.vr=0}}}});
  SG.targets.forEach(t=>{if(!t.hit&&!SG.blocks.some(k=>!k.fall&&Math.abs(k.x+k.w/2-t.x)<k.w/2+4&&Math.abs(k.y-(t.y+t.r*1.15))<8)&&t.y+t.r<GR-2){t.hit=true}});
  if(SG.targets.every(t=>t.hit)){if(!SG.end)SG.end=1.2;SG.end-=dt;if(SG.end<=0){const g=SG;SG=null;scene='forest';addLog(`Slingshot: all jars down using ${g.used} coconuts`);g.done(g)}return}
  if(!SG.ball&&SG.shots<=0){S.theory.crashes++;SG.shots=-1;conceptQ(SG.ch,'Out of coconuts','Answer to get 3 more coconuts.',()=>{close();if(SG)SG.shots=3})}}
function knock(k){SG.blocks.forEach(o=>{if(o!==k&&!o.fall&&o.y<k.y&&o.x<k.x+k.w&&o.x+o.w>k.x){o.fall=true;o.vx=(Math.random()-.5)*80;o.vy=-40;o.vr=(Math.random()-.5)*3}})}
function drawSling(){if(!SG)return;const sky=cx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#8fd3f0');sky.addColorStop(1,'#e8f6f2');cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  cx.fillStyle='#f6d36a';cx.beginPath();cx.arc(820,90,34,0,7);cx.fill();cx.fillStyle='#3d9ac8';cx.fillRect(0,330,W,140);cx.strokeStyle='#d6eef8';cx.lineWidth=2;for(let i=0;i<24;i++){const x=(i*90+SG.t*30)%1000-20;cx.beginPath();cx.arc(x,350+(i%4)*28,10,Math.PI*1.1,Math.PI*1.9);cx.stroke()}
  cx.fillStyle='#ecd29a';cx.fillRect(0,GR,W,H-GR);cx.fillStyle='#d9bd82';for(let i=0;i<40;i++)cx.fillRect((i*53)%W,GR+8+(i*17)%60,4,3);
  palm(cx,60,GR,1.2);palm(cx,900,GR,1.4);
  SG.blocks.forEach(k=>{cx.save();cx.translate(k.x+k.w/2,k.y+k.h/2);cx.rotate(k.rot);cx.fillStyle='#b5874f';cx.strokeStyle=INK;cx.lineWidth=2;cx.fillRect(-k.w/2,-k.h/2,k.w,k.h);cx.strokeRect(-k.w/2,-k.h/2,k.w,k.h);cx.beginPath();cx.moveTo(-k.w/2,-k.h/2);cx.lineTo(k.w/2,k.h/2);cx.moveTo(k.w/2,-k.h/2);cx.lineTo(-k.w/2,k.h/2);cx.stroke();cx.restore()});
  SG.targets.forEach(t=>{if(t.hit){cx.fillStyle='#b5543a88';cx.beginPath();cx.ellipse(t.x,GR-4,18,5,0,0,7);cx.fill();return}cx.fillStyle='#c4683a';cx.strokeStyle=INK;cx.lineWidth=2;cx.beginPath();cx.ellipse(t.x,t.y,t.r,t.r*1.15,0,0,7);cx.fill();cx.stroke();cx.fillStyle='#fff3d6';cx.font=`700 13px ${PH}`;cx.textAlign='center';cx.fillText(t.label,t.x,t.y+5)});
  // slingshot
  cx.strokeStyle='#6b4423';cx.lineWidth=10;cx.lineCap='round';cx.beginPath();cx.moveTo(SL.x,GR);cx.lineTo(SL.x,SL.y);cx.lineTo(SL.x-18,SL.y-50);cx.moveTo(SL.x,SL.y);cx.lineTo(SL.x+18,SL.y-50);cx.stroke();cx.lineCap='butt';
  hero(cx,SL.x-70,GR,90);pup(cx,SL.x-120,GR,30,false);
  let pouch={x:SL.x,y:SL.y-40};if(SG.drag)pouch={x:SG.drag.x,y:SG.drag.y};else if(!SG.ball&&SG.shots>0){const [vx,vy]=aimVel();pouch={x:SL.x-vx*.05,y:SL.y-40-vy*.05}}
  cx.strokeStyle='#3a2410';cx.lineWidth=3;cx.beginPath();cx.moveTo(SL.x-18,SL.y-50);cx.lineTo(pouch.x,pouch.y);cx.lineTo(SL.x+18,SL.y-50);cx.stroke();
  if(!SG.ball&&SG.shots>0){coconut(pouch.x,pouch.y);const [vx,vy]=SG.drag?dragVel():aimVel();let x=SL.x,y=SL.y-40,vvy=vy;cx.fillStyle='#ffffffcc';for(let i=1;i<14;i++){const t=.06;x+=vx*t;vvy+=900*t;y+=vvy*t;if(y>GR)break;cx.beginPath();cx.arc(x,y,3,0,7);cx.fill()}}
  if(SG.ball)coconut(SG.ball.x,SG.ball.y);
  const left=SG.targets.filter(t=>!t.hit).length;label(`Coconuts ${Math.max(0,SG.shots)}   |   jars left ${left}`,W/2,40,28);
  if(SG.end)label('All jars down!',W/2,200,48,undefined,'#c4282a')}
function coconut(x,y){cx.fillStyle='#6b4423';cx.strokeStyle=INK;cx.lineWidth=2;cx.beginPath();cx.arc(x,y,13,0,7);cx.fill();cx.stroke();cx.fillStyle='#3a2410';[[-4,-3],[3,-4],[0,3]].forEach(([a,b])=>{cx.beginPath();cx.arc(x+a,y+b,2,0,7);cx.fill()})}
function palm(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#7a5230';c.lineWidth=7;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(10,-50,4,-100);c.stroke();c.strokeStyle='#3f8a35';c.lineWidth=5;for(let a=-2;a<=2;a++){c.beginPath();c.moveTo(4,-100);c.quadraticCurveTo(4+a*18,-122,4+a*34,-92+Math.abs(a)*6);c.stroke()}c.restore()}
const dragVel=()=>{const dx=SL.x-SG.drag.x,dy=SL.y-40-SG.drag.y,d=Math.min(130,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);return[Math.cos(a)*d*7.6,Math.sin(a)*d*7.6]};

/* ---------- chapter levels: long scrolling path (forest by day, city by night, harbour) ---------- */
let J=null;const LV={},BD={};
const DECOR=[[6,5],[9,10],[11,5],[21,10],[24,5],[27,10],[29,5],[40,5],[43,10],[46,5],[58,10],[59,5],[4,10],[19,5],[39,10],[48,10]];
function blossom(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#0004';g.beginPath();g.ellipse(4,2,18,6,0,0,7);g.fill();g.fillStyle='#5a3a2a';g.fillRect(-3,-22,6,24);
  const P=['#f7a8c8','#f48fb8','#ffd0e2','#f59cc0'];for(let k=0;k<9;k++){const a=k/9*6.28;g.fillStyle=P[k%4];g.beginPath();g.arc(Math.cos(a)*12,-36+Math.sin(a)*9,11,0,7);g.fill()}g.fillStyle='#ffe3ee';g.beginPath();g.arc(-4,-42,7,0,7);g.fill();g.restore()}
function buildForestBG(){return offscreen(FW,H,g=>{const HELP=CHAP.diff.help;seed=42;g.fillStyle='#78b84a';g.fillRect(0,0,FW,H);
  for(let i=0;i<260;i++){g.fillStyle=rnd()<.5?'#6aa840':'#86c457';g.beginPath();g.ellipse(rnd()*FW,rnd()*H,10+rnd()*40,6+rnd()*14,0,0,7);g.fill()}
  g.fillStyle='#8f8576';g.beginPath();g.moveTo(0,0);for(let x=0;x<=FW;x+=40)g.lineTo(x,44+Math.sin(x/90)*12+rnd()*10);g.lineTo(FW,0);g.fill();g.strokeStyle='#6b6255';g.lineWidth=2;for(let x=0;x<FW;x+=70){g.beginPath();g.moveTo(x,6);g.lineTo(x+20,38);g.stroke()}
  const y0=OY+6*T-6,y1=OY+10*T+6;g.fillStyle='#a8743f';g.beginPath();g.moveTo(0,y0);for(let x=0;x<=FW;x+=20)g.lineTo(x,y0+Math.sin(x/70)*8);for(let x=FW;x>=0;x-=20)g.lineTo(x,y1+Math.sin(x/80+1)*8);g.fill();
  g.fillStyle='#bd8a52';g.beginPath();g.moveTo(0,y0+24);for(let x=0;x<=FW;x+=20)g.lineTo(x,y0+24+Math.sin(x/70)*6);for(let x=FW;x>=0;x-=20)g.lineTo(x,y1-24+Math.sin(x/80+1)*6);g.fill();
  for(let i=0;i<220;i++){g.fillStyle='#8a5d32';g.beginPath();g.arc(rnd()*FW,y0+rnd()*(y1-y0),1.5+rnd()*2.5,0,7);g.fill()}
  const rx=HELP[0].ocols[0]*T;const wg=g.createLinearGradient(rx,0,rx+2*T,0);wg.addColorStop(0,'#3d8fc0');wg.addColorStop(.5,'#5fb0d8');wg.addColorStop(1,'#3d8fc0');g.fillStyle=wg;g.fillRect(rx,0,2*T,H);
  g.strokeStyle='#d6eef8';g.lineWidth=2;for(let y=10;y<H;y+=24){g.beginPath();g.moveTo(rx+8,y);g.quadraticCurveTo(rx+T,y-8,rx+2*T-8,y);g.stroke()}
  const trees=[];for(let c=0;c<FCOLS;c++)for(let r=1;r<16;r++){if(r>=5&&r<=10)continue;if(HELP[0].ocols.includes(c))continue;trees.push([c*T+16+(rnd()-.5)*12,r*T+OY+28+(rnd()-.5)*8,1+rnd()*.35])}
  DECOR.forEach(([c,r])=>trees.push([c*T+16,r*T+OY+30,1.05]));trees.sort((a,b)=>a[1]-b[1]).forEach(([x,y,s],i)=>pine(g,x,y,s,i%3===0))})}
const KANJI=['数','学','積','分','茶','店','夜','忍'];
function buildCityBG(){return offscreen(FW,H,g=>{seed=77;const top=OY+5*T,bot=OY+11*T;
  g.fillStyle='#1b1830';g.fillRect(0,0,FW,H);
  // facades along the top
  for(let x=0;x<FW;){const w=70+Math.floor(rnd()*70),roof=8+rnd()*30,cols=['#2e2a48','#3a2f4f','#2a3350','#43293b'];g.fillStyle=cols[Math.floor(rnd()*4)];g.fillRect(x,roof,w,top-roof);
    if(rnd()<.45){g.fillStyle='#4a2f3f';g.beginPath();g.moveTo(x-8,roof+6);g.lineTo(x+w/2,roof-14);g.lineTo(x+w+8,roof+6);g.closePath();g.fill()}
    g.fillStyle='#ffd77a';for(let yy=roof+14;yy<top-40;yy+=18)for(let xx=x+8;xx<x+w-10;xx+=16)if(rnd()<.45)g.fillRect(xx,yy,7,9);
    if(rnd()<.6){const col=rnd()<.5?'#ff4f9a':'#3fe0ff',sx=x+w-26;g.fillStyle='#120f22';g.fillRect(sx,roof+18,20,70);g.strokeStyle=col;g.lineWidth=2;g.shadowColor=col;g.shadowBlur=12;g.strokeRect(sx+2,roof+20,16,66);
      g.fillStyle=col;g.font='700 14px sans-serif';g.textAlign='center';for(let k=0;k<3;k++)g.fillText(KANJI[Math.floor(rnd()*KANJI.length)],sx+10,roof+38+k*20);g.shadowBlur=0}
    g.fillStyle='#b5302a';for(let k=0;k<3;k++)g.fillRect(x+10+k*14,top-24,12,20);x+=w+2}
  // street
  g.fillStyle='#3c394e';g.fillRect(0,top,FW,bot-top);g.fillStyle='#4a4660';for(let r=top+4;r<bot;r+=16)for(let x=(r/16%2)*14;x<FW;x+=28){g.beginPath();g.roundRect(x,r,24,12,4);g.fill()}
  g.fillStyle='#5a5672';g.fillRect(0,OY+6*T+8,FW,4*T-16);g.strokeStyle='#6c6888';g.lineWidth=1;for(let x=0;x<FW;x+=48){g.beginPath();g.moveTo(x,OY+6*T+8);g.lineTo(x,OY+10*T-8);g.stroke()}
  // lower rooftops with lit windows and blossoms
  for(let x=0;x<FW;x+=96){g.fillStyle=['#2a2540','#30284a','#262f46'][(x/96)%3];g.fillRect(x,bot,94,H-bot);g.fillStyle='#4a2f3f';g.fillRect(x-4,bot,102,10);g.fillStyle='#ffd77a';for(let yy=bot+24;yy<H;yy+=22)for(let xx=x+10;xx<x+86;xx+=18)if(rnd()<.5)g.fillRect(xx,yy,8,9)}
  for(let x=40;x<FW;x+=150+rnd()*80)blossom(g,x,bot+60+rnd()*60,1.3);
  // lantern string along the top of the street
  g.strokeStyle='#222';g.lineWidth=1.5;g.beginPath();for(let x=0;x<=FW;x+=8)g.lineTo(x,top+6+Math.sin(x/32)*6);g.stroke();for(let x=16;x<FW;x+=64)lantern(g,x,top+20+Math.sin(x/32)*6,9);
  DECOR.forEach(([c,r])=>{if(r===5)blossom(g,c*T+16,r*T+OY+30,1.1);else{g.fillStyle='#8c8aa0';g.fillRect(c*T+8,r*T+OY+4,16,24);g.fillStyle='#ffd77a';g.fillRect(c*T+11,r*T+OY+8,10,8);g.fillStyle='#6c6a80';g.beginPath();g.moveTo(c*T+2,r*T+OY+6);g.lineTo(c*T+16,r*T+OY-6);g.lineTo(c*T+30,r*T+OY+6);g.fill()}})})}
function buildBackdrop(theme){return offscreen(W,H,g=>{if(theme==='port'){portBackdrop(g);return}if(theme==='snow'){snowBackdrop(g);return}if(theme==='desert'){desertBackdrop(g);return}
  if(theme==='city'){const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#0b0e2a');sky.addColorStop(.6,'#3a2456');sky.addColorStop(1,'#1b1830');g.fillStyle=sky;g.fillRect(0,0,W,H);
    g.fillStyle='#f4ecc8';g.beginPath();g.arc(760,90,40,0,7);g.fill();seed=5;for(let i=0;i<14;i++)tower(g,i*72-20,330,66,110+rnd()*150,i%2,i*13);
    g.fillStyle='#120f22';[[180,330,60,190]].forEach(([x,b,w,h])=>{for(let k=0;k<4;k++){g.fillRect(x-k*0,b-h+k*45,w,40);g.beginPath();g.moveTo(x-22,b-h+k*45+4);g.lineTo(x+w/2,b-h+k*45-16);g.lineTo(x+w+22,b-h+k*45+4);g.fill()}});
    [[120,200,'#ff4f9a'],[420,180,'#3fe0ff'],[620,210,'#ff4f9a'],[860,190,'#3fe0ff']].forEach(([x,y,c])=>{g.strokeStyle=c;g.lineWidth=3;g.shadowColor=c;g.shadowBlur=18;g.strokeRect(x,y,30,90);g.fillStyle=c;g.font='700 18px sans-serif';g.textAlign='center';g.fillText(KANJI[(x/7|0)%KANJI.length],x+15,y+30);g.fillText(KANJI[(y/3|0)%KANJI.length],x+15,y+62);g.shadowBlur=0});
    g.fillStyle='#3c394e';g.fillRect(0,330,W,210);g.fillStyle='#4a4660';for(let r=336;r<H;r+=18)for(let x=(r/18%2)*16;x<W;x+=32){g.beginPath();g.roundRect(x,r,28,14,4);g.fill()}
    g.strokeStyle='#222';g.lineWidth=1.5;g.beginPath();for(let x=0;x<=W;x+=8)g.lineTo(x,40+Math.sin(x/60)*14);g.stroke();for(let x=30;x<W;x+=80)lantern(g,x,62+Math.sin(x/60)*14,14);
    blossom(g,60,470,2.4);blossom(g,900,480,2.6);return}
  const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#9fd3ea');sky.addColorStop(.6,'#dff0e0');sky.addColorStop(1,'#cfe6c0');g.fillStyle=sky;g.fillRect(0,0,W,H);
  g.fillStyle='#8f8576';g.beginPath();g.moveTo(0,230);[[120,120],[260,190],[380,90],[520,180],[650,110],[800,170],[960,120]].forEach(([x,y])=>g.lineTo(x,y));g.lineTo(960,300);g.lineTo(0,300);g.fill();
  g.fillStyle='#78b84a';g.fillRect(0,290,W,250);seed=9;for(let i=0;i<26;i++)pine(g,rnd()*W,300+rnd()*30,1.3+rnd()*.5,i%2);
  g.fillStyle='#b98250';g.beginPath();g.ellipse(480,500,520,90,0,0,7);g.fill();for(let i=0;i<8;i++)pine(g,i<4?40+i*60:700+i*40,470+rnd()*40,2,i%2)})}
function buildPortBG(){return offscreen(FW,H,g=>{seed=91;const top=OY+5*T,bot=OY+11*T;
  const sea=g.createLinearGradient(0,0,0,top);sea.addColorStop(0,'#2a86ad');sea.addColorStop(1,'#4fb4cf');g.fillStyle=sea;g.fillRect(0,0,FW,top);
  g.strokeStyle='#d6eef8';g.lineWidth=2;for(let i=0;i<120;i++){const x=rnd()*FW,y=10+rnd()*(top-40);g.beginPath();g.arc(x,y,8,Math.PI*1.1,Math.PI*1.9);g.stroke()}
  for(let x=120;x<FW;x+=380+rnd()*200){g.fillStyle='#8a5a34';g.beginPath();g.moveTo(x-40,70);g.lineTo(x+40,70);g.lineTo(x+28,92);g.lineTo(x-28,92);g.closePath();g.fill();g.strokeStyle='#222';g.lineWidth=2;g.stroke();
    g.beginPath();g.moveTo(x,70);g.lineTo(x,20);g.stroke();g.fillStyle='#fffaf0';g.beginPath();g.moveTo(x+2,22);g.lineTo(x+30,64);g.lineTo(x+2,64);g.closePath();g.fill();g.stroke()}
  g.fillStyle='#9c7a4f';g.fillRect(0,top-14,FW,14);for(let x=0;x<FW;x+=40){g.fillStyle='#7a5a36';g.fillRect(x,top-14,6,26)}
  g.fillStyle='#e9d29c';g.fillRect(0,top,FW,bot-top);g.fillStyle='#c8a46a';for(let x=0;x<FW;x+=34){g.fillRect(x,OY+6*T+6,30,4*T-12)}g.fillStyle='#b8925a';for(let x=0;x<FW;x+=34)g.fillRect(x,OY+6*T+6,3,4*T-12);
  g.fillStyle='#f0dcae';g.fillRect(0,bot,FW,H-bot);for(let i=0;i<200;i++){g.fillStyle=rnd()<.5?'#e2c78f':'#f7e6c0';g.beginPath();g.arc(rnd()*FW,bot+rnd()*(H-bot),2+rnd()*3,0,7);g.fill()}
  for(let x=60;x<FW;x+=170+rnd()*90)palm(g,x,bot+90+rnd()*60,1.1);
  for(let x=300;x<FW;x+=520){g.fillStyle='#d9b77a';g.fillRect(x,bot+30,70,44);g.strokeStyle='#222';g.lineWidth=2;g.strokeRect(x,bot+30,70,44);g.fillStyle='#c4482f';g.beginPath();g.moveTo(x-8,bot+32);g.lineTo(x+35,bot+6);g.lineTo(x+78,bot+32);g.closePath();g.fill();g.stroke()}
  DECOR.forEach(([c,r])=>{if(r===5){g.fillStyle='#8a5a34';g.beginPath();g.ellipse(c*T+16,r*T+OY+22,12,14,0,0,7);g.fill();g.strokeStyle='#222';g.stroke();g.strokeStyle='#5e3a1e';g.beginPath();g.moveTo(c*T+5,r*T+OY+16);g.lineTo(c*T+27,r*T+OY+16);g.moveTo(c*T+5,r*T+OY+28);g.lineTo(c*T+27,r*T+OY+28);g.stroke()}
    else{g.strokeStyle='#c9b89a';g.lineWidth=3;g.beginPath();g.arc(c*T+16,r*T+OY+18,10,0,7);g.stroke();g.fillStyle='#e8e2d0';g.beginPath();g.arc(c*T+16,r*T+OY+18,4,0,7);g.fill()}})})}
function portBackdrop(g){const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#8fd3f0');sky.addColorStop(1,'#e8f6f2');g.fillStyle=sky;g.fillRect(0,0,W,H);g.fillStyle='#f6d36a';g.beginPath();g.arc(780,90,40,0,7);g.fill();
  g.fillStyle='#3d9ac8';g.fillRect(0,250,W,120);g.strokeStyle='#d6eef8';g.lineWidth=2;for(let i=0;i<30;i++){g.beginPath();g.arc((i*67)%W,270+(i%4)*24,10,Math.PI*1.1,Math.PI*1.9);g.stroke()}
  g.fillStyle='#9c7a4f';g.fillRect(380,300,420,18);for(let x=390;x<800;x+=50)g.fillRect(x,300,8,70);g.fillStyle='#ecd29a';g.fillRect(0,360,W,180);palm(g,80,470,2.2);palm(g,890,480,2.4)}
/* level camera: zoomed in so the drawings stay readable */
const ZM=1.7,VW=W/ZM,VH=H/ZM,LVS=()=>Math.min(3,DPR*ZM);
const levelBG=()=>{const th=C().theme;if(LV[th])return LV[th];for(const k in LV)delete LV[k];OS=LVS();const b={city:buildCityBG,port:buildPortBG,snow:buildSnowBG,desert:buildDesertBG}[th]||buildForestBG;LV[th]=b();OS=0;return LV[th]};
const backdrop=()=>BD[C().theme]||(BD[C().theme]=buildBackdrop(C().theme));
function blocked(c,r){if(c<0||c>=FCOLS||r<5||r>10||c===0||c===FCOLS-1)return true;if(DECOR.some(([a,b])=>a===c&&b===r))return true;
  const HP=C().help;for(let i=0;i<3;i++)if(HP[i].ocols.includes(c)&&!J.cleared[i])return true;return false}
const startCol=i=>i===0?2:C().help[i-1].ocols[1]+2;
function enterLevel(ch,mode,from){close();CH=ch;const need=mode==='rescue'?weak(ch):null;const cleared=C().help.map((h,i)=>need?!need.includes(i):i<from);
  const first=cleared.indexOf(false);const col=startCol(first<0?3:first);J={ch,mode,cleared,p:{x:Math.min(col,GUIDE_COL-2)+.5,y:7.5},trail:[],t:0,cam:0,face:1};J.cam=clamp(J.p.x*T-VW/2,0,FW-VW);J.camY=camYFor();scene='forest';
  addLog(mode==='rescue'?`Rescue mission started in ${C().name}`:`Entered ${C().name} at step ${from+1}`)}
function near(){const p=J.p,list=C().help.map((h,i)=>({x:h.col,i})).concat([{x:GUIDE_COL,i:'g'}]);return list.find(n=>Math.hypot(n.x+.5-p.x,7.5-p.y)<1.7)}
function stepForest(dt){J.t+=dt;if(dlgOpen){J.moving=false;return}let dx=(keys.right?1:0)-(keys.left?1:0),dy=(keys.down?1:0)-(keys.up?1:0);J.moving=!!(dx||dy);
  if(J.moving){const l=Math.hypot(dx,dy),v=3.6*dt;dx=dx/l*v;dy=dy/l*v;if(dx)J.face=dx>0?1:-1;const p=J.p,h=.28;
    const free=(x,y)=>![[x-h,y-h],[x+h,y-h],[x-h,y+h],[x+h,y+h]].some(([a,b])=>blocked(Math.floor(a),Math.floor(b)));
    if(free(p.x+dx,p.y))p.x+=dx;if(free(p.x,p.y+dy))p.y+=dy;J.trail.push({x:p.x,y:p.y});if(J.trail.length>60)J.trail.shift()}
  J.cam+=(clamp(J.p.x*T-VW/2,0,FW-VW)-J.cam)*Math.min(1,dt*6);J.camY+=(camYFor()-J.camY)*Math.min(1,dt*4)}
function camYFor(){return clamp(J.p.y*T+OY-VH*.58,0,H-VH)}
function stageNPC(key,nx,ny,h){
  if(key==='julia'&&ready(IMG.julia)&&C().theme==='forest'){sprite(cx,IMG.julia,nx,ny-6,h*.78);cx.fillStyle='#8a5a34';cx.strokeStyle=INK;cx.lineWidth=2.5;cx.beginPath();cx.moveTo(nx-40,ny-14);cx.lineTo(nx+40,ny-14);cx.lineTo(nx+30,ny+4);cx.lineTo(nx-30,ny+4);cx.closePath();cx.fill();cx.stroke();cx.strokeStyle='#5e3a1e';cx.beginPath();cx.moveTo(nx-34,ny-6);cx.lineTo(nx+34,ny-6);cx.stroke();return}
  if((key==='guide'||key==='bond')&&ready(IMG[key])){sprite(cx,IMG[key],nx+4,ny-8,h*.78);const city=C().theme==='city';cx.fillStyle=city?'#3a2f4f':'#7a5230';cx.strokeStyle=INK;cx.lineWidth=2;cx.fillRect(nx-26,ny-14,6,20);cx.fillRect(nx+20,ny-14,6,20);cx.strokeRect(nx-26,ny-14,6,20);cx.strokeRect(nx+20,ny-14,6,20);
    cx.fillStyle=city?'#120f22':'#b5895a';cx.beginPath();cx.roundRect(nx-34,ny-30,68,22,4);cx.fill();cx.stroke();if(city){cx.shadowColor='#3fe0ff';cx.shadowBlur=10}cx.font=`700 13px ${FELL}`;cx.fillStyle=city?'#3fe0ff':'#3a2410';cx.textAlign='center';cx.fillText('EXIT →',nx,ny-15);cx.shadowBlur=0;return}
  if(IMG[key]&&ready(IMG[key])){if(HALF[key]){sprite(cx,IMG[key],nx,ny-6,h*.8);hipProp(nx,ny)}
    else sprite(cx,IMG[key],nx,ny+2,h*1.15);return}
  npc(cx,key,nx,ny,h)}
/* something in front of half-body drawings, matched to the area */
function hipProp(nx,ny){const th=C().theme;cx.strokeStyle=INK;cx.lineWidth=2.5;
  if(th==='port'){[[-31,-20,31,22],[0,-20,31,22]].forEach(([dx,dy,w,h2])=>{cx.fillStyle='#b5874f';cx.fillRect(nx+dx,ny+dy,w,h2);cx.strokeRect(nx+dx,ny+dy,w,h2);cx.beginPath();cx.moveTo(nx+dx,ny+dy);cx.lineTo(nx+dx+w,ny+dy+h2);cx.moveTo(nx+dx+w,ny+dy);cx.lineTo(nx+dx,ny+dy+h2);cx.stroke()});return}
  if(th==='snow'){cx.fillStyle='#f4f8fb';cx.beginPath();cx.ellipse(nx,ny-6,34,16,0,Math.PI,0);cx.lineTo(nx+34,ny-2);cx.lineTo(nx-34,ny-2);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#cfe1ec';cx.beginPath();cx.ellipse(nx+10,ny-10,12,5,0,0,7);cx.fill();return}
  cx.fillStyle='#8f897c';cx.beginPath();cx.ellipse(nx,ny-6,30,14,0,0,7);cx.fill();cx.stroke();cx.fillStyle='#a9a395';cx.beginPath();cx.ellipse(nx-8,ny-11,14,6,0,0,7);cx.fill()}
function drawObstacle(h,i){const x=h.ocols[0]*T,ww=2*T,y0=5*T+OY,hh=6*T,clr=J.cleared[i];cx.strokeStyle=INK;cx.lineWidth=2.5;if(C().theme==='snow'){drawSnowObstacle(h,x,ww,y0,hh,clr);return}if(C().theme==='desert'){drawDesertObstacle(h,x,ww,y0,hh,clr);return}
  if(h.ob==='river'&&clr){cx.fillStyle='#a77b4f';cx.lineWidth=1.5;for(let y=y0+20;y<y0+hh-10;y+=14){cx.beginPath();cx.rect(x-6,y,ww+12,11);cx.fill();cx.stroke()}}
  if(h.ob==='rock'&&!clr){cx.fillStyle='#9a958a';cx.beginPath();cx.ellipse(x+ww/2,y0+hh/2,ww*.85,hh/2+6,0,0,7);cx.fill();cx.stroke();cx.fillStyle='#b9b4a8';cx.beginPath();cx.ellipse(x+ww/2-10,y0+hh/2-30,ww*.4,40,0,0,7);cx.fill()}
  if(h.ob==='logs'&&!clr){for(let k=0;k<4;k++){cx.save();cx.translate(x+ww/2,y0+26+k*46);cx.rotate(k%2?.35:-.3);cx.fillStyle='#8a5a34';cx.beginPath();cx.rect(-48,-12,96,24);cx.fill();cx.stroke();cx.fillStyle='#d7b07a';cx.beginPath();cx.ellipse(48,0,6,12,0,0,7);cx.fill();cx.stroke();cx.restore()}}
  if(h.ob==='gate'){cx.fillStyle='#c4282a';cx.fillRect(x+2,y0-30,12,hh+30);cx.strokeRect(x+2,y0-30,12,hh+30);cx.fillRect(x+ww-14,y0-30,12,hh+30);cx.strokeRect(x+ww-14,y0-30,12,hh+30);
    cx.fillStyle='#222';cx.fillRect(x-14,y0-44,ww+28,12);cx.fillStyle='#c4282a';cx.fillRect(x-8,y0-30,ww+16,9);cx.strokeRect(x-8,y0-30,ww+16,9);
    if(!clr){cx.strokeStyle='#d8c08a';cx.lineWidth=6;for(let k=0;k<5;k++){const yy=y0+20+k*36;cx.beginPath();cx.moveTo(x+8,yy);cx.quadraticCurveTo(x+ww/2,yy+12,x+ww-8,yy);cx.stroke();cx.fillStyle='#fffaf0';cx.fillRect(x+ww/2-4,yy+6,8,14)}}}
  if(h.ob==='fence'){if(!clr){for(let k=0;k<5;k++){const bx=x+4+k*12;cx.fillStyle=k%2?'#5aa848':'#4b9a3c';cx.fillRect(bx,y0,10,hh);cx.strokeStyle='#1d3a18';cx.lineWidth=1.5;cx.strokeRect(bx,y0,10,hh);for(let yy=y0+18;yy<y0+hh;yy+=40){cx.beginPath();cx.moveTo(bx,yy);cx.lineTo(bx+10,yy);cx.stroke()}}
      cx.fillStyle='#8a6a3a';cx.fillRect(x,y0+40,ww,6);cx.fillRect(x,y0+hh-50,ww,6)}else{cx.fillStyle='#4b9a3c';for(let k=0;k<5;k++)cx.fillRect(x+4+k*12,y0+hh-8,10,8)}}
  if(h.ob==='net'&&!clr){cx.strokeStyle='#6b5a3a';cx.lineWidth=2;for(let k=0;k<=8;k++){cx.beginPath();cx.moveTo(x,y0+k*hh/8);cx.lineTo(x+ww,y0+k*hh/8);cx.stroke()}for(let k=0;k<=4;k++){cx.beginPath();cx.moveTo(x+k*ww/4,y0);cx.lineTo(x+k*ww/4,y0+hh);cx.stroke()}cx.fillStyle='#e0402a';for(let k=0;k<4;k++){cx.beginPath();cx.arc(x+ww/2,y0+20+k*50,7,0,7);cx.fill()}}
  if(h.ob==='barrels'&&!clr){for(let k=0;k<6;k++){const bx=x+(k%2)*32,by=y0+6+Math.floor(k/2)*62;cx.fillStyle='#9a6a3a';cx.strokeStyle=INK;cx.lineWidth=2;cx.beginPath();cx.ellipse(bx+15,by+28,15,28,0,0,7);cx.fill();cx.stroke();cx.strokeStyle='#5e3a1e';cx.beginPath();cx.moveTo(bx+1,by+16);cx.lineTo(bx+29,by+16);cx.moveTo(bx+1,by+40);cx.lineTo(bx+29,by+40);cx.stroke()}}
  if(h.ob==='anchor'&&!clr){cx.strokeStyle='#4a4a52';cx.lineWidth=9;cx.lineCap='round';cx.beginPath();cx.moveTo(x+ww/2,y0+10);cx.lineTo(x+ww/2,y0+hh-20);cx.moveTo(x+6,y0+40);cx.lineTo(x+ww-6,y0+40);cx.stroke();cx.beginPath();cx.arc(x+ww/2,y0+hh-60,ww/2-4,.2,Math.PI-.2);cx.stroke();cx.lineCap='butt';cx.lineWidth=3;cx.beginPath();cx.arc(x+ww/2,y0+4,9,0,7);cx.stroke()}
  if(h.ob==='crates'&&!clr){for(let k=0;k<6;k++){const cx0=x+(k%2)*30,cy0=y0+8+Math.floor(k/2)*62;cx.fillStyle='#a8743f';cx.fillRect(cx0,cy0,32,56);cx.strokeStyle=INK;cx.lineWidth=2;cx.strokeRect(cx0,cy0,32,56);cx.beginPath();cx.moveTo(cx0,cy0);cx.lineTo(cx0+32,cy0+56);cx.stroke();cx.fillStyle='#c4282a';cx.font='700 12px sans-serif';cx.textAlign='center';cx.fillText('箱',cx0+16,cy0+20)}}}
function drawForest(){const city=C().theme==='city';const bg=levelBG(),k=bg.width/FW;cx.drawImage(bg,J.cam*k,J.camY*k,VW*k,VH*k,0,0,W,H);cx.save();cx.scale(ZM,ZM);cx.translate(-J.cam,-J.camY);
  C().help.forEach((h,i)=>{drawObstacle(h,i);const nx=h.col*T+16,ny=7*T+OY+30;stageNPC(h.key==='mangoPort'&&J.cleared[i]?'mangoPortThumbs':h.key,nx,ny,56);
    if(!J.cleared[i]){cx.fillStyle='#fffaf0';cx.strokeStyle=INK;cx.lineWidth=2;cx.beginPath();cx.arc(nx,ny-76,11,0,7);cx.fill();cx.stroke();label('!',nx,ny-68,22,undefined,'#c4482f')}
    cx.font=`13px ${PH}`;cx.fillStyle='#fff';cx.textAlign='center';cx.strokeStyle='#000a';cx.lineWidth=3;cx.lineJoin='round';cx.strokeText(LOOK[h.key].name,nx,ny+16);cx.fillText(LOOK[h.key].name,nx,ny+16)});
  const gx=GUIDE_COL*T+16,gy=7*T+OY+30;stageNPC(G(),gx,gy,58);cx.font=`13px ${PH}`;cx.fillStyle='#fff';cx.strokeStyle='#0008';cx.lineWidth=3;cx.strokeText(GN(),gx,gy+16);cx.fillText(GN(),gx,gy+16);
  cx.fillStyle=city?'#2a2346':'#f4efe3';cx.strokeStyle=INK;cx.lineWidth=2.5;cx.beginPath();cx.ellipse(gx+10,gy-130,34,17,0,0,7);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(gx-36,gy-150);cx.lineTo(gx+56,gy-150);cx.moveTo(gx+10,gy-150);cx.lineTo(gx+10,gy-146);cx.moveTo(gx+42,gy-130);cx.lineTo(gx+70,gy-136);cx.stroke();
  const tr=J.trail[Math.max(0,J.trail.length-22)]||J.p;if(!S.away||J.mode==='rescue')pup(cx,tr.x*T,tr.y*T+OY+16,32,S.food<1,{flip:J.face<0});
  if(city){const lg=cx.createRadialGradient(J.p.x*T,J.p.y*T+OY,10,J.p.x*T,J.p.y*T+OY,120);lg.addColorStop(0,'#ffe9a833');lg.addColorStop(1,'#0000');cx.fillStyle=lg;cx.fillRect(J.p.x*T-130,J.p.y*T+OY-130,260,260)}
  hero(cx,J.p.x*T,J.p.y*T+OY+16,66,{flip:J.face<0,rot:J.moving?Math.sin(J.t*14)*.04:0});
  const n=near();if(n&&!dlgOpen)label(matchMedia('(pointer:coarse)').matches?'tap Talk':'press E to talk',J.p.x*T,J.p.y*T+OY-74,15,undefined,'#fff');
  cx.restore();cx.fillStyle=city?'#000a':'#0006';cx.fillRect(0,0,W,40);label(J.mode==='rescue'?'Rescue mission: redo your weak steps':C().name,W/2,30,28,undefined,'#fff');
  const done=J.cleared.filter(Boolean).length;cx.font=`18px ${PH}`;cx.fillStyle='#fff';cx.textAlign='right';cx.fillText(`obstacles cleared ${done}/3`,W-14,27)}
const MADE={river:'Across the river!',rock:'Over the boulder!',logs:'Through the fallen trees!',gate:'Past the gate!',fence:'Through the bamboo fence!',crates:'Through the last alley!',net:'The nets are up!',barrels:'The barrels are cleared!',anchor:'The anchor is free!',snowdrift:'The snowdrift is cleared!',icewall:'The ice wall has melted!',crevasse:'The bridge is across the crevasse!',cactus:'The cacti have parted!',quicksand:'Planks across the quicksand!',pillar:'The pillar has rolled away!'};
function interact(){if(scene!=='forest'||dlgOpen)return;const n=near();if(!n)return;
  if(n.i==='g'){setCast(G());
    if(!J.cleared.every(Boolean)){chat(G(),[['N','Clear every obstacle on the way first. Look for the people with a <b>!</b> above them.']],close);return}
    if(J.mode==='rescue'){S.away=false;S.food=3;S.warned=false;addLog(`Rescue complete: ${S.pet} is back with 3 days of food`);save();chat(G(),[['N',`You did it! ${esc(S.pet)} is back and wagging. Here are <b>3 days of food</b> to keep going.`]],()=>{close();scene='map'});return}
    if(J.mode==='practice'){chat(G(),[['N','Great practice. Back to the map!']],()=>{close();scene='map'});return}
    chat(G(),[['N',C().end+' You already worked through my question on the way, so here is a <b>new one of the same kind</b>: different numbers, same steps. Hints are on.'],['P','Ready.']],()=>heliTest(true,()=>win(CH),true));return}
  const i=n.i,h=C().help[i];if(J.cleared[i]){setCast(h.key);chat(h.key,[['N','The way is open. Keep going!']],close);return}
  setCast(h.key);chat(h.key,[[h.talk[0][0],card(i)+h.talk[0][1]]].concat(h.talk.slice(1)),()=>ask(LOOK[h.key].name,h.warm,false,()=>ask(LOOK[h.key].name,stepQ(i),false,()=>
    chat(h.key,[['N',h.go]],()=>{close();startFlappy(h.phase,()=>{J.cleared[i]=true;J.p.x=h.ocols[1]+2.5;J.p.y=7.5;J.trail=[];J.cam=clamp(J.p.x*T-VW/2,0,FW-VW);J.camY=camYFor();addLog(`${C().name}: cleared obstacle ${i+1}`);
      show('Made it!',MADE[h.ob]+(i<2?' Keep going: the next helper is further along.':` ${GN()} is waiting at the end.`),[['Continue',close]])})}))))}

/* ---------- guide, helicopter test, win ---------- */
function heliTest(retry,onPass,alt){let i=0;const ch=CH;ALT=!!alt;const next=()=>{if(i>=CHAP[ch].steps.length){ALT=false;onPass();return}const k=i;
  ask(GN(),stepQ(k),!retry,ok=>{if(!retry&&S.st[ch][k].heli===null){S.st[ch][k].heli=ok?'pass':'fail';save()}
    if(ok){i++;next()}else{ALT=false;addLog(`${CHAP[ch].name}: helicopter check failed at step ${k+1}`);chat(G(),[['N',`No helicopter yet. Step ${k+1} needs work, so we go on foot. The people here will explain the steps, and you start right at the part you need.`]],()=>enterLevel(ch,'normal',k))}})};next()}
function gate(ch){CH=ch;setCast(G());
  if(S.away){chat(G(),[['N',`You cannot enter without ${esc(S.pet)}. Go home first: someone is waiting there to help you bring ${esc(S.pet)} back.`]],close);return}
  useQ(ch);
  if(S.done[ch]){chat(G(),[['N',`Welcome back! ${C().name} is already yours. Every visit I have a <b>new question</b> for you. Want to practise?`]],()=>show(GN(),'Pick one:',[['A brand-new helicopter question',()=>heliTest(true,()=>chat(G(),[['N','Sharp as ever! Come back any time for another new one.']],close))],['Walk the level',()=>enterLevel(ch,'practice',0)],['Leave',close]]));return}
  const choose=()=>show(GN(),'What will it be?',[['Take the helicopter (full question)',()=>heliTest(false,()=>win(ch))],[C().walk,()=>enterLevel(ch,'normal',0)],['Leave',close]]);
  chat(G(),C().gate(C().qtxt),()=>expressAsk(GN(),'Before we start: <b>do you have the express key?</b>',()=>{addLog(`Express key used at ${C().name}`);save();chat(G(),[['N','Express key accepted. Developer pass, straight through!']],()=>win(ch))},choose))}
/* developer express key: skips a gate or a road journey */
const EXPRESS_KEY='12/';
function expressAsk(who,prompt,ok,no){show(who,prompt,[['Yes',()=>{show(who,'Type the express key:',[]);const r=document.createElement('div');r.className='row';r.innerHTML='<input aria-label="Express key" placeholder="express key" autocomplete="off"><button>Enter</button>';$('opts').appendChild(r);
  const inp=r.querySelector('input'),b=r.querySelector('button'),go=()=>{if(inp.value.trim()===EXPRESS_KEY)ok();else{const fb=$('fb');fb.className='fb no';fb.textContent='That key does not work.';setTimeout(()=>expressAsk(who,prompt,ok,no),900)}};
  b.onclick=go;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};inp.focus()}],['No',no]])}
function win(ch){CH=ch;const first=!S.done[ch];S.done[ch]=true;if(first){if(C().store)S.pend[C().store]=7;else{S.food=Math.max(0,S.food)+7;S.warned=false}addLog(`Cleared ${C().name}`)}save();car.d=NODE_D[C().place];car.near=C().place;S.mapD=car.d;close();
  celebrate(ch,first,()=>{setCast(G());chat(G(),[['N',first?`Into the helicopter! You cleared <b>${C().name}</b>. You earned <b>7 days of food</b> for ${esc(S.pet)}${C().store?': collect it at the Store, just along the route.':', delivered straight to the basket. More islands are coming soon!'}`:'Nice practice run. Off you go!']],close)})}

/* ---------- hunger ---------- */
function toast(t){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>e.hidden=true,4000)}
function hunger(dt){if(!S.char||S.away||['char','pet','intro'].includes(scene))return;S.food-=dt*rate();
  if(S.food<1&&!S.warned){S.warned=true;toast(`Woof woof, I'm hungry! (${S.pet})`);addLog(`${S.pet} is hungry: under 1 day of food`);HUNG=false}
  if(S.food<1&&S.food>0&&!S.away&&!HUNG&&scene==='map'&&!dlgOpen)hungryCard();
  if(S.food<=0){S.food=0;S.away=true;{const rc=rescueCh();addLog(`${S.pet} ran out of food and went home. Teacher notified. Weak steps in ${CHAP[rc].name}: ${weak(rc).map(i=>i+1).join(', ')}`)}save();
    RD=null;FP=null;CL=null;SG=null;SK=null;DU=null;if(scene!=='forest'||J.mode!=='rescue')scene='map';close();show('Oh no!',`${esc(S.pet)} ran out of food and went home to recover. Your teacher has been notified. Travel back to Home Harbour: a guide is on the way to help you bring ${esc(S.pet)} back.`,[['OK',close]])}}
function hud(){$('hud').hidden=!S.char||['char','pet','intro'].includes(scene);$('petName').textContent=S.pet+(S.away?' (at home)':'');const f=Math.max(0,S.food);
  $('meterFill').style.width=Math.min(100,f/7*100)+'%';$('meter').classList.toggle('low',f<1);$('foodTxt').textContent=f.toFixed(1)+' days of food';$('demoBtn').textContent='Test time (2h = 1 day): '+(S.demo?'on':'off');$('demoBtn').setAttribute('aria-pressed',S.demo)}

/* ---------- character select, splash, pet ---------- */
const PRICE={rissa:5};
const drawPick=b=>{const c=b.querySelector('canvas').getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,540,810);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';sprite(c,IMG[b.dataset.c],270,800,780)};
document.querySelectorAll('.sticky.locked').forEach(b=>b.onclick=()=>{b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');toast('Locked: this character unlocks in a later chapter')});
const film=$('film'),stepFilm=d=>film.scrollBy({left:d*film.querySelector('.frame').offsetWidth*1.08,behavior:'smooth'});$('reelPrev').onclick=()=>stepFilm(-1);$('reelNext').onclick=()=>stepFilm(1);
document.querySelectorAll('.pick').forEach(b=>{drawPick(b);IMG[b.dataset.c].addEventListener('load',()=>drawPick(b));b.onclick=()=>pickChar(b)});refreshChars();
$('charBtn').onclick=()=>{close();refreshChars();scene='char'};$('charBack').onclick=()=>{scene='map'};
let spT=null;
function splash(c){const sp=$('splash'),im=$('spImg');sp.className='splash '+c;im.src=IMG[c].src;$('spName').textContent=c==='leeho'?'LEE HO':'RISSA';
  $('spQuote').textContent=c==='leeho'?'“Let’s Maths, Actually.”':'“Let’s pull the all‑nighter.”';
  [im,$('spName'),$('spQuote')].forEach(e=>{e.style.animation='none';void e.offsetWidth;e.style.animation=''});sp.hidden=false;clearTimeout(spT);spT=setTimeout(endSplash,2900)}
function endSplash(){clearTimeout(spT);if($('splash').hidden)return;$('splash').hidden=true;if(S.started){scene='map';toast(`${heroName()} is now playing as ${S.char==='rissa'?'Rissa':'Lee Ho'}.`)}else scene='pet'}
$('splash').onclick=endSplash;$('petBack').onclick=()=>{scene='char'};
const drawDogPrev=()=>{const c=$('dogPrev').getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,600,360);sprite(c,IMG.dog,300,350,330)};drawDogPrev();IMG.dog.addEventListener('load',drawDogPrev);
$('petNext').onclick=()=>{S.player=($('nameIn').value.trim()||'').slice(0,20);S.started=true;S.pet=($('petIn').value.trim()||'Biscuit').slice(0,14);S.food=3;S.last=Date.now();
  addLog(`${S.player||'Student'} started as ${S.char==='rissa'?'Rissa':'Lee Ho'} with ${S.pet}`);save();startIntro()};

/* ---------- Pascal Peaks: snowy level, backdrop and obstacles ---------- */
function snowPine(c,x,y,s){pine(c,x,y,s,false);c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#f4f8fb';[[-11,-14,22],[-8,-30,16],[-5,-44,10]].forEach(([a,b,w])=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(0,b-9,a+w,b);c.quadraticCurveTo(0,b-3,a,b);c.fill()});c.restore()}
function buildSnowBG(){return offscreen(FW,H,g=>{seed=63;g.fillStyle='#e9f1f6';g.fillRect(0,0,FW,H);
  for(let i=0;i<260;i++){g.fillStyle=rnd()<.5?'#dbe7ef':'#f6fafc';g.beginPath();g.ellipse(rnd()*FW,rnd()*H,10+rnd()*44,5+rnd()*12,0,0,7);g.fill()}
  g.fillStyle='#8d98a6';g.beginPath();g.moveTo(0,0);for(let x=0;x<=FW;x+=40)g.lineTo(x,48+Math.sin(x/90)*14+rnd()*10);g.lineTo(FW,0);g.fill();g.fillStyle='#f4f8fb';for(let x=0;x<FW;x+=60){g.beginPath();g.moveTo(x,0);g.lineTo(x+30,22+rnd()*8);g.lineTo(x+60,0);g.fill()}
  const y0=OY+6*T-6,y1=OY+10*T+6;g.fillStyle='#c9d7e1';g.beginPath();g.moveTo(0,y0);for(let x=0;x<=FW;x+=20)g.lineTo(x,y0+Math.sin(x/70)*8);for(let x=FW;x>=0;x-=20)g.lineTo(x,y1+Math.sin(x/80+1)*8);g.fill();
  g.fillStyle='#dbe5ec';g.beginPath();g.moveTo(0,y0+24);for(let x=0;x<=FW;x+=20)g.lineTo(x,y0+24+Math.sin(x/70)*6);for(let x=FW;x>=0;x-=20)g.lineTo(x,y1-24+Math.sin(x/80+1)*6);g.fill();
  g.strokeStyle='#b4c4d1';g.lineWidth=2;for(let x=10;x<FW;x+=34){const yy=y0+40+Math.sin(x/50)*20+rnd()*40;g.beginPath();g.ellipse(x,yy,4,2.5,.4,0,7);g.stroke();g.beginPath();g.ellipse(x+14,yy+8,4,2.5,.4,0,7);g.stroke()}
  const trees=[];for(let c=0;c<FCOLS;c++)for(let r=1;r<16;r++){if(r>=5&&r<=10)continue;trees.push([c*T+16+(rnd()-.5)*12,r*T+OY+28+(rnd()-.5)*8,1+rnd()*.35])}
  DECOR.forEach(([c,r])=>trees.push([c*T+16,r*T+OY+30,1.05]));trees.sort((a,b)=>a[1]-b[1]).forEach(([x,y,s])=>snowPine(g,x,y,s))})}
function snowBackdrop(g){const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#9cc7e6');sky.addColorStop(.6,'#e6f1f8');sky.addColorStop(1,'#f4f8fb');g.fillStyle=sky;g.fillRect(0,0,W,H);
  [[0,300,[[120,110],[260,190],[400,70],[540,170],[680,90],[820,160],[960,100]],'#8d98a6'],[0,340,[[90,200],[230,240],[360,170],[520,250],[700,180],[880,230],[960,210]],'#a9b6c3']].forEach(([x0,base,pk,col])=>{g.fillStyle=col;g.beginPath();g.moveTo(0,base);pk.forEach(([x,y])=>g.lineTo(x,y));g.lineTo(960,base);g.closePath();g.fill();
    g.fillStyle='#f4f8fb';pk.forEach(([x,y])=>{g.beginPath();g.moveTo(x-26,y+30);g.lineTo(x,y);g.lineTo(x+26,y+30);g.quadraticCurveTo(x,y+20,x-26,y+30);g.fill()})});
  g.fillStyle='#eef4f8';g.fillRect(0,330,W,210);seed=13;for(let i=0;i<22;i++)snowPine(g,rnd()*W,345+rnd()*30,1.2+rnd()*.5);for(let i=0;i<6;i++)snowPine(g,i<3?40+i*70:740+i*40,480+rnd()*40,2);
  g.fillStyle='#fff';for(let i=0;i<120;i++){g.beginPath();g.arc(rnd()*W,rnd()*H,1+rnd()*2.2,0,7);g.fill()}}
function drawSnowObstacle(h,x,ww,y0,hh,clr){cx.strokeStyle=INK;cx.lineWidth=2.5;
  if(h.ob==='snowdrift'&&!clr){cx.fillStyle='#f6fafc';cx.beginPath();cx.moveTo(x-14,y0+hh);for(let k=0;k<=6;k++)cx.quadraticCurveTo(x+ww+16,y0+hh-k*hh/6-hh/12,x-14+(k%2)*10,y0+hh-(k+1)*hh/6);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#d6e4ee';for(let k=0;k<5;k++){cx.beginPath();cx.ellipse(x+ww/2,y0+20+k*40,ww/2-4,6,0,0,7);cx.fill()}}
  if(h.ob==='icewall'&&!clr){for(let k=0;k<12;k++){const bx=x+(k%2)*ww/2,by=y0+Math.floor(k/2)*hh/6;cx.fillStyle=k%3?'#bfe3f5':'#a6d6ee';cx.fillRect(bx,by,ww/2,hh/6);cx.strokeStyle='#5e8fb0';cx.lineWidth=1.5;cx.strokeRect(bx,by,ww/2,hh/6);cx.strokeStyle='#ffffffaa';cx.beginPath();cx.moveTo(bx+4,by+4);cx.lineTo(bx+12,by+4);cx.stroke()}}
  if(h.ob==='crevasse'){cx.fillStyle='#24384a';cx.beginPath();cx.moveTo(x+ww*.3,y0-20);for(let y=y0;y<=y0+hh+20;y+=18)cx.lineTo(x+ww*(.15+((y/18)%2)*.25),y);for(let y=y0+hh+20;y>=y0-20;y-=18)cx.lineTo(x+ww*(.6+((y/18)%2)*.25),y);cx.closePath();cx.fill();cx.stroke();
    if(clr){cx.fillStyle='#a77b4f';cx.lineWidth=1.5;for(let y=y0+20;y<y0+hh-10;y+=14){cx.beginPath();cx.rect(x-6,y,ww+12,11);cx.fill();cx.stroke()}}}}
/* ---------- Pascal Peaks mini-game: downhill dodge (like the road run, on the slope) ---------- */
const SKY0=190,SK_DUR=22;let SK=null;
const SKO={pine:{w:46,h:70},rock:{w:50,h:30},snowman:{w:38,h:56},flag:{w:20,h:48}};
function startSki(done){SK={x:480,tx:null,dist:0,t:0,drive:0,obs:[],spawn:1.2,crash:0,inv:0,dodged:0,hits:0,done,started:false,ch:CH,trail:[]};scene='ski';
  show('Ski down the mountain!',`Reach the lodge at the bottom. Steer with <b>&larr; &rarr;</b> (or tap where you want to go) and dodge the trees, rocks and snowmen. It speeds up near the end! Crash and you answer a concept question to get back on your skis.`,[['Go!',()=>{close();SK.started=true}]])}
function stepSki(dt){const s=SK;if(!s.started||dlgOpen)return;s.t+=dt;
  if(s.crash>0){s.crash-=dt*1.4;if(s.crash<=0){s.crash=0;S.theory.crashes++;conceptQ(s.ch,'Wipe-out!','You tumbled into the snow! Answer to get back on your skis.',()=>{close();s.inv=1.8;s.obs=s.obs.filter(o=>o.y-s.dist>SKY0+260)})}return}
  s.inv=Math.max(0,s.inv-dt);s.drive+=dt;const prog=Math.min(1,s.drive/SK_DUR),sp=230+170*prog;s.dist+=sp*dt;
  const dx=(keys.right?1:0)-(keys.left?1:0);if(dx){s.tx=null;s.x+=dx*380*dt}else if(s.tx!=null){const d=s.tx-s.x;s.x+=Math.sign(d)*Math.min(Math.abs(d),380*dt)}s.x=clamp(s.x,150,810);
  s.trail.push([s.x,s.dist]);if(s.trail.length>60)s.trail.shift();
  if((s.spawn-=dt)<=0&&prog<.93){const n=Math.random()<.35+.35*prog?2:1,gap=Math.floor(Math.random()*5),used=[];
    for(let k=0;k<n;k++){let lane;do{lane=Math.floor(Math.random()*5)}while(lane===gap||used.includes(lane));used.push(lane);
      const types=['pine','pine','rock','snowman','flag'];s.obs.push({type:types[Math.floor(Math.random()*types.length)],x:190+lane*145+(Math.random()-.5)*40,y:s.dist+H+60+k*30})}
    s.spawn=.62-.26*prog+Math.random()*.22}
  s.obs.forEach(o=>{const sy=o.y-s.dist;if(!o.passed&&sy<SKY0-30){o.passed=true;s.dodged++}
    if(!o.hit&&s.inv<=0&&Math.abs(o.x-s.x)<SKO[o.type].w/2+14&&Math.abs(sy-SKY0)<20){o.hit=true;s.crash=1;s.hits++}});
  s.obs=s.obs.filter(o=>o.y-s.dist>-120&&!o.hit);
  if(prog>=1){const g=SK;SK=null;scene='forest';addLog(`Ski run: dodged ${g.dodged}, ${g.hits} wipe-outs`);g.done(g)}}
function skiObs(o,sy){const x=o.x;cx.strokeStyle=INK;cx.lineWidth=2.5;
  if(o.type==='pine'){snowPine(cx,x,sy+10,1.6);return}
  if(o.type==='rock'){cx.fillStyle='#8f9aa5';cx.beginPath();cx.moveTo(x-26,sy+8);cx.quadraticCurveTo(x-24,sy-20,x-4,sy-22);cx.quadraticCurveTo(x+22,sy-24,x+26,sy+8);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#f4f8fb';cx.beginPath();cx.ellipse(x-2,sy-18,14,5,0,0,7);cx.fill();return}
  if(o.type==='snowman'){[[0,0,18],[0,-26,13]].forEach(([a,b,r])=>{cx.fillStyle='#fbfdff';cx.beginPath();cx.arc(x+a,sy+b,r,0,7);cx.fill();cx.stroke()});cx.fillStyle=INK;cx.beginPath();cx.arc(x-4,sy-29,1.8,0,7);cx.arc(x+4,sy-29,1.8,0,7);cx.fill();cx.fillStyle='#e8762a';cx.beginPath();cx.moveTo(x,sy-25);cx.lineTo(x+10,sy-23);cx.lineTo(x,sy-21);cx.fill();cx.fillStyle='#c4282a';cx.fillRect(x-12,sy-16,24,5);return}
  cx.fillStyle='#555';cx.fillRect(x-2,sy-46,4,48);cx.fillStyle='#c4282a';cx.beginPath();cx.moveTo(x+2,sy-46);cx.lineTo(x+22,sy-38);cx.lineTo(x+2,sy-30);cx.fill()}
function drawSki(){const s=SK,prog=Math.min(1,s.drive/SK_DUR);const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f4f8fb');g.addColorStop(1,'#dbe8f1');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  cx.strokeStyle='#c7d8e4';cx.lineWidth=2;for(let i=0;i<14;i++){const y=((i*60-s.dist)%840+840)%840-60;cx.beginPath();cx.moveTo(120,y);cx.quadraticCurveTo(480,y+30,840,y);cx.stroke()}
  for(let i=0;i<9;i++){const y=((i*90-s.dist*0.999)%810+810)%810-60;snowPine(cx,40+(i%3)*28,y,1.4);snowPine(cx,W-40-(i%3)*28,y+45,1.4)}
  cx.strokeStyle='#b9cad6';cx.lineWidth=3;[-7,7].forEach(o=>{cx.beginPath();s.trail.forEach(([x,d],i)=>{const y=SKY0+4-(s.dist-d);i?cx.lineTo(x+o,y):cx.moveTo(x+o,y)});cx.stroke()});
  s.obs.slice().sort((a,b)=>a.y-b.y).forEach(o=>{const sy=o.y-s.dist;if(sy<H+80)skiObs(o,sy)});
  const blink=s.inv>0&&Math.floor(s.inv*10)%2===0,lean=((keys.right?1:0)-(keys.left?1:0))*.15;
  if(!blink){cx.save();cx.translate(s.x,SKY0);if(s.crash>0)cx.rotate((1-s.crash)*Math.PI*2);else cx.rotate(lean);cx.strokeStyle='#c4282a';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(-22,4);cx.lineTo(26,10);cx.moveTo(-26,-4);cx.lineTo(22,2);cx.stroke();cx.lineCap='butt';
    if(!hero(cx,0,2,96)){cx.fillStyle='#444';cx.fillRect(-10,-70,20,70)}cx.restore()}
  pup(cx,s.x-48,SKY0-34,30,false);
  if(s.crash>0)label('Wipe-out!',s.x,SKY0-110,34,undefined,'#c4282a');
  cx.fillStyle='#ffffffcc';cx.fillRect(0,0,W,84);progressBar('Summit','Lodge',prog,INK);
  label(`${Math.max(0,Math.ceil(SK_DUR-s.drive))} s to go   |   dodged ${s.dodged}   |   wipe-outs ${s.hits}`,W/2,34,22,undefined,INK)}
/* rescue: when the pet runs out of food, the guide of the area the student found hardest
   visits home with a question they have never seen; copybook examples help if they get stuck */
function rescueVisit(){const rc=rescueCh();CH=rc;const q=newQ(rc);Object.assign(CHAP[rc],{qtxt:q.qtxt,steps:q.steps,res:q.res,svg:q.svg,fig:null});setCast(G());addLog(`Rescue visit: ${GN()} came from ${C().name} with a new question`);
  chat(G(),[['N',`I heard ${esc(S.pet)} is resting at home, too hungry to travel. I came all the way from <b>${C().name}</b>, because that is where you found things hardest.`],
    ['N',`Here is a question you have <b>never seen before</b>. Solve it step by step and ${esc(S.pet)} gets <b>3 days of food</b>. If you get stuck, I will show you a similar one worked out in my copybook.`],['P','Okay. For '+esc(S.pet)+'.']],
    ()=>heliTest(true,()=>{S.away=false;S.food=3;S.warned=false;addLog(`Rescue complete: ${S.pet} is back with 3 days of food`);save();CAST=null;
      show(S.pet,`<div class="petcard"><img alt="${esc(S.pet)} happy and wagging" src="${IMG.dogLove.src}"></div>Woof woof! ${esc(S.pet)} is back on four paws with <b>3 days of food</b>. Keep revising to keep the bowl full!`,[['Back to the map',close]])}))}
/* the pet's own pictures: hungry when revision is overdue, happy when food is won */
let HUNG=false;
function hungryCard(){HUNG=true;CAST=null;show(S.pet,`<div class="petcard"><img alt="${S.pet} looking hungry next to the food bowl" src="${IMG.dogHungry.src}"></div>Woof... my bowl is almost empty (${Math.max(0,S.food).toFixed(1)} days left). Clear an area so we can eat!`,[['Let&rsquo;s revise',close]])}
/* ---------- Quadratic Desert: level, backdrop, obstacles ---------- */
function cactus(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#4f8a3a';c.strokeStyle=INK;c.lineWidth=2/s;
  c.beginPath();c.roundRect(-6,-46,12,46,6);c.fill();c.stroke();c.beginPath();c.roundRect(-18,-32,8,18,4);c.fill();c.stroke();c.beginPath();c.roundRect(10,-38,8,20,4);c.fill();c.stroke();
  c.fillStyle='#4f8a3a';c.fillRect(-12,-18,8,5);c.fillRect(5,-22,8,5);c.restore()}
function buildDesertBG(){return offscreen(FW,H,g=>{seed=88;g.fillStyle='#f0d08a';g.fillRect(0,0,FW,H);
  for(let i=0;i<220;i++){g.fillStyle=rnd()<.5?'#e6bf72':'#f7dc9a';g.beginPath();g.ellipse(rnd()*FW,rnd()*H,14+rnd()*50,4+rnd()*10,0,0,7);g.fill()}
  g.strokeStyle='#d9ac5c';g.lineWidth=1.5;for(let i=0;i<120;i++){const x=rnd()*FW,y=rnd()*H;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+20,y-5,x+40,y);g.stroke()}
  g.fillStyle='#d9a64a';g.beginPath();g.moveTo(0,0);for(let x=0;x<=FW;x+=60)g.lineTo(x,40+Math.sin(x/120)*16+rnd()*6);g.lineTo(FW,0);g.fill();
  const y0=OY+6*T-6,y1=OY+10*T+6;g.fillStyle='#e2b86a';g.beginPath();g.moveTo(0,y0);for(let x=0;x<=FW;x+=20)g.lineTo(x,y0+Math.sin(x/70)*7);for(let x=FW;x>=0;x-=20)g.lineTo(x,y1+Math.sin(x/80+1)*7);g.fill();
  g.strokeStyle='#c99a4c';g.lineWidth=2;for(let x=10;x<FW;x+=36){const yy=y0+40+Math.sin(x/50)*20+rnd()*40;g.beginPath();g.ellipse(x,yy,4,2.5,.4,0,7);g.stroke();g.beginPath();g.ellipse(x+14,yy+8,4,2.5,.4,0,7);g.stroke()}
  const deco=[];for(let c=0;c<FCOLS;c++)for(let r=1;r<16;r++){if(r>=5&&r<=10)continue;if(rnd()<.45)deco.push([c*T+16+(rnd()-.5)*12,r*T+OY+28+(rnd()-.5)*8,rnd()])}
  DECOR.forEach(([c,r])=>deco.push([c*T+16,r*T+OY+30,.1]));deco.sort((a,b)=>a[1]-b[1]).forEach(([x,y,k])=>{if(k<.55)cactus(g,x,y,.8+k*.6);else{g.fillStyle='#b58a52';g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.ellipse(x,y-6,14,9,0,0,7);g.fill();g.stroke()}})})}
function desertBackdrop(g){const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#f5a24a');sky.addColorStop(.55,'#fbd890');sky.addColorStop(1,'#f7e0a8');g.fillStyle=sky;g.fillRect(0,0,W,H);
  g.fillStyle='#fff3c0';g.beginPath();g.arc(760,120,52,0,7);g.fill();
  [[640,330,120],[790,330,80],[880,330,55]].forEach(([x,y,h])=>{g.fillStyle='#d9a64a';g.beginPath();g.moveTo(x-h,y);g.lineTo(x,y-h);g.lineTo(x+h,y);g.closePath();g.fill();g.fillStyle='#b9832e';g.beginPath();g.moveTo(x,y-h);g.lineTo(x+h,y);g.lineTo(x+h*.25,y);g.closePath();g.fill()});
  [[0,330,'#e8b865'],[0,380,'#e2ac55'],[0,440,'#d99d45']].forEach(([x,y,col],i)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let xx=0;xx<=W;xx+=20)g.lineTo(xx,y+Math.sin(xx/140+i*2)*22);g.lineTo(W,H);g.closePath();g.fill()});
  seed=5;for(let i=0;i<7;i++)cactus(g,40+rnd()*880,470+rnd()*50,1.4+rnd()*.6)}
function drawDesertObstacle(h,x,ww,y0,hh,clr){cx.strokeStyle=INK;cx.lineWidth=2.5;
  if(h.ob==='cactus'&&!clr)for(let k=0;k<6;k++)cactus(cx,x+(k%2)*ww/2+16,y0+30+k*32,1.1);
  if(h.ob==='quicksand'){cx.fillStyle='#b98a45';cx.beginPath();cx.ellipse(x+ww/2,y0+hh/2,ww/2+14,hh/2,0,0,7);cx.fill();cx.stroke();cx.strokeStyle='#8a6230';cx.lineWidth=2;for(let k=1;k<4;k++){cx.beginPath();cx.ellipse(x+ww/2,y0+hh/2,(ww/2+14)*k/4,hh/2*k/4,0,0,7);cx.stroke()}
    if(clr){cx.fillStyle='#a77b4f';cx.strokeStyle=INK;cx.lineWidth=1.5;for(let y=y0+16;y<y0+hh-10;y+=14){cx.beginPath();cx.rect(x-10,y,ww+20,11);cx.fill();cx.stroke()}}}
  if(h.ob==='pillar'&&!clr){cx.fillStyle='#e8d8b0';cx.beginPath();cx.roundRect(x+6,y0-6,ww-12,hh+12,10);cx.fill();cx.stroke();cx.strokeStyle='#b8a070';cx.lineWidth=2;for(let k=1;k<4;k++){cx.beginPath();cx.moveTo(x+6+k*(ww-12)/4,y0);cx.lineTo(x+6+k*(ww-12)/4,y0+hh);cx.stroke()}}}
/* ---------- Quadratic Desert mini-game: dune runner (jump over cacti, rocks and scorpions) ---------- */
const DU_DUR=22,DGR=440,DUX=210;let DU=null;
const DUO={cactus:{w:30,h:62},rock:{w:42,h:28},scorpion:{w:40,h:20},weed:{w:34,h:34}};
function startDune(done){DU={y:DGR,vy:0,air:false,t:0,drive:0,obs:[],spawn:1.3,crash:0,inv:0,jumped:0,hits:0,done,started:false,ch:CH,scroll:0};scene='dune';
  show('Sandboard the dunes!',`Race to the oasis. <b>Tap</b>, click, <b>Space</b> or <b>&uarr;</b> to jump over cacti, rocks, scorpions and tumbleweeds. It speeds up near the end! Crash and you answer a concept question.`,[['Go!',()=>{close();DU.started=true}]])}
function duJump(){if(DU&&DU.started&&!dlgOpen&&!DU.crash&&!DU.air){DU.vy=-660;DU.air=true}}
function stepDune(dt){const d=DU;if(!d.started||dlgOpen)return;d.t+=dt;
  if(d.crash>0){d.crash-=dt*1.4;if(d.crash<=0){d.crash=0;S.theory.crashes++;conceptQ(d.ch,'Sand in your boots!','You tumbled off your board! Answer to get going again.',()=>{close();d.inv=1.6;d.obs=d.obs.filter(o=>o.x>DUX+300)})}return}
  d.inv=Math.max(0,d.inv-dt);d.drive+=dt;const prog=Math.min(1,d.drive/DU_DUR),sp=330+200*prog;d.scroll+=sp*dt;
  if(d.air){d.vy+=1700*dt;d.y+=d.vy*dt;if(d.y>=DGR){d.y=DGR;d.vy=0;d.air=false}}
  if((d.spawn-=dt)<=0&&prog<.92){const type=pick(['cactus','cactus','rock','scorpion','weed']);d.obs.push({type,x:W+40,extra:type==='weed'?120:0,rot:0});if(Math.random()<.2+.25*prog)d.obs.push({type:'rock',x:W+40+DUO[type].w+30,extra:0,rot:0});d.spawn=1.05-.38*prog+Math.random()*.4}
  d.obs.forEach(o=>{o.x-=(sp+o.extra)*dt;o.rot-=(sp+o.extra)*dt/17;const b=DUO[o.type];if(!o.passed&&o.x<DUX-30){o.passed=true;d.jumped++}
    if(!o.hit&&d.inv<=0&&Math.abs(o.x-DUX)<b.w/2+12&&d.y>DGR-b.h+6){o.hit=true;d.crash=1;d.hits++}});
  d.obs=d.obs.filter(o=>o.x>-80&&!o.hit);
  if(prog>=1){const g=DU;DU=null;scene='forest';addLog(`Dune run: jumped ${g.jumped}, ${g.hits} tumbles`);g.done(g)}}
function drawDune(){const d=DU,prog=Math.min(1,d.drive/DU_DUR);desertBackdropFast();
  const sc=d.scroll;cx.fillStyle='#e2ac55';cx.beginPath();cx.moveTo(0,H);for(let x=0;x<=W;x+=16)cx.lineTo(x,DGR+4+Math.sin((x+sc*.6)/90)*6);cx.lineTo(W,H);cx.closePath();cx.fill();
  cx.strokeStyle='#c99a4c';cx.lineWidth=2;for(let i=0;i<12;i++){const x=((i*90-sc)%1080+1080)%1080-60;cx.beginPath();cx.moveTo(x,DGR+30);cx.quadraticCurveTo(x+20,DGR+24,x+40,DGR+30);cx.stroke()}
  d.obs.forEach(o=>{const x=o.x;cx.strokeStyle=INK;cx.lineWidth=2.5;
    if(o.type==='cactus')cactus(cx,x,DGR+4,1.35);
    else if(o.type==='rock'){cx.fillStyle='#a8844e';cx.beginPath();cx.moveTo(x-22,DGR+4);cx.quadraticCurveTo(x-20,DGR-26,x,DGR-28);cx.quadraticCurveTo(x+22,DGR-26,x+22,DGR+4);cx.closePath();cx.fill();cx.stroke()}
    else if(o.type==='scorpion'){cx.fillStyle='#6b3a1a';cx.beginPath();cx.ellipse(x,DGR-6,18,8,0,0,7);cx.fill();cx.stroke();cx.lineWidth=4;cx.strokeStyle='#6b3a1a';cx.beginPath();cx.moveTo(x+14,DGR-8);cx.quadraticCurveTo(x+30,DGR-30,x+16,DGR-28);cx.stroke();cx.lineWidth=2;for(let k=-1;k<=1;k++){cx.beginPath();cx.moveTo(x+k*8,DGR-4);cx.lineTo(x+k*8-6,DGR+4);cx.stroke()}}
    else{cx.save();cx.translate(x,DGR-17);cx.rotate(o.rot);cx.strokeStyle='#8a6a3a';cx.lineWidth=2;for(let k=0;k<7;k++){cx.beginPath();cx.arc(0,0,17-k*2,k,k+4.5);cx.stroke()}cx.restore()}});
  const blink=d.inv>0&&Math.floor(d.inv*10)%2===0;
  if(!blink){cx.save();cx.translate(DUX,d.y);if(d.crash>0)cx.rotate((1-d.crash)*Math.PI*2);else cx.rotate(d.air?-.12:Math.sin(d.t*14)*.03);
    cx.fillStyle='#e8762a';cx.strokeStyle=INK;cx.lineWidth=2;cx.beginPath();cx.roundRect(-30,-2,60,9,5);cx.fill();cx.stroke();if(!hero(cx,0,-1,86)){cx.fillStyle='#444';cx.fillRect(-10,-70,20,70)}cx.restore()}
  pup(cx,DUX-60,DGR+4-Math.abs(Math.sin(d.t*10))*10,30,false);
  if(d.crash>0)label('Oof!',DUX,DGR-110,34,undefined,'#c4282a');
  progressBar('Dunes','Oasis',prog,INK);label(`${Math.max(0,Math.ceil(DU_DUR-d.drive))} s to go   |   jumped ${d.jumped}   |   tumbles ${d.hits}`,W/2,34,22,undefined,INK)}
let DBF=null;function desertBackdropFast(){if(!DBF||DBF.width!==Math.round(W*DPR))DBF=offscreen(W,H,desertBackdrop);cx.drawImage(DBF,0,0,W,H)}
/* ---------- end-of-area celebration ---------- */
let PT=null;
const PCOL={desert:['#c0702a','#f7d78a'],snow:['#2e6fb8','#d6ecf8'],forest:['#2f6b2a','#9fd36b'],city:['#2a1f4a','#c07bff'],port:['#1e5a8a','#7fd0f0']};
function celebrate(ch,first,then){const c=CHAP[ch];seed=Date.now()%997;PT={t:0,ch,first,conf:Array.from({length:120},()=>({x:rnd()*W,y:-rnd()*H,vy:60+rnd()*120,vx:rnd()*60-30,r:rnd()*6,c:['#f2c84b','#e8762a','#c4282a','#6b3fa0','#2e6fb8','#5cff8a'][rnd()*6|0],s:3+rnd()*4}))};
  scene='party';CAST=null;const slips=S.st[ch].some(s=>s.wrong>0||s.heli==='fail');
  setTimeout(()=>{if(scene!=='party')return;show(heroName(),slips?'Ya, next time I&rsquo;ll be better.':'Yes! Cleared it on the first try!',[['Continue &#9656;',()=>{close();PT=null;scene='map';then()}]])},first?3300:1500)}
function drawParty(dt){const p=PT;p.t+=dt;const th=CHAP[p.ch].theme,[c0,c1]=PCOL[th]||PCOL.forest;
  const bg=cx.createRadialGradient(400,300,40,400,300,620);bg.addColorStop(0,c1);bg.addColorStop(1,c0);cx.fillStyle=bg;cx.fillRect(0,0,W,H);
  cx.save();cx.translate(400,330);cx.rotate(p.t*.25);cx.fillStyle='#ffffff18';for(let i=0;i<16;i++){cx.rotate(Math.PI/8);cx.beginPath();cx.moveTo(0,0);cx.lineTo(900,-70);cx.lineTo(900,70);cx.closePath();cx.fill()}cx.restore();
  const b=Math.abs(Math.sin(p.t*5))*34;cx.fillStyle='#0004';cx.beginPath();cx.ellipse(380,500,110-b,14,0,0,7);cx.fill();
  if(!hero(cx,380,500-b,400,{rot:Math.sin(p.t*5)*.05})){cx.fillStyle='#fff';cx.fillRect(340,140-b,80,380)}
  const d=Math.abs(Math.sin(p.t*6+1))*50;pup(cx,590,500-d,90,false,{flip:Math.sin(p.t*2)>0});
  p.conf.forEach(q=>{q.y+=q.vy*dt;q.x+=q.vx*dt+Math.sin(p.t*3+q.r)*.6;if(q.y>H+10){q.y=-10;q.x=Math.random()*W}cx.save();cx.translate(q.x,q.y);cx.rotate(p.t*4+q.r);cx.fillStyle=q.c;cx.fillRect(-q.s/2,-q.s,q.s,q.s*2);cx.restore()});
  const k=Math.min(1,p.t*2.5);cx.save();cx.translate(720,120);cx.scale(k,k);cx.rotate(-.06);label(CHAP[p.ch].name,0,0,40,undefined,'#fff');label('CLEARED!',0,56,64,undefined,'#fff');
  if(p.first)label(`+7 days of food for ${S.pet}`,0,104,26,undefined,'#fff');cx.restore();
  // food won: zoom in on the happy dog
  if(p.first&&p.t>1.7&&ready(IMG.dogLove)){const k=Math.min(1,(p.t-1.7)/.8),e=1-Math.pow(1-k,3);cx.fillStyle=`rgba(255,246,236,${e})`;cx.fillRect(0,0,W,H);
    const im=IMG.dogLove,h=120+260*e,w=h*im.naturalWidth/im.naturalHeight,x=590+(330-590)*e;cx.drawImage(mip(im,h*Math.abs(cx.getTransform().d)),x-w/2,395-h,w,h);
    for(let n=0;n<7;n++){const t=(p.t*.6+n/7)%1,hx=330+Math.sin(n*2.3+p.t)*200,hy=400-t*360;cx.globalAlpha=e*(1-t)*.8;cx.fillStyle='#e0566b';cx.font=`${22+n%3*8}px serif`;cx.textAlign='center';cx.fillText('\u2665',hx,hy)}cx.globalAlpha=e;
    label('+7 days',700,190,64,undefined,'#c4282a');label(`of food for ${S.pet}!`,700,240,30,undefined,INK);cx.globalAlpha=1}}
/* ---------- character shop: Lee Ho is free, others cost food ---------- */
function refreshChars(){document.querySelectorAll('.pick').forEach(b=>{const c=b.dataset.c,own=S.owned.includes(c);b.classList.toggle('forSale',!own);b.classList.remove('confirm');
    let t=b.querySelector('.price');if(!own){if(!t){t=document.createElement('span');t.className='price';b.appendChild(t)}t.textContent=`Locked: ${PRICE[c]} days of food`}else if(t)t.remove();
    b.classList.toggle('current',S.started&&S.char===c)});
  $('charBack').hidden=!S.started;$('chalkNote').textContent=S.started?`Spend food days to unlock new characters. ${S.pet} has ${Math.max(0,S.food).toFixed(1)} days.`:'Everyone starts as Lee Ho. Unlock new characters later with the food you earn.'}
function pickChar(b){const c=b.dataset.c;
  if(S.owned.includes(c)){S.char=c;save();splash(c);return}
  const cost=PRICE[c];b.classList.remove('shake');void b.offsetWidth;
  if(!S.started){b.classList.add('shake');toast(`Start as Lee Ho first. ${b.querySelector('.who-name').textContent} costs ${cost} days of food, earned by clearing areas.`);return}
  if(S.food-cost<1){b.classList.add('shake');toast(`Not enough food: this costs ${cost} days and ${S.pet} must keep at least 1 day.`);return}
  if(!b.classList.contains('confirm')){b.classList.add('confirm');b.querySelector('.price').textContent=`Tap again to buy for ${cost} days`;clearTimeout(b._t);b._t=setTimeout(refreshChars,4000);return}
  S.food-=cost;S.owned.push(c);S.char=c;addLog(`Bought ${b.querySelector('.who-name').textContent} for ${cost} days of food`);save();refreshChars();splash(c)}
/* ---------- input ---------- */
const KM={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(scene==='char'&&(e.code==='ArrowLeft'||e.code==='ArrowRight')){e.preventDefault();stepFilm(e.code==='ArrowRight'?1:-1);return}if(KM[e.code]){keys[KM[e.code]]=true;if(['forest','map','road','flappy','intro','trans','climb','sling','ski','dune'].includes(scene))e.preventDefault()}
  if(scene==='forest'&&(e.code==='KeyE'||e.code==='Space')&&!dlgOpen){e.preventDefault();interact()}
  if(scene==='flappy'&&e.code==='Space'&&!e.repeat){e.preventDefault();flap()}
  if(scene==='climb'&&e.code==='Space'&&!e.repeat&&!dlgOpen){e.preventDefault();cJump()}
  if(scene==='dune'&&['Space','ArrowUp','KeyW'].includes(e.code)&&!e.repeat&&!dlgOpen){e.preventDefault();duJump()}
  if(scene==='sling'&&e.code==='Space'&&!e.repeat&&!dlgOpen&&SG){e.preventDefault();launch(...aimVel())}
  if(scene==='intro'&&!dlgOpen){if(['Space','Enter','ArrowRight'].includes(e.code)){e.preventDefault();introClick()}if(e.code==='ArrowLeft')turnTo(-1)}});
addEventListener('keyup',e=>{if(KM[e.code])keys[KM[e.code]]=false});
document.querySelectorAll('#pad button').forEach(b=>{const k=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();keys[k]=true;if(scene==='flappy'&&k==='up')flap();if(scene==='dune'&&k==='up')duJump();};['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false))});
$('talkBtn').onclick=interact;$('skipBtn').onclick=endIntro;
const toLocal=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
cv.addEventListener('pointerdown',e=>{const p=toLocal(e);
  if(scene==='intro'&&B&&B.open>=1&&!B.anim){B.drag={x0:p.x,moved:0,dir:p.x>BK.sp?1:-1};cv.setPointerCapture(e.pointerId);return}
  if(scene==='flappy'){flap();return}
  if(scene==='climb'){cJump();return}
  if(scene==='ski'&&SK){SK.tx=p.x;return}
  if(scene==='dune'){duJump();return}
  if(scene==='sling'&&SG&&SG.started&&!SG.ball&&SG.shots>0&&!dlgOpen&&Math.hypot(p.x-SL.x,p.y-(SL.y-40))<90){SG.drag={x:p.x,y:p.y};cv.setPointerCapture(e.pointerId);return}
  if(scene==='road'&&RD&&!dlgOpen&&!RD.crash){RD.lane=p.y<RD.y?Math.max(0,RD.lane-1):Math.min(2,RD.lane+1);return}
  if(scene==='map'&&!dlgOpen)mapClick(p.x,p.y)});
cv.addEventListener('pointermove',e=>{if(scene==='sling'&&SG&&SG.drag){const p=toLocal(e),dx=p.x-SL.x,dy=p.y-(SL.y-40),d=Math.hypot(dx,dy),k=d>130?130/d:1;SG.drag={x:SL.x+dx*k,y:SL.y-40+dy*k};return}if(!(scene==='intro'&&B&&B.drag))return;const p=toLocal(e),d=B.drag;d.moved=Math.max(d.moved,Math.abs(p.x-d.x0));
  if(d.moved>8){if(d.dir>0&&B.page>=B.pages.length-1){B.turn=clamp((d.x0-p.x)/400,0,1);B.dir=1}else if(d.dir<0&&B.page===0){B.turn=0}else{B.dir=d.dir;B.turn=clamp(d.dir>0?(d.x0-p.x)/400:(p.x-d.x0)/400,0,1)}}});
cv.addEventListener('pointerup',()=>{if(scene==='sling'&&SG&&SG.drag){const v=dragVel();SG.drag=null;if(Math.hypot(...v)>120)launch(...v);return}if(!(scene==='intro'&&B&&B.drag))return;const d=B.drag;B.drag=null;
  if(d.moved<=8){B.turn=0;introClick();return}if(B.turn>.35){if(B.dir>0&&B.page>=B.pages.length-1){B.turn=0;endIntro();return}B.anim=1}else B.anim=2});
cv.addEventListener('click',()=>{if(scene==='intro'&&B&&B.open<1)B.open=1});
$('demoBtn').onclick=()=>{S.demo=!S.demo;save();hud()};

/* ---------- teacher view ---------- */
function chTable(ch){const rows=S.st[ch].map((s,i)=>`<tr><td>Step ${i+1}</td><td>${s.heli||'-'}</td><td class="n">${s.att}</td><td class="n">${s.wrong}</td><td>${s.first===null?'-':s.first?'yes':'no'}</td></tr>`).join('');
  return `<h3 style="margin:12px 0 0">${CHAP[ch].name}: ${S.done[ch]?'cleared':'in progress'}</h3><table><thead><tr><th>Step</th><th>Helicopter</th><th class="n">Attempts</th><th class="n">Wrong</th><th>First try right</th></tr></thead><tbody>${rows}</tbody></table>
  <p>Weak steps: <b>${S.st[ch].some(s=>s.wrong)?weak(ch).map(i=>'step '+(i+1)).join(', '):'none yet'}</b></p>`}
function summary(){const chs=['diff','int','seq','bin','quad'].map(ch=>`${CHAP[ch].name}: ${S.done[ch]?'cleared':'in progress'}\n`+S.st[ch].map((s,i)=>`  Step ${i+1}: helicopter ${s.heli||'not tried'}, ${s.att} attempts, ${s.wrong} wrong, first try ${s.first===null?'-':s.first?'correct':'wrong'}`).join('\n')+`\n  Weak steps: ${S.st[ch].some(s=>s.wrong)?weak(ch).map(i=>i+1).join(', '):'none yet'}`).join('\n');
  return `Chalk & Talk Quest, student report\nStudent: ${S.player||'Student'}\nCharacter: ${S.char==='rissa'?'Rissa':'Lee Ho'}, pet: ${S.pet}\nFood left: ${Math.max(0,S.food).toFixed(1)} days${S.away?' (pet at home, rescue needed)':''}\n${chs}\nConcept questions: ${S.theory.att} answered, ${S.theory.wrong} wrong (${S.theory.crashes} crashes, ${S.theory.runs} journeys)`}
function answersHTML(){return Object.values(CHAP).map(c=>{const sa=st=>st.map((x,i)=>`Step ${i+1}: <b>${x.type==='mcq'?x.options[x.correct]:x.ans??x.answer}</b>`).join('<br>');
  return `<h4>${c.name}</h4><p>${c.qtxt}</p><p>${sa(c.steps)}</p><p><i>Second try:</i> ${c.alt.qtxt}<br>${sa(c.alt.steps)}</p>`}).join('')}
$('teachBtn').onclick=()=>{$('tvBody').innerHTML=`<p>Student: <b>${esc(S.player||'Student')}</b>. Plays as <b>${S.char==='rissa'?'Rissa':'Lee Ho'}</b> with <b>${esc(S.pet)}</b>. Food left: <b>${Math.max(0,S.food).toFixed(1)} days</b>${S.away?' (pet at home: rescue needed)':''}.</p>
  ${chTable('diff')}${chTable('int')}${chTable('seq')}${chTable('bin')}${chTable('quad')}
  <p>Concept questions (road and action runs): <b>${S.theory.att}</b> answered, <b>${S.theory.wrong}</b> wrong. Crashes: ${S.theory.crashes}. Journeys: ${S.theory.runs}.</p>
  <h3 style="margin:8px 0 0">Notifications</h3><ul class="log">${S.log.slice(0,30).map(l=>'<li>'+esc(l)+'</li>').join('')||'<li>None yet</li>'}</ul>
  <h3 style="margin:8px 0 0">Current questions and answers</h3><p>Every visit makes new questions. Type the express key to see the answers to the ones waiting right now.</p><div class="row"><input id="ansKey" aria-label="Express key" placeholder="express key" autocomplete="off"><button id="ansGo">Show answers</button></div><div id="ansBox"></div>`;$('tv').hidden=false;
  $('ansGo').onclick=()=>{$('ansBox').innerHTML=$('ansKey').value.trim()===EXPRESS_KEY?answersHTML():'<p>That key does not work.</p>'}};
$('tvClose').onclick=()=>$('tv').hidden=true;
$('introBtn').onclick=()=>{$('tv').hidden=true;close();startIntro()};
$('copyBtn').onclick=async()=>{try{await navigator.clipboard.writeText(summary());$('copyBtn').textContent='Copied'}catch(e){$('copyBtn').textContent='Copy blocked'}setTimeout(()=>$('copyBtn').textContent='Copy summary',1500)};
$('resetBtn').onclick=()=>{S=fresh();save();refreshChars();scene='char';car={d:0,target:null,near:'home',flags:{},face:1};RD=null;FP=null;J=null;CL=null;SG=null;SK=null;DU=null;$('tv').hidden=true;close()};

/* ---------- loop ---------- */
let last=performance.now(),saveT=0;
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;try{cx.setTransform(DPR,0,0,DPR,0,0);
  {const need={road:RD,flappy:FP,climb:CL,ski:SK,dune:DU,sling:SG,forest:J,trans:TR,intro:B,party:PT};if(scene in need&&!need[scene]&&!dlgOpen){scene='map'}}
  $('scrChar').hidden=scene!=='char';$('scrPet').hidden=scene!=='pet';$('pad').hidden=!['forest','map','road','flappy','climb','sling','ski','dune'].includes(scene)||dlgOpen;$('talkBtn').hidden=scene!=='forest'||dlgOpen;$('skipBtn').hidden=scene!=='intro';
  hunger(dt);
  if(CAST&&scene!=='intro')cx.drawImage(backdrop(),0,0,W,H);
  else if(scene==='map'){stepMap(dt);drawMap()}
  else if(scene==='trans'&&TR)drawTrans(dt);
  else if(scene==='road'&&RD){stepRoad(dt);if(RD)drawRoad()}
  else if(scene==='flappy'&&FP){stepFlappy(dt);if(FP)drawFlappy()}
  else if(scene==='climb'&&CL){stepClimb(dt);if(CL)drawClimb()}
  else if(scene==='ski'&&SK){stepSki(dt);if(SK)drawSki()}
  else if(scene==='dune'&&DU){stepDune(dt);if(DU)drawDune()}
  else if(scene==='sling'&&SG){stepSling(dt);if(SG)drawSling()}
  else if(scene==='forest'&&J){stepForest(dt);drawForest()}
  else if(scene==='intro'&&B)drawIntro(dt);else if(scene==='party'&&PT)drawParty(dt);else paper();
    hud();if((saveT+=dt)>2){saveT=0;save()}}catch(err){recover(err)}}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{MAPBG=null});
/* render at the size the canvas is actually shown, so nothing is upscaled and blurry */
function fitRes(){const w=cv.clientWidth||W;const q=Math.ceil(Math.min(2.5,Math.max(1,(window.devicePixelRatio||1)*w/W))*4)/4;if(q===DPR&&cv.width===Math.round(W*DPR))return;DPR=q;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);MAPBG=null;DESK=null;for(const k in LV)delete LV[k];for(const k in BD)delete BD[k]}
Object.keys(CHAP).forEach(useQ);fitRes();
/* keys never stay 'held' when the window loses focus */
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});document.addEventListener('visibilitychange',()=>{if(document.hidden){for(const k in keys)keys[k]=false;save()}});let rsT=0;addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(fitRes,200)});
requestAnimationFrame(loop);
}
