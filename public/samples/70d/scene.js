(()=>{
const T=exports, host=document.querySelector('.stage'),motion=matchMedia('(prefers-reduced-motion:reduce)');
let renderer;
try{renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:false})}catch{return}
host.prepend(renderer.domElement);
const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,3,-3,.1,60);
camera.position.z=24;
scene.background=new T.Color(0xf1c9c5);
const pink=new T.Group(), world=new T.Group(),rail=new T.Group();
world.add(pink);scene.add(world,rail);
function mesh(g,m,parent){
 const obj=new T.Mesh(g,m);parent.add(obj);return obj
}
const vtx='varying vec3 N;varying vec3 P;void main(){N=normalize(normalMatrix*normal);P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
function surface(body){
 return new T.ShaderMaterial({vertexShader:vtx,fragmentShader:
 'varying vec3 N; varying vec3 P; void main(){vec3 n=normalize(N);vec3 r=reflect(vec3(0.,0.,-1.),n);'+body+'}'});
}
const lacquer=surface(`
float s=smoothstep(.978,.985,dot(r,normalize(vec3(.75,.65,-.4))))+
smoothstep(.961,.97,dot(r,normalize(vec3(-.38,-.5,.7))))*.85+
smoothstep(.95,.964,dot(r,normalize(vec3(.1,-.95,.3))))*.67+
smoothstep(.99,.994,dot(r,normalize(vec3(-.8,.4,-.4))));
float rim=pow(1.-max(n.z,0.),4.);
gl_FragColor=vec4(vec3(.015,.007,.019)+vec3(s)+rim*vec3(.93,.22,.14)+smoothstep(.24,.94,-n.y)*vec3(.28,.035,.015),1.);
`);
const core=surface(`
vec3 q=normalize(P);
vec2 uv=vec2(atan(q.x,q.z),asin(q.y))*58.;
uv=mat2(.74,-.67,.67,.74)*uv;
vec2 d=abs(fract(uv)-.5)/max(fwidth(uv),vec2(.001));
float g=smoothstep(.25,1.04,min(d.x,d.y));
gl_FragColor=vec4(mix(vec3(.69,.085,.09),vec3(1.,.94,.89),g)*(.7+.3*n.z),1.);
`);
const glaze=surface(`
float d=clamp(dot(n,normalize(vec3(.38,.85,.28))),0.,1.);
float s=pow(max(0.,dot(r,normalize(vec3(1.,.6,-.5)))),4.);
vec3 col=mix(vec3(.85,.045,.005),vec3(1.,.72,.69),d*d);
col+=vec3(.18,.4,.41)*s+vec3(.2,.1,.07)*pow(1.-n.z,2.);
gl_FragColor=vec4(col,1.);
`);
const sphere=new T.SphereGeometry(1,128,88);
mesh(sphere,core,pink).scale.setScalar(.982);
// Build the dual polygons of a subdivided icosahedron. Each tile has a bevel,
// a recessed edge and a deterministic hinge displacement along the fault.
const lattice=new T.IcosahedronGeometry(1,12).attributes.position, cells=new Map();
const V=T.Vector3;
for(let i=0;i<lattice.count;i+=3){
 const vertices=[0,1,2].map(j=>new V().fromBufferAttribute(lattice,i+j));
 const c=vertices.reduce((sum,v)=>sum.add(v),new V()).normalize();
 for(const v of vertices){
  const key=v.toArray().map(x=>Math.round(x*1e4)).join(',');
  if(!cells.has(key))cells.set(key,{v,corners:[]});
  cells.get(key).corners.push(c)
 }
}
let seed=11;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
const xyz=[],normal=[];
function triangle(a,b,c,na,nb,nc){for(const v of [a,b,c])xyz.push(...v.toArray());for(const n of [na,nb,nc])normal.push(...n.toArray())}
for(const {v,corners} of cells.values()){
 const fault=v.x-.23*v.y+.07*Math.sin(17*v.y);
 if(fault<-.08&&fault>-.78)continue;
 const u=new V(0,1,0).cross(v).normalize(),w=v.clone().cross(u);
 const angle=p=>Math.atan2(w.dot(p),u.dot(p));
 corners.sort((a,b)=>angle(a)-angle(b));
 const cracked=fault<.095&&fault>-.9, lift=cracked?rand()*.10:0,hinge=cracked?(rand()-.55)*1.95:0;
 const c=v.clone().multiplyScalar(1+lift);
 const axis=v.clone().applyAxisAngle(u,hinge);
 const outer=corners.map(p=>p.clone().sub(v).multiplyScalar(cracked?.90:.988).applyAxisAngle(u,hinge).add(c));
 const inner=corners.map(p=>p.clone().multiplyScalar(.975));
 for(let j=0;j<outer.length;j++){
  const k=(j+1)%outer.length,a=outer[j],b=outer[k],l=inner[j],m=inner[k];
  const face=b.clone().sub(a).cross(l.clone().sub(a)).normalize();
  triangle(c,a,b,axis,axis.clone().lerp(a,.65),axis.clone().lerp(b,.65));
  triangle(a,l,b,face,face,face);triangle(l,m,b,face,face,face)
 }
}
const tiles=new T.BufferGeometry();
tiles.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
tiles.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
mesh(tiles,glaze,pink);
const ball=mesh(sphere,lacquer,world);ball.scale.setScalar(.18);
const shadow=mesh(new T.CircleGeometry(.209,64),new T.MeshBasicMaterial({color:0x771919,transparent:true,opacity:.53}),world);
const panel=mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0xfff8f5}),rail);
const orbGroup=new T.Group();rail.add(orbGroup);
const satellite=new T.Group();satellite.add(...pink.children.map(m=>m.clone()));satellite.scale.setScalar(.65);orbGroup.add(satellite);
const beads=[.93,.63,-.44,-.83].map(y=>{const o=mesh(sphere,lacquer,orbGroup);o.scale.setScalar(.35);o.position.set(0,y,1);return o});
let t=0,dx=0,dy=0,offset=0,drag=null,paused=motion.matches,seen=true,raf=0,last=0;
function layout(width,height,dpr){
 const h=10*height/width,mobile=width/height<.94;
 renderer.setPixelRatio(dpr);renderer.setSize(width,height,false);
 camera.top=h/2;camera.bottom=-h/2;camera.updateProjectionMatrix();
 const radius=mobile?6.55:4.68;
 world.scale.setScalar(radius);
 world.position.set(mobile?.65:-.30,h*(mobile?.5-.405:.5-.362)-radius,0);
 panel.scale.set(1.42,h-.22,1);panel.position.z=0;
 rail.visible=!mobile;rail.position.set(4.17,0,5.5);
 orbGroup.position.y=0;orbGroup.scale.setScalar(Math.min(1,h/5));
}
function draw(){
 const a=t*.47+offset;
 pink.rotation.set(.09*Math.sin(a*.4)+dy*.1,.12*Math.sin(a*.55)+dx*.12+offset,.08*Math.cos(a*.3));
 const x=-.63+.14*Math.sin(a),y=.58+.06*Math.sin(a*1.22);
 const z=Math.sqrt(1-x*x-y*y);
 ball.position.set(x,y,z).multiplyScalar(1.10);shadow.position.set(ball.position.x+.015,ball.position.y-.022,ball.position.z-.09);
 satellite.rotation.set(a*.1,a*.21,a*.16);
 beads.forEach((b,i)=>b.position.x=.12*Math.sin(a+i*.95));
 renderer.render(scene,camera)
}
function tick(now){t+=Math.min(.05,(now-last)/1000);last=now;draw();raf=requestAnimationFrame(tick)}
function run(){
 cancelAnimationFrame(raf);draw();
 if(!paused&&seen&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick)}
}
function resize(){layout(host.clientWidth,host.clientHeight,Math.min(devicePixelRatio,2,Math.sqrt(4900000/(host.clientWidth*host.clientHeight))));draw()}
new ResizeObserver(resize).observe(host);
new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;run()}).observe(host);
document.addEventListener('visibilitychange',run);
const pause=document.querySelector('#pause');
function mode(value){paused=value;pause.textContent=paused?'Play motion':'Pause motion';pause.setAttribute('aria-pressed',String(paused));run()}
pause.onclick=()=>mode(!paused);
motion.addEventListener('change',()=>mode(motion.matches));
host.onpointerdown=e=>{if(!e.isPrimary)return;drag={x:e.clientX,start:offset};host.setPointerCapture(e.pointerId)};
host.onpointermove=e=>{
 if(!paused){dx=e.clientX/innerWidth-.5;dy=e.clientY/innerHeight-.5}
 if(drag){offset=drag.start+(e.clientX-drag.x)/host.clientWidth*3;draw()}
};
host.onlostpointercapture=()=>drag=null;
window.renderPoster=()=>{
 const prev=[t,dx,dy,offset];t=dx=dy=offset=0;
 try{layout(3840,2160,1);draw();return renderer.domElement.toDataURL('image/jpeg',.97)}
 finally{[t,dx,dy,offset]=prev;resize()}
};
resize();pause.hidden=false;mode(paused);
})();
