(()=>{
 const {study,figure,axes,ticks,report}=EngineReview
 const {range,presets,fix:f,teal,rust,blue,ink,line,path,dot,label:L,chart,seq}=HandbookStudy
 const {sqrt,PI,abs,max,cos,sin,log10,hypot,atan2}=Math,tau=2*PI
 const {q,bind,charts:[shape,response,macPlot],say,readouts}=study('flex','modes','结构动力学　/　两自由度与试验相关性','底座几乎不动，仪器为什么还在振？',`
 <p>把一只仪器装在有弹性的底座上，底座再用支架连到固定台架。对底座施加正弦力，慢慢向上扫频。两个测点有时同向，有时反向。某一频率附近，底座的两个模态贡献几乎抵消，仪器端仍然有位移。</p>
 <div class="eng-data">独立试件模型。底座 m₁ = 10 kg，仪器 m₂ = 5 kg，台架到座的刚度 k₁ = 200 kN/m，力幅 20 N，假设仪器位移上限 0.50 mm。与<a href="#spectrum">猎鹰接口的基底随机激励</a>不同，以下只计算固定台架上的单频力响应。</div>
 <div class="study-grid">${figure('固定端、底座和仪器两阶振型与当前稳态位移快照','上两排分别是两阶振型，每排按自身最大值归一化。下排是两个复响应在同一时刻的实部，按共同尺度放大。虚线为平衡位置，拖动相位看相对运动。',330)}
 <div>${range('仪器连接刚度 k₂',40,220,100,5,' kN/m')+range('两阶模态阻尼比 ζ',.2,8,2,.2,' %',1)+range('激励频率',0,60,22.5,.01,' Hz',2)+range('周期内相位',0,360,0,5,'°')+range('模拟试件 k₂ 偏差',-40,40,-15,1,' %')}
 ${presets([['基准试件','100,2,22.5,0,-15'],['第一阶附近','100,2,15.92,90,-15'],['底座反共振','100,0.2,22.51,0,-15'],['第二阶附近','100,2,31.83,90,-15']])}
 <div class="eng-buttons"><button type="button" class="mo-sign" aria-pressed="false">反接仪器测点</button></div></div></div>
 <div class="study-metrics"></div>
 <h5>一　从两根弹簧写出两阶振型</h5>
 <p>向右为正，两个质量相对台架的位移为 x₁、x₂。中间弹簧伸长 x₂−x₁，对两端的力大小相同、方向相反。先去掉阻尼和外力，再令 x = φ cos(ωt)，振型向量 φ 给出各测点的位移比例。</p>
 <div class="eq">m₁ẍ₁ + (k₁+k₂)x₁ − k₂x₂ = 0<br>m₂ẍ₂ − k₂x₁ + k₂x₂ = 0<br>(K − λM)φ = 0　　λ = ω²</div>
 <p>非零振型要求系数行列式为零。把底座分量归一化为 1，从第一行解出仪器分量 r。基准工况的特征多项式为 λ² − 50 000λ + 4 × 10⁸ = 0，两根为 10 000 和 40 000 s⁻²。开方后再除以 2π，才得到 Hz。</p>
 <div class="eq">λ² − [(k₁+k₂)/m₁ + k₂/m₂]λ + k₁k₂/(m₁m₂) = 0<br>φ = (1, r)ᵀ　　r = (k₁+k₂−m₁λ)/k₂</div>
 <p class="mo-ortho eng-line"></p>
 <details><summary>正交性为什么要带上质量矩阵？</summary><p>下标 j 在这里表示阶次，φⱼ 是第 j 阶的整列振型。将 Kφ₂ = λ₂Mφ₂ 左乘 φ₁ᵀ。再把第一阶方程转置后右乘 φ₂。利用 K 与 M 对称，两式相减得到 (λ₂−λ₁)φ₁ᵀMφ₂ = 0。两个特征值不同，质量加权内积必须为零。基准振型 (1, 2) 与 (1, −1) 普通内积为 −1，质量内积却为 10−10 = 0。</p><p>模态质量 Mⱼ = φⱼᵀMφⱼ。令 x = Σφⱼηⱼ 并逐个左乘 φⱼᵀ，惯性项和刚度项解耦。下面另假设阻尼在同一基底中也对角化。若有局部强阻尼器，则需要保留耦合项或直接求解复动态刚度。</p></details>
 <div class="study-grid">${figure('两测点的频率响应函数幅值和当前频率，纵轴对数刻度','青线是底座 H₁₁，橙线是仪器 H₂₁。纵轴为每牛顿激励对应的微米数，蓝色虚线是无阻尼底座零点。黑线标记当前输入频率。')}
 <div><h5>二　两个峰之间为什么有个谷？</h5>
 <p>采用 exp(iΩt) 约定，将力施加在测点 1。频响函数 Hᵢ₁ 是测点 i 的复位移除以复力。每阶贡献都带相位，先相加再取模。</p>
 <div class="eq">Dⱼ = ωⱼ² − Ω² + i 2ζωⱼΩ<br>Hᵢ₁ = Σ φᵢⱼ φ₁ⱼ / (Mⱼ Dⱼ)<br>|Xᵢ| = 20 N × |Hᵢ₁|</div>
 <p class="mo-zero"></p><p class="mo-phase"></p></div></div>
 <table><caption>当前仪器端的复位移分解，单位 μm</caption><thead><tr><th>贡献</th><th>实部</th><th>虚部</th><th>幅值</th></tr></thead><tbody></tbody></table>
 <p class="mo-check"></p>
 <div class="study-note"><b>反例</b>　点“底座反共振”。忽略阻尼，把第二行写成 (k₂−m₂Ω²)X₂ = k₂X₁。当 Ω² = k₂/m₂，X₁ = 0，第一行却给出 X₂ = −F/k₂。当 k₂ = 100 kN/m 时，X₂ = −0.20 mm，负号表示位移与输入力反相。有限阻尼使谷底抬高，只在底座布传感器会漏看仪器运动。</div>
 <div class="study-grid">${figure('预测振型与模拟试验两阶振型之间的 MAC 矩阵','行为预测阶次，列为模拟试验阶次。深色表示形状相似。两组测点按同一顺序排列。“反接仪器测点”只改变模拟试验中第二个坐标的符号。',246)}
 <div><h5>三　怎样拿扫频试验更新模型？</h5>
 <p>把改变 k₂ 后算出的振型当作一份无噪声模拟试验。先配对测点、单位和极性，再比较频率偏差及模态置信度准则 MAC。实振型 u、v 的 MAC 就是夹角余弦的平方。</p>
 <div class="eq">MAC = (uᵀv)² / [(uᵀu)(vᵀv)]</div><p class="mo-match"></p></div></div>
 <p class="mo-fit eng-line"></p>
 <p><b>反例</b>　整根振型向量换符号，MAC 仍是 1。只把一个通道接反，形状就会改变。若只测一个非零坐标，任意两阶的 MAC 都等于 1。若两根弹簧的刚度同时乘以 a（a &gt; 0），质量不变，则两阶固有频率都乘以 √a，振型不变。即使刚度都高估一倍，两阶频率都高估约 41.4%，对应振型的 MAC 仍是 1。</p>
 <div class="eng-data"><b>对照公开试验</b>　NASA 航天飞机地面脐带系统报告附录 A.7 用 44、144 Hz 的有限元振型对照 45、149.9 Hz 的试验振型。以实测为分母，频率误差分别为 (44−45)/45 ≈ −2.22% 和 (144−149.9)/149.9 ≈ −3.94%。报告用六个坐标比较振型。对 149.9 Hz 的试验振型和 144 Hz 的计算振型，用表中六个分量的内积与模长复算，得到 MAC ≈ 0.7325。频率偏差不到 4%，仍需检查振型。</div>
 <p>实际试验先校核力锤或激振器的输入与夹具边界，检查重复性、相干函数和传感器附加质量。近邻模态需多点拟合复频响，另留未参与拟合的测点复验。<a href="#reliability">把当前频率的仪器幅值带去检查 →</a></p>`,
 [['MIT 2.003SC · 模态叠加','https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/vibration-analysis-by-mode-superposition/'],['NASA · 脐带系统试验 A.7','https://ntrs.nasa.gov/api/citations/20090033695/downloads/20090033695.pdf#page=158'],['NASA · 航天飞机后隔框声试验与 MAC','https://ntrs.nasa.gov/citations/19870041253']])
 const k1=200000,m1=10,m2=5
 function modes(k){
  const b=(k1+k)/m1+k/m2,c=k1*k/(m1*m2),d=sqrt(b*b-4*c)
  return [(b-d)/2,(b+d)/2].map(l=>{
   const w=sqrt(l),r=(k1+k-m1*l)/k
   return {w,r,f:w/tau,M:m1+m2*r*r}
  })
 }
 let sign=1
 const update=bind((stiff,damping,freq,phase,err)=>{
  const k=stiff*1000,z=damping/100,phi=phase*PI/180,m=modes(k),test=modes(k*(1+err/100)),zero=sqrt(k/m2)/tau
  function harmonic(hz){
   const O=hz*tau,base=[0,0],inst=[0,0]
   const parts=m.map(({w,r,M})=>{
    const a=w*w-O*O,b=2*z*w*O,t=1e6/(M*(a*a+b*b))
    return [a*t,-b*t].map((v,i)=>{base[i]+=v;inst[i]+=v*r;return v*r})
   })
   return {base,inst,parts}
  }
  const {base,inst,parts}=harmonic(freq),mag=v=>hypot(...v),amp=mag(inst)*.02
  readouts([['第一阶',f(m[0].f,3)+' Hz'],['第二阶',f(m[1].f,3)+' Hz'],['底座位移幅值',f(mag(base)*.02,4)+' mm'],['仪器位移幅值',f(amp,4)+' mm']])
  function row(y,name,x1,x2,n){
   const a=155+42*x1/n,b=330+42*x2/n
   function spring(x,X){return path(seq(15,i=>[x+i*(X-x)/14,y+(i===0||i===14?0:i%2?7:-7)]),ink,1.7)}
   return L(14,y-33,name,'start')+line(36,y-20,36,y+20,ink,4)+spring(36,a-26)+spring(a+26,b-26)+
    [155,330].map(x=>line(x,y-28,x,y+30,ink,1.1,'4 3')).join('')+
    [a,b].map((x,i)=>`<rect x="${x-26}" y="${y-18}" width="52" height="36" rx="6" fill="${i?rust:teal}"/>`+L(x,y+5,i?'仪器':'底座','middle','white')).join('')
  }
  const instant=v=>v[0]*cos(phi)-v[1]*sin(phi)
  shape.innerHTML=m.map((o,j)=>row(60+103*j,'第 '+(j+1)+' 阶　(1, '+f(o.r,3)+')',1,o.r,max(1,abs(o.r)))).join('')+row(268,'当前稳态　'+f(freq,2)+' Hz · '+phase+'°',instant(base),instant(inst),max(mag(base),mag(inst)))
  const g=chart([0,10,20,30,40,50,60],[-3,-2,-1,0,1,2,3,4],'激励频率 / Hz','柔度幅值 / (μm/N)',String,n=>'10'+['⁻³','⁻²','⁻¹','⁰','¹','²','³','⁴'][n+3])
  const logMag=v=>log10(mag(v))
  const samples=seq(1201,i=>i*.05).concat(m.map(v=>v.f),[freq,zero]).sort((a,b)=>a-b).map(h=>[g.X(h),harmonic(h)])
  response.innerHTML=g.axes+line(g.X(zero),40,g.X(zero),228,blue,2,'4 4')+line(g.X(freq),40,g.X(freq),228,ink,1.4)+['base','inst'].map((s,i)=>path(samples.map(([x,v])=>[x,g.Y(logMag(v[s]))]),i?rust:teal,2.5)+dot(g.X(freq),g.Y(logMag(i?inst:base)),i?rust:teal)).join('')
  say('mo-ortho','当前两阶的 r 为 '+m.map(v=>f(v.r,4)).join(' 和 ')+'。质量内积 10 + 5r₁r₂ = '+f(10+5*m[0].r*m[1].r,7)+' kg，模态质量分别是 '+m.map(v=>f(v.M,3)).join('、')+' kg。')
  say('mo-zero','无阻尼底座零点为 '+f(zero,3)+' Hz。当前仪器端 |H₂₁| = '+f(mag(inst),4)+' μm/N。')
  say('mo-phase','相对输入力，底座相位 '+f(atan2(base[1],base[0])*360/tau,1)+'°，仪器相位 '+f(atan2(inst[1],inst[0])*360/tau,1)+'°。')
  q('tbody').innerHTML=[...parts,inst].map((a,i)=>'<tr><td>'+['一阶','二阶','叠加'][i]+'</td>'+[...a,mag(a)].map(x=>'<td>'+f(x*20,3)+'</td>').join('')+'</tr>').join('')
  say('mo-check','若直接加两阶的幅值，会得到 '+f(.02*(mag(parts[0])+mag(parts[1])),4)+' mm。零频验算，两处都应为 F/k₁ = 0.100 mm，模态叠加给出 '+f(mag(harmonic(0).inst)*.02,5)+' mm。')
  function mac(i,j){
   const a=m[i].r,b=sign*test[j].r
   return (1+a*b)**2/((1+a*a)*(1+b*b))
  }
  macPlot.innerHTML=[0,1].map(i=>L(161+156*i,32,'试验 '+(i+1))+L(72,94+91*i,'预测 '+(i+1),'end')+[0,1].map(j=>{
   const v=mac(i,j),x=161+j*156,y=89+i*91
   return `<rect x="${x-75}" y="${y-43}" width="150" height="85" rx="6" fill="hsl(174 60% ${96-70*v}%)"/>`+L(x,y+6,f(v,4),'middle',v>.6?'white':ink,19)
  }).join('')).join('')
  say('mo-match','模拟试验频率为 '+test.map(o=>f(o.f,3)).join('、')+' Hz。对角 MAC 为 '+f(mac(0,0),4)+'、'+f(mac(1,1),4)+'。'+(sign<0?'第二测点已反接，频率没有改变。':'测点极性一致。'))
  const fit=m1*m2*(test[0].w*test[1].w)**2/k1
  say('mo-fit','反算　两根之积 λ₁λ₂ = k₁k₂/(m₁m₂)。固定质量与 k₁，用两项模拟频率反算 k₂ = '+f(fit/1000,2)+' kN/m。代回第一阶得到 '+f(modes(fit)[0].f,3)+' Hz。此处同一模型生成并回代数据，只验证代数一致性。')
  report('modes',{value:amp,limit:.5})
 })
 q('.mo-sign').onclick=e=>{sign=-sign;e.currentTarget.setAttribute('aria-pressed',sign<0);update()}
})()
