(()=>{
 const {study,figure,axes,ticks,report}=EngineReview
 const {range,presets,fix:f,teal,rust,blue,ink,line,path,dot,label:L,seq}=HandbookStudy
 const {exp,abs,max,log}=Math
 const {charts:[section,along,stress],say,readouts,bind}=study('energy','cooling','发动机热管理　/　再生冷却','热流最大的位置，壁温也最高吗？',`
 <p>把一段推力室沿冷却通道剖开。燃气先把热交给内壁，热量穿过金属，再被流动的冷却剂带走。每一小段都在吸热，下一段接到的流体已经变暖。即使热流密度越来越小，金属也可能越走越热。</p>
 <div class="eng-data"><b>三个层次</b>　先看某一处的横截面，再沿流向累计能量，最后把温度换成受约束的变形。图中是等面积平壁换热试件。尺寸、常物性与 750 K 比较线全为假设，与具体发动机无关。</div>
 <div class="study-grid">${figure('从热气到壁材再到冷却剂的剖面图和温度折线','上半图沿通道看流体升温，竖线标出取样位置。下半图横穿同一处的三段热阻，纵坐标为温度，横向仅区分物理层。流体中的折线代表等效温降。',340)}
 <div>${range('取样位置 x/L',0,100,50,1,' %')+range('冷侧换热系数',2,20,8,.5,' kW/(m²·K)',1)+range('冷却支路质量流量',.02,.4,.12,.01,' kg/s',2)+range('壁厚 δ',.5,5,2,.1,' mm',1)+range('轴向约束比例 χ',0,100,30,5,' %')}
 ${presets([['基准试件','50,8,0.12,2,30'],['冷侧换热变差','100,2,0.12,2,30'],['流量不足','100,8,0.03,2,30'],['加厚壁板','50,8,0.12,5,30'],['允许自由伸长','50,8,0.12,2,0']])}</div></div>
 <div class="study-metrics"></div>
 <h5>一　为什么燃气温度不能直接当成壁温？</h5>
 <p>先看通道上的一个小截面。忽略沿壁导热，稳态下每层的热流密度 q″ 相等。R″ 表示单位面积热阻，U 是总传热系数。热侧采用等效驱动温度 T<sub>r</sub>，冷侧采用混合平均温度 T<sub>b</sub>。冷热壁面分别记作 T<sub>h</sub> 与 T<sub>c</sub>。对流用牛顿冷却定律，金属内用傅里叶定律。</p>
 <div class="eq">q″ = h<sub>g</sub>(T<sub>r</sub>−T<sub>h</sub>) = k(T<sub>h</sub>−T<sub>c</sub>)/δ = h<sub>c</sub>(T<sub>c</sub>−T<sub>b</sub>)<br>R″ = 1/h<sub>g</sub> + δ/k + 1/h<sub>c</sub>　　U = 1/R″<br>q″ = U(T<sub>r</sub>−T<sub>b</sub>)</div>
 <p>把每一段的温差改写成 q″ 乘相应热阻，再相加，两个中间壁温消去。算例取 T<sub>r</sub> = 1500 K，h<sub>g</sub> = 2 kW/(m²·K)，k = 40 W/(m·K)，入口 300 K。基准入口热阻 (500 + 50 + 125) × 10⁻⁶ m²·K/W，故热流密度约 1.778 MW/m²，热面只有 611.1 K。</p>
 <p class="cl-drop eng-line"></p>
 <div class="study-grid">${figure('沿着冷却流向的热面、冷面和流体温度曲线','橙、青、蓝分别是热面、冷面和流体。虚线是示例热面上限。三条曲线的间隔反映局部热流。')}
 <div><h5>二　把热量沿通道逐段加起来</h5>
 <p>长度 L = 0.5 m，受热宽度 W = 0.04 m，比热 cₚ = 2500 J/(kg·K)。受热总面积 WL = 0.020 m²。在长度 dx 内，穿过壁面的热功率等于流体焓流增量。固定 U 与 T<sub>r</sub>，分离变量后积分。传热单元数 N 是总热导 UWL 与冷却剂热容流率 ṁ cₚ 的比值，两者单位都是 W/K。</p>
 <div class="eq">ṁ cₚ dT<sub>b</sub> = W U (T<sub>r</sub>−T<sub>b</sub>) dx<br>N = UWL/(ṁ cₚ)<br>T<sub>b</sub>(x) = T<sub>r</sub> − (T<sub>r</sub>−T入) exp(−Nx/L)</div>
 <p class="cl-bulk"></p></div></div>
 <p class="cl-limit eng-data"></p>
 <details><summary>从热面限值反算流量，检查是否有解</summary>
 <p>令 A = (T<sub>r</sub>−T入)U/h<sub>g</sub>。出口热面 T<sub>h,L</sub> = T<sub>r</sub> − A exp(−N)。流量趋于无穷时 N 趋于零，出口热面只能降至入口热面 T<sub>r</sub>−A。若限值低于或等于这个下界，任何有限流量都做不到。当 T<sub>r</sub>−A &lt; T限 &lt; T<sub>r</sub> 时，移项取对数即可求最小流量。若限值不低于 T<sub>r</sub>，壁温条件本身不再限定最小流量。</p>
 <div class="eq">ṁ最小 = UWL / {cₚ ln[A/(T<sub>r</sub>−T限)]}</div>
 <p class="cl-inverse"></p><p>这是固定换热系数下的灵敏度分析。真实流量会改变雷诺数、换热与压降。把流量调高时还需回到<a href="#feed">泵与管路</a>核对压力及功率，不能把此式当成供液指令。</p></details>
 <div class="study-grid">${figure('沿程热流密度与受约束应力大小的入口归一化对照','橙色为热流密度相对入口值，青色为压应力绝对值相对入口值。自由膨胀时各处应力均为零，无法除以入口应力，青线改画零值。')}
 <div><h5>三　从自由膨胀到热应力</h5>
 <p>在每个位置单独取一根受局部约束的窄条，平均壁温 T̄ ≈ (T<sub>h</sub>+T<sub>c</sub>)/2。相对无应力的 300 K，单向自由热应变为 αΔT。若支座阻止其中 χ 的伸长，兼容条件要求机械应变抵消这部分自由应变。各窄条独立受力，不能把这条应力曲线当成一根仅两端固定的等截面杆的应力分布。</p>
 <div class="eq">ε = σ/E + αΔT = (1−χ)αΔT<br>σ = −χ E α (T̄−300 K)</div><p class="cl-stress"></p></div></div>
 <p class="study-note"><b>反例</b>　把壁加厚，热流可能降低，热面温度却上升。把约束改成零，均匀伸长产生的膜应力消失，厚度方向温差仍在。真实通道的肋根、局部弯曲、压力、塑性与循环棘轮效应均未计入。弹性外推若超过材料屈服范围，只能提示重建模型。</p>
 <h5>四　再生冷却如何接入发动机循环？</h5>
 <p>再生冷却让推进剂吸收壁面热量。膨胀循环还会把升焓后的工质送去驱动涡轮，可用焓降受压力和出口状态约束，吸热功率不能全部变成轴功。气膜冷却在热侧形成保护层，改变等效驱动温度与换热。隔热涂层增加一层固体热阻，还要复核涂层自身的热面温度。</p>
 <p>真实推力室的曲率、面积比、燃气边界层、冷却通道分流、辐射及变物性会改变峰值位置。此处的轴向温升说明一种机制。点火与关机后若金属还在蓄热，需改用<a href="#thermal">瞬态热传导</a>，再按温度历程做循环试验。<a href="#reliability">核对热面裕度 →</a></p>`,
 [['NASA SP-8087 · 液体发动机推力室冷却','https://ntrs.nasa.gov/citations/19730022965'],['MIT 18.5 · 总热阻与沿程能量方程','https://web.mit.edu/16.unified/www/SPRING/thermodynamics/notes/node131.html']])
 bind((pos,h,flow,mm,chi)=>{
  const hg=2000,hc=h*1000,wall=mm/40000,U=1/(1/hg+wall+1/hc),N=.02*U/(flow*2500),lim=750
  function at(u){
   const bulk=1500-1200*exp(-N*u),flux=U*(1500-bulk),hot=1500-flux/hg,cold=bulk+flux/hc,avg=(hot+cold)/2
   return {bulk,flux,hot,cold,avg,sigma:-chi/100*100000*15e-6*(avg-300)}
  }
  const u=pos/100,p=at(u),start=at(0),end=at(1)
  readouts([['取样热流密度',f(p.flux/1e6,3)+' MW/m²'],['取样热面',f(p.hot,1)+' K'],['取样冷面',f(p.cold,1)+' K'],['出口热面',f(end.hot,1)+' K']])
  const Y=t=>308-(t-300)*.12,X=38+364*u
  section.innerHTML=`<rect x="38" y="14" width="364" height="33" fill="#ffdfc7"/><rect x="38" y="47" width="364" height="22" fill="#c2d0cf"/>`+
   seq(40,j=>`<rect x="${38+9.1*j}" y="69" width="9.3" height="36" fill="hsl(${204-(at(j/40).bulk-300)*.21},63%,83%)"/>`).join('')+
   L(X>220?133:307,36,'热气侧　↓　↓　↓　↓', 'middle',rust)+L(X>220?133:307,64,'金属壁')+L(X>220?133:307,92,'冷却剂流向　→')+line(X,10,X,111,ink,1.4,'5 4')+
   L(38,125,'入口 300 K','start',blue)+L(402,125,'出口 '+f(end.bulk,1)+' K','end',blue)+
   L(14,151,'温度 / K','start')+line(45,164,45,308)+[300,900,1500].map(t=>line(45,Y(t),405,Y(t))+L(41,Y(t)+5,t,'end')).join('')+
   path([[60,Y(1500)],[183,Y(p.hot)],[275,Y(p.cold)],[395,Y(p.bulk)]],ink,2.6)+
   [[60,1500,'热气',rust],[183,p.hot,'热面',rust],[275,p.cold,'冷面',teal],[395,p.bulk,'流体',blue]].map(([x,t,s,c])=>dot(x,Y(t),c)+L(x,330,s,'middle',c)).join('')
  say('cl-drop','当前位置的温降依次为 '+[p.flux/hg,p.flux*wall,p.flux/hc].map(a=>f(a,1)+' K').join('、')+'。合计 '+f(1500-p.bulk,1)+' K，等于热气与本地流体温差。')
  const g=axes([0,25,50,75,100],ticks(300,max(800,Math.ceil(end.hot/100)*100)),'沿流向位置 / %','温度 / K')
  along.innerHTML=g.axes+line(g.X(0),g.Y(lim),g.X(100),g.Y(lim),rust,1.5,'5 4')+line(g.X(pos),40,g.X(pos),228,ink,1.3)+['hot','cold','bulk'].map((k,i)=>g.curve(x=>at(x/100)[k],[rust,teal,blue][i])+dot(g.X(pos),g.Y(p[k]),[rust,teal,blue][i])).join('')
  const Q=flow*2500*(end.bulk-300),mid=n=>.02*seq(n,j=>at((j+.5)/n).flux).reduce((a,b)=>a+b)/n
  say('cl-bulk','U = '+f(U,1)+' W/(m²·K)，N = '+f(N,4)+'。出口流体为 '+f(end.bulk,2)+' K，焓流增加 '+f(Q/1000,3)+' kW。用 8 段和 16 段中点热流积分，与焓差法分别差 '+f(abs(mid(8)-Q),4)+' W 和 '+f(abs(mid(16)-Q),4)+' W。')
  say('cl-limit','从入口到出口，热流密度下降 '+f(100*(1-end.flux/start.flux),1)+'%，热面却升高 '+f(end.hot-start.hot,1)+' K。最高热面'+(end.hot>lim?'超出假设上限 ':'距假设上限还有 ')+f(abs(lim-end.hot),1)+' K。')
  const A=1200*U/hg,bound=.02*U/(2500*log(A/(1500-lim)))
  say('cl-inverse',start.hot>=lim?'入口热面已达 '+f(start.hot,1)+' K。固定其他条件时，单靠增加流量没有有限解。':'反算得 '+f(bound,5)+' kg/s，代回得 '+f(1500-A*exp(-.02*U/(2500*bound)),2)+' K。'+(bound>.4?'所需流量超过滑条演算范围。':''))
  const ratio=x=>chi?at(x/100).sigma/start.sigma:0,D=axes([0,25,50,75,100],ticks(0,max(1.2,ratio(100)*1.05)),'沿流向位置 / %','相对入口值')
  stress.innerHTML=D.axes+D.curve(x=>exp(-N*x/100),rust)+D.curve(ratio,teal)+dot(D.X(pos),D.Y(ratio(pos)),teal)+dot(D.X(pos),D.Y(exp(-N*u)),rust)
  say('cl-stress','假设 E = 100 GPa，α = 15 × 10⁻⁶ K⁻¹。取样处平均壁温 '+f(p.avg,1)+' K，自由伸长 '+f((p.avg-300)*.015,2)+' mm/m，受限 '+chi+'% 时估算应力 '+f(p.sigma,1)+' MPa，负号代表受压。')
  report('cooling',{value:end.hot,limit:lim})
 })
})()
