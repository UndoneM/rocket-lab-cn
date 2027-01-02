// Additional studies share only explicitly named inputs and screening results.
window.EngineReview=(()=>{
 const {mount,plot,seq,chart}=HandbookStudy
 const routes=[['attitude','姿态几何'],['wheels','飞轮机动'],['determination','姿态测量'],['settling','曝光稳定'],['cooling','发动机热管理'],['modes','模态试验'],['reliability','故障树'],['life','寿命验证']]
 const nav=id=>'<nav class="eng-nav" aria-label="跨系统算例">'+routes.map(([k,t])=>`<a href="#${k}" ${k===id?'aria-current="location"':''}>${t}</a>`).join('')+'</nav>'
 const figure=(name,caption,h)=>`<figure>${plot(name,h)}<figcaption>${caption}</figcaption></figure>`
 function study(parent,id,subject,title,body,refs){
  const card=mount(parent,id,subject,title,nav(id)+body,refs)
  card.el.classList.add('eng')
  const next=routes[routes.findIndex(([name])=>name===id)+1]||['mission-point','回到姿态成像']
  card.q('.study-next').insertAdjacentHTML('afterbegin',`<a class="eng-next" href="#${next[0]}">${next[1]} →</a>`)
  return {...card,charts:[...card.el.querySelectorAll('svg')],say:(key,s)=>card.q('.'+key).textContent=s}
 }
 const ticks=(lo,hi,n=4)=>seq(n+1,i=>lo+(hi-lo)*i/n)
 const fmt=v=>Math.abs(v)<1e-10?'0':Number(v.toPrecision(3)).toString()
 const axes=(x,y,name,unit)=>chart(x,y,name,unit,fmt,fmt)
 const paper=['Bock 等 · 在轨表现 V.3 与图 16','https://arxiv.org/html/2511.02985v1#S5.SS3']
 const data={},subscribers=[],missionListeners=[]
 let write,mission={}
 function report(id,item){
  data[id]=item
  subscribers.forEach(fn=>fn(data))
 }
 function review(fn){subscribers.push(fn);fn(data)}
 function sync({angle,exposure,jitter,bias}){
  const next={angle,exposure,jitter,bias}
  if(Object.keys(next).every(k=>mission[k]===next[k]))return
  mission=next
  missionListeners.forEach(fn=>fn(next))
 }
 function link(fn){missionListeners.push(fn);fn(mission)}
 return {routes,study,figure,ticks,axes,fmt,paper,report,review,sync,link,connect:fn=>{write=fn},send:patch=>write(patch),get mission(){return mission}}
})()
