import * as T from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {makeChip} from './slide.js';
const V=T.Vector3;
export function viewer(canvas){
 const gl=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true,alpha:false});
 gl.setPixelRatio(Math.min(devicePixelRatio||1,2));gl.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(19,1,.2,1200);
 const orbit=new OrbitControls(cam,canvas);orbit.enableDamping=true;orbit.dampingFactor=.145;orbit.maxPolarAngle=1.53;orbit.minDistance=13;orbit.maxDistance=720;orbit.zoomSpeed=1.2;orbit.panSpeed=.76;
 const clock={value:1.9};
 let model,id,w=1,h=1,explode=0,anim=null,last=0,preset='angled',focus=-1,shiftY=0,layerState={};
 const bg=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:`varying vec2 tc;void main(){tc=uv;gl_Position=vec4(position.xy,1.,1.);}`,
 fragmentShader:`varying vec2 tc;
 void main(){vec2 p=(tc-.5)*vec2(1.,.92);
 float g=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
 float halo=exp(-5.*dot(p-vec2(-.06,.07),p-vec2(-.06,.07)));
 float band=exp(-15.*pow(abs(p.y-.27*p.x+.12),2.)-4.*p.x*p.x);
 vec3 color=vec3(.025,.044,.077)+vec3(.042,.095,.158)*halo+vec3(.018,.050,.065)*band;
 gl_FragColor=vec4(color+g*.011,1.);}`}));
 bg.renderOrder=-100;bg.frustumCulled=false;scene.add(bg);
 const shadow=new T.Mesh(new T.PlaneGeometry(138,79).rotateX(-Math.PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,
 vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 p;void main(){vec2 q=abs(p.xz)-vec2(33.,9.);float d=length(max(q,0.))+min(max(q.x,q.y),0.)-2.;
 float shade=.64*(1.-smoothstep(-5.,9.,d))+.19*(1.-smoothstep(-2.,17.,d));
 float light=.24*exp(-.21*abs(d))*smoothstep(1.,11.,p.z);
 gl_FragColor=vec4(vec3(.002,.009,.024)+vec3(.12,.64,.84)*light,shade);}`}));
 shadow.renderOrder=-2;scene.add(shadow);
 let angle=new V(-.56,1.00,1.02).normalize();
 function targetOf(j,e=explode){
  if(j<0)return new V(preset==="angled"?-1.65:0,e*1.45-(preset==="angled"?4.25:0),0);
  let pin=model.pins[j];return pin.pos.clone().add(new V(0,model.levels[pin.layer]*e,0));
 }
 function pose(mode,j,e){
   let dir=mode==='top'?new V(0,1,.0001).normalize():mode==='edge'?new V(-.14,.245,1).normalize():angle.clone();
   if(j>=0&&mode!=='top'){dir=new V(-.31,.93,1).normalize();if(model.pins[j].layer==='dome')dir.set(-.63,.48,1).normalize()}
   const aim=targetOf(j,e);
   let spanX=j<0?89:27,spanY=j<0?(mode==='top'?32:mode==='edge'?16:50)+e*17:18;
   if(h<570&&j<0&&mode==='angled')spanY+=4.3;
   if(h<481&&j<0&&mode==='angled')spanY+=4.8;
   let d= Math.max(spanY,spanX/cam.aspect)/(2*Math.tan(cam.fov*Math.PI/360));
   return {pos:aim.clone().addScaledVector(dir,d),aim,e}
 }
 function go(mode='angled',j=-1,e=explode,quick=false){
   preset=mode;focus=j;
   let to=pose(mode,j,e);
   orbit.update();orbit.enabled=true;
   if(quick){anim=null;cam.position.copy(to.pos);orbit.target.copy(to.aim);explode=e;orbit.update();render()}
   else anim={from:{pos:cam.position.clone(),aim:orbit.target.clone(),e:explode},to,start:performance.now()};
 }
 orbit.addEventListener('start',()=>{if(anim){explode=anim.to.e;anim=null}});
 function change(index){
   if(model){scene.remove(model.root);model.free()}
   id=index;model=makeChip(index,clock);scene.add(model.root);layerState={};
   go('angled',-1,0,true)
 }
 function size(W,H,fit=true){
   w=W;h=H;gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
   if(model&&fit)go(preset,focus,anim?anim.to.e:explode,true)
 }
 function render(){
  shadow.position.set(.8,-2.54-7.9*explode,1.45);model.explode(explode);model.tick(clock.value);
  gl.render(scene,cam)
 }
 function frame(delta){
  if(anim){
   const u=Math.min(1,(performance.now()-anim.start)/620),f=u*u*(3-2*u);
   const {from,to}=anim;
   cam.position.lerpVectors(from.pos,to.pos,f);orbit.target.lerpVectors(from.aim,to.aim,f);explode=from.e+(to.e-from.e)*f;
   if(u===1)anim=null
  }
  clock.value+=delta;orbit.update();render();
 }
 function coords(){
  return model.pins.map((p,j)=>{const a=targetOf(j).project(cam);return [(a.x*.5+.5)*w,(.5-.5*a.y)*h,a.z<1&&a.z>-1&&model.groups[p.layer].visible]})
 }
 function pick(x,y){
  let ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(x*2/w-1,1-y*2/h),cam);
  let hits=ray.intersectObjects(Object.values(model.groups).filter(g=>g.visible&&!['base','wafer','cover'].includes(g.name)),true);
  if(!hits.length)return -1;
  const hit=hits[0],g=hit.object.parent.name,{x:X,z:Z}=hit.point;
  if(id===0){if(g==='ports'||Math.abs(X)>27)return 3;return X < -12.5?0:X>12.5?2:1}
  if(id===1){
   if(X>19)return 3;
   if(Math.abs(X)>9.2)return 0;
   const across=Math.abs(Z-7.45*Math.round(Z/7.45));
   return across<.95?1:across<1.53?2:0
  }
  if(id===2)return X<-27?0:X<-10?1:X<12?2:3;
  if(id===3)return X<-10?0:X<1.6?1:X<8?2:3;
  if(id===4)return g==='dome'?1:X<-11.28?0:X<-4.75?1:X<25.5?2:3;
  if(id===5){
   if(g==='film')return 1;
   if(g==='upper')return 0;
   if(Math.abs(X)<9.05&&Math.abs(Z)<1.56)return 1;
   if(Math.abs(X)<10||Math.abs(Z)>7.5)return 2;
   return Z<0?0:3
  }
  if(id===6)return X<-17?0:Math.abs(X)<2.15?1:X<18?2:3;
  let idx=-1,min=15;
  for(let [k,p] of model.pins.entries()){
   let v=targetOf(k);let d=hits[0].point.distanceTo(v);if(d<min){min=d;idx=k}
  }
  return idx
 }
 function image(width=2560,height=Math.round(width/cam.aspect)){
   let pr=gl.getPixelRatio(),aspect=cam.aspect;gl.setPixelRatio(1);gl.setSize(width,height,false);cam.aspect=width/height;cam.updateProjectionMatrix();render();
   let data=canvas.toDataURL('image/png');gl.setPixelRatio(pr);gl.setSize(w,h,false);cam.aspect=aspect;cam.updateProjectionMatrix();render();return data
 }
 function show(layer,visible){for(let id of layer.split(','))model.groups[id].visible=visible}
 return {frame,coords,change,go,size,pick,image,show,cam,orbit,clock,
 zoom(n){if(anim){explode=anim.to.e;anim=null}cam.position.sub(orbit.target).multiplyScalar(n).add(orbit.target);orbit.update()},
 get exploding(){return anim?anim.to.e:explode},get chip(){return model},get angle(){return preset}}
}
