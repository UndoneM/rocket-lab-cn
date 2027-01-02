(()=>{
 const {mount,plot,range,presets,teal,ink,rust,fix,label,line,dot,seq,chart}=HandbookStudy
 const {q,el,bind,readouts}=mount('flex','spectrum','06　公开数据复算　/　猎鹰 9 号与重型猎鹰','《Falcon User’s Guide》里的 5.13 g，装在支架上的仪器也会读到吗？',`
 <p>设想把加速度计分别装在载荷适配器和相机底座。两者只隔着一副支架，读数却可能差几倍。先从 SpaceX《Falcon User’s Guide》表 5-10 的七个频谱点复算<b>接口的均方根加速度</b>，再用一个虚拟支架推算第二只加速度计的读数。</p>
 <p><b>先找测点。</b> 原表给出载荷连接结构（PAF）顶部的最大预示随机振动环境，即基于飞行数据估计的振动输入包络。P95/50 指以 50% 的置信水平估计第 95 百分位。原表包络多个飞行事件，各轴采用同一谱。在 20–100 Hz，主要看整箭运动与模态。100–600 Hz 主要受气动声激励影响。600–2,000 Hz 还要看二级真空梅林发动机振动沿结构的传递。下图按单轴计算，尚未计入任务专用转接结构。这个包络不能当作某秒的实测加速度。</p>
 <div class="study-grid">
 <figure>${plot('双对数坐标下的接口加速度谱和单自由度设备响应谱')}
 <figcaption>青色折线为公开的接口谱，圆点为表中数值。橙线为假设设备的绝对加速度响应谱，竖虚线是支架固有频率。两轴均为对数刻度，不能用图面面积估算均方值。</figcaption></figure>
 <div>${range('设备支架固有频率 fₙ',100,1800,850,10,' Hz')}${range('支架阻尼比 ζ',2,30,5,1,'%')}${range('累积积分上限',20,2000,2000,5,' Hz')}
 ${presets([['落在谱峰','850,5,2000'],['只增阻尼','850,20,2000'],['降低固有频率','250,5,2000'],['截到 925 Hz','850,5,925']])}
 <small>固有频率与阻尼完全是假设值。积分上限只改变下面的累计读数，保留全谱作参照。1 g 在此为 9.80665 m/s²。</small></div></div>
 <div class="study-metrics"></div>
 <div class="study-grid"><figure>${plot('随积分上限增长的接口及设备累计均方值占比')}
 <figcaption>按各自全频段均方值归一化。青线为接口，橙线为设备。横轴改用线性频率，越陡的地方，每赫兹贡献的份额越大。</figcaption></figure><div><h5>先看频宽，再看共振</h5><p>800 至 925 Hz 的平台最高，但宽度只有 125 Hz，贡献 3.75 g²。925 至 2,000 Hz 的下降段跨越 1,075 Hz，贡献约 14.94 g²。即使谱线在下降，这一段仍占接口总均方值的一半以上。</p><p class="study-note"></p></div></div>
 <details open><summary>复算原表　为什么把七个点用直线连接会得到 5.58 g？</summary>
 <p>随机加速度的单边功率谱密度 S(f) 用 g²/Hz 表示。一个很窄的频带贡献 S(f) df，单位为 g²。先把各段均方值相加，再开一次平方根。不同频带的傅里叶分量彼此正交，合成均方值时交叉项为零。若两个频带各贡献 1 g²，总均方根是 √2 g，直接相加会高估到 2 g。</p>
 <div class="eq">a<sub>rms</sub> = √[∫ S(f) df]<br>k = ln(S₂/S₁) / ln(f₂/f₁)，S(f) = S₁(f/f₁)<sup>k</sup><br>J = ∫<sub>f₁</sub><sup>f₂</sup> S(f) df = (f₂S₂ − f₁S₁)/(k + 1)</div>
 <p>这里采用双对数图上线性插值，即各段为幂函数。当 k = −1，用极限 J = f₁S₁ ln(f₂/f₁)。表中各段按完整频段计算，便于和原始数据逐行核对。</p>
 <div class="scroll-table"><table><caption>原始谱点与分段积分　20–2,000 Hz</caption><thead><tr><th>区间 / Hz</th><th>两端谱密度 / (g²/Hz)</th><th>指数 k</th><th>均方值 / g²</th></tr></thead><tbody></tbody></table></div>
 <p class="spec-check"></p></details>
 <details><summary>推导设备响应　为什么谱密度要乘传递函数模的平方？</summary>
 <p>设基座绝对位移为 y，设备绝对位移为 x。弹簧和阻尼器感受相对运动，惯性项取绝对加速度。忽略设备对基座的反作用，令刚度为 K，阻尼系数为 c，质量为 m。</p>
 <div class="eq">m ẍ + c(ẋ − ẏ) + K(x − y) = 0<br>(K − mω² + iωc)X = (K + iωc)Y<br>r = f/fₙ，fₙ = √(K/m)/(2π)，ζ = c/(2√(Km))</div>
 <p>代入谐波 x = Xe<sup>iωt</sup>、y = Ye<sup>iωt</sup>。两个位移分别乘 −ω² 就是加速度，因子相消。得绝对加速度传递率 H = X/Y。若窄带振幅放大两倍，该带均方值放大四倍，因而输出谱按 |H|² 缩放。</p>
 <div class="eq">|H|² = [1 + (2ζr)²] / [(1 − r²)² + (2ζr)²]<br>S<sub>设备</sub>(f) = |H(f)|² S<sub>接口</sub>(f)</div>
 <p>r 很小时设备跟随基座。r = 1 时 |H|² = 1 + 1/(4ζ²)，小阻尼会形成尖峰。用分母减去分子，得到 r²(r²−2)。两者相等时，传递率恰好为 1。因此 r &gt; √2 时传递率小于 1。增大阻尼能压低共振峰，却也会在高频段传递更多振动。</p>
 <p class="spec-convergence"></p>
 <p>输入包络由多个事件合成，响应计算把它当作平稳单轴输入。真实结构有多个振型、设备与基座耦合、声激励和不同安装方向。要评估相机支架焊缝，还需从加速度得到局部应力及持续时间，再做<a href="#fatigue">疲劳分析</a>。这张表不能直接给出试验合格结论或可复飞次数。</p></details>`,
 [['SpaceX · Falcon User’s Guide · 表 5-10','https://www.spacex.com/assets/media/falcon-users-guide-2025-05-09.pdf#page=50']])
 const data=[[20,.0044],[100,.0044],[300,.01],[700,.01],[800,.03],[925,.03],[2000,.00644]]
 const L=Math.log10
 const segments=data.slice(1).map(([b,w],i)=>{
  const [a,v]=data[i],k=Math.log(w/v)/Math.log(b/a)
  const S=f=>v*(f/a)**k,J=f=>k===-1?a*v*Math.log(f/a):(f*S(f)-a*v)/(k+1)
  return {a,b,v,w,k,S,J}
 })
 const total=segments.reduce((s,h)=>s+h.J(h.b),0)
 const trap=segments.reduce((s,h)=>s+(h.b-h.a)*(h.v+h.w)/2,0)
 q('tbody').innerHTML=segments.map(({a,b,v,w,k,J})=>'<tr><td>'+a+'–'+b+'</td><td>'+v+' → '+w+'</td><td>'+fix(k,3)+'</td><td>'+fix(J(b),4)+'</td></tr>').join('')
 q('.spec-check').textContent='相加得到 '+fix(total,5)+' g²，开方为 '+fix(Math.sqrt(total),4)+' g，与原表的 5.13 g 相符。若改成普通线性坐标上的分段直线，梯形积分得到 '+fix(trap,4)+' g²，开方为 '+fix(Math.sqrt(trap),2)+' g。两次计算使用相同的七个点，差别来自点与点之间采用的函数。'
 const spectrum=f=>segments.find(h=>f<=h.b+.000001).S(f)
 const graph=chart([20,50,100,200,500,1000,2000].map(L),[-8,-6,-4,-2,0,2],'频率 f / Hz','加速度谱密度 / (g²/Hz)',x=>String(Math.round(10**x)),x=>['10⁻⁸','10⁻⁶','10⁻⁴','10⁻²','1','10²'][(x+8)/2])
 const acc=chart([0,500,1000,1500,2000],[0,25,50,75,100],'积分上限 / Hz','累计均方值 / %')
 const plots=el.querySelectorAll('svg')
 bind((freq,damp,cut)=>{
  const H2=f=>{const r=f/freq,t=(2*damp/100*r)**2;return (1+t)/((1-r*r)**2+t)}
  const response=f=>H2(f)*spectrum(f)
  function integrate(step){
   const a=[0]
   for(let f=20;f<2000;f+=step)a.push(a.at(-1)+response(f+step/2)*step)
   return a
  }
  const fine=integrate(.25),coarse=integrate(.5),out=f=>fine[Math.round((f-20)*4)]
  const base=f=>segments.reduce((sum,h)=>sum+(f<=h.a?0:h.J(Math.min(f,h.b))),0)
  const V=base(cut),W=out(cut),max=out(2000)
  const {X,Y,axes,curve}=graph
  plots[0].innerHTML=axes+curve(x=>L(response(10**x)),rust,2.5,'',L(20),L(2000),1100)+
   curve(x=>L(spectrum(10**x)),teal,2.5)+data.map(([f,s])=>dot(X(L(f)),Y(L(s)),teal,3.6)).join('')+line(X(L(freq)),40,X(L(freq)),228,ink,1.2,'5 3')
  plots[1].innerHTML=acc.axes+acc.curve(f=>100*base(f)/total,teal,2.5,'',20,2000,396)+acc.curve(f=>100*out(f)/max,rust,2.5,'',20,2000,396)+line(acc.X(cut),40,acc.X(cut),228,ink,1.2,'4 4')+dot(acc.X(cut),acc.Y(100*V/total),teal)+dot(acc.X(cut),acc.Y(100*W/max),rust)
  readouts([['全频段接口 RMS',fix(Math.sqrt(total),3)+' g'],['全频段设备 RMS',fix(Math.sqrt(max),3)+' g'],['截至 '+cut+' Hz · 接口',fix(Math.sqrt(V),3)+' g'],['截至 '+cut+' Hz · 设备',fix(Math.sqrt(W),3)+' g']])
  q('.study-note').textContent='积分到 '+cut+' Hz，已计入接口均方值的 '+fix(100*V/total,1)+'%，设备均方值的 '+fix(100*W/max,1)+'%。在 '+freq+' Hz，设备的谱密度为接口的 '+fix(H2(freq),2)+' 倍。全频段的均方根之比为 '+fix(Math.sqrt(max/total),2)+'。'
  q('.spec-convergence').textContent='数值复核采用复合中点法。将频率步长从 0.50 Hz 减到 0.25 Hz，设备全频段均方根从 '+fix(Math.sqrt(coarse.at(-1)),6)+' g 变为 '+fix(Math.sqrt(max),6)+' g。步长收敛只能检验积分精度，无法验证假设的阻尼与安装刚度。'
 })
})()
