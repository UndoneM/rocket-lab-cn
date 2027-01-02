(() => {
 const root=document.getElementById('designLab')
 const cases=[
 ['停在发射台','支点在箭底，地面承托整箭。横风作用在整流罩和长筒段上，底部除了轴向力还会承受弯矩。加注前后，贮箱内压、质量与固有频率都会改变。','地面连接件如何允许热收缩？把摆臂、快断接头和电缆一起做撤收试验，核对释放后有没有干涉。','地面支座','重量与侧风'],
 ['一级推举','发动机通过推力架把力传到尾段，再经过贮箱筒段、级间结构和载荷适配器传给上面的质量。沿箭体截一刀，截面以上所有部件都要跟着加速。','同一截面一侧可能受弯压，另一侧受弯拉。最大动压时刻未必就是最大弯矩时刻，还要看迎角、风和惯性力的分布。','推力架','上部惯性载荷'],
 ['分级之后','原先通过级间段传递的轴向力消失，二级发动机支承开始独立承担推力。两个自由飞行的物体分别振动，原先整箭的约束条件已经改变。','检查分离面附近的相对位移和姿态，复核插头、管路与喷管的运动包络。地面分离试验要说明怎样补偿重力影响。','二级推力架','载荷与二级'],
 ['接地缓冲','着陆时，推力架传来的支承力逐渐由各条支腿脚垫处的地面反力接替。地面反力经支腿和铰点传给箭体局部加强框。若一条腿先接触，瞬时载荷分配会严重不均。','检查腿锁定状态、缓冲器行程和局部变形。把落震试验中的载荷时间历程与模型对照，检查峰值和吸收的能量。','着陆腿','剩余质量']
 ]
 root.innerHTML=`<p>假设要把一颗光学卫星送入近地轨道，还希望一级能重复使用。先把任务拆成可验证的要求，再决定各级怎么连接。下面跟着同一枚箭，观察支点怎样随任务阶段移动。</p>
 <div class="buttons">${cases.map(c=>'<button>'+c[0]+'</button>').join('')}</div>
 <article class="pair"><div><svg viewBox="0 0 440 300" style="width:100%;background:#0c2b40;border-radius:12px" role="img" aria-label="箭体支承和载荷路径示意"></svg></div><div aria-live="polite" class="loadText"></div></article>
 <p><small>青线标出主要承力路径。金色上箭头表示支反力或推力，下箭头表示随箭参考系中的等效载荷，含重力及加速造成的惯性项。以竖直上升为例，忽略阻力时，质量 m 的部件需要下方提供 m(g + a) 的支承力，a 是相对地面的向上加速度。箭头仅示方向。</small></p>
 <h3>怎样从任务要求走到可验证的结构？</h3>
 <div class="pair">
 <article><b>01　任务与接口</b><p>轨道和卫星质量决定运输任务。卫星的包络、安装孔位、重心区间、允许振动和洁净度决定了接口。光学载荷还可能对污染、温差和分离冲击敏感。把这些量写入接口控制文件，标出单位、坐标系、责任方和验证方式。</p></article>
 <article><b>02　功能分配与方案选择</b><p>按供能、承力、测量、通信、热管理和故障处置划分功能。例如，地面可供电和调温，起飞后必须由箭上接管。一级关注起飞推力和回收，二级关注真空效率、滑行期间的保温和再启动。每个跨级接口都要定义正常、断开和异常三种状态。</p></article>
 <article><b>03　结构选型与质量迭代</b><p>贮箱兼作承力壳体可以减少独立骨架，却让内压、弯曲和轴压共同作用。共底贮箱减少一段筒体，也加重隔热和密封验证的负担。加厚蒙皮会改变质量、质心和惯量，必须把变化送回总体、推进和控制团队复算。</p></article>
 <article><b>04　载荷工况与失效模式</b><p>逐项列出运输、竖立、加注、起飞、跨声速、关机、分离和回收。检查材料屈服、薄壁失稳、焊缝疲劳、局部压溃和热变形。薄壳可能远在材料屈服之前就失稳，几何初始缺陷会让理想模型高估承载能力。</p></article>
 <article><b>05　从刚体走向柔性系统</b><p>把箭身想成一根质量随时间改变的梁。推进剂晃动、箭体弯曲和发动机摆动都可能被传感器测到。先用模态试验确认频率与振型，再用结构和控制联合模型检查传感器所在位置的运动。只看质心轨迹会漏掉局部振动。</p></article>
 <article><b>06　试验与复飞判据</b><p>先做材料试样和接头试验，再做贮箱压力、结构静力、振动、热循环和分离试验，最后检查系统联合工作。复飞时将飞行记录与允许范围逐项对照，结合无损检查和部件履历决定放行、返修或更换。</p></article></div>
 <details><summary>机械推导　为什么仅受内压的闭口薄壁圆筒中，环向应力是轴向的两倍？</summary><p>取半径 R、壁厚 t、长度 ℓ 的理想闭口薄壁圆筒，内外压差 p 为正。沿轴线剖开，压力在直径平面上的投影合力是 2pRℓ，两条切边的拉力合计 2σθtℓ。令二者平衡，得到 σθ = pR/t。</p><p>再沿横截面切开，封头受力 pπR² 由周边薄壁面积 2πRt 承担，所以 σz = pR/(2t)。若同时有轴向压缩力 N，远离局部接头的平均轴向应力还需减去 N/(2πRt)。</p><p>这里只讨论均匀薄壁、静压、远离端部的膜应力。开孔、焊缝、加强框、温差和屈曲需要单独分析。不能凭这两式判断实际贮箱是否合格。</p></details>
 <div class="buttons"><a href="https://www.nasa.gov/reference/4-0-system-design-processes/">NASA · 系统设计过程 ↗</a><a href="https://ntrs.nasa.gov/citations/20205011530">NASA SP-8007 · 圆柱薄壳屈曲 ↗</a></div>`
 const buttons=[...root.querySelectorAll('button')]
 function draw(i){
 const [title,body,test,support,load]=cases[i]
 buttons.forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)})
 const y=i===2?118:242,top=i===3?110:40
 root.querySelector('svg').innerHTML=`
 <defs><marker id="loadArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5 0 10Z" fill="#ffcb69"/></marker></defs>
 <g fill="#dceaf1" stroke="#88a7b3"><path opacity="${i===3?0:1}" d="M148 34Q168 -1 188 34V107H148Z"/><path opacity="${i===2?.12:1}" d="M148 111H188V234H148Z"/></g>
 <path d="M148 ${top}V${y-8}M188 ${top}V${y-8}" stroke="#55dcc8" stroke-width="5"/>
 <path d="M144 ${y-8}H192" stroke="white" stroke-width="5"/>
 ${i===3?'<path d="M148 192L113 252 148 230M188 192L223 252 188 230" fill="none" stroke="#61e0ca" stroke-width="5"/>':''}
 ${i===0||i===3?'<path d="M65 253H277" stroke="#8ca8bb" stroke-width="5"/>':''}
 <g stroke="#ffcb69" stroke-width="4" marker-end="url(#loadArrow)">
 ${(i===3?[113,223]:[168]).map(x=>'<path d="M'+x+' '+(i===3?290:y+44)+'v-36"/>').join('')}
 <path d="M168 ${top}v40"/>${i===0?'<path d="M65 64H137"/>':''}</g>
 <g font-size="16" fill="#fff"><text x="244" y="${top+17}">${load}</text><text x="244" y="${y+28}">${support}</text><text x="14" y="24" fill="#67e4d3">承力路径</text><text x="244" y="23" fill="#ffcb69">等效载荷示意</text></g>`
 root.querySelector('.loadText').innerHTML='<h3>'+title+'</h3><p>'+body+'</p><b>评审时看什么？</b><p>'+test+'</p>'
 }
 buttons.forEach((b,i)=>b.onclick=()=>draw(i));draw(0)
 root.querySelector('.pair').insertAdjacentHTML('afterend',`
 <article class="rx-demo" style="margin:18px 0">
 <h3>同样一枚助推器，从底下托和从上面挂，受力一样吗？</h3>
 <p>想象提起一只装满水的长桶。托住桶底，桶底要把水的重量传给双手。抓住提手，两侧桶壁则要把桶底吊起来。先观察支点，再看两条青色线代表的承力筒段。</p>
 <div class="pair">
  <div>
   <svg viewBox="0 0 400 360" style="background:#0c2b40;border-radius:12px;width:100%" role="img" aria-label="接地与悬挂两种状态下的竖直支反力图"></svg>
   <small>金色向下为重力，青色向上为支点反力。两侧标注给出各自承担的重量百分比。</small>
  </div>
  <div>
   <div class="buttons"><button type="button">猎鹰 9 号 · 支腿</button><button type="button">超重型 · 塔臂</button></div>
   <p class="rx-notes"></p>
   <label>重心偏移量 e　<output></output><input type="range" min="-100" max="100" step="5" value="30"></label>
   <div class="eq" aria-live="polite"></div>
   <p class="rx-summary"></p>
   <button type="button">重心回到中线</button>
  </div>
 </div>
 <details><summary>为什么重心向右移，右边就要多出力？</summary>
 <p>用两只手平托一块木板，板上放一本书。把书推向右手，右手更吃力。这就是力矩平衡。设两个支点相距 2b，助推器重量为 W，重心相对中线向右偏 e。左右支点合力 R左 + R右 = W。以左支点为轴取矩，可得 R右 × 2b = W × (b + e)。</p>
 <div class="eq">R右 = W(1 + e/b)/2<br>R左 = W(1 − e/b)/2</div>
 <p>试把重心移到右边一半，右边便承担四分之三的重量。只要外力都竖直，力臂就取水平距离。图中两种支承的高度不同，保持 e/b 相同，左右分担比例仍一样。真正改变的是筒段怎样传力。</p>
 </details>
 <p><small>这是接触已经稳定后的静力示意。把左右两侧各自的支承合成一个力，不推算每条腿的载荷。此处只比较合力，筒壁局部还可能叠加弯曲应力。重心偏移经过夸张，图中没有考虑冲击、侧风、甲板运动和塔臂柔性。实际捕获还要分析接触瞬间的相对运动。</small></p>
 <a href="https://www.spacex.com/assets/media/falcon-users-guide-2025-05-09.pdf#page=19" target="_blank" rel="noopener">猎鹰 9 号四条着陆腿 ↗</a>　<a href="https://www.spacex.com/launches/starship-flight-5/" target="_blank" rel="noopener">超重型首次塔架捕获 ↗</a>
 </article>`)
 const demo=root.querySelector('.rx-demo')
 const slider=demo.querySelector('input')
 const controls=[...demo.querySelectorAll('button')]
 let suspended=false
 function reactions(){
  const k=slider.valueAsNumber/100
  const left=50*(1-k),right=100-left,half=suspended?60:96
  const x=200+k*half,y=suspended?69:216
  const rx=(cx,pct)=>`<g transform="translate(${cx},${y})">
    <circle r="5" fill="#fff"/>
    ${pct>0?`<path stroke="#63ead7" stroke-width="5" d="M0 5V${5+pct*.38}"/><path fill="#63ead7" d="M-7 11L0 0 7 11Z"/>`:''}
    <text x="${cx<200?-45:45}" y="${23+pct*.16}" fill="#63ead7" font-weight="bold">${+pct.toFixed(1)}%</text></g>`
  demo.querySelector('svg').innerHTML=`
   <g font-size="17" text-anchor="middle" fill="white">
    <text x="200" y="25" fill="#91d2de">${suspended?'上端悬挂 · 下方筒段承受轴向拉力':'下端支承 · 上方筒段承受轴向压力'}</text>
    <path d="M163 44H237V207H163Z" fill="#d8e8eb"/>
    <path d="M163 55V197M237 55V197" stroke="#33bfae" stroke-width="7"/>
    <path d="M200 36V213" stroke-dasharray="4 4" stroke="#527685" stroke-width="2"/>
    <path d="M163 62H237M163 186H237" stroke="#6694a2" stroke-width="5"/>
    ${suspended?`<path d="M18 69H140L163 55M382 69H260L237 55" stroke="#89aaba" stroke-width="10" fill="none"/>`:
      `<path d="M163 142L104 216L163 193M237 142L296 216L237 193" stroke="#8facbb" stroke-width="8" fill="none"/><path stroke="#adbfc4" stroke-width="5" d="M37 217H363"/>`}
    <path d="M${x} 138v38" stroke="#a7630b" stroke-width="8"/>
    <path d="M${x} 138v38" stroke="#ffcb69" stroke-width="5"/>
    <circle cx="${x}" cy="133" r="8" fill="#ffcb69" stroke="#574022" stroke-width="2"/>
    <path d="M${x-9} 170h18l-9 13Z" fill="#ffcb69" stroke="#a7630b"/>
    <path d="M${200-half} 279v12m0-6h${half*2}m0-6v12M200 277v16" stroke="#acd2df" fill="none" stroke-width="2"/>
    <text x="${200-half/2}" y="310" fill="#acd2df">b</text>
    <text x="${200+half/2}" y="310" fill="#acd2df">b</text>
    <path d="M200 285H${x}" stroke="#ffcf78" stroke-width="4"/>
    <circle cx="${x}" cy="285" r="5" fill="#ffcf78"/>
    <text x="200" y="340" fill="#ffcf78">重心偏移 e = ${k.toFixed(2)} b</text>
    ${rx(200-half,left)}${rx(200+half,right)}
   </g>`
  slider.parentNode.querySelector('output').textContent=(k===0?'居中':(k>0?'向右 ':'向左 ')+Math.abs(slider.valueAsNumber)+'% 半跨')
  slider.setAttribute('aria-valuetext',slider.parentNode.querySelector('output').textContent)
  demo.querySelector('.eq').textContent='左 '+(+left.toFixed(1))+'%　＋　右 '+(+right.toFixed(1))+'%　＝　100%'
  demo.querySelector('.rx-summary').textContent=Math.abs(k)===1?'重力线正好通过一个支点，另一侧反力为零。若只能向上托，再向外移就无法静止平衡。':k===0?'重心在中线上，左右平分重量。试试切换支承方式。':'重心向'+(k>0?'右':'左')+'偏，靠近重心的一侧承担更多重量。试试切换支承方式，分担比例会变吗？'
 }
 function switchSupport(value){
  suspended=value
  demo.querySelector('.rx-notes').textContent=value?'塔臂在靠近上端的位置支承助推器。想象在重心下方把筒段切开，切口上方需要向上拉住下方的质量。':'地面托住脚垫，力沿支腿传入箭体。在支腿连接处上方横切一刀，下段需要向上顶住上方的质量。'
  controls.slice(0,2).forEach((b,j)=>{b.classList.toggle('on',value===!!j);b.setAttribute('aria-pressed',value===!!j)})
  reactions()
 }
 controls[0].onclick=()=>switchSupport(false)
 controls[1].onclick=()=>switchSupport(true)
 controls[2].onclick=()=>{slider.value=0;reactions()}
 slider.oninput=reactions
 switchSupport(false)
})()
