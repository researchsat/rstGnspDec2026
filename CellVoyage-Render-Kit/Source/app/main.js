import {chips} from './catalog.js';
import {viewer} from './view.js';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],on=(s,f)=>$(s).addEventListener('click',f),press=(x,v)=>x.setAttribute('aria-pressed',!!v);
const icons={
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.3 9a2.7 2.7 0 1 1 4 2.4c-.8.5-1.3.9-1.3 2.1M12 17h.01"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
 top:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h10M7 14h10"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 max:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/>',min:'<path d="M3 8h5V3m13 5h-5V3M8 21v-5H3m13 5v-5h5"/>',
 back:'<path d="M20 12H4m7 7-7-7 7-7"/>',right:'<path d="m9 6 6 6-6 6"/>',pause:'<path stroke-width="3.6" d="M8.4 5v14m7.2-14v14"/>',play:'<path fill="currentColor" d="M6 4v16l13-8z"/>',
 tag:'<path d="m3 12 9.5 9.5 9-9L12 3H3z"/><circle cx="8" cy="8" r="1.25"/>',
 minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14m-7-7v14"/>',reset:'<path d="M4 5v6h6M4 11a8 8 0 1 1 1.65 6"/>',
 focus:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3q2 0 2 2v3M3 16v3q0 2 2 2h3m8 0h3q2 0 2-2v-3"/><circle cx="12" cy="12" r="4"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',
 eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 hide:'<path d="M3 3l18 18M9 5.3 12 5c7 0 10 7 10 7a15 15 0 0 1-3 4M5 7a18 18 0 0 0-3 5s3 7 10 7l3-.5M9 10a3 3 0 0 0 4 4"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-5M12 7.5h.01"/>'
};
const svg=(id,s=17)=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">'+icons[id]+'</svg>';
all('[data-i]').forEach(el=>el.innerHTML=svg(el.dataset.i));
let v,idx=1,selected=-1,tab='details',playing=!matchMedia('(prefers-reduced-motion:reduce)').matches,quick=!playing,
 mode='angled',explode=0,speed=1,labels=true,wide=false,dirty=true,drag=false,last=performance.now(),halt=false,dim=[1,1],anchors=[],hover=-1,notice=0;
const canvas=$('canvas'),area=$('#area'),images=JSON.parse($('#images').textContent);
const dataURI=s=>'data:image/jpeg;base64,'+s;
const fmt=n=>String(n+1).padStart(2,'0'),fact=([k,val])=>'<div class="fact"><span>'+k+'</span><strong>'+val+'</strong></div>';
const summary=()=>'<div class="footnote">'+svg('info',14)+'Concept model · Illustrative motion</div>';
function tell(msg){$('#toast').textContent=msg;$('#toast').hidden=false;clearTimeout(notice);notice=setTimeout(()=>$('#toast').hidden=true,3600)}
function title(el,t){el.setAttribute('aria-label',t);el.title=t}
function full(){
 wide=!wide;document.body.classList.toggle('wide',wide);
 $('#expand').innerHTML=svg(wide?'min':'max');title($('#expand'),wide?'Exit expanded view':'Expand viewer');size();
}
function changeTab(t){
 tab=t;$('#panel').hidden=t!=='details';$('#structure').hidden=t!=='layers';
 press($('#details'),t==='details');press($('#layers'),t==='layers');$('.wrap').scrollTop=0;
}
function controls(){
 all('[data-view]').forEach(b=>press(b,b.dataset.view===mode));
 press($('#explode'),explode>0);press($('#labels'),labels);$('#markers').hidden=!labels||!v;
 if($('#pct')){$('#pct').textContent=Math.round(explode*100)+'%';$('#sep').value=Math.round(explode*100)}
 $('#play').innerHTML=svg(playing?'pause':'play');title($('#play'),(playing?'Pause':'Play')+' animation');
 $('#timebar').classList.toggle('stop',!playing);$('#rate').textContent=speed+'×';$('#motion').textContent=idx===6?'Diffusion':idx===2?'Exchange':'Flow';
}
function updatePanel(){
 const item=chips[idx],p=item.pins[selected];
 let desc=selected<0?'<h2>'+item.type+'</h2><p>'+item.detail+'</p><div class="legend">'+item.legend.map((s,j)=>'<span><b style="--c:'+item.colours[j]+'"></b>'+s+'</span>').join('')+'</div>':
 '<button class="mini" id="return">'+svg('back',14)+'Overview</button><h2>'+p[0]+'</h2><p>'+p[3]+'</p><div class="selectedfact">'+fact([p[4],p[5]])+'</div>';
 $('#panel').innerHTML='<div>'+desc+'</div><div class="section features"><h3>Explore features</h3><div class="rows">'+item.pins.map((p,j)=>'<button class="row" data-part="'+j+'" aria-pressed="'+(selected===j)+'"><span class="order">'+fmt(j)+'</span>'+p[0]+svg('right',14)+'</button>').join('')+'</div></div><div class="section"><h3>Design specifications</h3>'+item.specs.map(fact).join('')+fact(['Borosilicate glass','75 × 25 mm'])+'</div>'+summary();
 if(selected>=0){on('#return',reset);$('#featureName').textContent=p[0];$('#featureText').textContent=p[3];$('#featureFacts').textContent=p[4]+'  ·  '+p[5]}
 $('#featured').hidden=selected<0;
 $('.stage').classList.toggle('closeup',selected>=0);
 all('.row').forEach((b,j)=>{b.onclick=()=>select(j);b.onpointerenter=()=>mark(j);b.onpointerleave=()=>mark(-1)});
}
function mark(j){hover=j;all('.marker').forEach((b,k)=>b.classList.toggle('em',k===j||k===selected));all('.row').forEach((b,k)=>b.classList.toggle('hover',k===j))}
let layers=[];
function layerPanel(){
 layers=[
 ['ports'+(idx===4?',dome':''),'Fittings'+(idx===4?' and dome':''),'Docking collars and seals'],
 ['cover','Cover glass','Port openings and etched markings'],
 ...(idx===5?[['upper','Apical channel','Upper fluid path'],['film','Porous membrane','Barrier between channels']]:[]),
 ['core',idx===5?'Basal channel and cavities':'Fluid circuit',idx===6?'Capillaries, gates and reservoirs':'Channels and internal features'],
 ['wafer','Middle glass','Patterned central layer'],
 ['base','Base glass','Optical substrate']
 ];
 $('#structure').innerHTML='<h2>Glass assembly</h2><p>Separate the layers or hide individual parts to see the internal paths.</p><div class="section">'+
 '<label for="sep" class="fact">Layer separation<strong id="pct"></strong></label><input type="range" min="0" max="100" value="0" id="sep">'+
 '<div class="section"><h3>Visible parts</h3>'+layers.map(([k,t,d],j)=>'<button class="layer" aria-pressed="true" data-key="'+k+'">'+svg('layers',16)+'<span>'+t+'<small>'+d+'</small></span><i>'+svg('eye')+'</i></button>').join('')+'</div></div><button id="show" class="mini">Show all layers</button>';
 all('.layer').forEach(b=>b.onclick=()=>{
   if(b.getAttribute('aria-pressed')==='true'&&all('.layer[aria-pressed=true]').length===1){tell('Keep at least one layer visible.');return}
   toggle(b,b.getAttribute('aria-pressed')==='false');
   if(selected>=0&&!v.chip.groups[v.chip.pins[selected].layer].visible)reset()
 });
 on('#show',()=>all('.layer').forEach(b=>toggle(b,true)));
 $('#sep').oninput=e=>{explode=+e.target.value/100;mode='angled';camera(true);controls()};
}
function toggle(b,state){v?.show(b.dataset.key,state);press(b,state);b.querySelector('i').innerHTML=svg(state?'eye':'hide');dirty=true}
function reset(){selected=-1;mode='angled';mark(-1);updatePanel();camera();controls();$('.wrap').scrollTop=0}
function select(j){
 if(j===selected){reset();return}
 selected=j;let layer=chips[idx].pins[j][6]||'core';
 if(v)for(let b of all('.layer'))if(b.dataset.key.split(',').includes(layer))toggle(b,true);
 changeTab('details');updatePanel();mark(-1);camera();
 if(innerWidth<=900&&!wide&&$('.stage').getBoundingClientRect().top< -70)$('.stage').scrollIntoView({block:'start',behavior:quick?'instant':'smooth'});
}
function camera(fast=quick){
 if(v)v.go(mode,selected,explode,fast);
 else {let img=$('#fallback');let p=chips[idx].pins[selected];img.style.transformOrigin=p?((p[1]/88+.5)*100)+'% '+((.5-p[1]*.005+p[2]*.012)*100)+'%':'center';img.style.transform=p?'scale(1.95)':''}
 dirty=true
}
function makeMarkers(){
 $('#markers').innerHTML=chips[idx].pins.map((p,j)=>'<div class="marker"><span class="lead"></span><button class="anchor" aria-label="Inspect '+p[0]+'" tabindex="-1"></button><button class="tag">'+p[0]+'</button></div>').join('');
 anchors=all('.marker').map((el,j)=>{
  let tag=el.querySelector('.tag');el.onclick=()=>select(j);el.onpointerenter=()=>mark(j);el.onpointerleave=()=>mark(-1);
  return {el,tag,line:el.children[0],tw:Math.max(tag.offsetWidth,87)}
 });
}
function position(){
 if(!v||!v.chip||!labels)return;
 const [w,h]=dim,points=v.coords(),boxes=[],tiny=w<590;
 const offsets=[[-.091,-.22],[-.03,-.205],[.051,.197],[.016,.222]];
 if(idx===5)offsets[2]=[.1,-.21];
 if(idx===4)offsets[1]=[-.014,.22];
 if(idx===6)offsets[3]=[.014,.21];
 if(mode==='top')offsets[3]=[-.018,.21];
 let k=Math.min(w/920,h/563),base=tiny?Math.min(95,h*.227):Math.min(151,h*.252);
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 for(let j=0;j<anchors.length;j++){
   const {el,tag,line,tw}=anchors[j], [x,y,shown]=points[j];
   const ok=shown&&x>10&&x<w-10&&y>10&&y<h-10&&(selected<0||j===selected);
   el.hidden=!ok;if(!ok)continue;
   el.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)';
   let [dx,dy]=offsets[j];dx*=Math.min(w,1200);dy=dy*base/.22;
   if(selected>=0){dx=w*.11;dy=-Math.min(h*.2,100)}
   // Choose a readable side of each feature as the camera turns.
   let best=Infinity,tx=0,ty=0;
   for(let [ox,oy] of [[dx,dy],[-dx,dy],[dx,-dy],[-dx,-dy],[dx*2.1,dy*.6],[dx*2.1,-dy*.6],[-w*.13,-base*.55],[w*.13,base*.55],[0,-base*1.45],[0,base*1.45]]){
    let bx=clamp(x+ox,tw/2+10,w-tw/2-10),by=clamp(y+oy,tiny?83:79,h-(tiny?66:82));
    if(bx<235&&by<133&&!tiny)by=137;
    if(w<=370&&by<115&&bx+tw/2>w-160)by=115;
    let cost=Math.abs(ox-dx)*.035+Math.abs(oy-dy)*.052+.37*(Math.abs(x+ox-bx)+Math.abs(y+oy-by));
    for(let [a,b,ww] of boxes)if(Math.abs(a-bx)<(tw+ww)/2+9&&Math.abs(b-by)<34)cost+=200;
    for(let [ax,ay] of points)if(Math.abs(ax-bx)<tw*.5+12&&Math.abs(ay-by)<29)cost+=100;
    if(cost<best){best=cost;tx=bx;ty=by}
   }
   let hidden=best>125||drag;
   tag.hidden=line.hidden=hidden;if(hidden)continue;boxes.push([tx,ty,tw]);
   dx=Math.round(tx-x);dy=Math.round(ty-y);tag.style.left=dx+'px';tag.style.top=dy+'px';
   line.style.width=Math.hypot(dx,dy)+'px';line.style.transform='rotate('+Math.atan2(dy,dx)+'rad)'
 }
}
function pickChip(n){
 idx=(n+7)%7;selected=-1;mode='angled';explode=0;let a=chips[idx];
 $('#kicker').textContent='Chip '+fmt(idx)+' / 07';$('h1').textContent='CV-'+a.id;$('.subtitle').textContent=a.subtitle;
 all('.tile').forEach((b,i)=>b.setAttribute('aria-current',idx===i));
 let tile=all('.tile')[idx];
 if(innerWidth<=900)$('#rack').scrollLeft=tile.offsetLeft-($('#rack').clientWidth-tile.clientWidth)/2;
 if(v){v.change(idx);makeMarkers();layerPanel()}else{$('#fallback').src=dataURI(images.stills[idx]);camera()}
 updatePanel();changeTab('details');controls();dirty=true;position();
}
function doExplode(){
 if(!v)return;explode=explode>0?0:1;mode='angled';camera();controls()
}
function size(){
 dim=[Math.max(1,area.clientWidth),Math.max(1,area.clientHeight)];
 if(v){v.size(...dim);position()}dirty=true;
}
function togglePlay(){if(!v)return;playing=!playing;controls();dirty=true}
function setup(){
 $('#rack').innerHTML=chips.map((c,i)=>'<button class="tile" title="'+c.subtitle+'" aria-label="CV-'+c.id+'"><span class="index">'+fmt(i)+'</span><img alt="" src="'+dataURI(images.thumbs[i])+'"><strong>'+c.name+'</strong></button>').join('');
 all('.tile').forEach((b,i)=>b.onclick=()=>pickChip(i));
 try{v=viewer(canvas)}catch(error){
   canvas.hidden=true;$('#fallback').hidden=false;$('#markers').hidden=true;
   for(let x of ['.views .group','#timebar','#labels','#zoom','#layers'])$(x).hidden=true;
   $('#hint').textContent='Still view · Enable WebGL 2 for interactive 3D';$('#hint').style.display='block';$('#hint').style.fontSize='11px';$('#export span').textContent='Save still';
 }
 if(v){
  let start;
  canvas.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY,e.pointerId]});
  canvas.addEventListener('pointermove',e=>{if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>4)drag=true});
  canvas.addEventListener('pointerup',e=>{
    if(!drag&&start&&e.pointerId===start[2]&&e.button===0){
      let r=canvas.getBoundingClientRect(),j=v.pick(e.clientX-r.left,e.clientY-r.top);if(j>=0)select(j)
    }
    start=null;drag=false;dirty=true
  });
  canvas.addEventListener('pointercancel',()=>{start=null;drag=false;dirty=true});
  v.orbit.addEventListener('change',()=>dirty=true);
  $('#hint').textContent='Drag to orbit   ·   Scroll to zoom';
 }
 size();pickChip(1);new ResizeObserver(size).observe(area);
 on('#help',()=>$('#guide').showModal());on('#close',()=>$('#guide').close());on('#guide',e=>{if(e.target===$('#guide')&&e.clientX<$('#guide').getBoundingClientRect().left)$('#guide').close()});
 on('#expand',full);on('#back',reset);on('#details',()=>changeTab('details'));on('#layers',()=>changeTab('layers'));
 on('#labels',()=>{labels=!labels;controls();position()});
 on('#explode',doExplode);on('#home',()=>{explode=0;reset()});
 on('#in',()=>v.zoom(.82));on('#out',()=>v.zoom(1.22));
 on('#play',togglePlay);on('#rate',()=>{let r=[.25,.5,1,1.5,2];speed=r[(r.indexOf(speed)+1)%r.length];controls()});
 all('[data-view]').forEach(b=>b.onclick=()=>{mode=b.dataset.view;camera();controls()});
 on('#export',()=>{
   let link=document.createElement('a');let w=dim[0],h=dim[1];
   if(v){let scale=2560/Math.max(w,h);link.href=v.image(Math.round(w*scale),Math.round(h*scale))}
   else link.href=dataURI(images.stills[idx]);
   link.download='CV-'+fmt(idx)+'-'+chips[idx].id+(selected>=0?'-'+chips[idx].pins[selected][0].replace(/ /g,'-'):'')+(explode?'-Exploded':'')+(v?'.png':'.jpg');link.click()
 });
 document.addEventListener('keydown',e=>{
  if($('#guide').open||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input'))return;
  if(e.key==='Escape'){if(selected>=0)reset();else if(wide)full();return}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();pickChip(idx+(e.key==='ArrowLeft'?-1:1))}
  if(e.key===' '){e.preventDefault();if(!e.repeat)togglePlay()}
  if(e.key.toLowerCase()==='e')doExplode();
  if(e.key.toLowerCase()==='r'){explode=0;reset()}
 });
 if(v)requestAnimationFrame(loop)
}
let check=0;
function loop(t){
 requestAnimationFrame(loop);let dt=Math.max(0,Math.min(.11,(t-last)/1000));last=t;
 let motion=playing&&!$('#guide').open&&!document.hidden;
 if(dirty)check=t+850;
 if(!motion&&!dirty&&t>check)return;
 let redraw=dirty||t<=check;dirty=false;v.frame(motion?dt*speed:0);if(redraw||dirty)position()
}
setup();
