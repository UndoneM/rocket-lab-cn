(()=>{
 const {fix:f,plot,range,presets,teal,blue,rust,ink,line,dot,label:L,chart}=HandbookStudy
 const card=BurnCase.mount('energy','feed','A1　供给与功率','泵的出口压强够高，液体就能按要求流动吗？',`
 <p>在二级重新点火后取一个稳态截面。假想发动机每秒消耗的液体中，有 30% 走图示支路。泵先把轴功交给液体，液体再经过管路和喷注器进入燃烧室。走到喷孔前，仍得留出足够的压差把液体加速。</p>
 <div class="bc-facts"><a href="#power">辨认不同循环中的供给支路 ↗</a><a href="#gallery">对照发动机三维图册 ↗</a></div>
 <div class="study-grid"><figure>${plot('贮箱到燃烧室的液路和逐站静压阶梯',300)}
 <figcaption>上图顺着液体流向读。下方阶梯按当前目标流量倒推各站所需压强。泵提供压升，管路和喷孔消耗可用压差。各节点取大容腔或同速截面，忽略高差。</figcaption></figure>
 <div>${range('管路等效阻力系数 K',2,18,6)+range('泵效率',50,90,75,1,' %')+range('喷孔等效流通面积',250,600,400,10,' mm²')}
 ${presets([['基准支路','6,75,400'],['管阻增大','16,75,400'],['泵效率降低','6,55,400'],['喷孔受限','6,75,260']])}
 <small>支路假设值　液体密度 800 kg/m³，管路截面积 2,000 mm²，贮箱和燃烧室绝对压力分别取 0.30 与 4.00 MPa。喷孔等效面积等于流量系数 C<sub>d</sub> 乘以几何通流面积。</small></div></div>
 <div class="study-metrics"></div>
 <h5>一　沿流管写质量守恒，再列机械能平衡</h5>
 <p>把一秒内通过管道的液体切成一根短柱。底面积乘长度是体积，乘密度得质量。由此求出管内平均速度。将沿程和局部损失合并成 K 个速度头，喷注器另外按孔口流量关系计算。</p>
 <div class="eq">ṁᵦ = ρAu　→　u = ṁᵦ/(ρA)<br>Δp管 = Kρu²/2　　ṁᵦ = A有效 √(2ρΔp喷)<br>Δp泵 = p室 − p箱 + Δp管 + Δp喷</div>
 <p class="bc-calc"></p>
 <div class="study-grid"><figure>${plot('给定转速下的泵压升曲线、管系所需压升曲线和交点')}
 <figcaption>横轴按支路占比折回整机流量。蓝线是举例用的定转速泵特性，青线是管系需求，橙线标出任务算例给定的流量。圆点是两条曲线的平衡点。</figcaption></figure>
 <div><h5>二　泵与管路各自给出一条曲线</h5>
 <p>用整机流量定义 x = ṁ / (50 kg/s)。B 是 x = 1 时管路损失与喷孔压差之和。支路占比固定，两项压降都随 x² 增长。泵压升采用一条示例定转速曲线。固定室压，令供需压升相等。</p>
 <div class="eq">Δp供 = (6 − 1.2x²) MPa<br>Δp需 = 3.7 MPa + Bx²<br>x = √[2.3 MPa / (1.2 MPa + B)]</div>
 <p class="feed-match"></p>
 <button type="button" class="feed-apply">将交点取整后带入任务</button>
 <p class="bc-small">交点只描述给定室压下的单支路匹配。按键会同步修改假设的整机流量，其他支路、室压与喷管状态按外部给定处理。</p></div></div>
 <h5>三　沿着同一根轴，从液压功率追到涡轮焓降</h5>
 <div class="study-grid"><figure>${plot('涡轮工质输出到泵的能量逐级扣减',210)}<figcaption>每行左端对齐，长度与所需功率成正比。取涡轮实际总焓降 160 kJ/kg，传动效率 94%。图示只计这一路泵的需求。</figcaption></figure>
 <div><div class="eq">P液 = Δp泵 Q，Q = ṁᵦ / ρ<br>P轴 = P液 / η泵<br>ṁ涡 = P轴 / (η传 Δh涡)</div><p class="feed-energy"></p></div></div>
 <p class="study-note"><b>反例　流量加倍，轴功也只翻倍？</b>　<span class="feed-counter"></span>单独降低泵效率，图中的压差交点保持不动，轴上需要更多功率。前提是外部驱动有余量维持转速。</p>
 <details><summary>把示意支路放回真实发动机，会多出哪些条件？</summary>
 <p><b>泵入口。</b>　液体先进入诱导轮与叶轮，叶片对流体做功，扩压通道回收部分动压。入口局部压力可能低于液体饱和蒸气压而产生汽泡。出口压力表无法排除汽蚀，重启前还要看入口温度、管路预冷和液体是否抵达取液口。</p>
 <p><b>喷注与放热。</b>　喷孔把压差换成射流速度。液柱破碎、液滴蒸发、两股组分混合和化学反应都需要时间。腔压扰动会改变喷孔两侧压差，随后影响放热。稳态流量交点无法说明这些扰动会不会增长。</p>
 <p><b>冷却与涡轮。</b>　燃料流过冷却通道时吸热并损失压力，温升还会改变密度。燃气发生器循环要单列排气，分级燃烧循环要把涡轮出口气体计入主室。此处只求轴功对应的驱动流量，不把它再加到任务耗量上。可回看<a href="#energy">单泵功率平衡</a>与<a href="#power">五种流路</a>。</p></details>`,
 [['MIT 16.512 · 第 21、24 至 27 讲','https://ocw.mit.edu/courses/16-512-rocket-propulsion-fall-2005/pages/lecture-notes/'],['MIT · 叶轮机械性能','https://ocw.mit.edu/courses/16-512-rocket-propulsion-fall-2005/resources/lecture_25/']])
 const {q,el,readouts}=card,[pipe,graph,power]=el.querySelectorAll('svg')
 pipe.classList.add('bc-dark')
 BurnCase.bind(card,({flow},K,eff,area)=>{
  const rate=.3*flow,u=rate/1.6,loss=K*400*u*u/1e6,inj=(rate*1e6/area)**2/1600/1e6
  const need=3.7+loss+inj,Q=rate/800,P=1000*need*Q,shaft=P*100/eff,turb=shaft/.94
  const B=(loss+inj)*(50/flow)**2,match=50*Math.sqrt(2.3/(1.2+B)),available=6-1.2*(flow/50)**2
  const col='#dbf3ff',pale='#79e2d0',gold='#ffc773'
  const X=[45,146,258,390],ps=[.3,need+.3,4+inj,4],Y=p=>255-116*p/Math.max(...ps)
  const nodes=['贮箱','泵后','喷注前','燃烧室']
  pipe.innerHTML=line(45,62,388,62,pale,6)+
  `<rect x="22" y="35" rx="13" width="46" height="53" fill="#336789" stroke="${col}"/>
  <path d="M24 54h42v18q0 14-11 14H36q-12 0-12-14Z" fill="${pale}"/>
  <circle cx="146" cy="62" r="24" fill="#125375" stroke="${pale}" stroke-width="2"/>
  <path d="M133 45l32 17-32 17Z" fill="${pale}"/>
  <path d="M240 46l36 32V46l-36 32Z" fill="${gold}"/>
  <path d="M356 41h41l22 14v14l-22 14h-41Z" fill="#a84c26" stroke="${gold}"/>
  <path d="M360 45v34m5-30l27 12-27 13" fill="none" stroke="${gold}" stroke-width="3"/>`+
  [96,203,316].map(x=>L(x,53,'→','middle',col,18)).join('')+
  L(220,24,`支路流量　${f(rate,1)} kg/s`,'middle',pale,16)+
  line(16,113,424,113,'#456179')+L(15,134,'绝对压力 / MPa','start',col)+
  X.map((x,i)=>line(x,147,x,259,'#315369',1,'4 3')+L(x,285,nodes[i],'middle',col)+
    (i?line(X[i-1],Y(ps[i-1]),x,Y(ps[i-1]),pale,3)+line(x,Y(ps[i-1]),x,Y(ps[i]),i===1?pale:gold,3):'')+
    dot(x,Y(ps[i]),gold,4,ink)+L(x,Y(ps[i])+(i>=2?21:-9),f(ps[i]),'middle',col)).join('')
  readouts([['管内流速',f(u,2)+' m/s'],['所需泵压升',f(need,3)+' MPa'],['所需轴功率',f(shaft,2)+' kW'],['匹配整机流量',f(match,2)+' kg/s']])
  q('.bc-calc').textContent=`ṁᵦ = 0.30 × ${flow} = ${f(rate,1)} kg/s，u = ${f(rate,1)} ÷ (800 × 0.002) = ${f(u,3)} m/s。管路损失 ${f(loss,3)} MPa，喷孔压差 ${f(inj,3)} MPa。泵要提供 4.00 − 0.30 + ${f(loss,3)} + ${f(inj,3)} ≈ ${f(need,3)} MPa。`
  const hi=Math.ceil((3.7+B*2.56)/4)*4
  const a=chart([0,20,40,60,80],[0,hi/4,hi/2,hi*.75,hi],'整机质量流量 / (kg/s)','压升 / MPa')
  const supply=x=>6-1.2*(x/50)**2,demand=x=>3.7+B*(x/50)**2
  graph.innerHTML=a.axes+a.curve(supply,blue)+a.curve(demand,teal)+line(a.X(flow),40,a.X(flow),228,rust,2,'5 4')+dot(a.X(match),a.Y(supply(match)),ink,6)+dot(a.X(flow),a.Y(need),rust,4)
  q('.feed-match').textContent=`50 kg/s 时两项流动损失之和 B = ${f(B,3)} MPa。交点为 ${f(match,2)} kg/s。按目标 ${flow} kg/s，泵能给出 ${f(available,3)} MPa，${available>=need?'超出需求':'低于需求'} ${f(Math.abs(available-need),3)} MPa。`
  q('.feed-apply').onclick=()=>BurnCase.set({flow:Math.round(match)})
  power.innerHTML=[['涡轮输出',turb,blue],['传至泵轴',shaft,teal],['液压功率',P,rust]].map(([s,v,c],i)=>{
   const y=30+62*i
   return L(18,y,s,'start')+L(418,y,f(v,2)+' kW','end',c)+line(18,y+17,418,y+17,'#dde9ec',13)+line(18,y+17,18+400*v/turb,y+17,c,13)
  }).join('')
  q('.feed-energy').textContent=`Q = ${f(Q*1e3,3)} L/s。所需液压功率 ${f(P,2)} kW，除以 ${f(eff/100)} 得泵轴功率 ${f(shaft,2)} kW。再除以 0.94 × 160 kJ/kg，得驱动流量 ${f(turb/160,3)} kg/s。`
  const kw=w=>1000*(w*.3/800)*(3.7+B*(w/50)**2)*100/eff
  q('.feed-counter').textContent=`用当前参数比较 25 和 50 kg/s。速度头变为四倍，总轴功率从 ${f(kw(25),1)} 增至 ${f(kw(50),1)} kW，变为 ${f(kw(50)/kw(25))} 倍。`
 })
})()
