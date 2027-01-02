(()=>{
 const {fix:f,label:L,teal,rust,ink,blue,chart,line,dot,path,seq,plot}=HandbookStudy
 const {fields,choices,fig,study,row,paper,geo,time}=GroundBook
 const {rad,R,omega,day}=PassModel
 const {sin,cos,PI,acos,abs,max,min}=Math
 const reference={a:7037.4,i:97.951,latitude:65,meridian:0,cutoff:10,arc:1,sample:50}
 const {set,charts:[globe,profile,ribbon],q,update,readouts}=study('elements','visibility','地面站与可见弧段','卫星一天绕地球十几圈，地面站能见到几次？',`
 <p>假设你站在北纬 65° 的一副天线旁。即使卫星正在经过北半球，地球的弧面也可能把它挡住。先从地心看测站与卫星的夹角，再到天线旁看卫星高出地平线多少。仰角达到门限，才有几何上的通信机会。</p>
 <div class="study-grid"><figure class="op-night">${plot('地心、测站和卫星所在截面及测站局部水平线、仰角与视线',312)}
 <figcaption>上图是测站处的局部截面，水平正方向始终朝向卫星的地面投影。青线指向卫星，金虚线表示最低仰角。左下小图把地心角放回完整的地球。两幅图各自按比例绘制。</figcaption></figure>
 <div>${fields('latitude','meridian','cutoff')}
 ${choices([['北纬 65° 基准',reference],['近极区',{latitude:78,meridian:0,cutoff:10}],['短窗口',{...reference,meridian:-15,arc:7}],['全天看不到',{latitude:80,meridian:12,cutoff:60,a:6800,i:103,arc:1}]])}
 <details><summary>调整轨道参数，读懂起始经度差</summary>
 ${fields('a','i')}
 <p>沿用<a href="#mission-orbit">任务页</a>的半长轴、倾角。取一个假想的 24 小时，起点为卫星由南向北越过赤道的时刻。此时从升交点向东量到测站子午面，得到起始经度差 θ₀。没有给定绝对日期与恒星时，这个数不等同于地图经度。</p></details>
 <p class="op-baseline"></p></div></div>
 <div class="study-metrics"></div>
 <h5>一　把测站和卫星放进同一个坐标系</h5>
 <p>取地心惯性系，x 轴指向初始升交点，z 轴指向北极。φ 为测站地心纬度，i 为轨道倾角，n = √(μ/a³) 为圆轨道角速度。卫星先在赤道面上转过 u，再绕 x 轴抬起轨道面。测站随地球向东转过 ω地 t。两条单位向量的点积就是地心夹角 ψ 的余弦。</p>
 <div class="eq">u = nt，θ = θ₀ + ω地 t<br>卫星方向 r̂ = (cos u, cos i sin u, sin i sin u)<br>天顶方向 ŝ = (cos φ cos θ, cos φ sin θ, sin φ)<br>cos ψ = r̂ · ŝ</div>
 <p class="op-spin"></p>
 <div class="study-grid">${fig('一次过站的仰角历史、最低仰角以及入窗和出窗位置','青线给出该次过境的仰角。橙虚线是门限，两根竖线截出满足仰角门限的时间，圆点随滑块移动。横轴只取本日内的局部时段。')}
 <div>${fields('arc','sample')}
 <div class="eq">U = a cos ψ − R　　H = a sin ψ<br>斜距 ρ = √(U² + H²)<br>仰角 E = atan2(U, H)</div>
 <p class="op-look"></p>
 <p class="op-window"></p></div></div>
 <details><summary>从仰角反推允许的地心角</summary>
 <p>把视线放在天顶方向和局部水平方向上分解，得到 U 和 H。由 U cos E = H sin E 整理得 a cos(ψ + E) = R cos E。在可见半球内，最低允许仰角 Eₘᵢₙ 对应最大地心角。</p>
 <div class="eq">ψₘₐₓ = arccos[(R/a) cos Eₘᵢₙ] − Eₘᵢₙ</div>
 <p class="op-cone"></p><p>公式假定地球为球体，球半径取赤道半径 R = 6,378.137 km，测站海拔为零。近似地球自转角速率为 7.292115 × 10⁻⁵ rad/s。计算只考虑二体圆轨道与地球自转。真实过境还需把定轨历元、地球姿态、椭球法线、摄动与测站遮挡纳入同一计算。</p></details>
 <h5>二　找出每次越过门限的时刻</h5>
 <figure>${plot('一天中各次可见弧段及其时长，橙色表示当前选中的窗口',212)}<figcaption>每根竖条的位置代表过境时间，高度代表窗口长度。横向宽度仅为方便辨认。点下表的序号，可以把那次过境送入下一节做测距反算。</figcaption></figure>
 <p class="op-refine"></p>
 <div class="op-table"><table><caption>假想日内的几何可见窗口，时刻为起点后的时分秒</caption><thead><tr><th>选看</th><th>开始</th><th>结束</th><th>秒</th><th>最高仰角</th></tr></thead><tbody class="op-windows"></tbody></table></div>
 <p class="study-note"><b>反例　每分钟看一次会漏掉什么？</b>　<span class="op-graze"></span>峰值搜索也有前提，两个采样时刻之间不能藏着多个相邻的峰。对照更细的采样步长，可以检查这条圆轨道上的计算稳定性。</p>
 <p>这里给出的是几何机会。要真正开始发数，还须排到地面天线、建立链路，并满足航天器指向和功率约束。<a href="#recorder">把这些窗口换算成可用数据量 →</a></p>`,
 [paper,['T. S. Kelso · 测站坐标、斜距与仰角','https://celestrak.org/columns/v02n02/'],['JPL · 天文常数','https://ssd.jpl.nasa.gov/astro_par.html']])
 const demonstration=PassModel.orbit({...reference,meridian:-15}).passes[6]
 const coarse=Math.floor(demonstration.start)-1
 set('graze',`选择“短窗口”。第七个窗口从第 ${f(demonstration.start,1)} 秒至第 ${f(demonstration.end,1)} 秒，只有 ${f(demonstration.width,1)} 秒。若在第 ${coarse} 和 ${coarse+60} 秒各检查一次，这两次都看不到卫星。`)
 update([...geo,'arc','sample'],(s,O,pass,rec,arc)=>{
  const {a,i,latitude,meridian,cutoff,sample}=s
  const cone=acos(R/a*cos(cutoff*rad))-cutoff*rad
  const list=O.passes,total=list.reduce((v,p)=>v+p.width,0)
  const t=pass?pass.start+pass.width*sample/100:0
  const P=O.look(t),psi=acos(P.z)
  set('baseline',`当前 a = ${f(a,1)} km，i = ${f(i,3)}°。模型中的测站、起始相位与门限均为假设，不能用作真实过站预报。`)
  readouts([['24 h 内窗口',list.length+' 次'],['累计可见',f(total/60,1)+' min'],['选中窗口',pass?f(pass.width,1)+' s':'无'],['最大地心角',f(cone/rad,2)+'°']])
  const white='#dbf5ff',mint='#74e4d1',gold='#ffcf7c'
  const X=sec=>43+sec/day*377,Y=v=>168-v/Math.max(600,...list.map(p=>p.width))*118
  ribbon.innerHTML=L(15,23,'窗口时长 / s','start')+L(423,23,'时间 / h','end')+
   [0,4,8,12,16,20,24].map(h=>line(X(h*3600),42,X(h*3600),168)+L(X(h*3600),192,h)).join('')+
   [0,300,600].map(v=>line(43,Y(v),420,Y(v))+L(38,Y(v)+5,v,'end')).join('')+
   list.map((p,j)=>line(X(p.best),168,X(p.best),Y(p.width),j===arc-1?rust:teal,8)).join('')
  q('.op-windows').innerHTML=list.map((w,j)=>row([`<button type="button" aria-label="查看第 ${j+1} 次过境" aria-pressed="${arc===j+1}" data-patch='{"arc":${j+1},"sample":50}'>${j+1}</button>`,time(w.start),time(w.end),f(w.width,1),f(w.el,1)+'°'])).join('')||'<tr><td colspan="5">本日没有超过门限的窗口。</td></tr>'
  const fine=O.windows(15),diff=fine.reduce((sum,w)=>sum+w.width,0)-total
  set('refine',`先每隔 60 s 找到仰角峰值所在的小段，再用三分搜索细化峰顶，在两侧二分求解 E(t) = ${cutoff}°。截在日界上的弧段只计当天部分。改成 15 s 扫描，得到 ${fine.length} 次，累计可见时间相差 ${f(abs(diff),5)} s。`)
  set('cone',`代入 ${cutoff}° 和 ${f(a,1)} km，ψₘₐₓ = ${f(cone/rad,3)}°，相应地表弧长 Rψₘₐₓ ≈ ${f(R*cone,1)} km。卫星越过这条边界后，再强的发射功率也无法满足给定的几何门限。`)
  if(!pass){
   globe.innerHTML=L(220,144,'当天没有满足仰角门限的过境','middle',white,17)+L(220,177,'降低门限或改变测站纬度','middle',mint)
   profile.innerHTML=L(220,150,'无可用弧段')
   for(const k of ['spin','look','window'])set(k,'')
   return
  }
  const ox=53,oy=169,scale=min(334/max(P.ground,1),103/max(P.up,1)),sx=ox+P.ground*scale,sy=oy-P.up*scale
  const angle=P.el*rad,limit=min(315,116/sin(cutoff*rad))
  const earth=seq(65,j=>{const u=353*j/64;return [ox+u,oy+scale*R-Math.sqrt(max(0,(scale*R)**2-u*u))]}).filter(([,y])=>y<211)
  globe.innerHTML=L(17,25,'测站局部截面','start',white,16)+L(423,25,time(t),'end',mint)+line(ox,oy,415,oy,'#9ab4c9',1.6,'3 3')+
   path(earth,'#4c9db4',2)+line(ox,oy,ox,43,'#729aa9',1.7)+line(sx,sy,sx,oy,'#9ab4c9',1.3,'3 3')+
   line(ox,oy,ox+limit*cos(cutoff*rad),oy-limit*sin(cutoff*rad),gold,2,'5 4')+line(ox,oy,sx,sy,mint,2.6)+
   path(seq(36,j=>[ox+43*cos(angle*j/35),oy-43*sin(angle*j/35)]),mint,2)+dot(sx,sy,gold,6,ink)+dot(ox,oy,white,5,ink)+
   L(ox,193,'测站','middle',white)+L(410,190,'水平','end',white)+L(sx,sy-12,'卫星','middle',gold)+
   `<circle cx="83" cy="253" r="39" fill="#1a5673" stroke="#77a2b6"/>`+
   line(83,253,83,214,white,1.8)+line(83,253,83+39*a/R*sin(psi),253-39*a/R*cos(psi),mint,2)+
   dot(83+39*a/R*sin(psi),253-39*a/R*cos(psi),gold,4,ink)+
   L(155,240,'地心角 ψ = '+f(psi/rad,2)+'°','start',white)+L(155,264,'仰角 E = '+f(P.el,2)+'°','start',mint)+L(155,288,'斜距 ρ = '+f(P.rho,1)+' km','start',white)
  const l=max(0,pass.start-85),r=min(day,pass.end+85)
  const b=chart(seq(5,j=>(r-l)*j/240),[-20,0,20,40,60,80,100],'局部时段起点之后 / min','仰角 / °',x=>f(x,1))
  const pos=x=>b.X((x-l)/60)
  profile.innerHTML=b.axes+b.curve(v=>max(-20,O.look(l+v*60).el),teal)+line(53,b.Y(cutoff),407,b.Y(cutoff),rust,2,'4 4')+
   [pass.start,pass.end].map(v=>line(pos(v),40,pos(v),228,blue,1.6,'4 3')).join('')+dot(pos(t),b.Y(P.el),rust)
  set('spin',`φ = ${latitude}°，θ₀ = ${meridian}°。t = ${f(t,1)} s 时，卫星相位取余后为 ${f(P.u/rad%360,2)}°，测站转过 ${f(omega*t/rad,2)}°。两方向的点积为 ${f(P.z,7)}，地心角为 ${f(psi/rad,3)}°。`)
  set('look',`第 ${arc} 次过境，U = ${f(a,1)} × ${f(P.z,6)} − ${R} ≈ ${f(P.up,2)} km，H ≈ ${f(P.ground,2)} km。由直角三角形得斜距 ${f(P.rho,2)} km，仰角 ${f(P.el,2)}°。`)
  set('window',`图从 ${time(l)} 起算。窗口 ${time(pass.start)} 至 ${time(pass.end)}，按未舍入边界共 ${f(pass.width,2)} s。`)
 })
})()
