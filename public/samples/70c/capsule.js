// Orthographic particle study. A deterministic volume keeps all captures aligned.
function createCapsule(T,container) {
 const gl=new T.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true})
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-10,10,5.625,-5.625,.1,100)
 camera.position.z=36
 const background=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  depthWrite:false,depthTest:false,
  vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 st;
  void main(){
   vec2 v=st-vec2(.43,.73);
   vec3 c=mix(vec3(.79,.8,.81),vec3(.42,.77,.79),exp(-dot(v,v)*5.));
   v=(st-vec2(.48,-.055))*vec2(5.3,2.5);
   c=mix(c,vec3(.08,.31,.35),.85*exp(-dot(v,v)));
   v=(st-vec2(.18,.33))*vec2(4.2,4.);
   c=mix(c,vec3(.25,.6,.65),.48*exp(-dot(v,v)));
   c+=.015*(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.54)-.5);
   gl_FragColor=vec4(c,1.);
  }`
 }))
 background.renderOrder=-2;background.frustumCulled=false;scene.add(background)
 const group=new T.Group();scene.add(group)
 const uniforms={clock:{value:0},scatter:{value:0},size:{value:1}}
 const material=new T.ShaderMaterial({
  uniforms,
  vertexShader:`uniform float clock,scatter,size;
  varying vec3 n; varying float tone; varying float depth;
  void main(){
   vec3 center=instanceMatrix[3].xyz;
   float seed=instanceColor.r;
   float phase=clock*(.48+seed*.65)+seed*180.;
   center+=vec3(.045*cos(phase),.033*sin(phase),.04*sin(phase*2.));
   center+=scatter*vec3(1.7*sin(seed*51.),4.*sin(seed*73.),1.8*cos(seed*51.));
   vec3 pos=center+mat3(instanceMatrix)*position*size;
   n=normalMatrix*mat3(instanceMatrix)*normal;
   tone=seed;
   depth=pos.z;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
  }`,
  fragmentShader:`varying vec3 n;varying float tone;varying float depth;
  void main(){
   vec3 normal=normalize(n);
   vec3 light=normalize(vec3(-.35,.74,.55));
   float diffuse=.24+.85*max(0.,dot(normal,light));
   float spec=pow(max(0.,dot(normal,normalize(light+vec3(0.,0.,1.)))),18.);
   float rim=pow(1.-max(0.,normal.z),3.);
   vec3 base=mix(vec3(.012,.37,.42),vec3(.3,.82,.83),smoothstep(.12,.85,tone));
   if(tone>.70)base=vec3(.95,1.,1.);
   vec3 c=base*diffuse+vec3(.88,.98,1.)*(spec*.94+rim*.18);
   gl_FragColor=vec4(c*clamp(.83+.16*depth,.4,1.1),1.);
  }`
 })
 const count=7900
 const cloud=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),material,count)
 let seed=29
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const object=new T.Object3D()
 for(let i=0;i<count;i++){
  let x,y,z
  do{x=(random()-.5)*16.55;y=(random()-.5)*3.45;z=(random()-.5)*3.45}
  while(Math.max(0,Math.abs(x)-6.55)**2+y*y+z*z>2.92)
  object.position.set(x,y,z)
  const r=.065+random()**1.7*.115
  object.scale.set(r,r*(.83+random()*.4),r)
  object.rotation.set(random()*6,random()*6,random()*6);object.updateMatrix()
  cloud.setMatrixAt(i,object.matrix)
  cloud.setColorAt(i,new T.Color(random(),0,0))
 }
 cloud.frustumCulled=false;group.add(cloud)
 const shell=new T.Mesh(new T.CapsuleGeometry(1.89,13.1,24,80),new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:'varying vec3 N;void main(){N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 N;
  void main(){
   vec3 n=normalize(N);
   float rim=pow(1.-max(0.,n.z),2.);
   float strip=exp(-pow(abs(n.y-.84)*35.,2.));
   gl_FragColor=vec4(mix(vec3(.55,.9,.92),vec3(1.),strip),.025+rim*.8+strip*.5);
  }`
 }))
 shell.rotation.z=Math.PI/2;group.add(shell)
 const state={roll:0,yaw:0,time:0,mode:0,scale:1,spread:0}
 function draw(w,h,poster=false){
  const half=10*h/w
  camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix()
  const mode=poster?0:state.mode
  const pulse=poster?0:Math.sin(state.time*.48)
  group.position.set(mode?0:1.02,mode?0:.4+pulse*.06,0)
  group.rotation.set(poster?0:state.roll+.11*state.time,poster?0:state.yaw+(mode===3?.88:0),mode===2?-.24:mode===3?.18:pulse*.025)
  group.scale.setScalar(mode?state.scale*(mode===2?1.7:mode===3?.88:1):1)
  uniforms.clock.value=poster?0:state.time
  uniforms.scatter.value=mode?state.spread:0
  shell.visible=!mode||state.spread<.09
  gl.render(scene,camera)
 }
 function resize(){
  const w=container.clientWidth,h=container.clientHeight
  gl.setPixelRatio(Math.min(1.7,devicePixelRatio))
  gl.setSize(w,h,false)
  draw(w,h)
 }
 gl.domElement.setAttribute('aria-hidden','true')
 container.append(gl.domElement)
 resize()
 new ResizeObserver(resize).observe(container)
 window.renderPoster=()=>{
  try{
   gl.setPixelRatio(1);gl.setSize(3840,2160,false)
   draw(3840,2160,true)
   return gl.domElement.toDataURL('image/jpeg',.96)
  }finally{resize()}
 }
 return {state,render:()=>draw(container.clientWidth,container.clientHeight)}
}
