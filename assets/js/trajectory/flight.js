(() => {
const root=document.getElementById('coast')
if(!root)return
root.innerHTML=`
<style>
#coast .coast-ledger{margin:16px 0 0;padding:16px 0 0;border-top:1px solid #cee0df}
#coast .coast-energy{height:15px;border-radius:4px;overflow:hidden;display:flex;background:#f6f9fb}
#coast .coast-parts{display:flex;gap:6px 22px;flex-wrap:wrap;font-size:14px;margin-top:8px}
#coast .coast-parts span:before{content:'';display:inline-block;background:var(--shade);width:10px;height:10px;margin-right:6px;border-radius:2px}
#coast .coast-compare{padding:14px 18px;border-left:3px solid #245a8a;background:#eef5fb;margin:16px 0 24px}
#coast .coast-formula{display:flex;flex-wrap:wrap;column-gap:25px;row-gap:18px;align-items:center;font-weight:normal}
#coast .coast-formula math{font-size:1.04em}
#coast .coast-key{font-size:14px;color:#3d6271}
@media(max-width:420px){#coast .coast-formula math{font-size:16px}}
</style>
<p>把球向上抛。球一离手，手就不再推它了，可它还会继续上升。火箭关机时若仍有向上的速度分量，也会继续升高。上升过程中，重力势能增加。若有空气阻力，它还会耗散一部分机械能。</p>
<p class="coast-key"><strong>在猎鹰 9 号直播里听到 MECO 时</strong>，先看一级的尾焰，再看两级之间的缝隙。主发动机关机和两级分离是两个事件。<a href="https://science.nasa.gov/blogs/spherex/2025/03/11/launch-vehicle-reaches-max-q-booster-engines-cutoff-3/" target="_blank" rel="noopener">NASA 的 SPHEREx 任务记录 ↗</a> 确认九台梅林发动机结束这一轮工作，两级随后分开。下面把运动简化为竖直上抛，单独观察关机后的能量变化。</p>
<article class="pair">
<div><h3>关机以后还能爬多高？</h3>
<label>关机时的向上速度　<output></output><input type="range" min="20" max="160" value="100" step="5"></label>
<label>单位质量的阻力参数 k　<output></output><input type="range" min="0" max="30" value="10"></label>
<p>以关机位置为高度零点。青线和橙色虚线分别画到当前工况和真空条件下的最高点。试着只增加 k，相当于在同样的空气中让箭体迎风面积变大，质量和阻力系数保持不变。</p>
<div class="eq" aria-live="polite"></div></div>
<div><svg viewBox="0 0 440 320" role="img" aria-label="上升高度随时间变化曲线" style="width:100%;background:#102c40;border-radius:12px"></svg>
<label>观察时刻　<output></output><input type="range" min="0" max="100" value="60"></label><b></b></div>
</article>
<div class="coast-ledger">
<h3>白点所在的时刻，动能去了哪里？</h3>
<div class="coast-energy" aria-hidden="true"></div>
<div class="coast-parts"></div>
<p class="coast-key">色带总长代表关机时每千克的动能。这里假设纯竖直运动，最高点的速度为零。把 k 调到零，顶点处的势能增量恰好占满色带。下方的斜抛算例说明，带水平速度时结论会变。</p>
</div>
<h3>第一步　把矢量方程投影到坐标轴</h3>
<p>在小范围内把地面当成平面，水平为 x，向上为 y。先忽略风、阻力和地球自转，取 g = 9.81 m/s²。起点设为原点，初速为 v₀，与水平面成 θ 角。由 m<strong>a</strong> = m<strong>g</strong>，质量约去后只剩向下的加速度。</p>
<div class="eq">ẍ = 0，ÿ = −g<br>ẋ = v₀ cos θ，ẏ = v₀ sin θ − gt<br>x = v₀ t cos θ，y = v₀ t sin θ − gt²/2</div>
<p>先对时间积分得到速度，再积分得到位移。若水平分量不为零，用 t = x/(v₀ cos θ) 消去时间，得到抛物线 y = x tan θ − gx²/(2v₀² cos² θ)。竖直上升时分母为零，要直接用 y(t)。令 ẏ = 0 得到顶点时刻 v₀ sin θ/g，代回高度式，顶点高度为 (v₀ sin θ)²/(2g)。</p>
<div class="coast-compare"><strong>反例　以 100 m/s 斜向上抛，顶点还剩多少动能？</strong><p>忽略阻力，取 θ = 30°。向上分量只有 50 m/s，故最高点比起点高 50²/(2 × 9.81) ≈ 127.4 m。水平分量仍为 100 cos 30° ≈ 86.6 m/s。速度的平方决定动能，顶点仍有初始动能的 75%。</p>
<div class="coast-energy" role="img" aria-label="斜抛顶点仍有四分之三的动能，另四分之一转为重力势能"><span style="width:75%;background:#245a8a"></span><span style="width:25%;background:#008472"></span></div>
<div class="coast-parts"><span style="--shade:#245a8a">剩余动能 3,750 J/kg</span><span style="--shade:#008472">势能增量 1,250 J/kg</span></div></div>
<h3>第二步　给竖直上升段加上平方阻力</h3>
<p>现在限定 θ = 90°，v₀ 就是滑块给出的竖直初速。设空气静止，密度 ρ、阻力系数 Cᴅ、参考面积 A 和质量 m 均不变。用相对空气的速率 V 求动压 q = ρV²/2，阻力大小 D = qCᴅA。这里 V = |v|。除以质量后，D/m = kv²，其中 k = ρCᴅA/(2m)，单位为 m⁻¹。向上为正，阻力总与速度反向，故 dv/dt = −g − kv|v|。在上升段 v ≥ 0，可用链式法则把时间换成高度。</p>
<div class="eq coast-formula">
<math><mi>v</mi><mfrac><mrow><mi>d</mi><mi>v</mi></mrow><mrow><mi>d</mi><mi>y</mi></mrow></mfrac><mo>=</mo><mo>−</mo><mi>g</mi><mo>−</mo><mi>k</mi><msup><mi>v</mi><mn>2</mn></msup></math>
<math><mi>H</mi><mo>=</mo><msubsup><mo>∫</mo><mn>0</mn><msub><mi>v</mi><mn>0</mn></msub></msubsup><mfrac><mrow><mi>v</mi><mi>d</mi><mi>v</mi></mrow><mrow><mi>g</mi><mo>+</mo><mi>k</mi><msup><mi>v</mi><mn>2</mn></msup></mrow></mfrac></math>
<math><mi>H</mi><mo>=</mo><mfrac><mrow><mi>ln</mi><mo>(</mo><mn>1</mn><mo>+</mo><mi>k</mi><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>/</mo><mi>g</mi><mo>)</mo></mrow><mrow><mn>2</mn><mi>k</mi></mrow></mfrac></math>
<math><msub><mi>t</mi><mi>p</mi></msub><mo>=</mo><msubsup><mo>∫</mo><mn>0</mn><msub><mi>v</mi><mn>0</mn></msub></msubsup><mfrac><mrow><mi>d</mi><mi>v</mi></mrow><mrow><mi>g</mi><mo>+</mo><mi>k</mi><msup><mi>v</mi><mn>2</mn></msup></mrow></mfrac></math>
<math><msub><mi>t</mi><mi>p</mi></msub><mo>=</mo><mfrac><mrow><mi>arctan</mi><mo>(</mo><msub><mi>v</mi><mn>0</mn></msub><msqrt><mi>k</mi><mo>/</mo><mi>g</mi></msqrt><mo>)</mo></mrow><msqrt><mi>g</mi><mi>k</mi></msqrt></mfrac></math>
</div>
<p>上式含 k 的对数解与反正切解针对 k &gt; 0。速度从 v₀ 减到 0，交换积分上下限就消去了负号。求高度 H 时令 u = g + kv²，求时间 tₚ 时令 u = v√(k/g)。当 k 趋于 0，利用 ln(1+z) ≈ z 和 arctan z ≈ z，可得 H = v₀²/(2g)，tₚ = v₀/g。把滑块拉到零，两条曲线就会重合。</p>
<details><summary>展开曲线公式与能量校核</summary><p>记 β = arctan(v₀√(k/g))，由分离变量的时间积分可得 arctan(v√(k/g)) = β − t√(gk)。取正切还原速度，再积分得到 y(t) = ln[cos(β − t√(gk))/cos β]/k。它只适用于上升段。用功和能检查，初始动能扣掉阻力耗散后才是顶点重力势能，所以同一起点有阻力时不会飞得更高。</p></details>
<h3>第三步　从局部平面过渡到球形地球</h3>
<p>设 r 为地心距，φ 为地心极角，γ 是速度相对当地水平的仰角。把速度分成径向和切向，就有 ṙ = v sin γ，rφ̇ = v cos γ。地球引力随高度变化，令 g(r) = μ/r²。下面只考虑不自转球形地球、静止大气和平面运动。</p>
<div class="eq">m v̇ = T cos α − D − mg(r) sin γ<br>m v(γ̇ − φ̇) = T sin α + L − mg(r) cos γ</div>
<p>第一行沿速度方向列牛顿第二定律。第二行沿轨迹法向，取抬高航迹角为正。这里 α 从速度方向量到推力方向，推力偏向抬高航迹的一侧时为正，T、D、L 分别是推力、阻力和升力。当地水平也随位置转动，因此惯性系内法向加速度是 v(γ̇ − φ̇)。把 φ̇ 代回，便能看出地球曲率的贡献。</p>
<div class="eq">γ̇ = (T sin α + L)/(mv) + (v/r − μ/(vr²)) cos γ</div>
<p>用圆轨道检验符号。令 T、D、L 和 γ 全为零，保持水平飞行要求 γ̇ = 0，恰好给出 v² = μ/r。这个方程在 v = 0 时失去方向定义。下一节直接用位置矢量推导轨道。</p>
<div class="buttons"><a href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ballistic-flight-equations/">NASA · 无阻力弹道 ↗</a><a href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/flight-equations-with-drag/">NASA · 阻力与滑行 ↗</a></div>`
const [v,k,time]=root.querySelectorAll('input'),outs=root.querySelectorAll('output')
function plot(){
 const g=9.81,u=+v.value,c=k.value/10000,r=Math.sqrt(c*g),beta=Math.atan(u*Math.sqrt(c/g)),tp=c?beta/r:u/g,top=u*u/(2*g),t=tp*time.value/100
 const h=x=>c?Math.log(Math.cos(beta-r*x)/Math.cos(beta))/c:u*x-g*x*x/2
 const speed=c?Math.tan(beta-r*t)*Math.sqrt(g/c):u-g*t
 const kinetic=speed*speed/2,potential=g*h(t),initial=u*u/2
 const shares=[['动能',kinetic,'#245a8a'],['势能增量',potential,'#008472'],['阻力耗散',Math.max(0,initial-kinetic-potential),'#db8430']]
 root.querySelector('.coast-energy').innerHTML=shares.map(([,value,color])=>'<span style="width:'+100*value/initial+'%;background:'+color+'"></span>').join('')
 root.querySelector('.coast-parts').innerHTML=shares.map(([name,value,color])=>'<span style="--shade:'+color+'">'+name+' '+value.toFixed(1)+' J/kg（'+(100*value/initial).toFixed(1)+'%）</span>').join('')
 const X=x=>54+350*x*g/u,Y=y=>266-220*y/top
 outs[0].value=u+' m/s';outs[1].value=c.toFixed(4)+' m⁻¹';outs[2].value=t.toFixed(2)+' s'
 for(const [i,input] of [v,k,time].entries()) input.setAttribute('aria-valuetext',outs[i].value)
 root.querySelector('.eq').textContent='顶点 '+h(tp).toFixed(1)+' m，耗时 '+tp.toFixed(2)+' s。比真空低 '+Math.max(0,top-h(tp)).toFixed(1)+' m。'
 root.querySelector('b').textContent='高度 '+h(t).toFixed(1)+' m　向上速度 '+Math.abs(speed).toFixed(1)+' m/s'
 let html='<g fill="#c3e3ea" font-size="14"><text x="10" y="22">高度 / m</text><text x="320" y="313">时间 / s</text>'
 for(let i=0;i<=4;i++){
 const y=Y(i*top/4)
 html+='<path stroke="#375565" d="M54 '+y+'H404"/><text x="47" text-anchor="end" y="'+(y+4)+'">'+(i*top/4).toFixed(0)+'</text><text text-anchor="middle" x="'+X(i*u/g/4)+'" y="291">'+(i*u/g/4).toFixed(1)+'</text>'
 }
 function curve(fn,end,color,dash){
 let d=''
 for(let i=0;i<=100;i++){const a=end*i/100;d+=(i?'L':'M')+X(a)+' '+Y(fn(a))}
 return '<path d="'+d+'" stroke="'+color+'" stroke-dasharray="'+dash+'" fill="none" stroke-width="3"/>'
 }
 root.querySelector('svg').innerHTML=html+'</g>'+curve(x=>u*x-g*x*x/2,u/g,'#ffca74','6 5')+curve(h,tp,'#54e5ce','none')+'<circle cx="'+X(t)+'" cy="'+Y(h(t))+'" r="6" fill="white"/>'
}
root.oninput=plot
plot()
})()
