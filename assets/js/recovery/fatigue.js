(()=>{
 const {mount,plot,range,presets,teal,rust,fix,label,line,dot,chart}=HandbookStudy
 const {q,bind,readouts}=mount('s6','fatigue','复飞评估　/　疲劳与检查','箭体飞了一次，为什么接头可能受载上千次？',`
 <p>一次加注与卸压也许只留下一个大循环。同一段时间里，发动机和气流引起的振动却能让接头反复受力。数发射次数可以分摊造价，要讨论疲劳，还得知道<b>哪个位置、承受多大的交变应力、重复了多少次</b>。</p>
 <div class="study-grid"><figure>${plot('虚拟试件的双对数应力寿命图及两个应力幅对应的循环寿命')}
 <figcaption>两个坐标轴都按对数刻度绘制。横坐标是恒幅试验达到约定失效状态的循环数 N。沿着应力幅水平移到曲线上，再向下读出寿命。青点代表低幅组，橙点代表高幅组。</figcaption></figure>
 <div>${range('低幅组循环数 n₁',100,4000,1000,10,' 次')}${range('高幅组应力幅 S₂',80,160,160,2,' MPa')}${range('高幅组循环数 n₂',0,100,20,1,' 次')}
 ${presets([['基准','1000,160,20'],['两组损伤相等','1280,160,20'],['只剩低幅','1000,160,0'],['高幅降 10%','1000,144,20']])}
 <small>低幅组固定 80 MPa。一组数据代表同一测点已分组的一段载荷历程。试件、循环数和曲线均为假设值，各组同为零平均应力且温度相同。</small></div></div>
 <div class="study-metrics"></div>
 <figure>${plot('低幅与高幅两组在循环数和线性损伤中分别占多少',116)}
 <figcaption>两条横带都表示 100%。上条按出现次数分配，下条按损伤分配。对比橙色区段的宽度。</figcaption></figure>
 <p class="study-note"></p>
 <details open><summary>用两档恒幅试验数据手算 S–N 曲线与 Miner 损伤</summary>
 <p>先分清应力幅和应力范围。若一个循环从 −80 到 +80 MPa 再返回，应力范围 Δσ = 160 MPa，应力幅 S = Δσ/2 = 80 MPa，平均应力为零。若从 0 到 160 MPa 再返回，幅值相同，平均应力却变为 80 MPa，不能默认沿用同一条曲线。</p>
 <p>假设同一批光滑试件在 80 MPa 下的代表寿命为 640 万次，在 160 MPa 下为 10 万次。仅在两点之间假定 N = C S<sup>−m</sup>。两式相除可以消掉带量纲的 C，再对两个比值取对数。</p>
 <div class="eq">m = ln(6 400 000 / 100 000) / ln(160 / 80) = 6<br>N(S) = 6 400 000 × (80 MPa / S)⁶<br>D = Σ nᵢ/Nᵢ = n₁/N₁ + n₂/N₂</div>
 <p class="sn-live"></p>
 <p>在这段拟合区间内，幅值增加一倍，单次损伤增加 64 倍。把高幅从 160 降至 144 MPa，它的损伤变为原来的 0.9⁶ ≈ 53.1%。低幅组没动，整段的降幅会比这一组小。这里的指数来自假设数据，不能直接移用于焊缝或其他材料。</p></details>
 <details><summary>为什么 D 没到 1，也不能签发下一次飞行许可？</summary>
 <p><b>先核对输入。</b> 实测信号要先核对标定、温度补偿、采样频率和测点位置，再提取反转点并做循环计数。单个峰值不一定对应完整循环。多轴应力、焊趾应力集中和局部塑性也可能使名义轴向应力失去代表性。可回看<a href="#strain">四片应变片的共同零漂</a>，共同偏置可能不改变应力范围，却会改变估计的平均应力。</p>
 <p><b>交换顺序做反例。</b> 先经历高幅再经历低幅，和把顺序反过来，线性求和给出完全相同的 D。因为式子里没有表示先后次序的变量，它无法反映过载改变局部残余应力或裂纹闭合状态的效应。D = 1 只是这条经验法则的名义参考，D 也不等于失效概率或裂纹长度占比。</p>
 <p><b>检查已有缺陷。</b> 对已检出裂纹，更直接的问题是裂纹在载荷谱作用下会扩展多少。理想线弹性条件下，ΔK = Y Δσ√(πa)，其中 a 是裂纹尺寸，Y 由几何决定。若应力范围与 Y 保持不变，a 增为四倍，ΔK 就增为两倍。对有限尺寸的构件，裂纹扩展还可能改变 Y。应力寿命表没有这一状态量。</p>
 <p>工程复核还需确认材料批次、表面与焊接状态、温度谱、检测可达性、缺陷检出概率和试验离散性。本页不把损伤倒数换算成某一级的允许复飞次数。</p></details>`,
 [['MIT 3.11 · 疲劳试验与寿命曲线','https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_fatigue-1/'],['MIT 3.11 · 断裂力学与疲劳','https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/pages/modules/']])
 const N=s=>6400000*(80/s)**6
 const L=Math.log10,ticks=[80,100,125,160]
 const {X,Y,axes,curve}=chart([5,5.5,6,6.5,7],ticks.map(L),'恒幅试验寿命 N / 次','应力幅 S / MPa',n=>['10⁵','3.16×10⁵','10⁶','3.16×10⁶','10⁷'][2*(n-5)],v=>String(Math.round(10**v)))
 bind((n1,s,n2)=>{
  const d1=n1/N(80),d2=n2/N(s),z=d1+d2,count=n2/(n1+n2),share=d2/z
  const mark=(v,c,r)=>line(X(5),Y(L(v)),X(L(N(v))),Y(L(v)),c,1.3,'4 3')+line(X(L(N(v))),Y(L(v)),X(L(N(v))),228,c,1.3,'4 3')+dot(X(L(N(v))),Y(L(v)),c,r)
  q('svg').innerHTML=axes+curve(x=>L(80)+(L(6400000)-x)/6,'#304e65',2.8,'',5,L(6400000))+mark(80,teal,7)+mark(s,rust,5)
  const band=(y,name,f)=>label(12,y+5,name,'start')+line(83,y,345,y,teal,19)+line(345-262*f,y,345,y,rust,19)+label(425,y+5,fix(100*f,1)+'%','end',rust)
  q(':scope > figure svg').innerHTML=band(30,'循环数',count)+band(67,'损伤',share)+label(345,102,'高幅组占比 →','end',rust)
  readouts([['高幅组恒幅寿命',fix(N(s),0)+' 次'],['低幅组损伤',d1.toExponential(3)],['高幅组损伤',d2.toExponential(3)],['本段损伤 D',z.toExponential(3)]])
  q('.study-note').textContent='高幅组占循环数的 '+fix(count*100,2)+'%，贡献了 '+fix(share*100,2)+'% 的线性损伤。'+(n2===0?'高幅事件没有发生，改变它的假设幅值不会改变总损伤。':s===80?'两组应力幅相同，损伤占比正好等于次数占比。':'每个高幅循环相当于 '+fix(N(80)/N(s),2)+' 个低幅循环。')
  q('.sn-live').textContent='按当前载荷谱，D = '+n1+' / 6 400 000 + '+n2+' / '+fix(N(s),0)+' ≈ '+z.toExponential(4)+'。每项都是循环数的比值，没有单位。'
 })
})()
