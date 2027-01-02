(()=>{
 const {fix:f,label:L,teal,rust,ink,blue,chart,line,dot,path,seq}=HandbookStudy
 const {fields,choices,fig,study,row,geo,time}=GroundBook
 const {estimate}=PassModel
 const {max,abs,sqrt}=Math
 const reset={delay:120,offset:50,noise:3,span:100,iterations:2}
 const {set,charts:[slopes,residual,precision],q,update,readouts}=study('elements','ranging','观测与参数估计','测距多了 50 米，是卫星走快了，还是仪器偏了？',`
 <p>沿用上一节的<a href="#visibility">一次可见窗口</a>，假设地面仪器在七个采样点读出星地斜距。卫星相对预测位置稍稍超前和测距仪的固定零偏，都会改变读数。要把它们分开，关键在于同样的相位误差在这七个时刻会不会留下不同的痕迹。</p>
 <p class="op-context"></p>
 <div class="study-grid">${fig('一次过境中斜距对相位超前量的导数及七个观测位置','横轴覆盖整个窗口。青线是相位超前量取零时的灵敏度 g，橙点是选定的七次采样。来向段的相位超前常使斜距变小，去向段则相反。浅蓝虚线是七个灵敏度的均值。')}
 <div>${fields('arc','span','delay','offset','noise','iterations')}
 ${choices([['展开采样',reset],['集中在入站段',{...reset,span:2}],['同一时刻测七次',{...reset,span:0}],['无噪声复原',{...reset,noise:0}],['扩大时间误差',{...reset,noise:0,delay:500,iterations:1}]])}</div></div>
 <div class="study-metrics"></div>
 <div class="op-available">
 <h5>一　先正算，给读数加上能追溯的误差</h5>
 <p>把卫星在观测时刻 t 的相位改为 n(t + τ)，地面站仍取 t 时刻的位置。τ 为正表示卫星沿轨道超前。两点距离是位置差向量的长度，求导相当于把卫星的速度投影到视线方向。</p>
 <div class="eq">d = r卫(t+τ) − r站(t)　　ρ = ‖d‖<br>2ρ ∂ρ/∂τ = 2d · v卫　→　g = d · v卫 / ρ<br>模拟读数 zⱼ = ρⱼ(τ真) + b真 + σeⱼ</div>
 <p class="op-sample"></p>
 <p class="op-muted">这里把 ρ 换为 m，τ 用 ms，故灵敏度的数值从 km/s 换成 m/ms 不变。模拟扰动 e 固定取 [0.4, −1.3, 0.8, −0.6, 1.1, −0.8, 0.2]，便于重复。相位超前量只改变卫星的位置，不等同于仪器时钟整体偏差。这组读数与 SPHEREx 实际测控数据无关。</p>
 <div class="op-table"><table><caption>逐点复算 · 残差均取观测减预测</caption><thead><tr><th>入窗后 s</th><th>读数 km</th><th>初始 g</th><th>初差 m</th><th>当前差 m</th></tr></thead><tbody class="op-samples"></tbody></table></div>
 <h5>二　先消去常量，剩下的斜率告诉你什么？</h5>
 <p>从 τ = 0、b = 0 出发，记当前残差为 y。微调时间 Δτ 和零偏 Δb 后，剩余误差约为 y − gΔτ − Δb。令七项平方和最小，对 Δb 求导得残差和为零。把每个读数减去均值，就能先消去 Δb。</p>
 <div class="eq">Δb = ȳ − ḡΔτ　　D = Σ(gⱼ − ḡ)²<br>Δτ = Σ[(gⱼ − ḡ)(yⱼ − ȳ)] / D</div>
 <p class="op-solve"></p>
 <div class="study-grid">${fig('初始残差与重新计算后的残差，按观测编号绘制','上图用蓝色表示初始残差，下图用青色表示当前残差。两图分别定标，左上方标出各自纵轴的半幅，勿直接比较柱高。',305)}
 <div><p>更新两个估计量后，回到非线性距离公式，重新计算斜距和灵敏度。表中的第 0 行是初猜。每一行都用当时的非线性预测重新计算均方根残差。</p>
 <div class="op-table"><table><thead><tr><th>轮次</th><th>τ / ms</th><th>b / m</th><th>RMS / m</th></tr></thead><tbody class="op-history"></tbody></table></div>
 <p class="op-invert"></p></div></div>
 <h5>三　拟合得好，为什么仍然不敢相信答案？</h5>
 <div class="study-grid">${fig('固定同一测距噪声时，改变采样分布对相位估计标准差的影响','假设每次测距标准差为 1 m，纵轴是相位估计标准差的十进对数。0% 处解不唯一，曲线从 1% 开始。圆点表示当前展开程度。')}
 <div><p>若每次噪声独立、等方差，线性化的两列分别为 g 和常数 1。当七个 g 几乎相等时，第一列就接近第二列的某个倍数，两个参数很难分开估计。假定观测标准差为 σ，由这两列得到局部估计不确定度。</p>
 <div class="eq">σ<sub>b</sub> = σ √(1/7 + ḡ²/D)<br>σ<sub>τ</sub> = σ/√D</div>
 <p class="op-sigma"></p></div></div>
 <details><summary>用二乘二矩阵推导这个放大倍数，检查灵敏度的单位</summary>
 <p>把观测增量写成 y = HΔx + ε，其中 H 的第 j 行为 [gⱼ, 1]。在满列秩和独立等方差条件下，最小二乘解的协方差是 σ²(HᵀH)⁻¹。矩阵 HᵀH 的首行是 [Σg², Σg]，次行是 [Σg, 7]。行列式等于 7D。用二阶逆矩阵公式，对角线分别为 1/D 和 1/7 + ḡ²/D，非对角项为 −ḡ/D。</p>
 <p class="op-check"></p><p>这是两参数局部灵敏度分析。真实定轨还会受到测站坐标、传播延迟、时钟漂移和动力学模型的影响。同一组七个数无法标定全部误差。没有使用模拟反算值去改写公开轨道参数。</p></details>
 <p class="study-note"><b>反例　重复测量可以降低噪声，却不能增加独立方向。</b>　<span class="op-counter"></span></p></div>`,
 [['MIT 18.06SC · 投影与最小二乘','https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projection-matrices-and-least-squares/'],['Driscoll 与 Braun · 非线性最小二乘','https://fncbook.com/nlsq/']])
 update([...geo,'arc','span','delay','offset','noise','iterations'],(s,O,pass,rec,arc)=>{
  q('.op-available').hidden=!pass
  if(!pass){
   set('context','当天没有可用的几何窗口，无法构造测距观测。请在上一节恢复北纬 65° 基准。')
   slopes.innerHTML=L(220,146,'没有过境，测距反算暂停')
   readouts([['可用窗口','0 次'],['观测数','0 个']])
   return
  }
  const {offset,delay,span,noise}=s
  const config={...s,bias:offset}
  const {initial:p,last:z,times,history,measured}=estimate(O,pass,config)
  const one=t=>O.look(t).J
  const ax=chart([0,25,50,75,100],[-8,-4,0,4,8],'占可见窗口的百分比 / %','斜距灵敏度 / (m/ms)')
  slopes.innerHTML=ax.axes+ax.curve(x=>one(pass.start+pass.width*x/100),teal)+line(53,ax.Y(p.G),407,ax.Y(p.G),blue,2,'4 4')+
   times.map((t,j)=>dot(ax.X(100*(t-pass.start)/pass.width),ax.Y(p.g[j]),rust,4)).join('')
  set('context',`假设站纬度 ${s.latitude}°，第 ${arc} 次过境从 ${time(pass.start)} 开始，长 ${f(pass.width,1)} s。七次观测首尾隔 ${f(times[6]-times[0],2)} s。把采样展开程度调到 0%，所有观测落在同一时刻。`)
  readouts([['相位超前估计',z.singular?'不可分辨':f(z.tau,3)+' ms'],['测距零偏估计',z.singular?'不可分辨':f(z.b,3)+' m'],['当前残差 RMS',f(z.rms,3)+' m'],['灵敏度离差平方和',p.singular?'≈ 0':p.D.toPrecision(4)]])
  const start=1000*O.look(times[0]).rho,actual=1000*O.look(times[0],delay/1000).rho
  set('sample',`第一笔理论距离 ${f(start,3)} m。取相位超前量 τ = ${delay} ms 后，距离为 ${f(actual,3)} m。加上零偏 ${offset} m 和扰动 ${f(noise*.4,1)} m，读数 ${f(measured[0],3)} m，初差 ${f(p.y[0],3)} m。`)
  q('.op-samples').innerHTML=times.map((t,j)=>row([f(t-pass.start,2),f(measured[j]/1000,6),f(p.g[j],4),f(p.y[j],3),f(z.y[j],3)])).join('')
  set('solve',p.singular?'七个 g 相同或接近到无法可靠区分，D 为零或接近零。相位变化与固定偏置可以互相替换。计算在初猜处停止，不输出虚假的唯一解。':`首轮 ḡ = ${f(p.G,5)} m/ms，ȳ = ${f(p.Y,4)} m。Δτ = ${p.num.toPrecision(6)} ÷ ${p.D.toPrecision(6)} ≈ ${f(p.dt,4)} ms，Δb ≈ ${f(p.db,4)} m。`)
  residual.innerHTML=[[p,blue,'初始'],[z,teal,'当前']].map(([v,c,text],i)=>{
   const y=80+136*i,lim=max(.001,...v.y.map(abs))
   return L(16,y-55,text+'　±'+f(lim,3)+' m','start',c)+line(26,y,413,y)+v.y.map((d,j)=>line(52+j*55,y,52+j*55,y-45*d/lim,c,16)).join('')
  }).join('')+seq(7,i=>L(52+55*i,288,i+1)).join('')
  q('.op-history').innerHTML=history.map((h,j)=>row([j,f(h.tau,4),f(h.b,4),f(h.rms,5)])).join('')
  set('invert',z.singular?'表中仅保留第 0 行。':`用已知真值验算，当前相位误差 ${f(z.tau-delay,4)} ms，零偏误差 ${f(z.b-offset,4)} m。注意，残差与参数误差衡量的对象不同。`)
  if(!z.singular&&p.st>10)set('invert',q('.op-invert').textContent+' 这段弧上的相位标准差已经超过 10 ms。请对照下图判断小残差是否足以支持当前读数。')
  const values=seq(100,j=>estimate(O,pass,{...config,iterations:0,span:j+1,noise:1}).initial).map(v=>v.singular?null:Math.log10(v.st))
  const valid=values.filter(Number.isFinite)
  if(valid.length){
   const lo=Math.floor(Math.min(...valid)),hi=max(lo+1,Math.ceil(max(...valid)))
   const b=chart([0,25,50,75,100],seq(5,i=>lo+i*(hi-lo)/4),'采样展开程度 / %','log₁₀(相位标准差 / ms)',String,x=>String(+f(x)))
   precision.innerHTML=b.axes+path(values.map((v,j)=>[b.X(j+1),b.Y(v)]).filter((v,j)=>Number.isFinite(values[j])),teal)+(span&&Number.isFinite(values[span-1])?dot(b.X(span),b.Y(values[span-1]),rust):'')
  }else precision.innerHTML=L(220,145,'本窗口内灵敏度差异太小')
  set('sigma',p.singular?'D 为零或太小，无法给出可靠的参数标准差。':`取初猜位置的灵敏度，若 σ = ${f(noise,1)} m，则相位标准差约 ${f(p.st,3)} ms，零偏标准差约 ${f(p.sb,3)} m。固定扰动只展示一种观测结果，不能拿它当作统计分布。`)
  const t=times[0],g=(O.look(t,.001).rho-O.look(t,-.001).rho)*500
  set('check',`把卫星时间分别拨快、拨慢 1 ms，用两次距离之差除以 2 ms 得 ${f(g,6)} m/ms。解析偏导为 ${f(p.g[0],6)} m/ms。两者相差 ${abs(g-p.g[0]).toExponential(2)} m/ms。`)
  const same=pass.start+.12*pass.width,shift=(O.look(same).rho-O.look(same,.01).rho)*1000
  set('counter',`只在入窗后 12% 的时刻观测。方案甲取 τ = 0、b = 0。方案乙取 τ = 10 ms，b = ${f(shift,4)} m。两者的预测读数相同，显示的零偏取四位小数。换一个观测时刻后，一般就能看出差别。`)
 })
})()
