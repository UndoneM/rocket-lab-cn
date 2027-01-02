(() => {
  const host = document.getElementById('structure2');
  if (!host) return;
  const names = ['0 级 · 地面', '1 级 · 下面级', '2 级 · 上面级'];
  // [图签, 图中锚点 x, y, 标签高度, 标题, 原理, 接口问题]
  const parts = [
    ['测发控制',83,419,396,'发射前谁在判断能否起飞？','地面测发系统读取箭上遥测和地面设备状态，操作人员还要综合考虑天气、场区安全和跟踪保障。地面供电、箭上电池和数据链的交接，让火箭在断开脐带后仍能独立工作。','如果地面屏幕上的压力值不动，先区分压力恒定、传感器故障和通信中断。数据的时间标记与有效性同样重要。'],
    ['储存与加注',52,481,447,'推进剂从哪里来？','燃料和氧化剂由不同的储存、输送设备管理。低温液体吸热后会汽化，所以要同时考虑保温、排气和补加。地面的大型储罐、泵组与监测设备在发射后留在原地。','低温管道会收缩，塔架和箭体也会相对运动。管道接口要允许位移，避免让接头承担本应由支架承受的载荷。'],
    ['塔架与防雷',135,73,47,'为什么旁边还有一座高塔？','服务塔为检修通道、摆臂、管线和电缆提供支承。避雷系统可以另设高塔与架空线，把雷电流引向地面。图中只画出服务塔，防雷设施的位置随场区而异。','从侧面看塔架和箭体都很高。两者受风后挠度不同，设计人员必须核对摆臂和箭体的相对运动范围。'],
    ['脐带与摆臂',161,155,131,'箭地之间怎样交接？','脐带承担临时连接，可传输电能、数据、环境调节气体或推进剂。不同接口的脱离时刻可以不同。摆臂在脱离后移出箭体运动空间。','把接口画成两半。一半留在塔上，另一半随箭飞行。分离复核同时关心连接是否解除、两半是否安全隔离，以及摆臂扫过的空间。'],
    ['支承与释放',164,510,503,'发射台把重量传给谁？','起飞前，支点将整箭重量传给发射台和基础，部分型号还设有主动压紧与释放机构。发动机建立推力时，支点反力重新分配。离台后，地面对箭体的约束消失。','比较运输、竖立、待发与离台四张受力图。即使质量近似相同，支承位置和约束方向改变后，弯矩分布也会变化。'],
    ['导流与降噪',191,563,567,'台下的通道和水有什么用？','导流板和导流槽把高温喷流引向远离关键设施的方向。喷水系统可以减弱声振环境与点火超压。结构还要承受高温、冲蚀和反复使用带来的损伤。','把发动机、发射台和整流罩视为一条声学传递路径。即使卫星远离喷口，也可能受到地面反射声的激励。'],
    ['推力架',200,473,470,'几台发动机怎样一起托起整枚箭？','发动机的集中推力经安装座传到推力架，再沿后裙和承力筒段向上传递。把几处很大的集中力分散到薄壁圆周上，可以减轻安装区局部受力。','把箭体横切开。对切口上方全部质量做受力分析，若推力沿轴线、载荷轴对称且无侧向外力，切口主要传递轴力。横风或侧向加速度还会引入剪力和弯矩。推力偏心时，截面一侧的压应力可能更大。'],
    ['发动机与摆动',207,499,513,'喷口摇一摇，箭为什么会转？','发动机把推进剂的能量转成高速排气的动能。可摆发动机通过作动机构改变推力方向。推力作用线偏离质心时产生力矩，箭体的角速度随之变化。','发动机摆动会牵动供给管路和线束。机构设计时要把这些部件一起放进运动包络，还要检查喷管之间的间隙。'],
    ['贮箱与箱间段',206,374,375,'大部分箭体为什么看起来像两个罐子？','液体燃料与氧化剂分开储存。图示为独立箱底和箱间段，另有型号用共底缩短长度。承力式贮箱兼作箭体外壳，既承受内压，也传递轴向和弯曲载荷。','薄壁筒受压可能先出现局部褶皱。材料没有屈服，并不保证结构稳定。还要考虑制造偏差、温度和不同充填状态。'],
    ['输送与增压',225,424,420,'液体流走后，空出来的体积怎么办？','输送管把液体送往发动机。气体补入液面上方的空间，帮助维持箱压。部分系统使用高压储气瓶，另一些让少量推进剂气化后回到相应贮箱。','液体晃动会改变瞬时载荷，并可能和箭体姿态运动耦合。只把液体等效成固定质量块，难以解释这种现象。'],
    ['回收与防热',234,288,308,'返回时哪些结构开始工作？','以支腿式回收为例，再入期间，气动舵面依靠气流产生力矩，箭底隔热结构保护设备。末段点火减速，着陆腿展开，接地后通过缓冲行程吸收剩余动能。','上升时载荷从推力架输入，接地时则从支腿铰点输入。复用结构要分别检查这两条传力路径，并在复飞前评估热循环和疲劳。'],
    ['级间连接',228,265,249,'两级何时从一根梁变成两个物体？','级间段在上升时连接两级并为上面级喷管留出空间。分离机构解除连接后，两级相对运动。不同型号的级间段归属和分离方式不同。','静态装配时放得下，还要看运动时会不会擦碰。喷管外缘、级间段内壁、级间电缆及连接件都应纳入分离运动检查。'],
    ['真空发动机',202,241,213,'上面级喷管为何常常更大？','喉部面积与燃烧室状态相同时，增大出口面积可让超声速燃气在管内膨胀得更充分，出口静压更低、喷速更高。高空环境压力低，允许采用更大的膨胀比，但喷管会占用级间空间，还要统筹结构质量和冷却。','发射前它藏在级间段里。比较喷管摆动的扫掠范围和级间段内径，就能看出发动机设计为什么会影响整级长度。'],
    ['贮箱与再启动',206,189,172,'失重时液体还会待在箱底吗？','关机滑行后，液体不再像地面那样稳定地沉在箱底。需要再次点火的上面级必须管理推进剂位置、热状态与箱压。阿丽亚娜 6 的辅助动力装置可帮助推进剂沉底。','可以想象漂在空间站里的水滴。让容器获得小幅加速度后，液体相对容器向另一端移动。再启动能力牵涉到整套贮箱与供给系统。'],
    ['航电与姿控',221,146,135,'主发动机关机后，谁在工作？','惯性测量单元感知角速度和比力，飞行计算机估算状态并发出指令。滑行时可用小推力姿控装置转向，电池支撑计算、阀门和遥测。航电设备也可分布在其他舱段。','轨道滑行时间变长，会同时增加电量、热控和通信保障需求。部署卫星前，姿态和角速度也要符合载荷方的约定。'],
    ['适配器与分离',201,122,99,'卫星靠什么固定？','适配器把卫星安装面的尺寸和受力形式转换到上面级。分离装置在指定任务阶段解除约束，使卫星独立飞行。随后的上面级还可能执行避碰、离轨和剩余能源处置。','卫星安装面既传力又限定姿态。载荷方和火箭方需要约定坐标系、连接刚度、分离冲击以及电气连接如何脱开。'],
    ['整流罩与载荷',231,75,54,'卫星为什么藏在罩内？','整流罩保护载荷免受稠密大气中的气动加热和气流冲击。上升中满足环境条件后抛罩，后续就不必再加速这部分质量。这里把载荷区与二级一起讲，卫星本身是独立航天器。','检查可用空间时要考虑振动挠度、装配误差和分离运动。静止时卫星与罩壁之间的距离只是第一项检查。']
  ];
  const layer = i => i < 6 ? 0 : i < 12 ? 1 : 2;
  const guide = 'https://www.spacex.com/assets/media/falcon-users-guide-2025-05-09.pdf';
  const spacex = [
    ['猎鹰 9 号 · 地面怎样知道两级各自的状态？','分级后，两级仍各自用 S 波段把遥测和视频发回地面。分屏里一边是一级返回，一边是二级加速，两个画面对应两套正在独立工作的飞行器。','§2.5'],
    ['猎鹰 9 号 · 三种流体，三份工作','倒计时里要加注液氧、RP-1 煤油和增压气体。先认清谁参加燃烧，谁负责维持箱压，再去看一级的“输送与增压”。','表 2-1'],
    ['星舰 · 高塔还要做起重机','在星基地，两条巨大的机械臂能把飞船吊到助推器上方完成堆叠。回收时又能接住助推器。这两项任务都要求塔架和基础承担箭体传来的力。','星基地概览','https://www.spacex.com/vehicles/starship/assets/media/Starbase%20Overview.pdf#page=3'],
    ['星舰 · 发射台也参与回收','想象一座码头。补给管线脱开，船才能离港。返港时，接船的设施又得准备好。2024 年第 5 次飞行尝试捕获之前，SpaceX 同时核对了助推器和发射台的状态。','第 5 次飞行','https://www.spacex.com/launches/starship-flight-5/'],
    ['猎鹰 9 号 · 已经点火，为什么还压着？','先让发动机建立推力，飞行计算机检查工作状态，条件满足后地面液压机构才放行。想象起跑前先绷紧肌肉，起跑器还在提供约束。','发射流程'],
    ['猎鹰 9 号 · 隔着整流罩也能听见吗？','整流罩会隔开迎面气流，但外部噪声仍可激起罩壁振动，再传入罩内。读用户指南中的声学环境时，先看它描述的是罩内还是罩外。','§5 飞行环境'],
    ['猎鹰 9 号 · 从箭底往上看','中心一台梅林，外圈八台。把它们看成九只手一起推一块托盘。即使合力穿过中心，托盘上每个安装点附近依旧需要单独检查。','§2.3'],
    ['猎鹰 9 号 · 同样会摆，能转的方向却不同','一级靠多台发动机摆动控制俯仰、偏航和滚转。二级只有一台主发动机，绕箭身长轴的滚转交给氮气喷口。可以用两手拧毛巾来体会力偶。','表 2-1'],
    ['猎鹰 9 号 · 两个罐子共用一面墙','本图为了看清箱间段，画了两个独立箱底。猎鹰 9 号一级把中间两面墙合成一块拱形隔板，一面接触液氧，另一面接触煤油。','§2.3'],
    ['猎鹰 9 号 · 让液氧穿过煤油箱','图中把输送管挪到侧面方便观察。实物的液氧通过一根双壁管从煤油箱中央穿过，两种液体沿途隔开。加热后的氦气为贮箱增压。','§2.3 和表 2-1'],
    ['猎鹰 9 号 · 上方四片，下方四条','靠近级间段的四片栅格舵借气流调整姿态。箭底的四条着陆腿展开后负责接地支承。先看它们分别装在哪一端，再想想受力会从哪里进入箭身。','§2.3'],
    ['猎鹰 9 号 · 开锁后还要推门','机械锁扣连接两级。一级关机后，高压氦气驱动作动器解锁。预先加载的四个气动推杆再把两级推开。推杆与锁扣分别解决“能不能动”和“怎样分开”两个问题。','§2.4'],
    ['猎鹰 9 号 · 大喷管藏在哪里？','沿图中的二级喷管向下看，套在外面的短筒就是级间段。两级先分开，过几秒真空梅林才点火。看发射直播时可以留意这段短暂的间隔。','猎鹰 9 号','https://www.spacex.com/vehicles/falcon-9/'],
    ['猎鹰 9 号 · 关机也算任务的一部分','真空梅林可以再次点火。把二级想成在轨道上换乘的列车，滑行时等到适合的位置再改变速度。一趟任务便有机会把不同载荷送往不同轨道。','猎鹰 9 号','https://www.spacex.com/vehicles/falcon-9/'],
    ['猎鹰 9 号 · 不点火也能转身','二级滑行期间用冷氮气调整姿态。气体喷出时，箭体受到反作用力。推力作用线与质心之间的垂直距离才是力臂。即使喷口离质心很远，只要作用线穿过质心，力矩仍为零。','表 2-1'],
    ['猎鹰系列 · 同一型火箭能装不同卫星吗？','用户指南列出多种圆形接口和方形接口。把它们想成相机的转接环。除了尺寸配得上，还要检查卫星质量和质心离安装面有多远。','§4.1.5、图 4-12'],
    ['猎鹰系列 · 同样是两瓣罩，打开方式也有区别','标准罩沿纵缝用机械锁扣连接，加长罩采用可断开的连接缝。两者都靠气动推杆帮助两瓣罩张开。读资料时别只看型号，还要认准整流罩版本。','§2.4']
  ];
  const refs = [
    ['NASA · 地面脐带','https://www.nasa.gov/missions/artemis/nasa-kennedy-ground-systems-prepping-hardware-for-artemis-ii-beyond/'],
    ['NASA · 导流设施与喷水','https://www.nasa.gov/wp-content/uploads/2023/05/artemis-i-reference-guide-inter.pdf#page=72'],
    ['NASA · 芯级结构','https://www.nasa.gov/reference/sls-space-launch-system-core-stage/'],
    ['ESA · 推进剂沉底','https://www.esa.int/Enabling_Support/Space_Transportation/Ariane_6_joint_update_report_12_May_2023'],
    ['ESA · 上面级再启动','https://www.esa.int/Enabling_Support/Space_Transportation/Ariane/Ariane_6_post-launch_update'],
    ['NASA · 系统设计','https://www.nasa.gov/reference/4-0-system-design-processes/'],
    ['NASA · 产品验证','https://www.nasa.gov/reference/5-3-product-verification/']
  ];
  host.innerHTML = `
  <style>
    #structure2 .st-grid{display:grid;grid-template-columns:minmax(300px,45%) minmax(0,1fr);gap:18px;align-items:start}
    #structure2 .st-drawing{background:#09253a;border-radius:15px;padding:8px;overflow:hidden}
    #structure2 svg{display:block;width:100%;max-height:710px}
    #structure2 .st-drawing small{display:block;text-align:center;color:#b8d9de;padding:6px}
    #structure2 .st-call{cursor:pointer;outline:none}
    #structure2 .st-call text{fill:#e1f2f4;font-size:15px;font-weight:600}
    #structure2 .st-call rect{fill:#12374d;stroke:#345a6a}
    #structure2 .st-call path{stroke:#79a7b7;stroke-width:1.2;fill:none}
    #structure2 .st-call circle{fill:#76d9d0;stroke:#11384b;stroke-width:1.6}
    #structure2 .st-call:is(:hover,:focus-visible,[aria-pressed=true]) rect{fill:#ffcd77;stroke:#ffdf95}
    #structure2 .st-call:is(:hover,:focus-visible,[aria-pressed=true]) text{fill:#0b3041}
    #structure2 .st-call:is(:hover,:focus-visible,[aria-pressed=true]) path{stroke:#ffcf72;stroke-width:2.5}
    #structure2 .st-call:is(:hover,:focus-visible,[aria-pressed=true]) circle{fill:#ffce74;r:6px}
    #structure2 .st-choices{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}
    #structure2 .st-choices button{flex:1 0 auto;padding:6px 9px}
    #structure2 .st-choices [aria-pressed=true]{color:#fff;background:#006e68}
    #structure2 .st-small button{font-size:14px;background:#f4f8f8}
    #structure2 .st-question{padding:12px 15px;background:#eef7f5;border-left:3px solid #008a81;border-radius:4px}
    #structure2 .st-example{margin-top:15px;padding:12px 15px;background:#fff7e7;border-left:3px solid #e9a32a;border-radius:4px}
    #structure2 .st-example strong{color:#6a440e}
    #structure2 .st-example p{margin:5px 0}
    #structure2 .st-example a{font-size:14px;text-decoration:underline}
    #structure2 .st-step{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:14px}
    #structure2 .st-step button{padding:6px 9px;font-size:14px}
    #structure2 .st-src{display:flex;gap:6px 16px;flex-wrap:wrap;font-size:14px;margin:12px 0}
    #structure2 .st-src a{white-space:normal}
    @media(max-width:900px),(min-width:1001px) and (max-width:1090px){#structure2 .st-grid{grid-template-columns:1fr}#structure2 svg{max-height:560px}}
    @media(max-width:500px){#structure2 .st-drawing{padding:3px}#structure2 .st-choices button{font-size:14px;padding:7px 8px}#structure2 .st-grid{gap:10px}}
  </style>
  <p>从发射台往上看。这里用“0 级”指地面支持系统，它留在地面。一级把整箭推离发射场，二级继续加速并部署载荷。图中以两级液体火箭为例，按功能组合不同型号的常见设计。</p>
  <div class="st-grid">
    <div class="st-drawing">
      <svg viewBox="0 0 400 595" role="group" aria-label="可交互火箭剖面，左侧为地面设施，右侧为飞行器">
        <defs>
          <pattern id="stGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 20V0H20" fill="none" stroke="#214154"/></pattern>
          <linearGradient id="stShell"><stop stop-color="#62839a"/><stop offset=".18" stop-color="#e6f2f2"/><stop offset=".42" stop-color="#ffffff"/><stop offset="1" stop-color="#638093"/></linearGradient>
          <linearGradient id="stOil"><stop stop-color="#b36c30"/><stop offset=".55" stop-color="#f6b85a"/><stop offset="1" stop-color="#b86a2b"/></linearGradient>
          <linearGradient id="stLox"><stop stop-color="#057b98"/><stop offset=".55" stop-color="#4fd3e9"/><stop offset="1" stop-color="#146384"/></linearGradient>
          <pattern id="stTower" width="24" height="28" patternUnits="userSpaceOnUse" x="120"><path d="M0 0L24 28H0L24 0H0" stroke="#7396a4" stroke-width="2" fill="none"/></pattern>
          <g id="stNozzle"><path d="M-5 0H5V7Q2 10 11 28H-11Q-2 10-5 7Z" fill="url(#stShell)" stroke="#1a4159"/><path d="M-7 5H7M-6 9H6M-9 23H9" stroke="#547182" stroke-width="2"/></g>
        </defs>
        <rect width="400" height="595" fill="url(#stGrid)"/>
        <g fill="#86bbc8" font-size="11" letter-spacing="1.3"><text x="14" y="19">00 / 地面系统</text><text x="279" y="19">02 / 上面级</text><text x="280" y="282">01 / 下面级</text></g>
        <rect x="120" y="66" width="24" height="466" fill="url(#stTower)" stroke="#b9c8cc" stroke-width="2"/>
        <path d="M118 105H164V112H118ZM117 149H175V158H117ZM116 312H175V319H116ZM118 453H170V462H118Z" fill="#7c9cac" stroke="#cee2e6"/>
        <path d="M127 530V159H174M140 530V317H176" stroke="#7bd0dc" stroke-width="2" fill="none"/>
        <g fill="url(#stShell)"><rect x="14" y="468" width="75" height="29" rx="14"/><path d="M106 433H73V412H106ZM82 412V402H85V412"/></g>
        <path d="M26 497V522M77 497V522M89 482H114V460H173" fill="none" stroke="#7e9eae" stroke-width="4"/>
        <path d="M79 419H86M91 419H99" stroke="#214355" stroke-width="5"/>
        <path d="M200 22Q161 45 161 80V118L171 135H229L239 118V80Q239 45 200 22Z" fill="url(#stShell)"/>
        <path d="M200 36Q171 55 171 85V116L178 125H222L229 116V85Q229 55 200 36" fill="#193b50"/>
        <rect x="188" y="69" width="24" height="40" rx="3" fill="url(#stOil)"/><path d="M179 72H186V111H179ZM214 72H221V111H214Z" fill="#497eb8" stroke="#b8d9ed"/>
        <path d="M195 69V62H205V69M186 108H214L223 124H177Z" fill="url(#stShell)"/>
        <path d="M171 135H229V471H171Z" fill="url(#stShell)"/>
        <rect x="176" y="136" width="48" height="18" fill="#113e50"/>
        <path d="M179 145H186M190 145H202M206 145H220" stroke="#5fd5c3" stroke-width="9"/>
        <rect x="177" y="157" width="46" height="31" rx="11" fill="url(#stLox)"/>
        <rect x="177" y="189" width="46" height="28" rx="11" fill="url(#stOil)"/>
        <rect x="176" y="220" width="48" height="45" fill="#142e44"/>
        <use href="#stNozzle" transform="translate(200 220) scale(1.5)"/>
        <path d="M170 265H230M170 274H230" stroke="#ffcc77" stroke-width="4"/>
        <path d="M168 282L151 291V302L168 294ZM232 282L249 291V302L232 294Z" stroke="#d7e7ed" fill="url(#stTower)"/>
        <rect x="177" y="281" width="46" height="86" rx="16" fill="url(#stLox)"/>
        <rect x="177" y="382" width="46" height="72" rx="16" fill="url(#stOil)"/>
        <path d="M173 374H227M173 460H227" stroke="#345569" stroke-width="9"/>
        <path d="M200 365V370H225V468H201M200 454V465" fill="none" stroke="#102f49" stroke-width="4"/>
        <path d="M200 365V370H225V468H201" fill="none" stroke="#5dd2ed" stroke-width="2"/>
        <text x="200" y="330" font-size="12" text-anchor="middle" fill="#09253a">氧化剂</text>
        <text x="200" y="421" font-size="12" text-anchor="middle" fill="#402808">燃料</text>
        <path d="M172 461L180 476 200 461 220 476 228 461M171 476H229" stroke="#b5c9d0" stroke-width="4" fill="none"/>
        <path d="M171 424L165 470 171 497M229 424L235 470 229 497" stroke="#758e9d" stroke-width="4" fill="none"/>
        <use href="#stNozzle" x="179" y="478"/><use href="#stNozzle" x="221" y="478"/><use href="#stNozzle" x="200" y="478"/>
        <path d="M166 523V506L173 498M234 523V506L227 498" stroke="#e2ad5a" stroke-width="6" fill="none"/>
        <path d="M9 521H177V537H9ZM223 521H393V537H223Z" fill="#91aab4"/>
        <path d="M166 537V579H385M200 536Q212 562 256 562H385" stroke="#6590a3" stroke-width="6" fill="none"/>
        <path d="M174 542Q189 548 192 559M226 542Q212 548 206 559" stroke="#56d0e9" stroke-width="2" stroke-dasharray="3 3" fill="none"/>
        ${parts.map(([name,x,y,ly],i)=>{
          const left = i < 6, lx = left ? 7 : 278;
          return `<g class="st-call" role="button" aria-label="${name}" data-st="${i}" tabindex="0">
            <path d="M${x} ${y} L${left ? 113 : 264} ${ly} H${left ? 105 : 278}"/>
            <circle cx="${x}" cy="${y}" r="4"/><circle cx="${x}" cy="${y}" r="12" style="fill:transparent;stroke:none"/>
            <rect x="${lx}" y="${ly-15}" width="${left ? 99 : 114}" height="30" rx="6"/>
            <text x="${left ? 57 : 335}" y="${ly+5}" text-anchor="middle">${name}</text>
          </g>`;
        }).join('')}
      </svg>
      <small>点选图签查看部件 · 示意图不按比例</small>
    </div>
    <article>
      <div class="st-choices">${names.map((n,i)=>`<button data-level="${i}">${n}</button>`).join('')}</div>
      <div class="st-choices st-small">${parts.map(([n],i)=>`<button data-st="${i}">${n}</button>`).join('')}</div>
      <div class="st-text" aria-live="polite"></div>
      <div class="st-step"><button data-shift="-1">← 上一项</button><small></small><button data-shift="1">下一项 →</button></div>
    </article>
  </div>
  <h3>把一张剖面图变成设计方案</h3>
  <p>设计变更评审示例。假设载荷团队要求换装一颗更高的卫星，质量不变。只要加长整流罩就行吗？沿着下面的过程检查一次。</p>
  ${[
    ['01　任务与边界 · 先问“高在哪里”','确定卫星折叠状态的三维包络、质心、惯量和安装面。分清哪些附件随卫星飞走、哪些留在二级。把运输、竖立、上升、抛罩和分离分别列作工况，给每项需求指定检查方式。'],
    ['02　构型与接口 · 比较两条路线','一条路线是加长罩体，可能增加质量、侧向投影面积和设施净空需求。另一条是降低适配器高度，可能挤占分离机构和线缆空间。把双方安装面、空间禁入区、接口刚度、电连接和热环境写入同一份接口文件，避免各自按不同的边界计算。'],
    ['03　结构分析 · 从整体切到局部','先用梁模型比较整箭弯曲模态，再用壳模型观察罩壁和开口附近的局部变形。相同横向惯性力 F 作用在更高的质心，安装面弯矩 M = Fℓ 会随力臂 ℓ 增长。即使总质量不变，局部强度、屈曲稳定性、振动频率和卫星动态间隙都可能变化。'],
    ['04　试验与复核 · 怎样知道模型可靠','把预测的应变、位移和固有频率与静力、模态试验对照。结构强度合格后，仍需用代表性装配体核对振动环境、分离冲击和动态间隙。若测量偏离预测，先查边界约束、连接刚度和试验件状态，再修订模型，重新评估受影响的需求。'],
    ['05　交付与复用 · 把变化记录下来','试验能证明某一版构型在指定条件下满足要求。还要确认整箭与场区配合后能完成任务。对计划回收的部件，保留每次飞行的温度、振动、冲击及检查记录，用于决定是否追加检查或更换零件。']
  ].map(([t,p])=>`<details><summary>${t}</summary><p>${p}</p></details>`).join('')}
  <div class="st-src">${refs.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join('')}</div>`;
  let current = 0;
  function select(i) {
    current = (i + parts.length) % parts.length;
    const stage = layer(current);
    const [label,,,,title,body,review] = parts[current];
    host.querySelectorAll('[data-level]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.level===stage));
    host.querySelectorAll('[data-st]').forEach(b=>{
      b.setAttribute('aria-pressed',+b.dataset.st===current);
      if(b.tagName==='BUTTON') b.hidden = layer(+b.dataset.st)!==stage;
    });
    const [example,description,chapter,src=guide] = spacex[current];
    host.querySelector('.st-text').innerHTML = `<b>${names[stage]}　/　${label}</b><h3>${title}</h3><p>${body}</p><div class="st-question"><b>接口复核</b><br>${review}</div>
      <div class="st-example"><strong>${example}</strong><p>${description}</p><a href="${src}" target="_blank" rel="noopener">SpaceX · ${src===guide?'《Falcon User’s Guide》':''}${chapter} ↗</a></div>`;
    host.querySelector('.st-step small').textContent = `${current+1} / ${parts.length}`;
  }
  host.addEventListener('click',e=>{
    const b=e.target.closest('[data-st],[data-level],[data-shift]');
    if(!b)return;
    if(b.hasAttribute('data-st'))select(+b.dataset.st);
    if(b.hasAttribute('data-level'))select(6*Number(b.dataset.level));
    if(b.hasAttribute('data-shift'))select(current+Number(b.dataset.shift));
  });
  host.addEventListener('keydown',e=>{
    if(e.target.matches('.st-call')&&['Enter',' '].includes(e.key)){
      e.preventDefault();select(+e.target.dataset.st);
    }
  });
  select(4);
})();
