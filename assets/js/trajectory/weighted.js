(()=>{
 const {mount,plot,range,presets,teal,ink,rust,fix,label,line,dot,chart}=HandbookStudy
 const {q,el,bind,readouts}=mount('s2','weighted','03　推进与飞行力学　/　分段比冲','把两段比冲取平均，算出来的速度增量对吗？',`
 <p>把<a href="#pressure-example">发动机推力算例</a>接到上面的一级质量预算。假设一台发动机的动量推力为 300 kN，喷口静压 60 kPa、出口面积 0.50 m²、质量流量 100 kg/s。若多台相同发动机并联，推力和流量同比例放大，比冲不变。这里只需要推力与流量之比，未指定发动机的总台数。</p>
 <div class="study-grid"><figure>${plot('前段推进剂占比和两种算法的速度增量差')}
 <figcaption>横轴为前段烧掉的推进剂占比。青线给出分段积分减去按耗量平均的结果。两端都只剩一段，差值必定为零。橙点对应当前分段。</figcaption></figure>
 <div>${range('前段环境压强',0,101,101,1,' kPa')}${range('后段环境压强',0,101,0,1,' kPa')}${range('前段耗量占比',0,100,50,1,'%')}${range('一级回收预留',0,100,30,1,' t')}
 ${presets([['等量分段','101,0,50,30'],['交换两段','0,101,50,30'],['同一压强','60,60,50,30']])}
 <small>前段压强与推进章的推力算例联动，预留量与本节上图联动。前后两段表示一次连续燃烧中的两个区间，中途没有抛掉结构。上图保留独立的恒比冲假设。</small></div></div>
 <div class="study-metrics"></div><p class="study-note"></p>
 <details open><summary>从推力到速度增量　把每千克推进剂的贡献分开计算</summary>
 <p>下式中 R 是以吨为单位的回收预留量，λ 为前段耗量占上升段总耗量的比例。mₓ 是前后两段交接时的整箭质量，m₁ 是一级关机、尚未分离时的整箭质量。</p>
 <p>用 kPa、m² 和 kN，推力 F = 300 + 0.50(60 − pₐ)。有效排气速度 c = F/ṁ = 3,300 − 5pₐ，单位 m/s，其中 pₐ 用 kPa 的数值。再除以标准重力加速度 g₀ 得比冲。两段中 c 分别为 c₁ 和 c₂。</p>
 <div class="eq">m₀ = 500 t，m₁ = (100 + R) t<br>mₓ = m₀ − λ(m₀ − m₁)<br>Δv = c₁ ln(m₀/mₓ) + c₂ ln(mₓ/m₁)</div>
 <p class="weight-live"></p>
 <p>定义前段权重 w = ln(m₀/mₓ) / ln(m₀/m₁)，则与分段计算等效的恒定排气速度是 wc₁ + (1 − w)c₂。按耗量求平均用的却是 λc₁ + (1 − λ)c₂。两种算法相减可得</p>
 <div class="eq">Δv<sub>分段</sub> − Δv<sub>耗量平均</sub> = (λ − w)(c₂ − c₁) ln(m₀/m₁)</div>
 <p>对每一小份消耗，速度贡献为 c |dm|/m。前段整箭更重，每吨推进剂对应的 1/m 更小，所以 0 &lt; λ &lt; 1 时总有 w &lt; λ。若两段比冲不同，交换等量两段的顺序，总冲量不变，速度增量却改变了。只有两段比冲相同或只剩一段时，两种平均才完全等价。</p>
 <p>本图用两个给定背压隔离质量加权效应，没有由大气与轨迹反求压力。假定喷流保持附着，忽略外力与方向变化。连续变工况时要沿质量历程积分，不能把这一差值当作任务运力或燃料节省量。</p></details>`,
 [['NASA Glenn · 变质量动量方程','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ideal-rocket-equation/'],['NASA Glenn · 比冲与有效排气速度','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/specific-impulse/']])
 const pressure=document.querySelector('#engine2 .e2test input'),fuel=document.getElementById('fuel')
 const fields=el.querySelectorAll('input')
 pressure.closest('.e2test').id='pressure-example'
 pressure.closest('.e2test').insertAdjacentHTML('beforeend','<p><a href="#weighted">沿用此压强，复算分段比冲与一级速度增量 →</a></p>')
 let syncing=false
 const update=bind((p1,p2,percent,R)=>{
  syncing=true
  for(const [s,v] of [[pressure,p1],[fuel,R]])if(+s.value!==v){s.value=v;s.dispatchEvent(new Event('input'))}
  syncing=false
  const l=percent/100,c1=3300-5*p1,c2=3300-5*p2,m1=100+R,mx=500-l*(500-m1),L=Math.log(500/m1)
  const w=Math.log(500/mx)/L,exact=c1*Math.log(500/mx)+c2*Math.log(mx/m1)
  const error=x=>(c2-c1)*(x/100*L-Math.log(500/(500-x/100*(500-m1))))
  const {X,Y,curve,axes}=chart([0,20,40,60,80,100],[-180,-90,0,90,180],'前段耗量占比 λ / %','两种算法之差 / (m/s)')
  q('svg').innerHTML=axes+curve(error,teal,3)+line(X(percent),Y(0),X(percent),Y(error(percent)),ink,1.6,'4 3')+dot(X(percent),Y(error(percent)),rust,6)
  readouts([['前段比冲',fix(c1/9.80665,1)+' s'],['后段比冲',fix(c2/9.80665,1)+' s'],['分段积分',fix(exact,1)+' m/s'],['按耗量平均',fix(exact-error(percent),1)+' m/s']])
  q('.study-note').textContent='前段消耗了 '+percent+'% 的上升推进剂，在对数质量比中占 '+fix(100*w,1)+'%。'+(Math.abs(error(percent))<1e-7?'两种算法在这个条件下重合。':'按耗量平均会'+(error(percent)>0?'低估':'高估')+'理想速度增量 '+fix(Math.abs(error(percent)),2)+' m/s。')
  q('.weight-live').textContent='当前分段质量为 '+fix(mx,1)+' t，关机前质量为 '+m1+' t。用 '+c1+' × '+fix(Math.log(500/mx),5)+' + '+c2+' × '+fix(Math.log(mx/m1),5)+'，得到约 '+fix(exact,1)+' m/s。'
 })
 pressure.addEventListener('input',()=>{if(!syncing){fields[0].value=pressure.value;update()}})
 fuel.addEventListener('input',()=>{if(!syncing){fields[3].value=fuel.value;update()}})
})()
