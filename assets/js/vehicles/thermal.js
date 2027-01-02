(()=>{
 const {mount,plot,range,presets,teal,ink,rust,fix,label,line,dot,chart,seq}=HandbookStudy
 const {q,el,bind,readouts}=mount('s6','thermal','07　星舰与再入　/　瞬态导热','外表面已经冷下来，内部还会继续升温吗？',`
 <p>星舰再入时，迎风面热防护层挡在高温气体与承力结构之间。把一支温度计放在表面，再把另一支埋进材料。表面降温时，前一段时间留在浅层的热量仍在向深处扩散，内部测点可能稍后才达到最高温度。这种现象常称为<b>热浸</b>。</p>
 <p>NASA 分析“发现号”STS-119 和 STS-128 的再入数据时，研究者从防热瓦涂层下面的热电偶读数出发，用一维瞬态导热模型反推表面热流。研究者校正热浸造成的测温滞后之后，机翼上触发转捩的凸起下游，测量与计算的趋势仍有差异。读星舰资料时，也要分清测点在瓦面、瓦缝还是承力结构上。下面用一块均匀试样解释时间差，所有材料数值与温度输入均是假设值。</p>
 <div class="study-grid"><figure>${plot('试样表面和内部测点温升随时间的变化')}
 <figcaption>橙线为给定的表面温升，青线为内部测点。空心圆标出内部峰值，虚线标出所选时刻。降温边界在脉冲结束时立即生效。</figcaption></figure>
 <div>${range('测点深度 x',2,25,12,1,' mm')}${range('热扩散率 α',.2,1,.4,.05,' mm²/s',2)}${range('表面升温持续时间 τ',30,240,90,10,' s')}${range('观察时刻 t',0,900,110,1,' s')}
 ${presets([['表面刚冷却','12,0.4,90,90'],['再过 20 秒','12,0.4,90,110'],['测点加深一倍','24,0.4,90,110'],['扩散更快','12,0.8,90,110']])}
 <small>在 0 ≤ t &lt; τ 期间，表面比初温高 100 K。从 t = τ 起表面恢复初温。横向均匀，厚度方向足够深。跃变边界用于隔离导热效应。</small></div></div>
 <div class="study-metrics"></div>
 <div class="study-grid"><figure>${plot('观测时刻沿深度的温升曲线与温度色带',334)}
 <figcaption>横轴从表面向材料内部延伸。色带越暖表示当地温升越高。橙点与上图虚线处的青点代表同一测点。表面温度突变时，左端实心点标出表面温升，空心圈标出紧贴表面内侧的温升极限。</figcaption></figure>
 <div><h5>顺着温度梯度找热流</h5><p>把时刻移到表面刚冷却之后，曲线的最高处会进入材料内部。峰值左侧，温度沿深度增加，热量往表面流。右侧，温度沿深度降低，热量继续向内流。两股热流可以同时存在。</p><p class="study-note"></p></div></div>
 <details open><summary>从薄片的热量收支推导扩散时间尺度</summary>
 <p>沿深度 x 取单位面积、厚 dx 的材料薄片。按傅里叶定律，朝内的热流密度 q = −k ∂T/∂x，k 为导热系数。薄片左面流入减去右面流出，等于这块材料储存热量的速率。取密度 ρ、比热容 c 和 k 为常量，略去内热源。</p>
 <div class="eq">ρc dx · ∂T/∂t = q(x) − q(x + dx)<br>∂T/∂t = α ∂²T/∂x²，α = k/(ρc)<br>Fo = αt/x²，t<sub>扩散</sub> = x²/α</div>
 <p>热流方向看一阶导数，局部升降温看二阶导数。若流入多于流出，测点仍在升温。相同材料和阶跃边界下，到达相同相对温升所需的时间与深度平方成正比。深度翻倍，需要四倍的时间。</p><p class="heat-calc"></p></details>
 <details><summary>求解温度场　把一个方脉冲拆成两个相反的阶跃</summary>
 <p>初温设为 Tᵢ。先令表面保持温升 ΔT，深处温升趋零。取相似变量 η = x/(2√(αt)) 和无量纲温度 θ = (T − Tᵢ)/ΔT。对时间和空间分别求导，得到 ∂η/∂t = −η/(2t)，∂η/∂x = 1/(2√(αt))。代回扩散方程，时间因子约去。</p>
 <div class="eq">θ″ + 2ηθ′ = 0，θ′ = C exp(−η²)<br>θ(0) = 1，θ(∞) = 0<br>θ(η) = (2/√π) ∫<sub>η</sub><sup>∞</sup> exp(−u²) du = erfc(η)</div>
 <p>上式用到了半条高斯曲线的面积 √π/2。记阶跃响应为 U(x,t)，t &lt; 0 时为零。约定 t = 0 时，U(0,0) = 1，任意 x &gt; 0 处仍有 U(x,0) = 0。线性方程允许把第二次降温看成从 τ 时刻开始的负阶跃。</p>
 <div class="eq">T(x,t) − Tᵢ = ΔT [U(x,t) − U(x,t−τ)]<br>U(x,t) = erfc[x/(2√(αt))]　(t &gt; 0)</div>
 <p>对正深度，阶跃响应对时间的导数正比于 t<sup>−3/2</sup> exp[−x²/(4αt)]。加热结束后，令两个阶跃的导数相等，数值求出峰值时刻。记峰值时刻为 tₚ，令 K = x²/(4α)，消去两个导数的公因子后取对数，得到</p><div class="eq">Kτ / [tₚ(tₚ−τ)] = (3/2) ln[tₚ/(tₚ−τ)]，tₚ &gt; τ</div><p>图中用二分法求出 tₚ。以 x = 12 mm、α = 0.40 mm²/s、τ = 90 s 为例，K = 90 s。<span class="heat-example"></span>若只在表面降温时读数，就会漏掉内部峰值。</p></details>
 <details><summary>真实防热瓦还需要哪些边界条件？</summary>
 <p>飞行中外部给出的往往是随时间变化的气动热流。表面还向外辐射，净辐射项可近似写成 εσ(Tₛ⁴ − T<sub>环境</sub>⁴)，其中温度用 K。进入材料的净热流要在表面做能量平衡后才知道，不能把来流温度直接设成壁温。</p>
 <p>有限厚度的防热系统包含接缝、安装点、背衬和承力壳体。理想接触界面要求热流连续，存在接触热阻时两侧还可有温差。如何初步判断半无限近似是否合理？MIT 讲义对阶跃问题给出 L/(2√(αt)) ≥ 2 的经验条件，L 是到背面的距离。此时阶跃解在该深度的相对温升不超过 erfc(2) ≈ 0.47%。若不满足，应把背面边界和各层热阻纳入计算。若将温度用于<a href="#strain">应变反算</a>，还要区分自由热膨胀和受约束产生的应力。这里不由星舰外观模型推测真实瓦厚、壁温或寿命。</p></details>`,
 [['SpaceX · 星舰系统与再入','https://www.spacex.com/vehicles/starship/'],['NASA · 发现号再入测温与热流反算','https://ntrs.nasa.gov/citations/20110013213'],['MIT 3.185 · 半无限体的热扩散','https://ocw.mit.edu/courses/3-185-transport-phenomena-in-materials-engineering-fall-2003/927ddb6b3dfc423de5570a0070614129_handout_htrans.pdf#page=3']])
 // Complementary error function on the nonnegative half-line.
 function erfc(x){
  if(x===0)return 1
  const t=1/(1+.3275911*x)
  return Math.max(0,t*(.254829592+t*(-.284496736+t*(1.421413741+t*(-1.453152027+1.061405429*t))))*Math.exp(-x*x))
 }
 function peakTime(K,tau){
  let a=tau,b=tau+2*K
  for(let i=0;i<48;i++){
   const m=(a+b)/2
   if(K*tau/(m*(m-tau))>1.5*Math.log(m/(m-tau)))a=m
   else b=m
  }
  return (a+b)/2
 }
 const example=peakTime(90,90)
 q('.heat-example').textContent='解得 tₚ ≈ '+fix(example,1)+' s，即表面冷却后约 '+fix(example-90,1)+' s。'
 const [history,profile]=el.querySelectorAll('svg')
 const time=chart([0,150,300,450,600,750,900],[0,25,50,75,100],'时间 / s','温升 / K')
 const depth=chart([0,10,20,30,40,50],[0,25,50,75,100],'深度 / mm','温升 / K')
 bind((x,alpha,tau,t)=>{
  const U=(z,s)=>s<0?0:z===0?1:s===0?0:erfc(z/(2*Math.sqrt(alpha*s)))
  const temp=(z,s)=>100*(U(z,s)-U(z,s-tau))
  const K=x*x/(4*alpha)
  const peak=peakTime(K,tau),now=temp(x,t),top=temp(x,peak)
  const {X,Y,curve}=time
  history.innerHTML=time.axes+'<path d="M53 40H'+X(tau)+'V228H407" fill="none" stroke="'+rust+'" stroke-width="2"/>'+
   curve(s=>temp(x,s),teal,2.6,'',0,900,900)+line(X(t),40,X(t),228,ink,1,'4 4')+dot(X(peak),Y(top),'white',7,teal)+dot(X(t),Y(now),teal,4)
  const P=depth.X,Q=depth.Y
  const jump=t===0||t===tau
  const inside=z=>jump&&z===0?(t===0?0:100):temp(z,t)
  const boundary=jump?dot(P(0),Q(inside(0)),'white',4,teal)+dot(P(0),Q(temp(0,t)),teal,4):''
  profile.innerHTML=depth.axes+depth.curve(inside)+boundary+line(P(x),40,P(x),228,rust,1,'3 4')+dot(P(x),Q(now),rust)+
    seq(177,i=>'<rect x="'+(53+2*i)+'" y="293" width="2.15" height="23" shape-rendering="crispEdges" fill="hsl('+(192-184*Math.sqrt(temp((i+.5)*50/177,t)/100))+' 70% 49%)"/>').join('')+line(P(x),289,P(x),320,ink,2)
  readouts([['此刻测点温升',fix(now,2)+' K'],['测点峰值温升',fix(top,2)+' K'],['峰值时刻',fix(peak,1)+' s'],['表面降温后再过',fix(peak-tau,1)+' s']])
  q('.study-note').textContent='在 '+t+' s，表面温升为 '+(t<tau?100:0)+' K。'+(t===0?'表面刚升温，内部仍处于初温。':t<tau?'热量从外表面向内扩散。':t===tau?'表面刚恢复初温，内部温度仍连续。':t<peak?'表面已回到初温，测点仍在升温。':'测点已过温度峰值。')+'深度 '+x+' mm 处的傅里叶数 Fo 为 '+fix(alpha*t/(x*x),3)+'。'
  q('.heat-calc').textContent='当前 x²/α = '+x+'² / '+fix(alpha,2)+' = '+fix(4*K,1)+' s。这是扩散的特征时间。有限脉冲还取决于持续时间 τ，不能把它直接当作峰值时刻。'
 })
})()
