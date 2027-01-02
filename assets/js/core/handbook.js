(() => {
 const $=id=>document.getElementById(id)
 const entries=[
 ['attitude','轴角与单位四元数','q = (cos(α/2), n sin(α/2))','α 是绕单位轴 n 的右手转角，标量在前。四元数与其相反数表示同一姿态，比较前先确认旋转方向与坐标系。'],
 ['wheels','刚体与轮组角动量','τ外ᴮ = d(Hᴮ)/dt + ωᴮ × Hᴮ','Hᴮ = Jωᴮ + Ah。J 为锁轮惯量矩阵，A 的各列为轮轴单位向量，h 列出各轮相对星体的自转角动量。B 表示机体系，外力矩以质心为矩心。'],
 ['determination','星测更新增益','K = P⁻Hᵀ / (HP⁻Hᵀ + R)','状态依次为角度与陀螺零偏，P⁻ 是预测误差协方差。单轴星测 H = [1, 0]，R 为星测噪声方差，观测噪声与预测误差独立。'],
 ['settling','曝光内指向方差','σ² = ⟨e²⟩ − ⟨e⟩² + σ₀²','尖括号为同一曝光窗口内的时间平均。σ₀ 是与残振独立的底噪。固定偏差另计。'],
 ['cooling','推力室壁面传热','1/U = 1/h<sub>g</sub> + δ/k + 1/h<sub>c</sub>','h<sub>g</sub>、h<sub>c</sub> 是热侧和冷侧换热系数，δ 是壁厚，k 是导热系数。等面积平壁稳态一维导热，U 的单位为 W/(m²·K)。'],
 ['modes','振型匹配','MAC = (uᵀv)² / [(uᵀu)(vᵀv)]','同一组测点、同一坐标正向下的非零实振型。还要单独检查频率与阻尼偏差。'],
 ['reliability','共因与条件失效','Q = c + (1−c) Q<sub>独立</sub>','c 为共因事件概率，发生时任务必然失败。Q<sub>独立</sub> 是无共因时的条件失败概率。成功判据须包含任务时限。'],
 ['life','条件生存概率','P(N > n+1 | N > n) = R(n+1)/R(n)','R(n) 是从新品开始计的生存概率，须大于零。两段使用同一寿命定义与任务环境。'],
 ['propagate','积分收敛阶','p ≈ log₂[E(h)/E(h/2)]','在同一终点、同一模型下与精确解相比。E 为位置误差范数。步长不足够小时，观测阶数可能偏离理论值。'],
 ['visibility','地面站仰角','E = atan2(a cos ψ − R, a sin ψ)','ψ 是测站和卫星的地心夹角，a 是圆轨道半径，R 是球形地球半径。'],
 ['ranging','测距灵敏度','∂ρ/∂τ = d · v卫 / ρ','d 为从站到星的向量，ρ 为其长度。τ 是轨道相位超前量，取正表示卫星在同一测站时刻更靠前。灵敏度用 m/ms 或 km/s，两者数值相同。'],
 ['recorder','记录器数据守恒','B末 = B初 + G − S − L','B 是记录器占用量，G 是拟写入的新增总量，S 是实际送达并释放的量，L 为溢出损失。四项用同一数据单位。'],
 ['feed','供液支路的压降','Δp = Kρu²/2','K 汇总局部阻力与沿程损失，u 为参考截面平均速度。液体密度与阻力系数在算例内取常数。'],
 ['enthalpy','喷管焓降与速度','vₑ²/2 = ηₙ(h₀ − hₑₛ)','h₀ 为入口总焓，hₑₛ 是给定出口压强下的等熵静焓。按单位质量记账，单位 J/kg。'],
 ['shell','理想圆筒的轴压屈曲','σcr = E(t/R) / √[3(1−ν²)]','各向同性薄壳的经典弹性解。几何缺陷、端部约束、焊缝与局部承载会改变实物的临界值。'],
 ['fem','两节点轴杆刚度','kₑ = EĀₑ / ℓₑ','线性位移插值，Āₑ 为单元平均截面积。整体矩阵需要足够的位移约束。'],
 ['ringdown','欠阻尼自由振动','ωd = ωₙ√(1−ζ²)','ωₙ 为无阻尼固有角频率，ζ 为黏性阻尼比。单自由度下，0 &lt; ζ &lt; 1 为欠阻尼，ζ = 0 是无阻尼极限。'],
 ['design','薄壁筒膜应力','σθ = pR/t','p 为内外压差，R 为半径，t 为壁厚。只适用于远离端部与开孔的薄壳膜应力。'],
 ['strain','轴向应变与薄壁应力','Eεz = σz − νσθ','薄筒平面应力。σθ 为环向应力，ν 为泊松比。温度和仪表偏置需另行补偿。'],
 ['expansion','临界面积与质量通量','G/G* = A*/A','G 为单位面积质量流量，星号表示同一总状态的声速截面。两支解要按边界条件选择。'],
 ['kepler','椭圆轨道的时间方程','M = E − e sin E','M 为平近点角，E 为偏近点角，均以弧度计。适用于无摄动椭圆轨道。'],
 ['fatigue','线性累积疲劳损伤','D = Σ nᵢ/Nᵢ','同一细节同类工况下，nᵢ 是循环数，Nᵢ 是恒幅寿命。不计加载次序。'],
 ['spectrum','随机振动均方根','aᵣₘₛ = √(∫ Sₐ df)','单边加速度功率谱密度按频率积分。以 g²/Hz 输入，开方后单位为 g。'],
 ['thermal','傅里叶数','Fo = αt/x²','α 为热扩散率，x 为特征深度。用来比较扩散时间和加热持续时间。'],
 ['flex','线性模态','det(K − ω²M) = 0','M 为质量矩阵，K 为刚度矩阵，ω 是无阻尼固有角频率，单位 rad/s。'],
 ['s1','净推力','F = ṁvₑ + (pₑ − pₐ)Aₑ','稳态单出口，ṁ 是正的排出质量流率。环境压力会改变压力推力。'],
 ['energy','比冲','Iₛₚ = F / (ṁg₀)','单位 s。g₀ = 9.80665 m/s² 为标准重力加速度，与当地重力分开使用。'],
 ['weighted','分段比冲与理想速度增量','Δv = Σ cᵢ ln(mᵢ / mᵢ₊₁)','每段有效排气速度 cᵢ = g₀I<sub>sp,i</sub> 取常数，连续燃烧且中途没有结构分离。按对数质量比加权。'],
 ['s2','理想速度增量','Δv = c ln(m₀/m₁)','c 为有效排气速度，m₀、m₁ 为同一动力段始末的质量。分级前后分别计算。'],
 ['ballistics','动压与气动力','q = ρV²/2，D = qCᴅA','V 取相对空气的速度。阻力系数 Cᴅ 与参考面积 A 必须来自同一套定义。'],
 ['orbits','轨道速度','v² = μ(2/r − 1/a)','二体模型，r 为地心距，a 为半长轴。μ 用 km³/s² 时，距离用 km，速度用 km/s。'],
 ['elements','轨道面法向','h = r × v','位置矢量与速度矢量在同一惯性系中表示。单位质量角动量垂直于轨道面。'],
 ['feedback','阻尼比','ζ = c / (2√(kJ))','转动惯量 J、黏性阻尼 c 和等效扭转刚度 k 构成的单轴系统。ζ 是无量纲量。'],
 ['s4','制动距离','d = v₀²/(2a)','向上净加速度 a 必须为正且恒定，v₀ 为初始下降速率。']
 ]
 $('formulaIndex').innerHTML=entries.map(([id,title,formula,note])=>'<a href="#'+id+'"><b>'+title+' ↗</b><span>'+formula+'</span><small>'+note+'</small></a>').join('')
 const box=document.createElement('article')
 box.className='budget'
 box.innerHTML=`<h3>质量敏感度　同样多带一吨，为什么代价会变？</h3>
 <p>一级的结构加强件和回收预留推进剂在分离前都留在箭上。起飞质量和其他载荷不变时，多带其中任何一项，都要等量减少上升段可消耗的推进剂。对速度增量的影响可以用同一条曲线估算。</p>
 <div class="pair"><div><svg viewBox="0 0 410 290" role="img" aria-label="预留质量与一级理想速度增量，曲线上标出当前工作点和局部切线"></svg>
 <small>青线为理想速度增量，橙色虚线为当前点的切线。竖线对应上方的预留质量。</small></div>
 <div><label>回收预留量 R　<output></output><input type="range" min="0" max="100" value="30"></label>
 <label>有效比冲 I<sub>sp</sub>　<output></output><input type="range" data-isp min="240" max="360" value="300"></label>
 <div class="eq">∂Δv / ∂R = −I<sub>sp</sub> g₀ / (100 + R)</div><p class="budget-live"></p></div></div>
 <details><summary>从微元动量平衡推导曲线与切线</summary>
 <p>沿速度方向取正，质量 m 的箭体在极短时间内排出 −dm 的推进剂，dm &lt; 0。用有效排气速度 c 把喷口压强项计入等效动量通量。忽略外力冲量，保留一阶小量。</p>
 <div class="eq">mv = (m + dm)(v + dv) + (−dm)(v − c)<br>m dv = −c dm<br>Δv = −∫<sub>m₀</sub><sup>m₁</sup> c dm/m = c ln(m₀/m₁)</div>
 <p>当比冲近似恒定，c = I<sub>sp</sub>g₀。代入 m₀ = 500 t，m₁ = (100 + R) t。这里的 100 t 包含一级干质量、未分离的上面级及载荷，R 是一级回收预留推进剂。令 R 以吨计，对 R 求导便得到图中的切线斜率。二阶导数 c/(100 + R)² 为正，所以曲线逐渐变平。</p>
 <p>如果增加一吨加强件时允许起飞质量也增加一吨，分子和分母都会变。此时一阶变化率为 c(1/m₀ − 1/m₁)，不能套用上图的固定起飞质量斜率。两种约束对应不同的工程问题。</p></details>
 <p><b>工程边界</b>　图中仅计算一级理想速度增量。重力损失、气动阻力、飞行姿态和二级任务都没有纳入。结果不能直接换算为真实运力。</p>
 <a href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ideal-rocket-equation/">NASA Glenn · 理想火箭方程 ↗</a>`
 $('s2').append(box)
 const [reserve,isp]=box.querySelectorAll('input'),out=box.querySelectorAll('output')
 const fuel=$('fuel')
 function chart(){
  const R=+fuel.value,c=+isp.value*9.80665
  reserve.value=R;out[0].value=R+' t';out[1].value=isp.value+' s'
  const f=x=>c*Math.log(500/(100+x)),slope=-c/(100+R),X=x=>52+x*3.27,Y=y=>245-y*.035
  let svg='<g fill="#daedf1" font-size="13"><text x="12" y="20">Δv / (m/s)</text><text x="213" y="284" text-anchor="middle">回收预留量 R / t</text>'
  for(let n=0;n<=6;n++){
   const y=Y(n*1000)
   svg+='<path d="M52 '+y+'H379" stroke="#385565"/><text x="46" y="'+(y+4)+'" text-anchor="end">'+(n*1000)+'</text>'
  }
  for(let n=0;n<=100;n+=20)svg+='<text x="'+X(n)+'" y="262" text-anchor="middle">'+n+'</text>'
  const a=Math.max(0,R-28),b=Math.min(100,R+28)
  const coord=x=>X(x)+' '+Y(f(R)+slope*(x-R))
  const curve=Array.from({length:101},(_,x)=>X(x)+','+Y(f(x))).join(' ')
  box.querySelector('svg').innerHTML=svg+'</g><polyline fill="none" stroke="#60e5d1" stroke-width="3" points="'+curve+'"/><path d="M'+coord(a)+'L'+coord(b)+'M'+coord(R)+'V245" stroke="#ffbe63" stroke-dasharray="6 4" stroke-width="2"/><circle cx="'+X(R)+'" cy="'+Y(f(R))+'" r="5" fill="#ffbe63"/>'
  box.querySelector('.budget-live').textContent='当前 Δv 为 '+f(R).toFixed(1)+' m/s。切线斜率为 '+slope.toFixed(2)+' (m/s)/t。在该点附近，每增加 0.1 t 预留量，理想速度增量约减少 '+(-slope*.1).toFixed(2)+' m/s。'
  $('isp-now').textContent=isp.value
 }
 fuel.addEventListener('input',chart)
 reserve.oninput=()=>{fuel.value=reserve.value;fuel.dispatchEvent(new Event('input'))}
 isp.oninput=()=>fuel.dispatchEvent(new Event('input'))
 chart()
 const cost=document.createElement('div')
 cost.className='cost-sketch'
 $('cost').after(cost)
 function costs(){
  const n=+$('uses').value
  const f=i=>174-(150/i+25)*.8,x=i=>36+(i-1)*16.6
  cost.innerHTML='<svg viewBox="0 0 380 210" role="img" aria-label="单次分摊成本随总飞行次数下降，总共飞两次时与一次性一级持平"><path d="M36 20V174H354" stroke="#577687" fill="none"/><path d="M36 94H354" stroke="#b66418" stroke-dasharray="5 4"/><polyline stroke="#00726e" stroke-width="2.5" fill="none" points="'+Array.from({length:20},(_,i)=>x(i+1)+','+f(i+1)).join(' ')+'"/><circle cx="'+x(n)+'" cy="'+f(n)+'" r="5" fill="#bc561b"/><g font-size="13" fill="#16394c"><text x="5" y="15">单次相对成本</text><text x="5" y="98">100</text><text x="201" y="86">一次性一级成本</text><text x="33" y="191">1</text><text x="49" y="191">2</text><text x="338" y="191">20</text><text x="146" y="201">总飞行次数</text></g></svg>'
 }
 $('uses').addEventListener('input',costs);costs()
})()
