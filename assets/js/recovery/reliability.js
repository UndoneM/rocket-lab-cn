(()=>{
 const {study,figure,ticks,axes,review}=EngineReview
 const {fix:f,range,presets,line,label:L,dot,ink,rust,teal,blue}=HandbookStudy
 const {min,max}=Math
 const {q,charts:[tree,curve],bind,say,readouts}=study('s6','reliability','可靠性　/　失效模式、任务判据与冗余','少一只飞轮还能转向，算不算任务成功？',`
 <p>假设一次观测必须赶上特定天区的窗口。剩余三只飞轮能控制三个轴，却可能来不及完成动作。确定顶事件时，要连同任务阶段、动作方向和时间限制一起写清。换成“允许下一圈补拍”，同一故障的后果会改变。</p>
 <h5>一　先看三个子系统分别还剩多少裕度</h5>
 <p>以下读数直接来自前面的算例。每条竖线表示本项上限，填色显示用量，横条最多显示到 150%。百分比是读数与限值之比，各项本身的物理量与时间尺度不同。</p>
 <div class="eng-review"></div><p class="rel-status eng-line"></p>
 <table class="eng-screen"><thead><tr><th>阶段与失效模式</th><th>可能后果</th><th>怎样获得独立证据</th></tr></thead><tbody>
 <tr><td><b>再点火</b>冷却支路分流不均</td><td>局部热面超温，循环后可能出现裂纹</td><td>分区测温并核对进出口焓流。记录热循环后的渗漏和无损检测结果。</td></tr>
 <tr><td><b>运载振动</b>仪器连接刚度偏低</td><td>共振峰进入激励频带，仪器相对运动变大</td><td>台架与仪器同时测量，校核安装边界、频响相位和重复试验的峰值漂移。</td></tr>
 <tr><td><b>在轨成像</b>停转后残振过大</td><td>星像展宽，单次观测不能使用</td><td>同步星敏、陀螺与焦面时间戳，分组检查不同机动后的星像宽度与质心。</td></tr></tbody></table>
 <p class="eng-sub">以上是失效模式与影响分析（FMEA）的三个片段。独立试件与任务模型没有联合统计样本，不能把三项裕度换成概率相乘。下面只对轮组的按时转向能力建立故障树。</p>
 <h5>二　把轮组状态转换为任务事件</h5>
 <div class="study-grid">${figure('轮组未能按时转向的故障树，包括共同原因和可用轮数不足','或门表示任一分支发生即触发顶事件。共享供电失效在此并入公共事件。右支按当前的机动时限确定最少需要几只轮。',272)}
 <div>${range('单轮独立失效概率 p',0,10,1,.1,' %',1)+range('共因事件概率 c',0,2,.1,.01,' %',2)+range('额外给运动的时间',0,80,0,1,' s')}
 ${presets([['原排程','1,0.1,0'],['允许延后','1,0.1,50'],['只留独立失效','1,0,50'],['只有共因','0,0.1,50']])}<p class="rel-time"></p></div></div>
 <div class="study-metrics"></div>
 <p>假设在同一任务窗口开始时轮组状态已确定。共因事件 C 一旦发生，全组不可用。给定 C 未发生，每只轮以相同概率 p 独立失效。轮组几何采用<a href="#wheels">正四面体算例</a>，沿轮组 X 轴转动，要求全程保留三轴能力。任意一只失效后的时间相同，默认故障隔离与重构都成功，窗口内不再维修或发生新故障。</p>
 <div class="eq">P₄ = (1−p)⁴　　 P₃ = 4p(1−p)³<br>R按时 = (1−c) [I₄P₄ + I₃P₃]<br>Q按时失败 = 1 − R按时</div>
 <p>这里 P₄、P₃ 指无共因条件下恰好四轮、三轮可用的概率。Iₖ 在该状态的最短运动时间不超过时限时为 1，否则为 0。概率与机动是否可行分开计算。</p>
 <p class="rel-math eng-data"></p>
 <div class="study-grid">${figure('单轮失效概率与四轮全需、三轮即可两种架构的顶事件概率','橙线要求全轮工作，青线允许损失一轮。虚线是共因下限。圆点标出当前时限允许的情形。若全轮也赶不上，两条架构曲线都不适用。')}
 <div><h5>三　为什么备用轮无法消掉全部风险？</h5>
 <p>允许一只轮失效时，独立失效的最小割集是窗口开始时任意两只轮均不可用，共有 6 对。小 p 下概率首项是 6p²。若必须四轮齐全，单只轮就形成最小割集，首项变成 4p。共享供电丢失在两棵树里都是单点事件。正式建树时若电源已有单独分支，剩余共因项必须去掉该电源贡献。</p>
 <p class="rel-compare"></p>
 <p class="study-note"><b>反例</b>　假设必须四轮齐全才赶得上，且 p = 0、c = 0.1%。四只轮共用一套供电，只有供电丢失才会失败，失败概率就是 0.1%。若把每只轮的可用概率 99.9% 当成相互独立，算出 1 − 0.999⁴ ≈ 0.3994%，就把同一个供电故障算了多次。</p></div></div>
 <details><summary>从最小割集到精确值，为何不能直接加六项？</summary>
 <p>若第 1、2、3 轮都失效，{1,2}、{1,3}、{2,3} 三对会同时出现。加 6p² 会重复计数。改按恰好坏两只、三只和四只互斥分组，得到 6p²(1−p)² + 4p³(1−p) + p⁴ = 6p² − 8p³ + 3p⁴。加共因后为 c + (1−c)Q独立。</p>
 <p>若隔离与重构的条件成功率为 γ，且只在一轮失效时需要，三轮成功项还应乘 γ。若一只轮在运动中途才停，初始动量和剩余时间随故障时刻改变，要另建分阶段事件树。</p></details>
 <p>所有输入概率只用于比较假设架构，不能代表 SPHEREx 失效率或整次发射成功率。<a href="#life">怎样把试验记录变成统计证据？</a></p>`,
 [['Fault Tree Handbook with Aerospace Applications','https://s3vi.ndc.nasa.gov/ssri-kb/static/resources/Fault%20Tree%20Handbook_NASA.pdf'],['NASA · 产品验证与证据','https://www.nasa.gov/reference/5-3-product-verification/']])
 let current
 const render=bind((pct,common,extra)=>{
  if(!current)return
  const {four,three,deadline}=current.wheels,T=deadline+extra
  const p=pct/100,c=common/100,I4=+(four<=T),I3=+(three<=T),P4=(1-p)**4,P3=4*p*(1-p)**3
  const risk=(x,threeOK)=>100*(1-(1-c)*((1-x)**4+threeOK*4*x*(1-x)**3))
  const R=(1-c)*(I4*P4+I3*P3),gate=I3?'至少两轮失效':I4?'至少一轮失效':'全轮也来不及'
  const node=(x,y,w,text,fill)=>`<rect x="${x-w/2}" y="${y-18}" width="${w}" height="36" rx="8" fill="${fill}"/>`+L(x,y+5,text,'middle','white',16)
  tree.innerHTML=line(220,55,220,125,ink,2)+line(110,125,330,125,ink,2)+[110,330].map(x=>line(x,125,x,156,ink,2)).join('')+
   node(220,36,240,'未在限定时间内完成转向',ink)+node(220,90,66,'或',blue)+node(110,167,180,'共因致全组不可用',rust)+node(330,167,180,gate,teal)+L(110,214,'c = '+f(common,2)+'%')+L(330,214,'无共因时 '+f(100*(1-I4*P4-I3*P3),4)+'%')+L(220,252,'顶事件概率　'+f(100*(1-R),5)+'%','middle',rust,17)
  say('rel-time','本次时限 '+f(deadline)+' + '+extra+' = '+f(T)+' s。四轮需 '+f(four)+' s，三轮需 '+f(three)+' s。'+(I3?'允许一轮失效。':I4?'必须四轮齐全。':'即使四轮正常，给定运动也不可行。'))
  readouts([['无共因时四轮可用',f(P4*100,4)+'%'],['无共因时恰有三轮',f(P3*100,4)+'%'],['按时完成',f(100*R,5)+'%'],['未按时完成',f(100*(1-R),5)+'%']])
  say('rel-math','代入　R = '+f(1-c,4)+' × ('+I4+' × '+f(P4,6)+' + '+I3+' × '+f(P3,6)+') = '+f(R,7)+'。'+(!I4?'这里的 100% 超时来自能力缺口，不能解释成硬件必坏。':'只改变允许时间，单轮故障概率不会改变。'))
  const g=axes([0,2,4,6,8,10],[0,10,20,30,40],'单轮独立失效概率 / %','未按时完成 / %')
  curve.innerHTML=g.axes+line(g.X(0),g.Y(common),g.X(10),g.Y(common),blue,1.7,'5 4')+g.curve(x=>risk(x/100,0),rust)+g.curve(x=>risk(x/100,1),teal)+(I4?dot(g.X(pct),g.Y(risk(p,I3)),I3?teal:rust):'')
  say('rel-compare',p===0?'单轮独立失效概率为零。只要机动可行，两种架构的失败概率都等于共因概率 '+f(common,2)+'%。':'同一组假设概率下，若时间足够，允许少一轮使未按时完成的概率从 '+f(risk(p,0),5)+'% 降至 '+f(risk(p,1),5)+'%，两者差 '+f(risk(p,0)-risk(p,1),5)+' 个百分点。')
 })
 review(data=>{
  if(!data.wheels||!data.cooling||!data.modes||!data.settling)return
  current=data
  let n=0
  q('.eng-review').innerHTML=[['settling','曝光内抖动','″',4],['cooling','出口热面',' K',1],['modes','仪器位移幅值',' mm',4]].map(([key,name,unit,d])=>{
   const {value,limit}=data[key],bad=value>limit
   n+=+bad
   return `<div><h5><a href="#${key}">${name} ↗</a></h5><strong>${f(value,d)}${unit} / ${limit}${unit}</strong><span class="eng-bar ${bad?'eng-over':'eng-ok'}"><i style="width:${min(100,value/limit*100/1.5)}%"></i></span><b class="${bad?'eng-over':'eng-ok'}">${bad?'超出 ':'余量 '}${f(Math.abs(limit-value),d)}${unit}</b><p>${f(value/limit*100,2)}%　${key==='settling'?'论文比较尺度':'假设限值'}</p></div>`
  }).join('')
  say('rel-status',n?'有 '+n+' 项超过比较线。先回到对应工况核查假设、边界与测点，再谈风险。':'三项当前计算值都未越线。一次确定性验算无法说明批次离散、测量误差或长期老化。')
  render()
 })
})()
