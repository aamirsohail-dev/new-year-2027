/* Original animated SVG illustrations, one per journey step. viewBox 600x520 */
(()=>{
const W='#fff', GOLD='#ffd166', INK='#1b1f4b';
/* animated wrapper: cls = pop | fl | sway | spin | blink | rise | fall | pulse */
const a=(cls,delay,body)=>`<g class="${cls}" style="animation-delay:${delay}s">${body}</g>`;
const at=(x,y,body,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const rect=(x,y,w,h,fill,r=12,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const circ=(x,y,r,fill,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const path=(d,fill='none',extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
const line=(d,color,w=8,extra='')=>path(d,'none',`stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}`);

const star=(x,y,r,fill=GOLD)=>at(x,y,path(`M0 ${-r}L${r*.28} ${-r*.28}L${r} 0L${r*.28} ${r*.28}L0 ${r}L${-r*.28} ${r*.28}L${-r} 0L${-r*.28} ${-r*.28}Z`,fill));
const twinkles=list=>list.map(([x,y,r],i)=>a('blink',i*.35,star(x,y,r,W))).join('');
const cloud=(x,y,s=1,o=.9)=>at(x,y,`<g fill="#fff" opacity="${o}">${circ(0,0,26,W)}${circ(32,-10,34,W)}${circ(68,2,24,W)}${rect(-4,0,76,28,W,14)}</g>`,s);
const heart=(x,y,s,fill='#fb7185')=>at(x,y,path('M0 18C-30 -2-24-28-10-28C-3-28 0-22 0-18C0-22 3-28 10-28C24-28 30-2 0 18Z',fill),s);
const confetti=()=>Array.from({length:34},(_,i)=>a('fall',-(i*.37)%4,rect(30+(i*97)%540,-20,8+(i%3)*3,14,['#ffd166','#22d3ee','#f472b6','#34d399','#a78bfa'][i%5],3))).join('');

/* friendly character, feet at (0,0) */
function person(shirt,skin='#f2b88f',hair='#2b1d3a',pose='wave',pants='#2a2f6b'){
  const arms={
    wave:line('M-30 -112Q-58 -92 -52 -62',shirt,18)+circ(-52,-56,11,skin)+a('wave',0,line('M30 -112Q60 -128 62 -164',shirt,18)+circ(63,-172,11,skin)),
    up:line('M-30 -112Q-62 -130 -64 -172',shirt,18)+circ(-65,-179,11,skin)+line('M30 -112Q62 -130 64 -172',shirt,18)+circ(65,-179,11,skin),
    down:line('M-30 -112Q-54 -90 -48 -58',shirt,18)+circ(-48,-52,11,skin)+line('M30 -112Q54 -90 48 -58',shirt,18)+circ(48,-52,11,skin)
  }[pose];
  return line('M-16 -50V-6',pants,20)+line('M16 -50V-6',pants,20)+rect(-32,-10,28,13,INK,6)+rect(4,-10,28,13,INK,6)
    +arms+path('M-36 -52V-100Q-36 -128 0 -128Q36 -128 36 -100V-52Z',shirt)
    +rect(-9,-142,18,20,skin,6)+circ(0,-166,32,skin)
    +path('M-33 -168Q-36 -204 2 -201Q38 -200 33 -162Q24 -182 8 -184Q-10 -172 -33 -168Z',hair)
    +circ(-11,-164,3.5,INK)+circ(11,-164,3.5,INK)+line('M-10 -152Q0 -142 10 -152',INK,3.5)
    +circ(-20,-154,5,'#fb7185','opacity=".45"')+circ(20,-154,5,'#fb7185','opacity=".45"');
}
const ground=(c='#ffffff')=>`<ellipse cx="300" cy="478" rx="270" ry="26" fill="${c}" opacity=".14"/>`;

window.SCENES={
rocket:()=>ground()
  +twinkles([[80,90,12],[520,60,16],[470,200,9],[130,230,8],[560,320,11]])
  +a('spinSlow',0,circ(300,250,190,'none','stroke="#fff" stroke-opacity=".18" stroke-width="3" stroke-dasharray="4 18"'))
  +a('pop',.1,circ(105,120,40,'#f9a8d4')+`<ellipse cx="105" cy="120" rx="66" ry="14" fill="none" stroke="#fde68a" stroke-width="7" transform="rotate(-18 105 120)"/>`)
  +a('liftoff',0,a('shake',0,
     a('flame',0,path('M272 352Q300 470 328 352Z','#fb923c')+path('M283 352Q300 425 317 352Z',GOLD))
     +path('M250 270L205 345Q200 370 222 362L262 335Z','#f43f5e')+path('M350 270L395 345Q400 370 378 362L338 335Z','#f43f5e')
     +path('M300 60C370 115 375 250 345 345H255C225 250 230 115 300 60Z','#f8fafc')
     +path('M300 60C328 82 345 108 353 135H247C255 108 272 82 300 60Z','#f43f5e')
     +circ(300,200,38,'#1e3a8a')+circ(300,200,28,'#38bdf8')+circ(290,190,9,W)
     +rect(262,342,76,16,'#64748b',5)))
  +[[215,455,40],[265,468,52],[325,470,58],[385,458,42],[170,470,28],[430,472,30]].map(([x,y,r],i)=>a('puff',i*.25,circ(x,y,r,'#e2e8f0'))).join(''),

team:()=>ground()
  +a('pop',0,rect(90,60,420,230,'#ffffff1a',24)+line('M120 110H250M120 140H210','#fff',10,'opacity=".5"'))
  +a('pop',.3,at(150,400,person('#f472b6','#e9a97f','#3b2314','wave')))
  +a('pop',.5,at(300,385,person('#22d3ee','#f2b88f','#141132','down'),1.15))
  +a('pop',.7,at(450,400,person('#34d399','#c98a63','#1a1a1a','wave')))
  +rect(70,372,460,28,'#fbbf24',10)+rect(100,398,18,80,'#d97706',6)+rect(482,398,18,80,'#d97706',6)
  +[[120,'#e2e8f0'],[270,'#f8fafc'],[420,'#e2e8f0']].map(([x,c])=>rect(x,322,70,48,c,6)+circ(x+35,346,7,'#818cf8')+rect(x-8,368,86,8,'#94a3b8',4)).join('')
  +a('fl',0,rect(60,110,110,62,W,20)+path('M120 168L150 196L146 164Z',W)+[88,115,142].map((x,i)=>a('blink',i*.25,circ(x,141,8,'#7c5cff'))).join(''))
  +a('fl',1,rect(430,80,110,62,GOLD,20)+path('M455 138L440 170L485 140Z',GOLD)+heart(485,116,1)),

check:()=>ground()
  +a('pop',0,rect(150,50,300,400,'#fff',26)+rect(230,30,140,48,'#334155',14)+circ(300,42,9,'#94a3b8'))
  +[0,1,2,3].map(i=>{const y=120+i*78;return a('pop',.3+i*.35,rect(184,y,50,50,'#dcfce7',12)+line(`M196 ${y+26}l10 11l20-23`,'#16a34a',9,`class="draw" pathLength="100" style="animation-delay:${.6+i*.35}s"`)+rect(252,y+8,150-i*14,13,'#c7d2fe',6)+rect(252,y+31,105,10,'#e2e8f0',5))}).join('')
  +a('fl',0,at(500,440,person('#7c5cff','#f2b88f','#2b1d3a','up')))
  +a('fl',.8,circ(105,190,44,'#34d399')+line('M85 190l14 15l27-31',W,10))
  +a('spin',0,at(100,370,`<g fill="${GOLD}">${circ(0,0,30,GOLD)}${[0,45,90,135,180,225,270,315].map(r=>`<rect x="-7" y="-44" width="14" height="20" rx="4" transform="rotate(${r})"/>`).join('')}</g>`+circ(0,0,11,'#7c2d12')))
  +twinkles([[490,110,16],[120,80,11],[540,230,9]]),

layers:()=>ground()
  +a('pop',0,rect(80,70,440,290,'#111436',22)+rect(92,82,416,266,'#f8fafc',14)+rect(92,82,416,34,'#e2e8f0',14)+circ(112,99,6,'#f87171')+circ(132,99,6,'#fbbf24')+circ(152,99,6,'#34d399'))
  +[70,120,95,170,140,200].map((h,i)=>a('grow',.3+i*.15,rect(120+i*40,325-h,28,h,['#7c5cff','#22d3ee','#f472b6'][i%3],7))).join('')
  +line('M380 280L410 230L440 250L485 160','#16a34a',8,'class="draw" pathLength="100" style="animation-delay:1.2s"')+circ(485,160,9,'#16a34a')
  +rect(270,360,60,50,'#94a3b8',4)+rect(210,405,180,16,'#cbd5e1',8)
  +a('fl',0,rect(30,240,130,95,'#7c5cff',18)+circ(70,285,22,'#fff')+rect(100,270,45,10,'#ddd6fe',5)+rect(100,292,32,10,'#ddd6fe',5))
  +a('fl',1.1,rect(455,265,110,160,'#22d3ee',22)+rect(465,280,90,122,'#fff',8)+line('M488 340l15 16l30-34','#0891b2',10))
  +a('pop',1,at(130,470,person('#fb923c','#e9a97f','#1a1a1a','wave'),.9))
  +twinkles([[60,110,13],[550,90,15],[560,200,8]]),

clock:()=>ground()
  +a('spinSlow',0,Array.from({length:12},(_,i)=>`<rect x="293" y="14" width="14" height="42" rx="7" fill="${GOLD}" transform="rotate(${i*30} 300 230)"/>`).join(''))
  +a('pop',0,circ(300,230,165,'#f43f5e')+circ(300,230,145,'#fff')
    +Array.from({length:12},(_,i)=>`<rect x="297" y="96" width="6" height="${i%3?12:24}" rx="3" fill="${INK}" transform="rotate(${i*30} 300 230)"/>`).join('')
    +`<g>${line('M300 230V150',INK,14)}<animateTransform attributeName="transform" type="rotate" from="0 300 230" to="360 300 230" dur="24s" repeatCount="indefinite"/></g>`
    +`<g>${line('M300 230V118',"#7c5cff",9)}<animateTransform attributeName="transform" type="rotate" from="0 300 230" to="360 300 230" dur="4s" repeatCount="indefinite"/></g>`
    +circ(300,230,14,'#f43f5e'))
  +a('fl',.4,rect(30,300,140,140,'#fff',20)+rect(30,300,140,40,'#7c5cff',18)+[0,1,2].flatMap(r=>[0,1,2,3].map(c=>a('pop',.5+(r*4+c)*.08,circ(56+c*30,365+r*27,9,'#34d399')))).join(''))
  +a('pop',.6,at(480,472,person('#22d3ee','#c98a63','#2b1d3a','wave')))
  +twinkles([[70,110,14],[530,130,12],[120,230,8]]),

book:()=>ground()
  +a('pulse',0,circ(300,135,105,GOLD,'opacity=".18"'))
  +a('fl',0,circ(300,120,66,GOLD)+path('M270 160H330L322 200H278Z',GOLD)+rect(274,196,52,14,'#94a3b8',5)+rect(280,213,40,12,'#94a3b8',5)+line('M278 115l22 30l22-30M300 145v40','#b45309',6))
  +[0,45,90,135,180,225,315,270].filter(r=>r!==180).map((r,i)=>a('blink',i*.2,`<rect x="295" y="14" width="10" height="28" rx="5" fill="${GOLD}" transform="rotate(${r} 300 120)"/>`)).join('')
  +a('pop',.2,path('M300 300Q220 250 80 275V440Q220 420 300 465Q380 420 520 440V275Q380 250 300 300Z','#7c5cff')+path('M300 290Q220 240 100 262V420Q220 402 300 445Z','#f8fafc')+path('M300 290Q380 240 500 262V420Q380 402 300 445Z','#e0e7ff')
    +[0,1,2,3].map(i=>line(`M130 ${300+i*28}Q200 ${285+i*28} 270 ${315+i*28}M330 ${315+i*28}Q400 ${285+i*28} 470 ${300+i*28}`,'#a5b4fc',7)).join(''))
  +a('fl',.9,at(95,160,path('M-60 0L0-28L60 0L0 28Z','#111436')+path('M-32 15V42Q0 62 32 42V15L0 30Z','#1e2257')+line('M45 7V48',GOLD,5)+circ(45,52,8,GOLD)))
  +a('fl',1.4,rect(440,110,110,80,'#22d3ee',18)+line('M478 135l-18 15l18 15M512 135l18 15l-18 15',W,8)),

cert:()=>ground()
  +twinkles([[70,80,15],[540,70,18],[560,360,10],[40,330,9]])
  +[[-16,110,'#22d3ee',.1],[16,490,'#f472b6',.3],[0,300,'#ffd166',.6]].map(([r,x,c,d])=>a('pop',d,a('sway',d*3,
    `<g transform="rotate(${r} ${x} 400)">${rect(x-105,90+(r?40:0),210,280,'#fffdf5',16,`stroke="${c}" stroke-width="10"`)}${rect(x-65,130+(r?40:0),130,16,INK,8)}${rect(x-75,166+(r?40:0),150,9,'#cbd5e1',4)}${rect(x-55,188+(r?40:0),110,9,'#cbd5e1',4)}${path(`M${x-26} ${278+(r?40:0)}l-12 66l24-14l14 24l6-70Z`,'#f43f5e')}${path(`M${x+26} ${278+(r?40:0)}l12 66l-24-14l-14 24l-6-70Z`,'#e11d48')}${circ(x,270+(r?40:0),38,c)}${star(x,270+(r?40:0),24,W)}</g>`))).join('')
  +a('fl',.5,at(300,478,person('#34d399','#f2b88f','#141132','up'),.75)),

trophy:()=>a('spinSlow',0,Array.from({length:14},(_,i)=>`<path d="M300 220L278 -40H322Z" fill="#fff" opacity=".09" transform="rotate(${i*360/14} 300 220)"/>`).join(''))
  +ground()
  +a('pop',0,rect(190,390,220,86,'#7c5cff',10)+rect(90,425,110,51,'#22d3ee',10)+rect(400,440,110,36,'#f472b6',10))
  +a('pop',.3,a('fl',0,line('M215 120H155Q150 215 245 232M385 120H445Q450 215 355 232','#f59e0b',22)
    +path('M200 90H400V170Q400 280 300 290Q200 280 200 170Z',GOLD)+path('M225 105H260V175Q262 230 290 262Q226 240 225 170Z','#fff','opacity=".45"')
    +rect(182,72,236,30,'#fbbf24',12)+rect(278,285,44,55,'#f59e0b',6)+rect(232,332,136,52,'#b45309',12)+rect(260,346,80,24,'#fde68a',6)
    +star(300,178,48,W)))
  +a('pop',.6,at(145,425,person('#f472b6','#e9a97f','#3b2314','up'),.85))
  +a('pop',.8,at(455,440,person('#34d399','#c98a63','#1a1a1a','up'),.85))
  +confetti(),

heart:()=>ground()
  +a('pulse',0,heart(300,240,8,'#fb718555'))
  +a('pulse',.2,heart(300,230,5,'#f43f5e'))
  +a('pop',.3,at(120,470,person('#22d3ee','#f2b88f','#2b1d3a','wave'),1.05))
  +a('pop',.5,at(300,478,person('#7c5cff','#c98a63','#141132','up'),1.2))
  +a('pop',.7,at(480,470,person('#fbbf24','#e9a97f','#3b2314','wave'),1.05))
  +[[80,200,1.1,0],[170,100,.8,1.2],[430,95,1,2],[525,210,.8,.6],[300,55,.9,2.6]].map(([x,y,s,d])=>a('rise',d,heart(x,y,s))).join('')
  +a('fl',0,rect(40,60,100,60,W,20)+path('M90 118L118 146L116 112Z',W)+star(90,90,20,'#f59e0b'))
  +a('fl',1,rect(460,40,100,60,GOLD,20)+path('M490 98L478 128L516 100Z',GOLD)+heart(510,75,1)),

cake:()=>ground()
  +[[95,150,'#22d3ee',0],[500,130,'#ffd166',.7],[450,225,'#34d399',1.3],[140,255,'#a78bfa',1.9]].map(([x,y,c,d])=>a('fl',d,line(`M${x} ${y+42}q-14 30 4 62t-4 56`,'#ffffff88',3)+`<ellipse cx="${x}" cy="${y}" rx="36" ry="44" fill="${c}"/>`+path(`M${x} ${y+40}l-8 12h16Z`,c)+`<ellipse cx="${x-12}" cy="${y-16}" rx="8" ry="13" fill="#fff" opacity=".45"/>`)).join('')
  +a('pop',.1,rect(150,452,300,18,'#e2e8f0',9)+rect(175,355,250,100,'#f472b6',18)+line('M177 375q21 34 42 0t42 0t42 0t42 0t42 0t40 0',W,16))
  +a('pop',.4,rect(210,270,180,88,'#a78bfa',16)+line('M212 288q18 30 36 0t36 0t36 0t36 0t32 0',W,14))
  +[255,300,345].map((x,i)=>a('pop',.8+i*.2,rect(x-7,215,14,56,['#22d3ee','#ffd166','#34d399'][i],6)+a('flame',i*.07,path(`M${x} 170q22 30 0 42q-22-12 0-42Z`,'#fb923c')+circ(x,200,7,'#fde68a')))).join('')
  +a('pop',1,at(75,478,person('#7c5cff','#f2b88f','#2b1d3a','up'),.8))
  +a('pop',1.2,at(525,478,person('#34d399','#c98a63','#141132','wave'),.8))
  +confetti(),

star:()=>a('pulse',0,circ(410,150,120,GOLD,'opacity=".2"'))+a('pop',0,circ(410,150,72,GOLD))
  +cloud(50,120)+a('fl',1,cloud(470,270,.8,.8))
  +path('M0 480L190 230L330 480Z','#6d28d9')+path('M140 480L370 160L600 480Z','#4338ca')+path('M370 160L318 232L345 222L368 246L392 220L420 230Z','#f8fafc')
  +line('M120 465Q260 440 245 390T340 300T368 190','#fff',5,'stroke-dasharray="3 16"')
  +line('M370 162V70','#fff',7)+a('sway',0,path('M373 72Q410 58 440 78T505 76V128Q470 142 440 126T373 126Z','#f43f5e')+`<text x="432" y="110" text-anchor="middle" font-size="28" font-weight="700" fill="#fff">2027</text>`)
  +a('climb',0,at(235,385,person('#22d3ee','#f2b88f','#141132','up'),.6))
  +twinkles([[90,60,14],[260,90,10],[540,60,16],[560,200,9]])
};
})();
