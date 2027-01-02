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
 $('loss').textContent='与不预留相比，理想速度增量减少 '+(max-dv).toFixed(0)+' m/s（橙色部分）。'
 $('calc').textContent='起飞质量 m₀ 为 500 吨，关机分级前质量 m₁ 为 '+(100+fuel)+' 吨。Δv = '+isp+' × 9.80665 × ln(500 / '+(100+fuel)+') ≈ '+dv.toFixed(0)+' m/s。'
 $('count').textContent=n+' 次'
 $('cost').textContent='每次 150 / '+n+' + 25 = '+(150/n+25).toFixed(1)+'，'+(n===2?'刚好持平':n>2?'低于 100':'高于 100')
}
$('fuel').oninput=$('uses').oninput=update
update()
const questions=[
 ['地面脐带断开后，箭上设备仍需工作，哪项测试最能暴露接口问题？',['检查整流罩外形','模拟地面供电转箭上供电'],1,'切换瞬间的电压和通信连续性需要联合验证。'],
 ['闭式膨胀循环中，涡轮工质主要从哪里吸热？',['推力室冷却通道','外界空气'],0,'燃料带走壁面热量，随后膨胀做功。'],
 ['两台发动机标出的推力不同，先核对什么？',['海平面还是真空、单机还是整级','喷管颜色'],0,'环境压强会影响压力推力，整级可能还包含多台发动机。'],
 ['竖直滑行到最高点的瞬间，重力加速度如何变化？',['变为零','仍然向下'],1,'顶点速度瞬时为零，重力仍存在。'],
 ['从低圆轨道做霍曼转移，到达远地点时为什么还要加速？',['把近地点抬高到目标圆轨道','抵消所有轨道速度'],0,'转移椭圆远地点的速度小于当地圆轨道速度。'],
 ['一级成功落船，卫星一定已经入轨吗？',['一定','还不能判断'],1,'一级返回与二级入轨要分别查看任务记录。'],
 ['同样的净减速度下，下落速度翻倍，需要几倍制动距离？',['两倍','四倍'],1,'由 v² = 2ah 可知，制动距离与速度的平方成正比。'],
 ['同一枚一级飞了十次，哪一项可以直接按十次分摊？',['一级初始制造费','每次出海的费用'],0,'每次出海都要重新支付船队的运营费用。']
]
questions.forEach(([q,choices,right,why],i)=>{
 const a=document.createElement('details')
 a.innerHTML='<summary>'+q+'</summary><div class="buttons"></div><div role="status"></div>'
 choices.forEach((c,j)=>{
  const b=document.createElement('button')
  b.textContent=c
  b.onclick=()=>{
   a.querySelectorAll('button').forEach(el=>el.classList.toggle('on',el===b))
   a.lastChild.textContent=(j===right?'判断依据　':'需要修正　')+why
  }
  a.querySelector('.buttons').append(b)
 })
 $('quiz').append(a)
})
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
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))fold(true)})
document.querySelector('main').addEventListener('click',e=>{if(mobile.matches&&!e.target.closest('#menu'))fold(true)})
function addNav(el,id,title,keywords='',sub=false,model){
 const a=document.createElement('a')
 a.href='#'+id
 a.textContent=title
 a.className=sub?'sub':''
 a.dataset.key=title+keywords
 a.onclick=()=>{if(model!==undefined)showModel(model);if(mobile.matches)fold(true)}
 $(el).append(a)
}
addNav('toc','home','手册首页')
addNav('toc','photos','航天影像')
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
 turn.innerHTML=`<a href="#${prev?.id||'mission'}">← ${prev?.dataset.title||'任务剖析'}</a><a href="#chapters">全书十章 ↑</a><a href="#${next?.id||'home'}">${next?.dataset.title||'手册首页'} →</a>`
 chapter.append(turn)
 return group
})
const clean=s=>s.toLowerCase().replace(/[–‑−]/g,'-').replace(/\s/g,'')
let current,previousGroup,manual=false,priorSearch=null
const empty=document.createElement('p')
empty.textContent='没有找到相关内容，试试“发动机”或“轨道”。'
$('toc').append(empty)
function search(){
 const query=clean($('search').value)
 if(query&&!priorSearch)priorSearch={open:groups.map(g=>g.open),y:$('toc').scrollTop}
 groups.forEach((group,i)=>{
  const match=clean(group.firstChild.textContent).includes(query)||clean(chapters[i].querySelector('h2').textContent).includes(query)
  for(const a of group.querySelectorAll('a.sub')){
   a.hidden=a.classList.contains('model-hit')?(!query||!clean(a.dataset.key).includes(query)):(!match&&!clean(a.dataset.key).includes(query))
  }
  group.hidden=!group.querySelector('a.sub:not([hidden])')
  if(query)group.open=!group.hidden
  else if(priorSearch)group.open=priorSearch.open[i]
  else if(!manual)group.open=i===previousGroup
 })
 missionLinks.forEach(a=>a.hidden=!query||!clean(a.dataset.key).includes(query))
 empty.hidden=groups.some(group=>!group.hidden)||missionLinks.some(a=>!a.hidden)
 if(query)$('toc').scrollTop=0
 else if(priorSearch){$('toc').scrollTop=priorSearch.y;priorSearch=null}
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
const markers=[...document.querySelectorAll('#photos,#chapters,#mission,#studies,main > .chapter,.chapter > .topic,.topic > .study')]
function highlight(){
 const active=markers.filter(el=>el.getBoundingClientRect().top<=105).pop()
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
