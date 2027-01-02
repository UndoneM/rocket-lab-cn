(()=>{
 const {fix:f,label:L,teal,blue,rust,ink,line,dot,path,chart,seq}=HandbookStudy
 const {fields,choices,fig,study,row,paper,geo,plan,time}=GroundBook
 const {schedule}=PassModel
 const ref={a:7037.4,i:97.951,latitude:65,meridian:0,cutoff:10,passes:2,eff:70,setup:45,initial:123,policy:0,outage:0}
 const {charts:[queue,capacity,bound,coverage],set,q,update,readouts}=study('systems','recorder','系统工程与验证','每天能传 31.5 GB，为什么还会丢数据？',`
 <p>望远镜把图像写进记录器，天线只能在排好的时段把数据送下去。想象一个不断进水、偶尔才能开闸的水箱。今天的总排水能力很大，第一次开闸前，水位仍可能已经越过箱沿。</p>
 <div class="op-source"><b>公开参数</b><p>任务论文给出科学数据约 20 GB/天、记录器 128 GB、Ka 波段 600 Mbit/s，典型单次下传约 5 分钟，期间暂停成像。5 分钟是任务中的典型时长，算例另把它设成每场上限。</p><b>本页假设</b><p>基准工况假设记录器在当天开始时已占用 123 GB。由<a href="#visibility">第七章的单站几何</a>算出窗口，站点和排班均为假设。每次先准备，再用最多 300 s 下传。真实任务使用多个地面站，还须满足姿态和避光要求。</p></div>
 <div class="study-grid">${fig('记录器全天占用量与另一种排程对照，标出容量和首次溢出时刻','青线表示当前排程，蓝虚线把“优先最早”改成“优先最晚”，其余排程则对照“优先最早”，橙色水平线为 128 GB 上限，橙点是第一次溢出的起点。竖线标出下传，底部灰线表示几何机会。',316)}
 <div>${fields('initial','policy','passes','eff','setup','outage')}
 ${choices([['早传基准',ref],['同容量晚传',{...ref,policy:1}],['空机早传',{...ref,initial:0}],['取消第一场',{...ref,outage:1}],['全天无下传',{...ref,passes:0}]])}
 <small>上限与效率和<a href="#mission-map">任务数传页</a>同步。取消按排定后的时间顺序计，无对应场次就不取消。以上预设同时恢复基准轨道和测站。</small></div></div>
 <div class="study-metrics"></div><p class="op-headline"></p>
 <h5>一　先把几何机会变成能用的秒数</h5>
 <div class="study-grid">${fig('从理想容量到时段约束后的容量与实际送达量','第一条用每场 300 秒，第二条扣除短窗口、未排到和取消的场次，第三条再扣除缓冲区内没有足够数据的空闲部分。单位为十进制 GB。',220)}
 <div><div class="eq">有效时长 dⱼ = min[300, max(0, 窗长 − 准备时间)]<br>可传容量 Cⱼ = 600 η dⱼ / 8,000</div>
 <p class="op-cap"></p><p>先剔除没有净时长的窗口。按时长优先时，比较封顶后的净时长，相同则先到先用。选择哪一场与预约后是否取消分开处理，不自动补排。</p></div></div>
 <div class="op-table"><table><caption>选中的通信窗口 · 过境编号与第七章一致</caption><thead><tr><th>过境</th><th>开始下传</th><th>秒</th><th>传前 GB</th><th>送达 GB</th><th>传后 GB</th></tr></thead><tbody class="op-events"></tbody></table></div>
 <h5>二　沿时间顺序累计，先判断会不会装满</h5>
 <p>为隔离排程的影响，固定本日新增总量为 20 GB。把新增量均匀摊到下传以外的时间，包括准备段。只对实际执行的场次求和。即使队列提前清空，整个预约下传段仍暂停写入。若 B 是上次传完后的占用，距离下次开始发数还有 Δt 秒，就有</p>
 <div class="eq">写入速率 g（GB/s）= 20 / (86,400 − Σdⱼ)<br>计划写入后 B* = B + gΔt　　溢出 L = max(0, B* − 128)<br>传前 B⁻ = min(128, B*)　　送达 S = min(Cⱼ, B⁻)<br>传后 B⁺ = B⁻ − S</div>
 <p class="op-work"></p>
 <p class="study-note"><b>反例　容量够用，时间却不对。</b>　早传和晚传两个预设每天都能传 31.5 GB。初始只剩 5 GB 空间，第一场若安排在晚上，即使最后的记录器还有空位，白天溢出的数据也已丢失。选择“空机早传”，还能看到另一个极端，第一场开始时可能根本没有足够的数据可发。</p>
 <h5>三　怎样验收一天的排程？</h5>
 <div class="op-table"><table class="op-verdict"><caption>以下为算例自定的三条判据，不能用来判定实星合格</caption><thead><tr><th>检查</th><th>当前证据</th><th>结论</th></tr></thead><tbody class="op-checks"></tbody></table></div>
 <p class="op-mass"></p>
 <h5>反推要求　第一场最迟何时开始，最多能带多少旧数据？</h5>
 <div class="study-grid">${fig('当前排程逐段回推的期初最大允许占用量及实际初值','青线是从日末逐段回推的可接受上界。橙线为正向计算的实际占用。若当前值超过青线，后面的安排无法避免溢出。横轴从左往右读，反算从右往左做。')}
 <div><p>从日末允许装满 128 GB 的状态往回走。写入段会吃掉空间，前一刻的上限要减去新增量。下传段可以释放空间，传前上限等于传后上限加容量，最高只能取 128 GB。</p>
 <div class="eq">写入前 B上 = B后上 − gΔt<br>下传前 B上 = min(128, B后上 + C)<br>首场截止时刻 t限 = (128 − B初)/g</div>
 <p class="op-bound"></p>
 <div class="buttons"><button type="button" class="op-apply">按上限向下取整，代回检查</button></div>
 <small>截止时刻仅检查第一次下传前的容量，回推上限还会检查之后的所有空档。这里求一天内无溢出的条件，期末不积压要另查。</small></div></div>
 <details><summary>要把这个模型变成试验，哪些证据还缺失？</summary>
 <p>把已知长度的数据包写进记录器，按时间表送入模拟链路。分别注入准备超时、取消一场、记录器近满和队列提前清空。试验结束核对包序号、接收端校验结果、设备占用计数及事件时间戳。先按整天总量做守恒，再按事件前后逐项定位第一处差异。</p>
 <p>本页假设一旦溢出就丢弃新数据，已经送达的字节立即释放空间。真实产品可能保留副本、等待确认、压缩比随场景变化，或给工程遥测预留空间。要验证连续多天，还要把终值交给次日，并按新的轨道相位重新求窗。仅在本日内计出的最长空档无法覆盖跨日的间隔。</p></details>
 <h5>四　从传完字节，到得到完整光谱</h5>
 <div class="study-grid">${fig('巡天排程论文给出的计划覆盖门槛、仿真结果和按覆盖缺口换算的数量','横轴只画出 96% 至 100%，放大计划值和要求的差别。图中数据来自论文的名义轨道仿真，不随上方假设排程变化。',206)}
 <div><p>Bryan 等的巡天排程论文第 5 节把一个天空像元与一个光谱通道的组合称为一个体素。按该文的 6.15″ 像元口径，一轮全天巡天约有 141.4 亿个空间像元，再乘 102 个通道。</p>
 <div class="eq">N ≈ 14.14 × 10⁹ × 102 ≈ 1.442 × 10¹²<br>计划余量 = 99.54% − 98% = 1.54 个百分点</div>
 <p>这个差距对应约 222 亿个体素。99.54% 是标称轨道仿真中第 2 轮巡天的计划覆盖率，其余三轮不低于此值。若恰好丢掉唯一一次访问，影响会与丢掉重复访问完全不同，不能把丢失字节比例直接从覆盖率中减掉。</p></div></div>
 <p class="op-muted">排程论文按 6.15″ 计，任务概览取近似值 6.2″。这里沿用排程论文的分母。实测数据还要检查坏像元、丢包和异常中断，才能判断最终科学产品的完整度。</p>`,
 [paper,['Bryan 等 · 排程与覆盖率，图 5','https://arxiv.org/html/2508.20332v1#S5'],['NASA · 产品验证','https://www.nasa.gov/reference/5-3-product-verification/']])
 const x=v=>48+(v-96)*89
 coverage.innerHTML=L(16,25,'计划体素覆盖率 / %','start')+[96,97,98,99,100].map(v=>line(x(v),48,x(v),165)+L(x(v),188,v)).join('')+
  line(x(98),46,x(98),159,rust,2,'5 3')+line(x(99.54),46,x(99.54),159,teal,2.5)+
  L(x(98)-9,66,'要求 98%','end',rust)+L(x(99.54)-8,94,'计划 99.54%','end',teal)+
  line(x(98),122,x(99.54),122,blue,3)+dot(x(98),122,rust)+dot(x(99.54),122,teal)+L((x(98)+x(99.54))/2,148,'1.54 个百分点','middle',blue)
 update([...geo,...plan],(s,O,pass,r)=>{
  const other=schedule(O,{...s,policy:s.policy===0?1:0})
  const active=r.slots.filter(w=>!w.miss),first=active[0],raw=s.passes*22.5*s.eff/100
  const low=16*Math.floor(Math.max(0,Math.min(...r.points.concat(other.points).map(v=>v[1]))-4)/16)
  const a=chart([0,4,8,12,16,20,24],seq(5,j=>low+(128-low)*j/4),'假想日内时刻 / h','记录器占用 / GB')
  const curve=(v,c,w,d)=>path(v.points.map(([t,q])=>[a.X(t/3600),a.Y(q)]),c,w,d)
  queue.innerHTML=a.axes+line(53,40,407,40,rust,2,'5 3')+
   active.map(w=>line(a.X(w.from/3600),41,a.X(w.from/3600),228,'#aad6cf',2)).join('')+
   curve(other,blue,2,'5 4')+curve(r,teal,3)+(r.first===null?'':dot(a.X(r.first/3600),40,rust,6))+
   O.passes.map(w=>line(a.X(w.start/3600),299,a.X(w.end/3600),299,'#8da2b2',8)).join('')
  const back=chart([0,4,8,12,16,20,24],[0,32,64,96,128],'假想日内时刻 / h','可接受的占用上界 / GB')
  const envelope=r.envelope.map(([t,v])=>[back.X(t/3600),back.Y(v)])
  bound.innerHTML=back.axes+path(envelope,teal,3)+path(r.points.map(([t,v])=>[back.X(t/3600),back.Y(v)]),rust,2,'4 3')+
   dot(back.X(0),back.Y(r.allow),teal,6)+dot(back.X(0),back.Y(s.initial),rust,4)
  const deadline=(128-s.initial)/r.rate
  const slack=r.allow-s.initial
  set('bound',`按当前写入率，期初剩余 ${128-s.initial} GB，${s.initial<=108?'足以容纳全天新增量':s.initial===128?'已无可用空间，继续写入前需要先下传':'需在 '+time(deadline)+' 前开始释放空间'}。从日末回推，期初最多允许 ${f(r.allow,4)} GB。当前${slack>=-1e-9?'尚有余量':'已超出'} ${f(Math.abs(slack),4)} GB。`)
  const apply=q('.op-apply')
  apply.dataset.patch=JSON.stringify({initial:Math.floor(r.allow+1e-10)})
  apply.textContent='代回 '+Math.floor(r.allow+1e-10)+' GB 验算'
  apply.removeAttribute('aria-pressed')
  const limit=Math.max(20,raw)
  capacity.innerHTML=[['名义上限',raw,blue],['排程容量',r.total,ink],['实际送达',r.sent,teal]].map(([title,v,c],i)=>{
   const y=28+66*i
   return L(16,y,title,'start')+L(424,y,f(v,3)+' GB','end',c)+line(18,y+21,422,y+21,'#deeaee',14)+line(18,y+21,18+404*v/limit,y+21,c,14)
  }).join('')
  readouts([['排程容量',f(r.total,2)+' GB'],['真正送达',f(r.sent,2)+' GB'],['溢出丢失',f(r.over,3)+' GB'],['期末占用',f(r.q,3)+' GB']])
  set('headline',`几何可见 ${O.passes.length} 次，实际执行 ${active.length} 次。本日内最长无下传区间 ${f(r.gap/3600,2)} h。${r.first===null?'全日没有溢出。':'从 '+time(r.first)+' 开始溢出。'}蓝虚线取${s.policy===0?'最晚':'最早'}的窗口，对照丢失 ${f(other.over,3)} GB。`)
  set('cap',first?`首场窗口 ${f(first.width,2)} s，扣去准备 ${s.setup} s，再按 300 s 封顶，可用 ${f(first.duration,2)} s。容量 = 600 × ${f(s.eff/100)} × ${f(first.duration,2)} / 8,000 ≈ ${f(first.cap,3)} GB。`:'没有执行下传。若已预约，请检查几何窗口、准备时间或取消项。')
  q('.op-events').innerHTML=r.slots.map(w=>row(w.miss?[w.j+1,'已取消','0','—','0','—']:[w.j+1,time(w.from),f(w.duration,1),f(w.before,3),f(w.sent,3),f(w.after,3)])).join('')||'<tr><td colspan="6">本日没有排定下传。</td></tr>'
  set('work',`总下传时间 ${f(r.paused,1)} s，其余时段按 ${f(r.rate*1000,5)} MB/s 写入。`+(first?`第一次传输前拟占用 ${s.initial} + ${f(first.from,2)} × ${r.rate.toExponential(4)} ≈ ${f(s.initial+first.from*r.rate,3)} GB。容量限制后存有 ${f(first.before,3)} GB，实际发送 ${f(first.sent,3)} GB。`:`全日写入 20 GB，与期初 ${s.initial} GB 相加后按容量上限截断。`))
  const verdict=(name,value,yes)=>row([name,value,yes?'满足':'未满足'])
  q('.op-checks').innerHTML=verdict('日容量 ≥ 20 GB',f(r.total,3)+' GB',r.total>=20-1e-9)+verdict('无溢出',f(r.over,3)+' GB',r.over<=1e-9)+verdict('不丢数据且积压不增长',f(r.q,3)+' / 期初 '+s.initial+' GB',r.q<=s.initial+1e-9&&r.over<=1e-9)
  set('mass',`独立核对守恒。期初 + 新增 − 送达 − 溢出 − 期末 = ${s.initial} + 20 − ${f(r.sent,4)} − ${f(r.over,4)} − ${f(r.q,4)}。用未舍入值计算，差额 ${f(r.closure,8)} GB。已排却空闲的容量为 ${f(r.unused,3)} GB。`)
 })
})()
