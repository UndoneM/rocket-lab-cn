// The two schematics share a sequence of events, not a time scale.
(()=>{
 const root=document.getElementById('separation')
 const q=s=>root.querySelector(s)
 const phases=['连接承载','准备分离','开始脱开','间距增大','独立飞行']
 const snapshots=[
  ['一级推力经过级间段传给二级。锁扣保持连接，真空喷管藏在级间段内。','飞船和助推器共同加速。开孔之间的金属仍要把轴力和弯矩传到两级接口。'],
  ['一级主机关机。解锁机构和推杆准备工作，二级没有点火。','一级多数发动机关机，部分发动机继续工作，飞船即将点火。'],
  ['锁扣释放，气动推杆对两级施加大小相等、方向相反的力。二级喷管仍未点火。','飞船发动机启动，喷流冲向一级顶部，转弯后从环形开口排出。两级尚未完全脱开。'],
  ['推杆完成行程后不再推。两级依靠已获得的相对速度继续拉开，二级喷管退出级间段。','飞船与助推器的相对距离增大，喷流有了更大的扩散空间，助推器准备翻转。'],
  ['二级已拉开距离，真空梅林发动机启动。级间段留在一级上。','飞船继续加速。V3 助推器带着一体化热分级结构返回，早期构型另有抛环动作。']
 ]
 function sketch(hot){
  const key=hot?'hot':'cold'
  const jet=hot?'#ffc776':'#70eed7'
  const bell=x=>`<path transform="translate(${x} 0)" d="M-6 0H6Q5 11 13 26H-13Q-5 11-6 0" fill="#486478" stroke="#e4f2fc" stroke-width="1.6"/>`
  const jets=hot?[-28,0,28]:[0]
  return `<figure class="sep-${key}">
  <svg viewBox="0 0 440 294" role="img" aria-label="${hot?'星舰热分离，燃气从级间开口排出':'猎鹰 9 号冷分离，推杆先把两级推开'}">
  <defs><linearGradient id="sep-${key}-skin"><stop stop-color="#648399"/><stop offset=".37" stop-color="#e3f0fa"/><stop offset="1" stop-color="#678398"/></linearGradient>
  <linearGradient id="sep-${key}-fire" x2="0" y2="1"><stop stop-color="white"/><stop offset=".5" stop-color="#ffbd57"/><stop offset="1" stop-color="#f76930" stop-opacity="0"/></linearGradient></defs>
  <g stroke="#87b2c0" stroke-width=".7" opacity=".18">${Array.from({length:12},(_,i)=>`<path d="M0 ${i*24+6}H440"/>`).join('')}</g>
  <g transform="translate(220 0)">
   <g class="sep-lower">
    <path d="M-58 148V283H58V148" fill="url(#sep-${key}-skin)"/>
    <path d="M-52 149H52V208H-52Z" fill="#163249"/>
    <path d="M-52 208Q0 166 52 208V227H-52Z" fill="#577b8a" stroke="#c0e7ed" stroke-width="3"/>
    <path d="M-57 225H57M-57 234H57M-57 267H57" stroke="#456478" stroke-width="1"/>
    ${hot?`<path d="M-55 207Q0 156 55 207" stroke="#ffbc6d" stroke-width="4" fill="none"/>
    <path d="M-58 146H-50V171H-58M58 146H50V171H58" stroke="#e4e9ed" stroke-width="2" fill="#556c82"/>
    <path d="M-58 223L-92 229V238L-58 236M58 223L92 229V238L58 236" fill="#597887" stroke="#9cc1ce"/>`:
    `<path d="M-52 149V209M52 149V209" stroke="#28384b" stroke-width="9"/>
    <g class="sep-push" stroke="#6dedd7" stroke-width="5"><path d="M-42 196V146M42 196V146"/></g>
    <path d="M-42 199V170M42 199V170" stroke="#3f8997" stroke-width="11"/>`}
   </g>
   <g class="sep-top">
    <path d="M-58 60V147H58V60" fill="url(#sep-${key}-skin)"/>
    <rect x="-51" y="60" width="102" height="85" fill="#213e54"/>
    <path d="M-50 60V104Q0 128 50 104V60" fill="#507e93" stroke="#bfd5df" stroke-width="2"/>
    <rect y="128" x="-53" width="106" height="7" fill="#8fb7c6"/>
    <g transform="translate(0 134) ${hot?'':'scale(1.96 1.78)'}">${jets.map(bell).join('')}</g>
    <g class="sep-flames">${jets.map(x=>`<path transform="translate(${x} ${hot?160:180})" d="M-12 0Q-16 26 0 66Q16 26 12 0Z" fill="url(#sep-${key}-fire)"/>`).join('')}</g>
   </g>
   <g class="sep-vent" fill="none" stroke-width="7" stroke-linecap="round">
    ${[-1,1].map(d=>`<g transform="scale(${d} 1)"><path d="M5 164Q10 190 50 184T133 178" stroke="#ff8a39"/><path d="M6 163Q10 185 50 183T115 179" stroke="#ffef9a" stroke-width="3"/><path d="M120 165L137 178L116 186" stroke="#ffac56" stroke-width="4"/></g>`).join('')}
   </g>
  </g>
  <g font-size="16" fill="#edf6ff"><text x="16" y="27" font-size="19" font-weight="700" fill="${jet}">${hot?'热分离　星舰 V3':'冷分离　猎鹰 9 号'}</text>
  <text x="423" y="27" text-anchor="end" class="sep-ignition"></text>
  <text x="15" y="75">二级</text><text x="15" y="263">一级</text>
  <text x="421" y="132" class="sep-action" text-anchor="end" fill="${jet}"></text></g>
  <path d="M62 70H145M63 258H135" stroke="#8bb9cc" stroke-dasharray="4 4"/>
  <path class="sep-guide" stroke="${jet}" stroke-width="1.3" fill="none"/>
  </svg><figcaption class="sep-readout"></figcaption></figure>`
 }
 const links=q('.sep-links')
 root.insertAdjacentHTML('afterbegin',`<div class="kicker">级间接口　 /　 分离时序</div>
 <h3 id="sep-title">冷分离与热分离，先分开还是先点火？</h3>
 <p>盯住二级喷管出口。猎鹰 9 号先靠分离机构把两级推开，再点燃二级，属于<b>冷分离</b>。星舰在两级尚未完全分开时就点燃飞船发动机，属于<b>热分离</b>，也叫热分级。“冷”和“热”说的是分离时级间有没有二级主发动机的高温喷流，与推进剂的储存温度无关。</p>
 <div class="sep-machine"><label for="sep-scrub">同步观察级间剖面 <output id="sep-state" for="sep-scrub"></output></label>
 <input type="range" id="sep-scrub" min="0" max="100" value="50" step="1">
 <div class="sep-keys">${phases.map((name,i)=>`<button type="button" data-sep-step="${25*i}"><span class="sep-long">${name}</span><span class="sep-short">${['承载','准备','脱开','拉开','飞行'][i]}</span></button>`).join('')}</div></div>
 <div class="sep-duo">${sketch(false)}${sketch(true)}</div>
 <small>两图按动作对齐，时间、尺寸和喷流形状均为示意。为看清排气，只画穿过示意剖面的喷管和推杆。星舰图中的橙色弧线表示一级顶部的防护结构。</small>
 <div class="sep-calc">
 <div><h4>冷分离的关键在净空</h4>
 <p>猎鹰 9 号一级关机后，高压氦气驱动机构释放三处锁扣，四个气动推杆提供分离冲量。把二级真空喷管想成从套筒里抽出的喇叭口。两级即使都在高速向前飞，喷管也可能仍在筒内。</p>
 <p>以 SPHEREx 发射前计划为例，起飞后 2 分 16 秒一级关机，2 分 20 秒分离，2 分 28 秒二级点火。从分离到点火约 8 秒，从一级关机到二级点火约 12 秒。这个时序只对应这份任务计划。</p></div>
 <div><h4>热分离的关键在排气</h4>
 <p>星舰第 16 飞的近似时间表中，2 分 18 秒一级多数发动机关机，2 分 20 秒飞船六台猛禽点火并分离。两级推力可以短时重叠，缩短上升中的无动力间隔，同时让一级顶部承受近距离喷流冲击。</p>
 <p>级间环的开口给燃气让路，开口间的金属仍要传力。喷流撞到顶部再向外转弯，压力分布会随间隙、姿态和发动机启动顺序改变。左右不对称时，即使轴向力合适，也可能产生偏转力矩。</p></div></div>
 <details><summary>手算冷分离　相同的推力冲量，两级各改变多少速度？</summary>
 <p>沿箭轴向前为正，取分离前共同速度为参考。短时内把两级质量视为常数，忽略两级外力产生的相对加速度。推杆给二级的冲量为 +J，给一级的是 −J。由冲量等于动量变化，得到</p>
 <div class="eq">J = ∫ F dt　　Δv₁ = −J/m₁　　Δv₂ = J/m₂<br>Δv<sub>相对</sub> = Δv₂ − Δv₁ = J(1/m₁ + 1/m₂)</div>
 <p>假设一级剩余质量为 40 t，二级和载荷共 100 t，总分离冲量为 20 kN·s。换成国际单位，一级速度变化为 −20,000/40,000 = −0.50 m/s，二级为 +0.20 m/s。两级拉开的速度是 0.70 m/s。推杆脱离后若匀速相对滑行 2 秒，轴向间距将再增大 1.40 m。这组数仅供演算。</p>
 <p class="sep-why"><b>反例</b>　若只拿二级的 0.20 m/s 乘 2 秒，就会漏掉一级相对后退的 1.00 m。即使轴向间距足够，姿态偏差也会让喷管边缘扫到筒壁。还应核对横向净空和相对角速度。</p></details>
 <details><summary>热分离的载荷　为什么不能把发动机推力直接当作隔热板受力？</summary>
 <p>发动机推力作用在飞船上。一级顶面受到的载荷取决于燃气在局部怎样减速和转弯。只看压力项，取受压面外法向为 n，位置矢量 r 从一级质心指向面元，Δp 为外侧相对背面的压差。</p>
 <div class="eq">dF = −Δp n dA　　F = ∫ dF　　M = ∫ r × dF<br>Q/A = ∫ q″(t) dt</div>
 <p>最后一式只针对均匀受热的小面片。压力按面积累加得到力，热流密度按时间累加得到单位面积吸热量。假设 2 m² 平板上均布压差为 5 kPa，合力大小为 10 kN。若作用线偏离质心 0.3 m，力矩大小为 3 kN·m。另设净热流密度 100 kW/m²，持续 0.2 s，则单位面积吸热量为 20 kJ/m²。</p>
 <p class="sep-why"><b>反例</b>　两侧各承受 5 kN，若力臂等长、力矩相反，合力矩可以为零。若一侧先建立压力，合力矩便可能不为零。只知道合力，无法还原偏转趋势。这些假设值不能代表星舰实测。</p>
 <p>NASA 在早期热分级研究中比较了不同启动时序下的流场与气动载荷，并用第 2 飞数据对照计算。要估计结构温度，还需结合材料、厚度和初温，参见<a href="#thermal">非稳态导热与热浸</a>。</p></details>
 <p><b>怎么读首页动画</b>　猎鹰示意选取海上回收，和上方 SPHEREx 的陆地回收计划分开看。星舰示意按第 16 飞任务节点切换镜头。第 10 章可对照<a href="#ss">热分级环的代次和两次捕获</a>。</p>`)
 links.insertAdjacentHTML('afterbegin','<a href="#launch" data-replay="cold" data-at="29">回放冷分离 ↑</a><a href="#launch" data-replay="hot" data-at="18">回放热分离 ↑</a>')
 links.insertAdjacentHTML('afterend',`<div class="sep-refs">
 <a href="https://www.spacex.com/assets/media/falcon-users-guide-2025-05-09.pdf#page=19">Falcon User’s Guide · §2 ↗</a>
 <a href="https://science.nasa.gov/blogs/spherex/2025/03/11/key-milestones-for-tonights-launch-2/">NASA · SPHEREx 发射计划 ↗</a>
 <a href="https://www.nas.nasa.gov/SC24/research/project24.php">NASA · 热分级流场仿真 ↗</a>
 <a href="https://www.spacex.com/launches/starship-flight-16/">SpaceX · 第 16 飞时间表 ↗</a></div>`)
 const slider=q('#sep-scrub')
 const step=(x,a,b)=>Math.min(1,Math.max(0,(x-a)/(b-a)))
 function render(){
  const t=slider.valueAsNumber,i=t<25?0:t<50?1:t<64?2:t<96?3:4
  const title=phases[i]
  q('#sep-state').value=title
  slider.setAttribute('aria-valuetext',title)
  root.querySelectorAll('[data-sep-step]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  for(const hot of [false,true]){
   const box=q(hot?'.sep-hot':'.sep-cold'),get=sel=>box.querySelector('.sep-'+sel)
   const open=step(t,50,94)
   const burning=hot?t>=50:t>=96
   const separation=open*87
   const y=separation*.27
   get('top').setAttribute('transform',`translate(0 ${-y})`)
   get('lower').setAttribute('transform',`translate(0 ${separation-y})`)
   if(!hot)get('push').setAttribute('transform',`translate(0 ${-Math.min(19,separation)})`)
   get('flames').style.display=burning?'':'none'
   get('flames').setAttribute('transform',hot?`translate(0 160) scale(1 ${Math.min(1,.30+open*1.25)}) translate(0 -160)`:'')
   get('vent').style.display=hot&&t>=50&&t<75?'':'none'
   get('vent').setAttribute('opacity',1-step(t,56,75))
   get('vent').setAttribute('transform',`translate(0 ${separation-y})`)
   get('ignition').textContent=burning?'二级已点火':'二级未点火'
   get('ignition').setAttribute('fill',burning?'#ffce83':'#c6dfec')
   get('action').textContent=hot?'排气开口':'气动推杆'
   get('guide').setAttribute('d',`M391 141H327L${hot?274:262} ${(hot?176:162)+separation-y}`)
   get('readout').textContent=snapshots[i][hot?1:0]
  }
 }
 slider.oninput=render
 root.querySelectorAll('[data-sep-step]').forEach(btn=>btn.onclick=()=>{slider.value=btn.dataset.sepStep;render()})
 render()
})()
