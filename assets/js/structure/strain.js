(()=>{
 const {mount,plot,range,presets,teal,ink,rust,fix,label,line,dot,seq,chart}=HandbookStudy
 const {q,bind,readouts}=mount('design','strain','01　结构测量　/　闭口圆筒','只看四片应变片，能把内压、轴力和弯矩分开吗？',`
 <p>在同一截面沿箭体轴线贴四片应变片。对筒体施加轴向压力，四片一起缩短。把它弯成弓形，外弧伸长、内弧缩短。于是可以用<b>对侧之和找共同变化，用对侧之差找弯曲</b>。困难在于，内压和温度也会使四个读数一起变。</p>
 <div class="study-grid">
 <figure>${plot('四片轴向应变片的方位与沿圆周展开的应变曲线',465)}
 <figcaption>上图沿筒轴看截面，青色半径指向弯曲引起的最大拉应力方向。弯矩为零时不画半径。若轴向压力足够大，这一侧的总应力也可能为压应力。读数用 με，正号表示相对零点的伸长。下图把圆周从右侧剪开摊平。橙点是合成读数，青线为最小二乘拟合，虚线给出未加读数偏差时的应变。</figcaption></figure>
 <div>${range('内外压差 p',0,200,100,10,' kPa')}${range('外加轴向压力 N',0,400,200,10,' kN')}${range('弯矩幅值 B',0,180,100,5,' kN·m')}${range('弯曲拉伸侧方位 φ',0,360,30,5,'°')}${range('四片共同零漂',-100,100,0,5,' με')}${range('仅 0° 测点附加偏差',-100,100,0,5,' με')}
 ${presets([['基准','100,200,100,30,0,0'],['只加内压','100,0,0,0,0,0'],['纯弯曲','0,0,100,0,0,0'],['共同漂移','100,200,100,30,50,0'],['单片偏差','100,200,100,30,0,50']])}
 <small>虚拟闭口试筒，平均半径 R = 1 m，壁厚 t = 5 mm，弹性模量 E = 70 GPa，泊松比 ν = 0.30。反算时已知压差，假定仪表无偏差。</small></div></div>
 <div class="study-metrics"></div><p class="study-note"></p>
 <details open><summary>从截面平衡算到应变片读数</summary>
 <p>令 θ 从右侧逆时针量起。薄壁上的小条面积 dA ≈ Rt dθ，关于直径的截面二次矩 I = ∫(R cos θ)² dA ≈ πR³t。定义 B 为非负弯矩大小，φ 指弯曲引起的最大拉应力方向，与弯矩矢量相差 90°。外加轴向力以压缩为正，拉应力取正。反算轴压力为负表示推断为受拉。</p>
 <div class="eq">A ≈ 2πRt，I ≈ πR³t<br>σ<sub>θ</sub> = pR/t<br>σ<sub>z</sub>(θ) = pR/(2t) − N/A + (BR/I) cos(θ − φ)</div>
 <p>封头把内压变成轴向拉力，筒壁还被沿圆周拉伸。环向拉伸会使轴向收缩，因此不能把轴向应变直接乘 E 当成轴向应力。忽略径向应力，按平面应力本构关系写出</p>
 <div class="eq">Eε<sub>z</sub> = σ<sub>z</sub> − νσ<sub>θ</sub><br>ε<sub>z</sub>(θ) = c + u cos θ + v sin θ<br>Ec = (½ − ν)pR/t − N/A<br>(u, v) = BR/(EI) · (cos φ, sin φ)</div>
 <p class="strain-calc"></p>
 </details>
 <details><summary>反算与残差　为什么四片只能给出三个独立系数？</summary>
 <p>令 0°、90°、180°、270° 四个读数依次为 a、b、d、f。代入下式前先乘以 10⁻⁶，把微应变转换为无量纲应变。设计矩阵 H 的每行是 [1, cos θ, sin θ]。让平方残差之和最小，令各偏导为零，得到 HᵀHβ = Hᵀε，其中 β = [c,u,v]ᵀ。等间隔四点使三列相互正交，HᵀH = diag(4,2,2)，可以直接写出逆解。</p>
 <div class="eq">ĉ = (a + b + d + f)/4<br>û = (a − d)/2，v̂ = (b − f)/2<br>N̂ = A[(½ − ν)pR/t − Eĉ]<br>B̂ = EI √(û² + v̂²)/R，φ̂ = atan2(v̂, û)</div>
 <p>独立的第四个组合 δ = (a − b + d − f)/4 留给校验。四个拟合残差恰为 [δ, −δ, δ, −δ]，均方根是 |δ|。若只有一片多读 50 με，残差均方根为 12.5 με。它能提示不一致，却不能只凭这一个数认定是哪片坏了。真实的二阶周向变形也可能产生同样的残差。</p>
 <p>四片共同偏大 50 με 时，反算的轴压力少了 EA × 50 × 10⁻⁶ ≈ 110 kN，残差却依然为零。若压差也未知，p 与 N 在四个测点的响应形状完全相同，增加同向测点仍解不开。可增加独立压差记录、环向应变及温度补偿，分别检查载荷和零点。</p>
 <p>这里假定等厚、各向同性、远离接头且截面保持平面。加强筋、开孔、焊趾、失稳和局部温差会破坏假设。要判断局部强度，仍需知道测点与细节的距离、方向和实际应力集中。</p></details>`,
 [['MIT 3.11 · 压力容器与双向应变','https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_pv/'],['MIT 3.11 · 梁的弯曲应力','https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_bstress/']])
 const A=2*Math.PI*.005,I=A/2,deg=Math.PI/180
 bind((p,N,B,phi,drift,bad)=>{
  // kN and metres give kPa. A microstrain corresponds to 70 kPa.
  const mean=(40*p-N/A)/70,amp=B/(70*I)
  const actual=x=>mean+amp*Math.cos((x-phi)*deg)
  const m=seq(4,i=>actual(i*90)+drift+(i?0:bad))
  const c=m.reduce((a,b)=>a+b)/4,u=(m[0]-m[2])/2,v=(m[1]-m[3])/2
  const force=A*(40*p-70*c),moment=70*I*Math.hypot(u,v),err=Math.abs(m[0]-m[1]+m[2]-m[3])/4
  const fit=x=>c+u*Math.cos(x*deg)+v*Math.sin(x*deg)
  const lim=Math.max(100,100*Math.ceil((Math.abs(mean)+amp+Math.abs(drift)+Math.abs(bad))/100))
  const {axes,X,Y,curve}=chart([0,90,180,270,360],[-lim,-lim/2,0,lim/2,lim],'圆周方位 θ / °','轴向应变 / με')
  const positions=[[288,92,354,97],[220,24,116,27],[152,92,85,97],[220,160,332,165]]
  q('svg').innerHTML='<circle cx="220" cy="92" r="68" fill="#e6f1f2" stroke="#396271" stroke-width="5"/>'+line(150,92,290,92)+line(220,24,220,160)+
   (B?line(220,92,220+64*Math.cos(phi*deg),92-64*Math.sin(phi*deg),teal,4):'')+
   positions.map(([x,y,l,h],i)=>dot(x,y,rust,6)+label(l,h,i*90+'°　'+(m[i]>0?'+':'')+fix(m[i],1), 'middle',ink,14)).join('')+
   '<g transform="translate(0 175)">'+axes+curve(actual,ink,2,'5 4')+curve(fit)+m.map((z,i)=>dot(X(90*i),Y(z),rust)).join('')+'</g>'
  readouts([['反算轴压力',fix(force,1)+' kN'],['反算弯矩',fix(moment,1)+' kN·m'],['拉伸侧方位',moment<1e-7?'无确定方向':fix(Math.round(((Math.atan2(v,u)/deg+360)%360)*10)%3600/10,1)+'°'],['残差均方根',fix(err,2)+' με']])
  q('.study-note').textContent='按仪表读数反算，轴压力偏差 '+fix(force-N,1)+' kN，弯矩幅值偏差 '+fix(moment-B,1)+' kN·m。'+(bad?'单片异常同时进入均值和对侧差，拟合曲线无法穿过全部测点。':drift?'四个点仍落在同一条正弦曲线上。共同零漂改变了轴力读数，差分弯矩却完全看不出来。':'四点与模型相容。切换到“共同漂移”，对照轴压力和残差能否同时发现问题。')
  q('.strain-calc').textContent='按当前载荷，内压在轴向贡献 '+fix(40*p/70,1)+' με，外力贡献 '+fix(-N/(70*A),1)+' με。两项相加得 '+fix(mean,1)+' με，再叠加幅值 '+fix(amp,1)+' με 的弯曲应变。1 με 表示每米伸缩 1 μm。'
 })
})()
