(()=>{
 const {fix:f,plot,teal,blue,rust,ink,line,dot,label:L,path,seq,chart}=HandbookStudy
 const card=BurnCase.mount('energy','enthalpy','A2　热力学与流动','喷管把多少焓变成了轴向动能？',`
 <p>把观察点从泵轴移到燃烧室。燃料与氧化剂反应后，热气体带着很高的总焓进入喷管。气体沿流向膨胀加速，静温下降。给定总温、膨胀压比和喷管效率，先算每千克气体能获得多少动能，再用质量流量和出口压差求推力。</p>
 <div class="buttons"><button data-gas="0">基准膨胀</button><button data-gas="1">只降低效率</button><button data-gas="2">只减小压比</button><button data-gas="3">无损极限</button></div>
 <div class="study-metrics"></div>
 <h5>一　先求一个理想出口，给能量转换找上限</h5>
 <div class="study-grid"><figure>${plot('焓熵图，等熵膨胀与有损膨胀在同一出口压强下的终点')}
 <figcaption>纵轴为静焓，入口近似滞止。青线竖直向下到等熵出口 s，橙点是有损出口 e。蓝线表示出口等压线，虚线只连接端点。效率为 100% 时两出口重合。</figcaption></figure>
 <div><p>先求理想上限。假设壁面绝热，排除摩擦、激波等不可逆过程，气体便沿等熵线膨胀。取定比热理想气体，cₚ = 2.50 kJ/(kg·K)，γ = 1.25，R = cₚ(γ−1)/γ = 0.50 kJ/(kg·K)。</p>
 <div class="eq">T ds = dh − dp/ρ<br>ds = cₚ dT/T − R dp/p<br>0 = cₚ ln(Tₑₛ/T₀) − R ln(pₑ/p₀)<br>Tₑₛ = T₀ (p₀/pₑ)<sup>−0.2</sup></div>
 <p class="gas-temp"></p></div></div>
 <h5>二　实际出口更热，少掉的速度去了哪里？</h5>
 <div class="study-grid"><figure>${plot('一千克燃气总焓分解为出口静焓及定向动能',240)}
 <figcaption>整条长度代表入口总焓。蓝色是理想出口仍保有的静焓，橙色是由于不可逆性多留下的静焓，青色是喷流动能。焓的零点按 h = cₚT 统一取值。</figcaption></figure>
 <div><p>在稳流能量方程中，忽略轴功、壁面换热和高度差。设出口轴向速度均匀。喷管效率 ηₙ 是实际动能与同一出口压力下理想动能之比。下式求速度时，取 cₚ = 2,500 J/(kg·K)。</p>
 <div class="eq">h₀ = hₑ + vₑ²/2<br>ηₙ = (h₀ − hₑ)/(h₀ − hₑₛ)<br>vₑ = √[2ηₙcₚ(T₀ − Tₑₛ)]</div>
 <p class="gas-work"></p></div></div>
 <p class="study-note"><b>反例　效率降低一成，速度也降低一成？</b>　<span class="gas-eff"></span>绝热只约束跨壁热流。即使绝热，摩擦和混合仍能产生熵。</p>
 <h5>三　从每千克的动能走到推力架</h5>
 <div class="study-grid"><figure>${plot('不同膨胀压比下的排气速度，理想曲线与现有效率对照')}
 <figcaption>蓝虚线取无损极限，青线使用当前效率。橙点跟随总压与出口静压之比。曲线越向右越平，增加同样的压比所带来的增速越小。</figcaption></figure>
 <div><div class="eq">F = ṁvₑ + (pₑ − pₐ)Aₑ<br>c = F/ṁ　　a<sub>比</sub> = F/m(t)<br>N<sub>镜</sub> = m<sub>镜</sub> a<sub>比</sub></div><p>c 是有效排气速度。m(t) 包括二级、剩余推进剂和载荷。忽略阻力、转动与结构振动，推力产生的比力 a<sub>比</sub> 乘以望远镜质量，就是接口传递的准静态轴向力。</p>
 <p class="gas-force"></p><p class="bc-small">只为分开讨论热力学与压差，算例假定出口压力匹配，且单股排气，故 c = vₑ。这是独立的等效工况。真实二级在近真空中运行，有限面积出口仍可能有压力推力。<a href="#expansion">查看膨胀双解与压力项 →</a></p></div></div>
 <div class="bc-step"><b>再检查一次单位</b><p class="gas-check"></p></div>
 <details><summary>对照两个容易混在一起的物理量　总焓与化学热值</summary>
 <p>压力推动流体进入控制体也在做功，所以流动能量里出现 h = u + p/ρ。沿无轴功的绝热喷管，h + v²/2 保持不变。燃烧室涉及组分变化，各组分的生成焓和显焓都要计入。给定总温等于从反应结束后开始分析，不能从这个常比热算例反推出真实混合比或燃烧效率。</p>
 <p>图上的等压线由 Δs = cₚ ln(Tₑ/Tₑₛ) 得到。在 pₑ 上令横坐标为 Δs，即有 h = cₚTₑₛ exp(Δs/cₚ)。相同压力下，熵增越大，出口越热。变比热、解离与复合、冷却和非轴向流动都需要另建模型。</p>
 <p>这里把流量和总状态独立给定，比较的是不同等效工况。固定几何的壅塞喷管还要满足喉部质量通量条件。回到<a href="#feed">泵的工作点</a>，仅凭单条支路曲线无法把燃烧室与喷管共同闭合。</p></details>`,
 [['NASA Glenn · 推力与喷管','https://www.grc.nasa.gov/www/k-12/airplane/rktthsum.html'],['NASA Glenn · 等熵关系','https://www.grc.nasa.gov/www/k-12/airplane/isentrop.html'],['MIT 16.512 · 第 2、3、12 至 14 讲','https://ocw.mit.edu/courses/16-512-rocket-propulsion-fall-2005/pages/lecture-notes/']])
 const {el,q,readouts}=card,[hs,bars,speed]=el.querySelectorAll('svg')
 const cases=[[4000,32,90],[4000,32,65],[4000,8,90],[4000,32,100]]
 const buttons=[...el.querySelectorAll('[data-gas]')]
 buttons.forEach((b,j)=>b.onclick=()=>{const [temp,ratio,eta]=cases[j];BurnCase.set({temp,ratio,eta})})
 BurnCase.bind(card,({temp,ratio,eta,c,ideal,work,kinetic,force,kg,t,acc,N,flow})=>{
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',cases[j].join()===[temp,ratio,eta].join()))
  const actual=temp-kinetic/2500,ds=2.5*Math.log(actual/ideal),h0=temp/400,hs0=ideal/400,he=actual/400
  readouts([['理想出口温度',f(ideal,1)+' K'],['实际出口温度',f(actual,1)+' K'],['有效排气速度',f(c,1)+' m/s'],['望远镜接口力',f(N/1000,3)+' kN']])
  const a=chart([0,.3,.6,.9,1.2,1.5],[0,3,6,9,12],'相对入口的熵增 / [kJ/(kg·K)]','比焓 / (MJ/kg)')
  const X=a.X,Y=a.Y
  hs.innerHTML=a.axes+a.curve(s=>hs0*Math.exp(s/2.5),blue,2,'',0,Math.min(1.5,2.5*Math.log(12/hs0)))+
   line(X(0),Y(h0),X(0),Y(hs0),teal,4)+line(X(0),Y(h0),X(ds),Y(he),rust,2,'5 4')+
   dot(X(0),Y(h0),ink)+dot(X(0),Y(hs0),teal,7)+dot(X(ds),Y(he),rust,4)+
   L(X(0)+12,Y(h0)-9,'入口 0','start')+L(X(0)+8,Y(hs0)+22,eta===100?'理想 s 与实际 e 重合':'理想 s','start',teal)+(eta===100?'':
   L(X(ds)+(ds>1.23?-10:13),Y(he)-6,'实际 e',ds>1.23?'end':'start',rust))
  bars.innerHTML=L(18,28,'能量去向　/　MJ/kg','start')+
   [[hs0,0,h0-hs0],[hs0,he-hs0,h0-he]].map((vs,j)=>{
    const y=57+j*73
    let x=20
    return L(19,y,j?'实际出口':'等熵出口','start')+L(420,y,'动能 '+f(vs[2],3),'end',teal)+vs.map((v,i)=>{
     const left=x;x+=400*v/h0;return line(left,y+24,x,y+24,[blue,rust,teal][i],21)
    }).join('')
   }).join('')+L(20,201,'多留下的静焓　'+f(he-hs0,3)+' MJ/kg','start',rust)+L(20,225,'入口总焓　'+f(h0,3)+' MJ/kg','start')
  const b=chart([0,20,40,60,80,100],[0,1,2,3,4],'膨胀压比 p₀ / pₑ','排气速度 / (km/s)')
  const v=x=>Math.sqrt(.005*temp*(1-x**(-.2)))
  speed.innerHTML=b.axes+b.curve(v,blue,2,'5 4',1,100)+b.curve(r=>v(r)*Math.sqrt(eta/100),teal,3,'',1,100)+dot(b.X(ratio),b.Y(c/1000),rust,6)
  q('.gas-temp').innerHTML=`用绝对温度和绝对压强。等熵出口为 ${temp} × ${ratio}<sup>−0.2</sup> ≈ ${f(ideal,1)} K。理想焓降为 2.50 × (${temp} − ${f(ideal,1)}) ≈ ${f(work/1000,1)} kJ/kg。`
  q('.gas-work').textContent=`每千克有 ${eta}% × ${f(work/1000,1)} = ${f(kinetic/1000,1)} kJ 变成动能。乘 1,000 换成焦耳，再乘 2 开方，得到 ${f(c,2)} m/s。剩下的静焓对应 ${f(actual,1)} K，熵增为 ${f(ds,4)} kJ/(kg·K)。`
  q('.gas-eff').textContent=`另取两种效率作比较。保持当前压比和总温，效率从 100% 降至 90% 时，速度由 ${f(Math.sqrt(2*work),1)} 降至 ${f(Math.sqrt(1.8*work),1)} m/s。速度比是 √0.90 ≈ 0.949。`
  q('.gas-force').textContent=`压力匹配时，${flow} kg/s × ${f(c,2)} m/s ≈ ${f(force,0)} N，即 ${f(force/1000,3)} kN。点火后 ${t} s，组合体质量为 ${kg} kg，推力除以质量得到 ${f(acc,4)} m/s²。乘 499.9 kg 得望远镜轴向接口力 ${f(N,1)} N。`
  q('.gas-check').textContent=`喷流动能功率为 ṁvₑ²/2 = ${f(flow*kinetic/1e6,2)} MW。轴向动量流率为 ṁvₑ = ${f(force/1000,2)} kN。功率与推力之间还隔着一个速度因子。直接用功率除以出口速度，会少算一半的动量推力。`
 })
})()
