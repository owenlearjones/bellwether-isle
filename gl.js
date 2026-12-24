// A small WebGL2 engine: one lit shader, sun shadows, water, sky, particles and ground decals.
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const hash=(x,y,s=0)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1274126177);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const LINE='#231a2b';
const FLAT={11:1,12:1,13:1,14:1};
const GLC=document.getElementById('view'),gl=GLC.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
if(!gl){document.getElementById('nogl').hidden=false;throw Error('WebGL2 is not available')}
// matrices, column major
const mul=(a,b,o=new Float32Array(16))=>{for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const trs=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>{const a=Math.cos(rx),b=Math.sin(rx),c=Math.cos(ry),d=Math.sin(ry),e=Math.cos(rz),f=Math.sin(rz);return new Float32Array([c*e*sx,f*sx,-d*e*sx,0,(-c*f*a+d*b)*sy,e*a*sy,(d*f*a+c*b)*sy,0,(c*f*b+d*a)*sz,-e*b*sz,(-d*f*b+c*a)*sz,0,x,y,z,1])};
const persp=(fov,as,n,f)=>{const t=1/Math.tan(fov/2);return new Float32Array([t/as,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0])};
const ortho=(r,t,n,f)=>new Float32Array([1/r,0,0,0,0,1/t,0,0,0,0,2/(n-f),0,0,0,(f+n)/(n-f),1]);
const norm=v=>{const l=Math.hypot(...v)||1;return v.map(a=>a/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const look=(e,t)=>{const z=norm([e[0]-t[0],e[1]-t[1],e[2]-t[2]]),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])};
const apply=(m,x,y,z)=>[0,1,2,3].map(i=>m[i]*x+m[4+i]*y+m[8+i]*z+m[12+i]);
function program(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;precision highp sampler2DShadow;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o)+s.slice(0,80));gl.attachShader(p,o)}
  ['aP','aN','aC'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n)}return{p,u}}
const NL=6;
const LIT=program(`in vec3 aP;in vec4 aN;in vec4 aC;uniform mat4 uVP,uM,uLM;uniform float uT;out vec3 vW,vN;out vec4 vC,vS;out vec2 vUV;
void main(){vec4 w=uM*vec4(aP,1.);w.x+=sin(uT*1.7+w.x*.4+w.z*.55)*aN.w*.22;w.z+=cos(uT*1.3+w.x*.5)*aN.w*.1;vW=w.xyz;vN=mat3(uM)*aN.xyz;vC=aC;vUV=aP.xz/16.;vS=uLM*vec4(w.xyz+normalize(vN)*.04,1.);gl_Position=uVP*w;}`,
`in vec3 vW,vN;in vec4 vC,vS;in vec2 vUV;uniform sampler2D uTex;uniform sampler2DShadow uSh;uniform float uTexOn,uNight,uFlash,uIce,uCut,uShOn;uniform vec3 uSunD,uSun,uSky,uGnd,uFog,uEye,uHero;uniform vec2 uFogR;uniform vec4 uL[${NL}];uniform vec3 uLC[${NL}];out vec4 o;
void main(){if(uCut>.5){vec3 h=uHero-uEye,v=vW-uEye;float t=dot(v,h)/dot(h,h);if(t<.95&&t>0.){float d=length(v-h*t);if(d<1.5*t+.25&&mod(floor(gl_FragCoord.x/2.)+floor(gl_FragCoord.y/2.),2.)<1.)discard;if(d<1.*t+.1&&mod(floor(gl_FragCoord.x/2.),2.)<1.)discard;}}
vec3 c=vC.rgb;if(uTexOn>.5)c*=texture(uTex,vUV).rgb;c=pow(c,vec3(2.2));vec3 n=normalize(vN);float nl=clamp(dot(n,uSunD)*1.1+.06,0.,1.),sh=1.;vec3 p=vS.xyz*.5+.5;
if(uShOn>.5&&p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.&&p.z<1.){float b=p.z-.0012;vec2 e=vec2(1./float(textureSize(uSh,0).x));sh=0.;for(int i=0;i<4;i++)sh+=texture(uSh,vec3(p.xy+(vec2(i&1,i>>1)*2.-1.)*e*.75,b));sh*=.25;vec2 q=abs(p.xy-.5)*2.;sh=mix(sh,1.,smoothstep(.85,1.,max(q.x,q.y)));}
vec3 l=mix(uGnd,uSky,n.y*.5+.5)+uSun*nl*sh;for(int i=0;i<${NL};i++){vec3 d=uL[i].xyz-vW;float r=length(d);float a=clamp(1.-r/uL[i].w,0.,1.);l+=uLC[i]*a*a*(.45+.55*max(dot(n,d/max(r,.01)),0.));}
vec3 x=c*l;float g=vC.a;x+=c*(g>.75?1.5:g>.25?uNight*2.2:0.);vec3 V=normalize(uEye-vW);x+=uSky*.10*pow(1.-max(dot(n,V),0.),3.)*(1.-uTexOn);
x=1.-exp(-x*1.3);x=mix(x,vec3(.35,.75,1.)*(.4+.8*length(l)*.6),uIce);x=mix(x,vec3(1.),uFlash);float f=smoothstep(uFogR.x,uFogR.y,distance(vW,uEye));x=mix(x,uFog,f);o=vec4(pow(x,vec3(1./2.2)),1.);}`);
const DEP=program(`in vec3 aP;uniform mat4 uLM,uM;void main(){gl_Position=uLM*uM*vec4(aP,1.);}`,`out vec4 o;void main(){o=vec4(1.);}`);
const WAT=program(`in vec3 aP;uniform mat4 uVP;uniform vec3 uC;out vec3 vW;void main(){vW=vec3(aP.x*90.+uC.x,-.12,aP.z*90.+uC.z);gl_Position=uVP*vec4(vW,1.);}`,
`in vec3 vW;uniform sampler2D uMap;uniform float uT,uN;uniform vec3 uEye,uSunD,uSun,uSky,uFog,uGnd;uniform vec2 uFogR;uniform vec4 uLiq;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 w=vW.xz;vec4 m=texture(uMap,w/uN);float d=m.r*8.,bog=m.g;float a=n(w*1.3+uT*.35),b=n(w*1.7-uT*.3+9.);vec3 N=normalize(vec3((a-.5)*.5,1.,(b-.5)*.5));
vec3 c=mix(vec3(.10,.50,.52),vec3(.015,.13,.24),smoothstep(.6,5.,d));c=mix(c,vec3(.07,.12,.06),bog);vec3 V=normalize(uEye-vW);float fr=pow(1.-max(dot(N,V),0.),3.);vec3 l=uSky*.9+uSun*.7+uGnd*.3;vec3 x=c*l+uSky*fr*.45;
x+=uSun*pow(max(dot(reflect(-uSunD,N),V),0.),90.)*.8;float line=smoothstep(.055,.0,abs(a*.6+b*.4-.5))*(1.-bog);x+=l*.10*line;
float wv=d+(a-.5)*.5;float foam=(smoothstep(.62,.4,wv)+smoothstep(.09,.0,abs(fract(wv*.8-uT*.16)-.5))*smoothstep(1.9,.5,wv)*.6)*(1.-bog);x=mix(x,l*.62,clamp(foam,0.,.85));if(uLiq.a>0.)x=uLiq.rgb*(.35+.55*a*b*2.+.7*line+.35*smoothstep(1.5,.3,d));
float f=smoothstep(uFogR.x,uFogR.y,distance(vW,uEye));x=mix(x,uFog,f);o=vec4(pow(x,vec3(1./2.2)),max(f,uLiq.a>0.?uLiq.a:mix(.62,1.,smoothstep(.2,2.4,d+bog*2.))));}`);
const SKY=program(`in vec3 aP;out vec2 v;void main(){v=aP.xz;gl_Position=vec4(aP.xz,.9999,1.);}`,`in vec2 v;uniform vec3 uX,uY,uZ,uFog,uTop,uSunD,uSun;uniform float uNight;out vec4 o;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vec3 d=normalize(uX*v.x+uY*v.y-uZ);vec3 c=mix(uFog,uTop,smoothstep(0.,.5,d.y));c+=uSun*pow(max(dot(d,uSunD),0.),300.)*2.;if(d.y>0.)c+=step(.9965,h(floor(d*110.)))*uNight*.8;o=vec4(pow(c,vec3(1./2.2)),1.);}`);
const PAR=program(`in vec3 aP;in vec4 aN;in vec4 aC;uniform mat4 uVP;uniform float uH;out vec4 vC;out float vR;void main(){gl_Position=uVP*vec4(aP,1.);gl_PointSize=max(1.5,aN.x*uH/gl_Position.w);vC=aC;vR=aN.y;}`,`in vec4 vC;in float vR;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=vR>.5?length(p):max(abs(p.x),abs(p.y));if(r>.92)discard;o=vec4(vC.rgb*(r>.6&&p.y>.2?.8:1.),vC.a);}`);
const DEC=program(`in vec3 aP;uniform mat4 uVP,uM;out vec2 v;void main(){v=aP.xz;gl_Position=uVP*uM*vec4(aP,1.);}`,`in vec2 v;uniform vec4 uC;uniform float uQ;uniform int uK;out vec4 o;
void main(){float r=length(v),a=0.;if(uK==3){a=(v.x<.7&&v.x>-.6&&abs(v.y)<(.7-v.x)*.62&&!(v.x<-.25&&abs(v.y)<(-.25-v.x)*1.2))?1.:0.;}else if(uK==4){a=(abs(v.y)<.95?.42:.8);}else{if(r>1.)discard;if(uK==0)a=r>.93?1.:r<uQ?.55:.25;if(uK==1)a=smoothstep(.72,.95,r)*uC.a;if(uK==2){float t=atan(v.y,v.x),e=1.4;float k=clamp((t+e)/(2.*e),0.,1.);a=(abs(t)<e?1.:0.)*smoothstep(.45,.95,r)*smoothstep(uQ-.65,uQ,k)*step(k,uQ);}}if(a<.02)discard;o=vec4(uC.rgb,a*(uK==1?1.:uC.a));}`);
// Meshes. 20 bytes a vertex: position, normal + sway, colour + glow (0 none, .5 lit at night, 1 always lit)
class Bld{constructor(n=6000){this.n=0;this.grow(n)}grow(c){const b=new ArrayBuffer(c*20),o=this.b;this.c=c;this.b=b;this.f=new Float32Array(b);this.i=new Int8Array(b);this.u=new Uint8Array(b);if(o)this.u.set(new Uint8Array(o))}
  v(x,y,z,nx,ny,nz,sw,r,g,b,gl){if(this.n==this.c)this.grow(this.c*2);const k=this.n++,f=k*5,q=k*20;this.f[f]=x;this.f[f+1]=y;this.f[f+2]=z;this.i[q+12]=nx*127;this.i[q+13]=ny*127;this.i[q+14]=nz*127;this.i[q+15]=sw*127;this.u[q+16]=r;this.u[q+17]=g;this.u[q+18]=b;this.u[q+19]=gl*255}}
function upload(b){const vao=gl.createVertexArray(),buf=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(b.b,0,b.n*20),gl.STATIC_DRAW);attribs();return{vao,buf,n:b.n}}
function attribs(){for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(1,4,gl.BYTE,true,20,12);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,20,16)}
// Primitive shapes as triangle lists
const PR={};const memo=(k,f)=>PR[k]||(PR[k]=f());
const Box=()=>memo('b',()=>{const v=[];for(const[a,b,c]of[[0,1,2],[1,2,0],[2,0,1]])for(const s of[-.5,.5]){const q=(i,j)=>{const p=[0,0,0];p[a]=s;p[b]=i;p[c]=j;return p};v.push(q(-.5,-.5),q(.5,-.5),q(.5,.5),q(-.5,-.5),q(.5,.5),q(-.5,.5))}return{v,flat:1}});
const Cyl=(rt=1,n=8,flat=0,ph=0)=>memo('c'+rt+n+flat+ph,()=>{const v=[],N=[],k=1-rt;for(let i=0;i<n;i++){const a=i/n*6.2832+ph,b=(i+1)/n*6.2832+ph,p=(q,r,y)=>[Math.cos(q)*r,y,Math.sin(q)*r],m=q=>norm([Math.cos(q),k,Math.sin(q)]);v.push(p(a,1,0),p(b,1,0),p(b,rt,1),p(a,1,0),p(b,rt,1),p(a,rt,1));N.push(m(a),m(b),m(b),m(a),m(b),m(a));v.push([0,0,0],p(a,1,0),p(b,1,0));N.push([0,-1,0],[0,-1,0],[0,-1,0]);if(rt){v.push([0,1,0],p(a,rt,1),p(b,rt,1));N.push([0,1,0],[0,1,0],[0,1,0])}}return{v,N,flat,c:[0,.4,0]}});
const Ico=(d=1,flat=0,lump=0,seed=0)=>memo('i'+d+flat+lump+seed,()=>{const t=1.618,P=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(norm);let f=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]].map(a=>a.map(i=>P[i]));const mid=(a,b)=>norm([a[0]+b[0],a[1]+b[1],a[2]+b[2]]);for(let k=0;k<d;k++)f=f.flatMap(([a,b,c])=>{const x=mid(a,b),y=mid(b,c),z=mid(c,a);return[[a,x,z],[x,b,y],[z,y,c],[x,y,z]]});
  const v=f.flat();return{v:lump?v.map(p=>{const h=1+(hash(p[0]*50+99,p[1]*50+p[2]*171,seed)-.5)*lump;return p.map(a=>a*h)}):v,N:v,flat}});
const Tor=(r=.3,n=12,m=6)=>memo('t'+r+n+m,()=>{const v=[],N=[],p=(i,j)=>{const a=i/n*6.2832,b=j/m*6.2832;v.push([Math.cos(a)*(1+r*Math.cos(b)),r*Math.sin(b),Math.sin(a)*(1+r*Math.cos(b))]);N.push([Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)])};for(let i=0;i<n;i++)for(let j=0;j<m;j++){p(i,j);p(i+1,j);p(i+1,j+1);p(i,j);p(i+1,j+1);p(i,j+1)}return{v,N}});
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
// Template: shapes with colours, baked once, then drawn or stamped into the ground chunks
class Tpl{constructor(){this.d=[]}
  add(pr,col,x=0,y=0,z=0,sx=1,sy=sx,sz=sx,o={}){const m=trs(x,y,z,o.rx||0,o.ry||0,o.rz||0,sx,sy,sz),r=trs(0,0,0,o.rx||0,o.ry||0,o.rz||0),c=rgb(col),c2=o.top?rgb(o.top):c,V=pr.v,f=pr.flat||o.flat,ctr=pr.c||[0,0,0],C=apply(m,...ctr);
    for(let i=0;i<V.length;i+=3){const p=[0,1,2].map(k=>apply(m,...V[i+k]));let n;if(f){n=norm(cross([p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]],[p[2][0]-p[0][0],p[2][1]-p[0][1],p[2][2]-p[0][2]]));if(dot(n,[p[0][0]+p[1][0]+p[2][0]-3*C[0],p[0][1]+p[1][1]+p[2][1]-3*C[1],p[0][2]+p[1][2]+p[2][2]-3*C[2]])<0)n=n.map(a=>-a);if(o.up)n=[0,1,0]}
      const j=o.vary?1+(hash(i,V.length,col.length+x*9)-.5)*o.vary:1;for(let k=0;k<3;k++){let q=n;if(!q){const u=pr.N[i+k];q=norm(apply(r,u[0]/sx,u[1]/sy,u[2]/sz).slice(0,3))}const t=o.top?Math.min(1,Math.max(0,V[i+k][1]*.5+.5)):0;this.d.push(p[k][0],p[k][1],p[k][2],q[0],q[1],q[2],o.sway?o.sway*(o.tip?V[i+k][1]:1):0,...[0,1,2].map(w=>Math.min(255,(c[w]+(c2[w]-c[w])*t)*j)),o.glow||0)}}return this}
  stamp(b,x,y,z,ry=0,s=1,tint=1){const c=Math.cos(ry),q=Math.sin(ry),d=this.d;for(let i=0;i<d.length;i+=11)b.v(x+(d[i]*c+d[i+2]*q)*s,y+d[i+1]*s,z+(-d[i]*q+d[i+2]*c)*s,d[i+3]*c+d[i+5]*q,d[i+4],-d[i+3]*q+d[i+5]*c,d[i+6],Math.min(255,d[i+7]*tint),Math.min(255,d[i+8]*tint),Math.min(255,d[i+9]*tint),d[i+10])}
  mesh(){const b=new Bld(this.d.length/11|0||1);this.stamp(b,0,0,0);return upload(b)}}
const QUAD=(()=>{const b=new Bld(6);for(const[x,z]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])b.v(x,0,z,0,1,0,0,255,255,255,0);return upload(b)})();
// Shadow map
const SH={n:Math.min(innerWidth,innerHeight)<600?1024:2048,on:1};SH.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,SH.tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SH.n,SH.n,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
SH.fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,SH.fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,SH.tex,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
// Particle buffer
const PB={b:new Bld(700)};PB.m=upload(PB.b);
GLC.addEventListener('webglcontextlost',e=>{e.preventDefault();const n=document.getElementById('nogl');n.hidden=false;n.textContent='The 3D view was interrupted. Reload the page to carry on from your last save.'});
