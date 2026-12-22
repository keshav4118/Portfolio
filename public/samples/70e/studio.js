const $=s=>document.querySelector(s);
const stills=['poster','cobalt','alloy'], labels=['Liquid metal','Cobalt','Alloy'];
let index=0,applyLook=()=>{};
function selectLook(i){
 index=(i+3)%3;
 $('#edition').textContent='0'+(index+1)+' / '+labels[index];
 $('#material').selectedIndex=index;
 const img=$('#stage img');
 img.src='assets/'+stills[index]+'.jpg';img.alt=labels[index]+' sculpture';
 applyLook();
}
document.querySelectorAll('[data-look]').forEach(b=>b.onclick=()=>{
 selectLook(Number(b.dataset.look));$('#stage').scrollIntoView({block:'center'});
});
$('form').onsubmit=e=>{
 e.preventDefault();
 const data=[...document.querySelectorAll('form label')].map(l=>l.firstChild.data+': '+l.control.value.trim()).join('\n\n');
 const a=document.createElement('a');a.download='Definex-brief.txt';
 a.href=URL.createObjectURL(new Blob([data],{type:'text/plain'}));a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),5000);$('output').textContent='Download requested. Nothing was sent.';
};
function start(T){
 const host=$('#stage'),canvas=document.createElement('canvas');
 const context=canvas.getContext('webgl2',{antialias:true});
 if(!context||!T.WebGLRenderer)return;
 const renderer=new T.WebGLRenderer({canvas,context,antialias:true});
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,3,-3,.1,60);
 scene.background=new T.Color(0xe6e4e0);camera.position.z=12;
 const paint=new T.ShaderMaterial({
 uniforms:{ink:{value:new T.Vector3(1,.045,.018)}},
 vertexShader:`varying vec3 v;
 varying vec3 pos;
 void main(){
 v=normalMatrix*normal;pos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`varying vec3 v;varying vec3 pos;uniform vec3 ink;
 void main(){
 vec3 n=normalize(v);
 vec3 ray=reflect(vec3(0.,0.,-1.),n);
 float a=ray.y+.11*sin(6.*ray.x+2.*ray.z)+.08*cos(7.*ray.z);
 float strip=smoothstep(.36,.39,a)*(1.-smoothstep(.52,.56,a));
 float rim=pow(1.-abs(n.z),2.);
 float shine=pow(max(0.,dot(ray,normalize(vec3(-.4,.38,.8)))),24.);
 float band=smoothstep(.64,.7,abs(ray.x))*smoothstep(.3,.4,ray.z);
 vec3 color=ink*(.34+.53*ray.z+.2*sin(4.*a))+.055;
 color=mix(color,vec3(.91,.89,.88),clamp(strip+.82*rim+.86*band+.4*smoothstep(.64,.81,a),0.,1.));
 color+=shine+vec3(.54)*smoothstep(.95,.97,-a);
 color*=.64+.36*smoothstep(.12,.9,length(pos.xy));
 gl_FragColor=vec4(color,1.);
 }`
 });
 const geo=new T.TorusGeometry(1.14,.53,64,150);
 const positions=geo.attributes.position;
 for(let i=0;i<positions.count;i++){
  let x=positions.getX(i),y=positions.getY(i),z=positions.getZ(i),a=Math.atan2(y,x);
  const warp=1+.09*Math.sin(3*a)+.042*Math.cos(5*a);
  positions.setXYZ(i,x*warp+.07*Math.cos(y*4),y*warp+.08*Math.sin(4*x),z+.24*Math.sin(3*a)+.08*Math.cos(5*x));
 }
 geo.computeVertexNormals();
 const rings=[-1,0,1].map(x=>{const ring=new T.Mesh(geo,paint);scene.add(ring);ring.position.x=x*3.33;return ring});
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let stopped=motion.matches,visible=true,angle=0,drag=null,time=0,last=0,frame=0;
 function size(w,h,dpr){
  renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);
  const d=Math.max(1.53,4.73*h/w);
  camera.left=-d*w/h;camera.right=d*w/h;camera.top=d;camera.bottom=-d;
  camera.updateProjectionMatrix()
 }
 function draw(){
  rings.forEach((r,i)=>{
   const t=time+i*2.3+angle;
   r.rotation.set(.49*Math.sin(t)+index*.23,.4*Math.cos(t)+angle,.42*t);
  });
  renderer.render(scene,camera)
 }
 function tick(t){
  frame=0;if(!visible)return;
  if(!stopped&&!drag)time+=Math.min(55,t-last)*.00047;
  last=t;draw();if(!stopped&&!drag)schedule()
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(tick)}
 function resize(){size(host.clientWidth,host.clientHeight,Math.min(devicePixelRatio,2,3200/host.clientWidth));schedule()}
 applyLook=()=>{
  paint.uniforms.ink.value.set(...[[1,.045,.018],[.04,.25,1],[.65,.69,.73]][index]);
  schedule()
 };
 window.renderPoster=()=>{try{size(3840,2160,1);draw();return canvas.toDataURL('image/jpeg',.97)}finally{resize()}};
 resize();draw();host.append(canvas);$('#stage img').style.display='none';
 canvas.tabIndex=0;canvas.setAttribute('aria-label','Drag or use arrow keys to turn the sculpture');
 canvas.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;drag=[e.pointerId,e.clientX,angle];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag&&e.pointerId===drag[0]){angle=drag[2]+(e.clientX-drag[1])*.012;schedule()}};
 canvas.onlostpointercapture=()=>{drag=null;schedule()};
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowRight'?.26:-.26;schedule()}};
 $('#controls').hidden=false;
 function sync(){ $('#pause').textContent=stopped?'Play':'Pause';schedule() }
 $('#pause').onclick=()=>{stopped=!stopped;sync()};
 $('#prev').onclick=()=>selectLook(index-1);$('#next').onclick=()=>selectLook(index+1);
 motion.onchange=()=>{stopped=motion.matches;sync()};sync();
 new ResizeObserver(resize).observe(host);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(host);
}
start(window.exports);

