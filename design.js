(() => {
 const root=document.getElementById('designLab')
 const cases=[
 ['停在发射台','支点在箭底，地面承托整箭。横风作用在整流罩和长筒段上，底部除了轴向力还会承受弯矩。加注前后，贮箱内压、质量与固有频率都会改变。','地面连接件如何允许热收缩？把摆臂、快断接头和电缆一起做撤收试验，核对释放后有没有干涉。','地面支座','重量与侧风'],
 ['一级推举','发动机通过推力架把力传到尾段，再经过贮箱筒段、级间结构和载荷适配器传给上面的质量。沿箭体截一刀，截面以上所有部件都要跟着加速。','同一截面一侧可能受弯压，另一侧受弯拉。最大动压时刻未必就是最大弯矩时刻，还要看迎角、风和惯性力的分布。','推力架','上部惯性载荷'],
 ['分级之后','原先通过级间段传递的轴向力消失，二级发动机支承开始独立承担推力。两个自由飞行的物体分别振动，原先整箭的约束条件已经改变。','检查分离面附近的相对位移和姿态，复核插头、管路与喷管的运动包络。地面分离试验要说明怎样补偿重力影响。','二级推力架','载荷与二级'],
 ['接地缓冲','接地点从发动机支承附近转移到多条支腿的脚垫。地面反力经支腿和铰点传给箭体局部加强框。若一条腿先接触，瞬时载荷分配会严重不均。','检查腿锁定状态、缓冲器行程和局部变形。把落震试验中的载荷时间历程与模型对照，检查峰值和吸收的能量。','着陆腿','剩余质量']
 ]
 root.innerHTML=`<p>假设要把一颗光学卫星送入近地轨道，还希望一级能重复使用。先把任务拆成可验证的要求，再决定各级怎么连接。下面跟着同一枚箭，观察支点怎样随任务阶段移动。</p>
 <div class="buttons">${cases.map(c=>'<button>'+c[0]+'</button>').join('')}</div>
 <article class="pair"><div><svg viewBox="0 0 440 300" style="width:100%;background:#0c2b40;border-radius:12px" role="img" aria-label="箭体支承和载荷路径示意"></svg></div><div aria-live="polite" class="loadText"></div></article>
 <h3>怎样从任务要求走到可验证的结构？</h3>
 <div class="pair">
 <article><b>01　任务与接口</b><p>轨道和卫星质量决定运输任务。卫星的包络、安装孔位、重心区间、允许振动和洁净度决定了接口。光学载荷还可能对污染、温差和分离冲击敏感。把这些量写入接口控制文件，标出单位、坐标系、责任方和验证方式。</p></article>
 <article><b>02　功能分配与方案选择</b><p>按供能、承力、测量、通信、热管理和故障处置划分功能。例如，地面可供电和调温，起飞后必须由箭上接管。一级关注起飞推力和回收，二级关注真空效率、滑行期间的保温和再启动。每个跨级接口都要定义正常、断开和异常三种状态。</p></article>
 <article><b>03　结构选型与质量迭代</b><p>贮箱兼作承力壳体可以减少独立骨架，却让内压、弯曲和轴压共同作用。共底贮箱减少一段筒体，也加重隔热和密封验证的负担。加厚蒙皮会改变质量、质心和惯量，必须把变化送回总体、推进和控制团队复算。</p></article>
 <article><b>04　载荷工况与失效模式</b><p>逐项列出运输、竖立、加注、起飞、跨声速、关机、分离和回收。检查材料屈服、薄壁失稳、焊缝疲劳、局部压溃和热变形。薄壳可能远在材料屈服之前就失稳，几何初始缺陷会让理想模型高估承载能力。</p></article>
 <article><b>05　从刚体走向柔性系统</b><p>把箭身想成一根质量随时间改变的梁。推进剂晃动、箭体弯曲和发动机摆动都可能被传感器测到。先用模态试验确认频率与振型，再用结构和控制联合模型检查传感器所在位置的运动。只看质心轨迹会漏掉局部振动。</p></article>
 <article><b>06　试验与复飞判据</b><p>先做材料试样和接头试验，再做贮箱压力、结构静力、振动、热循环和分离试验，最后检查系统联合工作。复飞时将飞行记录与允许范围逐项对照，结合无损检查和部件履历决定放行、返修或更换。</p></article></div>
 <details><summary>机械推导　为什么薄壁圆筒的环向应力是轴向的两倍？</summary><p>取半径 R、壁厚 t、长度 ℓ 的理想闭口薄壁圆筒，内外压差 p 为正。沿轴线剖开，压力在直径平面上的投影合力是 2pRℓ，两条切边的拉力合计 2σθtℓ。令二者平衡，得到 σθ = pR/t。</p><p>再沿横截面切开，封头受力 pπR² 由周边薄壁面积 2πRt 承担，所以 σz = pR/(2t)。若同时有轴向压缩力 N，远离局部接头的平均轴向应力还需减去 N/(2πRt)。</p><p>这里只讨论均匀薄壁、静压、远离端部的膜应力。开孔、焊缝、加强框、温差和屈曲需要单独分析。不能凭这两式判断实际贮箱是否合格。</p></details>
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
})()
