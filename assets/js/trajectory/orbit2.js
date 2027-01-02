(() => {
 const root = document.getElementById('orbit2')
 if (!root) return
 root.innerHTML = `
 <style>
 #orbit2{font-variant-numeric:tabular-nums}
 #orbit2 .orb-layout{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:18px;align-items:center}
 #orbit2 .orb-chart{border-radius:15px;overflow:hidden;background:#0b273d;color:#e8faff}
 #orbit2 svg{width:100%;display:block}
 #orbit2 .orb-read{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center;padding:5px 5px 15px;font-size:13px}
 #orbit2 .orb-read b{display:block;color:#ffcf76;font-size:clamp(14px,1.3vw,20px)}
 #orbit2 .orb-btns{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}
 #orbit2 button{font-size:14px;padding:6px 12px}
 #orbit2 .orb-start{background:#ffd27c;color:#15324a;border-color:#ffc45e}
 #orbit2 label{display:block;font-weight:600}
 #orbit2 output{color:#00736a;float:right}
 #orbit2 .orb-math{border-left:3px solid #0a8d82;background:#ecf7f6;color:#123849;padding:10px 14px;font:normal 1.12em/1.8 Cambria,"Times New Roman",serif;margin:10px 0;overflow-wrap:anywhere}
 #orbit2 .orb-row{display:flex;justify-content:space-between;flex-wrap:wrap;gap:0 8px;padding:6px 0;border-bottom:1px solid #dbe9e9}
 #orbit2 .orb-note{font-size:14px;line-height:1.7}
 #orbit2 .orb-key{padding:12px 15px;background:#ecf6f4;border-radius:9px}
 #orbit2 .orb-key strong{display:block;font-size:15px;margin-bottom:6px}
 #orbit2 .orb-key p{margin:4px 0}
 #orbit2 details p:last-child{margin-bottom:5px}
 #orbit2 .orb-dash{color:#4d6779;font-size:14px}
 #orbit2 .orb-sources{display:flex;flex-wrap:wrap;gap:6px 20px;margin-top:14px;font-size:14px}
 @media(max-width:1140px){#orbit2 .orb-layout{grid-template-columns:1fr}#orbit2 svg{max-height:420px}}
 @media(max-width:500px){#orbit2 article{padding:12px}#orbit2 .orb-read{font-size:13px}#orbit2 .orb-math{font-size:1.02em;padding:8px}#orbit2 details{padding:11px 13px}}
 </style>
 <p>假设上面级已把卫星送入低圆轨道。想去更高的圆轨道，为什么两次都要沿飞行方向加速，最后的环绕速度反而更低？先拖动时间，再沿着下方的推导找答案。</p>
 <p class="orb-note">接着看 SPHEREx 任务。<a href="https://science.nasa.gov/blogs/spherex/2025/03/11/first-stage-sticks-the-landing-second-stage-engine-cuts-off-3/" target="_blank" rel="noopener">NASA 的同一篇通报 ↗</a>记录了一级落地和二级首次关机。按<a href="#mission-flight">任务计划</a>，两者相隔 22 秒，二级随后滑行 31 分 12 秒才再次点火。仅凭这段时长不能确定轨道形状。下图另设两条圆轨道，演示理想的霍曼升轨。</p>
 <article>
 <h3>霍曼转移　·　从一个圆到另一个圆</h3>
 <div class="orb-layout">
 <div>
 <div class="orb-chart">
 <svg viewBox="0 0 456 416" role="img" aria-label="以地心为焦点的半椭圆转移轨迹，白点沿轨迹运动，箭头表示速度">
 <defs>
 <radialGradient id="orb-earth" cx=".35" cy=".32" r=".78"><stop stop-color="#82e7e1"/><stop offset=".49" stop-color="#207f9d"/><stop offset="1" stop-color="#123b60"/></radialGradient>
 <pattern id="orb-grid" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M0 34V0H34" fill="none" stroke="#235272" stroke-width=".7"/></pattern>
 <marker id="orb-arrow" markerWidth="5" markerHeight="5" refX="4.8" refY="2.5" orient="auto"><path d="M0 0L5 2.5 0 5Z" fill="#fff"/></marker>
 </defs>
 <rect width="456" height="416" fill="url(#orb-grid)"/>
 <g transform="translate(228 207)" fill="none">
 <circle r="168" stroke="#69d8d1" stroke-width="1.8"/>
 <circle id="orb-inner" stroke="#69d8d1" stroke-width="1.8"/>
 <ellipse id="orb-ref" stroke="#d6b384" stroke-width="1.5" stroke-dasharray="4 5"/>

 <path id="orb-arc" stroke="#ffcb69" stroke-width="3"/>
 <circle id="orb-globe" fill="url(#orb-earth)" stroke="#87d7ff"/>
 <path id="orb-area" fill="#ffcb694f"/>
 <circle r="2.6" fill="white"/>
 <path id="orb-line" stroke="#deeafa" stroke-dasharray="3 3"/>
 <path id="orb-axes" fill="none" stroke="#f2fafa" stroke-width="1" stroke-dasharray="3 3" opacity=".75"/>
 <path id="orb-vr" stroke="#ffb34d" stroke-width="3"/>
 <path id="orb-vt" stroke="#58ffe0" stroke-width="3"/>
 <circle id="orb-a" r="5" fill="#ffcb69"/>
 <circle cx="-168" r="5" fill="#ffcb69"/>
 <g font-size="16" fill="#ffdb98" text-anchor="middle" stroke="#102c40" stroke-width="3" paint-order="stroke">
 <text x="-185" y="6">B</text><text id="orb-a-label" y="6">A</text>
 </g>
 <path id="orb-v" stroke="white" stroke-width="2.2" marker-end="url(#orb-arrow)"/>
 <circle id="orb-dot" r="5.5" fill="white" stroke="#123a50" stroke-width="1.5"/>
 </g>
 <g font-size="15" fill="#dfeffc">
 <text x="16" y="24">轨道面俯视</text><text x="438" y="24" text-anchor="end" fill="#77e2d9">两条圆轨道</text>
 <text x="16" y="400" fill="#ffcc7c">A → B　转移弧</text><text x="438" y="400" text-anchor="end">白箭头　速度</text></g>
 </svg>
 <div class="orb-read"><div>已飞行 / min<b id="orb-clock"></b></div><div>离地 / km<b id="orb-alt"></b></div><div>速率 / km/s<b id="orb-speed"></b></div></div>
 </div>
 <div class="orb-btns"><button type="button" class="orb-start" id="orb-play">播放转移</button><button type="button" data-step="0">A 点</button><button type="button" data-step="500">半程时间</button><button type="button" data-step="1000">B 点</button></div>
 <label>滑行时间占比 <output id="orb-percent"></output><input type="range" id="orb-t" min="0" max="1000" value="300" step="1"></label>
 <div class="orb-dash">从 A 点加速后到 B 点加速前。阴影表示地心连线扫过的面积，虚线表示若不再点火将继续飞过的路径。</div>
 <div class="orb-key">
 <strong>白箭头可以拆成两段</strong>
 <div id="orb-components"></div>
 <p class="orb-note" id="orb-readout"></p>
 </div>
 </div>
 <div>
 <label>起始圆轨道高度 <output id="orb-start-alt"></output><input id="orb-low" type="range" min="200" max="1000" step="50" value="400"></label>
 <label>目标圆轨道高度 <output id="orb-end-alt"></output><input id="orb-high" type="range" min="1200" max="36000" step="100" value="20200"></label>
 <div class="orb-btns"><button type="button" data-high="1200">升至 1,200 km</button><button type="button" data-high="20200">升至 20,200 km</button></div>
 <div id="orb-result"></div>
 <p class="orb-note" id="orb-why"></p>
 <div class="orb-dash">两条圆轨道共面、同向，且目标轨道更高。取球形地球，假设两次加速都沿切向瞬时完成。距离比例随目标高度变化，速度箭头单独定标。忽略阻力、地球扁率、第三体摄动和有限推力损失。</div>
 </div></div>
 <details open><summary>用当前参数手算两次速度增量</summary><div id="orb-manual"></div></details>
 </article>
 <h3 style="margin-top:24px">从牛顿第二定律推到屏幕上的运动</h3>
 <p>把地心作为近似惯性系的原点。设地球平均半径 R ≈ 6,371 km，地球引力参数 μ ≈ 398,600 km³/s²。下式中的 r 是<strong>地心距离</strong>，单位为 km。时间单位是秒。点号表示对时间求导。</p>
 <details open><summary>01　引力指向地心，为什么能把三维问题化为二维？</summary>
 <p>在发动机关机的滑行段，只保留地球引力。把牛顿第二定律两边除以航天器质量，得到加速度。再对单位质量的角动量求导。</p>
 <div class="orb-math"><strong>a</strong> = −μ <strong>r</strong> / r³<br><strong>h</strong> = <strong>r</strong> × <strong>v</strong><br>d<strong>h</strong> / dt = <strong>v</strong> × <strong>v</strong> + <strong>r</strong> × (−μ <strong>r</strong> / r³) = 0</div>
 <p>粗体表示矢量。第一项是同一矢量的叉积，第二项的两个矢量共线。只要角动量非零，位置和速度就始终落在垂直于 <strong>h</strong> 的同一个平面。选取该平面内的极坐标 r、θ，θ 沿运动方向增大。单位径向矢量随 θ 旋转，故其时间导数为 θ̇ 倍的切向单位矢量，切向单位矢量的导数则沿负径向。</p>
 <div class="orb-math">vᵣ = ṙ，v<sub>θ</sub> = rθ̇<br>aᵣ = r̈ − rθ̇² = −μ / r²<br>a<sub>θ</sub> = rθ̈ + 2ṙθ̇ = 0</div>
 <p>将最后一式乘 r，左边正好是 r²θ̇ 的导数。于是 h = r²θ̇ 为常量。扇形面积微元 dA = r²dθ / 2，所以 dA/dt = h/2。点“半程时间”看阴影，它恰好占整个椭圆面积的四分之一。</p>
 </details>
 <details><summary>02　把时间消去，推导圆锥曲线方程</summary>
 <p>想知道轨迹长什么样，可以改用极角作为自变量。令 u = 1/r，撇号表示对 θ 求导。因为 θ̇ = h/r² = hu²，链式法则给出</p>
 <div class="orb-math">ṙ = (−u′/u²) hu² = −hu′<br>r̈ = −hu″θ̇ = −h²u²u″<br>rθ̇² = h²u³</div>
 <p>代回径向方程，得 −h²u²(u″ + u) = −μu²。约去公共因子，方程变为常系数线性方程。它和受恒力作用的无阻尼单自由度振子形式相同，只是这里的自变量变成角度。</p>
 <div class="orb-math">u″ + u = μ/h²<br>u = μ/h² + C cos θ + D sin θ</div>
 <p>把极角零点选在近地点，此处 r 最小、u 最大，故 D = 0。令半通径 p = h²/μ、偏心率 e = Cp，就得到以地心为焦点的轨迹。</p>
 <div class="orb-math">r(θ) = p / (1 + e cos θ)</div>
 <p>e = 0 是圆，0 &lt; e &lt; 1 是椭圆，e = 1 是抛物线，e &gt; 1 是双曲线。椭圆上 θ 取 0 与 π，得近地点半径 rₚ = p/(1 + e)、远地点半径 rₐ = p/(1 − e)。两者相加等于长轴 2a，故 p = a(1 − e²)。</p>
 </details>
 <details><summary>03　为什么只知道地心距离和半长轴，就能算速率？</summary>
 <p>把加速度与速度做点积。左边是单位质量动能的变化率，右边是引力每单位质量做功的功率。利用 <strong>r</strong> · <strong>v</strong> = rṙ，把势能项移到左边。</p>
 <div class="orb-math">d(v²/2)/dt = −μṙ/r²<br>ε = v²/2 − μ/r = 常量</div>
 <p>在椭圆近地点，径向速度为零，因此 vₚ = h/rₚ。用 h² = μa(1 − e²) 和 rₚ = a(1 − e) 消去 h 与 rₚ。</p>
 <div class="orb-math">ε = μ(1 + e) / [2a(1 − e)] − μ / [a(1 − e)]<br>　= −μ/(2a)<br><strong>v² = μ(2/r − 1/a)</strong></div>
 <p>这就是活力公式。圆轨道取 a = r，得到 v = √(μ/r)。当 ε = 0 时达到二体模型的逃逸能量门槛，v = √(2μ/r)。轨迹还须避开地球表面。同一高度上，逃逸速率是圆轨道速率的 √2 倍。速率给出了大小，但速度方向仍要结合轨道几何求解。</p>
 </details>
 <details><summary>04　周期与转移时间怎样从扫过的面积得到？</summary>
 <p>椭圆的半短轴 b = a√(1 − e²)，总面积为 πab。除以恒定的面积速度 h/2，再将 h² = μa(1 − e²) 代入。</p>
 <div class="orb-math">T = 2πab / h = 2π√(a³/μ)<br>T² / a³ = 4π²/μ</div>
 <p>半长轴相同的椭圆有相同周期。本例从低圆轨道升到高圆轨道。转移椭圆与两圆相切，近地点为 A，远地点为 B。对称轴平分面积，所以这段霍曼转移用时 T/2 = π√(a³/μ)。</p>
 </details>
 <details><summary>05　动画为什么不按匀角速度画？</summary>
 <p>从椭圆中心量起，先在半径 a 的辅助圆上取角度 E，称为偏近点角。把圆的纵坐标按 b/a 压缩，再将坐标原点移到焦点，位置变为 x = a(cos E − e)、y = b sin E。</p>
 <p>从近地点扫过的面积等于椭圆中心扇形面积减去焦点偏移产生的三角形面积。前者是 abE/2，后者是 ae·b sin E/2。再用面积速度把面积换回时间。</p>
 <div class="orb-math">A = ab(E − e sin E) / 2 = ht / 2<br>M = 2πt/T = E − e sin E</div>
 <p>动画每帧从时间算出平近点角 M，再用牛顿迭代求 E。对位置求导，得到沿椭圆切线方向的速度。观察程序中的白箭头，远地点附近的速率更小。</p>
 <div class="orb-math">E<sub>新</sub> = E − (E − e sin E − M) / (1 − e cos E)<br>Ė = (2π/T) / (1 − e cos E)<br>vₓ = −a sin E · Ė，vᵧ = b cos E · Ė</div>
 </details>
 <div class="orb-sources">
 <a href="https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec15/" target="_blank" rel="noopener">MIT 动力学 · 中心力与开普勒定律 ↗</a>
 <a href="https://science.nasa.gov/mission/dawn/faq/" target="_blank" rel="noopener">NASA 黎明号 · 霍曼转移和低推力飞行 ↗</a>
 <a href="https://ssd.jpl.nasa.gov/astro_par.html" target="_blank" rel="noopener">JPL · 引力参数 ↗</a>
 <a href="https://ssd.jpl.nasa.gov/planets/phys_par.html" target="_blank" rel="noopener">JPL · 地球平均半径 ↗</a>
 </div>`
 const $ = key => root.querySelector('#orb-'+key)
 const attr = (key,obj) => Object.entries(obj).forEach(([k,v])=>$(key).setAttribute(k,v))
 const mu=398600, R=6371, pi=Math.PI
 const sqrt=Math.sqrt, fmt=v=>v.toFixed(3)
 let frame=null, data
 function update(){
   const low=+$('low').value, high=+$('high').value
   const r1=R+low,r2=R+high,a=(r1+r2)/2,e=(r2-r1)/(r2+r1),b=a*sqrt(1-e*e),k=168/r2
   const v1=sqrt(mu/r1),v2=sqrt(mu/r2),va=sqrt(mu*(2/r1-1/a)),vb=sqrt(mu*(2/r2-1/a))
   const t=pi*sqrt(a**3/mu),d1=va-v1,d2=v2-vb
   data={a,e,b,k,t}
   $('start-alt').value=low+' km'
   $('end-alt').value=high+' km'
   $('low').setAttribute('aria-valuetext',$('start-alt').value)
   $('high').setAttribute('aria-valuetext',$('end-alt').value)
   attr('inner',{r:r1*k})
   attr('globe',{r:R*k})
   attr('ref',{rx:a*k,ry:b*k,cx:-a*e*k})
   attr('arc',{d:`M${r1*k} 0 A${a*k} ${b*k} 0 0 0 -168 0`})
   attr('a',{cx:r1*k})
   attr('a-label',{x:r1*k+17})
   $('result').innerHTML=[
    ['A 点 · 抬高远地点','+'+fmt(d1)+' km/s'],
    ['自由滑行',(t/60).toFixed(1)+' 分钟'],
    ['B 点 · 抬高近地点','+'+fmt(d2)+' km/s'],
    ['合计 Δv',fmt(d1+d2)+' km/s']
   ].map(([key,val])=>`<div class="orb-row"><span>${key}</span><b>${val}</b></div>`).join('')
   $('why').textContent=`初始圆轨道速率为 ${fmt(v1)} km/s。第一次加速后，卫星爬高，部分动能转为势能。到 B 点时速率只剩 ${fmt(vb)} km/s，仍比当地圆轨道所需的 ${fmt(v2)} km/s 慢，所以还要再加速。`
   $('manual').innerHTML=`<p>先把离地高度换成地心距离，取两端半径的平均值作为转移椭圆的半长轴。</p>
   <div class="orb-math">r₁ = 6371 + ${low} = ${r1} km<br>r₂ = 6371 + ${high} = ${r2} km<br>a = (r₁ + r₂)/2 = ${a} km<br>e = (r₂ − r₁)/(r₂ + r₁) ≈ ${e.toFixed(4)}</div>
   <p>在 A 点比较椭圆与内圆的速率，在 B 点比较外圆与椭圆的速率。每处两条轨道相切，可直接对同向速度作差。</p>
   <div class="orb-math">Δv₁ = √[μ(2/r₁ − 1/a)] − √(μ/r₁)<br>≈ ${va.toFixed(5)} − ${v1.toFixed(5)} ≈ ${fmt(d1)} km/s<br>Δv₂ = √(μ/r₂) − √[μ(2/r₂ − 1/a)]<br>≈ ${v2.toFixed(5)} − ${vb.toFixed(5)} ≈ ${fmt(d2)} km/s</div>
   <p>两次点火都使速度增加，合计 Δv 是推进系统要提供的速度增量。末圆轨道速率减去初圆轨道速率却得到 ${fmt(v2-v1)} km/s。差别来自滑行时引力做负功，卫星用动能换取了高度。这里未计入从地面入轨的消耗，读数分别四舍五入。</p>`
   draw()
 }
 function draw(){
   const {a,e,b,k,t}=data, f=+$('t').value/1000,M=pi*f
   let E=M
   for(let i=0;i<8;i++) E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E))
   const c=Math.cos(E),s=Math.sin(E),r=a*(1-e*c),x=a*(c-e)*k,y=-b*s*k
   const rate=pi/t/(1-e*c),vx=-a*s*rate,vy=-b*c*rate
   const ex=x/(r*k),ey=y/(r*k),vr=vx*ex+vy*ey,vt=vx*ey-vy*ex
   const rx=x+5*vr*ex,ry=y+5*vr*ey,tx=x+5*vt*ey,ty=y-5*vt*ex
   attr('vr',{d:`M${x} ${y}L${rx} ${ry}`})
   attr('vt',{d:`M${x} ${y}L${tx} ${ty}`})
   attr('axes',{d:`M${rx} ${ry}L${x+5*vx} ${y+5*vy}L${tx} ${ty}`})
   $('components').textContent='橙色 · 向外 '+fmt(Math.abs(vr))+' km/s　青色 · 沿当地水平 '+fmt(vt)+' km/s'
   $('readout').textContent=(f===0||f===1?'端点处只剩水平速度，白箭头与青线重合。':'白箭头沿椭圆切线，橙色分量让高度增加。')+'此刻已扫过整个椭圆面积的 '+(50*f).toFixed(1)+'%。'
   attr('dot',{cx:x,cy:y})
   attr('line',{d:`M0 0L${x} ${y}`})
   attr('v',{d:`M${x} ${y}l${vx*5} ${vy*5}`})
   attr('area',{d:`M0 0L${a*(1-e)*k} 0A${a*k} ${b*k} 0 0 0 ${x} ${y}Z`})
   $('clock').textContent=(f*t/60).toFixed(1)
   $('alt').textContent=Math.round(r-R)
   $('speed').textContent=fmt(Math.hypot(vx,vy))
   $('percent').value=(100*f).toFixed(1)+'%'
   $('t').setAttribute('aria-valuetext',$('percent').value+'，已滑行 '+$('clock').textContent+' 分钟')
   root.dispatchEvent(new Event('orbitread'))
 }
 function stop(){
   cancelAnimationFrame(frame)
   frame=null
   $('play').textContent=+$('t').value===1000?'重播转移':'播放转移'
 }
 $('play').onclick=()=>{
   if(frame!==null){stop();return}
   const start=performance.now(),initial=+$('t').value===1000?0:+$('t').value
   $('play').textContent='暂停'
   function tick(now){
     $('t').value=Math.min(1000,initial+(now-start)/12)
     draw()
     if(+$('t').value>=1000)stop()
     else frame=requestAnimationFrame(tick)
   }
   frame=requestAnimationFrame(tick)
 }
 $('t').oninput=()=>{stop();draw()}
 $('low').oninput=$('high').oninput=()=>{stop();update()}
 root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{$('t').value=b.dataset.step;stop();draw()})
 root.querySelectorAll('[data-high]').forEach(b=>b.onclick=()=>{$('high').value=b.dataset.high;stop();update()})
 update()
})()
