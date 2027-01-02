# 现代航天工程 · 可复用运载器

[在线阅读](https://undonem.github.io/rocket-lab-cn/)　·　[公式速查](https://undonem.github.io/rocket-lab-cn/#reference)

面向具备机械、动力学或控制基础的读者。全书以可回收运载器为主线，分成[十章与附录](https://undonem.github.io/rocket-lab-cn/#chapters)。首页、目录、章内导航与正文共用相同的节号。原有专题和算例可继续用原书签直达。

| 章 | 主要内容 |
| --- | --- |
| [01 总体构型与分级](https://undonem.github.io/rocket-lab-cn/#architecture) | SpaceX 三维图册与剖切、地面级、一级与二级接口、星地数据系统 |
| [02 发动机原理与循环](https://undonem.github.io/rocket-lab-cn/#propulsion) | 推力方程、五种流路与 18 款发动机 |
| [03 热力学与流体力学](https://undonem.github.io/rocket-lab-cn/#thermofluids) | 轴功、泵与管路、壅塞、喷管焓降与再生冷却 |
| [04 载荷、强度与稳定性](https://undonem.github.io/rocket-lab-cn/#structure) | 载荷路径、应变反算、薄壳屈曲与支架有限元 |
| [05 结构动力学与振动](https://undonem.github.io/rocket-lab-cn/#vibration) | 弯曲与晃动耦合、关机卸载、随机振动与模态试验 |
| [06 分级与上升弹道](https://undonem.github.io/rocket-lab-cn/#trajectory) | 推进剂预留、分段比冲与滑行 |
| [07 轨道力学与变轨](https://undonem.github.io/rocket-lab-cn/#orbital) | 变轨、空间根数、轨道积分、过境与测距反算 |
| [08 航天器姿态与返回控制](https://undonem.github.io/rocket-lab-cn/#recovery) | 姿态矩阵、飞轮、星测、曝光与垂直制动 |
| [09 热防护、复飞与可靠性](https://undonem.github.io/rocket-lab-cn/#reuse) | 热浸、疲劳、复飞检查、故障树与寿命试验 |
| [10 火箭型号与技术演化](https://undonem.github.io/rocket-lab-cn/#vehicles) | 猎鹰 9 号、星舰与五种型号对照 |

## 航天影像

[15 幅任务影像](https://undonem.github.io/rocket-lab-cn/#photos)分为近地轨道、发射与回收、月球与地球三组。点击预览看完整画幅，在大图上轻点放大或还原，放大后可拖动。左右键或滑动切换，Esc 退出。第二、七、八、十章也可直接打开对应影像。

影像和缩略图存放在 `assets/media/flight/`。逐图任务日期、图注、署名与来源见 [photos.js](assets/js/data/photos.js)，展示逻辑见 [core/photos.js](assets/js/core/photos.js)。星舰第 16 飞的离台画面为 SpaceX 官方视频帧，猎鹰 9 号海上着陆画面为 2016 年 CRS-8 的历史对照。照片只做缩放和格式转换，卡片会裁切预览。影像权利归原始来源，使用前请核对 [NASA 影像说明](https://www.nasa.gov/nasa-brand-center/images-and-media/)和 [SpaceX 影像说明](https://www.spacex.com/trademark)。

## 首页与目录

点击目录中的章名可跳至章首，右侧箭头控制展开。输入概念、型号、公式或照片中的任务名即可检索，点击影像结果可直接看大图。使用「当前位置」可回到自动跟随。宽屏时目录与正文共同居中，窄屏时目录覆盖在正文上方。

首页可在猎鹰 9 号冷分离和星舰热分离之间切换。两条时间轴各自保留进度。星舰按第 16 飞的公开近似时刻选取节点，放慢级间排气、助推器翻转和飞船着陆过程，压缩绕地滑行时间。图中姿态、喷流、轨迹和比例用于示意。查看[两种级间剖面](https://undonem.github.io/rocket-lab-cn/#separation)可对照分离冲量、净空、压力和热流密度。

猎鹰 9 号的海上回收示意可拖动、播放或按 20 个节点前后切换。一级和二级的动力段分别用青色和橙色标出。两级分离后，下方同步显示二级近景。轨迹、时长和动作顺序按一种需要二级再次点火的任务简化，时间轴经过非等比例压缩。下文 SPHEREx 案例是陆地回收，另有独立的任务时钟。

## 任务剖析

[跟着 SPHEREx 从发射读到成图](https://undonem.github.io/rocket-lab-cn/#mission-flight)。五个分段共用一组可修改的工况，在「跨页对照」可以记住当前值、查看 20 项差值或恢复参数。记录保存在当前页面内存中。发射计划、任务论文中的参数和独立的简化算例分别标明。

- [发射与分级](https://undonem.github.io/rocket-lab-cn/#mission-flight)对照两级的任务时钟，估算假设工况下的载荷接口力。
- [巡天轨道](https://undonem.github.io/rocket-lab-cn/#mission-orbit)从半长轴求周期，再按一阶 J₂ 模型求节点漂移，保留与太阳同步目标的数值差异。
- [供电与热控](https://undonem.github.io/rocket-lab-cn/#mission-power)接收轨道参数，从地影弧长算一圈的能量收支。
- [姿态与成像](https://undonem.github.io/rocket-lab-cn/#mission-point)复算排程，比较固定偏差与抖动造成的像元读数变化。
- [光谱成图与数传](https://undonem.github.io/rocket-lab-cn/#mission-map)对照光谱覆盖、单日数据量与地面站的下传容量。

任务代码在 [spherex.js](assets/js/mission/spherex.js) 和 [mission.css](assets/css/mission.css)。图像已等比缩小并转为 WebP。[发射实况](https://science.nasa.gov/blogs/spherex/2025/03/11/liftoff-of-spherex-punch-missions-2/)来自 NASA+，[构型图](https://science.nasa.gov/blogs/spherex/2025/03/11/nasas-spherex-by-the-numbers/)及[首幅全天图](https://www.jpl.nasa.gov/images/pia26600-spherexs-first-all-sky-map/)来自 NASA/JPL-Caltech。请保留署名及[图像使用说明](https://www.jpl.nasa.gov/jpl-image-use-policy/)。载荷与在轨数据可核对[任务论文](https://arxiv.org/abs/2511.02985)。

## 工程算例

[工程算例索引](https://undonem.github.io/rocket-lab-cn/#studies)汇总 24 组算例，覆盖姿态与跨系统评估、再点火、星地系统和专项计算，支持独立书签和离线复算。

### 从转向到曝光，再核对三个系统的裕度

| 入口 | 复核方法 |
| --- | --- |
| [08.2 姿态与视场](https://undonem.github.io/rocket-lab-cn/#attitude) | 旋转三维坐标架，交换乘法顺序。对照轴角、旋转矩阵、四元数和星场投影。 |
| [08.3 飞轮](https://undonem.github.io/rocket-lab-cn/#wheels) | 按任务页的转角分别核对三轮与四轮的力矩、动量和所需时长。 |
| [08.4 姿态测量](https://undonem.github.io/rocket-lab-cn/#determination) | 从固定种子的模拟读数估计零偏，对比遮挡与未建模安装偏差。 |
| [08.5 曝光稳定](https://undonem.github.io/rocket-lab-cn/#settling) | 沿用任务曝光时长，对比解析积分与中点积分。可将等效标准差写入任务星像。 |
| [03.5 再生冷却](https://undonem.github.io/rocket-lab-cn/#cooling) | 从三段热阻求局部壁温，沿程核对流体焓升，反算给定换热条件下的流量。 |
| [05.4 频响与模态试验](https://undonem.github.io/rocket-lab-cn/#modes) | 用双质量支架比较两测点的复响应，检查反共振与传感器极性对 MAC 的影响。 |
| [09.4 故障树](https://undonem.github.io/rocket-lab-cn/#reliability) | 并列核对抖动、温度与位移。单独用机动时限确定轮组冗余，改变共因假设。 |
| [09.5 寿命与试验](https://undonem.github.io/rocket-lab-cn/#life) | 区分条件生存率、右删失与零失效试验的单侧置信下限。 |

转角和曝光时长与任务页双向同步。其他新算例参数限当前页面，独立于任务页的快照。旋转动画采用假设轴与等角速度。任务排程按[任务论文 V.3](https://arxiv.org/html/2511.02985v1#S5.SS3)，示例惯量、噪声、支架和热壁试件均为假设。失效概率不能用于评定真实系统。

### 从轨道到地面

| 入口 | 复核方法 |
| --- | --- |
| [07.4 轨道积分](https://undonem.github.io/rocket-lab-cn/#propagate) | 用精确圆轨道对照中点法和四阶龙格–库塔法，分离径向与沿轨误差，通过连续两次步长减半估算收敛阶。 |
| [07.5 地面站过境](https://undonem.github.io/rocket-lab-cn/#visibility) | 将地球自转与卫星位置放进同一个参考系。比较两种采样间隔，复核短窗口和没有过境的情况。 |
| [07.6 测距反算](https://undonem.github.io/rocket-lab-cn/#ranging) | 用七次模拟观测估计轨道相位与固定零偏。对照残差、真值和局部标准差，检查重复观测造成的秩亏。 |
| [01.3 下传与存储](https://undonem.github.io/rocket-lab-cn/#recorder) | 按每场收发先后计算记录器余量。比较同容量早传与晚传、漏传与空队列，反算允许的期初占用并代回验证。 |

轨道半长轴、倾角、标称数传速率及存储容量取自[任务论文](https://arxiv.org/html/2511.02985v1)。复核覆盖率用[巡天排程论文第 5 节](https://arxiv.org/html/2508.20332v1#S5)的仿真口径。简化过境采用球形地球、理想圆轨道和假设测站。观测误差、时间窗、期初存量与排程仅供演算。

### 再点火与结构传力

从[泵与管路](https://undonem.github.io/rocket-lab-cn/#feed)到[喷管焓降](https://undonem.github.io/rocket-lab-cn/#enthalpy)，再到[筒段屈曲](https://undonem.github.io/rocket-lab-cn/#shell)、[支架有限元](https://undonem.github.io/rocket-lab-cn/#fem)和[关机振动](https://undonem.github.io/rocket-lab-cn/#ringdown)，共用六个工况参数。支杆面积比还会改变关机振动的固有频率。有限元网格只影响数值近似，振动计算采用解析刚度。

[NASA 发射计划](https://science.nasa.gov/blogs/spherex/2025/03/11/key-milestones-for-tonights-launch-2/)给出二级再次点火至关机的 42 秒时间窗，望远镜发射质量 499.9 kg 取自任务论文表 1。供给、热力学、结构与卸载参数均为演算假设。另用 [NASA CTA8.3 独立压弯试验](https://ntrs.nasa.gov/api/citations/20210024768/downloads/NASA-TM-20210024768.pdf#page=60)比较试前和试后模型。

[公式速查](https://undonem.github.io/rocket-lab-cn/#reference)按正文顺序收录 34 条关系式。输入小节号、物理量或符号（如 `04.4`、`阻尼比`、`Δv`），点击结果可回到对应的推导和算例。[工程判断与常见误区](https://undonem.github.io/rocket-lab-cn/#s8)列出八项检查，每项都附反例和正文链接。

| 入口 | 可以直接核对的结果 |
| --- | --- |
| [薄壁圆筒应变反算](https://undonem.github.io/rocket-lab-cn/#strain) | 共同零漂会让反算轴力偏移，而四片拟合残差仍可为零。 |
| [喷管流动双解](https://undonem.github.io/rocket-lab-cn/#expansion) | 面积比为 2、比热比为 1.4 时，两支马赫数分别约为 0.306 和 2.197。 |
| [分段比冲](https://undonem.github.io/rocket-lab-cn/#weighted) | 推进章前段环境压强和质量预算中的预留量联动。交换等耗量的两段，比较总冲量和速度增量。 |
| [开普勒方程](https://undonem.github.io/rocket-lab-cn/#kepler) | 沿用霍曼转移的高度和时刻。改变牛顿迭代次数，用二分法复核位置偏差。 |
| [疲劳损伤](https://undonem.github.io/rocket-lab-cn/#fatigue) | 从假设试件数据得到双对数斜率，对比次数和损伤各自占比。 |
| [猎鹰接口振动谱](https://undonem.github.io/rocket-lab-cn/#spectrum) | 由 SpaceX《Falcon User’s Guide》表 5-10 复算 5.13 g。另用假设的仪器支架讨论共振。 |
| [瞬态导热](https://undonem.github.io/rocket-lab-cn/#thermal) | 用相反的两个温度阶跃解释测点峰值滞后。材料参数为算例假设。 |

三维展厅的 10 个模型支持纵剖、横剖和侧剖。拖动剖切位置可同步查看三维切口和二维交线。选择「正对截面」后，镜头会随剖切面移动。「外观」恢复完整模型。截线只反映公开模型中已有的几何，无法推断未建模的内部结构。

完整解压仓库后打开 index.html 即可离线阅读。三维旋转需要 WebGL 2，不支持时显示静态图。原始报告和论文需要联网。请保留[模型作者与许可说明](models/CREDITS.md)。

模型为简化算例。几何图按阅读需要调整比例，不能作为制造图或真实飞行遥测。使用型号数据时请同时核对版本、环境和任务日期。

## 目录与维护

根目录的 [index.html](index.html) 是页面入口，同时列出样式和脚本的加载顺序。网站、解压后的本地版共用这一份入口。发布静态站点时保留 `.nojekyll`、`assets/` 和 `models/` 的相对位置。

| 路径 | 维护内容 |
| --- | --- |
| [assets/css/](assets/css/) | `base.css` 负责全局布局，`gallery.css` 负责展厅，`handbook.css` 负责章节、目录和公式，`gallery-controls.css` 负责视角与剖切控件，`review.css` 管理章首导航、公式速查和工程判据 |
| [assets/js/data/](assets/js/data/) | `usa.js`、`china.js` 提供型号资料，`reading.js` 提供论文与专利导读 |
| [assets/js/structure/](assets/js/structure/) | 三维展厅 `gallery.js`、分级剖面 `structure2.js`、载荷路径 `design.js`、弯曲与晃动 `mechbook.js` |
| [assets/js/propulsion/](assets/js/propulsion/) | 发动机循环 `engine2.js`、能量与功率 `propbook.js`、发动机图鉴 `catalog2.js` |
| [assets/js/trajectory/](assets/js/trajectory/) | 弹道 `flight.js`、变轨 `orbit2.js`、空间轨道根数 `orbitbook.js` |
| [assets/js/recovery/](assets/js/recovery/) | 闭环响应 `controlbook.js`、垂直制动 `landing.js` |
| [assets/js/vehicles/](assets/js/vehicles/) | 猎鹰 9 号 `falcon2.js`、星舰与超重型 `ship2.js` |
| [assets/js/core/](assets/js/core/) | `handbook.js` 生成公式索引、质量与成本图，`app.js` 初始化目录、检索、算例和工程判据，`launch.js` 控制首页的两级飞行示意，`assets/css/reading.css` 管理目录与首页布局 |
| 工程算例 | `assets/css/studies.css` 与 `assets/js/core/studies.js` 提供共用排版、图轴、输入与输出。各领域分别维护 `strain.js`、`expansion.js`、`weighted.js`、`kepler.js`、`fatigue.js`、`spectrum.js`、`thermal.js`。 |
| 联动算例 | `assets/js/mission/burn.js` 与 `assets/css/burn.css` 维护共用工况与样式。推进章的 `feed.js`、`enthalpy.js` 和结构章的 `shell.js`、`fem.js`、`ringdown.js` 负责各自的数值模型与图形。 |
| 星地系统 | `trajectory/pass-model.js` 实现数值计算，`mission/ground.js` 绑定任务参数。图文在 `trajectory/propagate.js`、`trajectory/visibility.js`、`trajectory/ranging.js` 和 `mission/recorder.js`。 |
| [models/](models/) | `lib.js`、10 组同名的模型脚本和 WebP 预览图、[作者署名](models/CREDITS.md)与软件许可 |
| 姿态与可靠性 | `core/engineering.js` 管理跨章节输入与结果，`recovery/` 下的 `attitude.js`、`wheels.js`、`determination.js`、`settling.js`、`reliability.js`、`life.js` 实现姿态和可靠性，热与模态模型在 `propulsion/cooling.js`、`structure/modes.js`。 |

### 修改后如何检查

1. **新增专题**时，在对应章节加入带唯一 `id` 的 `.topic` 和 `.topic-title`，在入口登记脚本。保留现有章节与专题的 `id`，以免读者的书签失效。专题内嵌的局部样式随对应脚本维护。
2. **调整资源**时，使用相对 `index.html` 的路径并核对大小写。按入口顺序加载普通脚本，先放数据，再初始化专题，再加载 `handbook.js`、`core/studies.js`、普通算例、`mission/burn.js`、星地系统脚本、`core/engineering.js`、`mission/spherex.js`，再加载使用共用工况的算例（`fem.js` 先于 `ringdown.js`），最后执行 `app.js`。改动已发布资源后更新对应的 `?v=` 缓存标记。
3. **更新模型**时，在 `gallery.js` 核对模型键、展品信息和跳转链接。`models/` 中的脚本和预览图应与模型键同名，署名及许可需同步更新。通过 [猎鹰一级直达链接](https://undonem.github.io/rocket-lab-cn/?model=falcon9-stage1#gallery) 可检查 `?model=…#gallery` 选中状态。
4. **回归检查**时，断网打开完整目录中的 `index.html`，检查目录检索、公式跳转、展品切换、剖切与算例联动。再从静态站点的项目子目录检查深链接和 `models/` 请求。

### 单文件版（可选）

阅读和部署本站无需构建。维护工作区另有 `tools/`，与 `rocket-lab-cn/` 并列，未包含在本仓库中。准备单文件版时，在该工作区运行以下命令。验证需要 Python 的 Playwright、SciPy 和 Microsoft Edge。

```sh
python tools/build.py
python tools/verify.py "output/现代航天工程.html"
python tools/test-studies.py "output/现代航天工程.html"
python tools/test-mission.py "output/现代航天工程.html"
python tools/test-chapters.py "output/现代航天工程.html"
python tools/test-launch.py "output/现代航天工程.html"
python tools/test-starflight.py "output/现代航天工程.html"
python tools/test-ground.py "output/现代航天工程.html"
python tools/test-engineering.py "output/现代航天工程.html"
python tools/test-photos.py "output/现代航天工程.html"
```

打包工具按入口顺序内嵌样式和脚本，并将展厅的模型、预览图和许可写入同一个 HTML 文件。单文件版也会内嵌任务案例的三张图像和航天影像集。改动展厅加载逻辑时，请同步检查打包工具中的离线替换规则。通过断网验证后再分发成品。
