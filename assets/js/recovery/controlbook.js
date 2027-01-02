(() => {
  const host = document.getElementById('controlbook')
  if (!host) return
  host.innerHTML = `
  <style>
  #controlbook{container-type:inline-size;font-variant-numeric:tabular-nums}
  #controlbook .cb-panel{display:grid;grid-template-columns:minmax(225px,1fr) minmax(0,2fr);gap:16px;background:white;border:1px solid #cddfdf;border-radius:14px;padding:clamp(12px,2cqw,24px)}
  #controlbook .cb-viz{min-width:0}
  #controlbook .cb-panel label{display:block;font-size:15px}
  #controlbook output{color:#006e68;font-weight:700}
  #controlbook input{margin:6px 0 14px;height:20px}
  #controlbook .cb-presets{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
  #controlbook button{font-size:14px;padding:5px 9px}
  #controlbook button[aria-pressed=true]{background:#006e68;color:white}
  #controlbook svg{display:block;width:100%;background:#102c40;border-radius:10px}
  #controlbook .cb-read{border-left:3px solid #00837b;background:#eff9f7;padding:10px 12px;margin-top:12px;font-size:15px}
  #controlbook .cb-dyn{margin-top:12px;color:#235566;font-size:14px}
  #controlbook .cb-form{font:18px/1.8 Cambria,serif;overflow-wrap:anywhere;color:#103348;padding:10px 14px;background:#eef6f5;border-radius:8px}
  #controlbook .cb-links{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:14px;margin:16px 0}
  @container(max-width:740px){#controlbook .cb-panel{grid-template-columns:minmax(0,1fr)}}
  </style>
  <p>想象一台转动中的伺服转台。指针第一次扫过目标刻度时，角度误差已经为零，转台却可能还在高速转动。回收时也有同样的区别。画面中箭体一瞬间竖直，只说明姿态角经过目标值，还要看角速度是否已经衰减。</p>
  <div class="cb-panel">
    <div>
      <h3>单轴姿态响应</h3>
      <div class="cb-presets"><button>欠阻尼</button><button>临界阻尼</button><button>过阻尼</button></div>
      <label>阻尼比 ζ　<output></output><input type="range" min="0.1" max="2" step="0.05" value="0.35"></label>
      <label>固有角频率 ωₙ　<output></output><input type="range" min="1" max="5" step="0.25" value="2"></label>
      <label>指令延迟 τ　<output></output><input type="range" min="0" max="1.5" step="0.05" value="0.4"></label>
      <div class="cb-read" aria-live="polite"></div>
    </div>
    <div class="cb-viz">
      <svg viewBox="0 0 460 310" role="img" aria-label="单位阶跃指令与单轴转动响应，金色代表指令，青色代表模型响应角度"></svg>
      <label>时间游标　<output></output><input type="range" min="0" max="10" step="0.01" value="1.5"></label>
      <div class="cb-dyn"></div>
    </div>
  </div>
  <p>图中角度按指令幅值归一化。金色虚线在 t = 0 跳到目标值 1，左侧橙色带标出指令传输延迟 τ。转台从 t = τ 起才开始响应，青色曲线表示转台角度，浅色带表示目标值的 ±5% 范围。在默认欠阻尼曲线上，把游标拖到第一次越过金线的位置，再移到金色圆点标出的波峰。前者位置误差为零，后者角速度为零，两者之间的时间差正是惯性作用的直观表现。</p>
  <details><summary>推导一　从转动定律到闭环极点</summary>
    <p>假设转动惯量 J 不变，绕一根主轴作小角度运动。等效回复力矩正比于角度误差，阻尼力矩反向抵抗角速度。将力矩代入欧拉方程，得到与扭转弹簧和阻尼器相同的数学模型。</p>
    <div class="cb-form">J θ̈ = k [θᵣ(t − τ) − θ] − c θ̇<br>ωₙ = √(k/J)，ζ = c / (2√(kJ))</div>
    <p>其中 J 的单位为 kg·m²，k 为 N·m/rad，c 为 N·m·s/rad。两边除以 J，在零初始条件下作拉普拉斯变换，令 s 为复频率，得到指令到角度的传递函数与特征根。</p>
    <div class="cb-form">Θ(s) / Θᵣ(s) = e<sup>−sτ</sup> ωₙ² / (s² + 2ζωₙs + ωₙ²)<br>s₁,₂ = −ζωₙ ± ωₙ√(ζ² − 1)</div>
    <p>欠阻尼时，两根互为共轭。实部决定振幅衰减速度，虚部决定振动角频率。临界阻尼时两根重合。过阻尼时是两个负实根，较靠近零的那一根会拖慢最后一段收敛。</p>
    <div class="cb-poles cb-read"></div>
  </details>
  <details><summary>推导二　从误差曲线得到峰值时间和超调量</summary>
    <p>取 u = t − τ。延迟尚未结束时输出为零。对 u ≥ 0，以单位阶跃为输入，取归一化误差 e = 1 − y，即目标减实际值，符号与前文曝光残振的定义相反。它满足齐次二阶方程，初值为 e(0) = 1、ė(0) = 0。欠阻尼时令 σ = ζωₙ，ω<sub>d</sub> = ωₙ√(1 − ζ²)，由两个初值确定正弦与余弦项的系数。</p>
    <div class="cb-form">e(u) = e<sup>−σu</sup> [cos(ω<sub>d</sub>u) + (σ/ω<sub>d</sub>) sin(ω<sub>d</sub>u)]<br>ẏ(u) = (ωₙ²/ω<sub>d</sub>) e<sup>−σu</sup> sin(ω<sub>d</sub>u)</div>
    <p>对 y 求导后，余弦项相消。速度第一次由正转负时，ω<sub>d</sub>u = π。代回误差表达式，正弦为零、余弦为 −1，峰值超过指令的部分只剩指数项。</p>
    <div class="cb-form">tₚ = τ + π / ω<sub>d</sub><br>Mₚ = exp[−πζ / √(1 − ζ²)]</div>
    <p>以上峰值公式只适用于 0 &lt; ζ &lt; 1。临界阻尼的误差为 (1 + ωₙu)e<sup>−ωₙu</sup>。过阻尼时，误差为 (s₂e<sup>s₁u</sup> − s₁e<sup>s₂u</sup>) / (s₂ − s₁)。这两种情形都单调接近目标，没有有限时刻的超调峰值。</p>
  </details>
  <details><summary>工程边界　为什么图中的延迟只会平移曲线？</summary>
    <p>这里的 τ 只作用于指令通道，相当于转台晚收到一次命令。闭环极点不变，因此超调百分比也不变。在频域中，纯延迟的模为 1，相位变化为 −ωτ 弧度。</p>
    <p>传感器数据若在反馈回路内延迟，控制器使用的是较早的角度。以角度与角速度测量共同延迟为例，特征方程将变成 Js² + (cs + k)e<sup>−sτ</sup> = 0。此时极点会改变，不能把上图横向平移来预测稳定性。实际系统还会受到惯量变化、执行机构限幅、结构弯曲和液体晃动影响。</p>
    <p>图中参数仅用于比较理想模型。着陆段的制动距离由平动方程决定，姿态响应则影响推力朝向。若推力与铅垂方向夹角为 θ，竖直分量为 T cos θ，侧向分量为 T sin θ。小角度下，侧向分量随 θ 一阶增长，竖直分量的损失约为 Tθ²/2。</p>
  </details>
  <div class="cb-links"><a href="https://ocw.mit.edu/courses/2-004-dynamics-and-control-ii-spring-2008/resources/lecture_20/" target="_blank" rel="noopener">MIT · 二阶系统的时域响应 ↗</a><a href="https://ctms.engin.umich.edu/CTMS/?example=Introduction&amp;section=SystemAnalysis" target="_blank" rel="noopener">密歇根大学 · 极点与超调 ↗</a><a href="#flex">回看箭体柔性与晃动 ↑</a></div>`
  const [z,w,d,t]=host.querySelectorAll('input')
  const preset=host.querySelectorAll('button')
  const out=host.querySelectorAll('output')
  const chart=host.querySelector('svg')
  const f=(n,digits=2)=>n.toFixed(digits).replace(/^-0\.0+$/,s=>s.slice(1))
  function draw(){
    const Z=+z.value, W=+w.value, D=+d.value, T=+t.value
    const a=Z*W, b=W*Math.sqrt(Math.abs(1-Z*Z)), r=-a+b, s=-a-b
    const peak=Z<1?D+Math.PI/b:Infinity
    const over=Z<1?100*Math.exp(-Math.PI*a/b):0
    function state(x){
      const u=x-D
      if(u<=0)return [0,0]
      const e=Math.exp(-a*u)
      if(Z<1)return [1-e*(Math.cos(b*u)+a/b*Math.sin(b*u)),W*W/b*e*Math.sin(b*u)]
      if(Z===1)return [1-(1+W*u)*e,W*W*u*e]
      const A=Math.exp(r*u),B=Math.exp(s*u)
      return [1-(s*A-r*B)/(s-r),W*W*(A-B)/(r-s)]
    }
    const [y,v]=state(T)
    const X=x=>46+39*x,Y=x=>263-112*x
    let grid='',path=''
    for(let i=0;i<=10;i+=2)grid+='<path d="M'+X(i)+' 35V263" stroke="#365769"/><text x="'+X(i)+'" y="283" text-anchor="middle">'+i+'</text>'
    for(let i=0;i<=2;i+=0.5)grid+='<path d="M46 '+Y(i)+'H436" stroke="#365769"/><text x="38" y="'+(Y(i)+5)+'" text-anchor="end">'+i+'</text>'
    for(let j=0;j<=500;j++)path+=(j?'L':'M')+X(j/50)+' '+Y(state(j/50)[0])
    chart.innerHTML=`<g fill="#cde8ec" font-size="15">${grid}
    <text x="13" y="19">归一化角度</text><text x="436" y="303" text-anchor="end">时间 / s</text>
    <rect x="46" y="145.4" width="390" height="11.2" fill="#b3d6de" opacity=".19"/>
    <rect x="46" y="35" width="${39*D}" height="228" fill="#e69d3c" opacity=".13"/>
    <path d="M46 263V151H436" fill="none" stroke="#ffcb69" stroke-width="2" stroke-dasharray="6 4"/>
    <path d="${path}" fill="none" stroke="#56e9d1" stroke-width="3"/>
    ${peak<=10?'<circle cx="'+X(peak)+'" cy="'+Y(1+over/100)+'" r="5" fill="#ffcb69"/>':''}
    <path d="M${X(T)} 35V263" stroke="white" stroke-dasharray="3 4"/>
    <circle cx="${X(T)}" cy="${Y(y)}" r="5.5" stroke="#102c40" stroke-width="2" fill="white"/>
    <text x="436" y="19" text-anchor="end" fill="#56e9d1">模型响应 y</text></g>`
    const regime=Z<1?'欠阻尼':Z===1?'临界阻尼':'过阻尼'
    preset.forEach(btn=>btn.setAttribute('aria-pressed',btn.textContent===regime))
    ;[f(Z),f(W)+' rad/s',f(D)+' s',f(T)+' s'].forEach((x,i)=>out[i].value=x)
    host.querySelector('.cb-dyn').textContent='y = '+f(y,3)+'，误差 '+f(1-y,3)+'，归一化角速度 '+f(v,3)+' s⁻¹。'+(T<D?'指令尚未到达。':v<-.005?'转台正在回摆。':v>.005?'转台正沿指令方向运动。':'当前转速接近零。')
    host.querySelector('.cb-read').innerHTML='<b>'+regime+'</b><br>超调量 '+(over>0&&over<.01?'小于 0.01':f(over))+'%<br>'+(Z<1?'首次峰值 '+f(peak)+' s'+(peak>10?'（超出图窗）':''):'单调收敛，无超调峰值')
    host.querySelector('.cb-poles').textContent='当前极点　'+(Z<1?f(-a)+' ± '+f(b)+'i':Z===1?f(-a)+'（二重根）':f(r)+' 与 '+f(s))+'　单位 s⁻¹'
  }
  preset.forEach((button,i)=>button.onclick=()=>{z.value=[0.35,1,1.6][i];draw()})
  host.addEventListener('input',draw)
  draw()
})()
