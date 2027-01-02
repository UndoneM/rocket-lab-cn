(()=>{
 const {mount,plot,range,presets,teal,blue,rust,fix,label,line,dot,chart}=HandbookStudy
 const {q,bind,readouts}=mount('energy','expansion','02　气体动力学　/　临界截面','同样的面积，为什么会算出两个流速？',`
 <p>在猛禽 3 的<a href="#gallery" class="nozzle-model">三维纵剖</a>里，沿钟形喷管从喉部向下看，通道越来越宽。水管变宽时水通常减速，气体却可能加速。关键是<b>每秒通过一平方米的质量</b>等于密度乘速度，气体跑得快了，也可能变得更稀。</p>
 <div class="study-grid">
 <figure>${plot('相同的归一化质量通量与亚声速、超声速两支曲线的交点')}
 <figcaption>横轴 M 是速度与当地声速之比。青线为亚声速支，蓝线为超声速支。橙线是按面积比确定的质量通量。两交点对应不同密度和速度。</figcaption></figure>
 <div>${range('截面积比 A/A*',1,4,2,.01,'',2)}${range('比热比 γ',1.2,1.4,1.4,.01,'',2)}${range('环境压强 pₐ',0,100,50,1,' kPa')}
 ${presets([['喉部','1,1.4,50'],['面积加倍','2,1.4,50'],['低背压','2,1.4,5'],['接近声速','1.01,1.4,50']])}
 <small>取理想气体，总压 p₀ = 500 kPa、总温 T₀ = 300 K、气体常数 R = 287 J/(kg·K)。改变 γ 用于比较定比热模型。这里只比较无量纲流动规律，未使用具体发动机的热化学数据。</small></div></div>
 <div class="study-metrics"></div>
 <div class="scroll-table flow-states"><table><caption>当前截面的等熵候选状态</caption><thead><tr><th>分支</th><th>M</th><th>密度<br>kg/m³</th><th>温度<br>K</th><th>静压<br>kPa</th><th>流速<br>m/s</th></tr></thead><tbody></tbody></table></div>
 <p class="study-note"></p>
 <details open><summary>从总焓守恒推到质量通量的峰值</summary>
 <p>考虑稳态、绝热、无黏、无轴功、无激波的准一维流动。取总状态为气体等熵减速至静止时的状态。由 cₚT₀ = cₚT + v²/2、v = M√(γRT) 和 cₚ = γR/(γ−1)，定义 D = 1 + (γ−1)M²/2，便有</p>
 <div class="eq">T/T₀ = 1/D，p/p₀ = D<sup>−γ/(γ−1)</sup><br>G = ṁ/A = ρv = p₀ √[γ/(RT₀)] · M D<sup>−(γ+1)/[2(γ−1)]</sup></div>
 <p>把 p/(RT) 代入密度便可得到第二行。压强除以速度的量纲是 kg/(m²·s)。固定总压、总温和气体性质，对 G 取对数再求导，常数消去。</p>
 <div class="eq"><math aria-label="质量通量的对数导数"><mfrac><mrow><mi>d</mi><mi>ln</mi><mi>G</mi></mrow><mrow><mi>d</mi><mi>M</mi></mrow></mfrac><mo>=</mo><mfrac><mn>1</mn><mi>M</mi></mfrac><mo>−</mo><mfrac><mrow><mo>(</mo><mi>γ</mi><mo>+</mo><mn>1</mn><mo>)</mo><mi>M</mi></mrow><mrow><mn>2</mn><mi>D</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>1</mn><mo>−</mo><msup><mi>M</mi><mn>2</mn></msup></mrow><mrow><mi>M</mi><mi>D</mi></mrow></mfrac></math></div>
 <p>在正马赫数范围内，分母恒正。导数从正变负，M = 1 时 G 达到峰值 G*。同一条稳态流管各截面的 ṁ 一样，所以 AG = A*G*。图中橙线高度正好是 G/G* = A*/A。固定上游总状态且喉部已壅塞后，继续降低背压，质量流量不再随之增加。</p>
 <p class="flow-example"></p></details>
 <details><summary>双解怎样选择？临界点附近反算为何格外敏感？</summary>
 <p>对于 A/A* &gt; 1，图上两支各自单调。本页在 [0,1] 和 [1,5] 上分别二分求交。两个解是同一面积比的两种可能，实际流场还要满足上下游边界和沿程连续性。喉前常沿亚声速支加速，若能平滑跨声速，喉后便沿超声速支继续加速。未壅塞时，A* 是由质量流量定义的参考面积，可以小于实际最窄截面。</p>
 <p>在 M = 1 处，ln G 的一阶导数为零，二阶导数为 −4/(γ+1)。做二阶展开并取倒数，得到下面的局部关系。</p>
 <div class="eq">A/A* − 1 ≈ 2(M − 1)²/(γ + 1)<br>M ≈ 1 ± √[(γ + 1)(A/A* − 1)/2]</div>
 <p>例如 γ = 1.4、面积比 1.01，近似得 0.890 和 1.110。面积只偏离 1%，马赫数却能偏离约 11%。此时若直接把面积误差按同一百分比传给马赫数，会漏掉峰顶附近的非线性。</p></details>
 <details><summary>从截面压力回到发动机总推力</summary>
 <p>取该截面为出口，沿轴线做一维动量平衡。用单位出口面积表示，F/Aₑ = Gₑvₑ + (pₑ − pₐ)。前一项可改写为 ρₑvₑ² = γpₑMₑ²，二者都是压力单位。选定面积比与比热比后，取超声速支的解（临界面积处取声速解）。拖动环境压强滑块，只改变外界对出口平面的压力，能单独看清压力项的贡献。</p>
 <p>若真实背压使喷管内出现激波，总压就会下降，激波后应当用新的总状态。若发生分离，出口速度也不再均匀。此时仅靠面积比和上述两支等熵解无法预测实际流动，更不能直接把冷空气算例换算为猛禽或梅林的性能。</p></details>`,
 [['NASA Glenn · 等熵关系式 6–9','https://www.grc.nasa.gov/www/k-12/airplane/isentrop.html'],['NASA Glenn · 壅塞的微分证明','https://www.grc.nasa.gov/www/k-12/airplane/mflchk.html'],['NASA Glenn · 火箭推力','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/rocket-thrust-equation/']])
 q('.nozzle-model').onclick=e=>{
  if(e.ctrlKey||e.metaKey)return
  e.preventDefault()
  if(location.protocol.startsWith('http'))history.pushState(null,'','?model=raptor#gallery')
  else location.hash='gallery'
  document.getElementById('gallery').scrollIntoView()
  const stage=document.getElementById('g-stage')
  const longitudinal=()=>document.querySelector('#gallery [data-axis="z"]').click()
  if(stage.dataset.ready==='raptor'){longitudinal();return}
  const ob=new MutationObserver(()=>{
   if(stage.dataset.ready){ob.disconnect();if(stage.dataset.ready==='raptor')longitudinal()}
  })
  ob.observe(stage,{attributes:true,attributeFilter:['data-ready']})
  setTimeout(()=>ob.disconnect(),20000)
  document.querySelector('#gallery [data-key="raptor"]').click()
 }
 bind((ratio,g,pa)=>{
  const D=m=>1+(g-1)*m*m/2,G=m=>500000*Math.sqrt(g/(287*300))*m*D(m)**(-(g+1)/(2*(g-1)))
  const fn=m=>G(m)/G(1)
  function solve(sup){
   if(ratio===1)return 1
   let a=sup?1:0,b=sup?5:1
   for(let i=0;i<52;i++){
    const m=(a+b)/2
    if((fn(m)>1/ratio)===sup)a=m
    else b=m
   }
   return (a+b)/2
  }
  const lo=solve(false),hi=solve(true),pressure=m=>500*D(m)**(-g/(g-1)),pe=pressure(hi)
  const {axes,X,Y,curve}=chart([0,.5,1,1.5,2,2.5,3,3.5],[0,.25,.5,.75,1],'马赫数 M','相对质量通量 G/G*')
  q('svg').innerHTML=axes+curve(fn,teal,3,'',0,1)+curve(fn,blue,3,'',1,3.5)+line(X(0),Y(1/ratio),X(3.5),Y(1/ratio),rust,1.7,'6 3')+
   [lo,hi].map(m=>line(X(m),Y(1/ratio),X(m),Y(0),rust,1,'4 4')+dot(X(m),Y(1/ratio),rust)).join('')+label(400,23,'A*/A = '+fix(1/ratio,3),'end',rust)
  readouts([['峰值 G* / (kg·m⁻²·s⁻¹)',fix(G(1),1)],['当前 G / (kg·m⁻²·s⁻¹)',fix(G(1)/ratio,1)],['动量项 / 面积',fix(g*pe*hi*hi,2)+' kPa'],['压力项 / 面积',fix(pe-pa,2)+' kPa']])
  q('tbody').innerHTML=(ratio===1?[1]:[lo,hi]).map(m=>'<tr><td>'+(m===1?'声速':m<1?'亚声速':'超声速')+'</td><td>'+fix(m,4)+'</td><td>'+fix(pressure(m)*1000*D(m)/(287*300),3)+'</td><td>'+fix(300/D(m),2)+'</td><td>'+fix(pressure(m),2)+'</td><td>'+fix(m*Math.sqrt(g*287*300/D(m)),2)+'</td></tr>').join('')
  q('.study-note').textContent='若出口取'+(ratio===1?'声速':'超声速')+'解，出口压强为 '+fix(pe,2)+' kPa，'+(pe>pa?'高于环境，射流欠膨胀。':pe<pa?'低于环境，按理想出口状态判断为过膨胀。':'与环境匹配。')+'两项相加得到单位出口面积的理想推力 '+fix(g*pe*hi*hi+pe-pa,2)+' kPa。背压滑块只改压力项，不模拟激波与分离。'
  q('.flow-example').textContent='用当前数值核对，G* ÷ '+fix(ratio,2)+' = '+fix(G(1)/ratio,2)+' kg/(m²·s)。'+(ratio===1?'两支在峰顶合并为同一解。':'把两个马赫数分别代回 G(M)，都应得到这个数。')
 })
})()
