import * as T from "three";

// Studio illumination is evaluated in display space. The glass shader blends reflected
// strip lights, polished radii, an etched grain and a view-dependent Fresnel term.
const VERT = `
varying vec3 wp,nn,lp;
void main(){
 lp=position;
 vec4 p=vec4(position,1.);
 vec3 n=normal;
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;
 n=mat3(instanceMatrix)*n;
 #endif
 wp=(modelMatrix*p).xyz;
 nn=mat3(modelMatrix)*n;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;

const FRAG = `
varying vec3 wp,nn,lp;
uniform vec3 pigment;
uniform float alpha,tm,passId;
float band(float x,float at,float w){return 1.-smoothstep(w*.22,w,abs(x-at));}
float grain(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
 vec3 N=normalize(nn); if(!gl_FrontFacing) N=-N;
 vec3 V=normalize(cameraPosition-wp);
 vec3 R=reflect(-V,N);
 float nv=clamp(dot(N,V),0.,1.);
 float f0=pow((1.474-1.)/(1.474+1.),2.);
 float fres=f0+(1.-f0)*pow(1.-nv,4.);
 float edge=pow(1.-nv,2.);
 float a=alpha;
 vec3 color=pigment;
 float ref=R.x+.32*R.y-.2*R.z;
 float strips=band(ref,-.6,.09)*.92+band(ref,.92,.05)+band(ref,.07,.27)*.62+band(ref,.25,.027)*.44+band(R.z+.23*R.x,.52,.09)*.77;
 float l=clamp(dot(N,normalize(vec3(-.34,.8,-.49))),0.,1.);
 float rim=clamp(dot(N,normalize(vec3(.22,.28,.9))),0.,1.);
 float disc=pow(max(dot(R,normalize(vec3(.34,.53,-.8))),0.),14.);
 // Harmonized mineral-teal & warm-ivory studio highlights matching ResearchSat palette
 vec3 icy=vec3(.66,.90,.94);
 vec3 pearl=vec3(.95,.96,.94);
 float g=grain(floor(gl_FragCoord.xy))-.5;
 if(passId<3.){
  // The two long edges produce narrow reflected images of the soft boxes.
  float u=wp.x+wp.z*.67+R.x*14.5;
  float light=band(u,-17.,7.1)*.45+band(u,16.,15.)*.24+band(u,-22.,1.3)*.26+band(u,39.,12.)*.44;
  float s=sin(1.9*wp.y+.08*wp.x-.11*wp.z);
  float inEdge=min(37.48-abs(wp.x),12.48-abs(wp.z));
  float line=band(inEdge,.18,.15)*.8+band(inEdge,.64,.25)*.28+band(inEdge,1.03,.06)*.42;
  float top=smoothstep(.7,.995,abs(N.y));
  float wallLight=band(u,19.,7.)+.65*band(u,-28.,10.)+band(u,3.,1.4)*.66;
  float c=sin(31.*wp.y+wp.x*.04);
  vec3 wall=vec3(.035,.115,.20)+vec3(.08,.22,.24)*(.5+.55*s+.4*c)+icy*(.36*strips+.46*wallLight+edge*.48+line*.26)+pearl*max(0.,.52-N.y*N.y)*fres;
  vec3 plane=pigment*(.61+.17*s)+icy*(light+line*.71+fres*.6)+pearl*.15*disc;
  if(passId<.5){
   plane=vec3(.016,.068,.125)+vec3(.056,.123,.180)*(.48+.5*cos(wp.x*.105-wp.z*.13))+.35*icy*(light+line);
   float rays=exp(-.36*max(0.,inEdge))*(.43+.35*pow(abs(cos(.40*wp.x+.07*wp.z)),4.));
   plane+=rays*vec3(.19,.56,.84)*(.76+.21*sin(12.*inEdge))+.16*icy*band(u,10.,.7);
   a=.61;
  } else if(passId<1.5){
   a=.034+.14*light+.13*line+.15*fres;
  } else {
   a=.045+light*.2+line*.28+fres*.3;
  }
  float bevel=sin(3.14159*clamp(abs(N.y),0.,1.));
  wall+=pearl*bevel*(.38+.51*strips+.48*disc)+icy*pow(fres,2.)*.44;
  color=mix(wall,plane,top)+g*.022;
  a=mix(.67+.24*bevel,a,top);
 } else if(passId<3.5){
  // Polished steel with a reflected horizon
  float t=R.y+.22*R.z+.14*R.x;
  float studio=.065+.24*smoothstep(-.14,.06,t)+.52*band(t,.54,.40)+.77*band(t,-.24,.09)+.21*band(t,-.7,.15)+.22*band(t,.95,.02);
  color=pigment*(studio+.27*strips+.44*edge)+pearl*(.24*disc+.08*l+.04*rim)+g*.03;
 } else if(passId<4.5){
  // Etched wet edges
  color=pigment*(.43+.36*l+.34*rim)+icy*(.24*strips+.5*edge+.25*disc)+pearl*fres*.43;
 } else if(passId<5.5){
  // Coloured liquid
  color=pigment*(.50+.27*l+.18*rim+.14*nv)+pearl*(edge*.53+.09*strips+.08*disc+.44*band(nv,.91,.055)+.17*band(nv,.71,.061));
 } else if(passId<6.5){
  // Frosted structures and spherical bodies
  color=pigment*(.47+.75*l+.32*rim)+pearl*(.24*strips+.31*edge+.17*disc);
 } else if(passId<7.5){
  color=pigment*(.53+.12*l+.28*rim)+pearl*(fres*.38+strips*.10)+g*.04;
 } else if(passId<8.5){
  color=pigment*(.4+.52*l+.31*rim)+pearl*(.22*strips+.9*edge+.52*disc);
  a*=.2+edge+.3*strips+.3*disc;
 } else if(passId<9.5){
  float f=fract(tm*.129+.15);
  float dx=wp.x-1.-(f-.5)*23.;
  color=mix(vec3(1.,.53,.18),pigment,smoothstep(-.5,.5,dx))+.48*pearl*band(dx,0.,.29)+.13*l*pearl;
 } else if(passId<10.5){
  float w=1.+sqrt(fract(tm*.068+.15))*14.;
  float p=smoothstep(-w,w,wp.x+.16*sin(wp.z*5.+tm));
  color=mix(vec3(.11,.81,1.),vec3(.66,.39,1.),p)+pearl*(edge*.41+.19*strips+band(wp.x,0.,w)*.23+band(abs(wp.x),w,.48)*.44);
 }
 gl_FragColor=vec4(color,clamp(a,0.,1.));
}`;

export type OpticsFactory = (passId: number, hex: number, alpha?: number) => T.ShaderMaterial;

export function createOptics(clock: { value: number }): OpticsFactory {
  const cache = new Map<string, T.ShaderMaterial>();
  return function material(passId: number, hex: number, alpha = 1): T.ShaderMaterial {
    const key = `${passId}:${hex}:${alpha}`;
    const existing = cache.get(key);
    if (existing) return existing;

    const c = new T.Color(hex).convertLinearToSRGB();
    const m = new T.ShaderMaterial({
      uniforms: {
        pigment: { value: c },
        alpha: { value: alpha },
        passId: { value: passId },
        tm: clock
      },
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthTest: true,
      depthWrite: alpha === 1 && passId >= 3 && passId !== 8,
      side: passId < 3 || passId === 8 ? T.DoubleSide : T.FrontSide
    });
    m.name = key;
    cache.set(key, m);
    return m;
  };
}
