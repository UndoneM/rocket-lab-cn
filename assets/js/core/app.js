const $ = id => document.getElementById(id)
const models = [...window.usa,...window.china]
const link = ([title,url]) => '<a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>'
function showModel(i){
 const m=models[i]
 $('case').innerHTML='<h3>'+m.english+'　·　'+m.focus+'</h3><p>'+m.summary+'</p><div class="pair">'+m.sections.map(([t,p])=>'<article><h3>'+t+'</h3><p>'+p+'</p></article>').join('')+'</div><div class="buttons">'+m.sources.map(link).join('')+'</div>'
 Array.from($('models').children).forEach((el,k)=>{el.classList.toggle('on',i===k);el.setAttribute('aria-pressed',i===k)})
}
models.forEach((m,i)=>{
 const b=document.createElement('button')
 b.textContent=m.name
 b.onclick=()=>showModel(i)
 $('models').append(b)
})
showModel(0)
$('papers').innerHTML=window.reading.map(r=>'<article><small>'+r.type+'　/　'+r.meta+'</small><h3>'+link([r.title,r.url])+'</h3><p>'+r.lesson+'</p><b>读到这里要留意　</b>'+r.limit+'</article>').join('')
$('refs').innerHTML=[['推力','rocket-thrust-equation'],['比冲','specific-impulse'],['火箭方程','ideal-rocket-equation'],['动压','dynamic-pressure']].map(([t,u])=>link([t,'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/'+u+'/'])).join('')
function update(){
 const fuel=+$('fuel').value, n=+$('uses').value
 const isp=+document.querySelector('.budget [data-isp]').value
 const dv=isp*9.80665*Math.log(500/(100+fuel))
 const max=isp*9.80665*Math.log(5)
 $('fuelOut').textContent=fuel+' 吨'
 $('dv').textContent=dv.toFixed(0)+' m/s'
 $('fill').style.width=100*dv/max+'%'
 $('loss').textContent=fuel?'与不预留相比，理想速度增量减少 '+(max-dv).toFixed(0)+' m/s（橙色部分）。':'未预留回收推进剂，一级上升段用完全部 400 吨。'
 $('calc').textContent='起飞质量 m₀ 为 500 吨，关机分级前质量 m₁ 为 '+(100+fuel)+' 吨。Δv = '+isp+' × 9.80665 × ln(500 / '+(100+fuel)+') ≈ '+dv.toFixed(0)+' m/s。'
 const baseline=100,cost=150/n+25
 const deltaPct=100*(cost-baseline)/baseline
 $('count').textContent=`${n} 次（复飞 ${n-1} 次）`
 $('cost').textContent=`150 / ${n} + 25 = ${cost.toFixed(1)}　${cost===baseline?'与一次性一级持平':(cost>baseline?'高出 ':'节省 ')+Math.abs(deltaPct).toFixed(1)+'%'}`
}
$('fuel').oninput=$('uses').oninput=update
update()

const checks=[
 ['systems','地面供电切换','断开脐带后，箭上设备能否连续工作？','在代表性负载下切换电源，同步记录母线电压、复位标志和通信中断时间。','切换前后电压都合格，毫秒级的瞬态跌落仍可能让飞控计算机复位。'],
 ['power','膨胀循环','冷却通道吸走的热量够不够带动泵？','由冷却剂流量与焓升估算吸热功率，再用涡轮可用焓降和传动效率核算轴功。','冷却剂已经汽化也不能保证泵能达到目标压升。还要核对涡轮压比、流量和效率。'],
 ['s1','推力口径','两份推力数据能直接比较吗？','核对单机或整级、海平面或真空、节流状态以及稳态或峰值。','同一喷管若保持出口流动不变，环境压强降低 100 kPa，出口面积为 1 m²，仅压差项就会多出 100 kN。'],
 ['ballistics','弹道顶点','到达最高点时，哪些量会变成零？','光滑弹道的局部最高点处，高度变化率为零。竖直上抛时，速度在这一瞬间也为零，引力仍指向地心。','椭圆轨道远地点的径向速度为零，切向速度仍在。不能把竖直上抛的结论直接搬到轨道上。'],
 ['orbits','霍曼转移','升轨时，第二次加速究竟改变了什么？','转移椭圆到达远地点时，速率低于该处的圆轨道速率。沿切向补足差值，原近地点被抬高，轨道圆化。','只做第一次点火也能到达目标高度，但随后会沿椭圆返回低处。到达某个高度不能证明已进入目标圆轨道。'],
 ['s3','任务判据','一级落船，能否据此确认卫星已经入轨？','分别查一级回收、上面级关机、载荷分离和轨道测定记录。目标轨道要用位置、速度或对应轨道根数检验。','即使一级准确落船，二级也可能尚未完成最后一次点火。回收画面无法给出卫星轨道。'],
 ['s4','着陆制动','下降速率翻倍，需要多留多少高度？','若向上的净加速度 a 恒定，制动距离 d = v²/(2a)。取 a = 10 m/s²，速率从 20 增至 40 m/s，距离从 20 增至 80 m。','若还有 1 秒点火延迟，延迟期间的下落距离也要计入，并用点火时的实际速率重算制动距离。'],
 ['s6','复飞成本','同一枚一级飞了十次，哪些钱能摊薄？','首次制造费用按十次分摊。若每次都回收整修，平均成本为 150 / 10 + 25 = 40 个单位。','把制造和一次整修总额一起除以十，会漏掉另外九次整修。若回收还影响运力，需另算每千克入轨成本。']
]
for(const [id,tag,title,rule,example] of checks){
 const item=document.createElement('details')
 item.innerHTML=`<summary><span>${tag}</span>${title}</summary><p>${rule}</p><p class="check-example"><b>反例</b>　${example}</p><a href="#${id}">回到${$(id).querySelector('.topic-title').textContent} ↑</a>`
 $('quiz').append(item)
}
// In older controls, an output inside the label takes the implicit label away from the slider.
let nextSliderId=0
for(const input of document.querySelectorAll('main label input[type=range]')){
 if(input.labels.length)continue
 if(!input.id)input.id='handbook-slider-'+(++nextSliderId)
 input.closest('label').htmlFor=input.id
 if(input.hasAttribute('aria-label')||input.hasAttribute('aria-labelledby'))continue
 const label=input.closest('label').cloneNode(true)
 label.querySelectorAll('input,output').forEach(n=>n.remove())
 input.setAttribute('aria-label',label.textContent.trim())
}
const mobile=matchMedia('(max-width:1000px)')
// Keep the visible passage anchored when the available text width changes.
function fold(v,keep=true){
 const pin=keep&&!mobile.matches&&scrollY>0
  ?document.elementFromPoint(innerWidth*.6,document.querySelector('.top').offsetHeight+45)?.closest('p,h2,h3,h4,h5,li,figure,label,summary,article,.study,.topic,.chapter')
  :null
 const y=pin?.getBoundingClientRect().top
 document.body.classList.toggle('fold',v)
 $('menu').setAttribute('aria-expanded',String(!v))
 $('menu').textContent=v?'☰　目录':'☰　收起'
 if(pin)window.scrollBy({top:pin.getBoundingClientRect().top-y,behavior:'instant'})
 if(!v&&keep)revealCurrent()
}
fold(mobile.matches,false)
mobile.onchange=()=>fold(mobile.matches,false)
$('close').onclick=()=>{fold(true);$('menu').focus({preventScroll:true})}
$('menu').onclick=()=>fold(!document.body.classList.contains('fold'))
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||document.querySelector('dialog[open]'))return
 if(e.target.matches('input[type=search]')){
  if(e.target.value||e.target.id==='formula-find')return
 }
 if($('drawer').contains(e.target))$('menu').focus({preventScroll:true})
 fold(true)
})
document.querySelector('main').addEventListener('click',e=>{if(mobile.matches&&!e.target.closest('#menu'))fold(true)})
function addNav(el,id,title,keywords='',sub=false,model){
 const a=document.createElement('a')
 a.href='#'+id
 a.textContent=title
 a.className=sub?'sub':''
 a.dataset.key=title+' '+keywords
 a.onclick=()=>{if(model!==undefined)showModel(model);if(mobile.matches)fold(true)}
 $(el).append(a)
}
addNav('toc','home','首页')
addNav('toc','photos','航天影像',' 近地轨道 发射与回收 月球与地球 照片')
const photoLinks=window.FlightPhotos.map(([key,title,mission,date,credit,url,alt,note],i)=>{
 const link=document.createElement('button')
 link.type='button'
 link.className='photo-hit'
 link.textContent='影像 · '+title
 link.dataset.key=[title,mission,date,credit,alt,note].join(' ')
 $('toc').append(link)
 link.onclick=e=>{
  e.preventDefault()
  if(mobile.matches)fold(true)
  document.querySelector(`#photos [data-series="${Math.floor(i/5)}"]`).click()
  location.hash='photos'
  const tile=document.querySelector(`#photos [data-picture="${key}"]`)
  tile.focus({preventScroll:true})
  tile.click()
 }
 return link
})
addNav('toc','chapters','全书十章')
addNav('toc','mission','SPHEREx 任务剖析')
const missionLinks=[...document.querySelectorAll('.ms-tabs a')].map(tab=>{
 const content=$(tab.hash.slice(1))
 addNav('toc',content.id,tab.textContent.slice(2),content.textContent+' PUNCH SPHEREx 红外望远镜',true)
 const entry=$('toc').lastChild
 entry.classList.add('mission-hit')
 return entry
})
addNav('toc','studies','工程算例索引')
const chapters=[...document.querySelectorAll('main > .chapter')]
const keywords={
 gallery:'3D spacex Raptor Starship Falcon Dragon 猛禽 三维 火箭模型',
 systems:'地面级 一级 二级 航电 热防护',power:'泵 喷注器 喷管 冷却',
 ballistics:'抛物线 速度 重力',orbits:'角动量 圆锥曲线 霍曼转移 活力公式',
 design:'薄壁圆筒 屈曲 应力 模态'
}
const studyNames={attitude:'姿态矩阵与四元数',wheels:'飞轮力矩与动量',determination:'陀螺与星敏感器融合',settling:'曝光窗口与指向稳定',cooling:'再生冷却与热应力',modes:'振型、频响与试验相关性',reliability:'失效模式与冗余故障树',life:'条件寿命与试验置信度',propagate:'轨道积分与收敛阶',visibility:'地面站过境与仰角',ranging:'测距反算与可辨识性',recorder:'下传排程与存储验证',feed:'泵、管路与喷注压降',enthalpy:'喷管焓降与推力',shell:'筒段轴压与屈曲',fem:'支架有限元与收敛',ringdown:'关机振动与疲劳',weighted:'分段比冲与质量加权',strain:'应变与载荷反算',expansion:'喷管流动双解',kepler:'开普勒方程求解',fatigue:'载荷谱与疲劳',spectrum:'猎鹰振动谱复算',thermal:'星舰与热浸'}
const groups=chapters.map((chapter,i)=>{
 const num=String(i+1).padStart(2,'0')
 const {title,short}=chapter.dataset
 if(short){
  addNav('short',chapter.id,short)
  const number=document.createElement('span')
  number.textContent=num+' '
  $('short').lastChild.prepend(number)
  $('short').lastChild.title=title
  const overview=document.createElement('a')
  overview.href='#'+chapter.id
  overview.innerHTML=`<span>${num}</span><strong>${title}</strong><small>${chapter.dataset.guide}</small>`
  $('book-map').append(overview)
 }
 const group=document.createElement('details')
 const label=document.createElement('summary')
 const dest=document.createElement('a')
 dest.href='#'+chapter.id
 dest.textContent=short?num+'　'+title:title
 dest.onclick=()=>{if(mobile.matches)fold(true)}
 label.append(dest)
 label.setAttribute('aria-label','展开或收起'+title)
 label.title='点击章名跳转，点击箭头展开或收起'
 group.append(label)
 $('toc').append(group)
 const topics=[...chapter.querySelectorAll(':scope > .topic')]
 const links=document.createElement('nav')
 links.setAttribute('aria-label',title+'章内导航')
 links.className='chapter-links'
 let section=0
 function addSection(node,name,key,study=false){
  const code=(short?num:'附')+'.'+(++section)
  const heading=node.querySelector(study?'.study-kicker':'.topic-title')
  if(study)heading.textContent=heading.textContent.replace(/^0[1-7]　/,'')
  const badge=document.createElement('span')
  badge.className='section-code'
  badge.textContent=code
  heading.prepend(badge)
  const title=code+' '+name
  addNav('toc',node.id,title,key,true)
  const entry=$('toc').lastChild
  const number=document.createElement('span')
  number.textContent=code
  entry.replaceChildren(number,document.createTextNode(name))
  if(study)entry.classList.add('study-nav')
  group.append(entry)
  const link=document.createElement('a')
  link.href='#'+node.id
  link.textContent=code+' '+name
  links.append(link)
 }
 for(const topic of topics){
  const name=topic.querySelector('.topic-title').textContent
  const key=topic.id==='s5'?'':[...topic.children].filter(node=>!node.classList.contains('study')&&node.tagName!=='STYLE').map(node=>[node.innerText,...[...node.querySelectorAll('details,option')].map(x=>x.textContent)].join(' ')).join(' ')+' '+(keywords[topic.id]||'')
  addSection(topic,name,key)
  if(topic.id==='systems'){
   addNav('toc','separation','冷热分离与级间设计','冷分离 热分离 冷分级 热分级 气动推杆 间隙 喷流 hot staging cold staging 星舰 猎鹰 9 号',true)
   const entry=$('toc').lastChild
   entry.classList.add('sep-toc')
   group.append(entry)
  }
  for(const study of topic.querySelectorAll(':scope > .study')){
   const terms={attitude:'quaternion 欧拉角 万向节锁 旋转矩阵 轴角 姿态运动学',wheels:'reaction wheel Euler 刚体动力学 角动量卸载 姿控',determination:'Kalman 姿态确定 陀螺 零偏 协方差 星敏感器',settling:'模糊 闭环 指向稳定度 抖动 PSF',cooling:'换热 热阻 再生冷却 热管理 燃烧室 推力室',modes:'MAC FRF 模态 反共振 刚度 频响',reliability:'FTA FMEA 可靠性 冗余 共因失效 最小割集',life:'Weibull 威布尔 可靠性 置信区间 删失',propagate:'RK4 Runge Kutta 轨道传播 积分误差',visibility:'地面站 卫星过境 斜距 可见性',ranging:'最小二乘 定轨 误差传播 协方差 雅可比 Gauss Newton',recorder:'系统工程 需求验证 缓存 记录器 漏传 覆盖率',spectrum:'PSD 频谱 RMS 随机振动',fatigue:'S-N Miner 疲劳',expansion:'Mach 壅塞',kepler:'Kepler 开普勒',thermal:'TPS 热传导',shell:'屈曲 buckling NASA SP-8007',fem:'有限元 FEM FEA',ringdown:'自由衰减 阻尼 振动',enthalpy:'熵增 焓熵 喷管效率',feed:'涡轮泵 pressure drop'}
   const text=[...study.children].filter(n=>!n.matches('.study-next,.bc-strip,.eng-nav')).map(n=>n.textContent).join(' ')
   addSection(study,studyNames[study.id],text+' '+(terms[study.id]||''),true)
  }
  if(topic.id==='s5')models.forEach((m,j)=>{
   addNav('toc',topic.id,m.name,JSON.stringify(m),true,j)
   const a=$('toc').lastChild
   a.classList.add('model-hit')
   group.append(a)
  })
 }
 chapter.firstElementChild.append(links)
 const turn=document.createElement('nav')
 turn.className='book-turn'
 turn.setAttribute('aria-label',title+'翻章')
 const prev=chapters[i-1],next=chapters[i+1]
 turn.innerHTML=`<a href="#${prev?.id||'mission'}">← ${prev?.dataset.title||'任务剖析'}</a><a href="#chapters">全书十章 ↑</a><a href="#${next?.id||'home'}">${next?.dataset.title||'首页'} →</a>`
 chapter.append(turn)
 return group
})
const clean=s=>s.normalize('NFKC').toLowerCase().replace(/[–‑−]/g,'-').replace(/δv/g,'dv').replace(/[\s_]/g,'')
const frontLinks=[...$('toc').querySelectorAll(':scope > a:not(.sub)')]
const matches=(text,q)=>clean(text).includes(q)

// Number and order the reference from the actual section anchors.
const formulas=[...$('formulaIndex').querySelectorAll('a')].map(a=>{
 const dest=$(a.hash.slice(1))
 const chapter=dest.closest('.chapter')
 const code=dest.querySelector('.section-code').textContent
 const nav=$('toc').querySelector(`a[href="${a.hash}"]`)
 const badge=document.createElement('strong')
 badge.textContent=code
 a.querySelector('b').prepend(badge)
 const key=clean([a.textContent,chapter.dataset.title,nav.textContent].join(' '))
 nav.dataset.key+=' '+key
 return {a,chapter,code,key}
}).sort((x,y)=>x.code.localeCompare(y.code,'en',{numeric:true}))
const bands=new Map()
for(const row of formulas){
 const {a,chapter}=row
 if(!bands.has(chapter)){
  const heading=document.createElement('h4')
  heading.textContent=chapter.querySelector('.chapter-head b').textContent
  $('formulaIndex').append(heading)
  bands.set(chapter,heading)
 }
 $('formulaIndex').append(a)
}
function filterFormulas(){
 const query=clean($('formula-find').value)
 const visible=new Map()
 let count=0
 for(const {a,chapter,key} of formulas){
  a.hidden=!key.includes(query)
  if(!a.hidden){count++;visible.set(chapter,(visible.get(chapter)||0)+1)}
 }
 for(const [chapter,heading] of bands){
  heading.hidden=!visible.has(chapter)
 }
 for(const {a,chapter} of formulas){
  a.classList.toggle('one-formula',visible.get(chapter)===1)
 }
 $('formula-count').textContent=count?`${count} / ${formulas.length} 条`:'无匹配公式'
 $('formula-reset').disabled=!query
}
$('formula-find').oninput=filterFormulas
$('formula-reset').onclick=()=>{
 $('formula-find').value=''
 filterFormulas()
 $('formula-find').focus({preventScroll:true})
}
filterFormulas()
let current,previousGroup,manual=false,priorSearch=null
const empty=document.createElement('p')
empty.textContent='没有找到相关内容，试试“发动机”或“轨道”。'
$('toc').append(empty)
function search(){
 const query=clean($('search').value)
 if(query&&!priorSearch)priorSearch={open:groups.map(g=>g.open),y:$('toc').scrollTop,group:previousGroup}
 groups.forEach((group,i)=>{
  const match=clean(group.firstChild.textContent).includes(query)||clean(chapters[i].querySelector('h2').textContent).includes(query)
  for(const a of group.querySelectorAll('a.sub')){
   a.hidden=a.classList.contains('model-hit')?(!query||!clean(a.dataset.key).includes(query)):(!match&&!clean(a.dataset.key).includes(query))
  }
  group.hidden=!group.querySelector('a.sub:not([hidden])')
  if(query)group.open=!group.hidden
  else if(priorSearch&&(manual||previousGroup===priorSearch.group))group.open=priorSearch.open[i]
  else if(!manual)group.open=i===previousGroup
 })
 for(const a of [...missionLinks,...photoLinks])a.hidden=!query||!matches(a.dataset.key,query)
 for(const a of frontLinks)a.hidden=!!query&&!matches(a.dataset.key,query)
 empty.hidden=!!$('toc').querySelector(':scope > :is(a,details,.photo-hit):not([hidden])')
 if(query)$('toc').scrollTop=0
 else if(priorSearch){
  if(!manual&&priorSearch.group!==previousGroup)revealCurrent(true)
  else $('toc').scrollTop=priorSearch.y
  priorSearch=null
 }
}
$('search').oninput=search
function revealCurrent(force=false){
 if(document.body.classList.contains('fold')||clean($('search').value))return
 const group=groups[previousGroup],list=$('toc')
 const link=group?(group.open&&group.querySelector('.sub.on')||group.firstChild):list.querySelector('.on')
 if(!link)return
 const {bottom,top}=link.getBoundingClientRect(),frame=list.getBoundingClientRect()
 if(force||bottom>frame.bottom-8||top<frame.top+8)list.scrollTop+=top-frame.top-frame.height*.4
}
function setExpansion(mode){
 $('search').value=''
 search()
 manual=mode!=='here'
 groups.forEach((g,i)=>g.open=mode==='all'||(mode==='here'&&i===previousGroup))
 if(mode==='here')revealCurrent(true)
 else $('toc').scrollTop=0
}
$('toc-here').onclick=()=>setExpansion('here')
$('toc-all').onclick=()=>setExpansion('all')
$('toc-none').onclick=()=>setExpansion('none')
const markers=[...document.querySelectorAll('#photos,#chapters,#mission,#studies,main > .chapter,.chapter > .topic,.topic > .study,#separation')]
function highlight(){
 let low=0,high=markers.length
 while(low<high){
  const mid=(low+high)>>1
  if(markers[mid].getBoundingClientRect().top<=105)low=mid+1
  else high=mid
 }
 const active=markers[low-1]
 const id=active?.id||'home'
 if(current===id)return
 current=id
 const chapter=active?.closest('.chapter')
 const idx=chapters.indexOf(chapter)
 if(previousGroup!==idx){
  previousGroup=idx
  if(!clean($('search').value))search()
  groups.forEach((g,i)=>g.classList.toggle('current',i===idx&&!!chapter))
  const item=$('short').children[idx]
  if(item){
   const rail=$('short'),prev=item.previousElementSibling
   const start=prev&&rail.clientWidth>260?prev:item
   rail.scrollLeft=start.offsetLeft-rail.offsetLeft
  }
  else if(idx<0)$('short').scrollLeft=0
 }
 for(const a of $('short').children){
  const on=a.hash==='#'+chapter?.id
  a.classList.toggle('on',on)
  if(on)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 }
 for(const a of $('toc').querySelectorAll('a:not(.model-hit)')){
  const on=a.hash==='#'+id
  a.classList.toggle('on',on)
  if(on)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 }
 if(!mobile.matches&&!$('toc').matches(':hover'))revealCurrent()
}
window.addEventListener('scroll',highlight,{passive:true})
window.addEventListener('resize',highlight)
highlight()
