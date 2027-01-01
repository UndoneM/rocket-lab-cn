# 现代航天工程手册 · 可复用运载器

[在线阅读](https://undonem.github.io/rocket-lab-cn/)　·　[公式速查](https://undonem.github.io/rocket-lab-cn/#reference)

面向具备机械、动力学或控制基础的读者。全书以可回收火箭为主线，按五个工程领域组织。每个专题将参数、图形和数学推导放在一起，配有模型假设和适用范围。

| 领域 | 可操作的图解 |
| --- | --- |
| 结构与载荷 | [三维图册](https://undonem.github.io/rocket-lab-cn/#gallery)、[分级剖面](https://undonem.github.io/rocket-lab-cn/#systems)、[弯曲与晃动耦合](https://undonem.github.io/rocket-lab-cn/#flex) |
| 推进系统 | [五种循环](https://undonem.github.io/rocket-lab-cn/#power)、[泵与涡轮功率](https://undonem.github.io/rocket-lab-cn/#energy)、[18 款发动机对比](https://undonem.github.io/rocket-lab-cn/#atlas) |
| 飞行力学 | [质量敏感度](https://undonem.github.io/rocket-lab-cn/#s2)、[霍曼转移](https://undonem.github.io/rocket-lab-cn/#orbits)、[空间轨道根数](https://undonem.github.io/rocket-lab-cn/#elements) |
| 回收与复用 | [单轴闭环响应](https://undonem.github.io/rocket-lab-cn/#feedback)、[垂直制动](https://undonem.github.io/rocket-lab-cn/#s4)、[复飞成本](https://undonem.github.io/rocket-lab-cn/#s6) |
| 型号与演化 | [猎鹰 9 号](https://undonem.github.io/rocket-lab-cn/#f9)、[星舰](https://undonem.github.io/rocket-lab-cn/#ss)、[五组型号对照](https://undonem.github.io/rocket-lab-cn/#s5) |

三维展厅的 10 个模型支持纵剖、横剖和侧剖。拖动剖切位置可同步查看三维切口和二维交线。选择「正对截面」后，镜头会随剖切面移动。「外观」恢复完整模型。截线只反映公开模型中已有的几何，无法推断未建模的内部结构。

完整解压仓库后打开 index.html 即可离线阅读。三维旋转需要 WebGL 2，不支持时显示静态图。原始报告和论文需要联网。请保留[模型作者与许可说明](models/CREDITS.md)。

模型为简化算例。几何图按阅读需要调整比例，不能作为制造图或真实飞行遥测。使用型号数据时请同时核对版本、环境和任务日期。

## 目录与维护

根目录的 [index.html](index.html) 是页面入口，同时列出样式和脚本的加载顺序。网站、解压后的本地版共用这一份入口。发布静态站点时保留 `.nojekyll`、`assets/` 和 `models/` 的相对位置。

| 路径 | 维护内容 |
| --- | --- |
| [assets/css/](assets/css/) | `base.css` 负责全局布局，`gallery.css` 负责展厅，`handbook.css` 负责章节、目录和公式，`gallery-controls.css` 负责视角与剖切控件 |
| [assets/js/data/](assets/js/data/) | `usa.js`、`china.js` 提供型号资料，`reading.js` 提供论文与专利导读 |
| [assets/js/structure/](assets/js/structure/) | 三维展厅 `gallery.js`、分级剖面 `structure2.js`、载荷路径 `design.js`、弯曲与晃动 `mechbook.js` |
| [assets/js/propulsion/](assets/js/propulsion/) | 发动机循环 `engine2.js`、能量与功率 `propbook.js`、发动机图鉴 `catalog2.js` |
| [assets/js/trajectory/](assets/js/trajectory/) | 弹道 `flight.js`、变轨 `orbit2.js`、空间轨道根数 `orbitbook.js` |
| [assets/js/recovery/](assets/js/recovery/) | 闭环响应 `controlbook.js`、垂直制动 `landing.js` |
| [assets/js/vehicles/](assets/js/vehicles/) | 猎鹰 9 号 `falcon2.js`、星舰与超重型 `ship2.js` |
| [assets/js/core/](assets/js/core/) | `handbook.js` 生成公式索引、质量与成本图，`app.js` 初始化目录、检索、算例和测验 |
| [models/](models/) | `lib.js`、10 组同名的模型脚本和 WebP 预览图、[作者署名](models/CREDITS.md)与软件许可 |

### 修改后如何检查

1. **新增专题**时，在对应章节加入带唯一 `id` 的 `.topic` 和 `.topic-title`，在入口登记脚本。保留现有章节与专题的 `id`，以免读者的书签失效。专题内嵌的局部样式随对应脚本维护。
2. **调整资源**时，使用相对 `index.html` 的路径并核对大小写。按入口顺序加载普通脚本，先放数据，再初始化专题，最后依次执行 `handbook.js` 和 `app.js`。改动已发布资源后更新对应的 `?v=` 缓存标记。
3. **更新模型**时，在 `gallery.js` 核对模型键、展品信息和跳转链接。`models/` 中的脚本和预览图应与模型键同名，署名及许可需同步更新。通过 [猎鹰一级直达链接](https://undonem.github.io/rocket-lab-cn/?model=falcon9-stage1#gallery) 可检查 `?model=…#gallery` 选中状态。
4. **回归检查**时，断网打开完整目录中的 `index.html`，检查目录检索、公式跳转、展品切换、剖切与算例联动。再从静态站点的项目子目录检查深链接和 `models/` 请求。

### 单文件版（可选）

阅读和部署本站无需构建。维护工作区另有 `tools/`，与 `rocket-lab-cn/` 并列，未包含在本仓库中。准备单文件版时，在该工作区运行以下命令。验证需要 Python 的 Playwright 包和 Microsoft Edge。

```sh
python tools/build.py
python tools/verify.py "output/现代航天工程手册.html"
```

打包工具按入口顺序内嵌样式和脚本，并将展厅的模型、预览图和许可写入同一个 HTML 文件。改动展厅加载逻辑时，请同步检查打包工具中的离线替换规则。通过断网验证后再分发成品。
