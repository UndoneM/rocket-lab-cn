(()=>{
 const {mount,plot,range,presets,teal,blue,rust,ink,fix,label,line,dot,seq}=HandbookStudy
 const {q,el,bind,readouts}=mount('orbits','kepler','04　轨道计算　/　时间与位置','过了一半时间，为什么卫星已经绕过了 90°？',`
 <p>前面的<a href="#orbits">霍曼转移图</a>用时间驱动白点。这里把同一个白点的求解过程展开。从地心向白点连一条线，就像看一根转速不停变化的指针。地心在椭圆的一个焦点，卫星离地心近时转得快，远时转得慢。等时间扫过等面积，通常对应不同的转角。</p>
 <div class="study-grid">
 <figure>${plot('由辅助圆投影到轨道椭圆，比较近似位置和等面积解',320)}
 <figcaption>从右端 A 沿上半椭圆飞向左端 B。青色是地心与卫星的连线扫过的面积，蓝虚线是辅助圆。青点是二分法复核的位置，橙圈是所选迭代步给出的近似位置。两者都在椭圆上。</figcaption></figure>
 <div>${range('起始圆轨道高度',200,1000,400,50,' km')}${range('目标圆轨道高度',1200,36000,20200,100,' km')}${range('半圈滑行时间占比',0,100,30,.1,'%',1)}${range('牛顿迭代步数',0,6,0)}
 ${presets([['半程时间','400,20200,50,0'],['近圆对照','1000,1200,50,0'],['大偏心率','200,36000,20,1'],['到达 B 点',',,100,0']])}<small>高度和时刻与上图双向同步。第 0 步直接把平近点角当作偏近点角。增加步数，观察橙圈怎样靠近青点。</small></div></div>
 <div class="study-metrics"></div><p class="study-note"></p>
 <details open><summary>用当前轨道复算　把角度残差还原成秒和千米</summary>
 <p class="kep-values"></p>
 <div class="scroll-table"><table><caption>每一步先计算残差，再用切线修正 E</caption><thead><tr><th>步数</th><th>E / rad</th><th>时间偏差 / s</th><th>位置差 / km</th></tr></thead><tbody></tbody></table></div>
 <p>各行用完整精度计算，显示值才取舍。正的时间偏差表示这个试算点对应的到达时刻偏晚。位置差取两点间的直线距离。两个点都满足同一条轨道方程，所以只检查“点在不在椭圆上”发现不了时间错误。</p></details>
 <details><summary>从面积推回位置　三个角分别以谁为中心？</summary>
 <p><b>平近点角 M</b> 是一只匀速钟，从近地点开始以 n = √(μ/a³) 计时，M = nt。这里 t 表示从 A 点算起的秒数。<b>偏近点角 E</b> 从椭圆中心 C 量到辅助圆上的点，把它的纵坐标乘 b/a 得到卫星位置。<b>真近点角 ν</b> 才是从地心 F 看到的几何转角。</p>
 <div class="eq">x = a(cos E − e)，y = b sin E<br>r = a(1 − e cos E)，ν = atan2(y, x)<br>b = a√(1 − e²)</div>
 <p>面积微元 dS = (x dy − y dx)/2。把上式的 x 和 y 分别求导，正弦与余弦的平方之和等于 1，剩下一项来自焦点偏移。</p>
 <div class="eq">2 dS = ab[(cos E − e) cos E + sin² E] dE<br>2S/(ab) = ∫₀ᴱ (1 − e cos u) du = E − e sin E</div>
 <p>面积速度恒为 h/2，整圈面积 πab，故 S/(πab) = t/T。把两种面积写法相等，得 M = E − e sin E。当 e &gt; 0 且 0 &lt; E &lt; π 时，E 总比 M 大。从近地点到远地点，经过一半时间时 M = π/2，卫星的 x 坐标已经为负，所以 ν 也超过了 90°。</p></details>
 <details><summary>数值复核　为什么残差相同，近地点附近的位置误差更大？</summary>
 <p>记 f(E) = E − e sin E − M。把 f 在当前估计附近展开到一阶，令切线过零，就得到下一步。另一条独立路线利用 f′ = 1 − e cos E ≥ 1 − e &gt; 0，在 [0,π] 对半缩小根所在的区间。表格用后者迭代 56 次作参照。</p>
 <div class="eq">E<sub>k+1</sub> = E<sub>k</sub> − f(E<sub>k</sub>)/(1 − e cos E<sub>k</sub>)<br>δt = f(E<sub>k</sub>)/n，|δE| ≤ |f(E<sub>k</sub>)|/(1 − e)<br>δs ≈ v |δt|　（小时间差）</div>
 <p>近地点的速度较大，同样的钟差会走出更长的一段弧。圆轨道极限 e → 0 时，焦点回到中心，选定同一参考方向后，三个角重合，第 0 步就得到解。两端点也有 sin E = 0，所以只检查起点和终点很容易漏掉中途的偏差。</p>
 <p>这里检验的是同一二体方程的两种数值解。它们彼此吻合，仍不能衡量非球形引力、推力持续时间或初始状态误差。真实轨道误差需要独立观测与时间基准。</p></details>`,
 [['MIT 16.346 · 第 3 讲 开普勒方程','https://ocw.mit.edu/courses/16-346-astrodynamics-fall-2008/resources/lec_03/'],['JPL · 天文常数','https://ssd.jpl.nasa.gov/astro_par.html']])
 const source=['low','high','t'].map(id=>document.getElementById('orb-'+id)),inputs=[...el.querySelectorAll('input')]
 const {sin,cos,PI,sqrt}=Math
 function render(lo,hi,f,k){
  const a=6371+(lo+hi)/2,e=(hi-lo)/(2*a),n=sqrt(398600/a**3),b=a*sqrt(1-e*e),M=PI*f/100
  const res=x=>x-e*sin(x)-M
  let left=0,right=PI
  for(let j=0;j<56;j++){const z=(left+right)/2;if(res(z)>0)right=z;else left=z}
  const E=f===0?0:f===100?PI:(left+right)/2
  const err=x=>Math.hypot(a*(cos(x)-cos(E)),b*(sin(x)-sin(E)))
  const show=v=>Math.abs(v)<1e-8?'≈ 0':Math.abs(v)<.001?v.toExponential(2):fix(v,3)
  const rows=[M]
  for(let i=0;i<6;i++){const u=rows[i];rows.push(u-res(u)/(1-e*cos(u)))}
  const deg=x=>fix(x*180/PI,2)+'°'
  const nu=Math.atan2(b*sin(E),a*(cos(E)-e)),K=rows[k]
  const X=220,Y=238,R=175,B=b/a*R,F=X+R*e
  const P=x=>[X+R*cos(x),Y-B*sin(x)]
  const [x,y]=P(E),[xx,yy]=P(K),cy=Y-R*sin(E)
  q('svg').innerHTML=label(15,24,'半圈已用时间 '+fix(f,1)+'%','start')+label(423,24,'全椭圆面积的 '+fix(f/2,2)+'%','end',teal)+
   '<path d="M45 238 A175 175 0 0 1 395 238" stroke="'+blue+'" stroke-width="1.6" stroke-dasharray="6 4" fill="none"/>'+
   '<path d="M45 238 A175 '+B+' 0 0 1 395 238" stroke="'+teal+'" stroke-width="3" fill="none"/>'+
   '<path d="M'+F+' 238 H395 A175 '+B+' 0 0 0 '+x+' '+y+'Z" fill="#16887d30"/>'+
   line(45,Y,395,Y,ink)+line(X,Y,x,cy,blue,1.6,'5 3')+line(x,cy,x,y,blue,1.6)+line(F,Y,x,y,teal,2)+
   dot(X,Y,ink,4)+dot(F,Y,blue,4)+dot(x,cy,blue,4)+dot(x,y,teal,5)+
   '<circle cx="'+xx+'" cy="'+yy+'" r="9" stroke="'+rust+'" stroke-width="2.5" fill="none"/>'+
   label(45,261,'B')+label(395,261,'A')+label(X-4,262,'C','end')+label(F+4,262,'F','start',blue)+
   label(220,300,'C　椭圆中心　　　 F　地心焦点', 'middle',ink,15)
  readouts([['匀速钟 M',deg(M)],['辅助圆 E',deg(E)],['地心转角 ν',deg(nu)],['第 '+k+' 步位置差',show(err(K))+' km']])
  q('.study-note').textContent='这一刻，卫星实际的地心转角比匀速钟多 '+deg(nu-M)+'。'+(f===0||f===100?'在两端，三种角相等。把时间调到中途，才能看清区别。':'第 '+k+' 步对应的时间偏差是 '+show(res(K)/n)+' s。调整迭代步数只改变橙圈，青点代表的物理时刻保持不变。')
  q('.kep-values').textContent='两端半径分别为 '+(6371+lo)+' 和 '+(6371+hi)+' km，半长轴 a = '+a+' km，偏心率 e = '+fix(e,6)+'。平均角速度 n = '+n.toExponential(6)+' rad/s，已滑行 '+fix(M/n,1)+' s。把 M = '+fix(M,6)+' rad 作为 E 的初值。'
  q('tbody').innerHTML=rows.map((u,i)=>'<tr'+(i===k?' style="background:#ffedc9"':'')+'><td>'+i+'</td><td>'+fix(u,7)+'</td><td>'+show(res(u)/n)+'</td><td>'+show(err(u))+'</td></tr>').join('')
 }
 let syncing=false
 const update=bind((lo,hi,f,k)=>{
  if(!syncing){
   const values=[lo,hi,Math.round(f*10)]
   const idx=source.findIndex((s,i)=>s.valueAsNumber!==values[i])
   if(idx>=0){
    syncing=true
    source.forEach((s,i)=>s.value=values[i])
    source[idx].dispatchEvent(new Event('input'))
    syncing=false
   }
  }
  render(lo,hi,f,k)
 })
 document.getElementById('orbit2').addEventListener('orbitread',()=>{
  if(syncing)return
  syncing=true
  source.forEach((s,i)=>inputs[i].value=+s.value/(i===2?10:1))
  update();syncing=false
 })
})()
