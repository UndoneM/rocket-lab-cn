(() => {
  const root = document.getElementById('orbitbook')
  if (!root) return
  const params = [
    ['半长轴 a',11000,16000,100,12000,' km'],
    ['偏心率 e',0,0.36,0.01,0.26,''],
    ['倾角 i',0,150,1,48,'°'],
    ['升交点赤经 Ω',0,359,1,32,'°'],
    ['近地点幅角 ω',0,359,1,58,'°'],
    ['真近点角 ν',0,359,1,74,'°']
  ]
  root.innerHTML = `
  <style>
    #orbitbook .ob-layout{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(246px,1fr);gap:16px;align-items:start}
    #orbitbook .ob-figure{background:radial-gradient(ellipse at 45% 40%,#1a4962,#091f36 86%);padding:12px 14px;color:#dcf1ff;border-radius:14px}
    #orbitbook svg{width:100%;display:block;cursor:grab;touch-action:none;max-height:490px}
    #orbitbook svg:active{cursor:grabbing}
    #orbitbook .ob-ctrl{padding:14px 18px;background:white;border:1px solid #ccdfdf;border-radius:14px}
    #orbitbook label{display:block;font-size:14px}
    #orbitbook output{float:right;color:#00756e;font-weight:700}
    #orbitbook input{margin:4px 0 12px;accent-color:#00756e}
    #orbitbook .ob-actions{display:flex;gap:7px;flex-wrap:wrap;margin:12px 0}
    #orbitbook button{padding:5px 10px;font-size:14px}
    #orbitbook .ob-nums{font:15px/1.8 Consolas,monospace;color:#d6f6ff;overflow-wrap:anywhere}
    #orbitbook .ob-note{background:#fff4d8;padding:12px 16px;border-left:3px solid #e4ae44;margin:12px 0}
    #orbitbook .ob-math{padding:10px 14px;background:#e5f4f1;color:#183f4e;font:18px/1.7 Cambria,serif;overflow-wrap:anywhere}
    #orbitbook .ob-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:12px}
    #orbitbook article{padding:16px}
    #orbitbook .ob-caption{font-size:13px;line-height:1.7;color:#cbe5ee}
    @media(max-width:1090px){#orbitbook .ob-layout{grid-template-columns:1fr}}
    @media(max-width:500px){#orbitbook .ob-figure{padding:9px}#orbitbook .ob-nums{font-size:13px}}
  </style>
  <p>只知道卫星此刻距地心多远、飞得多快，还不能唯一画出轨道。在圆轨道上把水平速度方向稍微抬起，若速率不变，比机械能就不变，但切向速度变小，比角动量也随之减小。新轨道的偏心率会从零增大。确定空间轨道需要同一时刻、同一惯性坐标系下的三维位置和速度。</p>
  <div class="ob-actions"><button>倾斜椭圆</button><button>倾斜圆轨道</button><button>赤道椭圆</button><button>赤道圆轨道</button></div>
  <div class="ob-layout">
    <div class="ob-figure">
      <div class="ob-caption">拖动图形改变观察方向　·　虚线表示赤道面以下的轨迹</div>
      <svg viewBox="0 0 440 374" role="img" aria-label="空间轨道、赤道面、卫星位置速度和轨道面法向量的正交投影"></svg>
      <div class="ob-caption"><span style="color:#69efcf">● 轨迹</span>　<span style="color:#ffc975">● 升交点</span>　<span style="color:#ffaaa3">● 近地点</span>　<span style="color:#fff">● 卫星</span>　深蓝圆盘为赤道参考面</div>
      <div class="ob-nums"></div>
    </div>
    <div class="ob-ctrl">${params.map(([n,min,max,step,v])=>`<label><span>${n}</span><output></output><input type="range" min="${min}" max="${max}" step="${step}" value="${v}"></label>`).join('')}
      <div class="ob-actions"><button>斜视复位</button><button>沿北极俯视</button><button>赤道侧视</button></div>
      <div class="ob-result"></div>
    </div>
  </div>
  <div class="ob-note" aria-live="polite"></div>
  <p>图中 x 指向惯性参考方向，z 指向北极。半透明地球后方的轨迹也画出来了。位置按比例绘制，速度 v 和单位法向量 ĥ 另取箭长。若沿箭头方向观察，投影过短的箭头会隐藏。采用球形地球二体模型，μ = 398 600 km³/s²，地球半径 6 371 km。改变视角只转动相机，改变根数才改变状态。</p>
  <div class="ob-cards">
    <article><b>① 轨道面由谁决定</b><p>把位置矢量当作力臂，每单位质量的角动量为 <strong>h</strong>。引力沿半径，关于地心的力矩为零，故 <strong>h</strong> 的方向不变。右手四指从位置转向速度，拇指指向轨道面法线。</p>
    <div class="ob-math"><strong>h</strong> = <strong>r</strong> × <strong>v</strong><br>i = arccos(h<sub>z</sub>/|<strong>h</strong>|)<br><strong>n</strong> = ẑ × <strong>h</strong></div>
    <p>赤道面与轨道面交于一条直线。<strong>n</strong> 指向卫星由南向北穿过赤道的升交点。从 x 轴绕 z 轴转到 <strong>n</strong>，转角就是 Ω。</p></article>
    <article><b>② 椭圆长轴指向哪里</b><p>上节的活力公式可反解半长轴 a。再构造偏心率矢量 <strong>e</strong>，其模是偏心率，方向从地心指向近地点。</p>
    <div class="ob-math">1/a = 2/r − v²/μ<br><strong>e</strong> = (<strong>v</strong> × <strong>h</strong>)/μ − <strong>r</strong>/r</div>
    <p>点乘径向单位矢量得 e cos ν = h²/(μr) − 1。这正是圆锥曲线方程。ν = 0 时分母 1 + e cos ν 最大，地心距离最小。</p></article>
    <article><b>③ 在轨道面内量两个角</b><p>ω 从升交点量到近地点，ν 从近地点量到当前位置。两个角都绕 ĥ 沿飞行方向计量。只用反余弦会把上半圈和下半圈混淆。</p>
    <div class="ob-math">A(<strong>u</strong>, <strong>w</strong>) = atan2(ĥ · (<strong>u</strong> × <strong>w</strong>), <strong>u</strong> · <strong>w</strong>)<br>ω = A(<strong>n</strong>, <strong>e</strong>)<br>ν = A(<strong>e</strong>, <strong>r</strong>)</div>
    <p>将有向角归入 [0°, 360°)。Ω 则在赤道面内用 atan2(n<sub>y</sub>, n<sub>x</sub>) 计算。图上投影可能压扁角度，读数按三维矢量计算。</p></article>
  </div>
  <details><summary>正向计算与反算校核　从轨道面坐标回到地心惯性系</summary>
  <p>在轨道面内取近地点方向为 P 轴，沿飞行方向再转 90° 为 Q 轴。令 p = a(1 − e²)，r = p/(1 + e cos ν)。用角动量 h = r²ν̇ = √(μp)，对 r 关于时间求导可得 ṙ = √(μ/p) e sin ν。将径向和切向速度投到 P、Q 两轴并合并同类项。</p>
  <div class="ob-math"><strong>r</strong>′ = r [cos ν, sin ν, 0]ᵀ<br><strong>v</strong>′ = √(μ/p) [−sin ν, e + cos ν, 0]ᵀ<br>R = R<sub>z</sub>(Ω) R<sub>x</sub>(i) R<sub>z</sub>(ω)<br><strong>r</strong> = R<strong>r</strong>′，<strong>v</strong> = R<strong>v</strong>′</div>
  <p>采用右手系主动旋转，列向量从右向左乘。三个转角分别控制面内方位、轨道面倾斜和节点在赤道上的方位。下面从图中的未舍入状态矢量重新求根数。</p><div class="ob-math ob-check"></div>
  <p>忽略摄动时根数中只有位置角随时间改变。真实受扰运动可用瞬时密切轨道表示，轨道面也可能漂移。近圆或近赤道时，用接近零的偏心率矢量或节点矢量确定方向会放大输入误差，应改看组合角或直接使用状态矢量。</p>
  </details>
  <div class="ob-actions"><a href="https://naif.jpl.nasa.gov/pub/naif/toolkit_docs/C/cspice/oscelt_c.html" target="_blank" rel="noopener">JPL · 状态矢量反算与退化情形 ↗</a><a href="https://naif.jpl.nasa.gov/pub/naif/toolkit_docs/C/cspice/conics_c.html" target="_blank" rel="noopener">JPL · 二体状态计算 ↗</a></div>
  <small>与 JPL 接口对照时留意字段差异。这里用 a 和真近点角 ν，SPICE 的圆锥曲线接口使用近心距和历元平近点角，角度用弧度。</small>`
  const q=s=>root.querySelector(s), inputs=[...root.querySelectorAll('input')], labels=[...root.querySelectorAll('label span')],outs=[...root.querySelectorAll('output')]
  const svg=q('svg'),rad=Math.PI/180,mu=398600,{sin,cos,hypot}=Math
  const dot=(v,w)=>v.reduce((sum,x,i)=>sum+x*w[i],0)
  const cross=([x,y,z],[X,Y,Z])=>[y*Z-z*Y,z*X-x*Z,x*Y-y*X]
  const scale=(v,t)=>v.map(x=>x*t),add=(v,w)=>v.map((x,i)=>x+w[i]),norm=v=>hypot(...v)
  const angle=x=>((Math.round(x/rad*100)%36000+36000)%36000/100).toFixed(2)+'°'
  let az=-35*rad,el=24*rad
  function draw(){
    const vals=inputs.map(i=>+i.value)
    const [a,e,inc,node,peri,nu]=vals, [i,O,w,f]=vals.slice(2).map(x=>x*rad)
    const zero=e===0,flat=inc===0, p=a*(1-e*e)
    const P=[cos(O),sin(O),0],Q=[-sin(O)*cos(i),cos(O)*cos(i),sin(i)]
    const dir=t=>add(scale(P,cos(t+w)),scale(Q,sin(t+w)))
    const position=t=>scale(dir(t),p/(1+e*cos(t)))
    const R=position(f), V=scale(add(scale(dir(0),-sin(f)),scale(dir(Math.PI/2),e+cos(f))),Math.sqrt(mu/p))
    const H=cross(R,V),normal=scale(H,1/norm(H)),N=cross([0,0,1],H),E=add(scale(cross(V,H),1/mu),scale(R,-1/norm(R)))
    const measure=(x,y)=>angle(Math.atan2(dot(normal,cross(x,y)),dot(x,y)))
    // Fix the scale to the largest possible apoapsis so changes of a stay visible.
    const length=147/(16000*1.36)
    const proj=([x,y,z])=>[220+length*(x*cos(az)-y*sin(az)),187-length*((x*sin(az)+y*cos(az))*sin(el)+z*cos(el))]
    const xy=v=>proj(v).map(n=>n.toFixed(2)).join(',')
    const line=(u,v,color,dash='')=>`<path d="M${xy(u)}L${xy(v)}" stroke="${color}" stroke-width="1.6" stroke-dasharray="${dash}"/>`
    const origin=[0,0,0], m=155/length, z=[0,0,1], x=[1,0,0]
    const point=(v,c,r)=>`<circle cx="${proj(v)[0]}" cy="${proj(v)[1]}" r="${r}" fill="${c}" stroke="#0d3345" stroke-width="1.3"/>`
    const arrow=(u,v,c,tag)=>{
      const [a1,b1]=proj(u),[a2,b2]=proj(v)
      if(hypot(a2-a1,b2-b1)<6)return ''
      return line(u,v,c)+`<path transform="translate(${a2} ${b2}) rotate(${Math.atan2(b2-b1,a2-a1)/rad})" d="M0 0L-9 -4V4Z" fill="${c}"/><text x="${a2+6}" y="${b2+5}" fill="${c}" font-size="16" stroke="#102c40" stroke-width="3" paint-order="stroke">${tag}</text>`
    }
    const curve=(fn,t0,t1)=>'M'+Array.from({length:121},(_,k)=>xy(fn(t0+(t1-t0)*k/120))).join('L')
    let html=`<circle cx="220" cy="187" r="${6371*length}" fill="#387ba4" fill-opacity=".58" stroke="#7caec8"/>
      <path d="${curve(t=>[m*cos(t),m*sin(t),0],0,2*Math.PI)}Z" fill="#539bd0" fill-opacity=".17" stroke="#6999bd"/>
      <path d="${curve(position,0,2*Math.PI)}Z" fill="#2ae9c7" fill-opacity=".08"/>
      <path d="${curve(position,-w,Math.PI-w)}" fill="none" stroke="#69efcf" stroke-width="3"/>
      <path d="${curve(position,Math.PI-w,2*Math.PI-w)}" fill="none" stroke="#69efcf" stroke-width="3" stroke-dasharray="${flat?'none':'5 5'}"/>`
    html+=arrow(origin,scale(x,m),'#b1c8e2','x')+arrow(origin,scale(z,m),'#b1c8e2','z')
    if(!flat)html+=line(scale(P,-m),scale(P,m),'#ffc975','5 4')+point(position(-w),'#ffc975',5)
    if(!zero)html+=line(origin,position(0),'#ffaaa3')+point(position(0),'#ffaaa3',5)
    html+=arrow(origin,scale(normal,m*.74),'#a9fff3','ĥ')+line(origin,R,'white')+point(origin,'white',3)+point(R,'white',6)+arrow(R,add(R,scale(V,4/length)),'#fff','v')
    svg.innerHTML=html
    labels[4].textContent=flat?'近地点经度 ϖ':'近地点幅角 ω'
    labels[5].textContent=zero?(flat?'真经度 λ':'纬度幅角 u'):'真近点角 ν'
    inputs[3].disabled=flat;inputs[4].disabled=zero
    inputs.forEach((inp,k)=>{
      outs[k].value=inp.disabled?'未定义':vals[k]+params[k][5]
      inp.setAttribute('aria-label',labels[k].textContent)
      inp.setAttribute('aria-valuetext',outs[k].value)
    })
    q('.ob-nums').innerHTML='r = ['+R.map(v=>v.toFixed(0)).join(', ')+'] km<br>v = ['+V.map(v=>v.toFixed(2)).join(', ')+'] km/s'
    q('.ob-result').innerHTML='离地高度 <b>'+Math.round(norm(R)-6371)+' km</b><br>瞬时速率 <b>'+norm(V).toFixed(3)+' km/s</b><br>轨道周期 <b>'+(2*Math.PI*Math.sqrt(a**3/mu)/60).toFixed(1)+' min</b>'
    q('.ob-note').textContent=flat?(zero?'赤道圆轨道既无唯一升交点，也无唯一近地点。用从 x 轴量起的真经度 λ 表示卫星位置。':'赤道椭圆没有唯一的升交点。把近地点方向直接从 x 轴量起，得到近地点经度 ϖ。'):zero?'圆轨道上每一点离地心一样远，近地点方向消失。用从升交点量到卫星的纬度幅角 u 表示位置。':'转动 Ω，轨道面会绕地轴旋转。改变 ω，椭圆只在原来的轨道面内转动。这两种操作都不改变半长轴，所以周期保持不变。'
    const axis=flat?x:N
    q('.ob-check').textContent='a = '+(1/(2/norm(R)-dot(V,V)/mu)).toFixed(1)+' km，e = '+norm(E).toFixed(4)+'，i = '+angle(Math.atan2(norm(N),H[2]))+(flat?'':'，Ω = '+angle(Math.atan2(N[1],N[0])))+(zero?'':(flat?'，ϖ = ':'，ω = ')+measure(axis,E))+(zero?(flat?'，λ = ':'，u = '):'，ν = ')+measure(zero?axis:E,R)
  }
  function update(){
    const [,,inc,node,peri,nu]=inputs
    if(+inc.value===0&&+node.value){
      const dst=+inputs[1].value?peri:nu
      dst.value=(+dst.value + +node.value)%360;node.value=0
    }
    if(+inputs[1].value===0&&+peri.value){nu.value=(+nu.value + +peri.value)%360;peri.value=0}
    draw()
  }
  inputs.forEach(inp=>inp.oninput=update)
  root.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
    if(i<4){inputs.forEach(n=>n.value=n.defaultValue);if(i%2)inputs[1].value=0;if(i>=2)inputs[2].value=0}
    else {az=(i===4?-35:0)*rad;el=[24,90,0][i-4]*rad}
    update()
  })
  let drag
  svg.oncontextmenu=ev=>ev.preventDefault()
  svg.onpointerdown=ev=>{if(drag)return;drag=[ev.clientX,ev.clientY,az,el,ev.pointerId];svg.setPointerCapture(ev.pointerId)}
  svg.onpointermove=ev=>{if(!drag||ev.pointerId!==drag[4])return;az=drag[2]+(ev.clientX-drag[0])*.012;el=Math.max(-Math.PI/2,Math.min(Math.PI/2,drag[3]+(ev.clientY-drag[1])*.012));draw()}
  svg.onlostpointercapture=ev=>{if(drag&&ev.pointerId===drag[4])drag=null}
  update()
})()
