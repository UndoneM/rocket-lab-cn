(()=>{
 const {study,figure,ticks,axes}=EngineReview
 const {fix:f,teal,rust,blue,range,presets,seq,path,dot}=HandbookStudy
 const {sqrt,abs,max,cos}=Math
 const {bind,charts:[history,uncertainty],say,readouts}=study('attitude-book','determination','姿态测量　/　陀螺与星敏感器','看不见星星的几十秒，指向还能信到哪一位？',`
 <p>望远镜对准恒星后，即使完全不动，陀螺也可能一直报出一个很小的角速度。不断积分，仪表上的朝向就慢慢偏离。星敏感器能对照星表校正方向，但它也有噪声和安装误差。下面用一段已知真值为零的单轴记录，分清真实运动、仪表误差与估计误差。</p>
 <div class="eng-data">SPHEREx 采用双光学头星敏感器和半球谐振陀螺。这里每秒推算、每 5 秒尝试观星，30 s 时仍可读星，随后按设定时长暂停。若暂停 45 s，则跳过 35 至 75 s 的星测，在 80 s 恢复。测量间隔、误差和算法均为假设，曲线使用固定的一组模拟读数，便于复算。</div>
 <div class="study-grid">${figure('陀螺积分角、星测角和校正后的角度随时间变化','橙色虚线只积分，青线在取得星测时跳变，蓝点为星测读数。灰色带内没有可用的星测，水平零线是真实姿态。')}
 <div>${range('陀螺真实零偏 b',-.15,.15,.05,.005,' ″/s',3)+range('星测标准差 σₛ',.05,1,.3,.05,'″',2)+range('连续失去星测',0,90,45,5,' s')+range('未建模的安装偏差',-3,3,0,.1,'″',1)}
 ${presets([['短时遮挡','0.05,0.3,45,0'],['全程可见','0.05,0.3,0,0'],['一直到末尾','0.05,0.3,90,0'],['星敏装歪了','0,0.1,0,2']])}</div></div>
 <div class="study-metrics"></div>
 <h5>一　零偏从哪里变成角度误差？</h5>
 <div class="eq">ωₘ = θ̇ + b + n　　z = θ + δ + v<br>θ̂⁻ = θ̂⁺旧 + (ωₘ − b̂⁺旧) Δt　　b̂⁻ = b̂⁺旧</div>
 <p>陀螺的常值零偏 b 和读数噪声 n 的单位为 ″/s。星测角 z、安装偏差 δ 和星测噪声 v 的单位为角秒（″）。模拟读数包含 δ，滤波器则假设 δ = 0。上标 − 表示读星前，+ 表示读星后。</p>
 <p>若零偏是 0.05″/s，单纯积分 120 s 会多出 6″，几乎一格 6.2″ 的像元。白噪声独立累加时标准差只随 √t 增长，常值零偏造成的角误差却随 t 线性增长。</p>
 <p class="dt-first eng-line"></p>
 <div class="study-grid">${figure('估计误差与滤波器给出的正负二倍标准差','蓝色虚线是模型预计的 ±2σ，青线是这一次估计减真值。上图和下图的纵轴分别缩放。')}
 <div><h5>二　一次星测也能改写零偏</h5><p>把角度、零偏依次放入状态向量。若估计的零偏偏大，下一步从角速率里扣掉的量就偏多，估计角偏小。这种反向联动体现在协方差 P 的非对角元素 P₁₂ 上。</p>
 <div class="eq">ν = z − θ̂⁻　　S = P₁₁⁻ + σₛ²<br>K = (P₁₁⁻, P₂₁⁻)ᵀ / S<br>x̂⁺ = x̂⁻ + Kν</div>
 <p>新息 ν 是星测读数减去预测角，S 是模型给出的新息方差。增益 K 的第一项把新息换成角度修正量，第二项把它换成零偏修正量。</p>
 <p class="dt-last"></p></div></div>
 <details><summary>把二状态卡尔曼滤波拆成可手算的三个数</summary>
 <p>记上次的 P₁₁、P₁₂、P₂₂ 为 a、c、d。误差传播矩阵 F 两行分别为 (1, −Δt) 与 (0, 1)。将新误差写成旧误差线性组合再求二阶矩，得到 P⁻ = FPFᵀ + Q。假定每秒独立的陀螺读数噪声标准差为 0.02″/s，零偏为未知常数，不加随机游走。</p>
 <div class="eq">a⁻ = a − 2cΔt + dΔt² + (0.02Δt)²<br>c⁻ = c − dΔt　　d⁻ = d<br>P⁺ = P⁻ − K S Kᵀ</div>
 <p>只看角度，更新误差方差为 (1−k)²a⁻ + k²σₛ²。对 k 求导置零，得到 k = a⁻/(a⁻+σₛ²)。零偏分量同理，用与角度的协方差代替分子。初值估计均为零，a = (1″)²，d = (0.1″/s)²，c = 0。模拟噪声使用固定种子的正态样本。程序每秒传播，读星时再修正。</p>
 <p>推广到三轴时可用单位四元数传播大姿态，将小转角与三轴陀螺零偏作为六个误差状态。星测给出相对旋转，选取短弧后，微小旋转向量约为误差四元数向量部的两倍。修正需以乘法注入四元数，并按误差定义重置协方差。</p></details>
 <p class="study-note"><b>反例　安装偏差</b>　点“星敏装歪了”。滤波器很快就能预测下一次星测，估计角却偏离真值接近 2″。同时把 θ 加一个常数、把安装偏差减去相同常数，星测与陀螺读数都不变。需要独立光轴基准或标定观测，不能只靠减小滤波器中的噪声参数。</p>
 <p class="dt-check"></p>
 <p><b>在轨对照</b>　NASA 的 Aqua 卫星曾出现两种定姿算法结果之间的系统差异。研究人员把星敏残差、陀螺零偏估计和安装底板温度排在同一条时间轴上，发现随温度改变的星敏安装方向可以解释这些相关性。诊断类似现象时，应保留温度和时间戳，逐段比较升温与降温时的误差。这里演示的是固定偏差，未复原 Aqua 的热变形。</p><p>这里估计的是“知道自己朝哪里”的误差。曝光抖动还取决于飞轮扰动、支架弹性和控制响应，不能用估计协方差代替实测星像。</p>`,
 [['任务论文 IV.4 · 姿态传感器','https://arxiv.org/html/2511.02985v1#S4.SS4'],['Markley · 姿态误差和卡尔曼滤波','https://ntrs.nasa.gov/citations/20020060647'],['NASA · Aqua 星敏安装热变形','https://ntrs.nasa.gov/citations/20040171520']])
 let seed=173
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)+.5)/4294967296
 const noise=()=>sqrt(-2*Math.log(rand()))*cos(2*Math.PI*rand())
 const samples=seq(121,()=>[noise(),noise()])
 bind((bias,sigma,gap,offset)=>{
  let th=0,b=0,a=1,c=0,d=.01,raw=0
  const points=[],stars=[],state=t=>points.push([t,raw,th,2*sqrt(a)])
  state(0)
  for(let t=1;t<=120;t++){
   const rate=bias+.02*samples[t][0]
   raw+=rate;th+=rate-b
   a+=-2*c+d+.02**2;c-=d
   state(t)
   if(t%5||t>30&&t<=30+gap)continue
   const z=offset+sigma*samples[t][1],v=z-th,S=a+sigma**2,k=a/S,l=c/S
   stars.push({t,z,v,k,l,S,th,a})
   th+=k*v;b+=l*v
   a-=k*k*S;c-=k*l*S;d-=l*l*S
   state(t)
  }
  function draw(svg,estimate){
   const span=1.1*max(.1,...points.map(p=>max(abs(p[2]),estimate?p[3]:abs(p[1]))),...stars.map(p=>estimate?0:abs(p.z)))
   const {X,Y,axes:g}=axes([0,30,60,90,120],ticks(-span,span),'经过时间 / s',estimate?'估计误差 / ″':'角度读数 / ″')
   const trace=(j,s=1)=>points.map(p=>[X(p[0]),Y(s*p[j])])
   svg.innerHTML=`<rect x="${X(30)}" y="40" width="${X(30+gap)-X(30)}" height="188" fill="#dae4e8"/>`+g+
    (estimate?path(trace(3),blue,1.7,'5 4')+path(trace(3,-1),blue,1.7,'5 4'):path(trace(1),rust,2,'5 4')+stars.map(s=>dot(X(s.t),Y(s.z),blue,3.8)).join(''))+path(trace(2),teal)
  }
  draw(history,false);draw(uncertainty,true)
  readouts([['末端纯积分',f(raw,3)+'″'],['末端估计误差',f(th,3)+'″'],['估计零偏',f(b,4)+' ″/s'],['末端模型 1σ',f(sqrt(a),3)+'″']])
  const first=stars[0],last=stars.at(-1)
  say('dt-first','第 5 秒　P₁₁⁻ = 1 + 25 × 0.01 + 5 × 0.02² = 1.252 ″²。预测 '+f(first.th,3)+'″，读星 '+f(first.z,3)+'″。取增益 1.252 / (1.252 + '+f(sigma,2)+'²) = '+f(first.k,4)+'，更新到 '+f(first.th+first.k*first.v,3)+'″。')
  say('dt-last','最后一次星测在 '+last.t+' s，新息 ν = '+f(last.v,4)+'″，两项增益为 '+f(last.k,4)+' 与 '+f(last.l,5)+' s⁻¹。角度修正 '+f(last.k*last.v,4)+'″，零偏修正 '+f(last.l*last.v,5)+' ″/s。')
  say('dt-check','本次共有 '+stars.length+' 次更新。末次归一化新息 ν/√S = '+f(last.v/sqrt(last.S),2)+'，末端实际误差为模型标准差的 '+f(abs(th)/sqrt(a),2)+' 倍。一次记录不足以检验统计覆盖率。')
 })
})()
