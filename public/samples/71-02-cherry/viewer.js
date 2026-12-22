(()=>{
const T=window.exports,host=document.querySelector('#object71'),stage=host.querySelector('.stage71'),controls=host.querySelector('.buttons71'),pause=controls.querySelector('[data-play]');
const el=document.createElement('canvas'),context=el.getContext('webgl2',{antialias:true});
if(!context||!T.WebGLRenderer)return;
const renderer=new T.WebGLRenderer({canvas:el,context,antialias:true});
const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,90);
camera.position.z=10;
const root=new T.Group();scene.add(root);
const bg=host.dataset.bg;
scene.background=new T.Color(bg);
scene.add(new T.HemisphereLight(0xfffaff,0xffded5,1.26));
for(const [x,y,z,color,power] of [[-5,7,6,0xfff9ef,2.2],[4,3,-4,0xe6f6ff,3.6],[4,-2,2,0xffeeed,.54]]){
 const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l)
}
const mats=new Map(),sphere=new T.SphereGeometry(1,48,30);
function mat(color,metal=0){
 if(typeof color==='object')return color;
 const id=color+':'+metal;
 if(!mats.has(id))mats.set(id,new T.MeshStandardMaterial({color,metalness:metal,roughness:.28}));
 return mats.get(id)
}
function mesh(g,c,x=0,y=0,z=0,parent=root){
 const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);parent.add(m);return m
}
function ball(c,x,y,z,w,h=w,d=w,parent=root){
 const m=mesh(sphere,c,x,y,z,parent);m.scale.set(w,h,d);return m
}
function rod(c,x,y,z,r,h,b=r,parent=root){return mesh(new T.CylinderGeometry(r,b,h,64),c,x,y,z,parent)}
function box(c,x,y,z,w,h,d,parent=root){return mesh(new T.BoxGeometry(w,h,d),c,x,y,z,parent)}
function hoop(c,x,y,z,r,w,parent=root){return mesh(new T.TorusGeometry(r,w,20,92),c,x,y,z,parent)}
function strand(c,coords,r,parent=root){
 const line=new T.CatmullRomCurve3(coords.map(p=>new T.Vector3(...p)));
 return mesh(new T.TubeGeometry(line,54,r,9,false),c,0,0,0,parent)
}
const gold=mat(0xe8a747,.45),ivory=0xffecd2,dark=0x21171c;
let seed=7603;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
let animate=()=>{},turn=.45;
const pink=0xf989a4;
rod(0xad253b,0,-1.45,0,.14,1.2);
ball(0xd13454,0,-2.06,0,1.05,.16,1.05);
ball(0xbd1843,0,-.59,0,1.62,.66,1.62);
hoop(gold,0,-.34,0,1.53,.047).rotation.x=Math.PI/2;
for(let j=0;j<3;j++){const a=j*2.094;
ball([pink,ivory,0x71311e][j],Math.cos(a)*.79,.08,Math.sin(a)*.79,.80)}
const cream=[];
for(let j=0;j<=120;j++){const a=j*.17,r=.98*(1-j/130);cream.push([r*Math.cos(a),.50+j*.009,r*Math.sin(a)])}
strand(0xffecd8,cream,.275);
ball(0xb30322,0,1.98,0,.42,.4,.42);
strand(0x50231e,[[0,2.27,0],[.15,2.53,0],[.46,2.66,.01]],.033);
const chips=[];
for(let i=0;i<22;i++){let a=i*.93;chips.push(box(0x521710,1.8*Math.cos(a),rand()*2-.42,1.8*Math.sin(a),.13,.22,.10))}
animate=t=>chips.forEach((m,i)=>{m.rotation.x=t+i;m.rotation.z=t*.5+i;m.position.y+=.0;m.position.y=.35+1.25*Math.sin(i*3.2+t*.6)});turn=1.05;
const media=matchMedia('(prefers-reduced-motion: reduce)');
let stopped=media.matches,visible=false,t=0,last=0,raf=0,drag=null,yaw=0,pitch=0;
function paint(){
 root.rotation.y=yaw+turn*Math.sin(t*.68);
 root.rotation.x=pitch+.06*Math.cos(t);
 root.position.y=.09*Math.sin(1.3*t);
 animate(t);
 renderer.render(scene,camera)
}
function request(){if(!raf&&visible)raf=requestAnimationFrame(frame)}
function frame(now){
 raf=0;if(!visible)return;
 if(!stopped&&!drag)t+=Math.min(48,now-last)*.001;
 last=now;paint();if(!stopped&&!drag)request()
}
function size(w,h,ratio){
 renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);
 camera.aspect=w/h;camera.position.z=Math.max(10,10/camera.aspect);camera.updateProjectionMatrix()
}
function resize(){size(stage.clientWidth,stage.clientHeight,Math.min(2,devicePixelRatio,2400/stage.clientWidth));request()}
window.renderPoster=()=>{try{size(3840,2160,1);paint();return el.toDataURL('image/jpeg',.97)}finally{resize()}};
resize();paint();stage.append(el);
stage.classList.add('live71');controls.hidden=false;
el.tabIndex=0;el.setAttribute('aria-label','Drag to rotate, or use the arrow keys.');
el.onpointerdown=e=>{if(e.isPrimary&&e.button===0){drag=[e.pointerId,e.clientX,e.clientY,yaw,pitch];el.setPointerCapture(e.pointerId)}};
el.onpointermove=e=>{if(drag&&drag[0]===e.pointerId){yaw=drag[3]+(e.clientX-drag[1])*.013;pitch=Math.max(-1,Math.min(1,drag[4]+(e.clientY-drag[2])*.01));request()}};
el.onlostpointercapture=()=>{drag=null;request()};
el.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){yaw+=e.key==='ArrowRight'?.28:-.28;e.preventDefault();request()}};
function sync(){pause.textContent=stopped?'Play':'Pause';request()}
media.onchange=()=>{stopped=media.matches;sync()};sync();
pause.onclick=()=>{stopped=!stopped;sync()};
controls.querySelector('[data-turn]').onclick=()=>{yaw+=.68;request()};
controls.querySelector('[data-reset]').onclick=()=>{t=yaw=pitch=0;request()};
new ResizeObserver(resize).observe(stage);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;request()}).observe(stage);
el.onwebglcontextlost=()=>{visible=false;stage.classList.remove('live71');controls.hidden=true;el.remove()};
})();
