// SpaceX Flight 16. The first column is screen progress, never elapsed seconds.
// Event clock and vehicle attitudes are separate. Between anchors only the art is interpolated.
window.StarFlight=(()=>{
 const $=id=>document.getElementById(id)
 const frames=[
  [0,'发射台待机','发射前','从下往上看。银色的超重型托着飞船。前后襟翼、黑色防热瓦和尖头都在二级。'],
  [3,'一级启动','T−00:00:03','发出启动指令，一级发动机陆续建立推力。二级仍然关闭。'],
  [6,'整箭起飞','T+00:00:00','33 台猛禽推动两级离开星基地 2 号发射台。载荷装在飞船内，无需另抛整流罩。'],
  [12,'最大动压','T+00:00:58','速度增加，大气逐渐变稀。两者共同决定动压，动压峰值与最大弯矩可以出现在不同时刻。'],
  [18,'一级多数发动机关机','T+00:02:18','看两级之间的镂空环。一级仍有发动机工作，二级喷管已经对准一级顶部。'],
  [22,'热分离 · 二级点火','T+00:02:20','飞船的六台猛禽启动，两级还没拉开。喷流撞上一级顶部，沿热分级环的开口向两侧排出。'],
  [26,'两级拉开','分离慢放','飞船加速前行，一级开始翻转。银色开孔环留在 V3 助推器顶部。'],
  [30,'一级返场点火','T+00:02:25','左侧看一级掉头反推，改变水平速度。右侧看飞船持续加速。两幅画面共用任务时钟。'],
  [35,'返场点火结束','T+00:03:02','一级关机，靠惯性飞向发射场，进入较稠密的大气后利用栅格舵修正姿态与落点。'],
  [41,'一级着陆点火','T+00:06:04','一级朝下喷气，减小下降速率。塔臂要对准箭体上部的捕获点。飞船仍在加速。'],
  [46,'塔臂接住一级','T+00:06:29','助推器关机，重量由捕获点传至塔臂。二级还要继续工作约 99 秒才首次关机。'],
  [50,'二级首次关机','T+00:08:08','镜头转向飞船。发动机关机后，飞船仍沿弯曲轨迹滑行，等待下一次点火。'],
  [54,'入轨点火','T+00:25:56','一台猛禽再次启动，沿飞行方向补充速度。看尾部，只有一个喷流。'],
  [57,'完成入轨','T+00:26:16','这次点火约 20 秒。关机后，飞船在引力作用下继续绕地飞行。'],
  [60,'开始释放载荷','T+00:34:47','星链卫星从飞船的载荷舱依次释放。画面只画几颗，便于看清相对运动。'],
  [65,'部署完成 · 绕地飞行','T+01:15:10','24 颗星链卫星已部署。此后超过 20 小时的绕飞在这里压缩显示，飞船调整姿态准备离轨。'],
  [70,'离轨点火','T+21:35:27','飞船依然向右飞。喷口朝前，一台海平面型猛禽向前排气，让飞船减速，降低轨道另一侧的高度。'],
  [73,'离轨关机','T+21:35:37','约 10 秒的点火结束。飞船在进入大气层前调整姿态，让防热瓦迎向来流。'],
  [77,'飞船再入','T+22:10:01','迎风面承受气动加热，前后襟翼调节姿态。橙色包络表示受热区域，此时发动机没有点火。'],
  [82,'跨声速下降','T+22:29:07','飞船接近当地声速，保持大迎风面积，以气动阻力继续减速。'],
  [85,'亚声速下降','T+22:29:47','飞船近乎横卧，腹部朝下。到塔边之前，仍需将发动机转到下方。'],
  [88,'飞船着陆点火','T+22:31:51','三台发动机启动。飞船仍接近横卧，推力方向随姿态改变。'],
  [90,'翻转直立','T+22:31:52','发动机摆动产生俯仰力矩。飞船抬起头部，再把尾部转向地面，推力逐渐承担竖直制动。'],
  [94,'三台减至两台','T+22:32:01','飞船接近直立。发动机从三台减至两台，继续控制下降和横向位置。'],
  [97,'两台减至一台','T+22:32:08','只留一台发动机。塔臂靠近捕获位置，轻微的横向速度也会影响接触载荷。'],
  [100,'塔臂接住飞船','T+22:32:09','飞船关机，塔臂承重。两次捕获相隔 22 小时 25 分 40 秒。完成回收后，复飞还需要检查和验证。']
 ]
 const windows=[[[3,35],[41,46]],[[22,50],[54,57],[70,73],[88,100]]]
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const line=(d,c,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
 const shipD='M-10-3V-78Q-10-100 0-119Q10-100 10-78V-3Z'
 const fin=(x)=>`<g transform="scale(${x} 1)" stroke="#87a4b7" stroke-width=".65"><path d="M8-91L18-78V-71L8-74M9-37L21-16V-4L8-6" fill="${x>0?'#26313d':'url(#hf-metal)'}"/><path stroke="#0a1e32" d="M10-36V-7M10-86V-73M10-29L18-14"/></g>`
 const rocket=`<linearGradient id="hf-metal"><stop stop-color="#597087"/><stop offset=".14" stop-color="#afc8d6"/><stop offset=".33" stop-color="#fff"/><stop offset=".48" stop-color="#c5cfd8"/><stop offset=".7" stop-color="#63768b"/><stop offset=".96" stop-color="#c8d9e4"/><stop offset="1" stop-color="#506376"/></linearGradient>
 <linearGradient id="hf-gas" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".22" stop-color="#fdf5d1"/><stop offset=".46" stop-color="#ffb651"/><stop offset=".76" stop-color="#fb7547" stop-opacity=".53"/><stop offset="1" stop-color="#d455ff" stop-opacity="0"/></linearGradient>
 <radialGradient id="hf-flare"><stop stop-color="#fff"/><stop offset=".2" stop-color="#fff0b0" stop-opacity=".9"/><stop offset="1" stop-color="#ff6426" stop-opacity="0"/></radialGradient>
 <pattern id="hf-tiles" width="3" height="2.8" patternUnits="userSpaceOnUse"><rect width="3" height="2.8" fill="#111d2a"/><path d="M0 0H3V3" fill="none" stroke="#344655" stroke-width=".45"/></pattern>
 <pattern id="hf-rib" width="20" height="4" patternUnits="userSpaceOnUse"><path d="M0 1H20" stroke="#173343" stroke-width=".32" opacity=".54"/></pattern>
 <pattern id="hf-net" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#1c3448"/><path d="M0 0H2V2" stroke="#b2c4c5" fill="none" stroke-width=".6"/></pattern>
 <g id="hf-jet"><ellipse cy="4" rx="13" ry="18" fill="url(#hf-flare)" opacity=".6"/><path d="M-3 0Q-5 16 0 44Q5 16 3 0" fill="url(#hf-gas)"/><path d="M-2 0L0 19L2 0" fill="white"/></g>
 <g id="hf-ship-shape">
 ${fin(-1)}<path d="${shipD}" fill="url(#hf-metal)" stroke="#d2e1e9" stroke-width=".65"/>
 <path d="${shipD}" fill="url(#hf-rib)"/>
 <path d="M0-119Q10-100 10-78V-3H3V-83Q3-98 0-119" fill="url(#hf-tiles)" stroke="#607281" stroke-width=".35"/>
 ${fin(1)}
 <rect x="-8" y="-72" width="10" height="3" fill="#213143" rx="1"/><path d="M-8-52H3M-10-8H10" stroke="#657885"/>
 <path d="M-8-68V-21" stroke="white" stroke-width=".65"/>
 ${seq(3,i=>`<path transform="translate(${(i-1)*6} 0)" d="M-2-3H2L3 0H-3Z" fill="#203347" stroke="#c6c4b8" stroke-width=".55"/>`)}
 </g>
 <g id="hf-boost-shape">
 <path d="M-10 0H10V145H-10Z" fill="url(#hf-metal)" stroke="#d9e8f4" stroke-width=".6"/>
 <rect x="-10" y="10" width="20" height="134" fill="url(#hf-rib)"/>
 <path d="M-10 10Q0 3 10 10" stroke="#777" fill="#bac3cd"/>
 ${seq(5,i=>`<rect x="${i*3.8-9}" y="1.5" width="2.9" height="6.2" rx="1" fill="#102338"/>`)}
 <path d="M-7 26V127M5 24V130" stroke="#455d70" stroke-width="1.8"/>
 <path d="M-6 26V127M6 24V130" stroke="#dee4e8"/>
 ${[-1,1].map(s=>`<g transform="scale(${s} 1)"><path d="M9 17L21 20V25L9 23Z" stroke="#a2b9c7" stroke-width=".8" fill="url(#hf-net)"/><path d="M11 17V28" stroke="#97a6b0" stroke-width="3"/><path d="M10 116L14 128V142H9Z" fill="#9cabb7" stroke="#e1effa" stroke-width=".6"/></g>`).join('')}
 <path d="M-11 142H11V148H-11Z" fill="#263340" stroke="#c4ced8" stroke-width=".7"/>
 ${seq(7,i=>`<rect x="${i*3-10}" y="145" width="2" height="3" fill="#98a8ab"/>`)}
 </g>`
 const tower=`<g id="hf-tower-shape"><rect width="28" height="235" fill="#162938" stroke="#7896aa" stroke-width="2"/>
 ${seq(10,i=>line(`M0 ${i*23}l28 23h-28l28-23`,'#638195',1.5))}
 <path d="M3 0V235M25 0V235" stroke="#b8cccb" stroke-width="2.5"/>
 <path d="M-6 6H32V-5H-6ZM-7 227H34V236H-7Z" fill="#314c61" stroke="#7c9bb1"/>
 <path d="M2 0V-27" stroke="#d1dbe1" stroke-width="2"/><circle cy="-27" cx="2" r="2.5" fill="#ff8755"/>
 <rect x="-6" y="24" width="5" height="192" fill="#4d6e87"/></g>`
 const scene=$('hot-scene')
 scene.innerHTML=`<title id="hot-title">星舰第 16 飞 · 两级飞行和塔臂捕获</title><desc id="hot-desc"></desc>
 <defs>${rocket}${tower}
 <linearGradient id="hf-sky" x2="0" y2="1"><stop stop-color="#030d20"/><stop offset=".5" stop-color="#12445f"/><stop offset=".8" stop-color="#3c829c"/><stop offset="1" stop-color="#ffbc89"/></linearGradient>
 <linearGradient id="hf-ocean" x2=".27" y2="1"><stop stop-color="#95e7fc"/><stop offset=".06" stop-color="#237da0"/><stop offset=".3" stop-color="#103a64"/><stop offset=".8" stop-color="#040f24"/></linearGradient>
 <linearGradient id="hf-glow"><stop stop-color="#fe7043" stop-opacity="0"/><stop offset=".75" stop-color="#ffe4a1"/><stop offset="1" stop-color="#ff6d2d"/></linearGradient>
 <clipPath id="hf-right"><rect x="304" y="0" width="316" height="344"/></clipPath>
 <clipPath id="hf-earth-cut"><circle cy="918" cx="420" r="755"/></clipPath>
 </defs>
 <rect width="620" height="344" fill="#030c1d"/>
 <g id="hf-air"><rect width="620" height="344" fill="url(#hf-sky)"/></g>
 <g id="hf-stars" fill="#c6e6ff">${seq(142,i=>`<circle cx="${(131*i+9)%620}" cy="${(i*i*59+7*i+7)%344}" r="${i%7===0?1.1:.55}" opacity="${.25+(i%8)/12}"/>`)}</g>
 <g id="hf-earth"><g id="hf-planet">
 <circle cy="918" cx="420" r="756" fill="url(#hf-ocean)" stroke="#57dfff" stroke-width="12" stroke-opacity=".18"/>
 <circle cy="918" cx="420" r="755" fill="none" stroke="#cffaff" stroke-width="2.5"/>
 <g clip-path="url(#hf-earth-cut)"><g id="hf-clouds" fill="none" stroke-linecap="round">${seq(178,i=>`<path d="M${i*157%1080-170} ${165+i*61%198}q${i%25+10} -12 ${24+i%68} ${i%28-20}" stroke="${i%6?'#d2eced':'#4996a5'}" opacity="${.05+i%7*.04}" stroke-width="${i%8+1}"/>`)}</g></g>
 </g></g>
 <g id="hf-ground">
 <path d="M0 311L45 309L84 311L172 305L370 315H620V344H0Z" fill="#0b3346"/>
 <path d="M0 322H620M0 339H620" stroke="#538699"/>
 ${seq(38,i=>`<path d="M${i*37%616} ${323+i*23%21}h${i%5*5+7}" stroke="#83c8de" opacity=".43"/>`)}
 <path d="M0 311H199L284 327H0Z" fill="#122637"/>
 <g id="hf-base"><use href="#hf-tower-shape"/><path d="M32 235L38 207H84L91 235H82L77 218H43L40 235Z" fill="#273f52" stroke="#84a2b2"/><path d="M28 86H58" stroke="#acc0ca" stroke-width="5" id="hf-umbilical"/></g>
 </g>
 <g id="hf-orbital" clip-path="url(#hf-right)"><rect x="304" width="316" height="344" fill="#030c1d"/><use href="#hf-stars"/><use href="#hf-planet" transform="translate(0 46)"/><path d="M304 0V344" stroke="#80bed2" stroke-width="2"/></g>
 <g id="hf-markers" fill="none" stroke="#6298ae" stroke-width="1.2" stroke-dasharray="6 6"><path d="M20 208Q253 171 595 42"/></g>
 <g id="hf-booster">
 <g id="hf-fire1" transform="translate(0 148)">${seq(5,i=>`<use href="#hf-jet" x="${4*i-8}" />`)}</g>
 <use href="#hf-boost-shape"/>
 <g id="hf-vent">${[-1,1].map(s=>`<g transform="translate(${s*4} 5) rotate(${-s*82})"><use href="#hf-jet" transform="scale(1 .82)"/></g>`).join('')}<rect x="-9" y="1" width="18" height="6.5" rx="2" fill="#fff3bd" opacity=".95"/></g>
 </g>
 <g id="hf-ship">
 <g id="hf-fire2">${seq(6,i=>`<use id="hf-nozzle-${i}" href="#hf-jet"/>`)}</g>
 <use href="#hf-ship-shape"/>
 <g id="hf-heat"><path d="M0-119Q16-103 13-76L23-12Q10 15-15 72Q0 3 2-22Z" fill="#f6571b" opacity=".35"/><path d="M0-119Q15-107 12-54L23-12Q-6 28-10 51" fill="none" stroke="#ffb44f" stroke-width="4"/><path d="M0-119Q14-106 12-54L23-12Q-6 28-10 51" fill="none" stroke="#fff5ce" stroke-width="1.6"/></g>
 </g>
 <g id="hf-arm" stroke="#91aaba" stroke-width="1.1"><path d="M0 0H78V5H0ZM5 6L50 13L63 6H48L37 9L25 6Z" fill="#385568"/><path d="M-3-9H8V15H-3Z" fill="#233846"/><path d="M44 1H69" stroke="#ecac62" stroke-width="3"/></g>
 <g id="hf-sats">${seq(5,i=>`<g><rect x="-10" y="-3" width="20" height="6" fill="#96c6de" stroke="#dff4ff"/><path d="M-9 0H9" stroke="#254975" stroke-width="2"/></g>`)}</g>
 <g id="hf-steam">${seq(32,i=>`<ellipse rx="${(i*7%21)+15}" ry="${(i*11%18)+10}" cx="${i*29%238-115}" cy="${i*13%28-8}" fill="${i%2?'#e1dccd':'#edece9'}" opacity=".34"/>`)}</g>
 <g id="hf-labels" font-size="18" fill="#f2f9ff" font-weight="600"></g>`
 const set=(id,key,value)=>$('hf-'+id).setAttribute(key,value)
 const show=(id,on)=>$('hf-'+id).style.display=on?'':'none'
 const pose=(id,x,y,angle=0,s=1,offset=0)=>set(id,'transform',`translate(${x} ${y}) rotate(${angle}) scale(${s}) translate(0 ${offset})`)
 const f=(v,a,b)=>Math.min(1,Math.max(0,(v-a)/(b-a)))
 const ease=(v,a,b)=>{const x=f(v,a,b);return x*x*(3-2*x)}
 const rad=Math.PI/180
 const label=(x,y,txt,color='#f5fcff',size=20)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" stroke="#071425" stroke-opacity=".7" stroke-width="3" paint-order="stroke">${txt}</text>`
 const mint='#81efda',gold='#ffd38c'
 const tag=(x,y,t,c)=>line(`M${x} ${y-6}h18`,c,3)+label(x+26,y,t,c)
 function draw(t,i){
  const active=(a,b)=>t>=a&&t<b
  const [,phase,clock,caption]=frames[i]
  const split=active(30,50),inSpace=active(50,77)
  let text='',armX,armY,armScale=1
  const climb=ease(t,6,14),zoom=ease(t,13,20)
  const fall=ease(t,77,85),drift=ease(t,35,44)
  const landing=t>=85
  const ground=t<14||split||landing
  show('ground',ground)
  show('arm',ground)
  show('umbilical',t<6)
  show('orbital',split)
  show('markers',false)
  show('booster',t<50)
  show('earth',t>=12&&!split&&t<85)
  const approach=ease(t,92.6,97)
  set('ground','opacity',t<14?1-climb:split?drift:approach)
  set('air','opacity',t<30?1-.9*climb:split?drift:inSpace?0:.2+.78*fall)
  set('earth','transform',`translate(0 ${t<30?90:split?0:inSpace?60:30+200*fall})`)
  set('clouds','transform',`translate(${-((t-50)*4.5)} 0)`)
  set('stars','opacity',ground?.35:.95)
  show('fire1',windows[0].some(([a,b])=>active(a,b)))
  show('fire2',windows[1].some(([a,b])=>active(a,b)))
  show('vent',active(22,26))
  show('heat',active(77,84))
  show('steam',active(3,11))
  show('sats',active(60,69))
  const flick=1+.08*Math.cos(8*t)
  const count=t<50?6:active(88,94)?3:active(94,97)?2:1
  for(let j=0;j<6;j++){
   show('nozzle-'+j,j<count)
   set('nozzle-'+j,'x',(j-(count-1)/2)*(count===6?3:6))
  }
  set('fire1','transform',`translate(0 148) scale(${active(18,30)?.4:1} ${flick*(t<6?.28+.45*f(t,3,6):active(18,30)?.53:t>41?1-.55*f(t,41,46):1.18)})`)
  set('fire2','transform',`scale(1 ${flick*(t<26?.1+.81*ease(t,22,26):t>=94?.74:1.1)})`)
  set('vent','opacity',1-ease(t,23.7,26))
  set('heat','opacity',Math.min(.98,(.42+ease(t,77,79))*(1-ease(t,80,84))))
  if(t<30){
   const open=ease(t,22.6,29.9)
   const x=200+85*climb+25*zoom,y=154-20*climb+39*zoom-31*Math.sin(climb*Math.PI)
   const angle=38*climb*climb+31*zoom,s=1-.27*climb+.88*zoom
   const turn=ease(t,26,30)
   const cx=x-74*s*Math.sin(angle*rad),cy=y+74*s*Math.cos(angle*rad)
   pose('base',140,95)
   armX=144;armY=182
   armScale=1-.48*ease(t,3,6)
   pose('steam',197,302,0,.6+.6*f(t,3,10))
   set('steam','opacity',1-ease(t,6,11))
   pose('booster',cx-21*open,cy-61*turn,angle-134*turn,s-.92*turn,-74)
   pose('ship',x+68*open,y-63*open,angle+12*turn,s-.69*turn)
   if(t<12){
    text=tag(354,68,'星舰飞船',gold)+label(380,94,'前后襟翼 · 防热瓦','#c0dbe6',17)
     +tag(354,163,'超重型助推器',mint)+label(380,189,'栅格舵 · 33 台猛禽','#c0dbe6',17)
     +label(380,268,'星基地  /  2 号台')
   }else if(t<18){
    text=tag(26,42,'上升段',mint)+label(400,309,'两级仍然连接')
   }else{
    text=tag(25,42,t<22?'镂空级间环':t<26?'高温燃气向侧面排出':'一级翻转',mint)
     +tag(375,310,t<22?'二级待机':t<26?'六台猛禽启动':'飞船继续加速',gold)
    if(t<22)text+=line('M142 52L252 86L306 157','#a6e7ee',1.4)
   }
  }else if(split){
   const u=ease(t,30,41),v=ease(t,41,46),rise=ease(t,30,50)
   pose('base',76,78)
   const x=184-48*u,y=98+31*u+69*v
   pose('booster',x,y,-65+65*u,.7+.15*u+.14*v,-74)
   armX=80;armY=149;armScale=.52+.48*ease(t,43,46)
   pose('ship',391+65*rise,210-99*rise,51+27*rise,.96)
   text=tag(19,35,'一级  /  '+(t<35?'返场':t<41?'滑行':t<46?'制动':'已捕获'),mint)
    +tag(322,35,'二级  /  加速',gold)
  }else if(inSpace){
   const progress=f(t,50,77),angle=84-174*ease(t,65,70)+180*ease(t,73,77)
   const x=208+199*progress,y=110+8*Math.cos(progress*6)
   pose('ship',x,y,angle,1.34,58)
   text=tag(25,39,t<54?'无动力滑行':t<57?'入轨点火':t<60?'进入轨道':t<65?'部署星链卫星':t<70?'长时间绕飞':t<73?'反向推力':'准备再入',gold)
    +label(441,40,'飞行方向 →')
    +label(24,312,'一级已由塔臂捕获',mint,18)
   if(active(60,69)){
    for(let j=0;j<5;j++){
     const z=f(t,60+j,68.7)
     const sat=$('hf-sats').children[j]
     sat.style.display=z>0?'':'none'
     sat.setAttribute('transform',`translate(${x+12-z*(160+j*13)} ${y-21+z*(35+j*8)}) rotate(${-10-12*j})`)
    }
    set('sats','opacity',1-ease(t,65,68))
   }
  }else{
   const flip=ease(t,90,94.7),toTower=ease(t,86,95),settle=ease(t,94,100)
   pose('base',319,78)
   armX=323;armY=190;armScale=.53+.47*ease(t,95.6,100)
   const x=189+115*fall+75*toTower,y=90+48*fall+34*toTower+30*settle
   pose('ship',x,y,90-90*flip,1.51-.32*toTower,58)
   if(t<85){
    text=tag(25,38,'二级  /  '+(t<82?'防热面迎风':'气动减速'),gold)
     +label(398,309,'发动机关闭')
   }else{
    text=tag(25,40,t<88?'腹部朝下':t<90?'启动着陆发动机':t<94?'抬头翻转':t<100?'塔旁制动':'飞船捕获完成',gold)
     +label(25,293,'一级已回收',mint)
    if(active(88,100))text+=label(26,85,'工作台数  '+count,'#fff',19)
   }
  }
  if(ground){
   pose('arm',armX,armY,0,armScale)
   set('arm','opacity',t<14?1-climb:split?drift:approach)
  }
  if($('hf-labels').dataset.frame!==String(i)){
   $('hf-labels').innerHTML=text
   $('hf-labels').dataset.frame=i
  }
  const first=t<3?'待机':t<6?'启动建压':t<18?'上升点火':t<30?'部分工作':t<35?'返场点火':t<41?'返场滑行':t<46?'着陆点火':'塔臂已捕获'
  const second=t<22?'待机':t<26?'热分离点火':t<50?'加速上升':t<54?'关机滑行':t<57?'入轨点火':t<60?'在轨滑行':t<65?'释放卫星':t<70?'绕地飞行':t<73?'离轨点火':t<77?'离轨滑行':t<85?'再入减速':t<88?'横卧下降':t<100?'着陆 · '+count+' 台':'塔臂已捕获'
  return {phase,clock,caption,first,second}
 }
 return {frames,windows,draw}
})()
