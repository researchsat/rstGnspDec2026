import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {optics} from './optics.js';
import {chips} from './catalog.js';
const V=T.Vector3, pi=Math.PI;
function outline(w,h,r){
 let x=w/2,z=h/2;r=Math.min(r,x*.99,z*.99);
 const s=new T.Shape();
 s.moveTo(x-r,-z);s.absarc(x-r,-z+r,r,-pi/2,0);s.absarc(x-r,z-r,r,0,pi/2);s.absarc(-x+r,z-r,r,pi/2,pi);s.absarc(-x+r,-z+r,r,pi,pi*1.5);s.closePath();return s;
}
function block(w,d,h,r,b=.04,holes=[]){
 b=Math.min(b,w*.12,d*.12,h*.33);const s=outline(w-2*b,d-2*b,Math.max(.015,r-b));
 holes.forEach(([x,z,r])=>{let path=new T.Path();path.absarc(x,-z,r,0,2*pi,true);s.holes.push(path)});
 let geo=new T.ExtrudeGeometry(s,{depth:h-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:8});geo.rotateX(-pi/2);geo.translate(0,b-h/2,0);return geo;
}
function lettering(chip){
 const can=document.createElement('canvas');can.width=3072;can.height=1024;
 let c=can.getContext('2d');c.scale(3072/75,3072/75);c.translate(37.5,12.5);c.strokeStyle='#d7f4ff';c.fillStyle='#e1f7ff';c.lineWidth=.035;
 c.font='bold 0.89px Arial'; c.fillText('RESEARCHSAT',-33,-10.65);
 c.font='0.87px Arial';c.fillText(('CV-'+chip.id).toUpperCase(),23.1,-10.65);
 c.font='.66px monospace';c.fillText('CELLVOYAGE     /     '+('0'+(chips.indexOf(chip)+1)),-33,11.46);c.fillText('75 × 25   MM',24.4,11.46);
 for(let i=-18;i<=18;i++){let h=(i%5===0?.69:.31);for(let j of [-1,1]){c.beginPath();c.moveTo(i,11.52*j);c.lineTo(i,(11.52-h)*j);c.stroke()}}
 for(let x of [-35.45,35.45])for(let z of [-10.83,10.83]){c.beginPath();c.arc(x,z,.41,0,2*pi);c.moveTo(x-.7,z);c.lineTo(x+.7,z);c.moveTo(x,z-.7);c.lineTo(x,z+.7);c.stroke()}
 for(let x of [-35.45,35.45])for(let i=-6;i<=6;i++){c.beginPath();c.moveTo(x,i*1.25);c.lineTo(x+Math.sign(x)*(i%3==0?-.61:-.32),i*1.25);c.stroke()}
 let tx=new T.CanvasTexture(can);tx.anisotropy=8;tx.colorSpace=T.SRGBColorSpace;
 return new T.MeshBasicMaterial({map:tx,transparent:true,opacity:.84,depthWrite:false});
}
export function makeChip(i,clock){
 const chip=chips[i],root=new T.Group(),groups={},batches=new Map(),m=optics(clock),anim=[],paths=[],holes=[],pins=[],zs=[-7.45,0,7.45];
 const count={};let seed=2377+i;
 const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(const id of ['base','wafer','core','film','upper','cover','ports','dome']){const g=new T.Group();g.name=id;groups[id]=g;root.add(g)}
 const steel=m(3,0xc4d7e5),bright=m(3,0xecfcff),dark=m(7,0x0a1422),seal=m(7,0x142436),copper=m(3,0xffac65),
 edge=m(4,0x7bcbdc,.75),pale=m(4,0xa9e6ee,.91),etch=m(4,0x5991a8,.45),shade=m(7,0x051933,.76),
 aqua=0x04bcff,mint=0x07e8c6,amber=0xff9846,pink=0xff82b4,lav=0xb090ff;
 const wet=(c,alpha=.87)=>m(5,c,alpha);
 function mesh(layer,geo,mat,order,x=0,y=0,z=0,live=false){
  if(live){let a=new T.Mesh(geo,mat);a.position.set(x,y,z);a.renderOrder=order;groups[layer].add(a);return a}
  geo.translate(x,y,z);
  let id=layer+':'+order+':'+mat.uuid;
  if(!batches.has(id))batches.set(id,{layer,order,mat,list:[]});batches.get(id).list.push(geo);
 }
 const disk=(l,x,y,z,r,h,mat,k,seg=40)=>mesh(l,new T.CylinderGeometry(r,r,h,seg),mat,k,x,y,z);
 const tor=(l,x,y,z,r,w,mat,k,seg=48)=>mesh(l,new T.TorusGeometry(r,w,8,seg).rotateX(pi/2),mat,k,x,y,z);
 function orb(layer,x,y,z,r,col,k,scaleY=1,n=12){
   mesh(layer,new T.SphereGeometry(r,n,Math.ceil(n*.67)).scale(1,scaleY,1),col,k,x,y,z)
 }
 function rect(l,x,y,z,len,wid,h,r,mat,k){mesh(l,block(len,wid,h,r,.055),mat,k,x,y,z)}
 function line(pts){return new T.CatmullRomCurve3(pts.map(([x,z])=>new V(x,0,z)),false,'centripetal')}
 function tube(l,path,y,r,mat,k,flat=.7){
   const geo=new T.TubeGeometry(path,Math.max(18,path.points.length*7),r,12,false);geo.scale(1,flat,1);mesh(l,geo,mat,k,0,y,0)
 }
 function track(pts,rad=.39,col=aqua,l='core',y=.06,flow=true,rate=1){
   let path=line(pts),rank=l==='upper'?18:7;
   tube(l,path,y-.32,rad+.43,m(4,col,.17),rank,.51);
   tube(l,path,y-.17,rad+.27,shade,rank,.41);
   tube(l,path,y-.09,rad+.12,edge,rank+1,.42);
   tube(l,path,y,rad,wet(col,.96),rank+2,.58);
   tube(l,path,y+rad*.37,rad*.31,wet(col,.7),rank+3,.48);
   if(flow) trace(pts,y+rad*.61+.02,Math.min(.138,rad*.49),rate,l);
 }
 function trace(pts,y,size,rate=1,l='core',mode=0){
  let path=line(pts),len=path.getLength(),n=Math.max(2,Math.floor(len/3.2));
  paths.push({path,y,size,rate,len,n,l,mode,offset:rnd()})
 }
 function port(x,z,col=aqua,scale=1){
   const s=scale,l='ports',y=1.53;
   holes.push([x,z,.77*s]);
   const upperPort=i===5&&col===aqua, mount=upperPort?'upper':'core',yy=upperPort?.39:0,level=upperPort?20:13;
   disk(mount,x,.06+yy,z,1.09*s,.68,shade,level);tor(mount,x,.37+yy,z,.91*s,.123*s,edge,level+1);
   disk(mount,x,.58+yy,z,.57*s,.83,wet(col),level+2);
   disk(mount,x,.25+yy,z,.71*s,.57,edge,level+1);
   disk(l,x,y-1,z,.65*s,1.12,steel,27);
   disk(l,x,y-.6,z,.86*s,1.08,seal,28);disk(l,x,y+.04,z,1.75*s,.15,seal,29);
   tor(l,x,y+.12,z,1.58*s,.105*s,steel,30);
   disk(l,x,y+.35*s,z,1.45*s,.52*s,steel,31,12);
   tor(l,x,y+.64*s,z,1.3*s,.11*s,bright,32);
   tor(l,x,y+.69*s,z,1.13*s,.088*s,wet(col,1),32);
   disk(l,x,y+.96*s,z,1.02*s,.72*s,steel,33);
   tor(l,x,y+1.08*s,z,1.015*s,.046*s,dark,34);
   tor(l,x,y+1.32*s,z,.95*s,.1*s,bright,35);
   disk(l,x,y+1.33*s,z,.81*s,.075*s,dark,36);
   tor(l,x,y+1.38*s,z,.67*s,.052*s,steel,37);
   disk(l,x,y+1.38*s,z,.49*s,.021*s,wet(col,.67),38);
 }
 function bed(x,z,L,W,col,r=.7){
   rect('core',x,-.38,z,L+.38,W+.38,.16,r+.2,pale,5);
   rect('core',x,-.29,z,L+.15,W+.15,.14,r+.1,shade,6);
   rect('core',x,-.15,z,L,W,.22,r,wet(col,.52),7)
 }
 function serp(x1,x2,z,amp,turns){
  let pts=[[x1,z]],step=(x2-x1)/(turns*2+1);
  for(let j=0;j<turns;j++){
   let k=x1+step*(1+j*2),v=j%2?-1:1;
   pts.push([k,z+amp*v*.76],[k+.28*step,z+amp*v],[k+.72*step,z+amp*v],[k+step,z+amp*v*.76]);
  }pts.push([x2,z]);return pts;
 }
 function edgeRim(y,l,k,a,b){
  const pts=outline(74.65,24.65,1.20).getPoints(10).map(p=>new V(p.x,y,-p.y));
  let geo=new T.BufferGeometry().setFromPoints(pts),o=new T.LineLoop(geo,new T.LineBasicMaterial({color:a,opacity:b,transparent:true,depthWrite:false}));o.renderOrder=k;groups[l].add(o)
 }
 // Glass, tracks, and cover are separable. All dimensions here are in display mm.
 mesh('base',block(75,25,1.7,1.6,.26),m(0,0x215876,.82),1,0,-1.49,0);
 edgeRim(-2.15,'base',2,0x85eaff,.88);edgeRim(-.77,'base',2,0xb1eeff,.58);
 mesh('wafer',block(74.94,24.94,1.31,1.56,.16),m(1,0x24658a,.15),3,0,.04,0);
 edgeRim(.58,'wafer',4,0xb3ffff,.62);
 if(i===0)zs.forEach((z,row)=>{
  bed(0,z,25,6,0x0aaee0,.64);
  for(const sign of [-1,1]){
   let vec=a=>sign<0?a:a.reverse();
   track(vec([[32.5*sign,z],[25*sign,z],[21*sign,z]]),.41);
   for(const side of [-1,1]){
    track(vec([[21*sign,z],[19.8*sign,z+side*.2],[17*sign,z+side*1.32],[16.7*sign,z+side*1.32]]),.29);
    for(const end of [-1,1]){let dz=side*(1.32+end*.75);
     track(vec([[16.7*sign,z+side*1.32],[15.6*sign,z+side*1.32],[13.8*sign,z+dz],[12.25*sign,z+dz]]),.235);
    }
   }
   port(sign*32.5,z)
  }
  for(let j=0;j<6;j++)for(let q=0;q<29;q++){
    let x=-11.8+.82*q+(j%2)*.32,d=z-2.28+j*.91+(rnd()-.5)*.24;
    orb('core',x,-.005,d,.29+rnd()*.094,m(6,q%3?0xf7ae5c:0xffcc79,.9),10,.32,8);
    orb('core',x,.10,d,.124,m(6,0xffe7b3),11,.5,6);
  }
  for(const b of [-2.07,-.57,.57,2.07]){
   trace([[-12.35,z+b],[-8,z+b*1.07],[8,z+b*1.07],[12.35,z+b]],.32,.134,.64)
  }
 });
 if(i===1)zs.forEach((z,row)=>{
   bed(0,z,18,6,0x148dba,.8);
   for(const sign of [-1,1]){
    const order=a=>sign<0?a:a.reverse();
    track(order([[32.5*sign,z],[27*sign,z],[23*sign,z],[19*sign,z]]),.48);
    for(let d of [-1,1]){
     track(order([[19*sign,z],[17.3*sign,z+d*.23],[14*sign,z+1.86*d],[12.4*sign,z+2.13*d],[8.84*sign,z+2.13*d]]),.43);
    }port(32.5*sign,z)
   }
   rect('core',0,.045,z,18,2.24,.43,.4,m(5,0x5c78e4,.54),10);
   for(let d of [-1,1]){
    let mid=z+d*2.13;
    track([[-8.92,mid],[0,mid],[8.92,mid]],.71,0x00cff6,'core',.02,true,.7);
    for(let q=0;q<49;q++){
     let x=-8.62+q*.36;
     disk('core',x,.15,z+1.2*d,.109,.87,pale,12,10);
     disk('core',x,.593,z+1.2*d,.082,.025,bright,13,10)
    }
   }
   for(let j=0;j<7;j++){
    let x=(j-3)*2.42;
    tor('core',x,.26,z,.85,.071,edge,11,28);disk('core',x,.22,z,.79,.09,shade,11,24);
    orb('core',x,.39,z,.564,m(6,0xff913e),12,.86,20);
    for(let n=0;n<30;n++){
     let b=1-2*(n+.5)/30, a=n*2.4+row+j*.43,rr=.51*Math.sqrt(1-b*b);
     orb('core',x+rr*Math.cos(a),.38+b*.43,z+rr*Math.sin(a),.15+.08*rnd(),m(6,n%3===0?0xffcc61:0xff8936),13,1,8);
    }
   }
 });
 if(i===2)zs.forEach(z=>{
  port(-30,z,amber);port(32.5,z);
  disk('core',-30,-.02,z,3.01,.48,wet(amber),9);tor('core',-30,.24,z,3.01,.14,pale,10);tor('core',-30,.26,z,2.77,.055,copper,11);
  const loop=serp(-26.95,-12.9,z,2.28,5);track(loop,.288,amber,'core',.1,true,.92);
  track([[-12.96,z],[-11.3,z],[-9.4,z]],.153,amber);
  for(let d of [-1,1])rect('core',-12,.075,z+.46*d,1.46,.42,.58,.2,bright,11);
  for(let [extra,mat,y,k] of [[.22,pale,-.2,5],[.1,shade,-.08,6],[0,m(9,0x0ebdd6,.93),.08,7]]){
    const s=new T.Shape();s.absellipse(0,0,11+extra,3.4+extra,0,pi*2,false,0);
    const geo=new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false,curveSegments:60}).rotateX(-pi/2);
    mesh('core',geo,mat,k,1,y,z)
  }
  for(let j of [-1,-.48,0,.48,1])trace([[-9.65,z],[-5,z+j*2.2],[1,z+j*2.73],[7,z+j*2.2],[11.65,z]],.32,.115,1.01);
  track([[11.72,z],[16,z],[26,z],[32.5,z]],.42,0x20ddeb)
 });
 if(i===3)zs.forEach(z=>{
  for(let d of [-1,1]){
   port(-32.5,z+1.88*d,d<0?aqua:pink,.84);
   track([[-32.5,z+d*1.88],[-26,z+d*1.88],[-24,z+d*1.66],[-20,z]],.34,d<0?aqua:pink)
  }
  track([[-20,z],[-14,z],[-9.9,z]],.43,mint);bed(-.9,z,18,5.05,0x1284af);
  for(let q=0;q<68;q++){
   let x=-9.32+rnd()*10.81,u=z+(rnd()-.5)*4.23,r=.162+rnd()*.16;
   let cell=mesh('core',new T.SphereGeometry(r,10,7).scale(1,.92,1),m(6,q%3?0xf565a0:0xffa3ac),11,x,.19,u,true);
   anim.push(t=>{cell.position.y=.19+.085*Math.sin(q+t*1.33);cell.position.x=x+.088*Math.sin(t*1.57+q*3)});
   let centre=mesh('core',new T.SphereGeometry(r*.39,8,6).scale(1,.53,1),m(6,0xffc6d8),12,x,.19+r*.82,u,true);
   anim.push(t=>{centre.position.copy(cell.position);centre.position.y+=r*.82});
  }
  for(let x of [2.18,4.25,6.32])for(let j=-5;j<=5;j++){
   let b=x-.235*Math.abs(j);disk('core',b,.22,z+j*.431,.156,.85,pale,11,12);disk('core',b,.655,z+j*.431,.124,.02,bright,12,12)
  }
  for(let dz of [-1.51,-.65,.65,1.51])trace([[-9.9,z],[-7,z+dz],[6.6,z+dz],[8.2,z]],.57,.106,.45);
  track([[8.1,z],[18,z],[32.5,z]],.41,mint);port(32.5,z,mint)
 });
 if(i===4){
  port(-32.5,0,mint,1.24);port(32.5,0,mint,1.24);
  const loop=serp(-32.5,-11.12,0,7.05,6);
  track(loop,.54,mint,'core',.1,true,1.58);
  let x=-8.2;
  track([[-11.4,0],[x,.62],[-4.65,0]],.62,mint);
  disk('core',x,.05,0,3.04,.41,wet(0x0abda0),10);
  bed(10.5,0,30,1.56,0x13eebb);
  track([[-4.65,0],[6,0],[25.5,0]],.58,mint,'core',.08,true,1.56);
  for(let t=0;t<67;t++)for(let d of [-1,1])orb('core',-4.22+t*.448,.17,d*.58,.156,m(6,0xffcb83),12,.59,8);
  track([[25.5,0],[29,0],[32.5,0]],.44,mint);
  for(let d of [-1,1]){
   for(let j=0;j<=30;j++){rect('wafer',j-4.5,.61,2.15*d,.047,j%5===0?.89:.45,.045,.021,edge,6)}
  }
  holes.push([x,0,2.95]);tor('dome',x,1.73,0,3.12,.32,steel,29);
  tor('dome',x,1.87,0,2.97,.11,bright,30);
  let dome=new T.SphereGeometry(3,54,26,0,2*pi,0,pi/2).scale(1,1.47,1);
  mesh('dome',dome,m(8,0x68efff,.98),34,x,1.83,0);
  rect('dome',x+.17,2.68,0,.3,4.22,3.41,.15,pale,31);
  tor('dome',x,5.92,0,1.19,.15,steel,35);disk('dome',x,6.03,0,1.11,.28,pale,36);
  for(let j=0;j<12;j++){let a=j*pi/6;disk('dome',x+.79*Math.cos(a),6.19,.79*Math.sin(a),.086,.05,dark,37,10)}
  for(let j=0;j<18;j++){
    let ph=rnd()*6.28,r=.16+rnd()*.36,xx=x-1.01+rnd()*.38,zz=(rnd()-.5)*2.51,yy=1.95+rnd()*2.75;
    let ball=mesh('dome',new T.SphereGeometry(r,14,10),m(8,0xffffff,1),32,xx,yy,zz,true);
    anim.push(t=>{ball.position.set(xx+.29*Math.sin(t*2+ph),yy+.26*Math.cos(t*1.35+ph),zz+.32*Math.sin(ph+t*1.45))})
  }
 }
 if(i===5){
  for(let d of [-1,1]){
   const l=d===-1?'upper':'core',y=d===-1?.55:-.31,col=d===-1?aqua:0xff7547;
   for(let sign of [-1,1])port(sign*32.5,d*5.5,col,1.1);
   let ps=[[-32.5,5.5*d],[-21,5.5*d],[-17,4.94*d],[-11,.39*d],[-9,.12*d],[9,.12*d],[11,.39*d],[17,4.94*d],[21,5.5*d],[32.5,5.5*d]];
   track(ps,.59,col,l,y,true,d<0?.75:1.34);
   rect(l,0,y-.19,.12*d,18,1.92,.1,.44,wet(col,.41),l==='upper'?18:6);
   let vac=mesh('core',block(18,1.9,.73,.85,.1),m(4,0x6e78c2,.8),12,0,.02,d*3.2,true);
   let bar=mesh('core',block(17.48,1.34,.56,.58,.1),m(7,0x1e2354,.97),13,0,.18,d*3.2,true);
   anim.push(t=>{vac.position.z=bar.position.z=d*(3.21+.24*Math.sin(t*1.45));bar.scale.z=1-.11*Math.sin(t*1.45)});
   track([[-23,8.68*d],[-13,8.68*d],[-10.8,8.33*d],[-7.8,3.2*d]],.27,lav,'core',.03,false);
   port(-23,d*8.68,lav,.71);
  }
  rect('film',0,.087,0,18.51,3.18,.165,.46,m(4,0xcfb4f3,.76),14);
  for(let j=0;j<36;j++)for(let d=-2;d<=2;d++)disk('film',j*.49-8.59,.173,.56*d,.108,.02,shade,15,10);
  anim.push(t=>{groups.film.scale.z=1+.11*Math.sin(t*1.45)})
 }
 if(i===6){
  for(let d of [-1,1]){
    rect('wafer',0,.67,10.59*d,46,.59,.32,.3,copper,7);
    for(let n of [-1,1])for(let p=0;p<7;p++)rect('wafer',n*(22.77-p*.57),.71,d*10.59,.3,1,.25,.058,bright,8)
  }
  for(let z of [-7.2,0,7.2]){
    port(-32.5,z,aqua,1.03);track([[-32.5,z],[-28,z],[-24,z]],.43,aqua,'core',0,false);
    for(let d of [-1,1]){
     let b=z+d*1.8;
     track([[-24,z],[-22.3,z+d*.22],[-19.2,b],[-17.5,b]],.27,aqua,'core',.05,false);
     rect('core',0,-.17,b,35.55,1.15,.16,.43,pale,8);
     rect('core',0,-.04,b,35.38,.98,.19,.35,shade,9);
     rect('core',0,.12,b,35,.73,.31,.3,m(10,0x80dffd,.97),10);
     track([[17.5,b],[22,b],[30,b]],.285,lav,'core',.03,false);
     disk('core',30,.01,b,1.25,.52,wet(0x8b58fc),11);tor('core',30,.268,b,1.23,.115,pale,12);
     rect('core',0,.31,b,4,1.12,.28,.21,m(4,0xf1d7ff,.47),13);
     for(let at of [-2,2])rect('core',at,.42,b,.09,1.29,.21,.04,bright,14);
     for(let j=0;j<10;j++){
       let x=(j<5?-1:1)*(3+rnd()*12.9),ph=rnd()*6.28,s=.16+rnd()*.38;
       let crystal=mesh('core',new T.OctahedronGeometry(s).scale(1.3,1,1),m(6,j%2?0xffc68a:0xe0f5ff),14,x,.43,b,true);
       crystal.rotation.y=ph;crystal.rotation.z=ph;
       anim.push(t=>{crystal.scale.setScalar(.67+.32*Math.sin(.68*t+ph))})
     }
     trace([[-17.5,b],[0,b],[17.5,b]],.42,.088,1,'core',1);
    }
  }
 }
 mesh('cover',block(75,25,.82,1.58,.16,holes),m(2,0x75c0df,.1),24,0,1.12,0);
 edgeRim(1.42,'cover',25,0xe3ffff,.95);edgeRim(.78,'cover',25,0x90c9fa,.66);
 mesh('cover',new T.PlaneGeometry(75,25).rotateX(-pi/2),lettering(chip),26,0,1.548,0);
 // Each static material pass is batched, including repeated cells and microstructures.
 for(let {layer,order,mat,list} of batches.values()){
   const flat=list.map(g=>g.index?g.toNonIndexed():g);
   const geo=flat.length>1?mergeGeometries(flat):flat[0];
   let obj=new T.Mesh(geo,mat);obj.renderOrder=order;groups[layer].add(obj);count[layer]=(count[layer]??0)+1
 }
 const dummy=new T.Object3D(),axis=new V(1,0,0),vec=new V();
 for(const l of ['core','upper']){
   let specs=paths.filter(p=>p.l===l);if(!specs.length)continue;
   let total=specs.reduce((s,p)=>s+p.n,0);
   let cloud=new T.InstancedMesh(new T.SphereGeometry(1,10,6),new T.MeshBasicMaterial({color:0xf6fffa,transparent:true,depthWrite:false}),total);
   cloud.frustumCulled=false;cloud.renderOrder=l==='core'?16:23;
   groups[l].add(cloud);
   // Sample each centreline once. Distance, not spline parameter, advances the tracers.
   specs.forEach(p=>p.samples=p.path.getSpacedPoints(Math.max(120,Math.ceil(p.len*10))));
   anim.push(t=>{
     let index=0;
     for(let p of specs)for(let j=0;j<p.n;j++){
       let u=(j+p.offset)/p.n;
       let f=p.mode?u+.021*Math.sin(j*7.32+t*1.28):(u+t*8.6*p.rate/p.len)%1;
       f=Math.max(.001,Math.min(f,.999))*(p.samples.length-1);
       let q=Math.floor(f),v=p.samples[q],w=p.samples[q+1];
       dummy.position.lerpVectors(v,w,f-q);dummy.position.y=p.y;
       dummy.quaternion.setFromUnitVectors(axis,vec.subVectors(w,v).normalize());
       dummy.scale.set(p.size*(p.mode?1:2.37),p.size*.87,p.size);
       dummy.updateMatrix();cloud.setMatrixAt(index++,dummy.matrix)
     }
     cloud.instanceMatrix.needsUpdate=true;
   })
 }
 const levels={base:-7.9,wafer:-3.6,core:i===5?-1.6:0,film:1.25,upper:4,cover:i===5?8:6.3,ports:i===5?11:10,dome:6.3};
 function explode(f){for(let [id,g] of Object.entries(groups))g.position.y=levels[id]*f}
 function tick(t){clock.value=t;for(let run of anim)run(t)}
 function free(){
  let mats=new Set();root.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isInstancedMesh)o.dispose();if(o.material)mats.add(o.material)});
  for(let a of mats){if(a.map)a.map.dispose();a.dispose()}
 }
 for(let p of chip.pins){let layer=p[6]||'core';pins.push({pos:new V(p[1],layer==='ports'?2.88:layer==='dome'?4:.41,p[2]),layer})}
 tick(clock.value);explode(0);return {root,groups,levels,pins,explode,tick,free}
}
