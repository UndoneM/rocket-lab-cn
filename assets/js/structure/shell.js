(()=>{
 const {fix:f,plot,range,presets,teal,blue,rust,ink,line,dot,label:L,path,seq,chart}=HandbookStudy
 const {PI,sqrt}=Math
 const card=BurnCase.mount('design','shell','B1　载荷与薄壳','从推力架往上切，哪一圈筒壁最先起皱？',`
 <p>把二级简化成一根从底部受推的圆筒。望远镜集中在顶端，其余质量沿筒长均匀分布。用一把想象的刀横切箭体，只留下切口上方的部分。下方筒壁推着它走，切口越低，需要推动的质量越多。</p>
 <div class="study-grid"><figure>${plot('可移动的截面、上方质量和沿轴线分布的压缩内力',315)}
 <figcaption>虚线在筒身和轴力图上处于相同高度。青色部分随切口上移而缩小。右图横向宽度表示轴向压力的大小。切到顶端仍要支承望远镜。</figcaption></figure>
 <div>${range('从筒底向上的截面位置',0,100,25,5,' %')+range('壁厚 h',.5,3,1.5,.1,' mm',1)+range('假设的临界载荷保留比例 κ',20,100,50,5,' %')}
 ${presets([['基准截面','25,1.5,50'],['切到顶部','100,1.5,50'],['底部薄壁','0,0.6,35'],['理想筒底','0,1.5,100']])}
 <small>无内压、无加筋，假定每个截面沿圆周均匀受压，轴力沿筒长变化。取中面半径 R = 1,200 mm，弹性模量 E = 70,000 MPa，泊松比 ν = 0.33，屈服强度取 250 MPa。改变壁厚时暂时固定总质量。</small></div></div>
 <div class="study-metrics"></div>
 <h5>一　先求截面合力，后求局部应力</h5>
 <div class="eq">ξ = z/L　　m上 = m镜 + (m − m镜)(1 − ξ)<br>N = m上 F/m　　A ≈ 2πRh　　σ压 = N/A</div>
 <p class="shell-cut"></p>
 <p>这里的 N 和 σ压 均以压缩为正。m 是当前总质量，F 是轴向推力。忽略阻力、相对运动和重力梯度，沿推力方向取正。设重力加速度在此方向的分量为 g轴，整箭加速度 a = F/m + g轴。切口上方满足 N + m上 g轴 = m上 a，消去 g轴，得到 N = m上 F/m。若把发动机全部推力压在每一圈筒壁上，顶端截面的错误结果会是实际需求的 <strong class="shell-factor"></strong>。反过来，利用实际测点辨认轴压和弯曲，可看<a href="#strain">四片应变片的反算</a>。</p>
 <h5>二　材料仍在弹性范围内，筒壁为何会失稳？</h5>
 <div class="study-grid"><figure>${plot('轴压应力与理想、折减后屈曲应力随壁厚的变化')}
 <figcaption>橙线是当前截面压应力，蓝虚线是理想临界应力，青线是乘 κ 后的示例值。若两条实线相交，交点处的压应力恰好达到折减后的临界值。图中只画出 0.5 至 3 mm。</figcaption></figure>
 <div><p>壳壁向外鼓起要弯曲，也要拉长圆周。轴向压力却可以在鼓起时做功。当微小起皱不再需要额外能量，原来的直筒形状就失去稳定性。</p>
 <div class="eq">σ经典 = Eh / [R√(3(1−ν²))]<br>σ示例 = κσ经典<br>利用比 = σ压 / σ示例</div>
 <p class="shell-critical"></p><p class="shell-threshold"></p></div></div>
 <p class="study-note"><b>反例　把厚度减半。</b>　截面积减半，应力翻倍。与此同时，理想临界应力降到原来的一半。保持截面载荷、半径和 κ 不变，屈曲利用比将变为四倍。<span class="shell-half"></span></p>
 <details><summary>推导经典解　为何既不能起很密的皱，也不能只鼓一个大包？</summary>
 <div class="study-grid"><figure>${plot('轴对称波数与屈曲线载荷，显示弯曲与环向拉伸的竞争')}
 <figcaption>横轴是波数与最优波数之比。蓝色表示弯曲代价，橙色表示环向伸缩代价。两者相加得到青线。纵轴用经典临界线载荷归一化。</figcaption></figure>
 <div><p>取足够长的完美薄筒，在远离边缘处试一个轴对称微扰 w = W sin(kz)。每单位面积的弯曲能与 D(w″)²/2 成正比，环向应变约为 w/R，轴向线载荷 n 在斜率出现时释放 n(w′)²/2。D 是单位宽度的抗弯刚度。</p>
 <div class="eq">D = Eh³ / [12(1−ν²)]<br>ΔΠ̄ = W²(Dk⁴ + Eh/R² − nk²)/4</div></div></div>
 <p>一个波长内正弦和余弦的平方平均值均为 1/2。令二次能量系数为零，得到 n(k) = Dk² + Eh/(R²k²)。对 k 求极小值，两项相等，k* = [Eh/(DR²)]<sup>1/4</sup>。最小线载荷 2√(DEh)/R 再除以 h，得到上面的经典应力。</p>
 <p class="shell-wave"></p>
 <p>这里用一个轴对称波形说明经典值的来源。实际圆筒可能出现非轴对称菱形波、端部局部屈曲或整体弯曲。受内压的封闭贮箱还要叠加轴向拉应力，稳定性需重新处理。κ 只是参数敏感性假设，不能当作 NASA 推荐值或安全系数。</p></details>
 <h5>三　拿一件真试件检查模型的边界</h5>
 <div class="study-grid"><figure>${plot('NASA CTA8.3 在压弯组合载荷下的临界载荷预测与试验对照',295)}
 <figcaption>NASA/TM-20210024768，CTA8.3 最终载荷序列 LS12。1 kip = 1,000 lbf ≈ 4.448 kN。这里的试件与上方算例相互独立。</figcaption></figure>
 <div><p>2019 年 12 月 19 日，NASA 对夹层复合材料圆筒施加组合轴压和弯矩。试验报告给出失效载荷 432.0 kip，为完美圆筒线性预测值的 86.4%。据此反算线性预测约 500 kip。</p>
 <p>引入实测制造偏差的非线性模型，试前预测为 462.4 kip，仍比实测高 (462.4 − 432)/432 ≈ 7.04%。预测的起皱位置也与试验有别。</p><p>事后换用装上试验台并施加初始载荷时测得的径向偏差，模型算出 431.6 kip，与实测相差约 0.09%。这是利用试验信息回算的结果。几何输入的变化能改变判读，不能把这个误差或 86.4% 移植给上方光筒。</p></div></div>`,
 [['NASA SP-8007 Rev. 2 · 薄壁圆筒稳定性','https://ntrs.nasa.gov/citations/20205011530'],['NASA · 试前预测与实测','https://ntrs.nasa.gov/api/citations/20210024768/downloads/NASA-TM-20210024768.pdf#page=34'],['NASA · CTA8.3 压弯试验，试后复核','https://ntrs.nasa.gov/api/citations/20210024768/downloads/NASA-TM-20210024768.pdf#page=60']])
 const {q,el,readouts}=card,[cut,stress,wave,experiment]=el.querySelectorAll('svg')
 const R=1200,E=70000,nu=.33,C=E/(R*sqrt(3*(1-nu*nu)))
 cut.classList.add('bc-dark')
 const a=chart([.5,1,1.5,2],[0,.5,1,1.5,2,2.5],'相对波数 k / k*','线载荷 / 经典临界线载荷')
 wave.innerHTML=a.axes+a.curve(r=>.5*r*r,blue,2,'4 4')+a.curve(r=>.5/(r*r),rust,2,'4 4')+a.curve(r=>(r*r+1/(r*r))*.5,teal)+dot(a.X(1),a.Y(1))
 experiment.innerHTML=[['完美筒 · 线性反算',500,blue],['试前 · 制造偏差',462.4,rust],['压弯试验',432,teal],['事后 · 安装偏差回算',431.6,ink]].map(([s,v,c],i)=>{
  const y=30+i*68
  return L(18,y,s,'start')+L(418,y,v+' kip','end',c)+line(18,y+21,418,y+21,'#dce6e8',15)+line(18,y+21,18+400*v/500,y+21,c,15)
 }).join('')
 BurnCase.bind(card,({force,payload,acc,kg},z,h,percent)=>{
  const upper=payload+(kg-payload)*(1-z/100),N=upper*acc,k=percent/100
  const area=2*PI*R*h,s=N/area,limit=C*h*k,util=s/limit
  const y=255-1.79*z,X=n=>224+n/force*175,white='#def3fd',mint='#78ded0',gold='#ffd084'
  cut.innerHTML=L(81,24,'上方自由体','middle',white)+L(304,24,'截面压力 / kN','middle',white)+
   `<path d="M36 76h98v179H36Z" fill="#264a63" stroke="#91baca" stroke-width="2"/>
   <path d="M37 76h96V${y}H37Z" fill="#238e88"/>
   <rect x="36" y="38" width="98" height="32" fill="#40789d" rx="6"/>`+
   L(85,59,'499.9 kg','middle',white)+line(85,295,85,262,gold,3)+path([[78,270],[85,261],[92,270]],gold,3)+
   line(224,76,224,255,white)+line(224,255,404,255,white)+
   `<path fill="#238e88" fill-opacity=".4" d="M224 76H${X(payload*acc)}L399 255H224Z"/>`+
   line(X(payload*acc),76,399,255,mint,3)+line(15,y,417,y,gold,2,'6 4')+dot(X(N),y,gold,5,ink)+
   L(307,55,'当前 '+f(N/1000,2)+' kN','middle',gold)+
   L(173,82,'顶端','middle',white)+L(173,257,'底端','middle',white)+L(224,279,'0','middle',white)+
   L(399,279,f(force/1000,1),'middle',white)+L(85,309,'F','middle',gold)
  readouts([['截面压力',f(N/1e3,3)+' kN'],['平均压应力',f(s,3)+' MPa'],['屈曲利用比',f(util,3)],['屈服利用比',f(s/250,4)]])
  q('.shell-cut').textContent=`截面上方质量 ${f(upper,1)} kg，乘 ${f(acc,4)} m/s² 得 ${f(N,1)} N。摊在周长 2π × 1,200 mm、厚 ${f(h,1)} mm 的薄环上，面积约 ${f(area,1)} mm²。每平方毫米分到 ${f(s,3)} N，即 ${f(s,3)} MPa。`
  q('.shell-factor').textContent=f(kg/payload,1)+' 倍'
  const b=chart([.5,1,1.5,2,2.5,3],[0,30,60,90,120],'壁厚 / mm','压应力 / MPa')
  stress.innerHTML=b.axes+b.curve(x=>N/(2*PI*R*x),rust)+b.curve(x=>C*x,blue,2,'6 4')+b.curve(x=>C*x*k,teal)+line(b.X(h),40,b.X(h),228,ink,1.5,'3 4')+dot(b.X(h),b.Y(s),rust)+dot(b.X(h),b.Y(limit),teal)
  q('.shell-critical').textContent=`经典值 ${f(C*h)} MPa，乘 ${f(k)} 得 ${f(limit)} MPa。当前压应力是该值的 ${f(util*100,1)}%，${util>=1?'已达到或超过':'尚未达到'}假设的屈曲界限。对照 250 MPa 的材料屈服强度，两种判据相差很大。`
  const hCrit=sqrt(N/(2*PI*R*C*k))
  q('.shell-threshold').textContent=`令利用比等于 1，解得临界厚度 h* = √[N / (2πRκC)] ≈ ${f(hCrit,3)} mm，其中 C = σ经典/h ≈ ${f(C,2)} MPa/mm。${hCrit<.5?'交点在图左侧，所示范围内利用比均小于 1。':hCrit>3?'交点在图右侧，所示范围内利用比均大于 1。':'图中的空心圆标出交点，厚度越小，利用比越大。'}实际设计还要考虑安全系数等要求。`
  if(hCrit>=.5&&hCrit<=3)stress.innerHTML+=dot(b.X(hCrit),b.Y(C*hCrit*k),'none',7,ink)
  q('.shell-half').textContent=`当前值由 ${f(util,3)} 变到 ${f(4*util,3)}。`
  const D=E*h**3/(12*(1-nu**2)),w=(E*h/(D*R**2))**.25
  q('.shell-wave').textContent=`当前 D = ${f(D,1)} N·mm，k* = ${f(w,5)} mm⁻¹，对应波长 2π/k* ≈ ${f(2*PI/w,1)} mm。最小线载荷为 ${f(C*h*h,2)} N/mm。`
 })
})()
