// An illustrative 24 h arc. Position, velocity and slant range are in km and seconds.
window.PassModel=(()=>{
 const {sin,cos,atan2,sqrt,PI,hypot,max,min}=Math
 const rad=PI/180,day=86400,R=6378.137,mu=398600.44,omega=7.292115e-5
 const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
 const sum=a=>a.reduce((s,x)=>s+x,0)
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
 function orbit({a,i,latitude,meridian,cutoff}){
  const n=sqrt(mu/a**3),T=2*PI/n,ci=cos(i*rad),si=sin(i*rad)
  const cp=cos(latitude*rad),sp=sin(latitude*rad),theta=meridian*rad
  // Delay advances the satellite phase only. The station clock stays fixed.
  function look(t,delay=0){
   const u=n*(t+delay),h=theta+omega*t,c=cos(u),s=sin(u)
   const along=cp*cos(h),cross=cp*sin(h)*ci+sp*si
   const z=max(-1,min(1,along*c+cross*s))
   const up=a*z-R,ground=a*sqrt(max(0,1-z*z)),rho=hypot(up,ground)
   return {u,h,z,up,ground,rho,el:atan2(up,ground)/rad,
    J:a*R*n*(along*s-cross*c)/rho}
  }
  const margin=t=>look(t).el-cutoff
  function root(l,r){
   const side=margin(l)>0
   for(let j=0;j<38;j++){
    const m=(l+r)/2
    if((margin(m)>0)===side)l=m;else r=m
   }
   return (l+r)/2
  }
  // Include maxima outside both day boundaries. A narrow grazing contact may
  // start and finish between successive sample times, so refine every maximum.
  function windows(step){
   const list=[]
   for(let t=-1800;t<=day+1800;t+=step){
    const z=look(t).z
    if(z<look(t-step).z||z<=look(t+step).z)continue
    let l=t-step,r=t+step
    for(let j=0;j<46;j++){
     const x=(2*l+r)/3,y=(l+2*r)/3
     if(look(x).z>look(y).z)r=y;else l=x
    }
    const peak=(l+r)/2
    if(margin(peak)<=0)continue
    const start=max(0,root(peak-1800,peak)),end=min(day,root(peak,peak+1800))
    if(end-start<1e-5)continue
    const best=min(end,max(start,peak))
    list.push({start,end,best,el:look(best).el,width:end-start})
   }
   return list
  }
  const passes=windows(60)
  return {a,i,n,T,latitude,meridian,cutoff,look,passes,windows}
 }

 // Independently integrate the planar two-body ODE. Neither method uses the exact position.
 function integrate(a,steps,turns,order){
  const n=sqrt(mu/a**3),h=(2*PI/n)/steps,v0=n*a
  const rhs=([x,y,v,w])=>{
   const b=-mu/hypot(x,y)**3
   return [v,w,b*x,b*y]
  }
  const shift=(q,k,r)=>q.map((u,j)=>u+r*h*k[j])
  let q=[a,0,0,v0],first
  const data=[]
  for(let j=0;j<=steps*turns;j++){
   const [x,y,v,w]=q,u=j*2*PI/steps,C=cos(u),S=sin(u)
   const radial=x*C+y*S-a,tangent=y*C-x*S
   const dE=((v*v+w*w)/2-mu/hypot(x,y)+mu/(2*a))/(mu/(2*a))
   data.push({x,y,u,radial,tangent,dE,error:hypot(radial,tangent),j})
   if(j===steps*turns)break
   const k1=rhs(q),k2=rhs(shift(q,k1,.5))
   if(order===2)q=shift(q,k2,1)
   else{
    const k3=rhs(shift(q,k2,.5)),k4=rhs(shift(q,k3,1))
    q=q.map((u,l)=>u+h*(k1[l]+2*k2[l]+2*k3[l]+k4[l])/6)
    if(!j)first=[k1,k2,k3,k4]
   }
  }
  return {data,h,first,last:data.at(-1)}
 }

 // Seven synthetic measurements. Model units at the solver boundary are metres and milliseconds.
 function estimate(O,pass,{delay,bias,noise,span,iterations}){
  const pattern=[.4,-1.3,.8,-.6,1.1,-.8,.2]
  const center=pass.start+pass.width*(.12+.38*span/100)
  const times=seq(7,j=>center+(j-3)*pass.width*.12*span/100)
  const measured=times.map((t,j)=>1000*O.look(t,delay/1000).rho+bias+noise*pattern[j])
  function evaluate(tau,b){
   const obs=times.map(t=>O.look(t,tau/1000))
   const g=obs.map(o=>o.J),y=obs.map((o,j)=>measured[j]-1000*o.rho-b)
   const G=mean(g),Y=mean(y),D=sum(g.map(v=>(v-G)**2)),num=sum(g.map((v,j)=>(v-G)*(y[j]-Y)))
   const rms=sqrt(mean(y.map(v=>v*v)))
   if(D<1e-14)return {tau,b,g,y,G,Y,D,num,rms,singular:true}
   const dt=num/D,db=Y-G*dt
   return {tau,b,g,y,G,Y,D,num,rms,dt,db,st:noise/sqrt(D),sb:noise*sqrt(1/7+G*G/D)}
  }
  const history=[evaluate(0,0)]
  for(let j=0;j<iterations;j++){
   const row=history.at(-1)
   if(row.singular)break
   history.push(evaluate(row.tau+row.dt,row.b+row.db))
  }
  return {history,times,measured,initial:history[0],last:history.at(-1)}
 }

 // Event-based recorder balance. Queue, delivery, overflow and unused capacity in decimal GB.
 function schedule(O,{passes,eff,initial,setup,policy,outage}){
  const candidates=O.passes.map((w,j)=>({...w,j,duration:min(300,max(0,w.width-setup))})).filter(w=>w.duration>0)
  let chosen=candidates.slice()
  if(policy===1)chosen.reverse()
  if(policy===2)chosen.sort((a,b)=>b.duration-a.duration||a.start-b.start)
  const slots=chosen.slice(0,passes).sort((a,b)=>a.start-b.start).map((w,j)=>{
   const from=w.start+setup
   return {...w,from,to:from+w.duration,miss:j+1===outage}
  })
  const active=slots.filter(w=>!w.miss)
  const paused=sum(active.map(w=>w.duration)),rate=20/(day-paused),tx=600*(eff/100)/8000
  let now=0,q=initial,peak=q,over=0,sent=0,total=0,first=null,gap=0
  const points=[[0,q]]
  function produce(until){
   const wait=until-now,inc=wait*rate
   gap=max(gap,wait)
   if(q+inc>128+1e-10){
    const hit=now+(128-q)/rate
    if(first===null)first=hit
    points.push([hit,128]);over+=q+inc-128
   }
   q=min(128,q+inc);peak=max(peak,q)
   points.push([until,q]);now=until
  }
  for(const w of slots){
   if(w.miss)continue
   produce(w.from)
   w.before=q;w.cap=w.duration*tx;w.sent=min(q,w.cap)
   if(w.sent<w.cap)points.push([now+q/tx,0])
   q-=w.sent;w.after=q;sent+=w.sent;total+=w.cap
   points.push([w.to,q]);now=w.to
  }
  produce(day)
  // Backward capacity envelope, independent of the simulated opening balance.
  let allow=128,end=day
  const envelope=[[day,allow]]
  for(const w of active.slice().reverse()){
   allow-=(end-w.to)*rate
   envelope.push([w.to,allow])
   allow=min(128,allow+w.cap)
   envelope.push([w.from,allow])
   end=w.from
  }
  allow-=end*rate
  envelope.push([0,allow])
  return {slots,points,rate,tx,total,q,sent,peak,over,gap,first,paused,unused:total-sent,envelope,allow,
   closure:initial+20-sent-over-q}
 }
 return {orbit,integrate,estimate,schedule,mu,R,omega,day,rad}
})()
