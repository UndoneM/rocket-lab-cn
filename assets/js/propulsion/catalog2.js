(() => {
 const root=document.getElementById('catalog2')
 if(!root)return
 const sources=[
  ['SpaceX','https://www.spacex.com/vehicles/falcon-9/'],
  ['SpaceX · SN6','https://www.spacex.com/launches/starship-sn6'],
  ['蓝箭航天','https://www.landspace.com/product.html?mao=2'],
  ['国家航天局','https://www.cnsa.gov.cn/n6758823/n6758838/c6771190/content.html'],
  ['Blue Origin','https://www.blueorigin.com/engines'],
  ['ULA','https://www.ulalaunch.com/rockets/atlas-v'],
  ['JAXA','https://www.rocket.jaxa.jp/rocket/h3/system.html'],
  ['ESA','https://www.esa.int/articles/about-us/directorates/space-transportation/ariane/all-engines-for-ariane-6-complete-qualification-tests'],
  ['NASA','https://www.nasa.gov/reference/space-launch-system-rs-25-core-stage-engine/'],
  ['ESA','https://www.esa.int/articles/about-us/directorates/space-transportation/ariane/the-engines-of-ariane-6'],
  ['国家航天局','https://www.cnsa.gov.cn/n6758968/n6758973/c10342660/content.html'],
  ['SpaceX · 星舰','https://www.spacex.com/vehicles/starship/'],
  ['SpaceX · Falcon User’s Guide','https://www.spacex.com/assets/media/falcon-users-guide-2025-05-09.pdf#page=19'],
  ['NASA · 猛禽试验','https://www.nasa.gov/blogs/artemis/2023/09/14/spacex-completes-engine-tests-for-nasas-artemis-iii-moon-lander/']
 ]
 const rows=[
 ['Merlin 1D','美国','液氧煤油','燃气发生器','海平面',845,'猎鹰 9 号一级','从箭底往上看，八台围住中间一台。起飞时九台并联，回收时只开其中部分发动机。单机还有调节推力的余地。',0,12],
 ['Merlin Vacuum','美国','液氧煤油','燃气发生器','真空',981,'猎鹰 9 号二级','只需放下一台发动机，就能给喷管多留空间。用户指南中真空梅林的出口面积是喉部的 165 倍，这个数字比较的是面积。',0,12],
 ['Raptor 猛禽','美国','液氧甲烷','全流量分级燃烧','多代机型',null,'星舰与超重型助推器','两股预燃气各推一台涡轮，再进入主燃烧室。猛禽既有适应海平面的版本，也有真空版。不同代次和版本的推力不能合成一个数。',1,11,13],
 ['天鹊 TQ-12A','中国','液氧甲烷','燃气发生器','海平面',830,'朱雀二号系列','蓝箭给出的海平面推力为 84.6 吨力，比冲 293 秒。A 型做过二次起动试车，朱雀三号产品页列出的一级动力则为 12B。',2],
 ['天鹊 TQ-12B','中国','液氧甲烷','循环未核实','单机未单列',null,'朱雀三号一级','一级采用九台发动机并联。资料中的 900 吨力是全箭起飞推力，不宜直接当成一台发动机的额定推力。',2],
 ['天鹊 TQ-15B','中国','液氧甲烷','循环未核实','单机未单列',null,'朱雀三号二级','上面级采用一台真空型发动机。一级需要给九台发动机分配底部空间，上面级可为单个喷管留出较大的扩张空间。',2],
 ['YF-100','中国','液氧煤油','高压补燃','120 吨力级',null,'长征五号助推器','煤油密度高，适合在有限贮箱空间内储存较多燃料。高压补燃使涡轮排气继续参与主室做功，也对材料耐氧化能力提出要求。',3,10],
 ['BE-4','美国','液氧天然气','富氧分级燃烧','厂商标称',2846,'新格伦、火神一级','新格伦一级有采用 7 台 BE-4 并联的构型，火神一级采用 2 台。蓝色起源产品页给出的节流下限为 978 kN，具体任务构型须另查。',4],
 ['BE-3U','美国','液氧液氢','开式膨胀','厂商标称',890,'新格伦上面级','氢从冷却通道吸热，随后驱动涡轮。厂商列出的节流下限为 445 kN，发动机能再次起动。',4],
 ['BE-7','美国','液氧液氢','双膨胀','厂商标称',44.5,'蓝月亮登月器','厂商给出的下限为 8.9 kN。月面下降接近结束时，推进剂已大量消耗，较低的可用推力有利于控制下降。',4],
 ['RD-180','俄罗斯','液氧煤油','富氧分级燃烧','海平面',3827,'宇宙神五号一级','一台整机有两个推力室，海平面额定推力 860,300 磅力指二者合计。观察喷管数量时，要分清推力室与独立发动机。',5],
 ['RL10C','美国','液氧液氢','闭式膨胀','ULA 标称',102,'半人马上面级','ULA 资料给出的标称推力为 22,900 磅力，比冲 450.5 秒。长时间滑行后的再起动，可把不同次点火分配给不同轨道段。',5],
 ['LE-9','日本','液氧液氢','开式膨胀','真空',1471,'H3 一级','把常见于上面级的膨胀循环用在大推力一级。此处取 JAXA 的 100% 真空工况，比冲 422 秒。',6],
 ['LE-5B-3','日本','液氧液氢','开式膨胀','真空',137,'H3 二级','真空比冲 448 秒。与 LE-9 相比推力较低，但同样的推进剂质量流量能换得更大的真空推力，适用于已经减轻的上面级。',6],
 ['SRB-3','日本','固体','固体药柱燃烧','真空',2300,'H3 助推器','通过改变捆绑数量适应不同任务。推力会随药柱燃烧而变化，表中数值不代表全程恒定推力。固体发动机将推进剂与燃烧空间合在一起，不需要液体推进剂泵。',6],
 ['Vulcain 2.1','欧洲','液氧液氢','燃气发生器','真空',1371,'阿丽亚娜 6 芯级','起飞时与固体助推器共同工作。助推器脱离后，芯级仍要持续工作，因而还要考虑高空性能。',7],
 ['Vinci','欧洲','液氧液氢','闭式膨胀','真空',180,'阿丽亚娜 6 上面级','再起动需要上面级配合。滑行时液体会漂浮，辅助动力装置参与贮箱增压和推进剂管理。',9,7],
 ['RS-25','美国','液氧液氢','富燃分级燃烧','111% 真空约',2322,'SLS 芯级','源自航天飞机主发动机。百分数以历史额定工况为基准，因此可以超过 100%。此处按 522,000 磅力换算，不能外推到每次任务。',8]
 ]
 root.innerHTML=`<style>
 #catalog2{background:white;border:1px solid #c8dede;border-radius:16px;padding:clamp(12px,2vw,26px);overflow-wrap:anywhere}
 #catalog2 .ct-filter,#catalog2 .ct-options{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
 #catalog2 .ct-filter button,#catalog2 .ct-options button{font-size:14px;padding:5px 10px;white-space:normal}
 #catalog2 button[aria-pressed=true]{background:#006e68;color:white}
 #catalog2 .ct-choice{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
 #catalog2 label{font-size:14px;font-weight:bold}
 #catalog2 select{width:100%;font:inherit;padding:10px 4px;color:#16374c;border:1px solid #9ebebb;border-radius:8px;background:white}
 #catalog2 .ct-box{padding:clamp(9px,1.5vw,18px);background:#eef7f5;border-radius:10px;border-top:4px solid #097f76}
 #catalog2 .ct-box:nth-child(2){background:#fff8e9;border-color:#d99d39}
 #catalog2 .ct-value{font-size:clamp(20px,2vw,29px);font-weight:bold;line-height:1.4}
 #catalog2 .ct-box p{font-size:15px;margin:8px 0}
 #catalog2 .ct-summary{margin:15px 0;padding:12px 16px;background:#103045;color:white;border-radius:9px}
 #catalog2 .ct-box a{font-size:14px;text-decoration:underline;text-underline-offset:3px}
 #catalog2 .ct-cycle{display:block;margin-top:9px;font-size:14px;white-space:normal}
 #catalog2 .ct-story{background:#f2f7fa;border-radius:10px;padding:14px 16px;margin-top:15px}
 #catalog2 .ct-story p{margin:6px 0}
 #catalog2 .ct-options button[aria-pressed=true]{background:#fff1cf;color:#643904;border-color:#d99d39}
 #catalog2{container-type:inline-size}
 @container(max-width:520px){#catalog2 .ct-choice{grid-template-columns:minmax(0,1fr);gap:10px}#catalog2 .ct-box{padding:14px}#catalog2 select{font-size:16px}}
 </style><h3>从两台发动机，看懂一次设计选择</h3>
 <p>先选「同族换喷管」，观察上下两级怎样分工。再选「梅林与猛禽」，看 SpaceX 怎样改变涡轮排气的去向。也可以用下拉框自由配对。</p>
 <div class="ct-options"></div>
 <div class="ct-choice"><label>发动机 A<select></select></label><label>发动机 B<select></select></label></div>
 <div class="ct-summary" aria-live="polite"></div><div class="ct-choice ct-cards"></div>
 <div class="ct-story"></div>
 <h3 style="margin-top:20px">按推进剂找型号 · ${rows.length} 款</h3><div class="ct-filter"></div>
 <div class="ct-options ct-list"></div>
 <small>点击型号替换 A，B 保留作参照。1 吨力约为 9.807 kN，1 磅力约为 4.448 N。厂商标称表示该表未区分环境压力。破折号表示未摘录同口径数据。固体助推器与液体发动机的推力随时间变化的方式不同，表中数值不宜直接相除。</small>`
 const el=s=>root.querySelector(s), sels=[...root.querySelectorAll('select')]
 const button=(holder,name,action)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=action;holder.append(b);return b}
 sels.forEach((s,i)=>{rows.forEach(([n],k)=>s.add(new Option(n,k)));s.value=i;s.onchange=draw})
 const presets=[['同族换喷管',0,1],['甲烷循环',2,3],['氢氧上下级',12,13],['煤油双机',0,10],['欧日芯级',15,12],['梅林与猛禽',0,2]]
 const lessons=[
  ['看喷管口径，别急着算推力差','一级要在海平面点火，还要给相邻的八台发动机留出空间。二级在高空点火，周围空气稀薄，燃气可以继续向外膨胀。两台发动机的喷管和工作环境都变了，不能把两栏相差的 136 kN 全算在喷管头上。按《Falcon User’s Guide》正文，一级起飞推力约为 9 × 845 = 7,605 kN。该版汇总表另列 7,686 kN，两处的英制值却都是 1,710,000 磅力。换算约为 7,606 kN，故此处采用正文值。'],
  ['同样烧甲烷，热气还可以走两条不同的路','把燃料和氧化剂的名称先遮住，只问涡轮排气去哪里。猛禽的两路排气都通向主室，天鹊 12A 采用燃气发生器循环。推进剂相同，只说明它们带着相似的原料。'],
  ['氢氧发动机也能分担起飞任务','LE-9 在 H3 的一级，LE-5B-3 在二级。一级需要尽快把整箭推离发射台。到二级工作时，许多质量已经抛掉，可以花更长时间积累速度。表里两项均为真空推力，不能直接用来计算起飞推重比。'],
  ['数喷管，为什么会数错发动机？','在一台 RD-180 上能找到两个推力室，两者共用一套涡轮泵系统。猎鹰 9 号一级的九台梅林则各有自己的泵。图中喷口数量能帮助识别外形，判断有几台独立发动机还得看供给系统。'],
  ['让氢先带走热量，还是先让一小股推进剂燃烧？','LE-9 让吸收室壁热量的氢驱动涡轮。Vulcain 2.1 另用燃气发生器供给涡轮。两台都在芯级工作，推动泵轴旋转的能量却来自不同环节。'],
  ['把「点得着」和「持续工作」分开验证','沿两张卡片回到流路图，看橙线在哪里结束。再想一想，流路图画的是稳定工作状态，发动机在太空中冷了很久，还能顺利起动吗？NASA 报道的两次猛禽试验分别检验了长时间低温后的真空版起动，以及持续 281 秒、推力随时间变化的下降工况。']
 ]
 presets.forEach(([name,a,b])=>button(el('.ct-options'),name,()=>{sels[0].value=a;sels[1].value=b;draw()}))
 function draw(){
  const ids=sels.map(s=>+s.value),[a,b]=ids.map(i=>rows[i])
  el('.ct-cards').innerHTML=[a,b].map(([name,region,fuel,cycle,condition,thrust,vehicle,detail,...refs],i)=>`<div class="ct-box"><small><b>发动机 ${i?"B":"A"}</b> · ${region} · ${vehicle}</small><h3>${name}</h3><div>${fuel}<br>${cycle}</div><hr style="border:0;border-top:1px solid #bacccb"><small>${condition}</small><div class="ct-value">${thrust?thrust+' kN':'—'}</div><p>${detail}</p>${refs.map(i=>`<a href="${sources[i][1]}" target="_blank" rel="noopener">${sources[i][0]} ↗</a>`).join(' · ')}</div>`).join('')
  const same=a[4]===b[4]&&['海平面','真空'].includes(a[4])&&![a[2],b[2]].includes('固体')
  const which=presets.findIndex(([,x,y])=>x===ids[0]&&y===ids[1]||x===ids[1]&&y===ids[0])
  const story=el('.ct-story')
  story.hidden=which<0
  story.innerHTML=which<0?'':'<b>'+lessons[which][0]+'</b><p>'+lessons[which][1]+'</p>'
  const engine=document.getElementById('engine2')
  if(engine)Array.from(el('.ct-cards').children).forEach((card,k)=>{
    const cycle=['燃气发生器','富燃分级燃烧','富氧分级燃烧','全流量分级燃烧','闭式膨胀'].indexOf(rows[ids[k]][3])
    if(cycle<0)return
    const b=button(card,'追踪涡轮排气 ↑',()=>{
      engine.dispatchEvent(new CustomEvent('cycle-view',{detail:cycle}))
      engine.querySelector('.e2switch button[aria-pressed=true]')?.focus({preventScroll:true})
      engine.querySelector('.e2switch')?.scrollIntoView({block:'start'})
    })
    b.className='ct-cycle'
  })
  el('.ct-summary').textContent=a===b?'两边选中了同一款。换一台试试。':(a[2]===b[2]?'推进剂相同。':'推进剂不同。')+(same?'按表中'+a[4]+'推力，A 约为 B 的 '+(a[5]/b[5]).toPrecision(3)+' 倍。推力大小不能直接代表效率。':'两项推力缺少可直接比较的工况数据，先看供给方式、安装位置和任务。')
  Array.from(el('.ct-options').children).forEach((e,i)=>e.setAttribute('aria-pressed',presets[i][1]===ids[0]&&presets[i][2]===ids[1]))
  Array.from(el('.ct-list').children).forEach(e=>e.setAttribute('aria-pressed',e.textContent===a[0]))
 }
 function filter(f){
  el('.ct-list').replaceChildren()
  rows.forEach(([n,,fuel],i)=>{if(f==='全部'||f===fuel)button(el('.ct-list'),n,()=>{sels[0].value=i;draw()})})
  for(const b of el('.ct-filter').children)b.setAttribute('aria-pressed',b.textContent===f)
  draw()
 }
 for(const f of ['全部',...new Set(rows.map(r=>r[2]))])button(el('.ct-filter'),f,()=>filter(f))
 filter('全部')
})()
