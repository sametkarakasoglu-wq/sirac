/* SİRÂC yaprağı: mushaf sayfasını resme çevirir, tek parça bir kâğıt gibi büküp çevirir (WebGL2) */
window.YAPRAK=(()=>{'use strict';
const G={};const yuk=()=>Promise.all(['m-acilis','m-kagit','m-cerceve','m-serlevha','m-altin'].map(n=>G[n]?0:new Promise(r=>{const i=new Image;i.onload=()=>{G[n]=i;r()};i.onerror=r;i.src=`gorsel/${n}.webp`})));
const hazirMi=()=>['m-acilis','m-kagit','m-cerceve','m-serlevha','m-altin'].every(n=>G[n]);
const DIK=(x,g,r)=>{for(const[o,c]of r)g.addColorStop(o,c);return g};
/* sayfa ögesi (yerleşmiş hâlde) -> tuval */
function resim(e,d){const B=e.getBoundingClientRect(),w=B.width,h=B.height;if(!w||!hazirMi())return null;const pw=w,c=document.createElement('canvas');c.width=Math.round(w*d);c.height=Math.round(h*d);const x=c.getContext('2d');x.scale(c.width/w,c.height/h);const sol=e.classList.contains('sol'),acs=e.classList.contains('acs'),R=q=>{const r=q.getBoundingClientRect();return[r.left-B.left,r.top-B.top,r.width,r.height]};
 const kagit=(a,b,ww,hh,ox,oy)=>{const k=G['m-kagit'],s=420,t=s*k.height/k.width;x.save();x.beginPath();x.rect(a,b,ww,hh);x.clip();x.fillStyle='#eee1c6';x.fillRect(a,b,ww,hh);for(let i=a+ox-s;i<a+ww;i+=s)for(let j=b+oy-t;j<b+hh;j+=t)if(i+s>a&&j+t>b)x.drawImage(k,i,j,s+.5,t+.5);x.restore()};
 if(acs){x.save();if(sol){x.translate(w,0);x.scale(-1,1)}x.drawImage(G['m-acilis'],0,0,w,h);x.restore()}else kagit(0,0,w,h,sol?130:0,sol?60:0);
 const cer=e.querySelector('.cer');if(cer){const[a,b,ww,hh]=R(cer),bw=parseFloat(getComputedStyle(cer).borderTopWidth),K=G['m-cerceve'],s=62;
  if(acs){x.save();x.shadowColor='rgba(20,12,0,.5)';x.shadowBlur=18*d;x.shadowOffsetY=6*d;x.fillStyle='#eee1c6';x.fillRect(a,b,ww,hh);x.restore();kagit(a+bw,b+bw,ww-2*bw,hh-2*bw,0,0);x.strokeStyle='#b98f45';x.lineWidth=1.5;x.strokeRect(a-.75,b-.75,ww+1.5,hh+1.5)}
  else for(const[g,r]of[['#23407a',3.5],['#f1e4c8',2.5],['#a97b36',1]]){x.fillStyle=g;x.fillRect(a-r,b-r,ww+2*r,r);x.fillRect(a-r,b+hh,ww+2*r,r);x.fillRect(a-r,b,r,hh);x.fillRect(a+ww,b,r,hh)}
  const iw=K.width,ih=K.height,ks=(sx,sy,dx,dy)=>x.drawImage(K,sx,sy,s,s,dx,dy,bw,bw);ks(0,0,a,b);ks(iw-s,0,a+ww-bw,b);ks(0,ih-s,a,b+hh-bw);ks(iw-s,ih-s,a+ww-bw,b+hh-bw);
  const o=bw/s,yt=Math.max(1,Math.round((ww-2*bw)/((iw-2*s)*o))),dt=Math.max(1,Math.round((hh-2*bw)/((ih-2*s)*o))),yw=(ww-2*bw)/yt,dh=(hh-2*bw)/dt;
  for(let i=0;i<yt;i++){x.drawImage(K,s,0,iw-2*s,s,a+bw+i*yw,b,yw+.3,bw);x.drawImage(K,s,ih-s,iw-2*s,s,a+bw+i*yw,b+hh-bw,yw+.3,bw)}for(let i=0;i<dt;i++){x.drawImage(K,0,s,s,ih-2*s,a,b+bw+i*dh,bw,dh+.3);x.drawImage(K,iw-s,s,s,ih-2*s,a+ww-bw,b+bw+i*dh,bw,dh+.3)}
  const A=a+bw,C=b+bw,W=ww-2*bw,H=hh-2*bw;x.lineWidth=1.5;x.strokeStyle='#b98f45';x.strokeRect(A+.75,C+.75,W-1.5,H-1.5);x.lineWidth=2;x.strokeStyle='rgba(241,228,200,.7)';x.strokeRect(A+2.5,C+2.5,W-5,H-5);x.lineWidth=.8;x.strokeStyle='#23407a';x.strokeRect(A+3.9,C+3.9,W-7.8,H-7.8);
  for(const[p,q,r,t,u]of[[A,C,A+26,C,0],[A+W,C,A+W-26,C,0],[A,C,A,C+26,1],[A,C+H,A,C+H-26,1]]){x.fillStyle=DIK(x,x.createLinearGradient(p,q,r,t),[[0,'rgba(150,105,50,.11)'],[1,'rgba(150,105,50,0)']]);x.fillRect(A,C,W,H)}}
 e.querySelectorAll('.slv').forEach(q=>{const[a,b,ww,hh]=R(q);x.save();x.shadowColor='rgba(60,30,0,.4)';x.shadowBlur=5*d;x.shadowOffsetY=2*d;x.fillStyle='#8d6530';x.fillRect(a-1,b-1,ww+2,hh+2);x.restore();x.drawImage(G['m-serlevha'],a,b,ww,hh)});
 e.querySelectorAll('.dr').forEach(q=>{const[a,b,ww]=R(q),r=ww/2,X=a+r,Y=b+r,t=(rr,f)=>{x.beginPath();x.arc(X,Y,rr,0,7);x.fillStyle=f;x.fill()};x.save();x.shadowColor='rgba(60,30,0,.45)';x.shadowBlur=2*d;x.shadowOffsetY=1.5*d;t(r+2.4,'#23407a');x.restore();t(r+1.8,'#dcb262');t(r+.8,'#5a3d14');x.save();x.beginPath();x.arc(X,Y,r,0,7);x.clip();const m=G['m-altin'];x.drawImage(m,X-20,Y-20*m.height/m.width,40,40*m.height/m.width);x.fillStyle=DIK(x,x.createRadialGradient(a+ww*.34,b+ww*.28,0,a+ww*.34,b+ww*.28,ww*.98),[[0,'rgba(255,252,232,.98)'],[.46,'rgba(255,234,170,.42)'],[1,'rgba(150,96,20,.22)']]);x.fillRect(a,b,ww,ww);x.restore()});
 /* yazı: her kelime tam kendi yerine */
 const yu=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),rg=document.createRange(),kel=/ \p{M}+|\S+/gu;let n;while(n=yu.nextNode()){const p=n.parentElement,st=getComputedStyle(p),ar=st.direction==='rtl';x.font=`${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;x.fillStyle=st.color;x.direction=ar?'rtl':'ltr';x.textAlign=ar?'right':'left';const as=x.measureText('ب').fontBoundingBoxAscent,sl=!!p.closest('.slv');let m;kel.lastIndex=0;while(m=kel.exec(n.data)){rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);/* durak işareti kendi boşluğunun üstünde durur */const du=m[0][0]===' ';if(du)rg.setEnd(n,m.index+1);const rr=rg.getClientRects(),r=rr[0];if(!r)continue;if(du){const t='\u00a0'+m[0].slice(1);x.fillText(t,r.left+x.measureText('\u00a0').width-B.left,r.top-B.top+as);continue}const X=(ar?r.right:r.left)-B.left,Y=r.top-B.top+as;if(sl){x.save();x.fillStyle='rgba(255,244,205,.9)';x.fillText(m[0],X,Y+1);x.restore()}x.fillText(m[0],X,Y)}}
 /* sırt gölgesi, ekrandaki sayfayla aynı */
 const s=[[0,'rgba(38,18,4,.72)'],[.035,'rgba(60,32,8,.34)'],[.09,'rgba(90,56,20,.12)'],[.19,'rgba(255,248,226,.16)'],[.38,'rgba(255,248,226,0)'],[.78,'rgba(90,56,20,.05)'],[1,'rgba(70,40,12,.24)']];x.fillStyle=DIK(x,sol?x.createLinearGradient(w,0,0,0):x.createLinearGradient(0,0,w,0),s);x.fillRect(0,0,w,h);return c}
/* ---- bükülen yaprak ---- */
const VS=`#version 300 es
in vec2 a;uniform vec2 S,C;uniform float D,t;uniform vec2 E;out vec2 u;out vec3 N,P;
const float PI=3.14159265;
void main(){float q=clamp(t*1.14-.14*(1.-a.y)*1.,0.,1.);q=mix(t,q,.75*sin(PI*t));float ph=PI*(1.-q),b=sin(PI*q);float a0=ph-b*.72,a1=ph+b*.60;
 float X=0.,Z=0.,n=a.x*40.,A=a0;for(int i=0;i<40;i++){float f=clamp(n-float(i),0.,1.);if(f<=0.)break;float s=(float(i)+.5)/40.;A=a0+(a1-a0)*pow(s,.8);X+=cos(A)*f/40.;Z+=sin(A)*f/40.;}
 Z=max(Z,0.)+.0015;vec3 p=vec3(X*S.x,(a.y-.5)*S.y,Z*S.x);P=p;N=vec3(-sin(A),0.,cos(A));u=a;
 vec2 o=vec2(p.x-C.x,p.y-C.y);float w=D-p.z;vec2 s=(vec2(C.x,C.y)+o*D/w);gl_Position=vec4(s/E*2.*w,(-p.z/D*.9)*w,w);}`;
const FS=`#version 300 es
precision highp float;in vec2 u;in vec3 N,P;out vec4 o;uniform sampler2D F,B;uniform float t,pw;
void main(){bool on=N.z<0.;vec2 a=vec2(1.-u.x,1.-u.y),b=vec2(u.x,1.-u.y);
 vec3 n=on?-N:N;vec3 c=on?texture(F,a).rgb:texture(B,b).rgb,k=on?texture(B,b).rgb:texture(F,a).rgb;
 vec3 l=normalize(vec3(-.42,.20,1.));float d=max(dot(n,l),0.)/l.z,kal=sin(3.14159*t);float ters=max(dot(-n,l),0.);
 float g=mix(1.,.34+.70*pow(d,.8),smoothstep(0.,.10,kal));float gz=P.z/pw;
 vec3 ic=c*g;ic+=c*vec3(1.,.74,.42)*ters*.55*kal;ic*=mix(vec3(1.),mix(vec3(1.),.72+.28*k*1.12,.55),kal);
 ic+=vec3(1.,.93,.78)*pow(max(dot(n,normalize(l+vec3(0.,0.,1.))),0.),38.)*.10*kal;ic*=1.+.06*gz;
 float kn=smoothstep(.985,1.,u.x)*kal;ic=mix(ic,vec3(1.,.90,.70),kn*.35);o=vec4(ic,1.);}`;
const GV=`#version 300 es
in vec2 a;uniform vec2 S,E;out vec2 u;void main(){u=vec2(a.x*2.-1.,a.y);gl_Position=vec4(vec2(u.x*S.x,(a.y-.5)*S.y)/E*2.,.95,1.);}`;
const GF=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D T;void main(){float g=texture(T,vec2(u.x*.5+.5,.5)).r;g*=smoothstep(-.02,.05,u.y)*smoothstep(1.02,.95,u.y);o=vec4(vec3(.07,.035,.01)*g*.0,g*.64);}`;
function kur(K){const c=document.createElement('canvas');c.className='ypc';const g=c.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,powerPreference:'high-performance'});if(!g)return null;
 const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x},pr=(v,f)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,v));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={};for(let i=0,n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i<n;i++){const q=g.getActiveUniform(p,i).name;u[q]=g.getUniformLocation(p,q)}return{p,u}};
 let A,Q;try{A=pr(VS,FS);Q=pr(GV,GF)}catch(e){console.warn('yaprak',e.message);return null}
 const nx=64,ny=10,v=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)v.push(i/nx,j/ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;ix.push(k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1)}
 const tm=(d,h)=>{const a=g.createVertexArray();g.bindVertexArray(a);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(d),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);if(h){g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(h),g.STATIC_DRAW)}return a},ag=tm(v,ix),kr=tm([0,0,1,0,0,1,1,1]);
 const an=g.getExtension('EXT_texture_filter_anisotropic'),dk=()=>{const t=g.createTexture();return t},F=dk(),B=dk(),T=dk();const bas=(t,k)=>{g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGB8,g.RGB,g.UNSIGNED_BYTE,k);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8)};
 const gl=new Uint8Array(128),gf=new Float32Array(128);
 /* yaprağın alttaki sayfalara düşen gölgesi */
 const golge=t=>{gf.fill(0);const ph=Math.PI*(1-t),b=Math.sin(Math.PI*t),a0=ph-b*.72,a1=ph+b*.6;let x=0,z=0;for(let i=0;i<48;i++){const s=(i+.5)/48,a=a0+(a1-a0)*Math.pow(s,.8);x+=Math.cos(a)/48;z+=Math.max(0,Math.sin(a))/48;const X=(x+z*.34)*64+64,g=1.4+z*22,h=(1-.55*Math.min(1,z))/g*2.1;for(let k=Math.max(0,X-3*g|0);k<Math.min(128,X+3*g);k++){const q=(k-X)/g;gf[k]+=h*Math.exp(-q*q*.5)*.42}}for(let k=0;k<128;k++)gl[k]=255*Math.min(.85,gf[k]*Math.min(1,b*2.2));g.bindTexture(g.TEXTURE_2D,T);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.R8,128,1,0,g.RED,g.UNSIGNED_BYTE,gl);for(const[p,q]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,p,q)};
 let pw=0,ph=0,ew=0,eh=0;const boy=(w,h)=>{const d=Math.min(2,devicePixelRatio||1);pw=w;ph=h;ew=w*2+80;eh=h+240;const W=Math.floor(ew*d),H2=Math.floor(eh*d);if(c.width!==W||c.height!==H2){c.width=W;c.height=H2;c.style.width=ew+'px';c.style.height=eh+'px';c.style.left='-40px';c.style.top='-120px'}};
 return{c,sayfalar(on,arka,w,h){boy(w,h);bas(F,on);bas(B,arka)},
  ciz(t,cx){g.viewport(0,0,c.width,c.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);golge(t);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.disable(g.DEPTH_TEST);g.useProgram(Q.p);g.uniform2f(Q.u.S,pw,ph);g.uniform2f(Q.u.E,ew,eh);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,T);g.uniform1i(Q.u.T,0);g.bindVertexArray(kr);g.drawArrays(g.TRIANGLE_STRIP,0,4);
   g.enable(g.DEPTH_TEST);g.useProgram(A.p);g.uniform2f(A.u.S,pw,ph);g.uniform2f(A.u.C,cx,0);g.uniform2f(A.u.E,ew,eh);g.uniform1f(A.u.D,pw*4.6);g.uniform1f(A.u.t,t);if(A.u.pw)g.uniform1f(A.u.pw,pw);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,F);g.uniform1i(A.u.F,0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,B);g.uniform1i(A.u.B,1);g.bindVertexArray(ag);g.drawElements(g.TRIANGLES,ix.length,g.UNSIGNED_SHORT,0)},
  sil(){g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)},bitir(){g.getExtension('WEBGL_lose_context')?.loseContext()}}}
return{resim,kur,yuk}})();
