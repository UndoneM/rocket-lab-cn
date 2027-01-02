(()=>{
 const photos=window.FlightPhotos,assets=window.handbookFlightPhotos||{}
 const src=(id,small=false)=>{
  const name=id+(small?'-sm':'')
  return assets[name]||'assets/media/flight/'+name+'.webp'
 }
 const series=['近地轨道','发射与回收','月球与地球']
 const byId=new Map(photos.map((item,i)=>[item[0],i]))
 const num=n=>String(n).padStart(2,'0')
 const element=id=>document.getElementById(id)
 const icon='<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'
 function tile(id,large=false){
  const [,title,mission,date,credit,,alt,,position]=photos[byId.get(id)]
  return `<button class="ph-tile" type="button" data-picture="${id}" aria-label="放大查看，${title}，${mission}"><img src="${src(id,!large)}" loading="lazy" decoding="async" alt="${alt}" style="object-position:${position}"><span class="ph-enlarge">${icon}</span><span class="ph-stamp"><strong>${title}</strong><small>${date}　·　${credit}</small></span></button>`
 }
 element('cover-view').innerHTML=`<img src="${src('wing')}" alt="${photos[byId.get('wing')][6]}" fetchpriority="high"><span>${icon} 奋进号　/　NASA</span>`
 const book=element('photos')
 book.innerHTML=`<div class="ph-head"><h2>航天影像</h2><div class="ph-switch">${series.map((title,i)=>`<button type="button" data-series="${i}">${title}</button>`).join('')}</div></div>
 <div class="ph-set"></div><div class="ph-summary"><span>点开看完整画幅、任务记录与出处</span><a href="#photo-sources">影像说明 ↗</a></div>`
 function collection(j){
  book.querySelectorAll('[data-series]').forEach((b,i)=>b.setAttribute('aria-pressed',i===j))
  book.querySelector('.ph-set').innerHTML=photos.slice(j*5,j*5+5).map(([key],i)=>tile(key,i===0)).join('')
 }
 collection(0)
 book.querySelectorAll('[data-series]').forEach(b=>b.onclick=()=>collection(+b.dataset.series))
 const plates=[
  ['propulsion','merlin','一级点火','从并排的喷口到相互交叠的尾焰，沿喷流方向看推力如何产生。'],
  ['orbital','earthset','当月球挡住地球','从猎户座看地球落下去。卫星出入地面站视野时，同样要判断两点间的视线是否被遮挡。'],
  ['recovery','hubble','捕获哈勃前的相对运动','隔着舷窗看机械臂和望远镜。末端能否对准抓取点，取决于两者的相对位置、速度和姿态。']
 ]
 for(const [id,key,title,caption] of plates){
  const [,name,mission,date,credit,url]=photos[byId.get(key)]
  element(id).firstElementChild.insertAdjacentHTML('afterend',`<figure class="ph-plate">${tile(key,true)}<figcaption><small>${mission}　/　${date}</small><strong>${title}</strong>${caption}<a href="${url}" target="_blank" rel="noopener">${credit} · ${name} ↗</a></figcaption></figure>`)
 }
 for(const [id,one,two,caption] of [
  ['f9','falcon','landing','星链 15-21 发射与 CRS-8 海上回收。两张照片相隔十年，可对照一级从推力架受力到支腿承重的变化。'],
  ['ss','liftoff','catch','星舰第 16 飞的起飞与一级捕获。超重型助推器回到发射场时，上面级还在执行入轨任务。']
 ]){
  element(id).querySelector('.topic-title').insertAdjacentHTML('afterend',`<figure class="ph-pair">${tile(one,true)}${tile(two,true)}<figcaption>${caption}</figcaption></figure>`)
 }
 const dlg=document.createElement('dialog')
 dlg.id='photo-lightbox'
 dlg.setAttribute('aria-labelledby','ph-name')
 dlg.innerHTML=`<div class="ph-tools"><span id="ph-position"></span><div><button type="button" id="ph-zoom" aria-pressed="false">放大</button><button type="button" id="ph-close" aria-label="关闭大图" autofocus>×</button></div></div>
 <div id="ph-stage"><img draggable="false" alt=""></div>
 <div class="ph-bottom"><div class="ph-legend"><div aria-live="polite"><small id="ph-meta"></small><h2 id="ph-name"></h2></div>
 <div class="ph-arrows"><button type="button" id="ph-prev" aria-label="上一张">‹</button><button type="button" id="ph-next" aria-label="下一张">›</button></div></div>
 <p id="ph-story"></p><a id="ph-credit" target="_blank" rel="noopener"></a></div>`
 document.body.append(dlg)
 const stage=element('ph-stage'),photo=stage.querySelector('img'),zoom=element('ph-zoom')
 let index=0,drag,scale=1,x=0,y=0
 function move(){
  const dx=Math.max(0,(photo.offsetWidth*scale-stage.clientWidth)/2)
  const dy=Math.max(0,(photo.offsetHeight*scale-stage.clientHeight)/2)
  x=Math.max(-dx,Math.min(x,dx));y=Math.max(-dy,Math.min(y,dy))
  photo.style.transform=`translate(${x}px,${y}px) scale(${scale})`
 }
 function magnify(on,atX=0,atY=0){
  scale=on?2.4:1
  x=atX*(1-scale);y=atY*(1-scale)
  stage.classList.toggle('ph-zoomed',on)
  zoom.setAttribute('aria-pressed',on)
  zoom.textContent=on?'还原':'放大'
  move()
 }
 function show(n){
  index=(n+photos.length)%photos.length
  const [id,title,mission,date,credit,href,alt,text]=photos[index]
  drag=null
  photo.src=src(id);photo.alt=alt
  element('ph-name').textContent=title
  element('ph-position').textContent=series[Math.floor(index/5)]+'　'+num(index+1)+' / '+photos.length
  element('ph-meta').textContent=date+'　·　'+mission
  element('ph-story').textContent=text
  element('ph-credit').href=href
  element('ph-credit').textContent=credit+'　/　查看来源 ↗'
  magnify(false)
  dlg.scrollTop=0
 }
 document.querySelector('main').addEventListener('click',ev=>{
  const b=ev.target.closest('[data-picture]')
  if(!b)return
  show(byId.get(b.dataset.picture))
  dlg.showModal()
  document.documentElement.classList.add('ph-open')
 })
 dlg.onclose=()=>{document.documentElement.classList.remove('ph-open');drag=null}
 element('ph-close').onclick=()=>dlg.close()
 element('ph-prev').onclick=()=>show(index-1)
 element('ph-next').onclick=()=>show(index+1)
 zoom.onclick=()=>magnify(scale===1)
 dlg.addEventListener('keydown',ev=>{
  if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){
   ev.preventDefault()
   show(index+(ev.key==='ArrowRight'?1:-1))
  }
 })
 stage.onpointerdown=ev=>{
  if(ev.button!==0||!ev.isPrimary)return
  stage.setPointerCapture(ev.pointerId)
  drag={x:ev.clientX,y:ev.clientY,px:x,py:y}
 }
 stage.onpointermove=ev=>{
  if(!drag||!ev.isPrimary||scale===1)return
  x=drag.px+ev.clientX-drag.x;y=drag.py+ev.clientY-drag.y
  move()
 }
 stage.onpointerup=ev=>{
  if(!drag||!ev.isPrimary)return
  const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y,box=stage.getBoundingClientRect()
  drag=null
  if(Math.hypot(dx,dy)<7)magnify(scale===1,ev.clientX-box.left-box.width/2,ev.clientY-box.top-box.height/2)
  else if(scale===1&&Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy))show(index+(dx<0?1:-1))
 }
 stage.onpointercancel=()=>{drag=null}
 window.addEventListener('resize',()=>{if(dlg.open)magnify(false)})
})()
