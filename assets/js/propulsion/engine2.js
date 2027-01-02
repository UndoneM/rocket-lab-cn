(() => {
  const root = document.getElementById('engine2')
  if (!root) return
  const cycles = [
    ['燃气发生器','开式 · GG','为什么有一小股独立尾焰？','两种推进剂经泵增压后，各分一小股给燃气发生器。这里产生的热气驱动涡轮，涡轮通过轴带动泵。其余推进剂直接送往主燃烧室。','涡轮排气可以独立排出，也可以送入主喷管喉部下游。它仍能贡献部分推力，却没有经历主室的完整膨胀过程。','涡轮出口不用克服主室压力，泵与推力室比较容易分开研制。代价是这股排气通常拉低整机比冲。','土星五号 F‑1'],
    ['富燃分级燃烧','闭式 · FRSC','燃料第一次为什么没烧完？','图中采用单预燃室简图。燃料与少量氧化剂先反应，氧化剂不足，产物里保留许多可燃成分。富燃气先驱动涡轮。','涡轮排气进入主室，与剩余氧化剂继续反应。两次燃烧发生在同一台发动机里，和火箭的一、二级无关。','涡轮出口压力必须足以把气体送进主室，泵要提供更高的压升。真实发动机可能用两个富燃预燃室，数量本身无法判别是否全流量。','航天飞机主发动机 SSME 属富燃路线'],
    ['富氧分级燃烧','闭式 · ORSC','换成氧化剂过量，会发生什么？','把上一幅图的角色对调。氧化剂与少量燃料在预燃室反应，得到含过量氧的气体。它驱动涡轮，燃料主流另走一条路。','富氧气经过涡轮后，与剩余燃料在主室汇合。沿图中左侧绿色主干，可以看到燃料绕过涡轮。','高温富氧气流让涡轮、密封与管路面对更严苛的材料相容性要求。评价循环时要把材料和寿命算进去。','Atlas III 使用的 RD‑180'],
    ['全流量分级燃烧','闭式 · FFSC','为什么两边各有一台涡轮？','燃料主流分得少量氧化剂，形成富燃气。氧化剂主流分得少量燃料，形成富氧气。两股气体分别驱动各自一侧的涡轮。','两路涡轮排气都进入主室。理想化主流中，所有推进剂都经过某一台涡轮，这就是“全流量”的含义。','同样的轴功率下，让更多质量通过涡轮，可以降低单位质量所需的焓降。两路压力、温度和转速之间的配合也更复杂。','NASA 联合研制的 IPD 验证机'],
    ['闭式膨胀','闭式 · EXP','没有预燃室，泵靠什么转？','燃料泵把低温燃料送过推力室壁内的冷却通道。燃料吸收壁面的热量，温度和焓升高，随后在涡轮内膨胀做功。','做完功的燃料仍进入主室，与氧化剂燃烧。这里的“膨胀”特指涡轮里的过程，各种发动机的喷管都会让燃气膨胀。','可从壁面吸收的热量限制了涡轮可用功率，扩大推力时尤其要留意。另有开式膨胀循环，会把做过功的一部分工质排走。','半人马座上面级 RL10A‑4‑1']
  ]
  const parts = [
    ['供给与阀门','把推进剂从贮箱送向高压燃烧室，先要克服沿途压降。挤压式靠贮箱压力，省去泵却增加贮箱承压负担。泵压式把高压集中在泵后。阀门负责隔断或调节流量，管路和阀门的动态响应也会影响推力变化。'],
    ['泵、涡轮与轴','从机械角度看，泵消耗轴功，涡轮输出轴功。液体近似不可压缩时，泵所需轴功约为体积流量乘压升，再除以效率。即使质量流量相同，密度较小的液体也需要更大的体积流量。电动泵则由电机供功，随箭电池的质量和工作时长进入权衡。'],
    ['喷注器与燃烧室','喷注器负责分配推进剂，让两股流体充分接触。主室给混合、反应和放热留出空间。若放热的波动持续给室内的声学振荡补充能量，压力振幅就可能增长，因此平均推力合格也不能代替稳定性验证。'],
    ['室壁与冷却','再生冷却让推进剂流过壁内通道，把热带回燃烧过程。膜冷却让较冷流体覆盖内壁，代价是部分推进剂未必充分参与核心区燃烧。烧蚀冷却允许材料逐渐消耗，因此复用时还要评估剩余厚度和修复工作量。'],
    ['喉部与喷管','燃气的热能在喷管中转化为有方向的动能。壅塞时喉部达到声速。若气流平滑转入超声速且没有激波和分离，就会在扩张段继续加速。此时增大出口面积能让气体膨胀得更充分，也会占据更大的箭底空间，影响多台发动机的摆动间隙。'],
    ['推力架与伺服机构','发动机把轴向载荷经安装点传入箭体。若采用摆动发动机，执行机构改变推力方向，推力作用线与质心之间的垂距决定力矩。摆动还会牵动软管和电缆，因此机构运动包络、接头载荷与疲劳寿命要一起审查。']
  ]
  root.innerHTML = `
  <style>
    #engine2{--e2navy:#092b41;--e2gold:#ffd082;overflow-wrap:anywhere}
    #engine2 .e2grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:16px 0}
    #engine2 .e2grid article{padding:15px 18px}
    #engine2 .e2grid p{margin:6px 0}
    #engine2 .e2switch{display:flex;gap:7px;flex-wrap:wrap;margin:16px 0}
    #engine2 button{font-weight:600;line-height:1.6;font-family:inherit;font-size:14px;padding:7px 11px;white-space:normal}
    #engine2 button[aria-pressed=true]{color:white;background:#006e68;border-color:#006e68}
    #engine2 .e2lab{display:grid;grid-template-columns:minmax(0,1.24fr) minmax(0,1fr);background:white;border:1px solid #ccdede;border-radius:16px;overflow:hidden}
    #engine2 .e2figure{background:var(--e2navy);padding:14px;color:white;display:flex;flex-direction:column;justify-content:center}
    #engine2 .e2figure svg{width:100%;display:block;max-width:580px;margin:auto}
    #engine2 .e2figure button{background:none;color:white;border-color:#75959f;padding:4px 10px}
    #engine2 .e2bar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:7px;font-size:14px}
    #engine2 .e2bar strong{color:var(--e2gold)}
    #engine2 .e2legend{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;font-size:13px}
    #engine2 .e2legend i{display:inline-block;width:14px;border-top:4px solid currentColor;vertical-align:middle;margin-right:4px}
    #engine2 .e2body{padding:clamp(15px,2vw,28px);align-self:center}
    #engine2 .e2body p{margin:4px 0 13px}
    #engine2 .e2body small{display:block;border-top:1px solid #cbdeda;padding-top:10px}
    #engine2 .e2flow{animation:e2stream 1.2s linear infinite}
    #engine2 .e2stop .e2flow{animation-play-state:paused}
    #engine2 .e2track{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 6px}
    #engine2 .e2track button{font-size:13px;flex:1 1 auto;white-space:nowrap}
    #engine2 .e2track button[aria-pressed=true]{background:#ffcf81;border-color:#ffcf81;color:#102c40}
    #engine2 .e2hint{color:#dceff4;font-size:14px;line-height:1.65;min-height:3.3em}
    #engine2 .e2body a{text-decoration:underline;text-underline-offset:3px}
    #engine2 .e2figure .e2dim{opacity:.18}
    #engine2 .e2figure .e2dim .e2flow{animation:none}
    #engine2 .e2caption{padding:13px 16px;background:#e5f4f0;border-left:4px solid #007c75;margin-top:12px}
    @keyframes e2stream{to{stroke-dashoffset:-24}}
    #engine2 .e2foot{font-size:14px;color:#516975;margin:10px 0 26px}
    #engine2 .e2parts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px;align-items:start;margin-bottom:20px}
    #engine2 .e2parts details{padding:12px 15px}
    #engine2 .e2test{margin:18px 0}
    #engine2 .e2test output{font-weight:bold;color:#006861}
    #engine2 .e2test .e2grid div{background:#eef6f5;padding:12px;border-radius:10px}
    #engine2 .e2test strong{display:block;font-size:22px;color:#0b5461;font-variant-numeric:tabular-nums}
    #engine2 .e2refs a{font-size:14px;display:inline-block;padding:6px 12px 6px 0;text-decoration:underline;text-underline-offset:4px}
    @media(max-width:1150px){#engine2 .e2lab{grid-template-columns:1fr}#engine2 .e2figure svg{max-width:470px}}
    @media(max-width:720px){#engine2 .e2parts,#engine2 .e2grid{grid-template-columns:1fr}#engine2 .e2figure{padding:10px 7px}#engine2 .e2legend{gap:7px}#engine2 .e2test .e2grid{gap:5px}#engine2 .e2test .e2grid div{display:flex;align-items:center;justify-content:space-between;padding:7px 10px}#engine2 .e2test strong{font-size:18px}}
  </style>
  <h3>先问推进剂以什么形态储存</h3>
  <div class="e2grid">
    <article><b>固体　·　壳体兼作燃烧室</b><p>燃料和氧化剂组成固体药柱，燃面随工作时间变化。常规固体助推器适合短时间提供大推力，点火后很难像液体发动机那样用阀门随时关机再启动。</p></article>
    <article><b>液体　·　流量可以调节</b><p>双组元系统分别储存燃料和氧化剂。控制供给便能改变推力，能否深度节流、空中重启还要看具体设计。单组元推力器也可利用一种推进剂分解释放的能量。</p></article>
    <article><b>混合　·　两种相态接触</b><p>典型组合是固体燃料和流动的氧化剂。可通过切断氧化剂供给关机。燃料表面不断后退，参与反应的面积也在变，维持理想混合状态是难点。</p></article>
  </div>
  <p>再问能量从哪里来。上面三类都属于化学推进。电推进可以借电场加速离子，适合在轨长时间小推力工作。Electron 火箭的 Rutherford 虽然用电池带动泵，主推力仍来自化学燃烧。</p>
  <h3 id="cycles">从 Merlin 到 Raptor，涡轮排气去了哪里？</h3>
  <p>先想象一台水车带动两台水泵。水流推着水车转，转轴带着泵转。换到火箭上，推着叶片转的是热气，泵送的是燃料和氧化剂。水车做过功，水还在流。不同循环的关键区别之一，就在于做完功的气体接着流向哪里。</p>
  <div class="e2switch" role="group" aria-label="选择发动机循环">${cycles.map((c,i)=>'<button type="button">'+(i===0?'Merlin · ':i===3?'Raptor · ':'')+c[0]+'</button>').join('')}</div>
  <div class="e2lab">
    <div class="e2figure">
      <div class="e2bar"><strong></strong><button type="button"></button></div>
      <svg viewBox="0 0 540 490" role="img" xmlns="http://www.w3.org/2000/svg"></svg>
      <div class="e2legend">${['燃料','氧化剂','涡轮工质','机械轴'].map((s,i)=>'<span><i style="color:'+['#4ce5bc','#79baff','#ffc16a','#bacbd3'][i]+'"></i>'+s+'</span>').join('')}</div>
      <div class="e2track" role="group" aria-label="高亮循环图中某一路径">${['全部','燃料','氧化剂','涡轮工质','机械轴'].map(s=>'<button type="button">'+s+'</button>').join('')}</div>
      <div class="e2hint" aria-live="polite"></div>
    </div>
    <div class="e2body" aria-live="polite"></div>
  </div>
  <p class="e2foot">亮点沿流体前进，实心圆是分支，交叉无圆点的管线互不连通。灰轴只传递机械功。图中合并了部分轴系、泵和冷却支路，动画速度与线宽不代表实测流量。只展示稳定工作状态。</p>
  <h3>把发动机拆成六个功能单元</h3>
  <div class="e2parts">${parts.map(([t,p],i)=>'<details'+(i<2?' open':'')+'><summary>0'+(i+1)+'　'+t+'</summary><p>'+p+'</p></details>').join('')}</div>
  <article class="e2test">
    <h3>喷管实验　·　同一台发动机，升高后推力为什么变了？</h3>
    <p>假想一台发动机每秒排出 100 kg 燃气，出口速度 3,000 m/s，出口面积 0.50 m²，出口静压 60 kPa。先固定这些条件，只改变环境压强。</p>
    <label>环境压强 pₐ　<output></output><input type="range" min="0" max="101" step="1" value="101"></label>
    <div class="e2bar">${['近真空','压力匹配','近海平面'].map((t,i)=>'<button type="button" data-p="'+[0,60,101][i]+'">'+t+'</button>').join('')}</div>
    <div class="e2grid"><div>动量项 ṁvₑ<strong>300 kN</strong></div><div>压力项 (pₑ − pₐ) Aₑ<strong></strong></div><div>总推力 F<strong></strong></div></div>
    <div class="e2result" aria-live="polite"></div>
    <p>保持出口状态不变，环境压强每降低 1 kPa，压力推力就增加 0.50 kN。比冲 Iₛₚ = F / (ṁg₀)，表示单位重量流率产生的推力。这里忽略流动分离与内部工况变化，不能用来外推真实喷管在严重过膨胀时的表现。</p>
    <details><summary>推导　扩张段越来越宽，为什么燃气反而加速？</summary>
    <p>取稳态、无黏、准一维等熵流。质量守恒给出 ρvA 为常数，取对数微分得到 dρ/ρ + dv/v + dA/A = 0。沿流线的动量方程给出 dp = −ρv dv。等熵声速满足 a² = dp/dρ，代入得到 dρ/ρ = −(v/a)² dv/v。</p>
    <div class="eq">dA/A = (M² − 1) dv/v</div><p>这里 M = v/a 是马赫数。亚声速时，加速要求面积收缩。超声速时，加速要求面积扩张。在光滑收缩扩张喷管内连续跨过声速的解，会在最窄处满足 M = 1。仅凭形状不能保证一定达到这个工况。</p></details>
  </article>
  <h3>从任务反推设计，再用试验检查假设</h3>
  <div class="e2grid">
    <article><b>01　把任务写成工况</b><p>一级要带着整箭离地，着陆时质量却小得多。既要看起飞推力，也要看只开部分发动机时的最小稳定推力。上面级则要问滑行多久后还需重新点火。</p></article>
    <article><b>02　一起比较整级质量</b><p>比较候选推进剂的比冲、密度和储存条件，再把贮箱、隔热、泵和喷管一起计入。高比冲节省的推进剂，可能有一部分被更大的贮箱抵消。</p></article>
    <article><b>03　检查循环能否自洽</b><p>在同一工况下列出流量分配、泵所需功率、涡轮可用功率和室壁热量收支。若冷却或供能不足，就要回到循环选择重新评估。</p></article>
    <article><b>04　放回箭体检查接口</b><p>单机能摆动，不代表整组都能避开相邻喷管。还要审查推力架的载荷路径、管路位移、尾舱受热和更换部件需要的空间。</p></article>
    <article><b>05　从部件到整级验证</b><p>部件试验先核对各自的假设。整机试验观察启动、稳定工作和关机的相互影响。整级试验再检查贮箱、供给管路、箭体振动与多机工作之间的耦合。</p></article>
    <article><b>06　复用时看累积变化</b><p>对同一台发动机，按编号追踪热循环、振动、泄漏检查和拆检结果。一次成功点火只能验证一次经历，寿命判断还需要多次工作后的变化趋势。</p></article>
  </div>
  <details class="e2refs"><summary>原始资料与延伸阅读</summary>
  ${[
    ['SpaceX · Merlin 单轴双泵与推力室','https://www.spacex.com/media/falcon-users-guide-2021-09.pdf#page=7'],
    ['SpaceX · SN6 与 Raptor 循环','https://www.spacex.com/launches/starship-sn6'],
    ['NASA · 真空猛禽低温启动试验','https://www.nasa.gov/blogs/artemis/2023/09/14/spacex-completes-engine-tests-for-nasas-artemis-iii-moon-lander/'],
    ['NASA · 推进系统分类','https://www.nasa.gov/smallsat-institute/sst-soa/in-space_propulsion/'],
    ['Rocket Lab · Rutherford 电动泵','https://rocketlabcorp.com/launch/electron/'],
    ['NASA · 开闭式循环对照，第 21 页','https://ntrs.nasa.gov/api/citations/20110003599/downloads/20110003599.pdf#page=21'],
    ['NASA · 泵压式架构与试验','https://ntrs.nasa.gov/api/citations/20080019636/downloads/20080019636.pdf#page=375'],
    ['NASA · 燃气发生器与 F‑1','https://ntrs.nasa.gov/api/citations/19910021901/downloads/19910021901.pdf#page=24'],
    ['NASA · 全流量 IPD 研究','https://ntrs.nasa.gov/citations/20040075665'],
    ['NASA Glenn · 喷管方程','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/nozzle-design/'],
    ['NASA · 过膨胀与侧载荷','https://ntrs.nasa.gov/citations/20070031864'],
    ['NASA · 富氧循环与 RD‑180','https://ntrs.nasa.gov/api/citations/20010025824/downloads/20010025824.pdf#page=16']
  ].map(([name,url])=>'<a href="'+url+'" target="_blank" rel="noopener">'+name+' ↗</a>').join('')}
  </details>`
  const q=s=>root.querySelector(s)
  const diagram=q('svg'), figure=q('.e2figure'), play=q('.e2bar button')
  const fuel='#4ce5bc', ox='#79baff', hot='#ffc16a'
  const focusButtons=[...root.querySelectorAll('.e2track button')]
  let focus=0, cycle=0
  const walks=[
    ['把绿色煤油管看成一条有岔口的河。主流去喷注器，小支流去燃气发生器。','蓝色液氧管也有一处分流。一小股液氧与煤油一起给涡轮提供动力。','沿橙色线走到末端。图中这股排气绕开主燃烧室，单独排出。','Merlin 1D 的两台泵和涡轮共用一根轴。灰线弯折只为排版，实际共轴旋转。'],
    ['燃料主流先进入预燃室，只有一部分在这里燃烧。','少量氧化剂去预燃室，主流留给主燃烧室。','富燃气经过涡轮，进主室后还能继续与氧化剂反应。','涡轮带动泵。这里把轴系画在一起，实际发动机可能分成多套。'],
    ['少量燃料去预燃室，主流绕开涡轮，直接去喷注器。','氧化剂主流先去预燃室，与少量燃料反应。','富氧气驱动涡轮后进入主室，在那里遇到燃料主流。','灰线传递转矩。实际泵和涡轮数量取决于具体型号。'],
    ['甲烷主流走左边，少量甲烷跨到右边的富氧预燃室。换成氧化剂视图，观察相反的分流。','液氧主流走右边，少量液氧跨到左边的富燃预燃室。','两条橙色路线都经过涡轮，随后在主燃烧室会合。对比 Merlin，找一找少了哪条排气支路。','左、右各有一套涡轮泵。两根轴可以各自旋转，但推进剂在两侧交叉供给，工作状态仍相互影响。'],
    ['顺着绿线看，燃料经过推力室壁吸热后变成涡轮工质。','氧化剂直接流向主室，图中没有预燃室。','橙线从冷却通道出口开始。受热的燃料驱动涡轮，再进主室参与燃烧。','泵的动力来自燃料吸收的热。图中合并了轴系，用来追踪功的去向。']
  ]
  function trace(n){
    focus=n
    diagram.querySelectorAll('[data-trace]').forEach(g=>g.classList.toggle('e2dim',n!==0 && +g.dataset.trace!==n))
    focusButtons.forEach((b,k)=>b.setAttribute('aria-pressed',String(n===k)))
    q('.e2hint').textContent=n?walks[cycle][n-1]:'点亮一条路线，再切换上方的发动机循环。高亮会保留，方便比较同一股流体的去向。'
  }
  focusButtons.forEach((b,n)=>b.onclick=()=>trace(n))
  function draw(i){
    cycle=i
    const [name,type,title,first,last,trade,ref]=cycles[i]
    const full=i===3, exp=i===4
    const pipe=(d,c)=>`<g data-trace="${c===fuel?1:c===ox?2:3}"><path d="${d}" fill="none" stroke="#092b41" stroke-width="10"/><path d="${d}" fill="none" stroke="${c}" stroke-linejoin="round" stroke-width="5"/><path d="${d}" fill="none" stroke="white" stroke-width="3.5" stroke-dasharray="5 19" class="e2flow"/></g>`
    const dot=(x,y,c)=>`<circle data-trace="${c===fuel?1:2}" cx="${x}" cy="${y}" r="6" fill="${c}"/>`
    const label=(x,y,t,c='white')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="18" font-weight="600" fill="${c}">${t}</text>`
    const box=(x,y,t,c,w=130)=>`<rect x="${x-w/2}" y="${y-20}" width="${w}" height="40" fill="#133e53" stroke="${c}" stroke-width="2" rx="12"/>`+label(x,y+6,t,c)
    const shaft=full?'M90 97H107V243H143M450 97H433V243H397':'M90 97H450M162 97V229H240'
    let g=`<defs><linearGradient id="e2fire" x2="0" y2="1"><stop stop-color="#fff0ba"/><stop offset=".5" stop-color="#fab457"/><stop offset="1" stop-color="#e56842" stop-opacity=".05"/></linearGradient></defs>
    <g data-trace="4"><path d="${shaft}" stroke="#b9cdd4" stroke-width="8" fill="none"/><path d="${shaft}" stroke="#577583" stroke-width="3" stroke-dasharray="5 5" fill="none"/></g>
    <path d="M208 322H332V373Q332 387 294 401Q291 410 344 454H196Q249 410 246 401Q208 387 208 373Z" fill="url(#e2fire)" stroke="#d5e5eb" stroke-width="5"/>
    <path d="M239 414L208 486H332L301 414" fill="url(#e2fire)"/>`
    g+=pipe('M90 50V140',fuel)+pipe('M450 50V140',ox)
    if(i===0||i===2)g+=pipe('M90 140V178H270',fuel)
    if(i===0||i===1)g+=pipe('M450 140V155H270V178',ox)
    if(i===1)g+=pipe('M90 140V178H270',fuel)
    if(i===2)g+=pipe('M450 140V178H270',ox)
    if(i===0||i===2)g+=pipe('M90 140V294H224V322',fuel)+dot(90,178,fuel)
    if(i===0||i===1||exp)g+=pipe('M450 140V294H316V322',ox)+(exp?'':dot(450,155,ox))
    if(exp){
      g+=pipe('M90 140V439H193L229 405L195 379V318',fuel)+pipe('M195 318H149V245H270',hot)
      g+=box(90,187,'吸收壁热',fuel,120)
    }else if(full){
      g+=pipe('M90 140V195H184',fuel)+pipe('M450 140V195H356',ox)+pipe('M90 140H327V195',fuel)+pipe('M450 140V155H215V195',ox)+dot(90,140,fuel)+dot(450,155,ox)
      g+=pipe('M184 195V274H242V322',hot)+pipe('M356 195V274H298V322',hot)
      g+=box(184,195,'富燃预燃室',hot)+box(356,195,'富氧预燃室',hot)
    }else{
      g+=pipe('M270 178V246',hot)
      g+=box(270,178,['燃气发生器','富燃预燃室','富氧预燃室'][i],hot,150)
    }
    if(i===0)g+=pipe('M270 246V272H152V398',hot)+label(152,425,'独立排气',hot)
    else if(!full)g+=pipe('M270 246V322',hot)
    for(const [x,c,t] of [[90,fuel,'燃料'],[450,ox,'氧化剂']]){
      g+=box(x,35,t+'贮箱',c)+`<circle cx="${x}" cy="97" r="27" fill="#133e53" stroke="${c}" stroke-width="3"/>`+label(x,103,'泵',c)
    }
    for(const x of full?[184,356]:[270]){
      g+=`<path d="M${x-35} 220h70l14 44h-98Z" fill="#704823" stroke="${hot}" stroke-width="2"/>`+label(x,249,'涡轮')
    }
    g+=box(270,323,'喷注器','#c6dae5',140)+label(270,370,'主燃烧室','#492b10')
    g+=label(407,406,'喉部')+label(407,457,'扩张段')+'<path d="M301 402H379M345 452H371" stroke="#c9deeb" stroke-width="2"/>'
    diagram.innerHTML=g
    trace(focus)
    diagram.setAttribute('aria-label',name+'循环流路示意。'+first+last)
    q('.e2bar strong').textContent=type
    q('.e2body').innerHTML=`<h3>${title}</h3><b>01　追踪动力来源</b><p>${first}</p><b>02　看排气去向</b><p>${last}</p><b>03　比较工程取舍</b><p>${trade}</p><small>${ref}</small>`
    if(i===0||i===3)q('.e2body').insertAdjacentHTML('beforeend','<div class="e2caption">'+(i===0?
      '<b>猎鹰 9 号 · Merlin 1D</b><p>在图中选「机械轴」。同一根轴带动液氧泵和煤油泵，转速相同。就像把大小不同的风扇装在同一根轴上，转速一样，送出的流量仍可以不同。</p><a href="https://www.spacex.com/media/falcon-users-guide-2021-09.pdf#page=7" target="_blank" rel="noopener">读 《Falcon User’s Guide》2021 年版第 3 页 ↗</a>':
      '<b>星舰 · Raptor 猛禽</b><p>选「涡轮工质」再切回 Merlin，留意橙线的终点。猛禽让两股气体都去主室。SpaceX 在 SN6 试飞记录里明确写出了这种循环。</p><a href="https://www.spacex.com/launches/starship-sn6" target="_blank" rel="noopener">读 SpaceX 的 SN6 记录 ↗</a>')+'</div>')
    root.querySelectorAll('.e2switch button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
  }
  root.querySelectorAll('.e2switch button').forEach((b,i)=>b.onclick=()=>draw(i))
  function pause(v){
    figure.classList.toggle('e2stop',v)
    play.textContent=v?'播放流动 ▷':'暂停流动 Ⅱ'
  }
  play.onclick=()=>pause(!figure.classList.contains('e2stop'))
  pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
  draw(0)
  root.addEventListener('cycle-view',e=>{if([0,1,2,3,4].includes(e.detail)){draw(e.detail);trace(3)}})
  const range=q('.e2test input')
  function update(){
    const pa=+range.value, pressure=(60-pa)*.5, f=300+pressure
    q('output').textContent=pa+' kPa'
    range.setAttribute('aria-valuetext',pa+' kPa')
    root.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',pa===Number(b.dataset.p)))
    const values=root.querySelectorAll('.e2test strong')
    values[1].textContent=(pressure>0?'+':'')+pressure.toFixed(1)+' kN'
    values[2].textContent=f.toFixed(1)+' kN'
    q('.e2result').innerHTML='<b>比冲 '+(f*10/9.80665).toFixed(1)+' s　·　'+(pa>60?'过膨胀':pa<60?'欠膨胀':'压力匹配')+'</b>　'+(pa>60?'出口压强低于环境，压力项为负。':pa<60?'燃气离开出口时仍能继续膨胀，压力项为正。':'压力项为零，燃气携带的动量仍产生推力。')
  }
  range.oninput=update
  root.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{range.value=b.dataset.p;range.dispatchEvent(new Event('input'))})
  update()
})()

