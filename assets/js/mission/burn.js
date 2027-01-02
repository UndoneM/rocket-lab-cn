// Independent, hypothetical operating point. Mission owns the editable state and its snapshots.
window.BurnCase=(()=>{
 const {fix:f}=HandbookStudy
 const defaults={mass:20,flow:50,seconds:42,temp:4000,ratio:32,eta:90}
 const payload=499.9
 function model({mass,flow,seconds:t,temp,ratio,eta}){
  // Calorically perfect gas, cp = 2500 J/(kg K), gamma = 1.25.
  const ideal=temp*ratio**(-.2),work=2500*(temp-ideal),kinetic=work*eta/100
  const c=Math.sqrt(2*kinetic),force=flow*c,kg=mass*1000-flow*t,acc=force/kg
  return {mass,flow,t,temp,ratio,eta,ideal,work,kinetic,c,force,kg,acc,payload,N:payload*acc,
   dv:-c*Math.log1p(-flow*42/(mass*1000))}
 }
 const parts=[['feed','泵与管路'],['enthalpy','焓降与推力'],['shell','筒段屈曲'],['fem','支架有限元'],['ringdown','关机振动']]
 const listeners=[]
 let state,write
 function sync(data){
  const next=model(data)
  if(state&&Object.keys(next).every(k=>next[k]===state[k]))return
  state=next
  document.querySelectorAll('.bc-strip').forEach(render)
  listeners.forEach(fn=>fn(state))
 }
 const config=[
  ['mass','初始质量',12,40,1,' t'],['flow','质量流量',20,80,1,' kg/s'],
  ['temp','总温',2600,4400,50,' K'],['ratio','总压 / 出口静压',4,100,1,''],['eta','喷管效率',60,100,1,'%']
 ]
 const field=([key,title,min,max,step,unit])=>`<label>${title}<output></output><input type="range" min="${min}" max="${max}" step="${step}" value="${defaults[key]}" data-bc="${key}" data-unit="${unit}" aria-label="再点火 · ${title}"></label>`
 function strip(){
  return `<div class="bc-strip">
   <nav aria-label="再点火工况各算例">${parts.map(([id,name])=>`<a href="#${id}">${name}</a>`).join('')}</nav>
   <div class="bc-banner"><div><b>二级再点火　/　假设工况</b><div class="bc-live"></div></div>
    <div>${field(['seconds','点火后时刻',0,42,1,' s'])}</div>
   </div>
   <details><summary>调整共用参数　·　质量、流量与喷管状态</summary>
    <div class="bc-inputs">${config.map(field).join('')}</div>
    <button type="button" data-bc-reset>恢复这 6 项</button>　<a href="#mission-flight">对照发射计划与速度增量 ↗</a>
    <p>取 NASA 计划中 T+39:28 至 T+40:10 的时间窗，以及任务论文表 1 的望远镜质量 499.9 kg。其余参数用于独立推演。取样范围是点火后 0 至 42 s，假设推力恒定，质量随耗量连续减少。0 s 取推力刚建立后的值，42 s 取关机前的值。六项参数在任务的发射页与这五个算例之间同步。</p>
   </details></div>`
 }
 function render(box){
  const {t,mass,flow,temp,ratio,eta,kg,force,acc}=state
  const values={seconds:t,mass,flow,temp,ratio,eta}
  box.querySelector('.bc-live').textContent=`${f(force/1000,2)} kN ÷ ${f(kg/1000,3)} t ≈ ${f(acc,3)} m/s²`
  box.querySelectorAll('[data-bc]').forEach(n=>{
   n.value=values[n.dataset.bc]
   const s=n.value+n.dataset.unit
   n.previousElementSibling.value=s
   n.setAttribute('aria-valuetext',s)
  })
 }
 function mount(parent,id,number,title,html,refs){
  const result=HandbookStudy.mount(parent,id,'SPHEREx　/　再点火的 42 秒　·　'+number,title,strip()+html,refs)
  const {el,q}=result,box=q('.bc-strip')
  el.classList.add('bc-study')
  q('nav a[href="#'+id+'"]').setAttribute('aria-current','location')
  box.oninput=e=>{e.stopPropagation();write({[e.target.dataset.bc]:e.target.valueAsNumber})}
  q('[data-bc-reset]').onclick=()=>write({...defaults})
  render(box)
  const i=parts.findIndex(p=>p[0]===id)
  const [href,name]=parts[i+1]||['mission-orbit','回到任务 · 巡天轨道']
  q('.study-next').insertAdjacentHTML('afterbegin',`<a class="bc-forward" href="#${href}">接着看　${name} →</a>`)
  return result
 }
 // Bind only the local controls, excluding the shared six-parameter strip.
 function bind({el},fn){
  const fields=[...el.querySelectorAll('input[type=range]:not([data-bc])')]
  function update(){
   fields.forEach(n=>{
    const s=f(+n.value,+n.dataset.digits)+n.dataset.unit
    n.previousElementSibling.value=s
    n.setAttribute('aria-valuetext',s)
   })
   const values=fields.map(n=>n.valueAsNumber)
   el.querySelectorAll('[data-values]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.values===values.join(',')))
   fn(state,...values)
  }
  el.addEventListener('input',update)
  el.querySelectorAll('[data-values]').forEach(b=>b.onclick=()=>{
   b.dataset.values.split(',').forEach((s,i)=>fields[i].value=s)
   update()
  })
  listeners.push(update)
  update()
  return update
 }
 return {defaults,model,mount,bind,sync,connect:fn=>{write=fn},set:data=>write(data)}
})()
