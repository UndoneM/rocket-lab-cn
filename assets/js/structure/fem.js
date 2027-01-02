(()=>{
 const {fix:f,plot,range,presets,teal,blue,rust,ink,line,dot,label:L,path,seq,chart}=HandbookStudy
 const L0=400,E=70000,A0=200,count=4
 // Linear two-node elements. Apply the fixed end before solving the tridiagonal system.
 function solve(n,r,P){
  const h=L0/n,area=x=>A0*(1+(r-1)*x)
  const k=seq(n,i=>E*area((i+.5)/n)/h)
  const d=seq(n,i=>k[i]+(k[i+1]||0)),rhs=seq(n,i=>i===n-1?P:0)
  for(let i=1;i<n;i++){
   const s=-k[i]/d[i-1]
   d[i]+=s*k[i];rhs[i]-=s*rhs[i-1]
  }
  const u=[0]
  for(let i=n-1;i>=0;i--)u[i+1]=(rhs[i]+(i<n-1?k[i+1]*u[i+2]:0))/d[i]
  const reaction=-k[0]*u[1],stress=k.map((ki,i)=>E*(u[i+1]-u[i])/h)
  return {k,u,reaction,stress}
 }
 const card=BurnCase.mount('design','fem','B2　有限元与解析解','支架划成两段，能信小数点后几位？',`
 <p>从<a href="#shell">筒段顶部</a>再取出一根假想支杆。四根相同的平行杆对称支承一块刚性平台，望远镜重心在中心。记总压力为 N，每根杆承担的压力大小 P = N/4。沿杆向右取正，左端固定，右端受压。先算静态缩短量，再把四根杆的合成刚度交给<a href="#ringdown">关机振动</a>。</p>
 <div class="study-grid"><figure>${plot('变截面支杆、节点与各单元轴向压应力阶梯',276)}
 <figcaption>纵向宽度表示截面积，节点沿长度均分。下图青色阶梯取单元常应力，橙线为截面平衡给出的连续解。图中压应力按绝对值绘制，面积越小，压应力越大。</figcaption></figure>
 <div>${range('末端与根部的面积比 r',.2,2,.4,.1,'',1)+range('轴杆单元数 n',1,32,2)}
 ${presets([['一根等截面杆','1,1'],['变截面 · 两段','0.4,2'],['细端更薄','0.2,2'],['加密至 16 段','0.2,16']])}
 <small>每杆长 L = 400 mm，根部 A₀ = 200 mm²，A(x) = A₀[1 + (r−1)x/L]。弹性模量 E = 70,000 MPa。采用小变形假设，忽略杆件自重、惯性和弯曲。</small></div></div>
 <div class="study-metrics"></div>
 <h5>一　从单元伸长到两端节点力</h5>
 <p>先把节点之间的位移连成直线。单元内局部坐标 s 从 0 走到 ℓ，截面可以变化，位移斜率却只有一个。对整个单元积分应变能，再对节点位移求导，便得到维持这段变形所需的一对反向力。</p>
 <div class="eq">u(s) = (1 − s/ℓ)uᵢ + (s/ℓ)uⱼ　→　ε = (uⱼ − uᵢ)/ℓ<br>Uₑ = ½ ∫₀<sup>ℓ</sup> EA(s)ε² ds = ½ (EĀₑ/ℓ)(uⱼ − uᵢ)²<br>kₑ = EĀₑ/ℓ　　{fᵢ, fⱼ} = kₑ {uᵢ − uⱼ, uⱼ − uᵢ}</div>
 <p class="fe-local"></p>
 <h5>二　把相邻单元的力加在同一节点上</h5>
 <div class="study-grid"><figure>${plot('三节点两单元装配，固定端的反力与节点位移',230)}<figcaption>这幅图固定用两单元手算，面积比和载荷跟随上方工况。蓝色是固定端反力，橙色是外载。图中负位移表示节点向左移动。杆件是否受压取决于右端相对左端的位移。</figcaption></figure>
 <div><p>单元 1 和 2 共用节点 1。中间节点没有外力，左右两段的端力之和应为零。施加 u₀ = 0 后，剩下两个未知量。</p>
 <div class="eq">(k₁+k₂)u₁ − k₂u₂ = 0<br>−k₂u₁ + k₂u₂ = −P<br>u₁ = −P/k₁　　u₂ = u₁ − P/k₂</div>
 <p class="fe-hand"></p></div></div>
 <details><summary>查看当前网格的组装矩阵与每段结果</summary>
 <p>下表用三条对角线存储矩阵。首行给定位移，反力在求解后回代。每一行对应节点 i，列中的左、主、右元素分别乘 uᵢ₋₁、uᵢ、uᵢ₊₁。刚度以 kN/mm 计，位移以 μm 计，两者相乘恰好是 N。</p>
 <div class="scroll-table"><table class="bc-matrix"><caption>整体平衡方程 K u = f</caption><thead><tr><th>节点</th><th>左</th><th>主</th><th>右</th><th>力 / N</th><th>位移 / μm</th></tr></thead><tbody class="fe-matrix"></tbody></table></div>
 <div class="scroll-table"><table><caption>单元平均面积、应力与内力复核（拉为正、压为负）</caption><thead><tr><th>单元</th><th>mm²</th><th>MPa</th><th>轴力 N</th></tr></thead><tbody class="fe-segments"></tbody></table></div>
 <p class="fe-balance"></p></details>
 <p class="study-note"><b>反例　忘掉固定端。</b>　给所有节点位移加同一个常量，任何单元都不会伸长。刚度矩阵的每行之和为零，刚体平移没有恢复力。只有一个外力时甚至无法静力平衡。继续加密网格也补不上丢失的支承。</p>
 <h5>三　用积分解核对位移，再单独核对峰值应力</h5>
 <div class="study-grid"><figure>${plot('网格从一到三十二单元时位移低估和峰值压应力低估的百分比')}
 <figcaption>横轴每格将单元数翻倍。青线是端部缩短量的相对误差，橙线是单元应力峰值的相对误差。圆点对应所选网格。等截面时两条线都应归零。</figcaption></figure>
 <div><p>杆内轴力处处相同，局部应变大小为 P/[EA(x)]。把每一小段的缩短量累加，就得到独立的解析解。</p>
 <div class="eq">δ = ∫₀<sup>L</sup> P/[EA(x)] dx<br>= PL/(EA₀) · ln(r)/(r − 1)<br>r → 1 时，δ → PL/(EA₀)</div>
 <p class="fe-compare"></p></div></div>
 <p class="study-note"><b>反例　整体位移已接近，细端应力也准确吗？</b>　<span class="fe-counter"></span>应变来自位移的导数。每段直线只有一个斜率，正好会抹平端部快速变化的应力。</p>
 <div class="bc-step"><b>传给下一页的是等效刚度</b><p class="fe-stiff"></p></div>
 <details><summary>怎样把一维的复核方法带回壳体与连接件？</summary>
 <p>先画自由体，检查所有外力、反力与力矩。再做网格收敛，分别跟踪整体位移、截面合力和关注区域的应力。点力、尖角或完全固定边缘可能产生奇异应力，节点峰值可以随网格加密持续增加。此时应复核真实接触面积、圆角和约束刚度。</p>
 <p>最后用实测几何、材料和边界对照试验。这里四根杆只有轴向自由度，无法判断支架的弯曲、屈曲、接触分离或螺栓预紧。若重心偏置或几根杆刚度不同，四等分载荷的前提就需要重新检查。</p></details>`,
 [['MIT 2.092 · 虚功、有限元列式与求解，第 4 至 7 讲','https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/pages/lecture-notes/'],['MIT · 材料力学与有限元','https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/pages/modules/']])
 const {q,el,readouts}=card,[rod,pair,graph]=el.querySelectorAll('svg')
 const row=items=>'<tr>'+items.map(v=>'<td>'+v+'</td>').join('')+'</tr>'
 BurnCase.bind(card,({N},r,n)=>{
  const P=N/count,result=solve(n,r,-P),{k,u,reaction,stress}=result,hand=solve(2,r,-P)
  const exact=P*L0/E/A0*(r===1?1:Math.log(r)/(r-1)),peak=P/(A0*Math.min(r,1))
  const error=(m,delta=exact,sigma=peak)=>[Math.max(0,100*(1+m.u.at(-1)/delta)),Math.max(0,100*(1+Math.min(...m.stress)/sigma))]
  const [du,ds]=error(result),K=count*E*A0/L0*(r===1?1:(r-1)/Math.log(r))
  readouts([['每杆受压',f(P,2)+' N'],['有限元缩短量',f(-u[n]*1000,3)+' μm'],['解析缩短量',f(exact*1000,3)+' μm'],['峰值应力低估',f(ds,2)+' %']])
  const X=x=>50+339*x,Y=s=>231-92*s/peak,H=x=>23*(1+(r-1)*x)
  rod.innerHTML=L(12,23,'根部固定','start')+L(423,23,'外载 '+f(P,1)+' N','end',rust)+
   line(50,33,50,123,ink,5)+seq(7,i=>line(38,45+i*13,50,33+i*13,ink)).join('')+
   `<path fill="#d5edea" stroke="${teal}" stroke-width="2" d="M50 ${80-H(0)}L389 ${80-H(1)}V${80+H(1)}L50 ${80+H(0)}Z"/>`+
   line(424,80,392,80,rust,3)+path([[402,73],[392,80],[402,87]],rust)+
   seq(n+1,i=>line(X(i/n),80-H(i/n),X(i/n),80+H(i/n),teal,1)+dot(X(i/n),80,ink,3)).join('')+
   line(50,231,389,231)+line(50,139,50,231)+L(43,145,f(peak,1),'end',ink,14)+L(43,235,'0','end')+
   path(stress.flatMap((s,i)=>[[X(i/n),Y(-s)],[X((i+1)/n),Y(-s)]]),teal,3.2)+
   path(seq(161,i=>[X(i/160),Y(P/(A0*(1+(r-1)*i/160)))]),rust,2,'5 3')+
   L(50,255,'0')+L(222,255,'沿杆位置 / mm')+L(389,255,'400')+L(56,135,'压应力 / MPa','start',ink,14)
  q('.fe-local').textContent=`单杆压力 P = ${f(N,2)} ÷ 4 ≈ ${f(P,2)} N。第一个单元长 ${f(L0/n,3)} mm，线性面积取两端均值 ${f(k[0]*L0/n/E,3)} mm²。其刚度为 ${f(k[0]/1000,3)} kN/mm。`
  pair.innerHTML=line(65,48,65,115,ink,5)+line(65,80,220,80,teal,12)+line(220,80,375,80,blue,12)+
   line(12,80,55,80,blue,3)+path([[46,74],[55,80],[46,86]],blue)+line(425,80,385,80,rust,3)+path([[395,74],[385,80],[395,86]],rust)+
   L(20,62,'R','start',blue)+L(420,62,'P','end',rust)+L(142,60,'k₁')+L(297,60,'k₂')+
   [65,220,375].map((x,i)=>dot(x,80,ink,6)+L(x,132,'节点 '+i)+L(x,162,f(hand.u[i]*1000,3),'middle',teal)).join('')+
   L(220,201,'两单元位移 / μm')
  q('.fe-hand').textContent=`k₁ = ${f(hand.k[0]/1000,2)}，k₂ = ${f(hand.k[1]/1000,2)} kN/mm。先算出 u₁ = ${f(1000*hand.u[1],3)} μm，再减去 ${f(1000*P/hand.k[1],3)} μm 得 u₂。固定端反力 −k₁u₁ = ${f(hand.reaction,2)} N。`
  q('.fe-matrix').innerHTML=u.map((v,i)=>row([i,i?f(-k[i-1]/1000,1):'—',f(((k[i-1]||0)+(k[i]||0))/1000,1),i<n?f(-k[i]/1000,1):'—',i===n?f(-P,1):i?'0':f(reaction,1),f(v*1e3,2)])).join('')
  q('.fe-segments').innerHTML=stress.map((s,i)=>row([i+1,f(k[i]*L0/n/E,2),f(s,3),f(k[i]*(u[i+1]-u[i]),2)])).join('')
  q('.fe-balance').textContent=`向右为正。计算保留未舍入值，端部反力与外力之和为 ${f(reaction-P,7)} N。内部节点两侧的单元力成对抵消。`
  const high=Math.max(5,Math.ceil(Math.max(...error(solve(1,r,-P)))/4)*4)
  const a=chart([0,1,2,3,4,5],seq(5,i=>high*i/4),'单元数 n','相对误差 / %',x=>2**x,x=>String(+f(x,2)))
  const series=seq(32,i=>error(solve(i+1,r,-P)))
  graph.innerHTML=a.axes+[teal,rust].map((c,j)=>path(series.map((e,i)=>[a.X(Math.log2(i+1)),a.Y(e[j])]),c,2.5,j?'5 4':'')+dot(a.X(Math.log2(n)),a.Y(series[n-1][j]),c,j?4:6)).join('')
  q('.fe-compare').textContent=`取 r = ${f(r,1)}，积分得到 ${f(exact*1e3,3)} μm。划分 ${n} 段后，位移低估 ${f(du,4)}%，峰值应力从解析解 ${f(peak,3)} MPa 变成 ${f(-Math.min(...stress),3)} MPa。`
  const reference=P*L0/(E*A0)*Math.log(.2)/(-.8),ex=error(solve(8,.2,-P),reference,P/(A0*.2))
  q('.fe-counter').textContent=`固定 r = 0.2，用八个单元。解析缩短量为 ${f(reference*1000,2)} μm，有限元只低估 ${f(ex[0])}%，但峰值应力低估 ${f(ex[1])}%。`
  q('.fe-stiff').textContent=`四根杆并联，按解析位移求合成刚度 K = N/δ = ${f(K/1000,3)} kN/mm。下一页使用此值。改变截面积比会改变固有频率，仅加密网格不会。`
  if(+el.dataset.stiffness!==K){
   el.dataset.stiffness=K
   el.dispatchEvent(new Event('supportchange'))
  }
 })
})()
