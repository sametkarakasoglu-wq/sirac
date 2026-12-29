/* SİRÂC mushaf açılışı: Blender'da çekilmiş 60 kare; sonunda kitap gerçek sayfaya oturur */
window.KITAP=(()=>{'use strict';const N=60,B=[],W=600,H=1300;let yuk=null;
/* son karede açık kitabın yeri (kare içindeki oran): sol, üst, sağ, alt, sırt */
const Y=/*YER*/[.0317,.3065,.9617,.6915,.499]/*YER*/;
const yukle=()=>yuk||(yuk=(async()=>{const q=[...Array(N).keys()].sort((a,b)=>a%4-b%4||a-b);const al=async()=>{for(;;){const i=q.shift();if(i===undefined)return;const r=await fetch(`gorsel/k/${String(i).padStart(2,'0')}.webp`);if(!r.ok)throw Error(r.status);B[i]=await r.blob()}};await Promise.all([al(),al(),al(),al()])})().catch(e=>{yuk=null;throw e}));
const hazir=()=>B.filter(Boolean).length===N;let nesil=0;
/* yon 1: açılır, -1: kapanır. hedef(): gerçek sayfanın ekrandaki yeri {x,y,w,h,yan} */
function oyna(K,yon,sure,hedef){const ben=++nesil,vw=innerWidth,vh=innerHeight,o=vw/vh,ka=o<=.62,dw=ka?Math.max(vw,vh*W/H):vh*W/H*1.12,dh=dw*H/W,x0=(vw-dw)/2,y0=(vh-dh)/2;
 K.getAnimations({subtree:true}).forEach(a=>a.cancel());K.innerHTML='';const c=document.createElement('canvas');c.width=W;c.height=H;c.style.cssText=`position:absolute;left:${x0}px;top:${y0}px;width:${dw}px;height:${dh}px;transform-origin:0 0;will-change:transform,opacity`+(ka?'':';-webkit-mask-image:linear-gradient(90deg,transparent,#000 4% 96%,transparent);mask-image:linear-gradient(90deg,transparent,#000 4% 96%,transparent)');K.append(c);K.classList.add('oyna','k3');const g=c.getContext('2d',{alpha:false}),R=new Map;let son=-1;
 const coz=i=>{if(i<0||i>=N||R.has(i))return;R.set(i,null);createImageBitmap(B[i]).then(b=>{if(ben!==nesil)return b.close();R.set(i,b)}).catch(()=>{})};
 const bas=yon>0?0:N-1;for(let k=0;k<6;k++)coz(bas+yon*k);
 return new Promise(bitti=>{let t0=0,hd=null;const zum=yon>0?.24:.20;/* yaklaşma payı */
  const f=n=>{if(ben!==nesil)return bitti();if(!t0){if(!R.get(bas)){requestAnimationFrame(f);return}t0=n}
   const T=Math.min(1,(n-t0)/sure),kt=yon>0?Math.min(1,T/(1-zum*.72)):Math.max(0,(T-zum*.62)/(1-zum*.62)),e=kt<.5?1.55*kt*kt+.225*kt:1-(1.55*(1-kt)*(1-kt)+.225*(1-kt)),i=Math.round((yon>0?Math.min(1,Math.max(0,e)):1-Math.min(1,Math.max(0,e)))*(N-1));
   for(let k=0;k<9;k++)coz(i+yon*k);let j=i;while(j>=0&&j<N&&!R.get(j))j-=yon;if(R.get(j)&&j!==son){g.drawImage(R.get(j),0,0,W,H);son=j;for(const[q,b]of R)if(b&&(q-j)*yon<-1){b.close();R.delete(q)}}
   const z=yon>0?Math.max(0,(T-1+zum)/zum):Math.max(0,1-T/zum),u=z*z*(3-2*z);
   if(z>0){hd=hd||hedef?.()||null;if(hd){const L=hd.yan==='sag'?Y[4]:Y[0],S=hd.yan==='sol'?Y[4]:Y[2],px=x0+L*dw,py=y0+Y[1]*dh,pw=(S-L)*dw,ph=(Y[3]-Y[1])*dh,sx=1+(hd.w/pw-1)*u,sy=1+(hd.h/ph-1)*u,cx=px+(hd.x-px)*u,cy=py+(hd.y-py)*u;c.style.transform=`translate(${cx-px*sx+x0*(sx-1)}px,${cy-py*sy+y0*(sy-1)}px) scale(${sx},${sy})`}}else c.style.transform='none';
   const ab=z>.45?1-(z-.45)/.55:1;K.style.opacity=yon>0?Math.min(1,T/.07)*ab:ab*Math.min(1,(1-T)/.16);
   if(T<1)requestAnimationFrame(f);else{R.forEach(b=>b&&b.close());K.classList.remove('oyna','k3');K.style.opacity='';K.innerHTML='';bitti()}};requestAnimationFrame(f)})}
return{yukle,hazir,oyna}})();
