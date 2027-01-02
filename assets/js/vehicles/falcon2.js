(() => {
  const root = document.getElementById('falcon2')
  if (!root) return
  const versions = [
    ['2010','v1.0','最初的九宫格','一级用九台 Merlin 1C，排成三行三列。切换到下一代，看左下角的尾视图。发动机数量相同，外围八台的位置却变了。早期任务常搭载货运龙飞船，图中画出飞船与后方的非加压舱。'],
    ['2013','v1.1','九台发动机换了一副骨架','2013 年 9 月的 CASSIOPE 任务使用升级版。Merlin 1D 装进新的 Octaweb 推力结构，八台环绕中心一台。每台发动机都有相对独立的安装空间，结构更短、更轻。图示为早期卫星任务，后来的 v1.1 还试验了着陆腿。'],
    ['2015','Full Thrust','分级后，一级也有了目的地','全推力型在 2015 年 12 月实现一级陆地着陆。留意一级两端的变化。上端的栅格舵调整姿态，下端的支腿承担触地载荷。这些回收装置经过多次任务逐步验证，不能仅凭有无支腿判断版本。'],
    ['2018','Block 5','从回收一枚到反复使用','Block 5 属于全推力系列。两级发动机性能提升，航电和推力结构也有改动。热防护的改进直接关系到一级回收后的检查与整修。箭体上最醒目的是黑色级间段，许多与寿命有关的变化从外面看不到。']
  ]
  const parts = [
    ['载荷端','标准整流罩包住卫星，保护它穿越稠密大气。卫星的惯性载荷经适配器传给二级。两半罩壳分离后，卫星仍连接着二级，要到任务规定的分离条件满足时才释放。有些卫星还要靠自身推进系统从分离轨道转入工作轨道。','注意罩壳和卫星的连接位置。抛罩与释放卫星是两件事。'],
    ['二级','较短的二级贮箱沿用了一级的许多材料和制造工艺。单台真空梅林配大膨胀比喷管，在背压很低的高空继续做功。飞行中段可关机滑行，随后再次点火。','发动机不工作时，二级可用冷氮气喷口调姿。留意分解图中露出的钟形喷管。'],
    ['级间段','二级的大喷管藏在一级顶部的筒壳里。按 2025 年版《Falcon User’s Guide》，这个筒壳由碳纤维复合材料面板夹着铝蜂窝芯。弯曲时，两侧面板分别受拉和受压，蜂窝芯在两者之间传递剪力。面板间距加大后，同样的拉压力能形成更大的抗弯力矩。','一级发动机关机后，高压氦气驱动机构释放三处锁扣，四个气动推杆把两级推开。级间段仍留在一级上。'],
    ['一级贮箱','蓝色为液氧，金色为 RP-1 煤油。一级两箱共用中间封头，液氧沿双壁输送管穿过煤油箱送到发动机。液氧箱主要靠壳体承载，煤油箱还有纵向加强件。箱壁同时承受内压、轴向载荷和弯曲。','把一只薄壁罐竖着压和侧着捏，感受它对载荷方向和局部凹陷有多敏感。'],
    ['推力结构','发动机把反作用力传给安装点，推力结构再把九处集中力传入筒体。尾视图中，发动机不摆动时，中心机的推力线沿箭体轴线，外围机的推力线则与轴线相隔一定距离。','若一台外围发动机的推力发生变化，除了总推力变化，还会产生绕质心的力矩。'],
    ['回收机构','栅格舵位于一级上端，距离质心较远。气流经过偏转的舵面产生横向力，通过力臂改变箭体姿态。接地前发动机减速，四条腿展开形成支撑面。','假设接地质量相同，剩余竖直速度减半，支腿要吸收的竖直动能就只剩四分之一。']
  ]
  root.innerHTML = `
  <style>
  #falcon2{container-type:inline-size}
  #falcon2 .f9row{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}
  #falcon2 button{font-size:14px;padding:7px 11px}
  #falcon2 [aria-pressed=true]{background:#006e68;color:white}
  #falcon2 .f9versions button{flex:1 1 95px;line-height:1.45}
  #falcon2 .f9versions small{display:block;letter-spacing:1px;font-weight:400}
  #falcon2 .f9grid{display:grid;grid-template-columns:minmax(280px,40%) minmax(0,1fr);gap:20px;align-items:center}
  #falcon2 .f9board{background:#0b2539;color:#c9ebef;padding:10px;border-radius:15px;text-align:center}
  #falcon2 .f9board svg{width:100%;max-height:530px;display:block;margin:auto}
  #falcon2 .f9board button{color:#d7edf3;background:#133850;border-color:#476575}
  #falcon2 .f9board button[aria-pressed=true]{color:#112c43;background:#ffd07a}
  #falcon2 .f9board .f9row{justify-content:center}
  #falcon2 .f9slide{transition:transform .65s cubic-bezier(.4,0,.2,1)}
  #falcon2 .f9open .f9nose{transform:translateY(-64px)}
  #falcon2 .f9open .f9upper{transform:translateY(-40px)}
  #falcon2 .f9open .f9base{transform:translateY(22px)}
  #falcon2 .f9label{cursor:pointer;fill:#c8e2ec;font-size:14px}
  #falcon2 .f9label:hover,#falcon2 .f9label:focus-visible,#falcon2 .f9label.f9active{fill:#ffd074;font-weight:700}
  #falcon2 .f9clock{margin-top:22px}
  #falcon2 .f9clock svg{display:block;width:100%;border-radius:10px;background:#0b2539}
  #falcon2 .f9clock .f9clockRow{display:grid;grid-template-columns:1fr 1fr;gap:18px}
  #falcon2 .f9clock .f9demo p{margin:8px 0 12px}
  #falcon2 .f9clock .f9dial{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
  #falcon2 .f9clock output{color:#006e68;font:bold 20px monospace}
  @container(max-width:620px){#falcon2 .f9clock .f9clockRow{grid-template-columns:minmax(0,1fr);gap:4px}}
  #falcon2 .f9note{padding:12px 14px;background:#ebf7f5;border-left:3px solid #007c75}
  #falcon2 article{padding:16px}
  @container(max-width:730px){#falcon2 .f9grid{grid-template-columns:minmax(0,1fr);gap:10px}#falcon2 .f9versions button{flex-basis:40%}#falcon2 .f9board svg{max-height:470px}}
  @media(prefers-reduced-motion:reduce){#falcon2 .f9slide{transition:none}}
  </style>
  <p>先从尾部看九台发动机怎么排，再把整箭拆开，看二级喷管藏在哪里。切换年代，比较同一个部件在不同任务中的作用。</p>
  <div class="f9row f9versions">${versions.map(([year,name])=>`<button><small>${year}</small>${name}</button>`).join('')}</div>
  <div class="f9grid">
  <div class="f9board"><div class="f9row"><button>整箭</button><button>分解剖视</button></div>
  <svg viewBox="0 0 310 470" aria-label="猎鹰九号侧视图与发动机尾视图"></svg>
  <small>结构示意 · 部件间距与宽度经夸张</small></div>
  <div><div class="f9story" aria-live="polite"></div>
  <div class="f9row f9tabs"></div><article aria-live="polite"></article>
  </div></div>
  <article class="f9clock">
  <h3>同样是分级，为什么星舰要留一圈开口？</h3>
  <p>把两场发射的秒表都从离地算起。拖到 2 分 20 秒，观察上面级的喷管。这时猎鹰的两级已分开，星舰却正把火焰喷向两级之间。</p>
  <div class="f9dial"><label for="f9sec">起飞后时间 · 分 : 秒</label><output for="f9sec"></output></div>
  <input type="range" min="134" max="146" value="140" id="f9sec" step="1">
  <div class="f9row">${[135,138,140,146].map(t=>`<button data-t="${t}">02:${t-120}</button>`).join('')}</div>
  <div class="f9clockRow"><div><b>猎鹰 9 号 · Twilight</b><div class="f9demo"></div></div><div><b>星舰 · 第 16 飞</b><div class="f9demo"></div></div></div>
  <div class="f9note">看级间段的两个任务。上升时，它像接在两根立柱之间的承重套筒。分级时，猎鹰先用推杆拉开间距，星舰则要给上面级的高温燃气留下侧向出口。两种结构各自对应一套动作顺序。</div>
  <p><small>两次任务来自 2026 年 1 月与 12 月。时间取自各自的公开近似时间表，图中只表示分离和点火先后，间距、喷焰和姿态均为示意。</small></p>
  <div class="f9row"><a href="https://www.spacex.com/launches/twilight" target="_blank" rel="noopener">SpaceX · Twilight 时间表 ↗</a><a href="https://www.spacex.com/launches/starship-flight-16/" target="_blank" rel="noopener">SpaceX · 第 16 飞时间表 ↗</a></div>
  </article>
  <details><summary>资料核对 · 版本与图示的边界</summary>
  <p>四个年份代表四个演进节点。为便于比较，图中各版本选取代表性载荷和回收配置，剖面统一采用功能分区。分解图将推力结构移开以展示安装关系。飞行分级时，它留在一级上。贮箱颜色只表示介质分区，未画出共底和输送管的真实几何。部件说明中的材料与分离机构以 2025 年版《Falcon User’s Guide》为准。</p>
  <div class="f9row">
  <a href="https://www.nasa.gov/blogs/spacex/2014/04/18/meet-the-octaweb/">NASA · 九机布局 ↗</a>
  <a href="https://www.nasa.gov/wp-content/uploads/2018/07/spacexcrs-3_presskit_042014.pdf#page=15">CRS-3 · 1C 与 1D ↗</a>
  <a href="https://science.nasa.gov/image-article/apod-2015-december-28-falcon-9-first-stage-landing/">NASA · 首次陆地着陆 ↗</a>
  <a href="https://www.spacex.com/assets/media/falcon-users-guide-2025-05-09.pdf#page=19">SpaceX · Falcon User’s Guide §2 ↗</a>
  </div></details>`
  const all = s=>[...root.querySelectorAll(s)], el=s=>root.querySelector(s)
  let version=3, current=2, open=true
  const mark=(s,n)=>all(s).forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
  function select(n){
    current=n
    const [,text,tip]=n===0&&version===0?['','货运龙飞船的返回舱本身就是航天器。它下方的非加压舱可以承载舱外货物，两者一起接在二级上方。','切换到卫星任务，比较最上方如何变成两瓣式整流罩。']:parts[n]
    mark('.f9tabs button',n)
    all('.f9label').forEach((g,i)=>{g.classList.toggle('f9active',i===n);g.setAttribute('aria-pressed',i===n)})
    el('article').innerHTML=`<h3>${parts[n][0]} · ${['载荷怎样连接','谁接力加速','筒壳跟谁走','薄壳怎样承载','九股力如何汇合','飞行与着地'][n]}</h3><p>${text}</p><div class="f9note">${tip}</div>`
  }
  function mode(flag){
    open=flag
    mark('.f9board button',+open)
    el('svg').classList.toggle('f9open',open)
    all('.f9cut').forEach(g=>g.style.opacity=open?1:0)
  }
  function draw(v){
    version=v
    const [,name,title,story]=versions[v], h=[62,12,0,0][v]
    mark('.f9versions button',v)
    el('.f9story').innerHTML=`<h3>${name} · ${title}</h3><p>${story}</p>`
    const shown=parts.slice(0,v>1?6:5)
    el('.f9tabs').innerHTML=shown.map(([t])=>`<button>${t}</button>`).join('')
    all('.f9tabs button').forEach((b,i)=>b.onclick=()=>select(i))
    const array=Array.from({length:9},(_,i)=>{
      const a=i*Math.PI/4,rad=i===8?0:29
      const x=v?Math.cos(a)*rad:(i%3-1)*24,y=v?Math.sin(a)*rad:(Math.floor(i/3)-1)*24
      return `<g transform="translate(${x},${y})"><circle r="10.5" stroke="#b9d2dc" stroke-width="2" fill="#173749"/><circle r="6.6" fill="#071422" stroke="#567285"/><circle r="2.6" fill="#ffbf67"/></g>`
    }).join('')
    const tanks=(top,bot,mid)=>`<rect x="133" y="${top}" width="36" height="${bot-top}" fill="url(#f9skin)"/><g class="f9cut"><rect x="137" y="${top+3}" width="28" height="${mid-top-4}" rx="12" fill="#3db3d9"/><rect x="137" y="${mid}" width="28" height="${bot-mid-3}" rx="11" fill="#e7a744"/><path d="M143 ${top+13}V${bot-11}" stroke="#fff" opacity=".55" stroke-width="2"/></g>`
    el('svg').innerHTML=`
    <defs><linearGradient id="f9skin"><stop stop-color="#829dac"/><stop offset=".3" stop-color="white"/><stop offset=".65" stop-color="#e6edf0"/><stop offset="1" stop-color="#7692a3"/></linearGradient>
    <pattern id="f9mesh" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" stroke="#24445a" fill="none"/></pattern></defs>
    <rect width="310" height="470" fill="url(#f9mesh)"/>
    <g class="f9slide f9nose" style="translate:0 ${h}px">
    ${v?`<path d="M133 145L125 132V112Q125 89 151 76Q177 89 177 112V132L169 145Z" fill="url(#f9skin)"/><path d="M151 77V145" stroke="#8598a4"/><path class="f9cut" d="M151 88Q171 98 171 114V131L165 140H151Z" fill="#213e55"/><path class="f9cut" d="M151 111H163V132H151ZM151 134H158L164 140H151Z" fill="#ffc269"/>`:`<path d="M133 145V111L143 94H159L169 111V145Z" fill="url(#f9skin)"/><path d="M133 115H169M133 121H169" stroke="#364d5e" stroke-width="4"/>`}
    </g>
    <g class="f9slide f9upper" style="translate:0 ${h}px">${tanks(145,199,178)}
    <path d="M146 199H156Q155 213 165 226H137Q147 213 146 199Z" fill="url(#f9skin)" stroke="#536b7c"/>
    <path d="M142 215H160M140 219H162M138 223H164" stroke="#668397"/></g>
    <g transform="translate(0 ${h})"><rect x="133" y="199" width="36" height="34" fill="${v===3?'#23313e':'url(#f9skin)'}" stroke="#96b0ba"/>
    ${v>1?'<path d="M133 205h-21v7h21M169 205h21v7h-21" stroke="#acbcc5" fill="#203847"/><path d="M113 208h19M170 208h19" stroke="#8fb0c1" stroke-width="5" stroke-dasharray="1 3"/>':''}</g>
    ${tanks(233+h,402,339+h/2)}
    ${v>1?'<path d="M133 335L124 401H133ZM169 335L178 401H169Z" fill="#273747" stroke="#a1b9c4"/>':''}
    <g class="f9slide f9base"><rect x="132" y="402" width="38" height="10" fill="#546c7b" stroke="#b3c9d2"/>
    ${[139,151,163].map(x=>`<path transform="translate(${x} 412)" d="M-3 0H3L6 15H-6Z" fill="url(#f9skin)"/>`).join('')}</g>
    <g transform="translate(57 381)"><circle r="46" fill="#2d4a5f" stroke="#809cac"/>${array}</g>
    <text x="57" y="454" text-anchor="middle" font-size="13" fill="#b4dfdf">${v?'八围一':'九宫格'} · 尾视</text>
    ${shown.map(([t],i)=>{
      const y=[114+h,170+h,215+h,276+h,414,377][i],dx=i===5?176:169
      return `<g aria-label="${t}" class="f9label f9slide ${['f9nose','f9upper','','','f9base',''][i]}"><path d="M${dx} ${y}h34" stroke="#6da9ba"/><circle cx="${dx}" cy="${y}" r="3"/><rect x="204" y="${y-17}" width="106" height="34" fill="transparent"/><text x="211" y="${y+5}">${t}</text></g>`
    }).join('')}
    <g font-size="13" fill="#adc9d7"><text x="10" y="24">F9 / ${versions[v][0]}</text><text x="10" y="48" fill="#79d9fe">● 液氧</text><text x="10" y="69" fill="#ffca77">● 煤油</text></g>`
    all('.f9label').forEach((g,i)=>{
      g.setAttribute('tabindex','0')
      g.setAttribute('role','button')
      g.onclick=()=>select(i)
      g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(i)}}
    })
    mode(open)
    select(current>=shown.length?4:current)
  }
  all('.f9versions button').forEach((b,i)=>b.onclick=()=>draw(i))
  all('.f9board button').forEach((b,i)=>b.onclick=()=>mode(!!i))
  draw(version)
  const dial=el('#f9sec')
  function frame(){
    const t=Number(dial.value)
    el('.f9clock output').value='T+02:'+(t-120)
    all('.f9clock [data-t]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.t===t))
    all('.f9demo').forEach((slot,k)=>{
      const start=k?140:146,sep=k?140:138,off=k?138:135
      const gap=t<sep?0:Math.min(74,7+(t-sep)*11)
      const status=k
        ? t<off?'助推器仍在推举飞船。':t<sep?'助推器多数发动机关机，仍有发动机工作。':t===sep?'飞船点火并分离，喷流经级间段侧向排出。':t<145?'飞船继续加速，助推器开始调转方向。':'助推器开始返场点火，飞船继续加速。'
        : t<off?'一级仍在推举整箭。':t<sep?'一级主发动机关机，两级仍相连。':t<start?'两级已分开，二级尚未点火。关机后仍有向上的速度。':'二级真空梅林点火。此时距离分级已过去约 8 秒。'
      const hot=t>=start
      slot.innerHTML=`<svg viewBox="0 0 340 120" role="img" aria-label="${status}">
      <path stroke="#365873" stroke-dasharray="4 4" d="M12 60H328"/>
      <path d="M14 32H100V88H14Z" fill="#c7d8de"/>
      <path d="M100 32H134V88H100Z" fill="${k?'#99b1bc':'#465e73'}" stroke="#c7d8de"/>
      ${k?'<path d="M107 36V84M117 36V84M127 36V84" stroke="#0b2539" stroke-width="6"/>':''}
      <g transform="translate(${gap} 0)">
        ${hot?'<path d="M122 50L57 60L122 70Z" fill="#ffad45"/><path d="M122 55L84 60L122 65Z" fill="#fff1b6"/>':''}
        <path d="M134 32H234V88H134Z" fill="#e9f3f4"/>
        ${gap?'<path d="M134 54L120 47V73L134 66Z" fill="#7396a6" stroke="#dfe8ef"/>':''}
      </g>
      ${k&&t===140?'<path d="M118 52L98 8L122 27L137 10L126 52ZM118 68L98 112L122 93L137 110L126 68Z" fill="#ffbb51"/>':''}
      <text x="54" y="65" fill="#0e3041" text-anchor="middle" font-size="16">一级</text><text x="${184+gap}" y="65" fill="#0e3041" text-anchor="middle" font-size="16">上面级</text>
      <text x="320" y="21" fill="#7ad9ce" text-anchor="end" font-size="13">飞行方向 →</text>
      </svg><p>${status}</p>`
    })
  }
  dial.oninput=frame
  all('.f9clock [data-t]').forEach(b=>b.onclick=()=>{dial.value=b.dataset.t;frame()})
  frame()
})()
