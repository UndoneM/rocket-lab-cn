// Schematic downrange recovery. The axis expands short coast and separation intervals.
(()=>{
 const $=id=>document.getElementById(id)
 const slider=$('time'),play=$('play-flight')
 const coldWindows=[[[5,29],[53,60],[67,74]],[[40,77],[85,90]]]
 const coldFrames=[
  [0,'发射台待机','两级连接，发动机都未点火。整流罩内装着卫星，发射台支承整箭。'],
  [5,'一级点火','一级先建立推力，箭体暂时仍在台上。二级发动机保持关闭。'],
  [8,'起飞与转弯','一级推着二级和卫星一起上升。整流罩保护载荷，二级随整箭转弯。'],
  [29,'一级关机','一级主机关机，尾焰消失。两级仍然连接，依靠已有速度向前飞。'],
  [33,'两级分离','级间连接解除。两级都在滑行，二级先拉开安全距离，一级开始调整姿态。'],
  [36,'级间拉开距离','二级喷管已经退出级间段。两级分开后，二级发动机才会启动。'],
  [40,'二级首次点火','二级发动机启动，继续加速。一级靠惯性飞向下游回收区，主发动机关闭。'],
  [46,'整流罩分离','离开稠密大气后，整流罩的两半向外打开并脱离。卫星仍固定在二级上。'],
  [49,'载荷露出','整流罩与卫星分开。卫星底部的适配器仍与二级连接，继续传递推力。'],
  [53,'一级再入点火','一级发动机短时工作，减小进入稠密大气时的速度。二级仍在加速。'],
  [60,'一级气动下降','再入点火结束。一级用栅格舵修正姿态，二级继续沿入轨方向飞行。'],
  [67,'一级着陆点火','一级再次点火减速，临近甲板才展开着陆腿。二级还在推动卫星。'],
  [71,'展开着陆腿','一级在低空展开着陆腿，发动机继续减速，直到接触甲板。'],
  [74,'一级落船','着陆腿接触甲板，一级关机。一级已回收，二级仍有自己的入轨任务。'],
  [77,'二级首次关机','二级进入滑行段。卫星和二级一起沿轨道运动，失去尾焰并不会停止飞行。'],
  [85,'二级再次点火','本图选用需要二次点火的任务。二级再次加速，调整轨道，一级保持停机。'],
  [90,'二级再次关机','入轨点火结束。二级与卫星共同滑行，等候释放。'],
  [94,'载荷分离','卫星与二级脱离，逐渐拉开距离。二级发动机保持关闭。'],
  [97,'星箭拉开距离','卫星离开适配器，二级保持停机。拉开距离后，卫星逐渐展开太阳翼。'],
  [100,'卫星独立飞行','卫星展开太阳翼，开始独立飞行。一级已落船，二级和卫星沿各自的轨道运行。']
 ]
 const show=(id,active)=>$(id).style.display=active?'':'none'
 const move=(id,transform)=>$(id).setAttribute('transform',transform)
 const clamp=x=>Math.max(0,Math.min(1,x))
 const between=(t,a,b)=>clamp((t-a)/(b-a))
 const smooth=x=>x*x*(3-2*x)
 const mix=(u,v,x)=>u+(v-u)*x
 let windows=coldWindows,frames=coldFrames,hot=false
 const on=(t,i)=>windows[i].some(([a,b])=>a<=t&&t<b)
 const rad=Math.PI/180
 const scale=.54
 const scene=$('launch')
 $('stars').innerHTML=Array.from({length:107},(_,i)=>`<circle cx="${i*193%620}" cy="${(i*i*37+7*i)%189}" r="${.4+i%5*.16}" fill="#b6dbe8" opacity=".54"/>`).join('')
 $('ripples').innerHTML=Array.from({length:76},(_,i)=>`<path d="M${i*157%620} ${297+i*i%48}h${4+i%16}" stroke="#9ee9ee" opacity=".19"/>`).join('')
 function setBars(){
 scene.querySelectorAll('.burn-bars i').forEach((row,i)=>{
  row.innerHTML=windows[i].map(([a,b])=>`<span style="left:${a}%;width:${b-a}%"></span>`).join('')
 })
 }
 function track(id,trail){
  const route=$(id),length=route.getTotalLength(),trace=$(trail)
  trace.setAttribute('d',route.getAttribute('d'))
  return fraction=>{
   const d=length*fraction
   trace.setAttribute('stroke-dasharray',d+' '+(length+1))
   const a=route.getPointAtLength(Math.max(0,d-.2)),b=route.getPointAtLength(Math.min(length,d+.2))
   const pt=route.getPointAtLength(d)
   return {x:pt.x,y:pt.y,angle:Math.atan2(b.x-a.x,a.y-b.y)/rad}
  }
 }
 const rise=track('ascent-route','trail'),back=track('return-route','return-trail')
 const split=rise(1)
 const stack=p=>({x:p.x+54*scale*Math.sin(rad*p.angle),y:p.y-54*scale*Math.cos(rad*p.angle),angle:p.angle})
 const start=stack(split)
 $('orbit-route').setAttribute('d',`M${start.x} ${start.y} C314 62 425 41 549 46`)
 const orbit=track('orbit-route','orbit-trail')
 const transform=({x,y,angle})=>`translate(${x} ${y}) rotate(${angle}) scale(${scale})`
 function status(id,text,firing){
  const node=$(id)
  node.textContent=text
  node.classList.toggle('burning',firing)
 }
 let previous=-1
 function draw(){
  const t=slider.valueAsNumber
  const i=frames.findLastIndex(([at])=>t>=at)
  const hot1=on(t,0),hot2=on(t,1)
  scene.style.setProperty('--flight-pos',t+'%')
  $('flight-prev').disabled=t===0
  $('flight-next').disabled=t===100
  if(hot){
   const {phase,clock,caption,first,second}=StarFlight.draw(t,i)
   if(i===previous)return
   previous=i
   status('first-state',first,hot1)
   status('second-state',second,hot2)
   $('phase').textContent=phase
   $('phase-clock').textContent=clock
   $('caption').textContent=caption
   $('hot-desc').textContent=phase+'。'+caption
   slider.setAttribute('aria-valuetext',`${clock}，${phase}，一级${first}，二级${second}`)
   return
  }
  const ascent=rise(between(t,8,33)**1.32)
  if(t<=8)ascent.angle=0
  const u=between(t,33,74)
  const first=back(.34*u+.66*smooth(u))
  const progress=between(t,33,100)
  const second=orbit(progress+.27*(1-(1-progress)**5-progress))
  second.angle=mix(split.angle,second.angle,smooth(between(t,33,36)))
  if(t>=33){
   first.angle=mix(split.angle,-63,smooth(between(t,33,47)))+63*smooth(between(t,47,70))
  }
  move('booster',transform(t<33?ascent:first))
  move('upper-stage',transform(t<33?stack(ascent):second))
  show('upper-detail',t>=33)
  show('plume',hot1)
  show('upper-plume',hot2)
  show('fins',t>=43)
  show('legs',t>=71)
  show('launch-haze',t>=5&&t<11)
  move('upper-plume',`translate(0 14) scale(1 ${.45+.55*between(t,40,47)}) translate(0 -14)`)
  const length=t<8 ? .32 : t<29 ? mix(.32,1,between(t,8,11)) : t<60 ? .74 : mix(.85,.14,between(t,67,74))
  move('plume',`translate(0 45) scale(1 ${length}) translate(0 -45)`)
  const open=between(t,46,52)
  show('fairing',open<1)
  $('fairing').style.opacity=clamp((1-open)*3)
  for(const [id,side] of [['fair-left',-1],['fair-right',1]]){
   move(id,`translate(${side*open*53} ${open*48}) rotate(${side*open*38} 0 -52)`)
  }
  const drift=smooth(between(t,94,100))
  move('orbit-payload',`translate(${-4*drift} ${-53-42*drift})`)
  show('wings',t>97)
  move('wings',`scale(${smooth(between(t,97,100))} 1)`)
  if(i===previous)return
  previous=i
  const [,phase,caption]=frames[i]
  const firstText=t<5?'待机':t<8?'点火建压':t<29?'上升点火':t<33?'主机关机':t<53?'无动力飞行':t<60?'再入点火':t<67?'气动下降':t<74?'着陆点火':'已落船 · 停机'
  const secondText=t<8?'待机':t<33?'随箭 · 待机':t<40?'分离滑行':t<77?'首次点火':t<85?'关机滑行':t<90?'再次点火':t<94?'关机滑行':'已释放载荷'
  status('first-state',firstText,hot1)
  status('second-state',secondText,hot2)
  $('phase').textContent=phase
  $('caption').textContent=caption
  $('scene-description').textContent=phase+'。'+caption
  slider.setAttribute('aria-valuetext',`${phase}，一级${firstText}，二级${secondText}`)
 }
 let request=0,origin,rate=310
 function pause(){
  cancelAnimationFrame(request)
  request=0
  play.textContent=slider.valueAsNumber===100?'重播':'播放'
 }
 function animate(now){
  slider.value=Math.min(100,(now-origin)/rate)
  draw()
  if(slider.valueAsNumber===100)pause()
  else request=requestAnimationFrame(animate)
 }
 play.onclick=()=>{
  if(request){pause();return}
  if(slider.valueAsNumber===100)slider.value=0
  origin=performance.now()-slider.valueAsNumber*rate
  play.textContent='暂停'
  request=requestAnimationFrame(animate)
 }
 const positions={cold:0,hot:0}
 function choose(mode,at){
  positions[hot?'hot':'cold']=slider.valueAsNumber
  hot=mode==='hot'
  scene.dataset.flight=mode
  frames=hot?StarFlight.frames:coldFrames
  windows=hot?StarFlight.windows:coldWindows
  rate=hot?460:310
  previous=-1
  slider.value=at??positions[mode]
  for(const btn of scene.querySelectorAll('[data-flight-mode]')){
   btn.setAttribute('aria-pressed',btn.dataset.flightMode===mode)
  }
  $('cold-scene').style.display=hot?'none':''
  $('hot-scene').style.display=hot?'':'none'
  $('phase-clock').textContent='海上回收示意 · 非等时'
  $('flight-note').innerHTML=hot?'<a href="#ss">星舰第 16 飞 ↗</a>　时间为节点约时，动作慢放或压缩。青色记一级，橙色记二级。':'青色为一级点火，橙色为二级点火。海上回收示意，时间非等比。'
  $('jump-ship').textContent=hot?'二级回收':'二级入轨'
  setBars()
  pause()
  draw()
 }
 for(const btn of scene.querySelectorAll('[data-flight-mode]'))btn.onclick=()=>choose(btn.dataset.flightMode)
 for(const link of document.querySelectorAll('[data-replay]'))link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  choose(link.dataset.replay,+link.dataset.at)
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play.click()
 })
 function seek(at){slider.value=at;pause();draw()}
 $('jump-separation').onclick=()=>seek(hot?22:33)
 scene.querySelectorAll('a[href="#separation"]').forEach(a=>a.addEventListener('click',pause))
 $('jump-booster').onclick=()=>seek(hot?41:67)
 $('jump-ship').onclick=()=>seek(hot?77:85)
 slider.oninput=()=>{pause();draw()}
 slider.onpointerdown=pause
 function step(dir){
  const t=slider.valueAsNumber
  const next=dir>0?frames.find(([s])=>s>t):frames.findLast(([s])=>s<t)
  if(next){slider.value=next[0];pause();draw()}
 }
 $('flight-prev').onclick=()=>step(-1)
 $('flight-next').onclick=()=>step(1)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
 choose('cold',0)
})()
