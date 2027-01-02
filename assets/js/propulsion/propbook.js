(() => {
  const root = document.getElementById('propbook')
  if (!root) return
  root.innerHTML = `
  <style>
    #propbook{container-type:inline-size}
    #propbook .pb-pane{display:grid;grid-template-columns:1fr 1.3fr;gap:20px;align-items:center}
    #propbook .pb-pane>*{min-width:0}
    #propbook article{padding:clamp(14px,2.3cqw,26px)}
    #propbook label{display:block;font-weight:600}
    #propbook output{float:right;color:#00665f;font-variant-numeric:tabular-nums}
    #propbook input{margin:9px 0 15px}
    #propbook .pb-plot{background:#0c2b42;border-radius:12px;color:#efffff;padding:12px}
    #propbook .pb-plot svg{width:100%;display:block;max-height:440px}
    #propbook .pb-plot small{display:block;color:#cae3eb;line-height:1.5}
    #propbook .pb-form{padding:10px 14px;background:#e7f3f1;border-left:3px solid #00857e;line-height:1.7;font:600 18px/1.7 Cambria,Georgia,serif;overflow-wrap:anywhere}
    #propbook .pb-tip{border-left:3px solid #e4ae47;padding:10px 14px;background:#fff7e7;margin:14px 0 0}
    #propbook .pb-links{display:flex;flex-wrap:wrap;gap:4px 18px;font-size:14px;margin-top:12px}
    #propbook h4{font-size:18px;margin:0 0 10px}
    #propbook .pb-row{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:16px 0}
    #propbook .pb-row p{font-size:15px;margin-bottom:0}
    @container(max-width:800px){#propbook .pb-pane,#propbook .pb-row{grid-template-columns:1fr}}
  </style>
  <p>从循环图上抽出一根连接涡轮和泵的轴。沿气体一侧看，工质在涡轮中膨胀，总焓下降。沿机械一侧看，轴上的转矩驱动泵，把液体送往压力更高的部位。两个领域可以直接用同一个量核对，<b>每秒传递了多少焦耳</b>。</p>
  <article>
    <div class="pb-pane">
      <div>
        <h4>单泵支路的稳态功率平衡</h4>
        <p>假设每秒输送 10 kg 液体，进出口压差为 1 MPa，传动效率为 95%。保持质量流量不变，改变液体密度与泵效率。</p>
        <label>液体密度 ρ <output></output><input type="range" min="400" max="1200" value="800" step="10"></label>
        <label>泵效率 ηₚ <output></output><input type="range" min="50" max="90" value="75"></label>
        <button type="button">恢复基准</button>
        <p class="pb-read" aria-live="polite"></p>
        <div class="pb-form">P<sub>涡轮</sub> = ṁ Δp / (ρ ηₚ ηₘ)</div>
      </div>
      <div class="pb-plot">
        <svg viewBox="0 0 392 411" role="img" aria-label="涡轮输出、泵轴输入和液压功率的流向，以及涡轮功率随液体密度变化的曲线"></svg>
        <small>上图带宽与损失百分数都以涡轮输出为基准，橙色为损失。下图纵轴固定，白点为当前工况，灰色虚线为基准泵效率 75%，恢复基准时与实线重合。</small>
      </div>
    </div>
    <div class="pb-tip"></div>
  </article>
  <details open><summary>推导　从压力做功到轴端转矩</summary>
    <p><b>① 液体侧。</b> 把一小段管内液体当作截面积为 A 的活塞。压差 Δp 对应净力 Δp A，推过距离 dx 需要做功 ΔW = Δp A dx。经过的体积为 dV = A dx，单位时间的体积就是流量 Q。</p>
    <div class="pb-form">P<sub>液压</sub> = Δp Q = Δp ṁ / ρ</div>
    <p>1 Pa 等于 1 N/m²，乘 m³/s 后得到 N·m/s，即 W。表达式假设液体不可压缩、进出口动能和位能变化可忽略。多个支路要分别求功率后相加，燃料和氧化剂有各自的密度与压升。</p>
    <p><b>② 机械侧。</b> 泵效率 ηₚ 是液压功率与泵轴输入功率之比，传动效率 ηₘ 是泵轴输入与涡轮轴输出之比。逆着功率传递方向，连续除以两个效率就得到涡轮所需轴功率。</p>
    <div class="pb-form">P<sub>泵轴</sub> = P<sub>液压</sub> / ηₚ<br>P<sub>涡轮</sub> = P<sub>泵轴</sub> / ηₘ = M ω</div>
    <p>轴转过微小角度 dθ 时，转矩 M 做功 M dθ。除以 dt 即得 Mω，角速度 ω 的单位为 rad/s。把转速提高一倍，同功率下所需的转矩就减半。这个关系本身并不能保证轴承、叶轮或转子临界转速满足要求。</p>
    <p><b>③ 热力侧。</b> 把涡轮包在控制体内。单位质量气体含有内能 u、推动流体进出的流动功 p/ρ 和动能 v²/2。三者之和是总比焓 h₀。取工质通过转轴对外做功为正，忽略高差并假定稳态绝热，第一定律给出</p>
    <div class="pb-form">h₀ = u + p/ρ + v²/2<br>P<sub>涡轮</sub> = ṁ<sub>气</sub> (h₀<sub>入</sub> − h₀<sub>出</sub>)</div>
    <p>这里使用实际总焓降，涡轮内部不可逆损失已经反映在出口状态中。若用理想等熵焓降估算，才需另乘相应的涡轮效率。气体流量与被泵送的液体流量分属两条路径，应各自取值。</p>
    <p><b>边界。</b> 本图从涡轮输出轴开始，只核算一条供给支路。泵和传动的损失通常转化为热等形式。燃烧室放热、喷管射流动能和火箭对外做功均在图外。启动过程中，轴两端的功率差还会改变转子的动能 Jω²/2。</p>
  </details>
  <h4 style="margin-top:22px">选型时，三个指标回答三个问题</h4>
  <div class="pb-row">
   <article><b>携带的质量能换来多少冲量？</b><p class="pb-form">I<sub>sp</sub> = F / (ṁ<sub>总</sub> g₀)</p><p>稳态比冲的单位是秒。g₀ 为标准重力加速度，取 9.80665 m/s²。ṁ<sub>总</sub> 包括消耗的燃料和氧化剂。推力相同，比冲越高，每秒耗掉的推进剂质量越小。比较时应统一环境压力。</p></article>
   <article><b>起飞时能否加速？</b><p class="pb-form">T/W = ΣF / (m g)</p><p>竖直起飞、忽略阻力时，a/g = T/W − 1。这里 m 是当时整箭质量，g 为当地重力加速度。若只用发动机自身重量作分母，得到的是另一个指标。</p></article>
   <article><b>可用空间能装下多少？</b><p class="pb-form">V = Σ(mᵢ / ρᵢ)</p><p>求和得到各组元的液体总体积，贮箱还须预留气枕空间。增大贮箱还会改变壳体面积、隔热需求和转动惯量。相同比冲的两套系统，整级质量和外形也可能不同。</p></article>
  </div>
  <div class="pb-links">
    <a href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/conservation-of-energy/" target="_blank" rel="noopener">NASA Glenn · 能量守恒 ↗</a>
    <a href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/specific-impulse/" target="_blank" rel="noopener">NASA Glenn · 比冲定义 ↗</a>
    <a href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/enthalpy/" target="_blank" rel="noopener">NASA Glenn · 焓与总焓 ↗</a>
    <a href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/propulsion-system/" target="_blank" rel="noopener">NASA Glenn · 推进系统 ↗</a>
    <a href="#s2">整级质量与速度增量 →</a>
  </div>`
  const [rho,eff] = root.querySelectorAll('input')
  const [density,eta] = root.querySelectorAll('output')
  const fmt = v=>v.toFixed(2)
  const svg = root.querySelector('svg')
  function draw(){
    const r=+rho.value, e=+eff.value/100, m=.95
    const volume=10/r, hydraulic=1e6*volume/1000, shaft=hydraulic/e, turbine=shaft/m
    density.value=r+' kg/m³'
    eta.value=eff.value+'%'
    root.querySelector('.pb-read').textContent='体积流量 '+fmt(volume*1000)+' L/s，涡轮需输出 '+fmt(turbine)+' kW。其中 '+fmt(turbine-shaft)+' kW 损失在传动中，'+fmt(shaft-hydraulic)+' kW 损失在泵内。'
    root.querySelector('.pb-tip').textContent='在同样的泵效率下，密度从 800 降至 400 kg/m³，每秒通过泵的液体从 12.5 L 增至 25 L。曲线左端变陡，同样减少 100 kg/m³，低密度区增加的轴功率更多。这里把效率视为独立变量，算例不代表具体发动机。'
    const X=x=>48+(x-400)*.39,Y=y=>357-2.25*y
    const curve=v=>Array.from({length:81},(_,i)=>{const x=400+10*i;return (i?'L':'M')+X(x)+' '+Y(10000/(x*v*m))}).join('')
    const band=(x1,y1,x2,y2,h,fill)=>{
      const mid=(x1+x2)/2
      return `<path fill="${fill}" d="M${x1} ${y1}C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}v${h}C${mid} ${y2+h} ${mid} ${y1+h} ${x1} ${y1+h}Z"/>`
    }
    const H=74,A=m*H,B=A*e,green='#5ce1c9',amber='#ffc171'
    svg.innerHTML=`<g font-family="Segoe UI,Microsoft Yahei,sans-serif" fill="#f2fcff" font-size="15">
    ${[['涡轮输出',turbine],['泵轴输入',shaft],['液压功率',hydraulic]].map(([name,v],i)=>`<g text-anchor="middle"><text x="${53+143*i}" y="17">${name}</text><text x="${53+143*i}" y="39" font-weight="bold">${fmt(v)} kW</text></g>`).join('')}
    ${band(52,53,193,53,A,'#83ccef')}${band(52,53+A,193,133,H-A,amber)}
    ${band(196,53,340,53,B,green)}${band(196,53+B,340,133,A-B,amber)}
    <path stroke="#f3ffff" stroke-width="5" d="M50 53v74M195 53v${A}M342 53v${B}"/>
    <g fill="${amber}" text-anchor="middle"><text x="113" y="184">传动损失 5%</text><text x="273" y="184">泵损失 ${(100*m*(1-e)).toFixed(1)}%</text></g>
    <text x="12" y="205">涡轮输出 / kW</text>
    ${[0,20,40,60].map(v=>`<path stroke="#3e6173" d="M48 ${Y(v)}H360"/><text x="38" y="${Y(v)+5}" text-anchor="end">${v}</text>`).join('')}
    ${[400,600,800,1000,1200].map(v=>`<text x="${X(v)}" y="382" text-anchor="middle">${v}</text>`).join('')}
    <text x="204" y="405" text-anchor="middle">液体密度 / (kg/m³)</text>
    <path d="${curve(.75)}" fill="none" stroke="#b2c3d1" stroke-dasharray="5 4" stroke-width="2"/>
    <path d="${curve(e)}" stroke="${green}" stroke-width="3" fill="none"/>
    <path d="M${X(r)} ${Y(turbine)}V357" stroke="white" stroke-dasharray="3 3"/>
    <circle cx="${X(r)}" cy="${Y(turbine)}" r="5" fill="#fff"/>
    <text x="${X(r)+(r>900?-9:9)}" y="${Y(turbine)-12}" text-anchor="${r>900?'end':'start'}" font-weight="bold">${fmt(turbine)} kW</text>
    </g>`
  }
  rho.oninput=eff.oninput=draw
  root.querySelector('button').onclick=()=>{rho.value=rho.defaultValue;eff.value=eff.defaultValue;draw()}
  draw()
})()
