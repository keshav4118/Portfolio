// The fallback is the original static composition.
(() => {
const stage=document.querySelector('#stage'), T=window.exports, pause=document.querySelector('#pause'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(!T.WebGLRenderer||!document.createElement('canvas').getContext('webgl2'))return;
const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
const scene=new T.Scene(), camera=new T.OrthographicCamera(-4,4,3,-3,.1,40);
camera.position.set(0,0,14);
const core=new T.Group(); scene.add(core);
const pin=new T.Object3D(), geometry=new T.SphereGeometry(.095,12,9);
const metal=new T.MeshStandardMaterial({metalness:.43,roughness:.27});
const beads=new T.InstancedMesh(geometry,metal,12000);
core.add(beads);
let n=0;
function dot(x,y,z,color){
 pin.position.set(x,y,z);pin.updateMatrix();beads.setMatrixAt(n,pin.matrix);beads.setColorAt(n++,new T.Color(color))
}
for(const side of [-1,1]){
 for(let j=0;j<68;j++){
 const a=j*Math.PI/34;
 for(let k=0;k<32;k++){
 const b=(k+(j%2)/2)*Math.PI/16, r=1.55+.84*Math.cos(b);
 dot(side*(1.51+.84*Math.sin(b)),r*Math.sin(a),r*Math.cos(a), k%4===1?0xa3a7ad:0xe4e4e4)
 }
}}
for(let j=-11;j<=11;j++)for(let k=0;k<34;k++)dot(j*.16,.96*Math.sin(k*Math.PI/17),.96*Math.cos(k*Math.PI/17),0xffb049);
beads.count=n;
scene.add(new T.HemisphereLight(0xfffaff,0x5e6370,1.45));
for(const [x,y,z,v] of [[-4,7,3,3.2],[5,1,-3,3],[5,-3,4,.6]]){
 const light=new T.DirectionalLight(0xffffff,v);light.position.set(x,y,z);scene.add(light)
}
let phase=0,spin=0,tilt=0,visible=true,stopped=reduce.matches,drag,last=0,raf=0;
function draw(t){
 raf=0;
 if(!visible)return;
 if(!stopped&&!drag)phase+=Math.min(40,t-last)*.00042;
 last=t;core.rotation.set(phase+tilt,-.46+spin+.15*Math.sin(phase),-.36,'ZYX');
 renderer.render(scene,camera);
 if(!stopped&&!drag)schedule()
}
function schedule(){if(!raf)raf=requestAnimationFrame(draw)}
function size(){
 const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 const d=Math.max(3.15,3.55*h/w);
 camera.left=-d*w/h;camera.right=-camera.left;camera.top=d;camera.bottom=-d;camera.updateProjectionMatrix();
 renderer.setPixelRatio(Math.min(devicePixelRatio,2,1800/w));renderer.setSize(w,h,false);schedule()
}
size();draw(0);stage.append(renderer.domElement);stage.classList.add('ready');
new ResizeObserver(size).observe(stage);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()}).observe(stage);
function sync(){pause.textContent=stopped?'Play motion':'Pause motion';schedule()}
pause.hidden=false;pause.onclick=()=>{stopped=!stopped;sync()};sync();
reduce.onchange=()=>{stopped=reduce.matches;sync()};
stage.onpointerdown=e=>{drag=[e.clientX,e.clientY,spin,tilt];stage.setPointerCapture(e.pointerId)};
stage.onpointermove=e=>{if(!drag)return;spin=drag[2]+(e.clientX-drag[0])*.012;tilt=drag[3]+(e.clientY-drag[1])*.012;schedule()};
stage.onlostpointercapture=()=>{drag=null;schedule()};
stage.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){spin+=e.key==='ArrowRight'?.28:-.28;e.preventDefault();schedule()}};
document.querySelectorAll('[data-angle]').forEach(b=>b.onclick=()=>{
 spin=+b.dataset.angle;tilt=phase=0;schedule();
 document.querySelectorAll('[data-angle]').forEach(x=>x.setAttribute('aria-pressed',x===b))
});
})();
