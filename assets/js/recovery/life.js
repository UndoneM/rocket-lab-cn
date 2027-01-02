(()=>{
 const {study,figure,ticks,axes}=EngineReview
 const {fix:f,range,presets,line,dot,teal,rust,blue}=HandbookStudy
 const {exp,log,ceil,max}=Math
 const {charts:[life,confidence],say,readouts,bind}=study('s6','life','可靠性　/　寿命与验证证据','已经撑过十次，再撑一次的把握有多大？',`
 <p>对经受反复升温、降温的试件，先把一次循环的温度历程、约束和失效判据固定。一个问题是幸存试件的剩余寿命，另一个问题是试验样本支持多强的结论。前者需要寿命模型，后者需要抽样计划。</p>
 <div class="study-grid">${figure('不同循环龄期的生存概率与下一次循环的条件生存概率','青线为从新品起算的生存函数，橙线为已存活到横轴龄期后再完成一次的概率。竖线标出当前龄期。')}
 <div>${range('已完成的循环数 n',0,50,10,1,' 次')+range('特征寿命 η',10,100,40,1,' 次')+range('形状参数 β',.5,4,2,.1,'',1)}
 ${presets([['磨损期','10,40,2'],['恒定危险率','10,40,1'],['早期失效','10,40,0.6'],['接近特征寿命','39,40,2']])}<small>两参数 Weibull 假设总体。这里的 η 和 β 没有用真实发动机、飞轮或任务数据拟合。</small></div></div>
 <h5>一　已知幸存，重新确定分母</h5>
 <p>令 N 为发生规定失效时的连续循环寿命。用累计危险度 H(n) = (n/η)ᵝ 描述寿命分布，生存函数 R(n) = P(N &gt; n) = exp[−H(n)]。撑到 n+1 必然也撑到 n，因此两个事件的交集就是前者。</p>
 <div class="eq">P(N &gt; n+1 | N &gt; n) = R(n+1) / R(n)<br>= exp{−[(n+1)/η]ᵝ + (n/η)ᵝ}</div>
 <p class="life-now eng-line"></p>
 <p>当 β = 1，危险率不随龄期改变。β &gt; 1 时，同一件试件越老，下一次的条件风险越高。β &lt; 1 可以描述早期薄弱样本先退出的总体。η 对应 R(η) = e⁻¹ ≈ 36.8%，一般与平均寿命不同，不能直接当作允许使用次数。</p>
 <details><summary>把失效件和试验结束时仍完好的件一起纳入拟合</summary>
 <p>失效件在观察到的寿命 tᵢ 贡献密度 f(tᵢ) = H′(tᵢ)R(tᵢ)，到 cⱼ 次仍完好的件只说明寿命大于 cⱼ，贡献 R(cⱼ)。这叫右删失。若试件相互独立，且停测安排与试件潜在寿命无关，把两种贡献相乘便得到关于寿命参数的似然。若两件在 12、18 次失效，另一件到 20 次还好，似然为 f(12) f(18) R(20)。</p>
 <p>固定 β 时，对 ln η 求导可得 η̂ᵝ = [Σtᵢᵝ + Σcⱼᵝ] / d，d 是失效数。取 β = 2，η̂ = √[(144+324+400)/2] ≈ 20.83 次。若把幸存件扔掉，会算成 15.30 次。没有失效时，这种方法没有有限的特征寿命估计。若只在每轮结束检查，实际寿命落在区间内，应改用区间删失概率。</p></details>
 <h5>二　做了多少独立试验，才能支持可靠性声明？</h5>
 <div class="study-grid">${figure('零失效情况下，独立试验数量与单侧可靠度下限','横轴取独立样本数的对数刻度，纵轴为可靠度下限。蓝线为目标，圆点是当前样本，竖线是刚好能支持目标的最少样本数。')}
 <div>${range('同一规定工况的独立样本数',1,1000,30,1,' 件')+range('要求的单侧置信水平',80,99,95,1,' %')+range('目标可靠度',90,99.9,99,.1,' %',1)}
 ${presets([['30 件全过',',,,30,95,99'],['验证 99%',',,,299,95,99'],['验证 99.9%',',,,1000,95,99.9']])}<p class="life-proof"></p></div></div>
 <div class="study-metrics"></div>
 <p>预先确定样本数 m，假定每件完成同一规定试验的成功概率是 R，样本相互独立。全部成功的概率是 R<sup>m</sup>。设单侧置信水平为 1−α，令这个概率恰为 α，就得到全成功情形的精确二项下限。反过来要求下限达到目标 R₀，注意 ln R₀ 为负数。</p>
 <div class="eq">R下 = α<sup>1/m</sup>　　m最小 = ⌈ln α / ln R₀⌉</div>
 <p class="life-back"></p><p class="study-note"><b>反例</b>　一件产品连续通过 30 次循环，记录的是一个右删失寿命。30 件独立抽样产品各通过一次同样的试验，才可能满足这里的 30 个独立伯努利样本条件。共同批次缺陷、同一夹具偏差或看到结果后提前结束试验都会影响结论。</p>
 <p>热循环要记录温度范围与驻留时间，振动要规定频谱、方向与持续时间，姿态测试要固定机动角、可用星测和曝光窗口。三类试验不能凑成一个样本数。把验证条件和失效定义写入记录，再回看<a href="#reliability">故障树中的未验证假设</a>。<a href="#fatigue">Miner 损伤</a>提供载荷历程指标，不能直接读作失效概率。</p>`,
 [['NIST · Weibull 分布与危险率','https://www.itl.nist.gov/div898/handbook/apr/section1/apr162.htm'],['NIST · 二项分布精确置信界','https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm']])
 bind((n,eta,beta,N,C,target)=>{
  const H=x=>(x/eta)**beta,R=x=>exp(-H(x)),next=x=>exp(H(x)-H(x+1))
  const g=axes([0,10,20,30,40,50],ticks(0,100),'已完成循环数','生存概率 / %')
  life.innerHTML=g.axes+line(g.X(n),40,g.X(n),228,blue,1.5,'5 4')+g.curve(x=>100*R(x),teal)+g.curve(x=>100*next(x),rust)+dot(g.X(n),g.Y(100*R(n)),teal)+dot(g.X(n),g.Y(100*next(n)),rust)
  const pct=x=>x<.000001?'< 0.0001%':f(x*100,4)+'%'
  say('life-now','已完成 '+n+' 次的总体比例为 '+pct(R(n))+'。条件概率用累计危险度增量直接算，exp(−'+f(H(n+1)-H(n),6)+') = '+pct(next(n))+'。这避免了用两个已经舍入为零的生存率相除。')
  const a=(100-C)/100,lower=n=>100*exp(log(a)/n),need=ceil(log(a)/log(target/100))
  const D=HandbookStudy.chart([0,1,2,3,4],[0,25,50,75,100],'独立样本数（对数刻度）','单侧可靠度下限 / %',x=>10**x)
  confidence.innerHTML=D.axes+line(D.X(0),D.Y(target),D.X(4),D.Y(target),blue,2,'5 5')+line(D.X(Math.log10(need)),40,D.X(Math.log10(need)),228,rust,1.8,'4 4')+D.curve(x=>lower(10**x),teal)+dot(D.X(Math.log10(N)),D.Y(lower(N)),teal)
  readouts([['下一次条件生存率',pct(next(n))],['零失效下限',f(lower(N),4)+'%'],['最少独立样本',need+' 件'],['距目标还需',max(0,need-N)+' 件']])
  say('life-proof','在 '+C+'% 单侧置信水平下，假定 '+N+' 件全通过，下限为 '+f(a,2)+' 的 '+N+' 次方根，即 '+f(lower(N),4)+'%。若按同一方案重复试验并对每种结果都计算相应的精确下限，长期来看至少有 '+C+'% 的下限不会超过真实可靠度。')
  say('life-back','代回检查　'+(need-1)+' 件时下限为 '+f(lower(need-1),6)+'%，增加到 '+need+' 件时为 '+f(lower(need),6)+'%，跨过 '+f(target,1)+'% 目标。'+(need>1000?'所需样本超出滑条范围，图上仍标出完整位置。':''))
 })
})()
