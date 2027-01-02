// Hamilton convention. The columns of R_IB are the three body axes in inertial coordinates.
(()=>{
 const {study}=EngineReview
 const {range,presets,fix:f,line,path,dot,label:L,seq}=HandbookStudy
 const {cos,sin,hypot,atan2,abs,PI}=Math,r=PI/180
 const {q,bind,readouts,charts:[scene,sky],say}=study('attitude-book','attitude','姿态几何　/　刚体与视轴','望远镜对准了同一颗星，照片为什么还会旋转？',`
 <p>在镜筒口画一根指向恒星的箭头，再在探测器上画一条横线。第一根规定视轴，第二根决定照片里的“向右”。即使恒星一直落在正中央，绕镜筒转动仍会把画面转斜。描述一个刚体需要同时给出这两条互相垂直的方向。</p>
 <div class="study-grid"><figure>${HandbookStudy.plot('可横拖观察的望远镜三维投影，显示机体三轴、目标视轴与旋转路径',370)}
 <figcaption>示意机体的 +X 为镜筒视轴，+Y 沿翼板，+Z 补成右手系。虚线为目标方向，细弧为视轴端点的轨迹。横拖图形改变观察方位，姿态数值保持不变。</figcaption></figure>
 <div>${range('偏航 ψ　绕 Z',-180,180,45,1,'°')+range('俯仰 θ　绕 Y',-90,90,30,1,'°')+range('滚转 φ　绕 X',-180,180,20,1,'°')+range('绕等效轴的转动进度',0,100,70,1,'%')+range('观察方位',-180,180,155,1,'°')}
 ${presets([['复合转动','45,30,20,70,155'],['只滚转','0,0,90,100,155'],['顺序对照','90,90,0,100,155'],['奇异 A','50,90,20,100,155'],['奇异 B','80,90,50,100,155']])}
 <div class="eng-buttons"><button type="button" class="att-play">播放转动</button><button type="button" class="att-mission"></button><button type="button" class="att-order" aria-pressed="false">交换乘法顺序</button></div></div></div>
 <div class="study-metrics"></div><p class="att-status eng-line"></p>
 <h5>一　先定义坐标，再读矩阵的列</h5>
 <p>惯性系 I 固定在远方星空，机体系 B 随望远镜运动。把同一向量的机体系分量写成列向量，左乘 R 得到惯性系分量。下式按默认顺序推导。令 R 为从单位姿态出发的主动旋转矩阵，按右手定则绕固定轴转动。矩阵最右边的动作最先发生。</p>
 <div class="eq">vᴵ = R vᴮ　　R = Rz(ψ) Ry(θ) Rx(φ)<br>R eₓ = (cos ψ cos θ，sin ψ cos θ，−sin θ)ᵀ</div>
 <p>滚转矩阵作用于 eₓ 后仍是 eₓ。绕 Y 旋转使其变成 (cos θ, 0, −sin θ)，再绕 Z 旋转就得到上式。用 45°、30°、20° 手算，第一列为 (0.6124, 0.6124, −0.5000)，完全不含滚转角。反向换坐标只需转置，因为三列互相垂直且长度都等于 1。</p>
 <table><caption>目标姿态 R　每一列是一根机体轴</caption><thead><tr><th>惯性系</th><th>X 视轴</th><th>Y 翼板</th><th>Z 法向</th></tr></thead><tbody></tbody></table>
 <p class="att-check"></p>
 <div class="study-grid"><figure>${HandbookStudy.plot('固定星场在初始和当前探测器上的位置对比',244)}
 <figcaption>左图为起始帧，右图随上方转动进度变化。星场固定，黄色是初始视轴上的星。图中取宽视场便于观察，未模拟真实焦距、畸变或镜像。</figcaption></figure>
 <div><h5>把旋转矩阵用到探测器上</h5><p>用 dᴵ 表示从望远镜指向恒星的方向。取当前进度对应的矩阵 R，机体系中的方向为 dᴮ = Rᵀdᴵ。前方为 X，探测器横向为 Y、纵向为 Z。把光线投到距投影中心 f 的前置投影平面，由相似三角形得到</p>
 <div class="eq">u/f = dᵧ/dₓ　　v/f = d𝓏/dₓ　　dₓ &gt; 0</div>
 <p>只有 |u/f| 和 |v/f| 都小于 0.625 时，才把星点画进视场。方向向量的长度在比值中抵消。</p>
 <p class="att-sky"></p><button class="att-roll" type="button">播放纯滚转对照</button></div></div>
 <div class="study-note"><b>反例　转序和奇异性</b>　点“顺序对照”，再交换乘法顺序。先绕 Y 再绕 Z，视轴落在 −Z。先绕 Z 再绕 Y，它停在 +Y。恢复默认乘法后，比较“奇异 A”和“奇异 B”。俯仰达 90° 时只剩 ψ−φ 有效，两套角度给出同一矩阵。此时欧拉角速率映射的行列式 cos θ 为零，机械结构仍能自由转动。</div>
 <h5>二　把三次旋转压成一根轴，再算还差多少</h5>
 <p>用标量在前的 Hamilton 四元数 q = (w, u)。沿单位轴 n 旋转 α，轴向分量原样保留，垂直分量在平面内转过 α。把纯向量 (0, v) 左乘 q、右乘共轭 q*，交叉项的系数 2w sin(α/2) 恰好是 sin α，这就是半角的来历。</p>
 <div class="eq">q = (cos(α/2), n sin(α/2))<br>Rv = v + 2w(u × v) + 2u × (u × v)<br>qₑ = q当前* ⊗ q目标　　δ = 2 atan2(‖uₑ‖, |wₑ|)</div>
 <p class="att-quat eng-data"></p>
 <details><summary>展开乘法、短弧插值与角速度关系</summary>
 <p>记 a = (s, u)，b = (t, v)。乘积的标量部分为 st − u·v，向量部分为 sv + tu + u×v。按矩阵的顺序相乘即可。绕 Z 转 90° 时，q ≈ (0.7071, 0, 0, 0.7071)，代入 eₓ 得 eᵧ。把四个分量一起反号，两个负号在夹乘中抵消，物理姿态不变。</p>
 <p>本图起点是单位姿态，先选择 w ≥ 0 的目标表示，再按进度 s 取 (cos(sα/2), n sin(sα/2))。当 α = 0 时轴没有唯一定义。两端一般化时先做相对旋转 q₀* ⊗ q₁，插值之后左乘 q₀。正好 180° 时两条短弧等长。</p>
 <p>很短的时间 dt 内，机体系增量近似 (1, ωᴮdt/2)。在当前 q 的右边乘上它，减去 q 再除以 dt，得 q̇ = ½ q ⊗ (0, ωᴮ)。角速度要用 rad/s。若把惯性系分量仍放在右边，复合转动就会出错。插值规定路径，时间规律由<a href="#wheels">飞轮力矩与动量</a>另算。</p></details>`,
 [['JPL NAIF · 旋转、四元数与坐标变换','https://naif.jpl.nasa.gov/pub/naif/toolkit_docs/C/req/rotation.html'],['NASA · 三分量误差与全姿态表示','https://ntrs.nasa.gov/citations/20020060647']])
 const basis=[[1,0,0],[0,1,0],[0,0,1]]
 const scale=(v,a)=>v.map(x=>x*a)
 const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w]
 const conj=([w,x,y,z])=>[w,-x,-y,-z]
 const rot=(Q,v)=>mul(mul(Q,[0,...v]),conj(Q)).slice(1)
 const axis=(n,a)=>[cos(a/2),...scale(n,sin(a/2))]
 const vals=v=>'('+v.map(x=>f(x,4)).join('，')+')'
 let reverse=false
 const update=bind((z,y,x,p,view)=>{
  const parts=[axis(basis[2],z*r),axis(basis[1],y*r),axis(basis[0],x*r)]
  let target=(reverse?parts.reverse():parts).reduce(mul)
  if(target[0]<0)target=scale(target,-1)
  const len=hypot(...target.slice(1)),a=2*atan2(len,target[0]),n=len<1e-10?basis[0]:scale(target.slice(1),1/len)
  const now=axis(n,a*p/100),err=mul(conj(now),target),cols=basis.map(v=>rot(target,v))
  const sight=rot(err,basis[0]),delta=2*atan2(hypot(...err.slice(1)),abs(err[0]))
  readouts([['目标等效转角',f(a/r,1)+'°'],['剩余姿态误差',f(delta/r,1)+'°'],['剩余视轴夹角',f(atan2(hypot(sight[1],sight[2]),sight[0])/r,1)+'°'],['目标 |cos θ|',f(abs(cos(y*r)),3)]])
  say('att-status',(reverse?'目标按 Rx Ry Rz 相乘，先绕固定 Z 轴。':'目标按 Rz Ry Rx 相乘，先绕固定 X 轴。')+(abs(y)===90?'目标姿态的欧拉角表示有奇异性。':'')+'表中列出最终方向。动画沿等效轴一次转到目标。任务演示取绕机体 Y 轴匀速转动，播放时长不代表真实运动时间。')
  q('tbody').innerHTML=seq(3,i=>'<tr><td>'+'XYZ'[i]+'</td>'+cols.map(v=>'<td>'+f(v[i],4)+'</td>').join('')+'</tr>').join('')
  say('att-check','验算　第一列长度 '+f(hypot(...cols[0]),6)+'，前两列内积 '+f(cols[0].reduce((s,v,j)=>s+v*cols[1][j],0),6)+'。')
  say('att-quat','目标 q = '+vals(target)+'。'+(len<1e-10?'零转角，轴任意。':'等效轴 n = '+vals(n)+'。')+'当前 qₑ = '+vals(err)+'。绕同一根轴还要转 '+f(delta/r,2)+'°。')
  const stars=[[0,0],[.28,0],[.41,.26],[-.19,.32],[-.42,-.22],[-.1,-.44],[.08,.19]]
  const look=v=>rot(conj(now),[1,...v])
  const forward=x=>x>1e-8
  const visible=([x,y,z])=>forward(x)&&Math.max(abs(y),abs(z))<.625*x
  const paint=(cx,initial)=>{
   const pt=([x,y,z])=>[cx+139*y/x,122-139*z/x]
   const seen=stars.map(v=>initial?[1,...v]:look(v)).map(v=>visible(v)?pt(v):null)
   return `<rect x="${cx-94}" y="28" width="188" height="188" rx="8" fill="#0d2e40"/>`+
    L(cx,20,initial?'初始星场':'当前视场 '+p+'%')+line(cx-90,122,cx+90,122,'#446072')+line(cx,32,cx,212,'#446072')+
    (seen[0]&&seen[1]?line(...seen[0],...seen[1],'#d6a644',1.4):'')+
    seen.map((v,i)=>v?dot(...v,i===0?'#ffcf6b':i===1?'#67eed4':'#dae8ff',i===0?5:i===1?4:2.8,'none'):'').join('')+
    L(cx,237,'画面内 '+seen.filter(Boolean).length+' / 7 颗')
  }
  sky.innerHTML=paint(112,true)+paint(328,false)
  const yellow=look(stars[0]),[dx,dy,dz]=yellow
  say('att-sky',(forward(dx)?'黄色星投影 ('+f(dy/dx,3)+', '+f(dz/dx,3)+')，'+(visible(yellow)?'在视场内。':'已超出视场。'):'黄色星无法投到前方平面。')+'纯滚转 90° 后，青色星从 (0.28, 0) 变到 (0, −0.28)，中心星留在原位。')
  const A=view*r,B=-.68
  const proj=([X,Y,Z])=>[220+X*cos(A)+Y*sin(A),182+sin(B)*(Y*cos(A)-X*sin(A))-Z*cos(B),cos(B)*(Y*cos(A)-X*sin(A))+Z*sin(B)]
  const point=v=>proj(rot(now,v)),xy=v=>v.slice(0,2)
  const color=['#65edcc','#ffbf70','#9cc6ff']
  let s=seq(65,i=>dot((i*73+18)%435,(i*i*31+41)%357,'#5b8091',.85,'none')).join('')
  s+=`<circle cx="220" cy="182" r="139" stroke="#315465" fill="none"/>`
  for(let i=0;i<3;i++)s+=path(seq(101,j=>xy(proj(basis.map((_,k)=>k===i?0:k===(i+1)%3?139*cos(j*PI/50):139*sin(j*PI/50))))),'#254b60',1)
  const arc=seq(81,j=>xy(proj(rot(axis(n,a*j/80),[139,0,0]))))
  s+=path(arc,'#82acb7',2,'4 4')+path(arc.slice(0,1+Math.round(p*.8)),color[0],3)+line(220,182,...arc.at(-1),'#e2f1f2',1.7,'4 5')+dot(...arc.at(-1),'#ffdb8a',5)
  const faces=[]
  function face(v,fill,stroke='#a5cbd2'){
   const pts=v.map(point)
   faces.push([pts.reduce((t,b)=>t+b[2],0)/pts.length,`<polygon points="${pts.map(t=>xy(t).join(',')).join(' ')}" stroke="${stroke}" stroke-width=".8" fill="${fill}"/>`])
  }
  for(const sign of [-1,1])for(let j=0;j<5;j++)for(let k=0;k<2;k++){
   const panel=(u,v)=>[-32+v*19,sign*(22+u*17),0]
   face([panel(j,k),panel(j+1,k),panel(j+1,k+1),panel(j,k+1)],k?'#2b659b':'#214e80','#86a8cc')
  }
  const ring=(x,R,i)=>[x,R*cos(i*PI/10),R*sin(i*PI/10)]
  for(let j=0;j<20;j++){
   for(const [u,U,v,V,col] of [[-47,20,5,20,'#a6bbc4'],[5,18,57,32,'#e0c398'],[57,32,57,25,'#c8d9df']])
    face([ring(u,U,j),ring(v,V,j),ring(v,V,j+1),ring(u,U,j+1)],col,j%5?'#9aaeb1':'#6d838a')
  }
  face(seq(20,j=>ring(-47,20,j)),'#4a7283')
  face(seq(20,j=>ring(57,25,j)),'#143b52')
  s+=faces.sort((u,v)=>v[0]-u[0]).map(v=>v[1]).join('')
  basis.forEach((v,j)=>{
   const P=point(scale(v,133)),T=point(scale(v,151))
   s+=line(220,182,...xy(P),color[j],2.7)+dot(...xy(P),color[j],3.6,'none')+L(T[0],T[1]+5,'XYZ'[j],'middle',color[j],17)
  })
  scene.innerHTML=s+L(16,25,'机体系 B　/　'+p+'%','start','#c7e8ed')+L(422,25,'● 目标','end','#ffdb8a')+['X 视轴','Y 翼板','Z 法向'].map((t,i)=>L(77+i*143,353,t,'middle',color[i])).join('')
 })
 scene.classList.add('eng-night')
 const fields=scene.closest('article').querySelectorAll('input')
 const play=q('.att-play')
 let frame,drag
 function stop(){cancelAnimationFrame(frame);frame=null;play.textContent='播放转动'}
 play.onclick=()=>{
  if(frame){stop();return}
  const start=performance.now(),p=+fields[3].value===100?0:+fields[3].value
  play.textContent='暂停'
  function step(t){
   fields[3].value=p+Math.max(0,t-start)/50
   update()
   if(+fields[3].value===100)stop()
   else frame=requestAnimationFrame(step)
  }
  frame=requestAnimationFrame(step)
 }
 q('.att-order').onclick=e=>{reverse=!reverse;e.currentTarget.setAttribute('aria-pressed',reverse);update()}
 q('.buttons').addEventListener('click',()=>{stop();reverse=false;q('.att-order').setAttribute('aria-pressed','false');update()})
 fields[3].oninput=stop
 const missionButton=q('.att-mission')
 EngineReview.link(({angle})=>{missionButton.textContent='演示任务转角 '+angle+'°'})
 missionButton.onclick=()=>{
  stop()
  reverse=false
  q('.att-order').setAttribute('aria-pressed','false')
  ;[0,EngineReview.mission.angle,0,0,145].forEach((v,j)=>fields[j].value=v)
  update()
  play.click()
 }
 q('.att-roll').onclick=()=>{
  q('[data-values^="0,0,90,"]').click()
  fields[3].value=0
  update()
  play.click()
 }
 scene.onpointerdown=e=>{if(e.button===0){drag=[e.clientX,+fields[4].value];scene.setPointerCapture(e.pointerId)}}
 scene.onpointermove=e=>{if(drag){fields[4].value=((drag[1]+e.clientX-drag[0]+180)%360+360)%360-180;update()}}
 scene.onlostpointercapture=()=>{drag=null}
})()
