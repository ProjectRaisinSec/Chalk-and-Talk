/* Chalk & Talk Quest v2: all game content in one place.
 * LOOK (placeholder looks), HALF (drawings cut at the hips), helper explanations with copybook examples (CB),
 * warm-ups, concept-question pools, the four areas (CHAP) and the QUESTION GENERATORS at the bottom.
 * Final questions are generated (2 families per area, modelled on the CSE and Cambridge 9709/12 papers):
 * call useQ(area) before showing a gate; it fills CHAP[area] with a fresh question and a second-try question.
 * Needs from the game: S (save, for S.seen), record(area, step, ok). */
const HALF={guide:1,julia:1,bond:1,zayn:1,mango:1};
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
