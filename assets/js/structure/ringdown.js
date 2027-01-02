(()=>{
 const {fix:f,plot,range,presets,teal,blue,rust,ink,line,dot,label:L,path,seq,chart}=HandbookStudy
 const {sqrt,PI,exp,sin,cos}=Math
 const card=BurnCase.mount('flex','ringdown','B3　关机与疲劳','发动机关了，接口力为什么没有同时归零？',`
 <p>沿用<a href="#fem">四杆支架的解析刚度</a>。假设发动机在所选时刻瞬间卸载，基座随后自由落体。以基座为参照，支架中储存的弹性能使望远镜越过平衡位置，原先受压的杆会短暂受拉。默认在第 42 秒卸载，选择更早时刻可作对照。</p>
 <div class="study-grid"><figure>${plot('支架与载荷相对运动、弹性势能、动能与耗散能',240)}
 <figcaption>虚线表示卸载后的平衡位置。图中位移按初始压缩量放大，向左为压缩。青色弹簧和下方阻尼器并联，二者的力相加得到接口力。底部横条依次为弹性能、动能、累计耗散，三项之和等于卸载前的储能。</figcaption></figure>
 <div>${range('黏性阻尼比 ζ',0,20,3,1,' %')+range('关机后经过的阻尼周期数',0,5,.5,.05,'',2)}
 ${presets([['卸载瞬间','3,0'],['首次反向','3,0.5'],['五个周期后','3,5'],['无阻尼','0,5'],['强衰减','12,1']])}
 <p class="rd-origin"></p></div></div>
 <div class="study-metrics"></div>
 <h5>一　把卸载前的静挠度变成初始条件</h5>
 <p>以压缩量 x 为正，τ 从关机瞬间重新计时。忽略卸载过程的冲量，位移和速度连续。若之前的相对运动已平息，x₀ = N镜/K，初速度为零。N镜 是关机前望远镜受到的总支承力，m 是望远镜质量。关机后，在随基座自由落体的参考系里列方程。</p>
 <div class="eq">m x″ + b x′ + Kx = 0　　x(0) = x₀，x′(0) = 0<br>ωₙ = √(K/m)　　ζ = b/(2mωₙ)　　ωd = ωₙ√(1 − ζ²)</div>
 <p class="rd-init"></p>
 <div class="study-grid"><figure>${plot('关机后五个周期内的位移曲线和指数包络')}
 <figcaption>青线为相对位移除以初始压缩量，蓝虚线是 ±e<sup>−ζωₙτ</sup>/√(1−ζ²) 的包络，橙点为当前时刻。横轴按实际毫秒标注，改变支架截面会改变时间尺度。</figcaption></figure>
 <div><h5>二　用初始速度确定正弦项</h5>
 <p>令 x = e<sup>λτ</sup>，代入得到两个根 −ζωₙ ± iωd。实部决定衰减，虚部决定来回摆动的快慢。令 x(0) = x₀ 确定余弦系数，再用 x′(0) = 0 抵消指数项的初始斜率。</p>
 <div class="eq">x/x₀ = e<sup>−ζωₙτ</sup> [cos(ωdτ) + (ζωₙ/ωd) sin(ωdτ)]<br>F接口 = Kx + bx′</div>
 <p class="rd-now"></p></div></div>
 <p class="study-note"><b>反例　位移过零，接口力也为零？</b>　<span class="rd-zero"></span>即使位移为零，动能仍可很大。只有在速度也很小的时候，结构才接近静止。</p>
 <details><summary>用机械能独立检查波形</summary>
 <p>把运动方程乘速度，前后两项分别合并成动能和弹性能的时间导数。中间一项始终非负，因此有阻尼时总机械能只会降低。</p>
 <div class="eq">d(m x′²/2 + Kx²/2)/dτ = −b x′²<br>E耗散 = Kx₀²/2 − Kx²/2 − m x′²/2</div>
 <p class="rd-energy"></p></details>
 <h5>三　五个周期里，哪个周期更值得关注？</h5>
 <div class="study-grid"><figure>${plot('各周期同向峰值与六次方权重的衰减',256)}
 <figcaption>每列代表一个周期。青柱是周期开始时的压缩峰值比，橙柱是该比值的六次方。两组均把第一周期定为 1。</figcaption></figure>
 <div><p>同向峰值相隔一个阻尼周期 Tᵈ。周期之间的振幅比 q 是常数。支杆线弹性时，弹性应力随位移同比例变化。若只想看幅值的影响，可借用<a href="#fatigue">假设 S–N 算例</a>的斜率 6，对五个峰值作相对加权。</p>
 <div class="eq">q = exp[−2πζ/√(1−ζ²)]<br>第 j 周期权重 = q<sup>6(j−1)</sup></div>
 <p class="rd-weight"></p></div></div>
 <p class="study-note"><b>反例　关一次机，算一次疲劳循环？</b>　一次关机能留下多次应力反转。这里的峰值权重只说明幅值敏感性。实际损伤还需从应力历程计数、修正平均应力，并有对应材料和细节的试验曲线。不能把这五根柱子当作损伤值。</p>
 <p>此处忽略了箭体自身响应、关机尾推、模态耦合和连接间隙。若卸载时间接近或长于振动周期，应把实测基座加速度作为强迫项求解。飞行中持续的宽带输入还需看<a href="#spectrum">猎鹰接口振动谱</a>，不能用单次自由衰减替代。</p>`,
 [['MIT 18.03SC · 阻尼振子','https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/pages/unit-ii-second-order-constant-coefficient-linear-equations/damped-harmonic-oscillators/'],['MIT 3.11 · 材料疲劳','https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/pages/modules/']])
 const {q,el,readouts}=card,[spring,graph,weights]=el.querySelectorAll('svg')
 const support=document.getElementById('fem')
 spring.classList.add('bc-dark')
 const update=BurnCase.bind(card,({N,payload:m,t},percent,cycles)=>{
  const K=+support.dataset.stiffness*1000,x0=N/K,z=percent/100,w=sqrt(K/m),d=sqrt(1-z*z),wd=w*d,b=2*z*m*w
  const T=2*PI/wd,tau=T*cycles
  const envelope=u=>exp(-z*w*u)/d
  const rel=u=>envelope(u)*(d*cos(wd*u)+z*sin(wd*u))
  const vel=u=>-x0*w*envelope(u)*sin(wd*u)
  const x=x0*rel(tau),v=vel(tau),force=K*x+b*v,energy=K*x0*x0/2,U=K*x*x/2,V=m*v*v/2,W=Math.max(0,energy-U-V)
  const center=288-60*rel(tau),piston=center-172,white='#cfe8f4',gold='#ffbd62',mint='#6de5cf'
  spring.innerHTML=line(288,12,288,145,'#91b4c9',1.6,'4 3')+line(37,26,37,134,white,5)+
   line(37,58,62,58,white,3)+path(seq(19,i=>[62+(center-124)*i/18,i===0||i===18?58:i%2?42:74]),mint,3)+
   line(center-62,58,center-44,58,white,3)+line(37,106,46,106,white,3)+path([[180,94],[46,94],[46,118],[180,118]],white,3)+
   line(piston,97,piston,115,gold,4)+line(piston,106,center-44,106,gold,3)+
   `<rect x="${center-44}" y="34" width="88" height="98" rx="9" fill="#205e7a" stroke="${white}"/>`+
   L(center,78,'望远镜','middle',white,15)+L(center,104,'499.9 kg','middle',white)+
   L(18,162,'τ = '+f(1000*tau,2)+' ms','start',white)+L(422,162,'x = '+f(x*1e6,2)+' μm','end',mint)+
   line(20,185,420,185,'#788ea1',16)+line(20,185,20+400*U/energy,185,mint,16)+line(20+400*U/energy,185,20+400*(U+V)/energy,185,gold,16)+
   [U,V,W].map((e,i)=>L([18,157,291][i],220,['弹性 ','动能 ','耗散 '][i]+f(e/energy*100,1)+'%','start',[mint,gold,white][i])).join('')
  readouts([['无阻尼固有频率',f(w/2/PI,2)+' Hz'],['阻尼周期',f(1e3*T,3)+' ms'],['相对位移',f(x*1e6,2)+' μm'],['接口力 · 压为正',f(force,1)+' N']])
  q('.rd-origin').textContent=`在第 ${t} s 卸载。初始压力 ${f(N,2)} N，四杆合成刚度 ${f(K/1e6,3)} kN/mm。两者相除得初始压缩量 ${f(1e6*x0,2)} μm。`
  q('.rd-init').textContent=`将刚度换成 ${f(K,0)} N/m。除以 499.9 kg 再开方，ωₙ = ${f(w)} rad/s。阻尼系数 b = ${f(b,1)} N·s/m，ωd = ${f(wd)} rad/s。阻尼周期 2π/ωd = ${f(1000*T,3)} ms。`
  const a=chart([0,1,2,3,4,5],[-1.2,-.6,0,.6,1.2],'关机后时间 / ms','相对位移 x / x₀',u=>f(1000*u*T,1))
  graph.innerHTML=a.axes+a.curve(u=>envelope(T*u),blue,1.6,'5 3')+a.curve(u=>-envelope(T*u),blue,1.6,'5 3')+
    a.curve(u=>rel(T*u),teal,2.5,'',0,5,500)+line(a.X(cycles),40,a.X(cycles),228,rust,1,'3 3')+dot(a.X(cycles),a.Y(x/x0),rust)
  q('.rd-now').textContent=`τ = ${f(tau*1000,3)} ms 时，x/x₀ = ${f(x/x0,4)}。弹性力 ${f(K*x,2)} N，加阻尼力 ${f(b*v,2)} N，得到 ${f(force,2)} N。负号表示接口受拉。`
  const zero=(PI/2+Math.asin(z))/wd
  q('.rd-zero').textContent=`第一次过零在 ${f(1e3*zero,3)} ms，弹性力为零，阻尼力为 ${f(b*vel(zero),2)} N。${z?'阻尼器仍在传力。':'当前为无阻尼特例。将阻尼比调到 3% 即可看出差别。'}`
  q('.rd-energy').textContent=`初始能量 ${f(1000*energy,3)} mJ。当前弹性能 ${f(1000*U,3)} mJ，动能 ${f(1000*V,3)} mJ，耗散 ${f(1000*W,3)} mJ。`
  const ratio=exp(-z*w*T),sum=seq(5,i=>ratio**(6*i)).reduce((a,b)=>a+b,0)
  weights.innerHTML=L(15,22,'相对第一周期','start')+[0,.25,.5,.75,1].map(j=>line(50,210-165*j,418,210-165*j)+L(42,215-165*j,j,'end')).join('')+
   seq(5,i=>{
    const x=87+i*73
    return line(x-11,210,x-11,210-165*ratio**i,teal,18)+line(x+11,210,x+11,210-165*ratio**(6*i),rust,18)+L(x,236,'第 '+(i+1)+' 周期')
   }).join('')
  q('.rd-weight').textContent=`当前 q = ${f(ratio,4)}。第二个同向峰值为初始值的 ${f(100*ratio,1)}%，六次方权重降至 ${f(100*ratio**6,2)}%。五项之和为 ${f(sum,4)}，第一项占 ${f(100/sum,1)}%。`
 })
 support.addEventListener('supportchange',update)
})()
