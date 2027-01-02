// Shared plotting and readout primitives. Each study owns its model and units.
window.HandbookStudy=(()=>{
 const teal='#00756d',ink='#173b54',rust='#ba5016',blue='#3368ad',grid='#cddfdf'
 const fix=(v,n=2)=>Number(v.toFixed(n))===0?(0).toFixed(n):v.toFixed(n)
 const label=(x,y,s,a='middle',c=ink,size=14)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" fill="'+c+'" font-size="'+size+'">'+s+'</text>'
 const line=(x,y,X,Y,c=grid,w=1,d='')=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>'
 const dot=(x,y,c=teal,r=5,stroke='white')=>'<circle cx="'+x+'" cy="'+y+'" fill="'+c+'" r="'+r+'" stroke="'+stroke+'" stroke-width="1.6"/>'
 function path(points,c=teal,w=2.6,d=''){
  return '<polyline fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-dasharray="'+d+'" points="'+points.map(p=>p.join(',')).join(' ')+'"/>'
 }
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
 function chart(xs,ys,xName,yName,xf=String,yf=String){
  const X=x=>53+354*(x-xs[0])/(xs.at(-1)-xs[0]),Y=y=>228-188*(y-ys[0])/(ys.at(-1)-ys[0])
  const axes=label(16,23,yName,'start')+label(230,278,xName)
   +xs.map(x=>line(X(x),40,X(x),228)+label(X(x),254,xf(x))).join('')
   +ys.map(y=>line(53,Y(y),407,Y(y),y===0?'#92a8b3':grid)+label(45,Y(y)+5,yf(y),'end')).join('')
  const curve=(fn,c,w,d,a=xs[0],b=xs.at(-1),n=240)=>path(seq(n+1,i=>{const x=a+(b-a)*i/n;return [X(x),Y(fn(x))]}),c,w,d)
  return {X,Y,axes,curve}
 }
 function mount(parent,id,kicker,title,html,refs){
  const el=document.createElement('article')
  el.id=id;el.className='study'
  el.setAttribute('aria-labelledby',id+'-title')
  el.innerHTML='<div class="study-kicker">'+kicker+'</div><h4>'+title+'</h4>'+html+
   '<div class="study-links">'+refs.map(([name,href])=>'<a href="'+href+'" target="_blank" rel="noopener">'+name+'</a>').join('')+'</div>'
  el.querySelector('h4').id=id+'-title'
  el.insertAdjacentHTML('beforeend','<div class="study-next"><a href="#studies">↑ 工程算例索引</a>　<a href="#reference">公式与符号 →</a></div>')
  document.getElementById(parent).append(el)
  const q=s=>el.querySelector(s)
  function readouts(items){
   q('.study-metrics').innerHTML=items.map(([s,v])=>'<div><small>'+s+'</small><strong>'+v+'</strong></div>').join('')
  }
  function bind(fn){
   const fields=[...el.querySelectorAll('input[type=range]')]
   const update=()=>{
    for(const f of fields){
     const text=fix(+f.value,f.dataset.digits||0)+(f.dataset.unit||'')
     f.previousElementSibling.value=text
     f.setAttribute('aria-valuetext',text)
    }
    fn(...fields.map(f=>f.valueAsNumber))
   }
   el.addEventListener('input',update)
   el.querySelectorAll('[data-values]').forEach(b=>b.onclick=()=>{
    b.dataset.values.split(',').forEach((v,i)=>{if(v!=='')fields[i].value=v})
    update()
   })
   update()
   return update
  }
  return {el,q,readouts,bind}
 }
 function range(name,min,max,value,step=1,unit='',digits=0){
  return '<label>'+name+' <output></output><input type="range" aria-label="'+name+'" min="'+min+'" max="'+max+'" value="'+value+'" step="'+step+'" data-digits="'+digits+'" data-unit="'+unit+'"></label>'
 }
 const plot=(name,h=290)=>'<svg class="study-plot" viewBox="0 0 440 '+h+'" role="img" aria-label="'+name+'"></svg>'
 const presets=items=>'<div class="buttons">'+items.map(([text,v])=>'<button type="button" data-values="'+v+'">'+text+'</button>').join('')+'</div>'
 return {teal,ink,rust,blue,grid,fix,label,line,dot,path,seq,chart,mount,range,plot,presets}
})()
