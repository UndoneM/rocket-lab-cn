(()=>{
 const {study,figure,axes,ticks,paper,link,send,report}=EngineReview
 const {range,presets,fix:f,line,dot,label:L,blue,teal,rust,path}=HandbookStudy
 const {sqrt,PI,min,max}=Math,r=PI/180
 const {q,bind,readouts,charts:[speed,bars],say}=study('attitude-book','wheels','姿态动力学　/　从转角到飞轮','转过 35° 再停稳，要给飞轮留多少余量？',`
 <p>人在转椅上把一只车轮加速，椅子会反向旋转。把轮速恢复，椅子也会停下，但椅子已经换了方向。SPHEREx 用四个反作用飞轮完成姿态机动，论文说明只剩三个时仍有三轴控制能力，转向性能会下降。</p>
 <div class="eng-data"><b>任务数据与算例边界</b>　大转角时间按论文 1.088 s/° 排程，另计 19.7 s 稳定。下图使用假设惯量和理想正四面体轮轴，单轮参数为演算值。曲线表示无扰动、从静止到静止的一种极限运动，不能还原在轨指令。</div>
 <div class="study-grid"><figure>${HandbookStudy.plot('四轮与停用一轮时的最短时间角速率曲线及排程竖线')}
 <figcaption>青线为四轮，橙线为停用一轮。面积都是同一转角。蓝色虚线为论文排程给运动留下的时间，后面的稳定时间不能挪来加速。</figcaption><p class="wh-window"></p></figure>
 <div>${range('任务大转角（与姿态成像同步）',20,70,35,1,'°')+range('绕主轴的惯量 J',60,350,180,5,' kg·m²')+range('单轮力矩上限 τ',.04,.4,.16,.01,' N·m',2)+range('单轮可用动量 h',.5,6,2.5,.1,' N·m·s',1)}
 ${presets([['典型转角','35,180,0.16,2.5'],['力矩受限','35,180,0.07,6'],['动量受限','35,180,0.3,0.9'],['三轮也赶得上','35,100,0.3,5']])}</div></div>
 <div class="study-metrics"></div><p class="wh-result eng-line"></p>
 <h5>一　为什么刚体方程里多了一个叉乘？</h5>
 <p>取质心为矩心。角动量 H 在惯性空间的变化率等于外力矩。把 H 写成随星体转动的三根基矢与对应分量的乘积，求导时基矢也在动，每一根都贡献 ω × eᵢ。将三项合并就得到输运定理。令 J 为锁住飞轮时的惯量矩阵，A 的列为各轮轴单位向量，h 为各轮相对星体的自转角动量。</p>
 <div class="eq">Hᴮ = Jω + Ah<br>τ外 = (dH/dt)ᴮ + ω × Hᴮ<br>Jω̇ = τ外 − Aḣ − ω × (Jω + Ah)</div>
 <p>单独看刚体，主轴系中 Jₓω̇ₓ = τₓ + (Jᵧ−J𝓏)ωᵧω𝓏。取 J = diag(100, 120, 150) kg·m²，ω = (0, 0.1, 0.2) rad/s，零外力矩也有 ω̇ₓ = −0.006 rad/s²。惯性系角动量守恒，机体系各分量仍会变化。本图只绕一根主轴，总初始动量为零，陀螺项才消去。</p>
 <div class="study-grid">${figure('沿轮组 X 轴加速时四个飞轮各自的有符号力矩分配','同一星体目标力矩下，各轮相对单轮上限的比例。正、负表示加速方向。虚线为单轮上限，停用第 1 轮后第 2 轮也不出力。',300)}
 <div><h5>二　四根斜轴怎样合成一个纯 X 力矩？</h5>
 <div class="eq">√3 A = [ 1　 1　−1　−1 ]<br>　　　 [ 1　−1　 1　−1 ]<br>　　　 [ 1　−1　−1　 1 ]</div>
 <p>这里单独定义轮组坐标系，X 沿上一节机体的 Y 轴，垂直于镜筒，因而绕它旋转会改变指向。四轮按 (−u, −u, u, u) 加速，−Aḣ 在 Y、Z 上抵消，X 上得到 4u/√3。停用第 1 轮后，(0, 0, u, u) 只剩 2u/√3。这个方向的动量上限也按相同比例缩小。真实安装方向、初始轮速和故障后的可用轴都要重新核对。</p><p class="wh-torque"></p></div></div>
 <h5>三　从速率图的面积反算时间</h5>
 <p>设合成力矩 M、可用合成动量 H，角加速度 a = M/J，速率上限 Ω = H/J。前半段加速、后半段等量减速，速率三角形的面积为 aT²/4。若峰值超过 Ω，削去尖顶后要补一段匀速运动。两个斜坡合计走过 Ω²/a。</p>
 <div class="eq">θ ≤ Ω²/a　→　T = 2√(θ/a)<br>θ &gt; Ω²/a　→　T = θ/Ω + Ω/a</div>
 <p class="wh-calc"></p>
 <details><summary>反算指定时长的需求，再检查总动量</summary><p class="wh-invert"></p>
 <p>三角形在中点把星体角动量推到 Jω峰，轮组的合成增量为 −Jω峰，停下后二者都归零。若持续有外扰，星体保持静止意味着 Aḣ ≈ τ外，轮速会不断积累。磁力矩器的力矩 m × B 总与当地磁场垂直，单个时刻无法沿 B 卸载。SPHEREx 在机动等时段用三根磁力矩棒间歇卸载。</p></details>
 <p class="study-note"><b>反例</b>　选择“动量受限”再加大电机力矩。斜坡会变陡，匀速平台却仍被轮速上限卡住。反过来，三轮仍有三个独立方向，也不保证能在排程规定时间内完成转动。<a href="#reliability">把三轮与四轮所需时间带入故障树 →</a></p>`,
 [paper,['任务论文 IV.4 · 飞轮与磁卸载','https://arxiv.org/html/2511.02985v1#S4.SS4'],['Markley 等 · 轮组力矩与动量包络','https://ntrs.nasa.gov/citations/20110015369'],['MIT 16.07 · 刚体欧拉方程','https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/5e1d8699338146e5127080b880b906d6_MIT16_07F09_Lec28.pdf']])
 const update=bind((deg,J,tau,h)=>{
  if(deg!==EngineReview.mission.angle)send({angle:deg})
  const theta=deg*r,deadline=1.088*deg
  function solve(k){
   const a=k*tau/J,cap=k*h/J,w=min(sqrt(a*theta),cap),rise=w/a,T=theta/w+rise
   return {a,w,rise,T,area:w*(T-rise),coast:T-2*rise}
  }
  const four=solve(4/sqrt(3)),three=solve(2/sqrt(3))
  const {X,Y,axes:g}=axes(ticks(0,max(deadline,three.T)*1.06),ticks(0,four.w/r*1.12),'运动时间 / s','星体角速率 / (°/s)')
  const render=(s,c)=>path([[X(0),Y(0)],[X(s.rise),Y(s.w/r)],[X(s.T-s.rise),Y(s.w/r)],[X(s.T),Y(0)]],c,3)+dot(X(s.T),Y(0),c)
  speed.innerHTML=g+line(X(deadline),40,X(deadline),228,blue,2,'5 4')+render(four,teal)+render(three,rust)
  readouts([['论文运动排程',f(deadline)+' s'],['四轮最短时间',f(four.T)+' s'],['三轮最短时间',f(three.T)+' s'],['四轮峰值速率',f(four.w/r,3)+' °/s']])
  say('wh-window','任务页同一转角为 '+deg+'°，合 '+f(theta,4)+' rad。'+(four.coast>1e-7?'四轮速率已封顶。':'四轮速率为三角形。'))
  say('wh-result',four.T>deadline?'四轮在这个理想模型下也来不及。':three.T>deadline?'四轮能赶上，三轮还差 '+f(three.T-deadline)+' s。若允许延后曝光，任务判据也随之改变。':'三轮的理想运动仍有 '+f(deadline-three.T)+' s 时间余量，还要验证真实控制与稳定时间。')
  const M=4*J*theta/deadline**2,u=M*sqrt(3)/4/tau,m=max(1.1,2.15*u),bx=x=>232+x*174/m
  bars.innerHTML=L(16,24,'单轮力矩 / 上限','start')+L(378,24,'四轮','end',teal)+L(425,24,'三轮','end',rust)+
   [-1,0,1].map(k=>line(bx(k),42,bx(k),268,'#8ca7b4',1.5,k?'4 4':'')+L(bx(k),288,String(k))).join('')+
   [-1,-1,1,1].map((v,i)=>{const y=62+i*57;return L(12,y+9,'轮 '+(i+1),'start')+line(bx(0),y,bx(v*u),y,teal,10)+line(bx(0),y+15,bx(i<2?0:2*u),y+15,rust,10)}).join('')
  say('wh-torque','若要求在排程内按三角形转完，星体需 '+f(M,3)+' N·m。四轮各用 '+f(u*100,1)+'%，三轮工况最忙的轮要用 '+f(2*u*100,1)+'%。')
  say('wh-calc','代入四轮工况，a = '+f(four.a,5)+' rad/s²。加速 '+f(four.rise)+' s，匀速 '+f(max(0,four.coast))+' s，再对称减速。面积验算 '+f(four.w,5)+' × ('+f(four.T)+' − '+f(four.rise)+') ≈ '+f(four.area,5)+' rad。')
  say('wh-invert','指定 T = '+f(deadline)+' s，三角形要求 M = 4Jθ/T² = '+f(M,3)+' N·m，H峰 = 2Jθ/T = '+f(2*J*theta/deadline,3)+' N·m·s。四轮合成上限为 '+f(4*tau/sqrt(3),3)+' N·m 和 '+f(4*h/sqrt(3),3)+' N·m·s。三角形若超出动量限制，还可用更陡的斜坡加平台，以最短时间公式判定。')
  report('wheels',{four:four.T,three:three.T,deadline})
 })
 link(({angle})=>{if(+q('input').value!==angle){q('input').value=angle;update()}})
})()
