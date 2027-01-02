// Views consume the same nominal circular orbit. The mission owns shared inputs.
window.GroundBook=(()=>{
 const {fix:f,mount,plot}=HandbookStudy
 const controls={
  a:['半长轴',6800,7500,.1,' km',1],i:['轨道倾角',90,103,.001,'°',3],
  latitude:['假设站纬度',-80,80,1,'°'],meridian:['起始经度差',-180,180,1,'°'],cutoff:['最低仰角',5,60,1,'°'],
  passes:['可排窗口上限',0,5,1,' 次'],eff:['有效传输比例',30,100,1,'%'],
  initial:['期初占用',0,128,1,' GB'],setup:['每次准备时间',0,180,5,' s'],
  outage:['取消第几次下传（0 为保留全部）',0,5,1,''],
  policy:['排程顺序',0,2,1,''],arc:['选看窗口',1,18,1,''],sample:['窗口内位置',0,100,1,'%'],
  delay:['轨道相位超前量',-500,500,10,' ms'],offset:['测距零偏',-150,150,5,' m'],noise:['测距噪声尺度',0,10,.5,' m',1],
  span:['采样展开程度',0,100,1,'%'],iterations:['重新线性化次数',0,4,1,' 次'],
  level:['每圈步数',0,4,1,''],turns:['积分圈数',1,5,1,' 圈'],position:['查看积分进度',0,100,1,'%']
 }
 const defaults={latitude:65,meridian:0,cutoff:10,initial:123,setup:45,policy:0,outage:0,arc:1,sample:50,delay:120,offset:50,noise:3,span:100,iterations:2,level:2,turns:1,position:100}
 const base={a:7037.4,i:97.951,passes:2,eff:70,...defaults}
 const geo=['a','i','latitude','meridian','cutoff'],plan=['initial','setup','outage','passes','eff','policy']
 const labels=['优先最早','优先最晚','优先时长']
 const formatted=(key,v)=>key==='level'?24*2**v+' 步':key==='policy'?labels[v]:f(v,controls[key][5]||0)+controls[key][4]
 const title=k=>controls[k][0]
 const fields=(...keys)=>keys.map(k=>{
  const [label,min,max,step]=controls[k]
  return `<label>${label}<output></output><input type="range" aria-label="${label}" data-op="${k}" min="${min}" max="${max}" step="${step}" value="${base[k]}"></label>`
 }).join('')
 const choices=items=>'<div class="buttons">'+items.map(([text,patch])=>`<button type="button" data-patch='${JSON.stringify(patch)}'>${text}</button>`).join('')+'</div>'
 const fig=(name,note,h=290)=>`<figure>${plot(name,h)}<figcaption>${note}</figcaption></figure>`
 const time=t=>{
  const n=Math.round(t),pad=x=>String(x).padStart(2,'0')
  return pad(Math.floor(n/3600))+':'+pad(Math.floor(n%3600/60))+':'+pad(n%60)
 }
 const row=values=>'<tr>'+values.map(v=>'<td>'+v+'</td>').join('')+'</tr>'
 const cards=[],parts=[['propagate','轨道积分'],['visibility','地面站过境'],['ranging','测距反算'],['recorder','下传与存储']]
 const study=(parent,id,tag,name,html,refs)=>{
  const nav=parts.map(([k,label])=>`<a href="#${k}" ${id===k?'aria-current="location"':''}>${label}</a>`).join('')
  const card=mount(parent,id,'SPHEREx　/　'+tag,name,`<nav class="op-links" aria-label="从轨道到地面">${nav}</nav>${html}`,refs)
  const {el,q}=card
  el.classList.add('op-case')
  const next=parts[parts.findIndex(pair=>pair[0]===id)+1]||['mission-map','回看光谱成图']
  q('.study-next').insertAdjacentHTML('afterbegin',`<a class="op-next" href="#${next[0]}">${next[1]} →</a>`)
  const charts=[...el.querySelectorAll('svg')]
  const set=(key,txt)=>q('.op-'+key).textContent=txt
  const update=(keys,render)=>cards.push({keys,fn:(...args)=>{
   render(...args)
   for(const table of el.querySelectorAll('.op-table table')){
    const headers=[...table.querySelectorAll('thead th')].map(h=>h.textContent)
    table.querySelectorAll('tbody td:not([colspan])').forEach(td=>td.dataset.caption=headers[td.cellIndex])
   }
  }})
  return {...card,charts,set,update}
 }
 const paper=['Bock 等 · 任务论文表 1 与 IV.5','https://arxiv.org/html/2511.02985v1#S4.SS5']
 let write,prev={},cache,O
 const key=s=>geo.map(k=>s[k]).join('/')
 function results(s){
  if(cache!==key(s)){cache=key(s);O=PassModel.orbit(s)}
  const rec=PassModel.schedule(O,s)
  return {O,rec}
 }
 function sync(s){
  const changed=k=>prev[k]!==s[k]
  if(!Object.keys(controls).some(changed))return
  const {O,rec}=results(s)
  const arc=Math.min(s.arc,O.passes.length)
  const pass=O.passes[arc-1]
  document.querySelectorAll('[data-op]').forEach(input=>{
   const k=input.dataset.op
   if(k==='arc'){input.max=Math.max(1,O.passes.length);input.disabled=!arc}
   const v=k==='arc'?Math.max(1,arc):s[k]
   input.value=v
   const text=k==='arc'?arc+' / '+O.passes.length:formatted(k,v)
   input.previousElementSibling.value=text
   input.setAttribute('aria-valuetext',text)
  })
  document.querySelectorAll('.op-case .buttons [data-patch]:not(.op-apply)').forEach(b=>{
   b.setAttribute('aria-pressed',Object.entries(JSON.parse(b.dataset.patch)).every(([k,v])=>s[k]===v))
  })
  for(const {keys,fn} of cards)if(keys.some(changed))fn(s,O,pass,rec,arc)
  prev={...s}
 }
 function connect(fn){
  write=fn
  document.querySelectorAll('.op-case').forEach(el=>{
   el.addEventListener('input',e=>{const k=e.target.dataset.op;if(k)write({[k]:e.target.valueAsNumber})})
   el.addEventListener('click',e=>{
    const b=e.target.closest('[data-patch]')
    if(b)write(JSON.parse(b.dataset.patch))
   })
  })
 }
 return {defaults,base,fields,choices,fig,time,row,study,paper,geo,plan,title,formatted,connect,sync,results}
})()
