(() => {
  const root = document.getElementById('landing');
  if (!root) return;
  root.innerHTML = `
  <style>
  #landing{container-type:inline-size}
  #landing .ld-box{background:white;color:#102b43;border:1px solid #cedde2;border-radius:16px;padding:clamp(15px,2vw,28px);font-size:15px;line-height:1.7;font-variant-numeric:tabular-nums}
  #landing .ld-flex{display:grid;grid-template-columns:minmax(220px, 2fr) minmax(0,3fr);gap:24px;align-items:center}
  #landing .ld-box label{display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;font-weight:600}
  #landing .ld-box output{font:bold 17px monospace;color:#007c75}
  #landing .ld-box input{width:100%;padding:0;accent-color:#007c75;margin:5px 0 14px;cursor:pointer;height:22px}
  #landing .ld-box svg{display:block;width:100%;height:auto;background:#f5f9fa;border-radius:12px}
  #landing .ld-controls{display:flex;gap:8px;flex-wrap:wrap}
  #landing .ld-controls button{border-radius:8px;cursor:pointer;font:inherit;font-size:14px;padding:7px 12px;color:#102b43;background:#fff;border:1px solid #b7ced5}
  #landing .ld-controls button:first-child{background:#007c75;color:white;border-color:#007c75}
  #landing .ld-controls button:hover{box-shadow:0 0 0 2px #7bc8c2}
  #landing .ld-report{margin:18px 0 12px;padding:14px 16px;background:#edf8f5;border-left:4px solid #007c75;border-radius:4px}
  #landing .ld-report strong{display:block;margin-bottom:4px;font-size:18px}
  #landing .ld-report.ld-warn{background:#fff5ec;border-color:#dc7428}
  #landing .ld-note{color:#486176;font-size:14px}
  @container(max-width:740px){#landing .ld-flex{grid-template-columns:minmax(0,1fr);gap:16px}}
  </style>
  <div class="ld-box">
    <p><a href="https://science.nasa.gov/blogs/spherex/2025/03/11/first-stage-sticks-the-landing-second-stage-engine-cuts-off-3/" target="_blank" rel="noopener">猎鹰 9 号把 SPHEREx 送上太空那天 ↗</a>，一级回到范登堡 4 号着陆区。快着地时，火箭看起来像在空中停了一下。想象一台下行的电梯，乘客开始觉得脚底变重时，轿厢往往还在下降。速度向下，净加速度却可以向上。</p>
    <p>下面用假设数据模拟最后一小段。先单击“匹配点火高度”，再降低推重比，看看高度曲线在接触地面时是否已经变平。</p>
    <div class="ld-flex">
      <div>
        <label for="ld-h">点火高度 h <output id="ld-ho"></output></label>
        <input type="range" id="ld-h" min="0" max="500" value="150" step="any">
        <label for="ld-v">初始下落速度 v <output id="ld-vo"></output></label>
        <input type="range" id="ld-v" min="10" max="80" value="50" step="1">
        <label for="ld-r">推重比 T / mg <output id="ld-ro"></output></label>
        <input type="range" id="ld-r" min="1.7" max="3.5" value="2" step="0.05">
        <div class="ld-controls"><button type="button">匹配点火高度</button><button type="button">重置</button></div>
      </div>
      <svg viewBox="0 0 390 243" role="img" aria-label="点火后高度随时间变化曲线"></svg>
    </div>
    <div role="status" class="ld-report"></div>
    <details><summary>读懂曲线　为什么触地时曲线要变平？</summary>
     <p>从喷气开始计时，高度是 y(t) = h − vt + at²/2。这里 v 是初始下落速度的大小，始终填正数。高度曲线的斜率 ẏ = −v + at 才是带方向的速度。斜率为零，表示这一瞬间竖直速度为零。</p>
     <div class="eq">a = T/m − g<br>t<sub>停</sub> = v/a<br>y(t<sub>停</sub>) = h − v²/(2a)</div>
     <p>若 h 小于刹停距离，先触地。把 y(t) = 0 代入高度方程，得到 (v − at)² = v² − 2ah。取下落途中第一次触地的根，触地速率为 √(v² − 2ah)，单位为 m/s。用高度除以初末速率的平均值，就能求出触地时间。</p>
     <p id="ld-live"></p>
     <p>停住和悬停有区别。若让火箭原地悬停，速度和净加速度要同时为零，推力恰好等于重量。本算例的推重比始终大于 1，所以就算速度减到零，继续保持推力也会向上加速。</p>
    </details>
    <div class="ld-note">试一试，匹配高度后把初始下落速度减半。要让速度恰好在地面降到零，点火高度应降到原来的四分之一。<br>取竖直向上为正，初速度为 −v。假定质量、推力恒定，忽略空气阻力，取 g = 9.81 m/s²。曲线在触地或首次停住时终止。实际着陆还需考虑发动机节流、点火延迟、姿态和地面运动。</div>
  </div>`;

  const get = selector => root.querySelector(selector);
  const height = get('#ld-h'), velocity = get('#ld-v'), ratio = get('#ld-r');
  const fmt = n => n>0 && n<0.005 ? n.toExponential(1) : n.toFixed(2);
  function draw(match = false) {
    const v = +velocity.value, r = +ratio.value;
    const a = 9.81 * (r - 1), distance = v * v / (2 * a);
    if (match) height.value = distance;
    const h = +height.value;
    const gap = Math.abs(h - distance) < 1e-8 ? 0 : h - distance;
    const speed = Math.sqrt(Math.max(0, -2 * a * gap));
    const t = gap < 0 ? 2 * h / (v + speed) : v / a;
    const y = Math.max(0, gap);
    get('#ld-ho').value = fmt(h) + ' m';
    get('#ld-vo').value = v + ' m/s';
    get('#ld-ro').value = fmt(r);
    const report = get('.ld-report');
    get('#ld-live').textContent = '按当前设定，完全消去下落速度需要 ' + fmt(v/a) + ' 秒。' +
      (gap<0 ? '但第 '+fmt(t)+' 秒就会碰到地面，所以图线提前结束。' :
       gap>0 ? '此刻还差 '+fmt(y)+' 米才能接触地面，曲线在空中就已经变平。' :
       '曲线刚好在地面处变平。');
    report.classList.toggle('ld-warn', gap < 0);
    const verdict = gap < 0 ? '点火偏晚，触地时仍以 ' + fmt(speed) + ' m/s 下落'
      : gap > 0 ? '点火偏早，在离地 ' + fmt(y) + ' m 处停住'
      : '刚好匹配，触地时竖直速度为零';
    report.innerHTML = '<strong>' + verdict + '</strong>向上净加速度 a = g(T/mg − 1) = ' + fmt(a)
      + ' m/s²。完全刹停需要 d = v²/(2a) = ' + fmt(distance) + ' m。'
      + (gap > 0 ? '若继续保持推力，火箭将开始上升。' : gap < 0 ? '当前高度还差 ' + fmt(-gap) + ' m。' : '这是理想模型中的临界状态。');
    const x = z => 48 + 310 * z / Math.max(t, 0.1);
    const top = Math.max(1,Math.ceil(h));
    const p = z => 195 - 150 * z / top;
    const path = 'M48 ' + p(h) + ' Q' + x(t/2) + ' ' + p(h-v*t/2) + ' ' + x(t) + ' ' + p(y);
    const color = gap < 0 ? '#c35616' : '#007c75';
    get('svg').innerHTML = `
      <g fill="#486176" font-size="14">
      <text x="15" y="23">高度 / m</text><text x="360" y="23" text-anchor="end">点火后 ${fmt(t)} s · ${gap>0?'停住':'触地'}</text>
      <path d="M48 45H358 M48 120H358" stroke="#c8d9e2" stroke-dasharray="4 4"/>
      <path d="M48 36V195H365" fill="none" stroke="#728c99"/>
      <text x="40" y="50" text-anchor="end">${top}</text>
      <text x="40" y="199" text-anchor="end">0</text>
      <text x="48" y="220" text-anchor="middle">0</text>
      <text x="203" y="220" text-anchor="middle">时间 / s</text>
      <text x="358" y="220" text-anchor="end">${fmt(Math.max(t,0.1))}</text>
      </g>
      <path d="${path} V195 H48 Z" fill="${color}" fill-opacity=".08"/>
      <path d="${path}" fill="none" stroke="${color}" stroke-width="3"/>
      <circle cx="48" cy="${p(h)}" r="4" fill="#102b43"/>
      <circle cx="${x(t)}" cy="${p(y)}" r="6" fill="${color}" stroke="white" stroke-width="2"/>`;
  }
  for (const input of [height, velocity, ratio]) input.addEventListener('input', () => draw());
  const [match, reset] = root.querySelectorAll('.ld-controls button');
  match.onclick = () => draw(true);
  reset.onclick = () => {
    for (const input of [height, velocity, ratio]) input.value = input.defaultValue;
    draw();
  };
  draw();
})();
