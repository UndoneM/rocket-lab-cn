(()=>{
 const {fix:f,label:L,teal,rust,ink,blue,chart,line,dot,path,seq}=HandbookStudy
 const {fields,choices,fig,study,row,paper}=GroundBook
 const {integrate,mu}=PassModel
 const {sin,cos,PI,sqrt,abs,log10,log2}=Math
 const {set,charts:[plane,errors,order],q,update,readouts}=study('elements','propagate','数值轨道力学','轨道画成了圆，卫星就一定在正确的位置吗？',`
 <p>用 SPHEREx 的轨道半长轴构造一条理想圆轨道，在轨道面内跟踪卫星。先给出一条有精确解的参考轨道，再让计算机只凭初始位置、初始速度和引力向前走。沿同一圆周落后一点，半径仍然正确，过站时间却会错。</p>
 <div class="study-grid"><figure class="op-night">${HandbookStudy.plot('圆轨道精确解与逐步积分的轨道，以及当前时刻径向和切向误差',324)}
 <figcaption>虚线为精确圆，金色是二阶中点法，青色是四阶龙格–库塔法。三个标记取同一时刻，按真实比例画。曲线重合时看下面的误差图。</figcaption></figure>
 <div>${fields('a','level','turns','position')}
 ${choices([['一圈 24 步',{level:0,turns:1,position:100}],['一圈 96 步',{level:2,turns:1,position:100}],['连续五圈',{turns:5,position:100}],['恢复参考轨道',{a:7037.4,turns:1,level:2,position:100}]])}
 <small>半长轴与<a href="#mission-orbit">任务轨道</a>双向联动。其余三项只影响数值试验。取 e = 0，忽略扁率、阻力和其他天体引力。此处与后续过境图统一用赤道半径 6,378.137 km 画地球。前面的霍曼图采用平均半径 6,371 km。同一地心距离下，前者显示的离地高度会低 7.137 km。</small></div></div>
 <div class="study-metrics"></div>
 <h5>一　把一条二阶运动方程改写成四个斜率</h5>
 <p>在轨道平面中令 q = (x, y, vₓ, vᵧ)，长度用 km，时间用 s。引力加速度的大小是 μ/r²，乘指向地心的单位向量得到两个加速度分量。给定 x = a、y = 0、vₓ = 0，要让向心加速度刚好由引力提供，便有 vᵧ = √(μ/a)。这里每圈分成 N 步，h 专指积分时间步长，单位为秒。</p>
 <div class="eq">q′ = F(q) = (vₓ, vᵧ, −μx/r³, −μy/r³)<br>r² = x² + y²，n² = μ/a³，h = 2π/(nN)<br>精确位置 = a(cos nt, sin nt)</div>
 <p class="op-initial"></p>
 <div class="study-grid">${fig('两种积分方法在相同时刻的位置误差','横轴按圈数显示，纵轴取十进对数。橙色为中点法，青色为四阶法。低于 1 微米的误差和零误差都放在图底。圆点标记离所选时刻最近的时间步。')}
 <div><h5>二　同样一步，两种走法</h5>
 <p>中点法先用起点斜率试走半步，再用半程斜率走完全程。四阶法在中间再估一次，最后还看一下步末的斜率。每次试走都要把位置和速度一起更新。</p>
 <div class="eq">k₁ = F(q)，k₂ = F(q + hk₁/2)<br>中点法　q⁺ = q + hk₂<br>k₃ = F(q + hk₂/2)，k₄ = F(q + hk₃)<br>四阶法　q⁺ = q + h(k₁+2k₂+2k₃+k₄)/6</div>
 <p class="op-first"></p></div></div>
 <details><summary>复算第一步的四组斜率与截断误差</summary>
 <p>四行都从同一个步首 q 出发。前两列是速度，单位 km/s，后两列是加速度，单位 m/s²，代入公式前要把加速度除以 1,000。</p>
 <div class="op-table"><table><thead><tr><th>下标</th><th>x′</th><th>y′</th><th>vₓ′</th><th>vᵧ′</th></tr></thead><tbody class="op-stages"></tbody></table></div>
 <p class="op-hand"></p>
 <p>为何中点法叫二阶？精确一步展开为 q + hF + h²F′F/2 + O(h³)，其中 F′ 是状态雅可比矩阵。把 F(q + hF/2) 展开到一阶再乘 h，前面三项正好相同。单步遗漏 O(h³)，在光滑且稳定的有限时段内累计约 1/h 步，整体误差为 O(h²)。经典四阶法匹配到四次项，整体为 O(h⁴)。</p></details>
 <h5>三　用步长减半检验阶数，再用能量做另一项核对</h5>
 <div class="study-grid">${fig('步数加倍，末端位置误差按对数坐标缩小','横轴每格把每圈步数翻倍。蓝色虚线从当前四阶误差出发，按每次缩小 16 倍作参考。橙色和青色分别为中点法与四阶法的实际结果。')}
 <div><div class="eq">E(h) = ‖r数值 − r精确‖<br>p ≈ log₂[E(h) / E(h/2)]<br>ε = ‖v‖²/2 − μ/r，ε₀ = −μ/(2a)</div>
 <p class="op-order"></p><p class="op-energy"></p></div></div>
 <div class="op-table"><table><caption>同一终点的误差，用未舍入坐标求差</caption><thead><tr><th>步/圈</th><th>h / s</th><th>中点 / m</th><th>四阶 / m</th></tr></thead><tbody class="op-levels"></tbody></table></div>
 <p class="study-note"><b>反例　能量完全正确，位置仍能错。</b>　<span class="op-shift"></span>下一节用解析解计算可见窗口，避免把离散误差带进几何模型。实际定轨还需要统一时间、参考系、力模型和观测数据。</p>`,
 [paper,['JPL NAIF · 二体状态传播','https://naif.jpl.nasa.gov/pub/naif/toolkit_docs/C/cspice/prop2b_c.html'],['Driscoll 与 Braun · 龙格–库塔法','https://fncbook.com/rk/']])
 const fmt=v=>abs(v)<1e-8?'0':abs(v)>=1e6||abs(v)<.01?v.toExponential(3):abs(v)>=10000?f(v,1):f(v,3)
 let cache,solutions
 update(['a','turns','position','level'],({a,turns,level,position},O)=>{
  const N=24*2**level,key=[a,turns,level].join()
  if(key!==cache){
   cache=key
   solutions=seq(3,j=>[2,4].map(k=>integrate(a,N*2**j,turns,k)))
  }
  const [mid,rk]=solutions[0],j=Math.round(position*turns*N/100),M=mid.data[j],Q=rk.data[j]
  const X=x=>220+x*115/a,Y=y=>153-y*115/a
  const mint='#66e7d8',gold='#ffc36e',white='#edf7fb'
  const trail=(sol,color)=>path(sol.data.slice(0,j+1).map(p=>[X(p.x),Y(p.y)]),color,2.2)
  plane.innerHTML=`<circle cx="220" cy="153" r="115" stroke="#d2e4ef" fill="none" stroke-width="1.6" stroke-dasharray="4 3"/>
   <circle cx="220" cy="153" r="${115*PassModel.R/a}" fill="#174969" stroke="#2e6f88"/>`+
   line(220,153,X(a*cos(Q.u)),Y(a*sin(Q.u)),'#a7c6d9',1,'4 3')+trail(mid,gold)+trail(rk,mint)+dot(X(a*cos(Q.u)),Y(a*sin(Q.u)),white,8,ink)+dot(X(M.x),Y(M.y),gold,6,ink)+dot(X(Q.x),Y(Q.y),mint,4,ink)+
   L(16,23,'积分时刻　'+f(j*rk.h/60,2)+' min','start',white)+L(422,23,'第 '+j+' 步','end',white)+
   L(220,143,'四阶位置误差','middle',white)+L(220,169,fmt(Q.error*1000)+' m','middle',mint,17)+
   L(18,306,'● 中点法','start',gold)+L(218,306,'● 四阶法','middle',mint)+L(422,306,'○ 精确解','end',white)
  readouts([['中点法位置误差',fmt(M.error*1000)+' m'],['四阶法位置误差',fmt(Q.error*1000)+' m'],['四阶径向分量',fmt(Q.radial*1000)+' m'],['四阶沿轨分量',fmt(Q.tangent*1000)+' m']])
  set('initial',`取 μ = 398600.44 km³/s²，a = ${f(a,1)} km，起始速度 ${f(a*O.n,6)} km/s。周期 ${f(O.T,3)} s 除以 ${N}，每步长 ${f(rk.h,4)} s。误差沿地心到精确位置的方向投影为径向分量，沿速度方向投影为沿轨分量。`)
  const logm=v=>log10(Math.max(1e-6,1000*v))
  const top=Math.max(2,Math.ceil(Math.max(...mid.data.map(v=>logm(v.error)),...rk.data.map(v=>logm(v.error)))))
  const axis=chart(seq(5,j=>j*turns/4),seq(6,j=>-6+(top+6)*j/5),'自起点经过的圈数','log₁₀(位置误差 / m)',String,y=>String(+f(y,1)))
  errors.innerHTML=axis.axes+[[mid,rust],[rk,teal]].map(([sol,c])=>path(sol.data.map(v=>[axis.X(v.j/N),axis.Y(logm(v.error))]),c,2.2)+dot(axis.X(j/N),axis.Y(logm(sol.data[j].error)),c)).join('')
  set('first',`第一步起点的 x 加速度为 −μ/a² = ${f(1000*rk.first[0][2],5)} m/s²。半步后用它估计 vₓ ≈ ${f(rk.first[1][0],6)} km/s。中点法直接用这个速度更新 x，得到 ${f(mid.data[1].x,5)} km。`)
  q('.op-stages').innerHTML=rk.first.map((v,i)=>row([i+1,...v.map((u,j)=>f(u*(j<2?1:1000),4))])).join('')
  set('hand',`第一步的 x 位移为 ${f(rk.h,4)} × [${rk.first.map((v,i)=>'('+f((i===0||i===3?1:2)*v[0],6)+')').join(' + ')}] / 6 ≈ ${f(rk.data[1].x-a,6)} km。注意中间两项已各乘 2。`)
  const values=solutions.map(pair=>pair.map(sol=>logm(sol.last.error)))
  const ref=values.map((v,j)=>values[0][1]-j*log10(16)),lo=Math.floor(Math.min(...values.flat(),...ref)),hi=Math.ceil(Math.max(...values.flat()))
  const b=chart([0,1,2],seq(5,j=>lo+(hi-lo)*j/4),'每圈步数','log₁₀(末端误差 / m)',j=>N*2**j,y=>String(+f(y,2)))
  order.innerHTML=b.axes+path(ref.map((v,j)=>[b.X(j),b.Y(v)]),blue,5,'4 5')+[rust,teal].map((c,i)=>{
   const points=values.map((v,j)=>[b.X(j),b.Y(v[i])])
   return path(points,c)+points.map(p=>dot(...p,c)).join('')
  }).join('')
  const p=(j,k)=>log2(solutions[j][k].last.error/solutions[j+1][k].last.error)
  set('order',`取终点 ${turns} 圈。第一次减半，中点法 p ≈ ${f(p(0,0))}，四阶法 p ≈ ${f(p(0,1))}。再减半，分别为 ${f(p(1,0))} 和 ${f(p(1,1))}。有限步长、误差抵消和浮点舍入都会影响实测阶数。`)
  set('energy',`当前查看的第 ${j} 步，四阶法的比机械能相对变化 (ε−ε₀)/|ε₀| = ${Q.dE.toExponential(3)}。沿轨误差的一阶等效时间差为 ${fmt(Q.tangent/(O.n*a)*1000)} ms。`)
  q('.op-levels').innerHTML=solutions.map(([m,r],i)=>row([N*2**i,f(m.h,3),fmt(1000*m.last.error),fmt(1000*r.last.error)])).join('')
  set('shift',`让精确轨道整体超前 1 s，而半径和速率保持不变。能量差是零，两位置的弦长却有 2a sin(n × 1 s / 2) ≈ ${f(2*a*sin(O.n/2),3)} km。`)
 })
})()
