/* SİRÂC ışık motoru: tek WebGL2 bağlamı, derinlik haritalı fotoğraf sahneleri.
   Kamera gerçek derinlikte ilerler, ışık yüzeylerin üstünde gezer, altın tozlar üç katmanda süzülür. */
window.ISIK=(function(){'use strict';
const sakin=!!window.SAKIN;
/* l: ışığın yeri, g: ışık gücü, r: huzme, s: sis, w: su çizgisi, y: yıldız, t: alev titremesi, c: bulut akışı, f: netlik derinliği, a: paralaks, m: kameranın girdiği nokta */
const S={kubbe:{l:[.5,.3],g:1.25,s:.12,f:.3,a:1.3,m:[.5,.25]},nur:{l:[.52,.32],g:.7,r:.16,t:1,s:.12,f:.9,a:1,m:[.52,.34]},cam:{l:[.55,.62],g:.7,r:.3,t:1,s:.1,f:.3,a:1.3,m:[.45,.45]},safak:{l:[.72,.42],g:.7,s:.3,c:1,f:.35,a:.45,m:[.5,.55]},
gece:{l:[.42,.58],g:.7,t:.45,s:.3,f:.45,a:1,m:[.42,.55]},ortakoy:{l:[.55,.55],g:.4,w:.86,s:.04,t:.2,f:.4,a:.45,m:[.5,.5]},bogaz:{l:[.6,.44],g:.6,w:.5,s:.35,c:.8,f:.2,a:.9,m:[.58,.45]},bulut:{l:[.7,.5],g:.7,s:.9,c:.7,f:.4,a:1.1,m:[.5,.5]},
gok:{l:[.5,.75],g:.4,y:1,s:.15,f:0,a:1.1,m:[.5,.4]},yildiz:{l:[.7,.75],g:.6,y:1,s:.2,c:.6,f:0,a:1.2,m:[.5,.45]},kum:{l:[.7,.3],g:1.1,s:.3,f:.5,a:1.2,m:[.5,.3]},isik:{l:[.4,.42],g:.7,r:.75,s:.45,f:.6,a:1.2,m:[.42,.45]},orman:{l:[.4,.26],g:.6,r:.7,s:.5,f:.5,a:1.1,m:[.4,.35]},
elhamra:{l:[.5,.3],g:.7,w:.55,s:.18,f:.4,a:1.1,m:[.5,.42]},kudus:{l:[.5,.36],g:.8,s:.1,c:.4,f:.7,a:.45,m:[.5,.42]},sam:{l:[.6,.5],g:.5,w:.84,t:.25,s:.12,f:.4,a:1,m:[.55,.45]},kurtuba:{l:[.5,.35],g:.8,r:.35,s:.2,f:.6,a:1.2,m:[.5,.45]},semerkant:{l:[.5,.45],g:.8,s:.2,c:.3,f:.5,a:1.2,m:[.5,.55]},rumeli:{l:[.6,.35],g:.6,w:.86,s:.35,c:.6,f:.3,a:1,m:[.6,.45]},celile:{l:[.4,.3],g:.8,s:.4,c:.7,f:.3,a:1.1,m:[.45,.45]},kabe:{l:[.55,.45],g:.9,s:.12,f:.8,a:1.1,m:[.5,.45]},hol:{l:[.75,.5],g:.8,r:.5,s:.25,f:.4,a:1.2,m:[.3,.6]},mushaf:{l:[.5,.4],g:1,r:.12,s:.15,f:.9,a:1.2,m:[.5,.5]},kubbeler:{l:[.45,.35],g:.7,s:.7,c:.4,f:.3,a:1.2,m:[.52,.5]},
hamra:{l:[.7,.3],g:.8,r:.3,s:.15,f:.5,a:.45,m:[.5,.5]},siluet:{l:[.6,.3],g:.6,s:.3,c:.6,f:.2,a:1,m:[.5,.45]},kubbeici:{l:[.55,.2],g:1.1,s:.12,f:.3,a:1.3,m:[.55,.25]},ayasofya:{l:[.4,.4],g:.9,r:.45,s:.2,f:.4,a:1.2,m:[.4,.45]},hasan:{l:[.5,.75],g:.9,r:.35,s:.2,f:.4,a:.4,m:[.5,.6]},
buhara:{l:[.75,.35],g:.7,s:.15,c:.2,f:.4,a:1.1,m:[.45,.4]},emevi:{l:[.7,.25],g:.7,r:.2,t:.4,s:.2,f:.3,a:.7,m:[.45,.5]},brunei:{l:[.55,.3],g:.5,w:.56,t:.2,s:.12,f:.3,a:1,m:[.55,.4]},isfahan:{l:[.5,.4],g:.9,s:.12,f:.4,a:1.2,m:[.5,.45]},'g-imsak':{l:[.42,.47],g:.45,w:.66,s:.2,c:.6,f:.1,a:.8,m:[.4,.45]},'g-gunes':{l:[.48,.40],g:.7,r:.35,w:.77,s:.5,c:.4,f:.1,a:.6,m:[.48,.42]},'g-ogle':{l:[.72,.42],g:.35,r:.2,s:0,c:.7,f:.1,a:.9,m:[.6,.4]},'g-ikindi':{l:[.51,.36],g:.6,w:.49,s:.12,f:.15,a:.9,m:[.51,.42]},'g-aksam':{l:[.45,.7],g:.55,s:.15,c:.8,f:.25,a:1.1,m:[.5,.55]},'g-alaca':{l:[.4,.38],g:.5,w:.44,s:.15,c:.6,f:.1,a:.8,m:[.45,.4]},gunbatim:{l:[.62,.55],g:.7,w:.62,s:.25,c:.6,f:.2,a:1,m:[.6,.5]},
samanyolu:{l:[.6,.3],g:.6,y:1,s:.12,f:0,a:1.1,m:[.55,.35]},kumul:{l:[.7,.25],g:.9,s:.35,c:.3,f:.4,a:1.2,m:[.5,.4]},fener:{l:[.55,.56],g:.7,t:1,s:.2,f:.8,a:.3,m:[.55,.5]},lambalar:{l:[.55,.55],g:.7,t:.8,s:.25,f:.4,a:.4,m:[.5,.5]},kayrevan:{l:[.6,.2],g:.7,t:.4,r:.2,s:.2,f:.4,a:.4,m:[.5,.55]},
suleymaniye:{l:[.6,.25],g:.6,w:.78,s:.3,c:.4,f:.3,a:1,m:[.5,.35]},pencere:{l:[.5,.4],g:.9,s:.3,c:.2,f:.7,a:1.3,m:[.5,.5]},nar:{l:[.4,.45],g:.8,r:.2,s:.15,f:.9,a:.6,m:[.45,.5]},sutun:{l:[.6,.3],g:.8,r:.35,s:.2,f:.6,a:1.3,m:[.5,.45]},bulutisik:{l:[.5,.6],g:.8,r:.6,s:.3,c:.8,f:.1,a:1,m:[.5,.55]}};
const VS=`#version 300 es
in vec2 a;out vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform sampler2D T,H;uniform vec2 kap,cam,odak,lp,boy,parmak;uniform float zum,dol,t,amp,lod,ray,sis,su,yil,alev,bul,fok,bula,guc,gor,pg,prl;uniform vec3 glg;
float rs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rs(i),rs(i+vec2(1,0)),f.x),mix(rs(i+vec2(0,1)),rs(i+1.),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.3)*.28+ns(p*4.3+1.7)*.17;}
float D(vec2 p){return textureLod(H,p,0.).r;}
vec2 P(float h){vec2 e=(v-.5)*kap/zum;vec2 c=.5+(odak-.5)*(1.-1./zum);return c+(e-(odak-c)*0.)/(1.+dol*h*h+dol*.25)+(odak-c)*(1.-1./(1.+dol*.25))*.6+cam*(h-.35)*amp;}
void main(){
 float st=1./14.,h=1.;vec2 p=v;for(int i=0;i<14;i++){p=P(h);if(D(p)>=h)break;h-=st;}
 h=max(h,0.);float a=h,b=min(h+st,1.);for(int i=0;i<4;i++){float m=(a+b)*.5;if(D(P(m))>=m)a=m;else b=m;}p=P(a);float d=D(p);
 float uzak=1.-smoothstep(.0,.05,d);
 /* gök kayarken minareyi, kubbeyi kopyalamasın: kayacağı yer de gök olmalı */if(bul>0.){float ks=uzak*bul*(sin(t*.045)*.014+(fb(p*5.+t*.03)-.5)*.004),kd=max(D(p+vec2(ks,0.)),max(D(p+vec2(ks*1.6,.004)),D(p+vec2(ks*.5,0.))));p.x+=ks*(1.-smoothstep(.0,.03,kd));}
 if(su>0.){float k=smoothstep(su,su+.02,p.y);float q=(p.y-su)*9.;p.x+=k*sin(p.y*210./(1.+q)+t*1.7+ns(p*vec2(30,60)+t*.5)*4.)*.0021*(1.+q*.6);p.y+=k*(ns(vec2(p.x*24.,p.y*90./(1.+q)-t*.7))-.5)*.006;}
 float L=lod+bula*(1.2+abs(d-fok)*3.6)+abs(d-fok)*.55;
 vec3 c=textureLod(T,p,L).rgb;float y=dot(c,vec3(.3,.59,.11));
 /* kabartma ışığı: derinlik + doku eğimi */
 vec2 e=vec2(1./420.,0.);vec2 g=vec2(D(p+e.xy)-D(p-e.xy),D(p+e.yx)-D(p-e.yx));
 vec2 e2=e*.6;vec3 lm=vec3(.3,.59,.11);float dl=max(lod,1.);vec2 gt=vec2(dot(textureLod(T,p+e2.xy,dl).rgb-textureLod(T,p-e2.xy,dl).rgb,lm),dot(textureLod(T,p+e2.yx,dl).rgb-textureLod(T,p-e2.yx,dl).rgb,lm));
 vec3 n=normalize(vec3(-g*3.2-gt*.55,.42));
 vec2 q=(lp-p)*vec2(1.,1.5);float r2=dot(q,q);vec3 l=normalize(vec3(q,.32));float df=max(dot(n,l),0.),at=exp(-r2*7.),sp=pow(max(dot(n,normalize(l+vec3(0,0,1))),0.),26.);
 vec3 al=vec3(1.,.76,.42);float yz=.25+.75*smoothstep(.0,.1,d);
 c+=c*al*df*at*guc*(1.7-1.2*smoothstep(.45,.9,y))*yz+al*sp*at*guc*y*.75*yz;c*=1.-.16*(1.-at)*guc;
 vec2 pq=(parmak-p)*vec2(1.,1.5);float pa=exp(-dot(pq,pq)*16.)*pg;vec3 pl=normalize(vec3(pq,.2));c+=(c*1.7+.018)*al*pa*max(dot(n,pl),0.);
 /* alev */
 float sc=smoothstep(.5,.9,c.r)*smoothstep(.02,.3,c.r-c.b);vec2 hc=p*vec2(5.,6.);float ti=ns(hc+vec2(t*2.6,-t*3.7))*.6+ns(hc*1.7+vec2(-t*6.1,t*7.3))*.4;
 c*=1.+sc*alev*(ti-.62)*.6;
 vec3 hb=textureLod(T,p,5.2).rgb;float hy=max(hb.r-.22,0.);c+=hb*vec3(1.1,.8,.5)*hy*(alev*(.12+ti*.5)+.22)*(1.-smoothstep(.35,.9,y));
 /* yıldız */
 if(yil>0.){vec3 or=textureLod(T,p,3.).rgb;float s=smoothstep(.07,.3,y-dot(or,lm))*uzak;c+=c*s*yil*(2.2*pow(ns(vec2(rs(floor(p*90.))*80.+t*1.1,3.)),3.)-.25);}
 /* huzme */
 if(ray>0.){vec2 dp=(lp-p)/11.;vec2 k=p+dp*rs(v*boy+t)*.9;float ac=0.,w=1.;for(int i=0;i<10;i++){k+=dp;vec3 s=textureLod(T,k,3.5).rgb;ac+=max(dot(s,lm)-.34,0.)*w;w*=.91;}vec2 yn=normalize(lp-p+1e-4);ac*=.55+.75*ns(yn*4.5+vec2(t*.09,9.));c+=vec3(1.,.84,.58)*ac*ray*.32*(.6+.4*(1.-d));}
 /* sis */
 if(sis>0.){float f=fb(vec2(p.x*2.6-t*.035-d*.8,p.y*5.+t*.012))*fb(vec2(p.x*1.3+t*.02,p.y*2.4)+4.);float bant=smoothstep(.25,.75,p.y)*(1.-smoothstep(.85,1.05,p.y)*.6);vec3 sr=mix(vec3(.30,.40,.48),hb*1.5+vec3(.10,.08,.05),.55);c+=sr*f*sis*bant*(1.-d*.85)*1.15*(.35+at);}
 c*=prl;/* tek film rengi: gölgeler gece mavisi, ışıklar kandil sarısı */{float Yf=dot(c,vec3(.3,.59,.11));c=mix(vec3(Yf),c,.80);c=mix(c,c*mix(glg,vec3(1.09,1.,.86),smoothstep(.08,.55,Yf)),.55);}c*=1.-dot((v-.5)*vec2(.9,1.),(v-.5)*vec2(.9,1.))*.55;float pk=max(max(c.r,c.g),c.b);c*=pk>.72?(.72+.26*(1.-exp(-(pk-.72)*1.6)))/pk:1.;c+=(rs(v*boy+fract(t))-.5)*.022;
 float al2=1.;if(gor<1.){float m=fb(v*vec2(3.,4.)+2.)*.5+(1.-d)*.25+length((v-lp)*vec2(1.,1.6))*.4;al2=smoothstep(m-.18,m+.18,gor*1.6-.2);c+=al*exp(-pow((gor*1.6-.2-m)*7.,2.))*.10;}
 /* ince kum: gökyüzünde basamak görünmesin */c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/170.;o=vec4(max(c,0.)*al2,al2);}`;
/* saray kapısı: Topkapı Sarayı Bağdat Köşkü kapısının fotoğrafı, üstünde yükseklik haritalı altın logo */
const FS2=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D T,H,C;uniform vec2 boy,cam;uniform float t,ac,acik,uzak;
const float HD=1.06,WD=.6678;const vec2 LC=vec2(0.,.0),LB=vec2(.40,.5859);
float rs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rs(i),rs(i+vec2(1,0)),f.x),mix(rs(i+vec2(0,1)),rs(i+1.),f.x),f.y);}
vec3 lg(vec2 p,float l){vec2 u=(p-LC)/LB+.5;if(any(lessThan(u,vec2(.002)))||any(greaterThan(u,vec2(.998))))return vec3(0.);return textureLod(H,u,l).rgb;}
vec3 kp(vec2 p,float l){return textureLod(T,clamp(p/vec2(WD,HD)+.5,.001,.999),l).rgb;}
float Y(vec2 p){vec3 g=lg(p,.6);float b=smoothstep(.1,.9,lg(p,2.6).b);return dot(kp(p,1.6),vec3(.3,.5,.2))*.0042*(1.-b)+b*.017+g.r*.0125;}
vec4 ciz(vec2 of){vec2 q=(v+of/boy-.5)*vec2(boy.x/boy.y,1.);vec2 km=cam*.24;vec3 ro=vec3(km,-2.2-uzak),rd=normalize(vec3(q-km,2.2));float oz=(2.2+uzak)/2.2;vec2 wd=km+(q-km)*oz;
 float ti=.86+.14*ns(vec2(t*4.,1.))+.08*ns(vec2(t*11.,5.));vec3 fl=vec3(LC+vec2(0.,-.1045),-.055);
 vec3 c=vec3(0.);float al=0.,en=1e9;float th=acik;
 for(int k=0;k<2;k++){float sg=k==0?-1.:1.;vec3 hn=vec3(sg*WD*.5,0.,0.);float cs=cos(th),sn=sin(th);
  vec3 a=ro-hn;vec3 A=vec3(a.x*cs-sg*a.z*sn,a.y,sg*a.x*sn+a.z*cs)+hn,R=vec3(rd.x*cs-sg*rd.z*sn,rd.y,sg*rd.x*sn+rd.z*cs);
  float TH=.034;
  if(abs(R.z)>1e-4){float t1=(-.034-A.z)/R.z,t0=(-A.z)/R.z;vec3 p=A+R*max(t1,0.);if(t0>0.&&R.z>0.){vec3 st=(A+R*t0-p)/15.;float hh=.034;int i=0;for(;i<15;i++){p+=st;if(-p.z<=Y(p.xy))break;}vec3 lo=p-st,hi=p;for(int m=0;m<4;m++){vec3 md=(lo+hi)*.5;if(-md.z<=Y(md.xy))hi=md;else lo=md;}p=hi;
   float dd=dot(p-A,R);bool ic=(k==0?(p.x<=-.0158&&p.x>=-WD*.5-.004):(p.x>-.0158&&p.x<=WD*.5+.004))&&abs(p.y)<HD*.5;
   if(ic&&dd<en){en=dd;al=1.;vec2 s=p.xy;vec3 g=lg(s,.3),pl=lg(s,2.6);vec3 tx=kp(s,.0);
    float e=.0011;vec3 n=normalize(vec3(-(Y(s+vec2(e,0))-Y(s-vec2(e,0))),-(Y(s+vec2(0,e))-Y(s-vec2(0,e))),-2.*e*1.15));
    if(abs(s.x)<.096&&s.y>-.152&&s.y<.012){float k=.0042;float hx=(lg(s+vec2(k,0),2.8).r-lg(s-vec2(k,0),2.8).r)+(lg(s+vec2(k*.5,0),2.8).r-lg(s-vec2(k*.5,0),2.8).r),hy=(lg(s+vec2(0,k),2.8).r-lg(s-vec2(0,k),2.8).r)+(lg(s+vec2(0,k*.5),2.8).r-lg(s-vec2(0,k*.5),2.8).r);vec3 yn=normalize(vec3(-hx*.0125,-hy*.0125,-3.*k*.8));n=normalize(mix(n,yn,smoothstep(.3,.8,g.g)));}/* Nûn: pürüzsüz altın */
    vec3 L1=vec3(sin(t*.42-1.)*.34+cam.x*.25,-.30+sin(t*.31)*.12+cam.y*.2,-.34),d1=L1-p,d2=fl-p;float r1=dot(d1,d1),r2=dot(d2,d2);vec3 l1=normalize(d1),l2=normalize(d2);
    float sh=1.;{vec3 sp=p-vec3(0,0,.0015);vec3 sv=l1*(.05/max(-l1.z,.15))/9.;for(int m=0;m<9;m++){sp+=sv;sh=min(sh,1.-smoothstep(0.,.004,Y(sp.xy)+sp.z));}}
    float yay=smoothstep(0.,1.,ac*1.9-length(p.xy-fl.xy)*1.7);float gl1=smoothstep(.25,1.,ac);
    vec3 I1=vec3(1.,.80,.54)*gl1*(.16/(r1+.09))*sh,I2=vec3(1.,.72,.40)*ti*yay*(.0095/(r2+.0075));
    vec3 vv=-R,h1=normalize(l1+vv),h2=normalize(l2+vv);float D1=max(dot(n,l1),0.),D2=max(dot(n,l2),0.),S1=max(dot(n,h1),0.),S2=max(dot(n,h2),0.);
    float au=smoothstep(.25,.75,g.g),en2=smoothstep(.35,.7,pl.b);
    float ps=smoothstep(.17,.42,dot(tx,vec3(.33)))*(1.-smoothstep(.03,.16,max(tx.r,max(tx.g,tx.b))-min(tx.r,min(tx.g,tx.b))));
    vec3 ir=.5+.5*cos(6.283*(vec3(0.,.33,.67)+dot(n,vv)*1.6+s.x*3.1+s.y*1.7+cam.x*.8+t*.05+ns(s*70.)*.8));
    vec3 kc=pow(tx,vec3(1.15))*(I1*(D1*2.1+.16)+I2*(D2*2.6+.12))+ps*(ir*.55+.45)*(I1*pow(S1,18.)*.9+I2*pow(S2,12.)*1.1)*.8+(1.-ps)*I1*pow(S1,40.)*.16;
    /* sedef: kendi beyazı ve gökkuşağı parıltısı */
    {float li=dot(I1,vec3(.4));vec3 sd=pow(tx,vec3(1.08))*vec3(1.,.985,.945);kc=mix(kc,sd*(gl1*.72+li*(D1*1.7+.25))+(ir*.22+.68)*(li*pow(S1,16.)*1.1+dot(I2,vec3(.4))*pow(S2,12.)*.9)+(ir-.5)*sd*.09*gl1,ps*.86);}
    float golge=1.-.72*smoothstep(.0,.8,lg(s-vec2(.006,-.010),4.2).b)*(1.-en2);kc*=golge;
    vec3 mn=vec3(.010,.066,.055)*(I1*(D1*1.5+.25)+I2*(D2*1.2+.3)+.16*gl1)*1.9+vec3(.8,1.,.9)*(I1*pow(S1,60.)*.35)+pow(1.-max(dot(n,vv),0.),4.)*vec3(.05,.09,.08)*gl1;
    vec3 rf=reflect(R,n);float ev=.20+.95*pow(.5+.5*sin(rf.y*7.+rf.x*4.+t*.35),3.)+.5*smoothstep(.2,.9,-rf.y);
    vec3 av=vec3(1.,.76,.38)*(I1*(D1*1.05+.16)+I2*(D2*1.2+.2)+vec3(.34,.30,.24)*gl1)*(.46+ev*.70)+vec3(1.,.88,.60)*(I1*pow(S1,34.)*1.7+I2*pow(S2,22.)*1.1);
    c=mix(mix(kc,mn,en2),av,au);
    float bn=1.-smoothstep(0.,.012,abs(s.x+.0158));c*=1.-.35*bn*(1.-en2);
    float kl=smoothstep(.02,.0,abs(p.x-sg*WD*.5));c*=1.-kl*.8;c*=mix(1.,.30+.70*cs*cs,smoothstep(.0,.6,th));
   }}}
  /* kanadın kalınlığı */
  if(th>.01&&abs(R.x)>1e-4){float X=-.0158;float tk=(X-A.x)/R.x;vec3 p=A+R*tk;if(tk>0.&&tk<en&&p.z>=0.&&p.z<=TH&&abs(p.y)<HD*.5){en=tk;al=1.;float w=.5+.5*ns(vec2(p.y*9.,p.z*160.));c=vec3(.20,.095,.04)*w*(.35+smoothstep(.05,.9,th)*1.9);}}
 }
 if(al<.5){float dv=max(abs(q.x)/(WD*.5*2.2/(2.2+uzak)),abs(q.y)/(HD*.5*2.2/(2.2+uzak)));vec2 w=wd;bool dis=abs(w.x)>WD*.5||abs(w.y)>HD*.5;
  if(dis&&th<1.4){float m=ns(w*vec2(9.,5.))*.6+ns(w*31.)*.4;float kn=max(abs(w.x)-WD*.5,abs(w.y)-HD*.5);float pr=smoothstep(.0,.004,kn)*(1.-smoothstep(.018,.022,kn));vec3 tas=vec3(.115,.108,.098)*(.55+m*.6)+vec3(.03)*smoothstep(.52,.5,abs(fract(w.y*3.2)-.5));vec2 cu=vec2(abs(w.x)-.44,w.y+.53)/.50;vec2 cf=fract(cu);vec3 ci=textureLod(C,cf,.8).rgb;float cl=dot(ci,vec3(.33)),cn=dot(textureLod(C,cf+vec2(.004,.005),1.).rgb,vec3(.33))-cl;float pn=smoothstep(.432,.436,abs(w.x));c=mix(tas,pow(ci,vec3(1.35))*.62*(1.+cn*1.4),pn);
   vec2 L1=vec2(sin(t*.42-1.)*.34+cam.x*.25,-.12);float dl=dot(w-L1,w-L1);float ay=exp(-dl*1.5);c*=.16+1.15*ay;c+=vec3(1.,.8,.5)*pn*pow(max(1.-abs(dot(normalize(w-L1+1e-4),vec2(.6,-.8))+cn*2.),0.),6.)*.05*ay;c*=1.-.75*(1.-smoothstep(0.,.05,kn-.02));c*=1.-.6*exp(-pow((abs(w.x)-.434)*130.,2.));c=mix(c,vec3(.80,.54,.22)*(.16+.62*pow(clamp(sin(clamp(kn/.02,0.,1.)*3.1416),0.,1.),1.5)+.10*ns(vec2(w.y*3.,kn*400.)))*(.45+.75*ay),pr);c*=smoothstep(.2,1.,ac)*.9;al=1.;}
  else{float g=smoothstep(.0,.5,th);vec3 is=mix(vec3(1.,.66,.26),vec3(1.,.93,.76),exp(-dot(q,q)*5.));float per=1.-smoothstep(.75,1.45,th);al=per*g;c=is*al*(1.05+.25*ti);}}
 /* aralıktan taşan ışık */
 float ar=sin(min(th,1.57))*WD*.5;float yk=exp(-pow(max(abs(q.x)-ar*.9,0.)*(38.-th*14.),1.))*smoothstep(0.,.06,th)*(1.-smoothstep(.9,1.6,th));c+=vec3(1.,.68,.30)*yk*(.40+.3*ns(vec2(q.y*7.,t*.7)));al=max(al,yk*.6);
 /* alev */
 vec2 fw=wd-fl.xy;float yan=smoothstep(.02,.16,ac)*(1.-smoothstep(.02,.35,th));
 {float bo=.108*(1.+.10*(ns(vec2(t*3.1,8.))-.5)+.05*(ns(vec2(t*9.,2.))-.5))*(.35+.65*yan);float hh=(.040-fw.y)/bo,h1=clamp(hh,0.,1.);
  float ru=(ns(vec2(t*.9,3.))-.5)*.030+(ns(vec2(t*2.6,11.))-.5)*.012;float dl=(ns(vec2(h1*2.6-t*2.3,5.))-.5)*.016+(ns(vec2(h1*6.5-t*4.2,9.))-.5)*.006;float x=fw.x-ru*h1*h1-dl*h1*h1*1.3;
  float en3=.0262*pow(max(h1,1e-4),.50)*pow(1.-h1,1.02)*1.62*(1.+.05*(ns(vec2(t*5.,1.))-.5));float dd=abs(x)/max(en3,1e-4);
  float yum2=mix(.30,.62,h1);float gv=(1.-smoothstep(1.-yum2,1.12,dd))*smoothstep(-.012,.045,hh)*(1.-smoothstep(.86,1.0,hh));
  float cek=1.-smoothstep(.05,.86,dd);float ort2=smoothstep(.06,.34,h1)*(1.-smoothstep(.50,.93,h1));
  vec3 dis=mix(vec3(1.,.50,.10),vec3(1.,.27,.03),smoothstep(.45,1.,h1));vec3 icr=mix(vec3(1.,.80,.36),vec3(1.,.96,.80),ort2);
  vec3 al2=mix(dis,icr,clamp(cek*(.30+.85*ort2),0.,1.));
  /* fitil çevresi: saydam, dibinde mavi */
  float dip=1.-smoothstep(.02,.24,h1);al2=mix(al2,mix(vec3(.55,.24,.10),vec3(.12,.26,.95),smoothstep(.25,.95,dd+.25*(1.-h1*5.))),dip*.86);
  float dn=mix(1.,.50+.30*dd,dip)*mix(1.,.70,smoothstep(.75,1.,h1));float A2=gv*dn*yan;
  c=mix(c,al2*(1.02+.30*cek*ort2),A2)+vec3(1.,.52,.16)*exp(-max(dd-.7,0.)*2.4)*smoothstep(-.10,.25,hh)*(1.-smoothstep(.7,1.25,hh))*.30*yan*ti;
  /* yükselen birkaç kıvılcım */
  for(int k=0;k<3;k++){float kf=float(k),yz=fract(t*(.17+kf*.05)+kf*.37);vec2 kp=vec2(sin(yz*7.+kf*2.1)*.012+ru*.6,-.062-yz*.10);float kd=length(fw-kp);c+=vec3(1.,.62,.22)*exp(-kd*kd*900000.)*sin(yz*3.14159)*.9*yan;}}
 float rr=length(wd-fl.xy);c+=vec3(1.,.55,.18)*(exp(-rr*rr*190.)*.34+exp(-rr*12.)*.14)*yan*ti;
 c*=1.-dot(q,q)*.75*(1.-smoothstep(.2,1.,th));c=c/(1.+max(max(c.r,max(c.g,c.b))-.8,0.)*.8);c+=(rs(v*boy+fract(t))-.5)*.018*al;return vec4(max(c,0.),clamp(al,0.,1.));}
/* logonun yalnız kenarlarında dört örnek: altın çizgiler pürüzsüz */
void main(){vec2 q=(v-.5)*vec2(boy.x/boy.y,1.);vec3 k=lg(q,3.4);float kn=max(k.g*(1.-k.g),k.b*(1.-k.b));if(acik<.03&&kn>.012){o=(ciz(vec2(-.125,-.375))+ciz(vec2(.375,-.125))+ciz(vec2(.125,.375))+ciz(vec2(-.375,.125)))*.25;}else o=ciz(vec2(0.));}`;
/* es-Samed: kalın altın hat, ışığın içinden */
const FS3=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D T;uniform vec2 boy,cam;uniform float t,ac,ck;
const vec2 B=vec2(.94,.6105);const vec2 M=vec2(0.,-.40);
float rs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rs(i),rs(i+vec2(1,0)),f.x),mix(rs(i+vec2(0,1)),rs(i+1.),f.x),f.y);}
vec2 g(vec2 p,float l){vec2 u=(p-M)/B+.5;if(any(lessThan(u,vec2(.002)))||any(greaterThan(u,vec2(.998))))return vec2(0.);return textureLod(T,u,l).rg;}
float Y(vec2 p){vec2 a=g(p,.8);return a.y*.030+a.x*.034;}
float sira(vec2 u){return (1.-u.x)*.62+ns(u*vec2(17.,11.))*.26+ns(u*vec2(61.,40.))*.12;}
vec4 harf(vec2 q,vec3 ro,float er,float yaz){vec3 rd=normalize(vec3(q,0.)-ro);vec3 st=rd/rd.z;vec3 p=ro+st*(-ro.z-.066);vec3 s1=st*.066/34.;bool vr=false;if(ck<2.1)for(int i=0;i<34;i++){p+=s1;if(-p.z<=Y(p.xy)&&Y(p.xy)>.004){vr=true;break;}}
 if(vr){vec3 lo=p-s1,hi=p;for(int m=0;m<6;m++){vec3 md=(lo+hi)*.5;if(-md.z<=Y(md.xy))hi=md;else lo=md;}p=hi;float sx=.5-(p.x-M.x)/B.x;float gr=smoothstep(yaz,yaz-.05,sx+(ns(p.xy*26.)-.5)*.05);
  float e=.0022;vec3 n=normalize(vec3(-(Y(p.xy+vec2(e,0))-Y(p.xy-vec2(e,0))),-(Y(p.xy+vec2(0,e))-Y(p.xy-vec2(0,e))),-2.*e*1.1));
  vec3 L=vec3(cos(t*.55)*.75+cam.x*.6,M.y-.28+sin(t*.4)*.2+cam.y*.4,-.55),d=L-p;vec3 l=normalize(d);float r1=dot(d,d);float D=max(dot(n,l),0.),S=max(dot(n,normalize(l-rd)),0.);
  vec3 rf=reflect(rd,n);float ev=.16+.95*pow(.5+.5*sin(rf.y*6.+rf.x*5.+t*.45),3.)+.45*smoothstep(.1,.9,-rf.y);float up=smoothstep(.0,.06,-p.z);
  vec3 a=vec3(1.,.76,.38)*(.52+D*1.15/(.45+r1))*(.50+ev*.85)+vec3(1.,.90,.64)*pow(S,38.)*1.6/(.4+r1);a*=mix(vec3(.42,.30,.20),vec3(1.),up);
  a+=vec3(1.,.82,.48)*exp(-pow((sx-yaz+.02)*16.,2.))*1.5;if(ck>0.){float si=sira((p.xy-M)/B+.5);a+=vec3(1.,.72,.30)*exp(-pow((si-er)*26.,2.))*3.2*smoothstep(0.,.25,ck);gr*=smoothstep(er-.012,er+.012,si);}return vec4(a*gr,gr);}return vec4(0.);}
void main(){float er=ck*.62-.04;float as=boy.y/boy.x;vec2 q=(v-.5)*vec2(1.,as)*max(1.,1.72/as);vec3 ro=vec3(cam*.42+vec2(sin(t*.3)*.10,cos(t*.23)*.05),-2.4-.22*smoothstep(0.,1.3,ck)+1.1*smoothstep(1.2,3.6,ck)*smoothstep(1.2,3.6,ck)),hd=vec3(M*.5,0.);vec3 rd=normalize(vec3(q,0.)-ro);
 float yaz=ac*1.5-.18;/* sağdan sola yazılır */
 float r=length((q-M)*vec2(1.,1.15));vec3 c=mix(vec3(.10,.065,.030),vec3(.008,.020,.036),smoothstep(0.,.85,r));c*=.35+.65*smoothstep(0.,.5,ac);
 float an=atan(q.y-M.y,q.x-M.x);vec2 yn=normalize(q-M+1e-4);float isn=ns(yn*5.+t*.07)*ns(yn*11.-t*.05+3.);c+=vec3(1.,.68,.32)*(isn*exp(-r*2.2)*.80*smoothstep(.03,.34,r)+exp(-r*r*16.)*.20)*smoothstep(.2,1.,ac);
 /* harflerin arasından geçen huzme */
 vec2 k=q,dk=(M+vec2(cam.x*.1,.02)-q)/18.;k+=dk*rs(v*boy+fract(t));float hz=0.,w=1.;for(int i=0;i<16;i++){k+=dk;float bx=smoothstep(yaz+.06,yaz-.06,.5-(k.x-M.x)/B.x);hz+=g(k,3.).y*w*bx*(ck>0.?smoothstep(er-.02,er+.10,sira((k-M)/B+.5)):1.);w*=.92;}c+=vec3(1.,.70,.32)*hz*.045*exp(-r*1.1);
 vec2 gl=q-vec2(.018,.034);c*=1.-.6*g(gl,4.5).y*(1.-smoothstep(0.,1.3,ck));
 vec4 hr=harf(q,ro,er,yaz);{float mk=0.;vec2 e1=vec2(.007,0.);mk=max(max(g(q+e1,1.).y,g(q-e1,1.).y),max(g(q+e1.yx,1.).y,g(q-e1.yx,1.).y));float mn=min(min(g(q+e1,1.).y,g(q-e1,1.).y),min(g(q+e1.yx,1.).y,g(q-e1.yx,1.).y));
  /* kenarlarda dört örnek: tırtıksız çizgi */
  if(mk>.02&&mn<.98&&ck<2.1){vec2 px=vec2(1.,as)*max(1.,1.72/as)/boy;hr=(hr+harf(q+px*vec2(.375,-.125),ro,er,yaz)+harf(q+px*vec2(-.125,.375),ro,er,yaz)+harf(q+px*vec2(-.375,-.375),ro,er,yaz))*.25;}}c=c*(1.-hr.a)+hr.rgb;
 c+=vec3(1.,.75,.38)*exp(-pow((.5-(q.x-M.x)/B.x-yaz)*7.,2.)-pow((q.y-M.y)*5.,2.))*.30*step(yaz,1.25);
 float al=1.;c*=1.-dot((v-.5),(v-.5))*.7*(1.-smoothstep(1.8,3.2,ck));
 if(ck>0.){/* ışığın içinden geçiş */
  vec2 m0=mix(M,vec2(0.,-.06),smoothstep(1.4,3.4,ck));vec2 z=q-m0;float R=length(z);float gu=smoothstep(.2,3.5,ck);gu*=gu;
  float hz2=2.2*ck+3.*gu*ck;vec2 yn2=z/(R+1e-4);float kol=.5+.5*ns(yn2*2.5+20.);
  float cz=pow(ns(yn2*5.5+vec2(9.,log(R+.05)*.8-hz2*.45)),2.2)*kol*.55+pow(ns(yn2*14.+vec2(log(R+.05)*1.1-hz2*.7,31.)),3.5)*.38;
  c+=vec3(1.,.74,.38)*cz*smoothstep(.0,.55,R)*1.25*smoothstep(.7,2.6,ck)*exp(-R*.55)*(1.-smoothstep(3.4,4.6,ck));
  c+=vec3(1.,.80,.48)*(exp(-R*R/(.004+.95*gu*gu))*(.25*smoothstep(0.,.8,ck)+1.35*gu)+gu*.30*smoothstep(2.5,3.5,ck));
  float dl=smoothstep(2.5,3.6,ck);c=mix(c,mix(vec3(1.06,.97,.80),vec3(.46,.27,.10),smoothstep(.0,1.05,R)),dl*.90);
  /* ışık ortadan açılır */
  float ir=(ck-3.45)/1.75;if(ir>0.){float br=ns(z/(R+1e-4)*3.+vec2(20.,ck*.6));float k2=pow(ir,1.25)*3.1-1.65;float kn=R+(br-.5)*.10*R;al=smoothstep(k2,k2+1.65,kn);c=mix(c,vec3(1.,.80,.46),smoothstep(.95,.3,al)*.7);al*=1.-smoothstep(.55,1.,ir);}
 }c=c/(1.+max(max(c.r,max(c.g,c.b))-.8,0.)*.8);c+=(rs(v*boy+fract(t))-.5)*.02;o=vec4(max(c,0.)*al,al);}`;
/* hattın altını toz olur, izleyene akar */
const VS4=`#version 300 es
precision highp float;uniform sampler2D T;uniform vec2 boy,cam;uniform float t,ck;out float g;out float is;
const vec2 B=vec2(.94,.6105);const vec2 M=vec2(0.,-.40);const float N=230.;
float rs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rs(i),rs(i+vec2(1,0)),f.x),mix(rs(i+vec2(0,1)),rs(i+1.),f.x),f.y);}
float sira(vec2 u){return (1.-u.x)*.62+ns(u*vec2(17.,11.))*.26+ns(u*vec2(61.,40.))*.12;}
void main(){float id=float(gl_VertexID);vec2 c=vec2(mod(id,N),floor(id/N));float a1=rs(c+.5),a2=rs(c+7.3),a3=rs(c+19.1);vec2 u=(c+vec2(a1,a2))/vec2(N,150.);
 gl_Position=vec4(3.,3.,0.,1.);gl_PointSize=0.;g=0.;is=0.;if(textureLod(T,u,0.).g<.4)return;
 float a=ck-(sira(u)+.04)/.62-a3*.10;if(a<0.)return;
 float as=boy.y/boy.x;vec3 ro=vec3(cam*.42+vec2(sin(t*.3)*.10,cos(t*.23)*.05),-2.4-.22*smoothstep(0.,1.3,ck)+1.1*smoothstep(1.2,3.6,ck)*smoothstep(1.2,3.6,ck));
 vec2 p=M+(u-.5)*B;float om=1.7+a3*1.5,h=clamp(a/om,0.,1.);
 vec2 y=vec2(sin(p.y*9.+a*2.1+a1*2.)+.6*sin(p.y*21.-a*3.),cos(p.x*8.-a*1.8+a2*2.)-.8);p+=y*.055*a*(.4+a2);
 vec2 m0=mix(M,vec2(0.,-.06),smoothstep(.6,2.6,ck));vec2 z=p-m0;float ac=(1.1+a1)*h*h*2.4;z=mat2(cos(ac),sin(ac),-sin(ac),cos(ac))*z*(1.+h*(a2*1.1-.35));p=m0+z;
 float Z=-.05-pow(h,2.3)*(2.25+a1*.35);float d=Z-ro.z;if(d<.05||h>=1.)return;
 vec2 q=ro.xy+(p-ro.xy)*(-ro.z/d);vec2 v=q/(vec2(1.,as)*max(1.,1.72/as))+.5;gl_Position=vec4(v.x*2.-1.,1.-v.y*2.,0.,1.);
 float o=min(-ro.z/d,9.);gl_PointSize=clamp(boy.y*(.0022+.0046*a2*a2*a2)*o,1.8,boy.y*.05);
 is=smoothstep(0.,.12,a)*(1.-smoothstep(.86,1.,h))*(.55+.45*sin(t*9.+a3*40.))*min(1.,2.6/o)*(1.-smoothstep(3.2,4.,ck))*1.5;g=a2;}`;
const FS4=`#version 300 es
precision mediump float;in float g;in float is;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float a=pow(1.-r,2.2)*is;vec3 c=mix(vec3(1.,.66,.24),vec3(1.,.93,.72),g*.7+exp(-r*9.)*.4)*a;o=vec4(c,a*.6);}`;
let gl,cv,P1,P2,P3,P4,ok=false;const tx=new Map(),ev=new Set();
function prog(f,vs=VS){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}}
if(!sakin)try{cv=document.createElement('canvas');cv.width=cv.height=8;gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'high-performance'});if(gl){P1=prog(FS);P2=prog(FS2);P3=prog(FS3);P4=prog(FS4,VS4);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);ok=true;document.documentElement.classList.add('gl');cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;ev.forEach(h=>h.c.remove());tx.clear();kq.length=0;document.documentElement.classList.remove('gl')});
/* grafik belleği geri gelince programlar yeniden kurulur, sahneler yerine takılır */
cv.addEventListener('webglcontextrestored',()=>{try{P1=prog(FS);P2=prog(FS2);P3=prog(FS3);P4=prog(FS4,VS4);const b2=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b2);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);tx.clear();ev.forEach(h=>{if(h.k.isConnected&&!h.c.isConnected)h.k.append(h.c)});ok=true;document.documentElement.classList.add('gl')}catch(x){console.warn('Işık motoru yeniden kurulamadı:',x.message)}})}}catch(e){console.warn('Işık motoru kapalı:',e.message);ok=false}
const yuk=u=>new Promise((r,x)=>{const i=new Image;i.onload=()=>r(i);i.onerror=x;i.src=u});
/* kaplama belleği: küçük kartlara yarım boy, uzun süre kullanılmayan silinir */
/* yükleme sırası: aynı anda en çok iki görsel; bulunamayan 30 sn beklemeden yeniden istenmez */
const foto=async(u,yarim)=>{try{if(!window.createImageBitmap)throw 0;const q=await fetch(u);if(!q.ok)throw 0;const b=await q.blob();let i=await createImageBitmap(b,{premultiplyAlpha:'none'});if(yarim){const w=i.width>>1,h=i.height>>1;i.close();i=await createImageBitmap(b,{premultiplyAlpha:'none',resizeWidth:w,resizeHeight:h,resizeQuality:'medium'});if(i.width!==w)throw 0}return i}catch(e){const i=await yuk(u);try{await i.decode()}catch(_){}if(!yarim)return i;const s=document.createElement('canvas');s.width=i.width>>1;s.height=i.height>>1;s.getContext('2d').drawImage(i,0,0,s.width,s.height);return s}};
const kare=()=>new Promise(r=>{let b=0;const f=()=>{if(!b){b=1;r()}};requestAnimationFrame(f);setTimeout(f,120)});
const kq=[];let kak=0,kDur=0;const ksira=()=>{const n0=performance.now();if(n0<kDur&&kq.length){setTimeout(ksira,kDur-n0+16);return}while(kak<3&&kq.length){const j=kq.shift();kak++;j().finally(()=>{kak--;setTimeout(ksira,16)})}};
function kap(ad,kucuk){const k=ad+(kucuk?'-':'');let e=tx.get(k);if(e){if(e.f&&performance.now()-e.f>3e4)tx.delete(k);else{e.z=performance.now();return e.h?e:null}}e={z:performance.now(),n:0};tx.set(k,e);
 kq.push(()=>Promise.all([foto(`gorsel/${ad}.webp`,kucuk),S[ad]?yuk(`gorsel/d-${ad}.webp`).catch(()=>null):null]).then(async([i,d])=>{if(tx.get(k)!==e||!ok){i.close?.();return}const s=i;try{await d?.decode()}catch(_){}await kare();if(tx.get(k)!==e||!ok)return;
  const y=(im,m)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,m?gl.RGBA:gl.R8,m?gl.RGBA:gl.RED,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,m?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(m)gl.generateMipmap(gl.TEXTURE_2D);return t};
  e.t=y(s,1);e.w=s.width;e.b=s.height;s.close?.();await kare();if(tx.get(k)!==e||!ok)return;e.d=d?y(d,0):null;e.h=true}).catch(()=>{e.f=performance.now()}));ksira();return null}
const sil=()=>{const l=[...tx].filter(([,e])=>e.h).sort((a,b)=>a[1].z-b[1].z);let m=l.reduce((t,[,e])=>t+e.w*e.b*5.4,0);const n=performance.now();for(const[k,e]of l){if(m<4e7)break;if(n-e.z<4000)continue;gl.deleteTexture(e.t);e.d&&gl.deleteTexture(e.d);m-=e.w*e.b*5.4;tx.delete(k)}};
/* altın toz parçacığı */
const nokta=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(.18,'rgba(255,214,136,.75)');g.addColorStop(.5,'rgba(236,176,86,.18)');g.addColorStop(1,'rgba(220,150,60,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return c})();
/* el ve kaydırma */
const el={x:0,y:0,tx:0,ty:0,px:0,py:0,son:-1e4};
const izle=e=>{const w=innerWidth,h=innerHeight;el.tx=(e.clientX/w-.5)*2;el.ty=(e.clientY/h-.5)*2;el.px=e.clientX;el.py=e.clientY;el.son=performance.now()};
addEventListener('pointermove',izle,{passive:true});addEventListener('pointerdown',izle,{passive:true});addEventListener('touchmove',e=>izle(e.touches[0]),{passive:true});
/* gölgelerin tonu temaya uyar */const TGL={zumrut:[.78,1.12,1.],bordo:[1.16,.88,.94],kahve:[1.10,.98,.86],tan:[.97,.90,1.22],gun:[.86,.98,1.16],aksam:[1.14,.92,.86]};let TG=TGL[window.TEMA]||[.80,.95,1.24];let kal=1,ort=16,sn=0,isy=0;
class Sahne{constructor(k,o){k._s=this;Object.assign(this,{k,o,ad:o.ad,t0:performance.now()+(o.gec||0),f:Math.random()*40,pg:0,gorun:false,p:[]});const c=this.c=document.createElement('canvas');c.className='gl';k.append(c);this.x=c.getContext('2d');this.io=new IntersectionObserver(l=>this.gorun=l[l.length-1].isIntersecting,{rootMargin:'40px'});this.io.observe(k);ev.add(this);if(window.ResizeObserver){this.ro=new ResizeObserver(()=>{this.W=k.clientWidth;this.H=k.clientHeight;this.kw=0});this.ro.observe(k)}
  /* fotoğraf, kart ekrana gelmeden hazır olsun */if(o.ad&&S[o.ad]){this.on=new IntersectionObserver(l=>{if(l.some(x=>x.isIntersecting)){this.on.disconnect();kap(this.ad,k.clientWidth*k.clientHeight<9e4)}},{rootMargin:'700px'});this.on.observe(k)}
  for(let i=0;i<(o.toz||0);i++){const z=Math.random();this.p.push({x:Math.random(),y:Math.random(),z:z*z,f:Math.random()*9,vx:0,vy:0})}}
 degis(ad,prl){if(prl)this.o.prl=prl;if(ad===this.ad)return;this.es=this.ad;this.es0=this.t0;this.ad=ad;this.g0=0}
 ac(){this.ta=this.ta||performance.now()}
  /* es-Samed'den çıkış: süre sn; hizlan() kalanı çabuklaştırır */
 cik(){this.ck=this.ck||1e-4}
 hizlan(){this.ch=2.6}
 giris(){this.t0=performance.now()}
 kapat(){ev.delete(this);this.io.disconnect();this.on&&this.on.disconnect();this.ro&&this.ro.disconnect();this.c.width=this.c.height=0;this.c.remove();this.k.classList.remove('hzr');if(this.k._s===this)this.k._s=null}
 ciz(n,dt){const k=this.k;if(!this.W||!this.ro){this.W=k.clientWidth;this.H=k.clientHeight}const W=this.W,H=this.H;if(!W||!H)return;const ku=W*H<9e4,kp=this.o.ozel==='kapi',q=Math.min(devicePixelRatio||1,ku?2.1:kp?1.9:2)*(kp?Math.max(.75,kal):ku?Math.max(.85,kal):kal)*(ku||kp?1:.86),w=Math.round(W*q),h=Math.round(H*q);
  if(this.o.ozel){const K=this.o.ozel==='kapi',e=kap(K?'kapi':this.o.doku||'samed'),e2=K?kap('logo'):1,e3=K?kap('cini'):1;if(!e||!e2||!e3)return;if(!this.hz){this.hz=true;this.t0=n;this.c.classList.add('on');this.o.hazir&&this.o.hazir()}this.boy(w,h);const T=(n-this.t0)/1e3,u=(K?P2:P3).u,yum=x=>x*x*(3-2*x);
   gl.useProgram((K?P2:P3).p);gl.disable(gl.BLEND);gl.uniform1i(u.T,0);gl.uniform1f(u.t,T);gl.uniform2f(u.boy,w,h);gl.uniform2f(u.cam,el.x+Math.sin(T*.5)*.35,el.y*.8+Math.sin(T*.37+1)*.3);
   if(K){const a=this.ta?Math.min(1,(n-this.ta)*(this.kh||1)/2700):0,A=a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2;gl.uniform1f(u.ac,yum(Math.min(1,T/3)));gl.uniform1f(u.acik,A*1.72);gl.uniform1f(u.uzak,.62*Math.pow(1-Math.min(1,T/4.2),2.4)-Math.pow(a,2.4)*1.75);gl.uniform1i(u.H,1);gl.uniform1i(u.C,2);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,e2.t);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,e3.t);if(a>=1&&!this.bt){this.bt=true;this.c.style.visibility='hidden'}}else{if(this.ck)this.ck+=Math.min(dt,50)/1e3*(this.ch||1);gl.uniform1f(u.ac,yum(this.ck?Math.max(this.ac0??=Math.min(1,T/(this.o.sure||3.4)),Math.min(1,this.ac0+this.ck*.8)):Math.min(1,T/(this.o.sure||3.4))));gl.uniform1f(u.ck,this.ck||0)}
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,e.t);gl.drawArrays(gl.TRIANGLES,0,3);
   if(!K&&this.ck&&this.ck<4){const U=P4.u;gl.useProgram(P4.p);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1i(U.T,0);gl.uniform1f(U.t,T);gl.uniform1f(U.ck,this.ck);gl.uniform2f(U.boy,w,h);gl.uniform2f(U.cam,el.x+Math.sin(T*.5)*.35,el.y*.8+Math.sin(T*.37+1)*.3);gl.drawArrays(gl.POINTS,0,34500);gl.disable(gl.BLEND)}
   this.bas(w,h);if(this.ck>3.4&&!this.acti){this.acti=true;this.o.acildi&&this.o.acildi()}if(this.ck>5.25&&!this.bt){this.bt=true;this.o.bitti&&this.o.bitti()}if(!this.bt)this.tozla(w,h,q,dt,n);return}
  const e=kap(this.ad,ku);let eski=null;if(this.es){eski=kap(this.es,ku);if(e){if(!this.g0){this.g0=n;this.t0=n}if((n-this.g0)/1e3>2.2){this.es=null;eski=null}}}
  if(!e&&!eski)return;this.boy(w,h);const r=k.getBoundingClientRect(),vh=innerHeight,orta=(r.top+r.height/2-vh/2)/vh;
  gl.disable(gl.BLEND);if(eski)this.gec(eski,this.es,w,h,n,1,orta,r,this.es0);if(e){const g=this.es?Math.min(1,(n-this.g0)/2200):1;if(this.es||!this.hz){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}if(!this.hz){this.hz=true;if(!this.o.bekle)this.t0=Math.max(this.t0,n)}this.gec(e,this.ad,w,h,n,g,orta,r,this.t0)}
  this.bas(w,h);this.tozla(w,h,q,dt,n,r);this.kose(w,h,q);if(!this.acik){this.acik=true;this.c.classList.add('on');this.k.classList.add('hzr')}}
 /* iPhone kartın yuvarlak köşesini bazen kesmiyor: köşe resmin kendisinde yuvarlanır */
 kose(w,h,q){if(this.kw!==w){this.kw=w;const s=getComputedStyle(this.k);this.kr=[s.borderTopLeftRadius,s.borderTopRightRadius,s.borderBottomRightRadius,s.borderBottomLeftRadius].map(a=>(parseFloat(a)||0)*q)}if(!this.x.roundRect||!this.kr.some(a=>a>0))return;const x=this.x;x.globalCompositeOperation='destination-in';x.globalAlpha=1;x.fillStyle='#000';x.beginPath();x.roundRect(0,0,w,h,this.kr);x.fill();x.globalCompositeOperation='source-over'}
 boy(w,h){if(this.c.width!==w||this.c.height!==h){this.c.width=w;this.c.height=h}if(cv.width<w||cv.height<h){cv.width=Math.max(cv.width,w);cv.height=Math.max(cv.height,h)}gl.viewport(0,0,w,h)}
 bas(w,h){this.x.globalCompositeOperation='copy';this.x.globalAlpha=1;this.x.drawImage(cv,0,cv.height-h,w,h,0,0,w,h);this.x.globalCompositeOperation='source-over'}
 gec(e,ad,w,h,n,gor,orta,r,t0){const s=S[ad],u=P1.u,T=n/1e3+this.f,yas=Math.max(0,(n-t0)/1e3),gir=Math.exp(-yas*1.15),iA=e.w/e.b,cA=w/h,kx=cA>iA?1:cA/iA,ky=cA>iA?iA/cA:1;
  const kay=this.o.kay?Math.min(1,Math.max(0,this.o.kay.scrollTop/(r.height||1))):0,nef=.5-.5*Math.cos((yas+2)*.115),zum=1.09,dol=(this.o.yol||.2)*(.25+nef*.75)+kay*.75-gir*(this.o.giris??.2)*.35;
  gl.useProgram(P1.p);const f=(a,b)=>gl.uniform1f(u[a],b),f2=(a,b,c)=>gl.uniform2f(u[a],b,c);
  f2('kap',kx,ky);f2('cam',(-el.x*.9+Math.sin(T*.21)*.55)*.03,(-el.y*.45+Math.sin(T*.17+1)*.35)*.022+Math.max(-1,Math.min(1,orta))*.045*(this.o.kay?0:1));f2('odak',s.m[0],s.m[1]);
  f2('lp',s.l[0]+Math.sin(T*.31)*.17+el.x*.05,s.l[1]+Math.sin(T*.23+2)*.10);f2('boy',w,h);
  const ic=el.px>=r.left&&el.px<=r.right&&el.py>=r.top&&el.py<=r.bottom,taze=n-el.son<900&&ic;this.pg+=((taze?1:0)-this.pg)*.06;f('pg',this.pg*.9);f2('parmak',.5+((el.px-r.left)/r.width-.5)*kx/zum,.5+((el.py-r.top)/r.height-.5)*ky/zum);
  f('zum',zum);f('dol',Math.max(dol,-.12));f('t',T%600);f('amp',s.a);f('lod',Math.max(0,Math.log2(e.w*kx/zum/w)));f('bula',gir*(this.o.giris??.2)*4.5);f('fok',s.f);f('ray',s.r||0);f('sis',s.s||0);f('su',s.w||0);f('yil',s.y||0);f('alev',s.t||0);f('bul',s.c||0);f('guc',s.g*(1-gir*.6));f('gor',gor);f('prl',this.o.prl||1);gl.uniform3f(u.glg,TG[0],TG[1],TG[2]);
  gl.uniform1i(u.T,0);gl.uniform1i(u.H,1);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,e.d);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,e.t);gl.drawArrays(gl.TRIANGLES,0,3)}
 tozla(w,h,q,dt,n,r){if(this.k.closest('.vgk .sahne'))return;if(!this.p.length)return;const x=this.x;r=r||this.k.getBoundingClientRect();const ex=(el.px-r.left)*q,ey=(el.py-r.top)*q,et=n-el.son<700;x.globalCompositeOperation='lighter';
  for(const p of this.p){const s=.25+p.z;p.vx+=Math.sin(n/2300+p.f+p.y*5)*.000006*dt/16;p.vy-=.0000032*dt/16;p.vx*=.985;p.vy*=.985;let X=(p.x-el.x*.05*s)*w,Y=(p.y-el.y*.03*s)*h;if(et){const dx=X-ex,dy=Y-ey,d2=dx*dx+dy*dy,R=110*q;if(d2<R*R){const m=(1-Math.sqrt(d2)/R)*.00042;p.vx+=(-dy/R*.9+dx/R*.6)*m;p.vy+=(dx/R*.9+dy/R*.6)*m}}
   p.x+=p.vx*dt/2+Math.sin(n/3100+p.f)*.00006*s;p.y+=p.vy*dt/2-.00022*s;if(p.y<-.05){p.y=1.05;p.x=Math.random()}if(p.x<-.08)p.x=1.08;if(p.x>1.08)p.x=-.08;
   const on=p.z>.72,R=(on?16+p.z*20:1.6+p.z*6.5)*q;x.globalAlpha=(on?.10:.75)*(.3+.7*Math.pow(.5+.5*Math.sin(n/900*(.4+p.z)+p.f*3),2));x.drawImage(nokta,X-R,Y-R,R*2,R*2)}x.globalAlpha=1;x.globalCompositeOperation='source-over'}}
let kaydi=-1e4;addEventListener('scroll',()=>{kaydi=performance.now()},{passive:true,capture:true});
let son=0;function dongu(n){requestAnimationFrame(dongu);if(!ok||document.hidden)return;const dt=Math.min(64,n-son);if(dt<12)return;son=n;el.x+=(el.tx-el.x)*.05;el.y+=(el.ty-el.y)*.05;if(n-el.son>2600){el.tx*=.985;el.ty*=.985}
 let c=0;const b0=performance.now();for(const h of ev){if(!h.k.isConnected){h.kapat();continue}if(!h.gorun)continue;if(!(n-h.kpz<160)){h.kpz=n;h.kpl=!!h.k.closest('[inert],[hidden],.kap')}if(h.kpl)continue;/* tutumlu çizim: tam ekran sahneler tam hız, afişler 30, küçük kartlar 20; kaydırırken kartlar durur */
  if(!h.o.ozel&&h.acik&&!h.es){/* telefon rahatsa kartlar kaydırırken de canlı kalır; zorlanıyorsa kaydırma öne geçer */const ku=!h.o.kay,yk=n-h.t0<1800,rahat=kal>.9&&ort<22&&isy<5;if(ku&&n-kaydi<160&&!yk&&!rahat)continue;if(n-(h.sz||0)<(yk?14:ku?(rahat?31:48):31))continue}const de=Math.min(64,n-(h.sz||n-dt));h.sz=n;h.ciz(n,de);c++}
 if(c){ort+=(dt-ort)*.04;isy+=(performance.now()-b0-isy)*.06;if(++sn>45){sn=0;if((ort>38||ort>20&&isy>6)&&kal>.7)kal=Math.max(.7,kal-.05);else if(ort<18&&kal<1)kal=Math.min(1,kal+.06);sil()}}}
if(ok)requestAnimationFrame(dongu);
/* kıvılcım: dokunuşun altın cevabı */
let kc,kx,kp=[],kr=0;function kivilcim(X,Y,ad=16,g=1){if(sakin)return;const A=document.getElementById('app').getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!kc){kc=document.createElement('canvas');kc.id='kiv';document.getElementById('app').append(kc);kx=kc.getContext('2d')}if(kc.width!==Math.round(A.width*d)||kc.height!==Math.round(A.height*d)){kc.width=Math.round(A.width*d);kc.height=Math.round(A.height*d)}
 for(let i=0;i<ad;i++){const a=Math.random()*6.283,v=(.5+Math.random()*2.1)*g;kp.push({x:(X-A.left)*d,y:(Y-A.top)*d,vx:Math.cos(a)*v*d,vy:(Math.sin(a)*v-.5)*d,o:1,h:.011+Math.random()*.016,r:(2+Math.random()*5)*d,f:Math.random()*6})}
 if(!kr){let s=performance.now();const c=n=>{const t=Math.min(3,(n-s)/16);s=n;kx.clearRect(0,0,kc.width,kc.height);kx.globalCompositeOperation='lighter';kp=kp.filter(p=>p.o>0);for(const p of kp){p.vx=p.vx*.965+Math.sin(n/260+p.f)*.03;p.vy=p.vy*.965-.022*d;p.x+=p.vx*t;p.y+=p.vy*t;p.o-=p.h*t;kx.globalAlpha=Math.max(0,p.o)*(.6+.4*Math.sin(n/70+p.f));kx.drawImage(nokta,p.x-p.r,p.y-p.r,p.r*2,p.r*2)}kr=kp.length?requestAnimationFrame(c):0;if(!kr)kx.clearRect(0,0,kc.width,kc.height)};kr=requestAnimationFrame(c)}}
return{tema:t=>{TG=TGL[t]||[.80,.95,1.24]},var:()=>ok,sakin,S,el,bekle:ms=>{kDur=Math.max(kDur,performance.now()+ms)},kivilcim,yukle:ad=>ok&&kap(ad),tak:(k,o)=>ok&&(o.ozel||S[o.ad])?new Sahne(k,o):null,durum:()=>({kal,ort,sahne:ev.size,kap:tx.size})}})();
