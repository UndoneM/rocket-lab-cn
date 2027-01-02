(() => {
  const root = document.getElementById('mechbook')
  if (!root) return
  root.innerHTML = `
  <style>
  #mechbook .mb-frame{background:#fff;border:1px solid #c8dcde;border-radius:14px;padding:clamp(12px,2vw,24px)}
  #mechbook .mb-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
  #mechbook svg{display:block;width:100%;border-radius:10px;font:14px "Microsoft YaHei",sans-serif}
  #mechbook .mb-panel{background:#0f2e44;color:#e4f4f7;border-radius:10px;overflow:hidden}
  #mechbook .mb-panel h4{font-size:15px;color:white;margin:12px 16px 0}
  #mechbook .mb-actions{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}
  #mechbook .mb-actions button{padding:6px 10px;font-size:14px}
  #mechbook button[aria-pressed=true]{background:#006e68;color:white}
  #mechbook output{font-weight:700;color:#006e68}
  #mechbook .mb-bar{display:flex;margin-top:8px;border-radius:6px;overflow:hidden;height:10px;background:#ffbf61}
  #mechbook .mb-bar span{background:#007f78}
  #mechbook .mb-equation{font:18px/1.8 Cambria,Georgia,serif;overflow-wrap:anywhere;border-left:3px solid #007f78;padding:9px 14px;background:#e8f4f2}
  #mechbook .mb-two{color:#9a5000}
  #mechbook .mb-refs{display:flex;gap:10px;flex-wrap:wrap;font-size:14px;margin-top:12px}
  #mechbook .mb-stat{padding:8px 0}
  #mechbook{container-type:inline-size;font-variant-numeric:tabular-nums}
  @container(max-width:700px){#mechbook .mb-pair{grid-template-columns:minmax(0,1fr);gap:8px}#mechbook .mb-tune{grid-template-columns:1fr 1fr}#mechbook label{font-size:14px}}
  </style>
  <p>端着半杯水横向晃动手腕，手停下来以后，水还会推着杯壁来回动。贮箱有同样的反馈，只是杯壁连着一根会弯的长筒。箭身弯曲带动液体，液体又向筒壁施力，因此装液后的固有频率会偏离单独测得的频率。</p>
  <div class="mb-frame">
   <h3>两个振子，为什么会出现两条绕开的频率曲线？</h3>
   <p>下图把箭体的一阶弯曲折算到贮箱位置，得到等效质量 M 和刚度 K。将一阶侧向晃动等效为质量 m，靠弹簧 k 连到箱体。取 fᵦ = √(K/M)/(2π) = 1 Hz 作为参考。若把箱体固定，液体单独晃动的频率为 fₛ = √(k/m)/(2π)。两条虚线分别给出这两个参考值。</p>
   <div class="mb-pair mb-tune">
    <label>频率比 r = fₛ / fᵦ　<output></output><input type="range" min="0.4" max="1.8" step="0.01" value="1"></label>
    <label>质量比 μ = m / M　<output></output><input type="range" min="0.01" max="0.30" step="0.01" value="0.10"></label>
   </div>
   <div class="mb-actions"><button>低频振型</button><button>高频振型</button><button>播放振型</button><button>恢复基准</button></div>
   <div class="mb-pair">
    <div class="mb-panel">
     <h4>频率随 r 的变化 · 虚线为未耦合参考</h4>
     <svg class="mb-plot" viewBox="0 0 360 271" role="img" aria-label="低频支、高频支与未耦合参考频率的关系"></svg>
    </div>
    <div class="mb-panel">
     <h4>振型 · 两个质量沿同一水平方向运动</h4>
     <svg class="mb-motion" viewBox="0 0 360 264" role="img" aria-label="两个弹簧质量块的位移和相对运动">
      <g fill="#c5e6ec" text-anchor="middle">
       <text x="108" y="34">箱体等效位移 x</text><text x="263" y="34">液体等效位移 y</text>
       <path d="M108 46V166M263 46V166" stroke="#99b5c6" stroke-dasharray="4 4"/>
       <path d="M18 64V138" stroke="#b0c7d6" stroke-width="5"/>
       <text x="50" y="66">K</text><text x="187" y="66">k</text>
       <path class="mb-springs" fill="none" stroke="#d5e3eb" stroke-width="2" stroke-linejoin="round"/>
       <g class="mb-block"><rect x="-22" y="76" width="44" height="50" rx="6" fill="#52e2c9"/><text y="107" fill="#102c40" font-size="18" font-weight="700">M</text></g>
       <g class="mb-block"><rect x="-17" y="83" width="34" height="36" rx="5" fill="#ffc477"/><text y="106" fill="#102c40" font-size="17" font-weight="700">m</text></g>
       <path class="mb-v1" stroke="#52e2c9" stroke-width="6"/><path class="mb-v2" stroke="#ffc477" stroke-width="6"/>
       <text class="mb-ratio" x="180" y="196" fill="#fff" font-size="16"/>
       <text x="180" y="224">下方色线从平衡位置指向当前位移</text>
       <text x="180" y="246" fill="#b2d4df">幅值归一化 · 播放按实际算例速度的 1/2</text>
      </g>
     </svg>
    </div>
   </div>
   <div class="mb-stat" aria-live="polite"></div>
   <div class="mb-bar" aria-hidden="true"><span></span></div>
   <p class="mb-read"></p>
   <small>改变 r 时保持 μ 不变，等价于调节液体等效刚度。改变 μ 时同步调整 k，使 r 不变。这种独立扫参用来分辨机理，真实加注或排液过程会同时改变多项参数。</small>
  </div>
  <details><summary>推导一　从连续梁到等效质量与刚度</summary>
   <p>选一个贮箱截面 z₀，令弯曲振型 φ(z₀) = 1。只保留这一阶时，梁的位移近似为 w(z,t) = φ(z)x(t)。将速度代入动能积分，将曲率代入 Euler–Bernoulli 梁的弯曲应变能积分，便可分别读出 ẋ²/2 和 x²/2 的系数。</p>
   <div class="mb-equation">M = ∫ ρA φ² dz　[kg]<br>K = ∫ EI (φ″)² dz　[N/m]<br>ωᵦ² = K/M，ωₛ² = k/m，f = ω/(2π)</div>
   <p>积分遍及梁长。ρA 是分布线密度，EI 是弯曲刚度。与箱体一起运动的液体应计入 M，已单列为 m 的部分须扣除，否则会重复计质量。图中固定端代表模态恢复力的参考，不能理解为飞行时箭底被夹住。若贮箱正处在振型节点，φ(z₀) = 0，须换用其他归一化位置并保留参与系数。</p>
  </details>
  <details><summary>推导二　由位移方程求出两支固有频率</summary>
   <p>x、y 分别是箱体和液体相对各自平衡位置的位移，都用同一惯性系测量，向右为正。弹簧 k 的伸长量是 y − x。两个质量由它受到的力大小相等、方向相反。在小振幅、无阻尼、无外力的假设下，分别列出牛顿第二定律。</p>
   <div class="mb-equation">Mẍ + Kx + k(x − y) = 0<br>mÿ + k(y − x) = 0</div>
   <p>设 x = X cos ωt，y = Y cos ωt，令 λ = (ω/ωᵦ)²。两式分别除以 Mωᵦ² 和 mωᵦ²。只有系数行列式为零时，X、Y 才能不同时为零。</p>
   <div class="mb-equation">(1 + μr² − λ) X − μr² Y = 0<br>−r² X + (r² − λ) Y = 0<br>λ² − [1 + (1 + μ)r²] λ + r² = 0</div>
   <p>记 B = 1 + (1 + μ)r²，求二次方程的根，再开方还原频率。横轴为未耦合频率比 r，两条实线逐点代入下式计算。</p>
   <div class="mb-equation">λ<sub>±</sub> = (B ± √(B² − 4r²)) / 2<br>f<sub>±</sub> = fᵦ √λ<sub>±</sub>　　Y/X = r²/(r² − λ)</div>
   <p>两根之积为 r²，所以 f₊f₋ = fᵦ fₛ。利用根之和，进一步得到 (f₊ − f₋)² / fᵦ² = (1 − r)² + μr²。只要 μ、r 都大于零，两条实线就不会相交。最小间距发生在 r = 1/(1 + μ)，略小于 1。</p>
   <div class="mb-equation mb-check"></div>
  </details>
  <details><summary>推导三　频率靠近时，究竟是哪一部分在振动？</summary>
   <p>振型的绝对幅值可以任意缩放，单看位移无法比较两部分的动能。两块质量同频运动，达到最大速度时，速度幅值分别是 ω|X|、ω|Y|。除去公共因子 ω²/2，可得条形图中的分配比例。</p>
   <div class="mb-equation">ηₘ = mY² / (MX² + mY²)<br>　 = μ(Y/X)² / [1 + μ(Y/X)²]</div>
   <p>将频率比从 0.4 缓慢调高。低频支逐渐由液体运动占主导转向箱体运动占主导，另一支则相反。这种振型交换解释了为什么只按频率高低给实测峰值命名会认错模态。工程上还需要比较测点之间的幅值、相位和试验振型。</p>
  </details>
  <p><b>模型边界　</b>这里只保留一个弯曲模态和一个等效晃动模态，忽略刚体、转动惯量耦合、阻尼及大幅自由液面运动。固有频率说明系统偏好怎样振动，实际峰值还取决于激励位置、激励频谱与阻尼。所有参数均为假设值。</p>
  <div class="mb-refs"><a href="https://ntrs.nasa.gov/citations/20120015663" target="_blank" rel="noopener">NASA · 晃动模型的试验辨识 ↗</a><a href="https://ntrs.nasa.gov/citations/20170008158" target="_blank" rel="noopener">NASA · 柔性航天器与晃动的耦合方程 ↗</a></div>`
  const q = s => root.querySelector(s)
  const [ratio, mass] = root.querySelectorAll('input')
  const [rOut,mOut] = root.querySelectorAll('output')
  const [lo,hi,play,reset] = root.querySelectorAll('button')
  const [tank,liquid] = root.querySelectorAll('.mb-block')
  let mode=0, t=0, last=0, running=false, handle, amp, freq
  const branches=(r,mu)=>{
    const B=1+(1+mu)*r*r, h=Math.sqrt((B+Math.sqrt(B*B-4*r*r))/2)
    return [r/h,h]
  }
  const px=r=>40+292*(r-.4)/1.4, py=f=>216-82*f
  function graph(r,mu,fs) {
    let svg='<g fill="#c3dfef">'
    for(let f=0;f<=2;f+=.5)svg+='<path d="M40 '+py(f)+'H332" stroke="#365169"/><text text-anchor="end" x="33" y="'+(py(f)+4)+'">'+f+'</text>'
    for(const v of [.4,.7,1,1.3,1.6,1.8])svg+='<text text-anchor="middle" x="'+px(v)+'" y="238">'+v+'</text>'
    svg+='<text x="14" y="20">频率 / Hz</text><text x="202" y="20" fill="#56e0d1">低频支</text><text x="272" y="20" fill="#ffbe64">高频支</text><text x="181" y="263" text-anchor="middle">未耦合频率比 r</text><path d="M40 '+py(1)+'H332 M40 '+py(.4)+' L332 '+py(1.8)+'" stroke="#b0d0dc" stroke-dasharray="5 4" fill="none"/>'
    svg+='<path d="M'+px(r)+' 32V216" stroke="#fff" stroke-opacity=".6"/>'
    for(const i of [0,1]){
      const color=i?'#ffbe64':'#56e0d1'
      const d=Array.from({length:141},(_,j)=>{const v=.4+j/100;return px(v)+','+py(branches(v,mu)[i])}).join(' ')
      svg+='<polyline points="'+d+'" stroke="'+color+'" fill="none" stroke-width="'+(i===mode?3.5:2)+'"/><circle cx="'+px(r)+'" cy="'+py(fs[i])+'" r="'+(i===mode?6:4)+'" stroke="white" fill="'+color+'"/>'
    }
    q('.mb-plot').innerHTML=svg+'</g>'
  }
  function spring(a,b){
    let d='M'+a+' 101'
    for(let i=1;i<12;i++)d+='L'+(a+(b-a)*i/12)+' '+(i%2?94:108)
    return d+'L'+b+' 101'
  }
  function show(){
    const x=108+amp[0]*Math.cos(t), y=263+amp[1]*Math.cos(t)
    tank.setAttribute('transform','translate('+x+' 0)')
    liquid.setAttribute('transform','translate('+y+' 0)')
    q('.mb-springs').setAttribute('d',spring(18,x-22)+spring(x+22,y-17))
    q('.mb-v1').setAttribute('d','M108 150H'+x)
    q('.mb-v2').setAttribute('d','M263 150H'+y)
  }
  function update(){
    const r=+ratio.value,mu=+mass.value,fs=branches(r,mu)
    freq=fs[mode]
    const a=r*r/(r*r-freq*freq), f=mu*a*a/(1+mu*a*a)
    const scale=35/Math.max(1,Math.abs(a))
    amp=[scale,a*scale]
    t=last=0
    rOut.value=r.toFixed(2);mOut.value=mu.toFixed(2)
    ratio.setAttribute('aria-valuetext',rOut.value);mass.setAttribute('aria-valuetext',mOut.value)
    lo.setAttribute('aria-pressed',mode===0);hi.setAttribute('aria-pressed',mode===1)
    graph(r,mu,fs);show()
    q('.mb-ratio').textContent=(mode?'反向':'同向')+'　Y/X = '+a.toFixed(2)
    q('.mb-stat').innerHTML='<b>低频 '+fs[0].toFixed(3)+' Hz</b>　<b class="mb-two">高频 '+fs[1].toFixed(3)+' Hz</b>　频差 '+(fs[1]-fs[0]).toFixed(3)+' Hz'
    q('.mb-bar span').style.width=(1-f)*100+'%'
    q('.mb-read').innerHTML='所选振型的最大动能分配　<b>箱体 '+(100*(1-f)).toFixed(1)+'%</b>　<b class="mb-two">晃动液体 '+(100*f).toFixed(1)+'%</b>。'+(mode?'两块质量反向运动，连接弹簧的变形会叠加。':'两块质量同向运动，连接弹簧只感受到位移之差。')
    q('.mb-check').textContent='当前 μ 下，最小频差为 '+Math.sqrt(mu/(1+mu)).toFixed(3)+' Hz，对应 r ≈ '+(1/(1+mu)).toFixed(3)+'。'
  }
  function tick(now){
    if(last)t+=Math.min(80,now-last)*Math.PI*freq/1000
    last=now;show()
    handle=requestAnimationFrame(tick)
  }
  function animate(on){
    running=on;cancelAnimationFrame(handle);last=0
    play.textContent=on?'暂停振型':'播放振型'
    if(on)handle=requestAnimationFrame(tick)
  }
  ratio.oninput=mass.oninput=update
  lo.onclick=()=>{mode=0;update()}
  hi.onclick=()=>{mode=1;update()}
  play.onclick=()=>{
    if(!running){
      const motion=q('.mb-motion')
      const bounds=motion.getBoundingClientRect()
      if(bounds.top<75 || bounds.bottom>innerHeight)motion.scrollIntoView({block:'center'})
    }
    animate(!running)
  }
  reset.onclick=()=>{animate(false);mode=0;ratio.value=1;mass.value=.1;update()}
  new IntersectionObserver(([entry])=>{
    const bounds=entry.target.getBoundingClientRect()
    if(!entry.isIntersecting&&running&&(bounds.bottom<=0||bounds.top>=innerHeight))animate(false)
  }).observe(q('.mb-motion'))
  update()
})()
