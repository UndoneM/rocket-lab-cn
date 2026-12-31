(() => {
const root=document.getElementById('coast')
root.innerHTML=`
<p>发动机关机后，为什么箭体还能继续上升？先让一枚探空火箭在竖直方向自由滑行。关机只让推力消失，此刻向上的速度仍在。接下来由重力和空气阻力逐渐消耗它的动能。</p>
<article class="pair">
<div><h3>关机以后还能爬多高？</h3>
<label>关机时的向上速度　<output></output><input type="range" min="20" max="160" value="100" step="5"></label>
<label>阻力系数项 k　<output></output><input type="range" min="0" max="30" value="10"></label>
<p>取关机位置为高度零点。橙色虚线表示真空，青色表示有阻力。图像只画到各自的最高点。</p>
<div class="eq" aria-live="polite"></div></div>
<div><svg viewBox="0 0 440 310" role="img" aria-label="上升高度随时间变化曲线" style="width:100%;background:#102c40;border-radius:12px"></svg>
<label>观察时刻　<output></output><input type="range" min="0" max="100" value="60"></label><b></b></div>
</article>
<h3>第一步　把矢量方程投影到坐标轴</h3>
<p>在小范围内把地面当成平面，水平为 x，向上为 y。先忽略风、阻力和地球自转，取 g = 9.81 m/s²。起点设为原点，初速为 v₀，与水平面成 θ 角。由 m<strong>a</strong> = m<strong>g</strong>，质量约去后只剩向下的加速度。</p>
<div class="eq">ẍ = 0，ÿ = −g<br>ẋ = v₀ cos θ，ẏ = v₀ sin θ − gt<br>x = v₀ t cos θ，y = v₀ t sin θ − gt²/2</div>
<p>先对时间积分得到速度，再积分得到位移。若水平分量不为零，用 t = x/(v₀ cos θ) 消去时间，得到抛物线 y = x tan θ − gx²/(2v₀² cos² θ)。竖直上升时分母为零，要直接用 y(t)。令 ẏ = 0 得到顶点时刻 v₀ sin θ/g，代回高度式，顶点高度为 (v₀ sin θ)²/(2g)。</p>
<h3>第二步　给竖直上升段加上平方阻力</h3>
<p>设空气密度 ρ、阻力系数 Cᴅ、参考面积 A 和质量 m 均不变。令 k = ρCᴅA/(2m)，单位为 m⁻¹。向上为正，阻力总与速度反向，故 dv/dt = −g − kv|v|。在上升段 v ≥ 0，可用链式法则把时间换成高度。</p>
<div class="eq">v dv/dy = −g − kv²<br>H = ∫<sub>0</sub><sup>v₀</sup> v dv/(g + kv²) = ln(1 + kv₀²/g)/(2k)<br>tₚ = ∫<sub>0</sub><sup>v₀</sup> dv/(g + kv²) = arctan(v₀√(k/g))/√(gk)</div>
<p>第一行分离变量，速度从 v₀ 减到 0，交换积分上下限就消去了负号。第一项积分令 u = g + kv²，第二项令 u = v√(k/g)。当 k 趋于 0，用 ln(1+z) ≈ z 可恢复真空结果。把滑块拉到零，两条曲线应当重合。</p>
<details><summary>展开曲线公式与能量校核</summary><p>记 β = arctan(v₀√(k/g))，由分离变量的时间积分可得 arctan(v√(k/g)) = β − t√(gk)。取正切还原速度，再积分得到 y(t) = ln[cos(β − t√(gk))/cos β]/k。它只适用于上升段。用功和能检查，初始动能扣掉阻力耗散后才是顶点重力势能，所以同一起点有阻力时不会飞得更高。</p></details>
<h3>第三步　从局部平面过渡到球形地球</h3>
<p>设 r 为地心距，φ 为地心极角，γ 是速度相对当地水平的仰角。把速度分成径向和切向，就有 ṙ = v sin γ，rφ̇ = v cos γ。地球引力随高度变化，令 g(r) = μ/r²。下面只考虑不自转球形地球、静止大气和平面运动。</p>
<div class="eq">m v̇ = T cos α − D − mg(r) sin γ<br>m v(γ̇ − φ̇) = T sin α + L − mg(r) cos γ</div>
<p>第一行沿速度方向列牛顿第二定律。第二行沿轨迹法向，取抬高航迹角为正。这里 α 表示推力相对速度方向的夹角，T、D、L 分别是推力、阻力和升力。当地水平也随位置转动，因此惯性系内法向加速度是 v(γ̇ − φ̇)。把 φ̇ 代回，便能看出地球曲率的贡献。</p>
<div class="eq">γ̇ = (T sin α + L)/(mv) + (v/r − μ/(vr²)) cos γ</div>
<p>用圆轨道检验符号。令 T、D、L 和 γ 全为零，保持水平飞行要求 γ̇ = 0，恰好给出 v² = μ/r。这个方程在 v = 0 时失去方向定义。下一章直接用位置矢量推导轨道。</p>
<div class="buttons"><a href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ballistic-flight-equations/">NASA · 无阻力弹道 ↗</a><a href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/flight-equations-with-drag/">NASA · 阻力与滑行 ↗</a></div>`
const [v,k,time]=root.querySelectorAll('input'),outs=root.querySelectorAll('output')
function plot(){
 const g=9.81,u=+v.value,c=k.value/10000,r=Math.sqrt(c*g),beta=Math.atan(u*Math.sqrt(c/g)),tp=c?beta/r:u/g,top=u*u/(2*g),t=tp*time.value/100
 const h=x=>c?Math.log(Math.cos(beta-r*x)/Math.cos(beta))/c:u*x-g*x*x/2
 const speed=c?Math.tan(beta-r*t)*Math.sqrt(g/c):u-g*t
 const X=x=>54+350*x*g/u,Y=y=>266-220*y/top
 outs[0].value=u+' m/s';outs[1].value=c.toFixed(4)+' m⁻¹';outs[2].value=t.toFixed(2)+' s'
 root.querySelector('.eq').textContent='顶点 '+h(tp).toFixed(1)+' m，耗时 '+tp.toFixed(2)+' s。比真空低 '+Math.max(0,top-h(tp)).toFixed(1)+' m。'
 root.querySelector('b').textContent='高度 '+h(t).toFixed(1)+' m　向上速度 '+Math.abs(speed).toFixed(1)+' m/s'
 let html='<g fill="#c3e3ea" font-size="14"><text x="10" y="22">高度 / m</text><text x="320" y="304">时间 / s</text>'
 for(let i=0;i<=4;i++){
 const y=Y(i*top/4)
 html+='<path stroke="#375565" d="M54 '+y+'H404"/><text x="47" text-anchor="end" y="'+(y+4)+'">'+(i*top/4).toFixed(0)+'</text><text text-anchor="middle" x="'+X(i*u/g/4)+'" y="283">'+(i*u/g/4).toFixed(1)+'</text>'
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
