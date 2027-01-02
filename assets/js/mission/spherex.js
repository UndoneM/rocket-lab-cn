// SPHEREx. The planned launch clock is independent of the editable flight models.
(()=>{
 const host=document.getElementById('mission')
 const {teal,ink,blue,rust,fix:f,label:L,line,dot,seq,chart,path}=HandbookStudy
 const {sqrt,sin,cos,asin,acos,PI,exp,log,abs,floor}=Math,rad=PI/180
 const q=s=>host.querySelector(s),all=s=>[...host.querySelectorAll(s)]
 const base='https://science.nasa.gov/blogs/spherex/2025/03/11/'
 const article='https://arxiv.org/html/2511.02985v1'
 const credit='NASA/JPL-Caltech'
 const link=(s,url)=>`<a href="${url}" target="_blank" rel="noopener">${s}</a>`
 const paper=(name,anchor)=>link('任务论文 · '+name,article+anchor)
 const pages=[
  ['flight','发射分级','一级落地时，二级还在推望远镜吗？'],
  ['orbit','巡天轨道','倾角为什么要越过 90°？'],
  ['power','供电热控','沿晨昏线飞，就能一直晒到太阳吗？'],
  ['point','姿态成像','一圈能拍几次，星像能有多稳？'],
  ['map','光谱成图','六片探测器怎样测出 102 个光谱通道？']
 ]
 const names=pages.map(p=>'mission-'+p[0])
 const defaults={...GroundBook.defaults,event:13,load:2,...BurnCase.defaults,warm:90,passes:2,eff:70,a:7037.4,i:97.951,days:180,decl:0,power:400,margin:10,angle:35,exposure:116.9,jitter:.15,bias:0,band:1,step:8,spacing:11.8}
 let state={...defaults}
 const plot=(id,alt,h=290,dark=false)=>`<svg id="ms-${id}" class="ms-plot ${dark?'ms-dark':''}" viewBox="0 0 440 ${h}" role="img" aria-label="${alt}"></svg>`
 const figure=(id,alt,note,h,dark)=>`<figure>${plot(id,alt,h,dark)}<figcaption>${note}</figcaption></figure>`
 const control=(key,name,min,max,step,unit='',digits=0)=>`<label>${name}<output></output><input type="range" data-ms="${key}" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${defaults[key]}" data-unit="${unit}" data-digits="${digits}"></label>`
 const choices=items=>'<div class="ms-choices">'+items.map(([name,obj])=>`<button type="button" data-set='${JSON.stringify(obj)}'>${name}</button>`).join('')+'</div>'
 const note=(s,title='反例')=>`<div class="ms-caution"><b>${title}</b><p>${s}</p></div>`
 const work=(id,title,math,extra='')=>`<div class="ms-panel"><b>${title}</b><div class="ms-eq">${math}</div><p id="ms-${id}"></p>${extra}</div>`
 const results=id=>`<div id="ms-${id}" class="ms-results"></div>`
 const cites=(...s)=>'<div class="ms-cites">'+s.join('')+'</div>'
 const reach=(id,s)=>`<a href="#${id}">${s} →</a>`
 const out=(id,v)=>q('#ms-'+id).innerHTML=v
 const stats=(id,pairs)=>out(id,pairs.map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join(''))
 const clock=t=>(t<0?'−':'+')+String(floor(abs(t)/60)).padStart(2,'0')+':'+String(abs(t)%60).padStart(2,'0')
 const events=[
  [-2100,'煤油和一级液氧开始加注','地面加注系统控制流量、排气和液位。低温管路开始收缩，连接处既要保持密封，也要允许相对位移。'],
  [-960,'二级开始加注液氧','地面管路分别服务两级。按计划二级液氧比一级晚 19 分钟开始加注，不能据此推算两级氧箱容积之比。'],
  [-420,'发动机预冷','先让供给管路和泵入口降温，减少低温液体接触暖壁时的汽化。预冷和发动机点火是两个事件。'],
  [-60,'最后自检与贮箱增压','此时夹持机构仍在传力。地面脐带即将撤收，供电切换和箭上自主检查都要完成。'],
  [-3,'点火时序启动','箭体仍受发射台约束。点火指令与松开支承有时间差，不能从指令时刻直接积分自由飞行速度。'],
  [0,'离开发射台','一级九台梅林发动机的推力经尾段、箱段和级间段传向上部。载荷适配器开始承担望远镜随箭加速所需的力。'],
  [68,'最大动压 Max Q','空气密度随高度降低，速度仍在增加，两种效应在这里平衡，动压达到峰值。最大弯矩未必同时出现，还要看迎角、力臂和惯性载荷。'],
  [136,'一级主机关机','推力卸载后，结构储存的弹性能仍可引起振动。一级和二级按计划还连接约 4 秒。'],
  [140,'两级分离','上部组合体和一级解除机械连接。两者此刻都有惯性速度，此后受力和任务分开。'],
  [148,'二级首次点火','真空梅林推动二级和两组载荷。一级已不再把自身发动机的推力传给望远镜。'],
  [153,'一级返场反推开始','一级要改变沿航向的运动，二级继续加速。观察下方两条时间线，两个发动机系统可以同时工作。'],
  [180,'整流罩分离','望远镜不再由整流罩包围，但仍通过适配器和二级一起飞行。此时一级正在返场反推。'],
  [208,'一级返场反推结束','这段反推按计划持续 55 秒。后面的返回过程还包括其他动作，灰色区间也包含返回阶段未单列的点火。'],
  [474,'一级在陆地着陆','一级落在范登堡 4 号着陆区，支腿开始把载荷传给地面。此时二级按计划还要继续推 22 秒。首页海上回收图展示的是另一种任务。'],
  [496,'二级首次关机','发动机关闭后，地球引力仍能改变速度方向。二级和载荷一同滑行，等待下一次启动。'],
  [2368,'二级再次点火','31 分 12 秒的计划滑行结束。再次点火会改变速度矢量，仅凭点火时长不能推出实际速度增量。'],
  [2410,'二级再次关机','第二段计划燃烧 42 秒。关机时刻和星箭分离之间仍留有 106 秒，两件事不能合并记账。'],
  [2516,'SPHEREx 分离','望远镜开始独立飞行。机械分离、建立通信、确认供电和开始科学观测分别需要证据。四颗 PUNCH 仍有独立的释放顺序。'],
  [3136,'首组 PUNCH 分离','同一次发射服务两项科学任务。SPHEREx 看红外天空，PUNCH 的四颗小卫星协同观察太阳外层大气。'],
  [3187,'第二组 PUNCH 分离','JPL 确认四颗 PUNCH 均已分离并建立通信。SPHEREx 在当地时间 21:31 与地面建立通信，距当地时间 20:10 起飞约 81 分钟。下一步转向 SPHEREx 的在轨参数，研究为什么这条轨道适合巡天。']
 ]
 const flight=`
 <p>2025 年 3 月 11 日当地时间 20:10，猎鹰 9 号从美国范登堡 SLC-4E 升空。整流罩里有一台 SPHEREx 红外望远镜和四颗 PUNCH 卫星。先沿结构看谁在推谁，再沿时间看哪一级还在工作。</p>
 <div class="ms-duo">
 <figure><img src="assets/media/spherex-lift.webp" alt="范登堡夜间发射现场，猎鹰 9 号在尾焰中离开发射塔" width="1100" height="619" style="height:auto"><figcaption>发射现场 · NASA+。北京时间为 2025 年 3 月 12 日 11:10。下图以起飞为零点，列出发射前计划中的近似时刻。</figcaption></figure>
 <div><div class="ms-evidence">发射前公布的近似时刻　/　分 : 秒</div><h4 id="ms-eventTitle"></h4>
 ${control('event','按事件切换',0,events.length-1,1)}
 ${choices([['加注',{event:0}],['分级',{event:8}],['着陆',{event:13}],['再点火',{event:15}],['星箭分离',{event:17}]])}
 <p id="ms-eventText" aria-live="polite"></p></div></div>
 <div class="ms-duo">
 ${figure('clock','一级和二级在同一时间轴上的工作区间及后段部署时刻','上下两幅分别放大前 9 分钟和后续 45 分钟。橙色为已列出的动力段，灰色为其余阶段。金线随事件移动，节点滑块按事件等距排列。',305,true)}
 <div>${work('delta','手算一　两级在什么时候各自工作？','Δt = t<sub>后</sub> − t<sub>前</sub><br>8 × 60 + 16 − (7 × 60 + 54) = 22 s')}
 <small>按计划，一级着陆比二级首次关机早 22 秒。这说明一级落地时二级仍在提供推力。要判断望远镜的速率变化，还得看重力与推力在速度方向上的分量。直播记录确认一级着陆、二级关机及望远镜分离，新闻发布时间不当作遥测时刻。</small></div></div>
 <details><summary>本页选取的 20 个节点　从地面加注到最后一组载荷分离</summary><div class="ms-log">${events.map(([t,n],j)=>`<button type="button" data-event="${j}"><span>T${clock(t)}</span>${n}</button>`).join('')}</div></details>
 <h4>适配器究竟承受多大的轴向力？</h4>
 <div class="ms-duo">${figure('force','望远镜自由体图及轴向支承力随加速度的变化','只取望远镜本体。青箭头是适配器合力，橙箭头是重力。向上为正。滑块给定独立的假设工况，不从发射影像估读加速度。',265)}
 <div>${control('load','向上坐标加速度 a/g₀',-1,4,.1,'',1)}${choices([['自由落体',{load:-1}],['静止支承',{load:0}],['向上加速',{load:2}]])}
 ${work('forceCalc','手算二　加速度计读的是什么？','N − mg = ma<br>N = m(a + g)，比力 = N/m')}
 </div></div>
 ${note('如果把加速度计的 3 g 读数当作向上的坐标加速度，再加一次重力，就会算出 4 mg 的接口力。按这里的模型，仪表读 3 g 时坐标加速度只有 2 g。自由落体时仪表接近零，重力仍然存在。')}
 <p>质量取论文表 1 的 499.9 kg。此处取近地 g ≈ g₀ = 9.80665 m/s²，忽略其他外力和转动。工程中的接口载荷还包括弯矩、分离冲击与振动。把合力均分给紧固件，需要另证刚度和受力对称。</p>
 <h4>同样点火 42 秒，能获得同样的速度增量吗？</h4>
 <p>按计划，二级再次点火的时段为起飞后 39 分 28 秒至 40 分 10 秒，时间表给出了一个可核对的区间。沿用这 42 秒，另设一台假想发动机。基准工况假设喷管出口静压等于环境压强，压力推力为零。此时有效排气速度等于出口喷速，由下方“焓降与推力”的气体模型算得 3,000 m/s。滑块中的质量包含箭体、剩余推进剂和全部未分离载荷。这组数不代表梅林发动机或本次飞行遥测。</p>
 <div class="ms-duo">
 ${figure('burn','相同燃烧时长下的速度增量与初始加速度近似','青线随质量减小而积分，橙虚线固定使用点火前的质量。蓝虚线为 20 t、50 kg/s、3,000 m/s 的基准，默认与青线重合。先选“基准”，再选“双倍质量”，比较同一冲量的效果。')}
 <div>${control('mass','点火前组合体质量',12,40,1,' t')+control('flow','每秒消耗推进剂',20,80,1,' kg/s')}
 <details><summary>喷管与结构共用的工况</summary>
 ${control('temp','气体总温',2600,4400,50,' K')+control('ratio','总压 / 出口静压',4,100,1)+control('eta','喷管效率',60,100,1,'%')+control('seconds','结构取样时刻',0,42,1,' s')}
 <small>总温、压力比与效率决定有效排气速度。取样时刻决定结构读数与假想卸载时刻，速度增量始终对全段积分。</small></details>
 ${choices([['基准',{...BurnCase.defaults}],['双倍质量',{mass:40,flow:50}],['只减流量',{flow:25}]])}
 ${work('burnCalc','手算三　时间先换成耗量，再换成速度','m(t) = m₀ − ṁt，F = cṁ<br>Δv = ∫₀ᵗ F/m(u) du = c ln[m₀/m(t)]')}
 </div></div>
 ${note('取基准发动机，两次都烧 42 秒、每秒都消耗 50 kg。起始质量由 20 t 增到 40 t，总冲量仍为 6,300 kN·s。由于相同的力要推动更大的质量，速度增量却下降。若要进一步还原实际飞行，还需推力方向和外力随时间的变化。')}
 <h4>适配器分担了多少推力？</h4>
 <p id="ms-chain"></p>
 <div class="ms-cites">${reach('feed','泵与管路')+reach('enthalpy','焓降与推力')+reach('shell','筒段内力')+reach('fem','接口有限元')+reach('ringdown','关机振动')}</div>
 ${cites(link('NASA Glenn · 变质量动量平衡','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ideal-rocket-equation/'),reach('weighted','对照分段比冲'),link('NASA · 计划节点',base+'key-milestones-for-tonights-launch-2/'),link('起飞记录与照片',base+'liftoff-of-spherex-punch-missions-2/'),link('一级陆地回收',base+'first-stage-sticks-the-landing-second-stage-engine-cuts-off-3/'),link('JPL · 双任务结果','https://www.jpl.nasa.gov/news/nasa-launches-missions-to-study-sun-universes-beginning/'),reach('spectrum','核对接口随机振动'),reach('systems','查看地面与两级接口'))}`
 function drawFlight(){
  const {event:j,load}=state,[t,name,txt]=events[j]
  q('[data-ms=event]').previousElementSibling.value=(j+1)+' / '+events.length
  out('eventTitle','T'+clock(t)+'　'+name);out('eventText',txt)
  all('[data-event]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.event===j))
  const white='#e8f6fd',gold='#ffce77',muted='#638498'
  let art=''
  for(const [a,b,y,ticks] of [[0,540,62,[0,120,240,360,480,540]],[540,3240,220,[540,1080,1620,2160,2700,3240]]]){
   const X=s=>80+332*(s-a)/(b-a)
   const row=(name,l,r,sy,col=muted)=>L(12,sy+5,name,'start',white)+line(X(l),sy,X(r),sy,col,13)
   const burn=(l,r,sy)=>line(X(l),sy,X(r),sy,'#ff994e',13)
   art+=L(12,y-34,a?'09–54 分钟　滑行与释放':'00–09 分钟　两级并行','start','#7ee3d7',15)
   art+=ticks.map(s=>line(X(s),y-11,X(s),y+53,'#325267')+L(X(s),y+73,s/60,'middle',white)).join('')
   if(!a)art+=row('一级',0,474,y)+burn(0,136,y)+burn(153,208,y)+row('二级',0,540,y+40)+burn(148,496,y+40)+dot(X(474),y,gold,5,ink)+dot(X(496),y+40,gold,5,ink)
   else art+=row('二级',540,3187,y)+burn(2368,2410,y)+row('载荷',540,3187,y+40)+[2516,3136,3187].map(s=>dot(X(s),y+40,gold,4,ink)).join('')
   if(t>=a&&t<=b)art+=line(X(t),y-19,X(t),y+55,gold,2)
  }
  if(t<0)art+=L(414,28,'仍在倒数','end',gold)
  out('clock',art)
  out('delta',j===0?'这张表从起飞前 38 分钟的加注许可检查开始，这里从加注节点读起。':'从上一节点“'+events[j-1][1]+'”到当前节点，相隔 '+(t-events[j-1][0])+' s。'+(j===13?'再往后 22 s，才到二级首次关机。':'对照橙色工作段，两个事件的间隔未必是一次完整的燃烧时间。'))
  const {mass,flow,c,force,t:tt,kg,acc,N:contact}=BurnCase.model(state)
  const dv=(t,m=mass,w=flow,speed=c)=>-speed*Math.log1p(-w*t/(m*1000))
  const approx=t=>force*t/(mass*1000)
  const tick=Math.max(100,Math.ceil(dv(42)/250)*50)
  const axis=chart([0,7,14,21,28,35,42],seq(6,i=>i*tick),'点火后时间 / s','理想速度增量 / (m/s)')
  out('burn',axis.axes+axis.curve(t=>dv(t,20,50,3000),blue,5,'2 4')+axis.curve(approx,rust,2,'6 4')+axis.curve(t=>dv(t),teal,2.6)+dot(axis.X(42),axis.Y(dv(42)),teal,4))
  out('chain',`在点火后 ${tt} s，组合体剩余 ${kg} kg，沿推力方向的比力为 ${f(force/1000,2)} kN ÷ ${f(kg/1000,3)} t ≈ ${f(acc,3)} m/s²。只有其中 ${f(contact/1000,3)} kN 用来推着 499.9 kg 的望远镜加速。其余部分使二级、其他载荷和剩余推进剂加速。这里忽略转动、气动与结构弹性，和上面近地面假设的加速度相互独立。`)
  out('burnCalc',`当前 c = ${f(c,1)} m/s。耗量 = ${flow} × 42 = ${flow*42} kg，末质量为 ${mass*1000-42*flow} kg。推力 ${+f(force/1000,2)} kN，冲量 ${+f(force*42/1000,2)} kN·s。代入质量比得 ${f(dv(42))} m/s。初始加速度乘以 42 秒得到 ${f(approx(42))} m/s，低估 ${f(dv(42)-approx(42))} m/s。`)
  const G=499.9*9.80665/1000,N=G*(1+load)
  const arrow=(x,y,dy,c)=>abs(dy)<.1?'':line(x,y,x,y+dy,c,3)+`<path fill="${c}" d="M${x} ${y+dy}l-5 ${-Math.sign(dy)*9}h10Z"/>`
  const X=v=>207+40*v+40,Y=v=>217-v*7
  out('force',L(86,25,'单体受力')+'<path d="M48 111h77l-17 32H65Z M65 147h43v18H65Z" fill="#b0cdd2" stroke="'+ink+'"/>'+arrow(86,106,-N*2.3,teal)+arrow(86,169,G*2.3,rust)+L(85,97-N*2.3,'N','middle',teal)+L(85,201,'mg','middle',rust)+
   L(204,25,'支承力 N / kN','start')+seq(6,i=>line(207,Y(i*5),407,Y(i*5),'#cfdfe3')+L(199,Y(i*5)+4,5*i,'end')+L(X(i-1),236,i-1)).join('')+line(207,Y(0),407,Y(5*G),teal,3)+dot(X(load),Y(N),rust)+L(306,257,'坐标加速度 a / g₀'))
  out('forceCalc','N = 499.9 × ('+f(load,1)+' + 1) × 9.80665 N ≈ '+f(N)+' kN。加速度计沿轴线读 '+f(load+1,1)+' g₀。')
 }
 const mu=398600.44,R=6378.137,J2=.00108262668,sun=360/365.2422
 function orbitModel(a,i,days){
  const n=sqrt(mu/a**3),T=2*PI/n,speed=n*a
  const K=1.5*J2*n*(R/a)**2*86400/rad
  const rate=i===90?0:-K*cos(i*rad),delta=(rate-sun)*days
  return {n,T,speed,K,rate,delta}
 }
 const orbitControls=()=>control('a','半长轴 a',6800,7500,.1,' km',1)+control('i','倾角 i',90,103,.001,'°',3)+control('days','经过时间',0,365,1,' 天')
 const orbitPresets=()=>choices([['论文参数',{a:7037.4,i:97.951,days:180}],['正极轨 · 90 天',{i:90,days:90}],['基准升高 200 km',{a:7237.4,i:97.951,days:180}]])
 const orbit=`
 <p>分离后，望远镜需要让遮光罩长期挡住太阳。把轨道想成绕地球的一个钢圈。卫星沿圈运动，从南向北穿过赤道的交点叫升交点。钢圈本身还要跟着太阳的平均方向，每天向东转约 0.986°。这两种转动的周期，一个约 98 分钟，一个约一年。</p>
 <p>下图默认采用任务论文表 1 的半长轴 7,037.4 km、倾角 97.951° 和偏心率 0.00034。近圆近似下取 e = 0。任务新闻常写约 650 km 高度，半长轴从地心量起，不能把 650 直接代入下面的式子。</p>
 <div class="ms-duo">
 ${figure('plane','升交点的地心方位与相对太阳方向漂移，以及倾角对进动速率的影响','从北极上空看，金线是平太阳方向，青线是升交点方向，白虚线是保持早晨 6 点所需的方向。下图两线相交处满足一阶同步条件。',396,true)}
 <div>${orbitControls()}${orbitPresets()}<button type="button" id="ms-match">按当前半长轴求同步倾角</button>
 <small>初始升交点地方平太阳时取 06:00。角度从任意共同零点起算。这里改变的是假设轨道，后面供电和成像页会沿用这些数。</small></div></div>
 ${results('orbitStats')}
 <div class="ms-duo">${figure('phase','等间隔时间标记的圆轨道与半圈所需的时间','地心在圆心，八个小点等分一个周期。金色弧表示从二级首次关机到计划再点火的时间，假设全程已在这条圆轨道上。',260)}
 <div>${work('period','手算一　从半长轴到周期','v²/a = μ/a²，n = v/a = √(μ/a³)<br>T = 2π/n，v = na')}
 <small>取 μ = 398,600.44 km³/s²。n 是沿轨道的平均角速度，单位 rad/s。轨道面进动角速度另记为 Ω̇。</small></div></div>
 ${note('从 08:16 到 39:28 只隔了 1,872 s。即使假定滑行段就是当前圆轨道，也还没飞半圈。不能凭“二级点了两次火”认定这是一次完整的霍曼半椭圆转移。要重建真实轨迹，至少还需要状态矢量及各次点火前后的速度。')}
 ${work('rate','手算二　把地球的赤道隆起变成节点速率','Ω̇ = −(3/2) J₂ n (R/a)² cos i<br>ΔΩ = (Ω̇ − 360°/365.2422 天) × 天数<br>升交点地方时的累计偏移 = 4 min/° × ΔΩ')}
 <p>取地球赤道半径 R = 6,378.137 km，J₂ ≈ 0.00108263。先按弧度每秒计算，再乘 86,400 × 180/π 换成度每天。地方平太阳时以平太阳为参照，时角每变化 360° 对应 24 小时，所以每度对应 4 分钟。地球相对恒星的自转周期则约为 23 小时 56 分。表中偏移量没有折回到 24 小时内。</p>
 <details><summary>推导　用刚体力矩的思路，算出系数 3/2 和 cos i</summary>
 <p>设 u 为从升交点起沿圆轨道量的角度。卫星的地轴方向坐标为 z = a sin i sin u。保留引力势中的二阶带谐项，单位质量的附加势能如下。圆轨道上 u 匀速变化，取一圈平均，sin²u 的平均值为 1/2。</p>
 <div class="ms-eq">U₂ = μJ₂R² [3(z/a)² − 1] / (2a³)<br>〈U₂〉 = μJ₂R² (3 sin²i − 2) / (4a³)</div>
 <p>把轨道环绕升交点方向虚转 di，力矩做功等于势能的负变化，故单位质量的节点轴力矩为 −∂〈U₂〉/∂i。单位质量角动量 h = na²。当轨道法向绕地轴转过 dΩ，角动量的微小改变量沿节点线，其在升交点方向的分量为 h sin i dΩ。</p>
 <div class="ms-eq">h sin i · Ω̇ = −3μJ₂R² sin i cos i / (2a³)<br>μ = n²a³，h = na²</div>
 <p>在非赤道轨道约去 sin i，便得到上式。倾角恰好 90° 时两侧引力矩的长期作用抵消。倾角超过 90° 后 cos i 为负，节点才向东进动。固定倾角时 Ω̇ 与 a 的 −7/2 次方成正比，升高后进动会变慢。</p></details>
 <div class="ms-caution"><b>为什么按论文参数算出来没有恰好同步？</b><p>把表中数字原样代入圆轨道一阶公式，得到约 0.97684°/天，与目标的 0.98565°/天相差约 0.00881°/天。按此差值外推半年约差 6.34 分钟。这里保留差异。表中参数的历元、平均与瞬时根数的口径以及高阶摄动，都需要用同一套定轨数据检查。这次外推不足以断言卫星实际漂移了多少。</p></div>
 ${cites(paper('表 1 与巡天设计','#S4'),link('MIT · 地球扁率与轨道摄动','https://ocw.mit.edu/courses/12-215-modern-navigation-fall-2006/37fb8d2b71b47907e81a54c35d39017b_12_215_lec21.pdf#page=15'),reach('propagate','比较两种轨道积分'),reach('visibility','求地面站过境'),reach('ranging','用测距反算'),reach('elements','查看空间根数'),reach('kepler','对照椭圆轨道时间'))}`
 function drawOrbit(O){
  const {T,K,n,speed,rate,delta}=O,{i,days,a}=state
  const target=sun*days-90,white='#e8f5fa',gold='#ffca6b',aqua='#64e7d6'
  const ray=(deg,r,c,width,dash)=>line(112+21*cos(deg*rad),111-21*sin(deg*rad),112+r*cos(deg*rad),111-r*sin(deg*rad),c,width,dash)
  const X=x=>44+(x-90)*28.2,Y=y=>356-y*62
  out('plane','<circle cx="112" cy="111" r="88" fill="none" stroke="#688599"/><circle cx="112" cy="111" r="38" fill="#235276" stroke="#628eaa"/>'+
   ray(target+90,88,gold,3)+ray(rate*days-90,85,aqua,5)+ray(target,96,white,1.8,'4 4')+
   L(112,116,'地球','middle',white)+L(231,46,days+' 天后','start',white,17)+
   L(231,82,'平太阳方向','start',gold)+L(231,108,'升交点方向','start',aqua)+L(231,134,'06:00 参考方向','start',white)+L(231,177,'差 '+f(delta,2)+'°','start',white,18)+
   L(15,220,'Ω̇ / (°/天)','start',white)+L(415,223,'金虚线　同步速率','end',gold)+
   [0,.5,1,1.5,2].map(y=>line(44,Y(y),411,Y(y),'#44657a')+L(36,Y(y)+4,y,'end',white)).join('')+
   [90,93,96,99,102].map(x=>L(X(x),377,x+'°','middle',white)).join('')+L(416,378,'i','end',white)+
   line(44,Y(sun),411,Y(sun),gold,2,'6 4')+path(seq(131,j=>[X(90+j/10),Y(-K*cos((90+j/10)*rad))]),aqua,2.6)+dot(X(i),Y(rate),aqua,5,white))
  const arc=1872/T*2*PI,point=u=>[128+98*cos(u),132-98*sin(u)]
  out('phase','<circle cx="128" cy="132" r="98" fill="none" stroke="#7194a7" stroke-width="2"/><circle cx="128" cy="132" r="'+(98*R/a)+'" fill="#d8ebed"/>'+
   `<path d="M128 132L226 132A98 98 0 0 0 ${point(arc).join(' ')}Z" fill="#e6ab364f" stroke="#b97a18" stroke-width="1.8"/>`+
   seq(8,j=>dot(...point(j*PI/4),teal,4)).join('')+dot(...point(arc),rust,6)+L(128,153,'地球')+
   L(249,63,'计划滑行','start')+L(249,90,'31 分 12 秒','start',teal,17)+L(249,135,'假想转过','start')+L(249,161,f(arc/rad,1)+'°','start',rust,18)+L(249,206,'半圈 '+f(T/120,1)+' 分','start'))
  stats('orbitStats',[['圆轨道速率',f(speed,3)+' km/s'],['一圈周期',f(T/60,2)+' min'],['节点进动',f(rate,5)+'°/天'],['累计地方时偏移',f(delta*4,2)+' min']])
  out('period',`n = √(398600.44 / ${f(a,1)}³) = ${n.toExponential(5)} rad/s。周期 ${f(T,1)} s，每天约 ${f(86400/T,2)} 圈。若匀速滑行 1,872 s，转过 360° × 1,872 / ${f(T,1)} ≈ ${f(arc/rad,1)}°。`)
  out('rate',`当前 Ω̇ = −${f(K,5)} × cos(${f(i,3)}°) ≈ ${f(rate,5)}°/天。经过 ${days} 天，ΔΩ ≈ ${f(delta,3)}°。模型反求 i = arccos(−0.985647 / ${f(K,5)}) ≈ ${f(acos(-sun/K)/rad,3)}°。`)
 }
 function lighting(O){
  const {i,decl,a,power}=state
  const sine=sin(i*rad)*cos(decl*rad)*sin((O.delta-90)*rad)+cos(i*rad)*sin(decl*rad)
  const beta=asin(Math.min(1,abs(sine))),critical=asin(R/a)
  const half=beta>=critical?0:acos(Math.min(1,sqrt(1-(R/a)**2)/cos(beta)))
  const dark=half/PI*O.T,lit=O.T-dark,need=271*O.T/3600,gen=power*lit/3600
  return {beta,critical,half,dark,lit,need,gen}
 }
 const powerPage=`
 <p>从太阳方向看，地球像一个圆盘，圆轨道的投影通常是椭圆。卫星从地球背面经过时，投影落进圆盘才会失去直射阳光。决定投影有多扁的角度叫 β，即太阳方向与轨道面的夹角。</p>
 <div class="ms-duo">
 ${figure('shade','从太阳看地球，前后两段轨迹与进入本影的弧段','上半段为地球背面的轨迹，下半段为近侧。只有背面落入圆盘的橙弧表示地影。金色虚线标出投影短半轴。下方时间条按匀速圆轨道显示，全圈的起点取日照段中心。',362,true)}
 <div><p id="ms-fromOrbit"></p>
 ${control('decl','太阳赤纬 δ',-23.4,23.4,.1,'°',1)}
 ${control('power','日照时可用电功率（假设）',200,650,5,' W')}
 ${choices([['分点',{decl:0}],['北半球冬至附近',{decl:-23.4}],['北半球夏至附近',{decl:23.4}]])}
 <small>赤纬用来比较季节，单独指定。上一页的天数只累计节点相对平太阳的漂移。两者组合用于工况对照，不对应特定日期的星历。</small></div></div>
 ${results('lightStats')}
 ${work('lightCalc','手算一　先判断有没有地影，再算会持续多久','β<sub>临界</sub> = arcsin(R/a)<br>若 |β| ≥ β<sub>临界</sub>，地影时间为 0<br>否则 t<sub>影</sub> = (T/π) arccos[√(1 − R²/a²) / cos β]')}
 <details><summary>推导　从轨道面法向量，到太阳看到的椭圆</summary>
 <p>在赤道惯性系，以春分点方向为 x 轴，北极方向为 z 轴。用 α 表示太阳赤经，δ 表示太阳赤纬。轨道法向与太阳方向的点积给出 sin β，初始地方时 06:00 对应 Ω − α ≈ −90°。这里用平太阳赤经近似真太阳赤经。</p>
 <div class="ms-eq">n̂ = (sin i sin Ω, −sin i cos Ω, cos i)<br>ŝ = (cos δ cos α, cos δ sin α, sin δ)<br>sin β = sin i cos δ sin(Ω − α) + cos i sin δ</div>
 <p>沿背面轨迹，从正背光处量轨道相位 u。投影坐标为 x = a sin u、y = a sin |β| cos u。离圆心最近时，投影半径 a sin |β|。它大于地球半径时，全圈都能看到太阳。</p>
 <div class="ms-eq">x² + y² = a²(1 − cos²β cos²u) = R²<br>cos u₀ = √(1 − R²/a²) / cos β<br>t<sub>影</sub> / T = 2u₀ / (2π)</div>
 <p>反余弦在计算中返回弧度。若 β = 0，投影退化为穿过地心的一条线，但只有背面那次穿越进入阴影。此处取平行光线和球形地球，忽略半影、大气折射及轨道偏心率。</p></details>
 <div class="ms-duo">
 ${figure('balance','一圈内发电、耗电与地影内耗电对比','横条长度表示能量。橙色段已经包含在全圈耗电里。电池在地影中要送出这部分能量，日照时再补回。',192)}
 <div>${work('balanceCalc','手算二　把瓦换成瓦时','E<sub>发</sub> = P<sub>日照</sub> (T − t<sub>影</sub>)/3600<br>E<sub>用</sub> = 271 T/3600<br>E<sub>影</sub> = 271 t<sub>影</sub>/3600')}</div></div>
 ${note('把可用功率拉到 200 W，即使全圈都有日照，也供不起 271 W 的连续负载。反过来，全圈发电大于耗电，仍需核对地影期间的储能、瞬时功率及充放电损失。这里把任务论文的 271 W 简化为恒定负载，没有推断真实电池容量。')}
 <h4>望远镜要冷，为什么还要专门给它加热？</h4>
 <div class="ms-duo"><div>
 <p>论文图 15 和第 V.2 节给出了在轨温度。三层锥形遮光罩从外到内约为 290、150、90 K。仪器先靠辐射冷却，再用小功率加热器稳住中波和短波红外焦面，工作温度分别约为 45 K 和 62 K。温度太高会抬升热背景，温度来回变化又会给标定带来麻烦。</p>
 ${control('warm','对照表面温度',45,290,1,' K')}
 ${choices([['外罩',{warm:290}],['内罩',{warm:90}],['冷端',{warm:45}]])}
 </div>${figure('radiate','相同面积和发射率下，灰体辐射出射度相对于 290 K 的比例','曲线为总辐射出射度的比值。圆点对应选中温度，虚线是把辐射错当成与温度成正比的结果。')}</div>
 ${work('radCalc','手算三　温度降低一半，总出射度降到几分之几？','M = εσT⁴，M(T)/M(290 K) = (T/290)⁴')}
 <p>辐射出射度 M 是每平方米表面向外发出的总辐射功率，单位 W/m²。发射率 ε 相同时，比值与面积无关。若比较总功率，还要乘各自的发射面积。实际层间净换热还取决于视角系数、反射、传导和两侧温度。特定红外波段内的功率需要按波长积分。不能把三个比例再相乘当成遮光罩的透过率。</p>
 ${cites(paper('表 1、冷却系统与在轨温度','#S5.SS2'),link('NASA Passive Thermal Control Engineering Guidebook','https://ntrs.nasa.gov/citations/20230013900'),reach('thermal','比较非稳态导热'))}`
 function drawPower(O,E){
  const {a,decl,warm,power}=state,{beta,half,critical,dark,lit,need,gen}=E
  const r=132,re=r*R/a,cx=220,cy=151,white='#d9f2ff',gold='#ffca67',green='#71e4cd',sm=r*sin(beta)
  const project=u=>[cx+r*sin(u),cy-sm*cos(u)]
  const arc=(a,b,c,w,d)=>path(seq(141,j=>project(a+(b-a)*j/140)),c,w,d)
  out('fromOrbit',`沿用${reach('mission-orbit','巡天轨道')}<br>a = ${f(a,1)} km，i = ${f(state.i,3)}°，节点相对平太阳累计偏移 ${f(O.delta)}°。`)
  const width=380*dark/O.T
  out('shade',`<circle cx="220" cy="151" r="${re}" fill="#164866" stroke="#4383a0"/>`+
   arc(-PI/2,PI/2,green,2.5,'6 4')+arc(PI/2,3*PI/2,green,3)+
   (half?arc(-half,half,'#ff995f',6):'')+
   line(cx,cy,cx,cy-sm,gold,1.5,'4 4')+dot(cx,cy-sm,gold,4,ink)+
   L(12,24,'|β| = '+f(beta/rad,1)+'°','start',gold,15)+
   line(30,313,410,313,gold,13)+(width?line(220-width/2,313,220+width/2,313,'#cd6332',13):'')+
   L(30,343,'日照 '+f(lit/60,1)+' min','start',gold)+L(410,343,'地影 '+f(dark/60,1)+' min','end',white))
  stats('lightStats',[['太阳与轨道面夹角',f(beta/rad,2)+'°'],['临界夹角',f(critical/rad,2)+'°'],['地影时间',f(dark/60,1)+' min'],['全圈能量差',f(gen-need,1)+' Wh']])
  out('lightCalc',`取 δ = ${f(decl,1)}°，|β| = ${f(beta/rad)}°。最近的投影半径为 ${f(a*sin(beta),1)} km，地球半径为 ${R} km。${half?'单侧半角 '+f(half,4)+' rad，地影时间为 '+f(O.T,1)+' × '+f(half,4)+' / π ≈ '+f(dark,1)+' s。':'背面轨迹没有进入地球投影内部。'}`)
  const bar=x=>110+x*300/Math.max(need,gen)
  out('balance',L(20,28,'单圈能量 / Wh','start')+L(20,70,'发电','start')+line(110,65,bar(gen),65,teal,20)+L(20,125,'耗电','start')+line(110,120,bar(need),120,blue,20)+(dark?line(bar(need*lit/O.T),120,bar(need),120,rust,20):'')+L(110,163,'0')+L(414,163,f(Math.max(need,gen),1),'end')+line(110,143,410,143,ink))
  out('balanceCalc',`发电 ${power} × ${f(lit,1)} / 3600 ≈ ${f(gen,1)} Wh。全圈耗电 ${f(need,1)} Wh，地影中约需 ${f(271*dark/3600,1)} Wh。要使收支持平，日照时至少需要 ${f(271*O.T/lit,1)} W。`)
  const {X,Y,curve,axes}=chart([45,90,150,210,250,290],[0,25,50,75,100],'温度 / K','相对出射度 / %'),fn=x=>100*(x/290)**4
  out('radiate',axes+curve(x=>100*x/290,rust,2,'5 4')+curve(fn)+dot(X(warm),Y(fn(warm)),rust))
  out('radCalc',`选中 ${warm} K 时，(${warm}/290)⁴ ≈ ${f(fn(warm)/100,6)}，即 ${f(fn(warm),3)}%。温度减半时仅剩 1/16，线性估计却给出 1/2。`)
 }
 const point=`
 <p>想象在一辆绕地球飞行的车上拍摄远方的灯。车在前进，镜头要对准恒星。SPHEREx 没有在轨推进系统，姿态机动靠四个反作用飞轮，双头星敏感器给出天球参考，陀螺测量角速率，磁力矩器借地磁场卸去积累的角动量。改变朝向和改变轨道是两件不同的事。</p>
 <div class="ms-cites"><a href="#attitude">三维姿态与视轴 →</a><a href="#wheels">转角与飞轮余量 →</a><a href="#determination">星测与陀螺 →</a><a href="#settling">从残振到曝光 →</a></div>
 <h4>先算一圈的时间给了谁</h4>
 <div class="ms-duo">
 ${figure('schedule','一圈中按转动、稳定、曝光和预留时间分配的示例节拍','第一条横带放大一次动作，第二条横带显示整圈。蓝色为转动，金色为稳定，青色为曝光，黑线右侧的深灰段为通信等活动预留，左侧浅色余段放不下下一次完整动作。',224)}
 <div>${control('angle','每次大转角 θ',20,70,1,'°')+control('exposure','单次曝光',60,160,.1,' s',1)+control('margin','每圈预留时间（假设）',0,30,1,'%')}
 ${choices([['典型大转角',{angle:35,exposure:116.9,margin:10}],['只增大转角',{angle:70}],['只缩短曝光',{exposure:80}]])}</div></div>
 ${results('timeStats')}
 ${work('timeCalc','手算一　一次完整动作要多久？','t<sub>转</sub> = (1.088 s/°) θ，t<sub>稳</sub> = 19.7 s<br>t<sub>组</sub> = t<sub>转</sub> + t<sub>稳</sub> + t<sub>曝</sub><br>N = ⌊T (1 − 预留比例) / t<sub>组</sub>⌋')}
 ${note('如果把整圈周期直接除以曝光时间，就默认相机可以瞬间转向和稳定。这里又做了相反的简化，每拍一次都安排一次大机动。实际常将 1 至 4 次曝光编成一组，中间用小步进，遇到日月地避让和数传还要重新排程。这里算的是给定节拍的容量，不是实际产量。')}
 <h4>同一颗星，偏了半个像元与模糊了半个像元有什么区别？</h4>
 <div class="ms-duo">
 ${figure('spot','单轴星像轮廓与像元积分结果，区分固定偏差和抖动','上图为连续光强，虚线为基准，青线为当前星像，金线为质心。下图是每个像元收到的能量比例。像元边界保持不动。',340)}
 <div>${control('jitter','单轴抖动 σⱼ',0,4,.01,'″',2)+control('bias','固定指向偏差 b',-6.2,6.2,.1,'″',1)}
 ${choices([['在轨量级',{bias:0,jitter:.15}],['只偏半格',{bias:3.1,jitter:0}],['只抖半格',{bias:0,jitter:3.1}],['对照要求值',{bias:0,jitter:1.27}]])}
 <small>论文图 16 报告了 19.7 s 稳定后约 0.15″ RMS 的指向稳定度，要求值为 1.27″。本图用它们作一维高斯抖动的量级对照。光学标准差另假设为 1.8″，像元角宽取论文的 6.2″。</small></div></div>
 ${results('spotStats')}
 ${work('spotCalc','手算二　从指向误差到像元读数','X = X<sub>光学</sub> + b + J<br>平均位置 = b，σ² = σ₀² + σⱼ²<br>高斯轮廓半高全宽 FWHM = 2√(2 ln 2) σ')}
 <details><summary>推导　为什么模糊按方差相加，而固定偏差不加进宽度？</summary>
 <p>假设无抖动时的光学落点与曝光期间的随机指向抖动彼此独立，且都服从零均值高斯分布。先减去质心 b，再把剩余位移平方展开。交叉项的期望为零，固定偏差也随减均值消去。若抖动与光学误差相关，就还要保留两倍的协方差。</p>
 <div class="ms-eq">E[(X − b)²] = E[X₀²] + 2E[X₀J] + E[J²]<br>I(x) = exp[−(x − b)²/(2σ²)] / (σ√(2π))</div>
 <p>高斯函数降到峰值一半时指数等于 −ln 2，左右两点相减得半高全宽。对第 k 个像元，边界是 (k ± ½) × 6.2″，把光强在两边界之间积分才是读数。程序用 96 个等宽小区间作中点积分。图中只画中心附近 7 格，未把图外能量重新分配。</p>
 <p id="ms-refine"></p></details>
 ${note('点“只偏半格”。星像整体移向两格的分界线，峰的宽度没有变化。再点“只抖半格”，质心回到中央，星像却变宽了。只看最亮像元的读数，很难分清两者。实际还需估计背景、像元响应和分波段的点扩散函数。')}
 ${cites(paper('飞轮与通信','#S4.SS4'),paper('第 V.3 节与图 16','#S5.SS3'),reach('feedback','比较控制系统的阶跃响应'))}`
 function cadence(O){
  const slew=1.088*state.angle,cycle=slew+19.7+state.exposure,usable=O.T*(1-state.margin/100)
  return {slew,cycle,usable,count:floor(usable/cycle)}
 }
 function drawPoint(O,C){
  const {bias,jitter,angle,exposure,margin}=state,{slew,cycle,count,usable}=C
  const block=(x,y,k,w)=>line(x,y,x+k*slew,y,blue,w)+line(x+k*slew,y,x+k*(slew+19.7),y,'#d9962d',w)+line(x+k*(slew+19.7),y,x+k*cycle,y,teal,w)
  out('schedule',L(16,24,'一次动作','start')+L(422,24,f(cycle,1)+' 秒','end',teal)+block(20,56,400/cycle,22)+
   L(20,96,'转动 '+f(slew,1)+' s','start',blue)+L(203,96,'稳定 19.7 s','middle','#935818')+L(420,96,'曝光 '+f(exposure,1)+' s','end',teal)+
   L(16,135,'一圈 · '+count+' 次完整动作','start')+L(422,135,'预留 '+margin+'%','end')+line(20,166,420,166,'#dee9ea',24)+line(20+400*usable/O.T,166,420,166,'#92a7b1',24)+
   seq(count,i=>block(20+i*cycle*400/O.T,166,400/O.T,24)).join('')+line(20+400*usable/O.T,146,20+400*usable/O.T,186,ink,2)+L(20,208,'0','start')+L(420,208,f(O.T/60,1)+' 分','end'))
  stats('timeStats',[['沿用轨道周期',f(O.T/60,2)+' min'],['完整动作',count+' 次'],['六片合计',6*count+' 幅'],['整圈曝光占比',f(count*exposure/O.T*100,1)+'%']])
  out('timeCalc',`用论文的大转角排程关系，${angle}° 需要 ${f(slew,2)} s 的运动，加上稳定和曝光，共 ${f(cycle,2)} s。先预留 ${f(O.T-usable,1)} s。可排程的 ${f(usable,1)} s 除以单次时长，向下取整得 ${count} 次，另余 ${f(usable-cycle*count,1)} s。${reach('mission-orbit','改变轨道周期')}`)
  const sigma=Math.hypot(1.8,jitter),width=2*sqrt(2*log(2))*sigma
  const density=(x,b=bias,s=sigma)=>exp(-.5*((x-b)/s)**2)/sqrt(2*PI)/s
  function energy(k,n){
   let v=0
   for(let j=0;j<n;j++)v+=density(6.2*(k-.5+(j+.5)/n))
   return v*6.2/n
  }
  const X=x=>220+x*8.6,Y=y=>147-y*490
  out('spot',L(16,23,'归一化光强 / 角秒⁻¹','start')+L(420,23,'像元间距 6.2″','end')+
   seq(8,j=>line(X((j-3.5)*6.2),35,X((j-3.5)*6.2),292,'#c6d8db')).join('')+line(33,147,407,147,ink)+
   path(seq(301,j=>[X(-21.7+j*43.4/300),Y(density(-21.7+j*43.4/300,0,1.8))]),blue,2,'5 4')+
   path(seq(301,j=>[X(-21.7+j*43.4/300),Y(density(-21.7+j*43.4/300))]),teal,2.8)+line(X(bias),34,X(bias),148,'#cf821c',1.6)+
   L(16,178,'各像元能量占比','start')+seq(7,j=>{
    const u=energy(j-3,96),x=X(6.2*(j-3))
    return line(x,288,x,288-u*90,teal,34)+L(x,280-u*90,f(100*u,1)+'%','middle',ink,12)+L(x,309,j-3)
   }).join('')+line(33,289,407,289,ink)+L(220,332,'像元编号'))
  stats('spotStats',[['质心偏移',f(bias/6.2,3)+' 格'],['连续像半高全宽',f(width,2)+'″'],['相对无抖动展宽',f((sigma/1.8-1)*100,2)+'%'],['中心像元能量',f(100*energy(0,96),2)+'%']])
  out('spotCalc',`质心位移 ${f(bias,1)}″ ÷ 6.2″ = ${f(bias/6.2,3)} 格。合成标准差 √(1.8² + ${f(jitter,2)}²) ≈ ${f(sigma,3)}″。乘 2.355 得 ${f(width,3)}″。`)
  out('refine',`只加密积分，中心像元从 48 段的 ${f(100*energy(0,48),5)}% 变到 96 段的 ${f(100*energy(0,96),5)}%。积分收敛并不能证明高斯近似符合真实仪器。`)
 }
 const bands=[[.75,1.11,41],[1.11,1.64,41],[1.64,2.42,41],[2.42,3.82,35],[3.82,4.42,110],[4.42,5,130]]
 const mapPage=`
 <p>想象在相机前放一条颜色连续变化的滤光片。恒星落在左侧时，只有一小段波长能够透过。让望远镜轻轻转一点，同一颗星移到右边，就能取到另一段波长。从不同曝光里认出同一颗星，扣除背景并校准各次亮度，再按波长排好，就得到一条光谱。</p>
 <div class="ms-duo">${figure('filter','六组线性渐变滤光片，每组 17 个光谱通道及当前目标采样点','每行是一个波段，色阶只标记波长次序。下面把选中行放大。圆点为已访问的通道，竖线为当前落点，空心格代表尚未覆盖。',325,true)}
 <div>${control('band','波段 B',1,6,1)+control('step','已走步数',0,16,1)+control('spacing','每步角距',0,11.8,.1,'′',1)}
 ${choices([['走满 16 步',{step:16,spacing:11.8}],['步长减半',{spacing:5.9,step:16}],['原地反复拍',{spacing:0,step:16}]])}
 <small>把目标最初落点放在第一格中央，正好踩线时记入右格。六行是光谱索引示意，实际阵列有分光与视场布局，不能把图理解为六片探测器同时看见同一颗星的全部波长。</small></div></div>
 ${results('channelStats')}
 ${work('waveCalc','手算一　从转角换算到探测器上的位移','1′ = 60″，像元角宽 = 6.2″<br>移动格数 = 步数 × 每步角距 / 11.8′<br>总通道数 = 6 × 17 = 102')}
 <details><summary>从光谱分辨本领推到波长刻度</summary>
 <p>分辨本领 ℛ = λ/Δλ。若 ℛ 近似常数，越往长波端，每格覆盖的波长范围就越宽。按相邻通道刚好间隔一个 Δλ 推算，λⱼ₊₁ = λⱼ(1 + 1/ℛ)。因此第 j 格的起始波长近似为 λ₀(1 + 1/ℛ)ʲ。这里 j 从零开始。</p>
 <p id="ms-waveBand"></p>
 <p>在连续近似下，沿滤光片的位置 x 每移动 k 就跨过一个通道，所以 dx/k ≈ ℛ dλ/λ。积分得 x = kℛ ln(λ/λ₀)。图中格数按几何落点取整。考虑光斑大小、通带重叠与真实滤光片标定后，测量值是一段波长范围的加权积分。</p></details>
 ${note('保持 17 次曝光不变，把步长减半。这时同一颗星只落入 9 个不同格子。把步长降为零，重复 17 次仍只有一个颜色。增加曝光可以减小某些噪声，但无法补齐缺失的波段。实际全天巡天中，一个目标凑齐 102 个通道通常需要约一到两周。')}
 <h4>既然半步会漏掉一段，工程师为什么还要错开半步？</h4>
 <div class="ms-duo">
 ${figure('offset','一个波段内连续走半步与两次完整巡天交错半步的区别','上图只有一次扫描，使用上方选定的步数和步长。下图是两次跨越整个波段的理想扫描，每次走一整格。点的位置表示采样中心，浅色格表示通道。',225)}
 <div><p>一个问题是每步走多远，另一个问题是下一轮从哪里起步。假设通道间距为 k，第一轮取样位置是 jk，另一轮是 jk + k/2，两组交错后，相邻采样点的距离变成 k/2。每轮仍然走得一样远。</p>
 <div class="ms-eq">k = 11.8′，相邻错位 = 5.9′<br>16 × 5.9′ = 94.4′<br>16 × 11.8′ = 188.8′</div>
 <p id="ms-offsetCalc"></p></div></div>
 <p>任务论文第 IV.2 节说明，第 1 与第 3 轮、第 2 与第 4 轮巡天分别错开半个通道，改善对滤光片光谱响应的采样。图中为了看清两轮相位，把两行的点放在各格的四分之一和四分之三处。两轮共 34 个落点，仍然只有 17 个名义通道。采样变密并不会把滤光片本身的通带变窄。</p>
 <h4>拍完了，还得把数据带回地面</h4>
 <div class="ms-duo">
 ${figure('radio','每天产生的数据量与一次或多次地面站过境的数传容量','横条为一天的简化数据账。这里假设每次可通信 5 分钟，效率包含建立链路、开销和中断的影响。',210)}
 <div>${control('passes','每日计划下传次数上限',0,5,1,' 次')+control('eff','有效传输比例（假设）',30,100,1,'%')}
 ${choices([['一次理想过境',{passes:1,eff:100}],['一次折减',{passes:1,eff:70}],['两次折减',{passes:2,eff:70}]])}
 </div></div>
 ${work('radioCalc','手算二　同样是 600，兆比特和兆字节差八倍','日容量（GB）= 600 × 300 × 次数 × 效率 / 8,000<br>1 GB = 8,000 Mbit，效率按小数代入<br>无下传的名义缓存时间 = 128 GB / (20 GB/天) = 6.4 天')}
 <p>论文记录了 Ka 波段 600 Mbit/s、每天约 20 GB 的科学数据量和 128 GB 记录器。按十进制单位计算，两副天线经开关择一发射，不能直接把速率乘二。数传期间停止成像。这里采用论文日数据量做独立容量核对，不能用上页的假设曝光次数替代真实的压缩数据量。</p>
 <div class="ms-panel"><b>把平均容量换成逐场排程</b><p id="ms-operations"></p>
 <div class="ms-cites">${reach('visibility','核算窗口')+reach('ranging','反算七次测距')+reach('recorder','比较早传与晚传')}</div></div>
 <div class="ms-panel"><b>把这次任务从头验算一遍</b><p id="ms-summary"></p></div>
 <figure><img src="assets/media/spherex-sky.webp" width="1600" height="900" style="height:auto" alt="SPHEREx 首幅全天图，明亮的银河平面横贯中央，周围可见尘埃和恒星分布"><figcaption>SPHEREx 首幅全天图，PIA26600 · NASA/JPL-Caltech。数据来自 2025 年 5 月至 12 月。中间亮带是银河，蓝色突出热氢气体，红色突出尘埃，选出的红外波段经可见色映射显示。它由多次观测拼接而成，保留原图比例。上面的滑块只改变算例，不会改动观测图。</figcaption></figure>
 <p>回看发射当晚，一级落地只证明回收环节完成。到这一幅图，中间还隔着二级再点火、星箭分离、仪器降温、飞轮稳定、分波段取样、数据回传和地面处理。每一个环节都有自己的观测量和验收证据。</p>
 ${cites(paper('交错采样','#S4.SS2'),paper('表 2 与滤光片','#S4.SS3.SSS3'),paper('通信与观测安排','#S4.SS5'),link('JPL · 首幅全天图与图注','https://www.jpl.nasa.gov/images/pia26600-spherexs-first-all-sky-map/'),link('IRSA · 科学数据入口','https://irsa.ipac.caltech.edu/Missions/spherex.html'))}`
 function drawMap(O,E,C){
  const {band,step,spacing,passes,eff,bias,jitter}=state
  const [lo,hi,res]=bands[band-1],pos=step*spacing/11.8
  const gridIndex=v=>floor(v+.5+1e-9)
  const seen=new Set(seq(step+1,j=>gridIndex(j*spacing/11.8)))
  const white='#d9efff',gold='#ffce72',x=j=>68+20*j
  out('filter',L(15,24,'波段','start',white)+L(68,24,'短波端','start',white)+L(401,24,'长波端','end',white)+
   bands.map((b,i)=>L(34,55+i*27,'B'+(i+1),'middle',i+1===band?gold:white)+seq(17,j=>`<rect x="${x(j)}" y="${40+i*27}" rx="2" width="18" height="19" opacity="${i+1===band?1:.45}" fill="hsl(${191-9*j},60%,${45+2*i}%)"/>`).join('')).join('')+
   L(20,229,'B'+band+' · 目标落点','start',gold)+L(412,229,'访问 '+seen.size+' / 17 格','end',white)+
   seq(17,j=>`<rect x="${x(j)}" y="255" width="18" height="27" rx="3" fill="none" stroke="#73a6be"/>`+(seen.has(j)?dot(x(j)+9,269,'#67dfcc',4,ink):'')).join('')+line(x(pos)+9,243,x(pos)+9,289,gold,2)+
   L(68,309,f(lo,2)+' μm','start',white)+L(406,309,f(hi,2)+' μm','end',white))
  const boxRow=y=>seq(17,j=>`<rect x="${x(j)}" y="${y-14}" width="19" height="28" fill="#e0eef0" stroke="#b6d6db"/>`).join('')
  out('offset',L(15,23,'单轮 · 当前步长','start')+boxRow(56)+
   seq(step+1,j=>dot(78+20*j*spacing/11.8,56,teal,3.7)).join('')+
   L(15,102,'两轮 · 每轮走一整格，起点错开半格','start')+boxRow(137)+boxRow(171)+
   L(36,142,'甲轮')+L(36,176,'乙轮')+
   seq(17,j=>dot(x(j)+5,137,blue,4)+dot(x(j)+15,171,rust,4)).join('')+
   L(69,209,'波段起点','start')+L(406,209,'波段终点','end'))
  out('offsetCalc',`本轮 ${step} 步跨过 ${f(step*spacing,1)}′，共 ${step+1} 次曝光。下面两轮分别用 17 次曝光，每轮首末落点相距 188.8′。`)
  const lambda=lo*(1+1/res)**gridIndex(pos),pixels=spacing*60/6.2
  stats('channelStats',[['本波段曝光数',step+1+' 次'],['覆盖通道数',seen.size+' / 17'],['一步移动',f(pixels,1)+' 像元'],['本波段分辨本领','约 '+res]])
  out('waveCalc',`每步 ${f(spacing,1)}′ × 60 / 6.2 ≈ ${f(pixels,2)} 个像元。累计走了 ${f(pos,2)} 个通道间距。若每步 11.8′，走 16 步，连同最开始的一次，才有 17 个不同落点。`)
  out('waveBand',`B${band} 的公开范围约 ${f(lo,2)}–${f(hi,2)} μm，ℛ ≈ ${res}。按上述近似，当前第 ${gridIndex(pos)+1} 格起始波长约为 ${f(lo,2)} × (1 + 1/${res})^${gridIndex(pos)} ≈ ${f(lambda,4)} μm，带宽约 ${f(1000*lambda/res,1)} nm。表列波段边缘和取整后的分辨本领不必恰好满足此递推。`)
  const cap=22.5*eff/100*passes,gap=20-cap,scale=344/Math.max(20,cap)
  out('radio',L(44,30,'每日产生 20 GB','start')+line(44,56,44+20*scale,56,blue,22)+L(44,109,'可下传 '+f(cap)+' GB','start')+line(44,138,44+cap*scale,138,teal,22)+line(44+20*scale,39,44+20*scale,164,rust,1.8,'5 4')+L(44,190,'0','start')+L(388,190,f(Math.max(20,cap),1)+' GB','end'))
  out('radioCalc',`一次理想过境最多发送 22.5 GB。当前每天 ${passes} 次，传输比例 ${eff}%，共 ${f(cap)} GB。${gap>1e-8?'每天积压 '+f(gap)+' GB，从空记录器算起，按平均净增量约 '+f(128/gap,1)+' 天占满。':'名义容量覆盖日数据量，余量 '+f(-gap)+' GB/天。仍需检查最长的无通信间隔。'}`)
  const {O:arc,rec}=GroundBook.results(state)
  out('operations',`假设单站在一天内有 ${arc.passes.length} 次几何可见机会。以 ${passes} 次为排程上限，扣除准备和取消的场次，容量为 ${f(rec.total,2)} GB。若期初占用 ${state.initial} GB，则一天内实际送达 ${f(rec.sent,2)} GB，溢出 ${f(rec.over,3)} GB。数据由“下传与存储”同步计算，单站时刻和期初占用均为假设。`)
  out('summary',`当前轨道一圈 ${f(O.T/60,2)} 分钟，地影占 ${f(100*E.dark/O.T,1)}%。按假设负载，电量${E.gen>=E.need?'结余':'缺口'} ${f(abs(E.gen-E.need),1)} Wh。按上一页节拍能排 ${C.count} 次完整曝光，固定偏差为 ${f(bias/6.2,2)} 格，抖动为 ${f(jitter,2)}″。当前单波段覆盖 ${seen.size}/17 格，名义日容量${gap>0?'不足':'覆盖新增量'}，逐场排程${rec.over>0?'出现溢出':'未溢出'}。这些结果分别检查时间、能量、位置、采样与容量，不能互相替代。`)
 }
 let saved
 const comparison=`<details id="ms-comparison"><summary>跨页对照　<span id="ms-compareLabel">按基准比较</span></summary>
 <p>可保存任务页和关联算例的共用参数。各算例独立的设置，例如飞轮惯量、残振阻尼和局部结构尺寸，需在原算例中调整。差值为当前值减去对照值。切换分段会保留数据，刷新网页后恢复初始值。</p>
 <div class="ms-choices"><button type="button" id="ms-save">记住当前值</button><button type="button" id="ms-restore">调回对照值</button><button type="button" id="ms-base">用默认值对照</button></div>
 <p id="ms-changes"></p>
 <table><thead><tr><th>物理量</th><th>对照</th><th>当前</th><th>变化</th></tr></thead><tbody id="ms-rows"></tbody></table>
 <small>例如在“巡天轨道”选正极轨，再看“供电热控”。节点相对太阳的漂移会影响地影，单独改倾角不会改变二体周期。点击物理量名称可回到对应分段或算例。</small>
 </details>`
 function snapshot(O,E,C){
  const {O:arc,rec}=GroundBook.results(state)
  return {settings:{...state},rows:[
   [0,'理想 Δv / (m/s)',BurnCase.model(state).dv,2],
   [0,'取样推力 / kN',BurnCase.model(state).force/1000,2],
   [0,'取样接口力 / kN',BurnCase.model(state).N/1000,3],
   [0,'近地接口力 / kN',499.9*9.80665*(1+state.load)/1000,2],
   [1,'一圈 / 分',O.T/60,2],
   [1,'进动 / (°/天)',O.rate,4],
   [2,'地影 / 分',E.dark/60,1],
   [2,'能量差 / Wh',E.gen-E.need,1],
   [2,'相对出射度 / %',100*(state.warm/290)**4,3],
   [3,'每圈曝光次数',C.count,0],
   [3,'质心 / 像元',state.bias/6.2,3],
   [3,'星像宽度 / ″',2*sqrt(2*log(2))*Math.hypot(1.8,state.jitter),2],
   [4,'访问通道数',new Set(seq(state.step+1,j=>floor(j*state.spacing/11.8+.500000001))).size,0],
   [4,'名义容量 / GB',22.5*state.eff/100*state.passes,2],
   ['visibility','几何窗口 / 次',arc.passes.length,0],
   ['recorder','已排容量 / GB',rec.total,2],
   ['recorder','送达 / GB',rec.sent,2],
   ['recorder','溢出 / GB',rec.over,3],
   ['recorder','期末占用 / GB',rec.q,3],
   ['recorder','期初上限 / GB',rec.allow,3]
  ]}
 }
 function compare(O,E,C){
  const current=snapshot(O,E,C)
  if(!saved)saved=current
  const changes=Object.keys(state).filter(k=>k!=='event'&&saved.settings[k]!==state[k])
  out('compareLabel',changes.length?'已调整 '+changes.length+' 项':'参数一致')
  out('changes',changes.length?changes.map(k=>{
   const item=fields.find(field=>field.dataset.ms===k)
   if(!item)return GroundBook.title(k)+'　'+GroundBook.formatted(k,saved.settings[k])+' → '+GroundBook.formatted(k,state[k])
   return item.getAttribute('aria-label')+'　'+saved.settings[k]+' → '+state[k]+item.dataset.unit
  }).join('，'):'任务共用参数与对照相同。发射节点只用于阅读时间表。')
  out('rows',current.rows.map(([page,title,val,n],i)=>{
   const v=saved.rows[i][2],diff=+f(val-v,n)
   return `<tr><td><a href="#${names[page]||page}">${title}</a></td><td>${f(v,n)}</td><td>${f(val,n)}</td><td>${diff===0?'—':(diff>0?'+':'')+f(diff,n)}</td></tr>`
  }).join(''))
  q('#ms-save').onclick=()=>{saved=current;compare(O,E,C)}
 }


 const tabs=pages.map(([id,name],i)=>`<a href="#mission-${id}"><i>0${i+1}</i>${name}</a>`).join('')
 const pagesHtml=[flight,orbit,powerPage,point,mapPage]
 const categories=['NASA 任务节点 · 接口载荷假设','论文轨道参数 · 一阶摄动','地影几何 · 假设功率与在轨温度','实测机动参数 · 假设排程与星像','公开仪器规格 · 采样与下传算例']
 host.innerHTML=`<div class="ms-cover">
 <div class="ms-intro"><div class="ms-prefix">任务剖析　/　FALCON 9　·　SPHEREx　·　PUNCH</div>
 <h2>从猎鹰 9 号起飞<br>到 SPHEREx 首幅全天图</h2>
 <p>一级着陆时，二级还在推着望远镜飞。跟着这台近 500 千克的望远镜进入晨昏轨道，看它怎样稳定指向、逐次采集 6 个红外波段内的 102 个光谱通道，再把数据传回地面。</p>
 <a class="ms-begin" href="#mission-flight">从发射读起　→</a> <button type="button" class="ms-hide" hidden>收起案例</button></div>
 <div class="ms-photo"><img src="assets/media/spherex-craft.webp" alt="SPHEREx 在地球上空，三层锥形遮光罩朝向深空，侧面伸出固定太阳翼"><small>构型示意 · ${credit}</small></div></div>
 <div id="mission-read"><nav aria-label="SPHEREx 任务分段" class="ms-tabs">${tabs}</nav>
 <div id="ms-body" hidden><div class="ms-speed"><span id="ms-progress"></span><span id="ms-version"></span><button id="ms-reset" type="button">恢复整组参数</button></div>
 ${comparison}
 ${pages.map(([id,name,title],i)=>`<article hidden class="ms-page" id="mission-${id}" aria-labelledby="ms-head-${i}">
 <div class="ms-evidence">${categories[i]}</div>
 <h3 tabindex="-1" id="ms-head-${i}">${title}</h3>${pagesHtml[i]}
 <div class="ms-turn"><a href="${i?'#'+names[i-1]:'#mission'}">← ${i?pages[i-1][1]:'案例封面'}</a>
 <button type="button" class="ms-inline ms-close">收起并返回索引</button>
 <a href="${i===4?'#studies':'#'+names[i+1]}">${i===4?'工程算例索引':pages[i+1][1]} →</a></div></article>`).join('')}
 <div class="ms-tail">资料与图像　${link('Bock 等 · The SPHEREx Satellite Mission',article)}　${link('NASA · 卫星构型图',base+'nasas-spherex-by-the-numbers/')}　${link('JPL · 图像使用说明','https://www.jpl.nasa.gov/jpl-image-use-policy/')}</div></div></div>`
 const fields=all('[data-ms]'),links=all('.ms-tabs a')
 function update(key){
  if(!key||GroundBook.geo.includes(key)){
   const count=GroundBook.results(state).O.passes.length
   state.arc=Math.min(state.arc,Math.max(1,count))
  }
  for(const field of fields){
   const k=field.dataset.ms
   field.value=state[k]
   const value=k==='event'?clock(events[state.event][0]):f(state[k],+field.dataset.digits)+field.dataset.unit
   field.previousElementSibling.value=k==='event'?(state.event+1)+' / '+events.length:value
   field.setAttribute('aria-valuetext',value)
  }
  for(const b of all('[data-set]')){
   const values=JSON.parse(b.dataset.set)
   b.setAttribute('aria-pressed',Object.entries(values).every(([k,v])=>state[k]===v))
  }
  const O=orbitModel(state.a,state.i,state.days),E=lighting(O),C=cadence(O)
  const inputChanged=(...keys)=>!key||keys.includes(key)
  if(inputChanged('event','load',...Object.keys(BurnCase.defaults)))drawFlight()
  BurnCase.sync(state)
  GroundBook.sync(state)
  EngineReview.sync(state)
  if(inputChanged('i','a','days'))drawOrbit(O)
  if(inputChanged('i','a','days','warm','power','decl'))drawPower(O,E)
  if(inputChanged('a','angle','exposure','margin','jitter','bias'))drawPoint(O,C)
  drawMap(O,E,C)
  compare(O,E,C)
  out('version',Object.keys(defaults).some(k=>k!=='event'&&defaults[k]!==state[k])?'已更改参数 · 跨页保留':'基准工况 · 实测值与假设分别标注')
 }
 fields.forEach(field=>field.oninput=()=>{const k=field.dataset.ms;state[k]=field.valueAsNumber;update(k)})
 all('[data-set]').forEach(b=>b.onclick=()=>{Object.assign(state,JSON.parse(b.dataset.set));update()})
 all('[data-event]').forEach(b=>b.onclick=()=>{state.event=+b.dataset.event;update('event');q('#ms-eventTitle').scrollIntoView({block:'center'})})
 q('#ms-reset').onclick=()=>{state={...defaults};saved=null;update()}
 q('#ms-restore').onclick=()=>{state={...saved.settings};update()}
 q('#ms-base').onclick=()=>{
  const O=orbitModel(defaults.a,defaults.i,defaults.days),working=state
  state={...defaults}
  saved=snapshot(O,lighting(O),cadence(O))
  state=working;update()
 }
 q('#ms-match').onclick=()=>{state.i=+f(acos(-sun/orbitModel(state.a,state.i,state.days).K)/rad,3);update('i')}
 function view(index,scroll=false){
  const visible=index>=0
  q('#ms-comparison').open=false
  q('#ms-body').hidden=q('.ms-hide').hidden=!visible
  links.forEach((a,i)=>{
   if(i===index)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')
   q('#'+names[i]).hidden=i!==index
  })
  out('progress',visible?`第 ${index+1} / 5 节`:'')
  if(visible&&scroll){
   q('#ms-head-'+index).focus({preventScroll:true})
   q('#mission-read').scrollIntoView()
  }
 }
 function navigate(){
  const hash=location.hash.slice(1),index=names.indexOf(hash)
  if(index>=0)view(index,true)
  else if(hash==='mission'){view(-1);host.scrollIntoView()}
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#mission"]')
  if(!a||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.defaultPrevented)return
  if(names.includes(a.hash.slice(1))||a.hash==='#mission'){
   if(a.hash===location.hash){e.preventDefault();navigate()}
   else if(names.includes(a.hash.slice(1)))view(names.indexOf(a.hash.slice(1)))
  }
 })
 function close(to){
  view(-1)
  if(location.hash==='#'+to)document.getElementById(to).scrollIntoView()
  else location.hash=to
 }
 q('.ms-hide').onclick=()=>close('mission')
 all('.ms-close').forEach(b=>b.onclick=()=>close('studies'))
 window.addEventListener('hashchange',navigate)
 EngineReview.connect(patch=>{Object.assign(state,patch);update(Object.keys(patch)[0])})
 GroundBook.connect(patch=>{Object.assign(state,patch);update(Object.keys(patch).length===1?Object.keys(patch)[0]:undefined)})
 BurnCase.connect(patch=>{Object.assign(state,patch);update()})
 update()
 view(names.indexOf(location.hash.slice(1)))
 if(names.includes(location.hash.slice(1)))requestAnimationFrame(navigate)
})()
