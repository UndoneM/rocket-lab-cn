(() => {
const items=[
 ['raptor','猛禽 3','Raptor 3','喷管为什么像一口钟？','从下方看，宽大的钟口一直收进狭窄的喉部。燃气经过喉部后，在扩张段里继续加速。把视角转到上方，密集的壳体和管路负责把推进剂送进推力室。','看看喷口深处，再切到侧面。外观模型无法显示内部预燃室，下一步用循环图跟踪两路燃气。','power','看全流量循环'],
 ['starship-launch','星舰全箭','Starship + Super Heavy','怎样认出两级的交界？','先找助推器上方的栅格舵，再往上看带开口的环。上面级点火时，高温燃气需要通道向外排，这就是热分级环开孔的原因。','试试仰视机群，再转到侧面找出飞船的前后襟翼。它们和助推器的栅格舵分别在哪一段飞行中工作？','ss','看热分级动画'],
 ['ship','星舰细节','Starship Block 3','为什么两面颜色不同？','转动箭体，找出深色的隔热瓦和露出金属外观的一面。飞船再入时以较大的迎角飞行，迎风一面要承受更强的气动加热。','仰视看到的是超重型助推器底部。放大整箭上半段，观察前后襟翼与热防护表面的交界。此模型体现作者对构型的理解。','ss','看星舰演化'],
 ['falcon9-launch','猎鹰 9 号','Falcon 9','为什么整流罩比箭身粗？','卫星展开后可以很宽，发射时却要折起来。整流罩像一个比箭体宽的行李箱，箱内除了装得下卫星，还要留出振动和分离所需的间隙。','从整流罩往下找级间段，再和一级单独展示的模型对照，看看哪些东西会一起回来。','f9','看箭体分解'],
 ['falcon9-stage1','猎鹰一级','Falcon 9 · Stage 1','九个喷管怎么排？','切到仰视，找中心的一台和外围的一圈。把九支手电筒绑成一束，每支都沿轴向照射。若外围一支突然熄灭，总亮度会降低，光束中心也会移开。推力同样有大小和作用线。','回到侧面，看看栅格舵和着陆腿相距多远。前者借助气流转动箭体，后者在接地时把力传回结构。','design','看支腿受力'],
 ['falcon9-stage2','猎鹰二级','Falcon 9 · Stage 2','为什么这里只有一台发动机？','分级后，二级无需再加速一级的结构和剩余推进剂。猎鹰 9 号用一台真空梅林满足二级推力需求，尾部空间可容纳大膨胀比喷管。其他上面级也可能选用多台发动机。','和一级切换对照。模型会自动适应窗口大小，屏幕上的直径不能直接当成实际尺寸。','atlas','对照两种梅林'],
 ['falcon-heavy-launch','重型猎鹰','Falcon Heavy','三根并排，推力怎么传？','看两侧助推器与中间芯级相邻的位置。竖直上升时，侧助推器的推力先要克服自身重力、阻力并加速自身。连接结构把余下的推力传给芯级。分离时还要让两枚助推器安全离开。','从底部看三组发动机。想象把两侧拿走，连接点受力、箭体振动和质量分布都会改变。','design','看载荷路径'],
 ['dragon-crew','载人龙飞船','Crew Dragon','返回时带走哪一半？','上部是乘员舱，下面的筒段是非加压货舱。两者在轨时一起飞行。返回前丢弃下部，乘员舱底部的隔热盾才会直接面向来流。','找找筒段表面的太阳能电池。分离后飞船还需要电，这就要求乘员舱能够独立供电。','systems','看系统接口'],
 ['lc-39a-starship','发射场','LC-39A · Starship','地面系统也要随箭升级','先从上方观察塔和发射台的相对位置，再转到侧面。塔架靠近箭体，方便连接管线和设备，也意味着两者的相对摆动必须留有余量。','把模型当作空间关系示意。场区会随施工变化，画面不代表某一天的实景。','systems','认识地面级'],
 ['starlink-v2mini','星链卫星','Starlink V2 Mini','太阳翼为什么要折叠？','发射时，一摞扁平的卫星能共用整流罩空间。入轨后太阳翼展开，受光面积增加，转动惯量也随之变化。','从正面再转到侧面，同一块板看起来忽宽忽窄。太阳光方向与板面法线的夹角会改变有效受光面积。','orbits','看卫星轨道']
]
const host=document.getElementById('gallery')
host.innerHTML=`<h3 class="topic-title">SpaceX 三维展厅</h3>
<div class="g-tabs">${items.map((d,i)=>'<button data-key="'+d[0]+'">'+d[1]+'</button>').join('')}</div>
<div class="g-grid"><div class="g-work"><div class="g-view"><div id="g-stage"></div><div class="g-head"><div class="g-name"></div>
<div class="g-modes" role="group" aria-label="拖动方式"><button type="button" aria-pressed="true">旋转</button><button type="button" aria-pressed="false">平移</button></div></div><div class="g-notice" role="status"></div>
<div class="g-tools"><button>复位</button><button>仰视</button><button>俯视</button><button>放大</button><button>缩小</button><button>自动转动</button></div></div>
<div class="slice-controls">
 <div class="slice-tabs" role="group" aria-label="剖面视图"><b>剖面视图</b>
 <button data-axis="off" aria-pressed="true">外观</button><button data-axis="z" aria-pressed="false">纵剖</button><button data-axis="y" aria-pressed="false">横剖</button><button data-axis="x" aria-pressed="false">侧剖</button></div>
 <div class="slice-adjust" hidden><label for="slice-range">剖切位置 <output for="slice-range">50%</output></label><input id="slice-range" type="range" min="0" max="1000" value="500" step="1">
 <div class="slice-ops"><button type="button">翻转保留侧</button><button type="button">居中</button><button type="button">正对截面</button></div></div>
</div></div>
<article><b id="g-no"></b><div class="slice-detail" hidden>
 <h3>截面轮廓</h3>
 <canvas aria-label="剖切平面与模型表面的交线，按当前截面单独放大" role="img"></canvas>
 <div class="slice-key"></div>
 <p>金线是剖切面与模型表面的交线。轮廓图按截面范围自动缩放，百分比按模型整体包围盒计算。</p>
 <small>此处只显示原模型已有的几何。空白或断线可能来自简化外壳，不代表实物中空，也不能据此测量壁厚。</small>
 </div><h3></h3><p></p><div class="g-try"></div><a id="g-more"></a></article></div>
<div class="g-foot"><span>左键或单指按所选方式拖动。按住 Shift 再用左键拖动可平移，滚轮或双指可缩放。</span><span id="g-credit"></span></div>
<details><summary>模型来源、许可与显示说明</summary><p>这是第三方创作者依据公开外观制作的模型。每件展品独立缩放，不能跨图量尺寸。外壳下的管线走向、材料、版本细节以公开技术资料为准。</p><p>猛禽 3 由 VoitAa 创作，使用 <a href="https://github.com/AI-Mercenary/Raptor-3_SpaceX">AI-Mercenary 的压缩几何数据</a>，本站重新配色。星舰 Block 3 由 Clarence365 创作，文件来自 <a href="https://github.com/haskaomni/blueprint">Blueprint</a>。其余八件来自 <a href="https://www.spaceradar.ai/assets/">Space Radar</a>。全部模型按 <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> 署名展示，做了离线封装、取景、布光和实时剖切处理。<a href="models/CREDITS.md">完整署名与原始链接</a></p></details>`
const q=s=>host.querySelector(s),stage=q('#g-stage'),note=q('.g-notice'),tools=[...host.querySelectorAll('.g-tools button')],tabs=[...host.querySelectorAll('.g-tabs button')]
const modes=[...host.querySelectorAll('.g-modes button')]
let panMode=false
function mode(pan){
 panMode=pan
 modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(pan))))
 stage.classList.toggle('is-pan',pan)
 if(ctrl){
  ctrl.mouseButtons.LEFT=pan?T.MOUSE.PAN:T.MOUSE.ROTATE
  ctrl.touches.ONE=pan?T.TOUCH.PAN:T.TOUCH.ROTATE
 }
}
modes.forEach((b,i)=>b.onclick=()=>mode(i===1))
const load=url=>new Promise((ok,fail)=>{const el=document.createElement('script');el.src=url;el.onload=ok;el.onerror=fail;document.head.append(el)})
const assets=window.rocketAssets={},pending={}
let current=0,renderer,scene,camera,ctrl,T,loader,obj,serial=0,auto=false,library
function draw(){if(renderer)renderer.render(scene,camera)}
function setup(){
 T=R3.T
 renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.75))
 renderer.localClippingEnabled=true
 stage.append(renderer.domElement)
 scene=new T.Scene()
 camera=new T.PerspectiveCamera(32,1,.01,100)
 ctrl=new R3.OrbitControls(camera,renderer.domElement)
 mode(panMode)
 const canvas=renderer.domElement
 canvas.setAttribute('role','img')
 canvas.setAttribute('aria-labelledby','g-no')
 // OrbitControls inverts the chosen mouse action when a modifier is held.
 canvas.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch')return
  const modified=e.shiftKey||e.ctrlKey||e.metaKey
  ctrl.mouseButtons.LEFT=panMode&&!modified?T.MOUSE.PAN:T.MOUSE.ROTATE
  if(e.button===2)e.preventDefault()
 },{capture:true})
 for(const name of ['contextmenu','auxclick','mousedown','mouseup','pointerdown','pointerup','pointermove','mousemove']){
  stage.addEventListener(name,e=>{
   if(name==='contextmenu'||e.button===2||(e.buttons&2)){
    if(e.cancelable)e.preventDefault()
    e.stopPropagation()
   }
  })
 }
 ctrl.minDistance=.45;ctrl.maxDistance=14
 ctrl.addEventListener('change',draw)
 scene.add(new T.HemisphereLight(0xe3f2ff,0x998374,1.65))
 for(const [x,y,z,c,w] of [[4,5,5,0xfff2dd,2.4],[-4,1,-3,0x91d6ff,3],[-2,-3,2,0xc6e0ff,1.2]]){
  const l=new T.DirectionalLight(c,w);l.position.set(x,y,z);scene.add(l)
 }
 loader=new R3.GLTFLoader().setMeshoptDecoder(R3.MeshoptDecoder)
 function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();draw()}
 new ResizeObserver(size).observe(stage);size()
}
function bytes(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer}
function raptor(data){
 const group=new T.Group()
 for(const part of data.objects){
 const pos=Float32Array.from(new Int16Array(bytes(part.pos)),(x,i)=>data.min[i%3]+(x+32767)/65534*(data.max[i%3]-data.min[i%3]))
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 geo.setAttribute('normal',new T.BufferAttribute(new Int8Array(bytes(part.nrm)),3,true))
 geo.setIndex(new T.BufferAttribute(part.idx32?new Uint32Array(bytes(part.idx)):new Uint16Array(bytes(part.idx)),1))
 const mat=new T.MeshStandardMaterial({color:part.name==='Cylinder'?0x8494aa:0xc6d0d5,metalness:.46,roughness:.42,side:T.DoubleSide})
 group.add(new T.Mesh(geo,mat))
 }
 return group
}
// Cut the source triangles in the same world coordinates as the renderer.
// Keep only the active model's transformed positions and indices in memory.
const sliceButtons=[...host.querySelectorAll('.slice-tabs button')]
const sectionPanel=q('.slice-detail'),sectionMap=q('.slice-detail canvas')
const sectionSlider=q('#slice-range'),sectionOps=[...host.querySelectorAll('.slice-ops button')]
const axes={z:[2,0,1,'纵剖','后','前'],y:[1,0,2,'横剖','下','上'],x:[0,2,1,'侧剖','左','右']}
let sectionAxis='',reversed=false,cutData,cutLines,cutFrame,sectionCoords=[],followPlane=false
function prepareCut(){
 if(cutData)return
 const box=new T.Box3(),parts=[],materials=new Map(),v=new T.Vector3()
 obj.updateMatrixWorld(true)
 obj.traverse(mesh=>{
  if(!mesh.isMesh||!mesh.visible)return
  const geo=mesh.geometry,pos=geo.getAttribute('position')
  const xyz=new Float32Array(3*pos.count),bounds=new T.Box3()
  for(let i=0;i<pos.count;i++){
   v.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld)
   v.toArray(xyz,i*3);bounds.expandByPoint(v)
  }
  parts.push({xyz,index:geo.index?.array,min:bounds.min.toArray(),max:bounds.max.toArray()})
  box.union(bounds)
  for(const m of [].concat(mesh.material)){
   if(!materials.has(m))materials.set(m,{side:m.side,clippingPlanes:m.clippingPlanes})
  }
 })
 cutData={parts,materials,box,plane:new T.Plane()}
}
function clearLines(){
 if(!cutLines)return
 scene.remove(cutLines)
 cutLines.geometry.dispose()
 cutLines.material.dispose()
 cutLines=null
}
function disableCut(){
 cancelAnimationFrame(cutFrame)
 clearLines()
 if(cutData)for(const [m,original] of cutData.materials){
  Object.assign(m,original);m.needsUpdate=true
 }
 sectionAxis='';sectionCoords=[];followPlane=false
 sectionPanel.hidden=q('.slice-adjust').hidden=true
 q('.g-grid').classList.remove('slicing')
 sliceButtons.forEach((b,i)=>b.setAttribute('aria-pressed',i===0))
}
function releaseCut(){
 disableCut()
 cutData=null
 sliceButtons.forEach(b=>b.disabled=true)
}
function intersections(axis,offset){
 const result=[],hit=new Float64Array(6)
 for(const {xyz:p,index,min,max} of cutData.parts){
  if(offset<min[axis]||offset>max[axis])continue
  const count=index?index.length:p.length/3
  for(let i=0;i<count;i+=3){
   const a=3*(index?index[i]:i),b=3*(index?index[i+1]:i+1),c=3*(index?index[i+2]:i+2)
   const sa=p[a+axis]>=offset,sb=p[b+axis]>=offset,sc=p[c+axis]>=offset
   if(sa===sb&&sb===sc)continue
   const pivot=sa===sb?c:sb===sc?a:b
   for(let j=0;j<2;j++){
    const end=pivot===a?(j?c:b):pivot===b?(j?a:c):(j?b:a)
    const t=(offset-p[pivot+axis])/(p[end+axis]-p[pivot+axis])
    for(let k=0;k<3;k++)hit[3*j+k]=p[pivot+k]+t*(p[end+k]-p[pivot+k])
   }
   if(hit[0]!==hit[3]||hit[1]!==hit[4]||hit[2]!==hit[5])
    result.push(hit[0],hit[1],hit[2],hit[3],hit[4],hit[5])
  }
 }
 return result
}
function plotSection(){
 if(!sectionAxis||!sectionMap.clientWidth)return
 const w=sectionMap.clientWidth,h=sectionMap.clientHeight,dpr=Math.min(2,devicePixelRatio)
 sectionMap.width=w*dpr;sectionMap.height=h*dpr
 const ctx=sectionMap.getContext('2d')
 ctx.scale(dpr,dpr)
 ctx.strokeStyle='#173952';ctx.lineWidth=1;ctx.beginPath()
 for(let x=w/2%22;x<w;x+=22){ctx.moveTo(x,0);ctx.lineTo(x,h)}
 for(let y=h/2%22;y<h;y+=22){ctx.moveTo(0,y);ctx.lineTo(w,y)}
 ctx.stroke()
 const [axis,u,v,label]=axes[sectionAxis],p=sectionCoords
 ctx.fillStyle='#c5dfeb';ctx.font='12px "Segoe UI","Microsoft YaHei",sans-serif'
 ctx.fillText(label+' · '+('XYZ'[u])+'–'+('XYZ'[v])+' 平面',10,18)
 if(!p.length){
  ctx.textAlign='center';ctx.fillText('此处没有交线，请移动剖切面',w/2,h/2)
  return
 }
 let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity
 for(let j=0;j<p.length;j+=3){
  x0=Math.min(x0,p[j+u]);x1=Math.max(x1,p[j+u]);y0=Math.min(y0,p[j+v]);y1=Math.max(y1,p[j+v])
 }
 const scale=Math.min((w-32)/Math.max(x1-x0,1e-8),(h-48)/Math.max(y1-y0,1e-8))
 const sx=(axis===0?-1:1)*(reversed&&axis!==1?-1:1),sy=axis===1&&!reversed?1:-1
 const X=j=>w/2+sx*(p[j+u]-(x0+x1)/2)*scale
 const Y=j=>(h+14)/2+sy*(p[j+v]-(y0+y1)/2)*scale
 ctx.strokeStyle='#ffcb70';ctx.lineWidth=1.45;ctx.lineCap='round';ctx.beginPath()
 for(let j=0;j<p.length;j+=6){ctx.moveTo(X(j),Y(j));ctx.lineTo(X(j+3),Y(j+3))}
 ctx.stroke()
}
new ResizeObserver(plotSection).observe(sectionMap)
function renderCut(){
 if(!sectionAxis)return
 const [axis,,,label,from,to]=axes[sectionAxis]
 const f=sectionSlider.valueAsNumber/1000
 const {box,plane}=cutData
 const offset=T.MathUtils.lerp(box.min.getComponent(axis),box.max.getComponent(axis),f)
 const sign=reversed?1:-1
 // Translate the camera and its target together, preserving zoom and pan.
 if(followPlane){
  const delta=offset+plane.constant/plane.normal.getComponent(axis)
  camera.position[sectionAxis]+=delta
  ctrl.target[sectionAxis]+=delta
 }
 plane.normal.set(0,0,0).setComponent(axis,sign)
 plane.constant=-sign*offset
 sectionCoords=intersections(axis,offset)
 clearLines()
 if(sectionCoords.length){
  const lines=new T.BufferGeometry()
  lines.setAttribute('position',new T.Float32BufferAttribute(sectionCoords,3))
  cutLines=new T.LineSegments(lines,new T.LineBasicMaterial({color:0xffba43,depthWrite:false}))
  cutLines.position.setComponent(axis,-sign*.00004)
  cutLines.renderOrder=2
  scene.add(cutLines)
 }
 q('.slice-adjust output').value=(100*f).toFixed(1)+'%'
 q('.slice-key').textContent=label+' · 从'+from+'到'+to+' '+(100*f).toFixed(1)+'% · 保留'+(reversed?to:from)+'侧'
 plotSection();draw()
}
function faceCut(straight){
 if(!sectionAxis)return
 if(auto)view(5)
 const sign=reversed?-1:1
 followPlane=straight
 const [axis,u,v]=axes[sectionAxis]
 const direction=new T.Vector3().setComponent(axis,sign)
 if(axis===1)direction.z=straight ? .00001 : .95
 else if(!straight){direction.y=.13;direction.setComponent(axis===0?2:0,.32)}
 ctrl.target.set(0,0,0)
 const span=cutData.box.getSize(new T.Vector3())
 const distance=straight
  ? Math.max(.5,2.15*Math.max(span.getComponent(u)/camera.aspect,span.getComponent(v)))
  : (axis===1&&Math.max(span.x,span.z)<1 ? 3.35 : 4.25)/Math.min(1,camera.aspect)
 if(straight)ctrl.target[sectionAxis]=-cutData.plane.constant/cutData.plane.normal.getComponent(axis)
 camera.position.copy(direction.normalize().multiplyScalar(distance)).add(ctrl.target)
 ctrl.update();draw()
}
sliceButtons.forEach(button=>button.onclick=()=>{
 if(!obj)return
 const axis=button.dataset.axis
 if(axis==='off'){view(0);return}
 prepareCut()
 if(!sectionAxis){
  for(const m of cutData.materials.keys()){
   m.side=T.DoubleSide;m.clippingPlanes=[cutData.plane];m.needsUpdate=true
  }
 }
 sectionAxis=axis;reversed=false;followPlane=false;sectionSlider.value=500
 sectionPanel.hidden=q('.slice-adjust').hidden=false
 q('.g-grid').classList.add('slicing')
 sliceButtons.forEach(b=>b.setAttribute('aria-pressed',b===button))
 renderCut();faceCut(false)
})
sectionSlider.oninput=()=>{cancelAnimationFrame(cutFrame);cutFrame=requestAnimationFrame(renderCut)}
sectionOps[0].onclick=()=>{reversed=!reversed;renderCut();faceCut(followPlane)}
sectionOps[1].onclick=()=>{sectionSlider.value=500;renderCut()}
sectionOps[2].onclick=()=>faceCut(true)

function view(n=0){
 if(!ctrl)return
 if(n===5){
  auto=!auto
  tools[5].textContent=auto?'停止转动':'自动转动'
  if(auto && Math.abs(Math.sin(ctrl.getPolarAngle()))<.08){
   const distance=camera.position.distanceTo(ctrl.target)
   const sign=camera.position.y>ctrl.target.y?1:-1
   camera.position.set(0,sign*Math.cos(.35),Math.sin(.35)).multiplyScalar(distance).add(ctrl.target)
   ctrl.update()
  }
  spin()
  return
 }
 if(n<3)followPlane=false
 if(n===0 && sectionAxis)disableCut()
 if(n<3 && auto){auto=false;tools[5].textContent='自动转动';spin()}
 if(n===3||n===4)camera.position.sub(ctrl.target).multiplyScalar(n===3?.75:1.33).add(ctrl.target)
 else{
 ctrl.target.set(0,0,0)
 camera.position.set(...[[.48,.18,1],[0,-1,.001],[0,1,.001]][n]).normalize().multiplyScalar((n===0?4.25:[2.75,1.65,1.78,1.34,1.46,2.13,1.98,3.25,5.5,4.25][current])/Math.min(1,camera.aspect))
 }
 ctrl.update();draw()
}
let frame,lastTime
function spin(){
 cancelAnimationFrame(frame)
 lastTime=0
 if(!auto||!ctrl||!obj)return
 function rotate(now){
  const rect=stage.getBoundingClientRect()
  if(rect.bottom<=0||rect.top>=innerHeight)return
  ctrl.autoRotate=true
  ctrl.autoRotateSpeed=1.3
  ctrl.update(lastTime?Math.min(.1,(now-lastTime)/1000):1/60)
  ctrl.autoRotate=false
  lastTime=now
  frame=requestAnimationFrame(rotate)
 }
 frame=requestAnimationFrame(rotate)
}
const visibility=new IntersectionObserver(()=>spin())
visibility.observe(stage)
function dispose(g){g.traverse(o=>{if(!o.isMesh)return;o.geometry.dispose();for(const m of [].concat(o.material)){for(const tex of Object.values(m))if(tex?.isTexture)tex.dispose();m.dispose()}})}
async function select(i){
 const [key,title,en,h,p,tip,href,more]=items[i],token=++serial
 tabs.forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)})
 q('.g-name').textContent=en
 q('#g-no').textContent=String(i+1).padStart(2,'0')+' / 10　·　'+title
 q('article > h3').textContent=h;q('article > p').textContent=p;q('.g-try').textContent=tip
 q('#g-more').href='#'+href;q('#g-more').textContent=more+' →'
 const [author,source]=i===0?['VoitAa','https://sketchfab.com/3d-models/none-2d3918a9edcb4eedbf2d180391113e3a']:i===2?['Clarence365','https://sketchfab.com/3d-models/spacex-starship-block-3-6f6c6f88a3eb4b4d822fdca66733fbb2']:['Space Radar','https://www.spaceradar.ai/models/'+key+'.glb']
 q('#g-credit').innerHTML='<a href="'+source+'">'+author+' · 模型来源 ↗</a>　<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>'
 releaseCut()
 delete stage.dataset.ready;stage.style.background='';note.removeAttribute('style');[...tools,...modes].forEach(b=>b.disabled=true)
 note.textContent='正在加载 '+title+'…'
 if(obj){scene.remove(obj);dispose(obj);obj=null;draw()}
 try{
 await (library??=load('models/lib.js').then(setup))
 await (pending[key]??=load('models/'+key+'.js'))
 if(token!==serial)return
 const g=i===0?raptor(assets[key]):(await loader.parseAsync(bytes(assets[key]),'')).scene
 if(token!==serial){dispose(g);return}
 const box=new T.Box3().setFromObject(g,true),center=box.getCenter(new T.Vector3()),s=box.getSize(new T.Vector3())
 current=i
 g.position.sub(center)
 obj=new T.Group();obj.add(g)
 obj.scale.setScalar(2/Math.max(s.x,s.y,s.z))
 if(i===7)obj.rotation.x=-Math.PI/2
 scene.add(obj);view();spin()
 note.textContent='';stage.dataset.ready=key;sliceButtons.forEach(b=>b.disabled=false);[...tools,...modes].forEach(b=>b.disabled=false)
 }catch(e){console.error(e);delete pending[key];if(token===serial){
 stage.style.background='center / contain no-repeat url(models/'+key+'.webp)'
 note.textContent=renderer?'静态预览 · 三维资源加载失败，请重选模型':'静态预览 · 交互需要 WebGL 2'
 note.style.top='auto';note.style.bottom='58px'
 }}
}
tools.forEach((b,i)=>b.onclick=()=>view(i))
tabs.forEach((b,i)=>b.onclick=()=>{
 if(location.protocol.startsWith('http'))history.replaceState(null,'','?model='+items[i][0]+'#gallery')
 select(i)
})
window.addEventListener('popstate',()=>{if(location.hash==='#gallery')route()})
function route(){
 const key=new URL(location.href).searchParams.get('model')
 select(Math.max(0,items.findIndex(m=>m[0]===key)))
}
for(const [id,key,label] of [['power','raptor','旋转观察猛禽 3'],['f9','falcon9-stage1','仰视猎鹰一级九机布局'],['ss','ship','查看星舰三维细节'],['separation','starship-launch','旋转观察星舰全箭'],['systems','lc-39a-starship','查看地面塔架'],['atlas','falcon9-stage2','观察二级真空喷管'],['design','falcon-heavy-launch','查看三芯并联结构']]){
 const a=document.createElement('a')
 a.href='?model='+key+'#gallery'
 a.className='g-jump'
 a.textContent='3D　'+label+' ↑'
 a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 if(location.protocol.startsWith('http'))history.pushState(null,'',a.href)
 document.getElementById('gallery').scrollIntoView()
 select(items.findIndex(m=>m[0]===key)).then(()=>{if(id==='f9')view(1)})
 }
 if(id==='separation')document.querySelector('#separation .sep-links').append(a)
 else document.querySelector('#'+id+' > .topic-title').after(a)
}
route()
})()
