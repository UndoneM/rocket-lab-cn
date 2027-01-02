(()=>{
 const {study,figure,ticks,axes,paper,report,link,send}=EngineReview
 const {fix:f,teal,rust,blue,range,presets,seq,line,dot,path}=HandbookStudy
 const {cos,sin,exp,sqrt,PI,max,hypot,abs}=Math
 const {q,bind,charts:[wave,scan],readouts,say}=study('attitude-book','settling','闭环与成像　/　曝光窗口','在零点按下快门，为什么星像还是会拖长？',`
 <p>长焦镜头刚停下，支架还在来回弹。某一瞬间光轴恰好穿过目标，当时它的速度却可能很大。探测器在整个曝光窗口里积累光子，真正影响模糊程度的是这段时间里光斑相对自身质心走了多远。</p>
 <div class="eng-data">论文图 16 给出稳定等待 19.7 s 后约 0.15″ RMS 的在轨结果，要求为 1.27″。下图只借用曝光时长与比较尺度。单轴主模态、初始位置和 0.12″ 的独立抖动底噪均是假设，未用实测曲线拟合。</div>
 <div class="study-grid">${figure('机动结束后视轴残振及曝光时间段','t = 0 为刚结束运动。青线是瞬时误差，蓝色虚线是上下包络，浅绿色区域是实际积分窗口。改变等待时间可以平移窗口。')}
 <div>${range('曝光前等待 s',0,45,19.7,.1,' s',1)+range('曝光 T（与任务页同步）',60,160,116.9,.1,' s',1)+range('初始角位移 A',0,30,8,.5,'″',1)+range('固有频率 fₙ',.05,.5,.18,.01,' Hz',2)+range('阻尼比 ζ',1,35,12,1,' %')}
 ${presets([['基准工况','19.7,116.9,8,0.18,12'],['过零就曝光','1.4,116.9,14,0.18,2'],['弱阻尼','19.7,116.9,18,0.1,2'],['只有底噪','19.7,116.9,0,0.18,12']])}</div></div>
 <div class="study-metrics"></div>
 <h5>一　从闭环力矩到衰减包络</h5>
 <p>将指令固定，误差 e 定义为实际角减目标角。若恢复力矩与角差成正比，阻尼力矩与角速率成正比，则 Jë = −K<sub>p</sub>e − K<sub>d</sub>ė。把飞轮机动结束时刻作为小误差模型的起点，取 e(0) = A、ė(0) = 0。特征方程的两根是 −λ ± iω<sub>d</sub>。</p>
 <div class="eq">ωₙ = √(K<sub>p</sub>/J) = 2πfₙ　　λ = K<sub>d</sub>/(2J) = ζωₙ<br>ω<sub>d</sub> = √(ωₙ² − λ²)<br>e(t) = A exp(−λt) [cos ω<sub>d</sub>t + (λ/ω<sub>d</sub>) sin ω<sub>d</sub>t]</div>
 <p class="st-first"></p>
 <div class="study-grid">${figure('改变等待时间时整段曝光的标准差、包络上界与要求','青线为窗口标准差，蓝色虚线为保守上界，橙色横线为 1.27″。圆点为当前等待值。计算窗口长度固定，沿时间移动起点。')}
 <div><h5>二　先求质心，再求展宽</h5>
 <div class="eq">μ = ∫ e(t) dt / T<br>σ² = ∫ e²(t) dt / T − μ² + σ₀²</div>
 <p>两次积分上下限都是 s 与 s+T。先从每个采样减去均值，再平方平均，展开就得到第二式。σ₀ 为独立、零均值底噪的标准差。σ 衡量围绕质心的抖动。若要计算相对目标的均方根误差，需用 √(σ² + μ²)。如果光轴一直偏 2″，两项正好抵消，质心移动 2″，额外展宽为零。</p>
 <p class="st-calc"></p><p class="st-bound eng-line"></p></div></div>
 <details><summary>解析积分、数值复核与等待时间反算</summary>
 <p>令 B = λ/ω<sub>d</sub>。将括号平方，利用二倍角公式得到 (1+B²)/2 + (1−B²)cos(2ω<sub>d</sub>t)/2 + B sin(2ω<sub>d</sub>t)。求均值时取 a = λ、b = ω<sub>d</sub>，求均方值时取 a = 2λ、b = 0 或 2ω<sub>d</sub>，分别代入下方两个原函数。</p>
 <div class="eq">∫ e<sup>−at</sup> cos(bt) dt = e<sup>−at</sup>(b sin bt − a cos bt)/(a²+b²)<br>∫ e<sup>−at</sup> sin(bt) dt = −e<sup>−at</sup>(a sin bt + b cos bt)/(a²+b²)</div>
 <p class="st-check"></p><p>用 |e(t)| ≤ A√(1+B²) exp(−λt)，对包络平方积分并舍去 −μ²，得到 σ² ≤ σ₀² + C exp(−2λs)，其中 C = A²(1+B²)[1−exp(−2λT)]/(2λT)。若阈值 L 高于底噪且 C &gt; 0，取 s ≥ max(0, ln[C/(L²−σ₀²)]/(2λ)) 即足够。这个时间只给保证条件，实际曲线可能更早满足。</p></details>
 <div class="study-note"><b>反例</b>　点“过零就曝光”，开窗瞬间误差很小，整个窗口却仍会超限。反过来，若只用理论最早达标时刻排程，还漏掉了多次机动之间的波动。任务团队在图 16 讨论了保留稳定时间的原因。</div>
 <div class="eng-buttons"><button type="button" class="st-send">把本次抖动代入任务星像</button><a href="#mission-point">查看像元积分 →</a></div>
 <p class="st-sync eng-sub"></p>
 <p>这里只传入同方差的高斯近似，保留任务页的固定偏差。真实残振的落点分布可能有两个峰。<a href="#feedback">查看一般闭环阶跃响应</a>，或<a href="#reliability">对照热与振动的裕度</a>。</p>`,
 [paper,['MIT · 振动与模态叠加','https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/vibration-analysis-by-mode-superposition/']])
 const button=q('.st-send')
 let sigma
 const update=bind((s,T,A,fn,z)=>{
  if(T!==EngineReview.mission.exposure)send({exposure:T})
  const wn=2*PI*fn,a=wn*z/100,w=sqrt(wn*wn-a*a),B=a/w,L=1.27,noise=.12
  const e=t=>A*exp(-a*t)*(cos(w*t)+B*sin(w*t)),env=t=>A*hypot(1,B)*exp(-a*t)
  const C=env(0)**2*(-Math.expm1(-2*a*T))/(2*a*T),upper=t=>sqrt(noise**2+C*exp(-2*a*t))
  function moments(t){
   function integral(d,b,u,v){
    const F=x=>exp(-d*x)*((u*b-v*d)*sin(b*x)-(u*d+v*b)*cos(b*x))/(d*d+b*b)
    return (F(t+T)-F(t))/T
   }
   const mean=A*integral(a,w,1,B),square=A*A*(integral(2*a,0,(1+B*B)/2,0)+integral(2*a,2*w,(1-B*B)/2,B))
   return {mean,square,std:sqrt(max(0,square-mean*mean)+noise**2)}
  }
  const m=moments(s),span=max(1,env(0)*1.05),total=T+45
  sigma=m.std
  const W=axes(ticks(0,total),ticks(-span,span),'机动后时间 / s','光轴误差 / ″')
  wave.innerHTML=`<rect x="${W.X(s)}" y="40" width="${W.X(s+T)-W.X(s)}" height="188" fill="#d8eee6"/>`+W.axes+W.curve(env,blue,1.3,'4 4')+W.curve(t=>-env(t),blue,1.3,'4 4')+W.curve(e,teal,1.7,'',0,total,1600)+dot(W.X(s),W.Y(e(s)),rust)
  const D=axes([0,10,20,30,40,45],ticks(0,max(1.6,upper(0)*1.04)),'等待时间 / s','曝光内标准差 / ″')
  scan.innerHTML=D.axes+line(D.X(0),D.Y(L),D.X(45),D.Y(L),rust,2)+D.curve(upper,blue,2,'5 4')+D.curve(x=>moments(x).std)+dot(D.X(s),D.Y(sigma),teal)
  readouts([['开窗瞬间',f(e(s),3)+'″'],['窗口均值',f(m.mean,4)+'″'],['去均值后 RMS',f(sigma,4)+'″'],['折算像元',f(sigma/6.2,4)+' 格']])
  say('st-first','本次 λ = '+f(a,4)+' s⁻¹，ωd = '+f(w,4)+' rad/s。包络每 '+f(1/a)+' s 缩小到原来的 1/e。等 '+f(s,1)+' s 时包络为 '+f(env(s),3)+'″。')
  say('st-calc','本次 σ = √['+f(m.square,6)+' − ('+f(m.mean,5)+')² + 0.12²] = '+f(sigma,4)+'″。')
  const safe=C>0?max(0,Math.log(C/(L*L-noise**2))/(2*a)):0
  say('st-bound','用包络反算，等到 '+f(Math.ceil(safe*10)/10,1)+' s 可保证本模型不超限。当前窗口'+(sigma>L?'超过':'满足')+'比较线，保守上界为 '+f(upper(s),3)+'″。')
  const approx=n=>sqrt(seq(n,i=>(e(s+T*(i+.5)/n)-m.mean)**2).reduce((u,v)=>u+v,0)/n+noise**2)
  say('st-check','以解析均值为中心，改用 1024、2048 个中点积分，标准差与解析结果相差 '+abs(approx(1024)-sigma).toExponential(2)+'″ 和 '+abs(approx(2048)-sigma).toExponential(2)+'″。')
  button.disabled=sigma>4
  say('st-sync','任务星像当前使用 '+f(EngineReview.mission.jitter,2)+'″。'+(sigma>4?'本次超出星像滑条 4″ 上限，不能直接代入。':'按下按钮后以 0.01″ 为步长写入。等待时间只用于本页，任务排程仍采用 19.7 s。'))
  report('settling',{value:sigma,limit:L})
 })
 button.onclick=()=>send({jitter:+f(sigma,2)})
 link(({exposure})=>{q('input[aria-label^="曝光 T"]').value=exposure;update()})
})()
