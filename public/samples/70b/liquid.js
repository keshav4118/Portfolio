(()=>{
const T=window.exports,stage=document.querySelector('#stage'),pause=document.querySelector('#pause')
if(!T.WebGLRenderer||!document.createElement('canvas').getContext('webgl2'))return
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
const scene=new T.Scene(),camera=new T.OrthographicCamera(-5.33,5.33,3,-3,.1,40)
camera.position.z=12
const liquid=new T.Group()
scene.add(liquid)
const time={value:0}
const surface=new T.ShaderMaterial({
 side:T.DoubleSide,uniforms:{uTime:time},
 vertexShader:`
 varying vec3 vPoint;
 uniform float uTime;
 void main(){
 vec3 p=position;
 float t=uTime;
 p.x+=.064*sin(3.*p.y+t*1.3)+.035*sin(5.*p.z-2.*t+p.y);
 p.z+=.068*sin(3.7*p.x+2.3*p.y-t*1.6)+.033*cos(5.*p.y+1.9*t);
 p.y+=.045*sin(2.7*p.x+1.6*t+2.*p.z);
 vec4 mv=modelViewMatrix*vec4(p,1.);
 vPoint=mv.xyz;
 gl_Position=projectionMatrix*mv;
 }`,
 fragmentShader:`
 varying vec3 vPoint;
 uniform float uTime;
 void main(){
 vec3 n=normalize(cross(dFdx(vPoint),dFdy(vPoint)));
 vec3 r=reflect(vec3(0.,0.,-1.),n);
 float rim=pow(1.-abs(n.z),2.6);
 float gleam=exp(-pow(abs(r.y-.55+.22*r.x)*7.,2.));
 float glint=exp(-pow(abs(r.x+.74-.1*r.y)*22.,2.));
 float broad=smoothstep(.12,.96,r.y+.22*r.z-.46*r.x);
 vec3 color=mix(vec3(.001,.023,.012),vec3(.015,.46,.145),clamp(.56-.63*r.x+.3*n.y,0.,1.));
 color+=broad*vec3(.38,.46,.38)+gleam*vec3(.17,.29,.22)+.58*glint*max(0.,n.y+.3);
 if(!gl_FrontFacing){
 color=mix(vec3(.002,.007,.005),vec3(.01,.43,.115),smoothstep(.26,1.63,vPoint.x)*(.65+.35*n.z));
 }
 color+=vec3(.34,.6,.47)*rim;
 gl_FragColor=vec4(color,1.);
 }`
})
// Continuous curves sweep from the central notch over each shoulder to the back of the hood.
function profile(fn){
 const pos=[],idx=[],u=240,v=80
 for(let j=0;j<=v;j++)for(let i=0;i<=u;i++){
  pos.push(...fn(i/u*Math.PI*2,j/v))
  const k=j*(u+1)+i
  if(j&&i)idx.push(k-u-2,k-u-1,k,k-u-2,k,k-1)
 }
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geom.setIndex(idx)
 liquid.add(new T.Mesh(geom,surface))
}
function hood(a,t){
 const c=Math.cos(a),s=Math.sin(a),front=Math.max(0,c)
 const y=1.78-.95*(1+c)-1.32*Math.pow(front,12)
 const radius=1.32+.33*t-.19*Math.sin(Math.PI*t)+.07*Math.sin(a*3)*t
 return [s*radius,-1.85+(y+1.85)*t,1.16*c+.21*(1-t)+.14*Math.cos(4*a)*(1-t)]
}
profile(hood)
profile((a,t)=>{
 const r=3.75-2.85*Math.pow(t,3.6)
 return [Math.sin(a)*r,-4.1+2.69*t,Math.cos(a)*(1.86-.37*t)+.08]
})
const light=new T.HemisphereLight(0xffffff,0x387653,2.1)
scene.add(light)
for(const [x,y,z,v] of [[-4,6,4,3.6],[3,3,-3,2],[4,-3,1,1]]){
 const l=new T.DirectionalLight(0xffffff,v);l.position.set(x,y,z);scene.add(l)
}
const chrome=new T.MeshStandardMaterial({color:0x7bc89c,metalness:.44,roughness:.17})
function tube(points,width,mat){
 const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
 liquid.add(new T.Mesh(new T.TubeGeometry(curve,180,width,10,false),mat))
}
tube(Array.from({length:121},(_,i)=>hood(i*Math.PI/60,1)),.016,surface)
for(const side of [-1,1]){
 const x=side*.19
 tube([[x,-1.57,1.64],[x*1.05,-1.84,1.72],[x*1.12,-2.48,1.92],[x*.98,-3.7,2.05]],.029,chrome)
}
const drops=[]
for(const [x,y,z,r] of [[-.9,-1.82,1.77,.18],[-.4,-2.06,1.9,.12],[.44,-1.84,1.79,.1],[1.29,-2,1.7,.14],[-1.25,-1.94,1.78,.05]]){
 const blob=new T.Mesh(new T.SphereGeometry(1,48,32),surface)
 blob.position.set(x,y,z);blob.scale.set(1.4*r,r,r);liquid.add(blob);drops.push([blob,x,y])
}
const bg=new T.Mesh(new T.PlaneGeometry(50,50),new T.ShaderMaterial({vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',uniforms:{height:{value:1}},fragmentShader:'uniform float height;void main(){float v=gl_FragCoord.y/height; gl_FragColor=vec4(mix(vec3(.872,.975,.804),vec3(.953,.952,.953),smoothstep(0.,.94,v)),1.);}'}))
bg.position.z=-6;scene.add(bg)
let yaw=0,pitch=0,drag,visible=true,frame,last=0
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let frozen=reduce.matches
function render(){
 liquid.rotation.set(pitch,yaw+.045*Math.sin(time.value*.67),0)
 drops.forEach(([b,x,y],i)=>{b.position.x=x+.065*Math.sin(time.value+i);b.position.y=y+.09*Math.cos(time.value*.86+i)})
 bg.material.uniforms.height.value=renderer.domElement.height
 renderer.render(scene,camera)
}
function size(){
 const w=stage.clientWidth,h=stage.clientHeight,aspect=w/h,d=aspect<1?3.1:3
 camera.left=-Math.max(2.55,d*aspect);camera.right=-camera.left
 camera.top=camera.right/aspect;camera.bottom=-camera.top
 camera.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,2,2048/w));renderer.setSize(w,h,false)
 render()
}
function animate(t){
 frame=null
 if(!visible)return
 if(!frozen&&!drag)time.value+=Math.min(50,t-last)*.001
 last=t;render()
 if(!frozen&&!drag)wake()
}
function wake(){if(!frame)frame=requestAnimationFrame(animate)}
window.renderPoster=()=>{
 const saved=[time.value,yaw,pitch]
 time.value=yaw=pitch=0
 camera.left=-16/3;camera.right=16/3;camera.top=3;camera.bottom=-3;camera.updateProjectionMatrix()
 renderer.setPixelRatio(1);renderer.setSize(3840,2160,false)
 try{render();return renderer.domElement.toDataURL('image/jpeg',.98)}
 finally{[time.value,yaw,pitch]=saved;size()}
}
size();stage.append(renderer.domElement)
new ResizeObserver(size).observe(stage)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(stage)
function sync(){pause.textContent=frozen?'Play motion':'Pause motion';wake()}
pause.hidden=false;pause.onclick=()=>{frozen=!frozen;sync()}
reduce.onchange=()=>{frozen=reduce.matches;sync()}
stage.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch];stage.setPointerCapture(e.pointerId)}
stage.onpointermove=e=>{if(!drag)return;yaw=drag[2]+(e.clientX-drag[0])*.009;pitch=Math.max(-.4,Math.min(.4,drag[3]+(e.clientY-drag[1])*.005));wake()}
stage.onlostpointercapture=()=>{drag=null;wake()}
stage.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();yaw+=e.key==='ArrowLeft'?-.2:.2;wake()}}
sync()
})()
