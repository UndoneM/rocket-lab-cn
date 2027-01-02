(() => {
  const base = document.getElementById('ship2')
  if (!base) return
  const flights = [
    ['2021','SN15','原型机能从横卧变成直立吗？','5 月 5 日，三台猛禽把 SN15 送到约 10 千米高度。原型机切换至着陆用小贮箱，以前后四片襟翼调节姿态，最后重新点火、翻转、着陆。这是不带助推器的高空试飞，用来验证下降、翻转和着陆，未涉及两级分离。',1,0],
    ['2023','第 2 飞','两级还靠在一起，怎样点火？','11 月 18 日，超重型助推器与上面级完成热分级。上面级的喷流从级间开口向外排出，飞船随即加速离开。这个接口要先传递整船的载荷，再短时间承受高温喷流。',4,2],
    ['2024','第 5 飞','把着陆支点搬到塔上','10 月 13 日，发射塔首次接住返回的助推器，飞船则在印度洋溅落。发动机先消去大部分下降速度，塔臂再承受剩余冲击与静重。沿着接触点往下找，最后支撑整枚助推器的是塔基。',5,5],
    ['2025','第 11 飞','飞船换代，助推器沿用上一代','10 月 13 日，第二代飞船与第一代助推器完成这组构型的最后一次试飞。飞船释放了八个模拟载荷，并在太空重新点燃一台猛禽。这次走的是亚轨道轨迹，能验证太空再点火，尚不能据此判断已经入轨。',0,11],
    ['2026','V3','从可抛级间段到一体化接口','第 12 飞首次将 V3 两级、猛禽 3 和新发射台放到同一场飞行中验证。到 12 月 21 至 22 日的第 16 飞，两级先后由塔臂捕获。两次捕获之间，飞船要完成轨道任务和再入，经历的热环境与助推器不同。',4,12]
  ]
  const parts = [
    ['头锥与任务舱','载荷怎样离开飞船？','头锥给飞船提供气动外形。载荷经支承结构把惯性力传给船体，开口周围的壳体则要绕过缺口传力。释放卫星时，任务舱内的机构逐个送出载荷，飞船仍保留外壳用于返回。','比较第 11 飞的模拟载荷和第 16 飞的实际任务。模拟件可先验证释放和间隙。'],
    ['前后襟翼','翻身为什么需要两对翼？','横卧下降时，前翼与后翼分别在质心两侧受力。改变某一端的迎风面积，就能改变绕质心的气动力矩。左右两侧还可以分别动作。低速末段动压很小，发动机重新点火接力。','V3 构型的每片后襟翼由一个带三台电机的作动器驱动。多台电机可以提供冗余，但若共用的传动机构卡住，备用电机也未必能转动襟翼。'],
    ['主贮箱','为什么不能像普通油箱那样看它？','圆筒既要容纳低温推进剂，又要把上部载荷传给下方。内压使筒壁受拉，轴向载荷和弯矩又能让局部受压。推进剂消耗后，质心与结构的振动特性都在改变。','推着半杯水急停，液面会继续摆动。姿态改变时，液体能否持续覆盖取液口，关系到发动机能否正常工作。'],
    ['飞船动力舱','同样烧甲烷，喷管为何大小不同？','三台海平面型与三台真空型猛禽共用液氧和液态甲烷。真空型的喷管出口更大，使燃气在低背压下进一步膨胀。海平面型还要肩负返回末段的翻转与减速。','看下方端视图。喷管出口要在同一尾段截面里排布，喷管越大，周边设备和活动空间的布置越受约束。'],
    ['热分级接口','哪一层结构挡住喷流？','飞船发动机在两级完全脱开前点火，燃气经级间段侧面开口排出。热分级缩短动力中断的时间，却让一级顶部面临排气冲击。连接件还要能在分离后避开高温区域。','第 11 飞时间表列出抛弃级间段的步骤。到了 V3，热分级结构并入一级。燃料箱前封头承受喷流载荷，箱内压力有助于抵抗外压，外侧另有一层不承担主载荷的钢板。'],
    ['栅格舵与捕获点','舵面和塔臂各自做什么？','网格状舵面偏转气流，借助相对质心的力臂调节助推器姿态。接近发射塔时，发动机控制下降，捕获部位再把接触力传给箭体。栅格舵的气动力和塔臂的支承力需要分别画在受力图上。','V3 的栅格舵由四片改为三片，并整合了新的捕获点。单片更大，位置下移以避开部分热分级喷流。总舵效还取决于气流、面积和力臂。'],
    ['一级贮箱','为什么在一级顶部特别关注热防护？','两级堆叠时，一级箱段承受上部载荷。分离时，一级顶部紧邻上面级的发动机。返回时它还要承受气动力、减速和塔架接触造成的局部载荷。相同的壳体在不同阶段有不同的危险部位。','在图中从一级顶部沿筒壁移到尾部。上升时推力从底部传进来，悬挂时支承力从上部进入，载荷路径随任务阶段改变。'],
    ['一级发动机群','33 台发动机同时工作，力怎么合并？','每台发动机的推力先进入尾部支承结构，再经箱体向上传递。若推力沿轴线方向对称分布，横向力矩相互抵消。某台推力改变时，即使总推力变化很小，也可能引起明显的偏转力矩。','第 11 飞起飞时点燃 33 台，着陆减速第一阶段点燃 13 台。区分安装台数、指令启动台数和实际工作台数。']
  ]
  const source = n => n===2?'https://www.nas.nasa.gov/SC24/research/project24.php':'https://www.spacex.com/'+(n?'launches/starship-flight-'+n+'/':'updates/')
  const ref = (n,title) => '<a target="_blank" rel="noopener" href="'+source(n)+'">'+title+' ↗</a>'
  base.innerHTML = `
  <style>
  #ship2{container-type:inline-size}
  #ship2 .sh-versions{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:14px 0}
  #ship2 button{padding:7px 10px;white-space:normal;font-size:14px;line-height:1.55}
  #ship2 .sh-versions button{padding:8px 0;font-size:clamp(12px,2.8cqw,16px)}
  #ship2 .sh-versions small{display:block;font:12px/1.6 monospace;letter-spacing:1px}
  #ship2 button[aria-pressed=true]{background:#006e68;color:white;border-color:#006e68}
  #ship2 .sh-body{display:grid;grid-template-columns:43% 1fr;gap:16px;align-items:start}
  #ship2 .sh-plate{background:radial-gradient(ellipse at 50% 32%,#16485b,#081c32);border-radius:15px;overflow:hidden;padding:10px;color:#d3ecf0}
  #ship2 .sh-plate svg{display:block;width:100%;max-height:620px;margin:auto}
  #ship2 .sh-plate small{display:block;text-align:center;font-size:12px}
  #ship2 .sh-actions,#ship2 .sh-source{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin:5px 0}
  #ship2 .sh-actions button{background:#174459;color:#fff;border-color:#447287}
  #ship2 .sh-actions button[aria-pressed=true]{background:#ffcf7b;color:#102c40}
  #ship2 .sh-source{justify-content:start;font-size:13px;gap:14px}
  #ship2 .sh-aside{background:white;border:1px solid #ccdfdf;border-radius:15px;padding:clamp(14px,2.4cqw,25px)}
  #ship2 .sh-aside p{font-size:15px;margin:8px 0 14px}
  #ship2 .sh-insight{background:#ebf7f5;border-left:3px solid #128779;padding:11px 14px;font-size:14px;color:#155057}
  #ship2 .sh-caption{font-weight:700;letter-spacing:1px;font-size:13px;color:#00746e}
  #ship2 .sh-aside hr{border:0;border-top:1px solid #d6e2e2;margin:16px 0}
  #ship2 .sh-piece{transition:transform .75s cubic-bezier(.22,.71,.23,1)}
  #ship2.sh-open .sh-piece{transform:translateY(var(--shift))}
  #ship2 .sh-tag{cursor:pointer;outline:none}
  #ship2 .sh-tag:hover text,#ship2 .sh-tag:focus-visible text,#ship2 .sh-tag[aria-pressed=true] text{fill:#ffce79;font-weight:bold}
  #ship2 .sh-tag:hover path,#ship2 .sh-tag:focus-visible path,#ship2 .sh-tag[aria-pressed=true] path{stroke:#ffce79;stroke-width:2}
  #ship2 .sh-tag[aria-pressed=true] circle{fill:#ffca61;stroke:#fff}
  #ship2 .sh-fluid{opacity:0;transition:opacity .35s}
  #ship2.sh-cut .sh-fluid{opacity:1}
  #ship2 .sh-ends{display:flex;align-items:center;gap:12px;margin-top:14px;flex-wrap:wrap}
  #ship2 .sh-ends svg{width:86px}
  #ship2 .sh-ends div{flex:1;min-width:140px;font-size:14px;line-height:1.65}
  #ship2 .sh-track{margin:18px 0 10px;padding:16px}
  #ship2 .sh-track .sh-times{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
  #ship2 .sh-times button{flex:1 1 90px}
  #ship2 .sh-times small{font:13px/1.5 monospace;display:block}
  #ship2 .sh-track .sh-leg{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  #ship2 .sh-leg div{padding:12px;border-radius:8px;background:#e7f5f3}
  #ship2 .sh-leg div+div{background:#fff3dd}
  #ship2 .sh-leg p{margin:4px 0}
  @container (max-width:510px){#ship2 .sh-versions{grid-template-columns:repeat(3,minmax(0,1fr))}#ship2 .sh-versions button{font-size:14px}#ship2 .sh-track .sh-leg{grid-template-columns:1fr}}
  @container (max-width:740px){#ship2 .sh-body{grid-template-columns:1fr}#ship2 .sh-plate svg{max-height:480px}#ship2 .sh-plate{padding:6px}#ship2 .sh-actions button{padding:7px 9px}}
  @media(prefers-reduced-motion:reduce){#ship2 .sh-piece,#ship2 .sh-fluid{transition:none}}
  </style>
  <p>下方的超重型助推器负责起飞，上方的星舰飞船还要进入太空、运送载荷并返回。先切换年份，再点图上的部件名称，观察两级之间的接口怎样改变。侧视图展示功能分区，喷管和栅格舵的总数以端视图及标注为准。</p>
  <div class="sh-versions">${flights.map(([y,name],i)=>`<button data-year="${i}"><small>${y}</small>${name}</button>`).join('')}</div>
  <div class="sh-body">
    <div class="sh-plate">
      <div class="sh-actions"><button data-act="open" aria-pressed="false">分解结构</button><button data-act="cut" aria-pressed="false">显示剖面</button><button data-act="next">下一部件 →</button></div>
      <div class="sh-svg"></div>
      <small class="sh-note" aria-live="polite">外观图 · 点击“显示剖面”查看贮箱</small>
    </div>
    <div class="sh-aside"><div class="sh-event"></div><hr><div class="sh-info" aria-live="polite"></div><div class="sh-ends"></div></div>
  </div>
  <article class="sh-track">
    <h3>看懂第 16 飞　·　同一只秒表，两条回程路</h3>
    <p>2026 年 12 月 21 日至 22 日，星舰两级先后回到发射场。点选一个时刻，比较两级当时各自在做什么。按钮按事件排列，时间间隔长短不一。</p>
    <div class="sh-times"></div>
    <div class="sh-leg" aria-live="polite"></div>
    <p class="sh-why"></p>
    <small>时刻取自 SpaceX 第 16 飞公开近似时间表，按起飞后的时、分、秒排列。对照此前两次任务，可分别查阅 ${ref(14,'第 14 飞')} 和 ${ref(15,'第 15 飞')}。</small>
  </article>
  <div class="sh-source">SpaceX 原始资料　${ref(0,'SN15 与 V3 改动')} ${ref(5,'塔架捕获')} ${ref(11,'抛弃级间段')} ${ref(12,'V3 首飞')} ${ref(16,'两级返回')} <a href="https://www.spacex.com/vehicles/starship/" target="_blank" rel="noopener">动力系统 ↗</a></div>`
  const get = s=>base.querySelector(s)
  const timeline=[
    ['00:02:20','热分级','多数发动机已经关机。两级分开后，助推器将翻转，准备反推返场。','六台发动机点火，飞船离开助推器，继续向轨道加速。','观察上方的热分级接口。两级还很近，一级顶部必须经得住上面级排气带来的热量和冲击。'],
    ['00:06:29','接住一级','着陆点火结束，塔臂接住助推器。','仍在加速，约 99 秒后才会首次关机。','同一时刻，助推器已经回到塔边，飞船还在努力获得水平速度。入轨需要足够快地向前飞，飞得高只是其中一个条件。'],
    ['00:26:16','完成入轨','已由塔架捕获。','滑行后重新点燃的一台猛禽在工作约 20 秒后关机，飞船完成入轨。','发动机关机后，地球引力使飞船的速度方向不断改变。若近地点仍在稠密大气层以上，飞船就可以沿轨道滑行，无需持续点火。'],
    ['01:15:10','部署完毕','已由塔架捕获。','完成 24 颗星链卫星的部署，接下来要长时间绕地球飞行。','从开始释放到完成，任务表给出了约 40 分钟。分级、入轨和部署载荷是三个单独的事件，不能用同一个时间点代替。'],
    ['21:35:27','离轨点火','已由塔架捕获。','重新点燃一台海平面型猛禽。约 10 秒后关机，约 35 分钟后进入大气层。','想象在轨道一侧沿来路轻轻刹车，对侧的轨道就会降低。等轨迹进入大气层，空气阻力才会接手，带走大量机械能。'],
    ['22:32:09','接住飞船','此前已完成捕获。','捕获前约 18 秒开始着陆点火。工作的发动机从三台减到两台，再减到一台，最后关机，由塔臂接住。','比较两次捕获相隔的 22 小时 25 分 40 秒。大部分时间飞船都在轨道上，进入大气层到被接住仅约 22 分钟。']
  ]
  get('.sh-times').innerHTML=timeline.map(([t,l])=>`<button><small>${t}</small>${l}</button>`).join('')
  function step(i){
    const [,,booster,ship,why]=timeline[i]
    base.querySelectorAll('.sh-times button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
    get('.sh-leg').innerHTML=`<div><b>一级 · 超重型</b><p>${booster}</p></div><div><b>上面级 · 星舰飞船</b><p>${ship}</p></div>`
    get('.sh-why').textContent=why
  }
  base.querySelectorAll('.sh-times button').forEach((b,i)=>b.onclick=()=>step(i))
  step(1)
  let v=4,sel=4
  const multi=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const nozzle=(x,y,z)=>`<path transform="translate(${x} ${y}) scale(${z})" d="M-2 0H2L3 5L6 14Q0 16-6 14L-3 5Z" fill="url(#sh-metal)" stroke="#0c2940"/>`
  const label=(id,y,right=false,x=right?217:163)=>`<g class="sh-tag" data-part="${id}" tabindex="0" role="button" aria-label="${parts[id][0]}" transform="translate(0 ${y})">
    <rect x="${right?230:1}" y="-17" width="149" height="34" fill="transparent"/>
    <path d="M${x} 0H${right?245:id===5?116:135}" stroke="#80becc"/>
    <circle cx="${x}" cy="0" r="4" fill="#7fefdc"/>
    <text x="${right?251:id===5?110:129}" y="5" font-size="15" text-anchor="${right?'start':'end'}" fill="#e0f6f9">${parts[id][0]}</text></g>`
  const tank=(y,h,top)=>`<g class="sh-fluid"><rect x="167" y="${y}" width="46" height="${h}" rx="13" fill="url(#${top?'sh-ch4':'sh-lox'})" stroke="#d6ffff"/>
    <text x="190" y="${y+h/2+5}" text-anchor="middle" fill="#09263c" font-size="13" font-weight="bold">${top?'CH₄':'O₂'}</text></g>`
  function plate(){
    const sn=v===0, modern=v===4, fin=modern?325:307
    get('.sh-svg').innerHTML=`<svg viewBox="${sn?'0 -12 380 326':'0 0 380 592'}" xmlns="http://www.w3.org/2000/svg" aria-label="星舰分层图，选择文字标签查看说明">
    <defs>
      <linearGradient id="sh-metal"><stop stop-color="#506274"/><stop offset=".14" stop-color="#ffeacc"/><stop offset=".26" stop-color="#eff5f2"/><stop offset=".5" stop-color="#93a7b5"/><stop offset=".7" stop-color="#657d90"/><stop offset=".95" stop-color="#c3d6df"/><stop offset="1" stop-color="#728899"/></linearGradient>
      <linearGradient id="sh-ch4"><stop stop-color="#008b82"/><stop offset=".4" stop-color="#78f3d4"/><stop offset="1" stop-color="#45b9a7"/></linearGradient>
      <linearGradient id="sh-lox"><stop stop-color="#4295db"/><stop offset=".4" stop-color="#a8e5ff"/><stop offset="1" stop-color="#6da9e0"/></linearGradient>
      <pattern id="sh-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="#7ec8cf" stroke-opacity=".14" fill="none"/></pattern>
      <pattern id="sh-mesh" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#09203a" stroke="#b9ced9"/></pattern>
      <pattern id="sh-tiles" width="7" height="8" patternUnits="userSpaceOnUse"><path d="M0 2L3.5 0L7 2V6L3.5 8L0 6Z" fill="#0b1b30" stroke="#42536a" stroke-width=".7"/></pattern>
    </defs>
    <path fill="url(#sh-grid)" d="M0 0H380V592H0Z"/>
    <path d="M190 9V${sn?303:586}" stroke="#72d9cf" stroke-dasharray="3 4" opacity=".8"/>
    <g class="sh-piece" style="--shift:-32px">
      <path d="M163 124V110Q162 69 190 42Q218 69 217 110V124Z" fill="url(#sh-metal)"/>
      ${sn?'':`<path d="M163 124V110Q162 69 190 42Q176 63 176 124Z" fill="url(#sh-tiles)"/>
      <g class="sh-fluid">${multi(5,i=>`<rect x="178" y="${85+i*7}" width="29" height="5" rx="1" fill="#15394c" stroke="#8debd2"/>`)}</g>`}
      <g transform="translate(0 ${v>=3?-10:0})"><path d="M168 79L145 108V119L164 112ZM212 79L235 108V119L216 112Z" fill="url(#sh-metal)" stroke="#23374e"/>${label(1,108,false,148)}</g>
      ${sn?'':label(0,68,true,206)}
    </g>
    <g class="sh-piece" style="--shift:-14px">
      <rect x="163" y="124" width="54" height="104" fill="url(#sh-metal)"/>
      ${multi(10,i=>`<path d="M163 ${124+i*10}h54" stroke="#415568" opacity=".45"/>`)}
      ${sn?'':'<rect x="163" y="124" width="13" height="104" fill="url(#sh-tiles)"/>'}
      ${tank(125,43,true)}${tank(168,59,false)}${label(2,161,true)}
    </g>
    <g class="sh-piece" style="--shift:3px">
      <path d="M163 197L133 239V252L163 244ZM217 197L247 239V252L217 244Z" fill="url(#sh-metal)" stroke="#23374e"/>
      <rect x="163" y="228" width="54" height="23" fill="url(#sh-metal)"/>
      <rect x="163" y="246" width="54" height="5" fill="#33485c"/>
      ${multi(3,i=>nozzle(172+i*18,251,sn?1:1.18))}${label(3,258,false,171)}
    </g>
    ${sn?'':`<g class="sh-piece" style="--shift:23px">
      <rect x="163" y="267" width="54" height="22" fill="url(#sh-metal)"/>
      ${multi(modern?5:7,i=>`<rect x="${165+i*(modern?10:7)}" y="270" width="${modern?8:5}" height="15" rx="2" fill="#173547"/>`)}
      ${label(4,278,true)}
    </g>
    <g class="sh-piece" style="--shift:${modern?23:38}px">
      <rect x="163" y="289" width="54" height="222" fill="url(#sh-metal)"/>
      ${multi(22,i=>`<path d="M163 ${289+i*10}h54" stroke="#29425c" opacity=".4"/>`)}
      ${tank(291,88,true)}${tank(379,121,false)}
      <path d="M163 345V500H170V355M217 345V500H210V355" fill="#91a8b8" stroke="#50677a"/>
      <g transform="translate(190 ${fin})">
        ${[-1,1].map(d=>`<g transform="scale(${d} 1)"><rect x="26" y="-5" width="${modern?42:32}" height="${modern?16:12}" rx="4" fill="url(#sh-mesh)" stroke="#84b6c4"/></g>`).join('')}
      </g>
      ${label(5,fin,false,144)}${label(6,416,true)}
      <text x="239" y="${fin+34}" fill="#8df0de" font-size="14">${modern?'3 片 · 下移':'4 片'}（总数）</text>
    </g>
    <g class="sh-piece" style="--shift:48px">
      <path d="M163 511H217L222 521V526H158V521Z" fill="url(#sh-metal)"/>
      ${multi(7,i=>nozzle(163+i*9,526,.69))}${label(7,528)}
    </g>`}
    </svg>`
  }
  function choose(i){
    sel=i
    const [name,q,text,idea]=parts[i]
    const special=v===0
    const heading=special&&i===3?'原型机用哪几台发动机返回？':q
    get('.sh-info').innerHTML=`<div class="sh-caption">${i<4?(special?'试验机':'上面级'):i===4?'两级接口':'助推器'}　/　${name}</div><h3>${heading}</h3>
    <p>${special&&i===3?'SN15 用三台猛禽完成高空试飞。上升到接近最高点时发动机依次关闭，着陆前重新点火。完整飞船为适应空间飞行，另有三台真空型猛禽。':text}</p>
    <div class="sh-insight">${special&&i===3?'这次高空试飞能检查发动机重启和翻转，无法验证真空喷管在太空中的工作。':idea}</div>`
    base.querySelectorAll('[data-part]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.part===i))
    const booster=i>3
    function ring(n,r,size,c,offset=0){return multi(n,k=>{
      const a=2*Math.PI*k/n+offset
      return `<circle cx="${50+r*Math.sin(a)}" cy="${50-r*Math.cos(a)}" r="${size}" fill="#0c2134" stroke="${c}" stroke-width="2"/>`
    })}
    get('.sh-ends').innerHTML=`<svg viewBox="0 0 100 100" aria-label="发动机群端视示意"><circle cx="50" cy="50" r="48" fill="#183d51" stroke="#91adba" stroke-width="3"/>${booster?ring(20,39,4.8,'#b3d2db')+ring(10,24,5.2,'#80f3da')+ring(3,9,5.5,'#ffd06a'):ring(3,special?21:13,special?12:7,'#7bf1d9')+(special?'':ring(3,29,15,'#ffd06a',Math.PI/3))}</svg>
      <div><b>${booster?'一级 · 33 台猛禽':special?'原型机 · 3 台猛禽':'飞船 · 6 台猛禽'}</b><br>${booster?'外圈 20 台，中圈 10 台，中心 3 台。':special?'三机布局适用于原型试飞。':'绿色为海平面型，金色为真空型。'}侧视图仅画部分喷管。</div>`
  }
  function update(){
    const [year,tag,title,body,part,id]=flights[v]
    base.querySelectorAll('[data-year]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.year===v))
    get('.sh-event').innerHTML=`<div class="sh-caption">${year}　/　${tag}</div><h3>${title}</h3><p>${body}</p>${ref(id,id===2?'NASA 热分级仿真':'查阅试飞记录')}${v===4?'　'+ref(16,'第 16 飞'):''}`
    plate()
    choose(part)
  }
  base.addEventListener('click',e=>{
    const b=e.target.closest('[data-year],[data-part],[data-act]')
    if(!b)return
    const {year,part,act}=b.dataset
    if(year!==undefined){v=+year;update()}
    if(part!==undefined)choose(+part)
    if(act==='open'){
      const open=base.classList.toggle('sh-open')
      b.setAttribute('aria-pressed',open)
      b.textContent=open?'合拢结构':'分解结构'
    }
    if(act==='cut'){
      const cut=base.classList.toggle('sh-cut')
      b.setAttribute('aria-pressed',cut)
      b.textContent=cut?'显示外观':'显示剖面'
      get('.sh-note').textContent=cut?'绿色 CH₄ 为液态甲烷，蓝色 O₂ 为液氧 · 比例已调整':'外观图 · 点击“显示剖面”查看贮箱'
    }
    if(act==='next')choose(v===0?sel%3+1:(sel+1)%8)
  })
  base.addEventListener('keydown',e=>{
    if(e.target.hasAttribute('data-part')&&['Enter',' '].includes(e.key)){
      e.preventDefault()
      choose(+e.target.dataset.part)
    }
  })
  update()
})()

