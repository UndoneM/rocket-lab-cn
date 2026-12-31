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
  ['SpaceX · 星舰','https://www.spacex.com/vehicles/starship/']
 ]
 const rows=[
 ['Merlin 1D','美国','液氧煤油','燃气发生器','海平面',845,'猎鹰 9 号一级','九台并联起飞，回程只让部分发动机工作。这样即便单机节流范围有限，也能大幅改变总推力。',0],
 ['Merlin Vacuum','美国','液氧煤油','燃气发生器','真空',981,'猎鹰 9 号二级','沿用同类推进剂和循环，改用大面积比喷管。再点火能力让二级在滑行后还能改变轨道。',0],
 ['Raptor 猛禽','美国','液氧甲烷','全流量分级燃烧','多代机型',null,'星舰与超重型助推器','富氧、富燃两路预燃气分别驱动涡轮，最后进入主室。比较推力时要先分清代次、海平面版与真空版。',1,11],
 ['天鹊 TQ-12A','中国','液氧甲烷','燃气发生器','海平面',830,'朱雀二号系列','蓝箭给出的海平面推力为 84.6 吨力，比冲 293 秒。A 型做过二次起动试车，朱雀三号产品页列出的一级动力则为 12B。',2],
 ['天鹊 TQ-12B','中国','液氧甲烷','天鹊系列','单机未单列',null,'朱雀三号一级','一级采用九台发动机并联。资料中的 900 吨力是全箭起飞推力，不宜直接当成一台发动机的额定推力。',2],
 ['天鹊 TQ-15B','中国','液氧甲烷','天鹊系列','单机未单列',null,'朱雀三号二级','上面级采用一台真空型发动机。一级需要给九台发动机分配底部空间，上面级可为单个喷管留出较大的扩张空间。',2],
 ['YF-100','中国','液氧煤油','高压补燃','120 吨力级',null,'长征五号助推器','煤油密度高，适合在有限贮箱空间内储存较多燃料。高压补燃使涡轮排气继续参与主室做功，也对材料耐氧化能力提出要求。',3,10],
 ['BE-4','美国','液氧天然气','富氧分级燃烧','厂商标称',2846,'新格伦、火神一级','新格伦七机型采用七台，火神采用两台。蓝色起源产品页给出的节流下限为 978 kN，具体任务构型须另查。',4],
 ['BE-3U','美国','液氧液氢','开式膨胀','厂商标称',890,'新格伦上面级','氢从冷却通道吸热，随后驱动涡轮。厂商列出的节流下限为 445 kN，发动机能再次起动。',4],
 ['BE-7','美国','液氧液氢','双膨胀','厂商标称',44.5,'蓝月亮登月器','厂商给出的下限为 8.9 kN。月面下降接近结束时，推进剂已大量消耗，较低的可用推力有利于控制下降。',4],
 ['RD-180','俄罗斯','液氧煤油','富氧分级燃烧','海平面',3827,'宇宙神五号一级','一台整机有两个推力室，海平面额定推力 860,300 磅力指二者合计。观察喷管数量时，要分清推力室与独立发动机。',5],
 ['RL10C','美国','液氧液氢','闭式膨胀','ULA 标称',102,'半人马上面级','ULA 资料给出的标称推力为 22,900 磅力，比冲 450.5 秒。长时间滑行后的再起动，可把不同次点火分配给不同轨道段。',5],
 ['LE-9','日本','液氧液氢','开式膨胀','真空',1471,'H3 一级','把常见于上面级的膨胀循环用在大推力一级。此处取 JAXA 的 100% 真空工况，比冲 422 秒。',6],
 ['LE-5B-3','日本','液氧液氢','开式膨胀','真空',137,'H3 二级','真空比冲 448 秒。与 LE-9 相比推力较低，但单位重量流量换得的推力更高，适用于已经减轻的上面级。',6],
 ['SRB-3','日本','固体','固体药柱燃烧','真空',2300,'H3 助推器','通过改变捆绑数量适应不同任务。固体发动机将推进剂与燃烧空间合在一起，不需要液体推进剂泵。',6],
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
 #catalog2 .ct-options button[aria-pressed=true]{background:#fff1cf;color:#643904;border-color:#d99d39}
 @media(max-width:550px){#catalog2 .ct-choice{gap:7px}#catalog2 .ct-box p,#catalog2 select{font-size:13px}}
 </style><h3>同一种推进剂，为什么要用两套循环？</h3>
 <p>先选一组例子，或者直接更换左右两台发动机。看推力时先看环境和额定档位，再看喷管与任务。</p>
 <div class="ct-options"></div>
 <div class="ct-choice"><label>发动机 A<select></select></label><label>发动机 B<select></select></label></div>
 <div class="ct-summary" aria-live="polite"></div><div class="ct-choice ct-cards"></div>
 <h3 style="margin-top:20px">按推进剂找型号 · ${rows.length} 款</h3><div class="ct-filter"></div>
 <div class="ct-options ct-list"></div>
 <small>点击型号替换 A，B 保留作参照。1 吨力约为 9.807 kN，1 磅力约为 4.448 N。厂商标称表示该表未区分环境压力。破折号表示未摘录同口径数据。未核实循环的型号只标系列。</small>`
 const el=s=>root.querySelector(s), sels=[...root.querySelectorAll('select')]
 const button=(holder,name,action)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=action;holder.append(b);return b}
 sels.forEach((s,i)=>{rows.forEach(([n],k)=>s.add(new Option(n,k)));s.value=i;s.onchange=draw})
 const presets=[['同族换喷管',0,1],['甲烷循环',2,3],['氢氧上下级',12,13],['煤油双机',0,10],['欧日芯级',15,12]]
 presets.forEach(([name,a,b])=>button(el('.ct-options'),name,()=>{sels[0].value=a;sels[1].value=b;draw()}))
 function draw(){
  const ids=sels.map(s=>+s.value),[a,b]=ids.map(i=>rows[i])
  el('.ct-cards').innerHTML=[a,b].map(([name,region,fuel,cycle,condition,thrust,vehicle,detail,...refs])=>`<div class="ct-box"><small>${region} · ${vehicle}</small><h3>${name}</h3><div>${fuel}<br>${cycle}</div><hr style="border:0;border-top:1px solid #bacccb"><small>${condition}</small><div class="ct-value">${thrust?thrust+' kN':'—'}</div><p>${detail}</p>${refs.map(i=>`<a href="${sources[i][1]}" target="_blank" rel="noopener">${sources[i][0]} ↗</a>`).join(' · ')}</div>`).join('')
  const same=a[4]===b[4]&&['海平面','真空'].includes(a[4])
  el('.ct-summary').textContent=a===b?'两边选中了同一款。换一台试试。':(a[2]===b[2]?'推进剂相同。':'推进剂不同。')+(same?'按表中'+a[4]+'推力，A 约为 B 的 '+(a[5]/b[5]).toPrecision(3)+' 倍。推力大小不能直接代表效率。':'两项数据缺少统一工况，先比较循环、使用级和任务。')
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
