const dsBoot=from=>{const T=window.THREE,sec=document.getElementById('ds'),RMo=matchMedia('(prefers-reduced-motion:reduce)').matches,fb=r=>{console.warn('[intro] 3D scene skipped:',r);window.__introFallback()};if(!sec)return;if(RMo&&!from)return fb('reduced motion preferred');if(!T)return fb('three.js did not load (CDN blocked or slow)');window.__dsUp=1;document.body.classList.add('has3d');if(!window.__dsTpl)window.__dsTpl=sec.cloneNode(true);const offs=[],lsn=(ev,fn)=>{addEventListener(ev,fn);offs.push(()=>removeEventListener(ev,fn))};
const st=sec.querySelector('.ds-st'),cv=sec.querySelector('canvas'),c1=sec.querySelector('.c1'),c2=sec.querySelector('.c2');
const fr=sec.querySelector('.dsf'),vv=new T.Vector3(),live=true;
const HM=(w,h,q)=>{const s=[[0,0],[w,0],[w,h],[0,h]],A=[],B=[];for(let i=0;i<4;i++){const x=s[i][0],y=s[i][1],u=q[i*2],v=q[i*2+1];A.push([x,y,1,0,0,0,-u*x,-u*y]);B.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);B.push(v)}
for(let i=0;i<8;i++){let m=i;for(let r=i+1;r<8;r++)if(Math.abs(A[r][i])>Math.abs(A[m][i]))m=r;[A[i],A[m]]=[A[m],A[i]];[B[i],B[m]]=[B[m],B[i]];for(let r=i+1;r<8;r++){const f=A[r][i]/A[i][i];for(let c=i;c<8;c++)A[r][c]-=f*A[i][c];B[r]-=f*B[i]}}
const X=[];for(let i=7;i>=0;i--){let t=B[i];for(let c=i+1;c<8;c++)t-=A[i][c]*X[c];X[i]=t/A[i][i]}
return `matrix3d(${X[0]},${X[3]},0,${X[6]},${X[1]},${X[4]},0,${X[7]},0,0,1,0,${X[2]},${X[5]},0,1)`};
let LW=0;const sz=()=>{const w=Math.max(900,Math.min(1700,innerWidth));if(w!==LW){LW=w;fr.style.width=w+'px';fr.style.height=Math.round(w*9/16)+'px';fr.style.fontSize=w/80+'px';}};sz();lsn('resize',sz);
const lk=fr.querySelector('.lk'),lb=lk.querySelector('.lk-b'),tickClock=()=>{const d=new Date();lk.querySelector('#lkT').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');lk.querySelector('#lkD').textContent=d.toLocaleDateString('en',{weekday:'long',day:'numeric',month:'long'})};tickClock();const ci=setInterval(tickClock,30000);
lb.addEventListener('click',()=>{const b=lb.getBoundingClientRect(),r=lk.getBoundingClientRect();if(r.width){fr.style.setProperty('--cx',((b.left+b.width/2-r.left)/r.width*100).toFixed(1)+'%');fr.style.setProperty('--cy',((b.top+b.height/2-r.top)/r.height*100).toFixed(1)+'%')}fr.classList.add('in');clearInterval(ci);finish(0)});
const smo=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};


let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:devicePixelRatio<1.5,powerPreference:'high-performance'})}catch(e){return fb('WebGL unavailable: '+(e&&e.message))}R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<800?1.5:2));R.shadowMap.enabled=true;R.shadowMap.type=T.VSMShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
const S=new T.Scene();S.background=new T.Color(0x1a0a2e);S.fog=new T.FogExp2(0x3a1850,.03);const cam=new T.PerspectiveCamera(38,1,.05,30);
const M=(c,r,m)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m||0}),E=t=>t*t*(3-2*t),cl=(x,a,b)=>Math.min(1,Math.max(0,(x-a)/(b-a)));
const put=(o,x,y,z,rx,ry)=>{o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;o.castShadow=o.receiveShadow=true;S.add(o);return o};
const rb=(w,h,d,r,mat)=>{const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:r*.3,bevelThickness:r*.3,bevelSegments:2,curveSegments:4});g.translate(0,0,-d/2);return new T.Mesh(g,mat)};
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},tx=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
const F='Helvetica Neue,Arial,sans-serif';
/* screen: the real Yellllcode hero, drawn at 2560x1440 so it stays sharp when the camera fills the frame */
const FS='"General Sans","Helvetica Neue",Arial,sans-serif',SF='italic 400 104px "Freight Big",Georgia,serif',MO='500 12px ui-monospace,Menlo,monospace';
const sc=cvs(2560,1440),x=sc.getContext('2d');
const drawScreen=()=>{x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,1280,720);x.fillStyle='#F6F2E4';x.fillRect(0,0,1280,720);x.textBaseline='alphabetic';x.textAlign='left';
const ls=v=>{if('letterSpacing' in x)x.letterSpacing=v},dot=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
let g=x.createRadialGradient(1010,230,0,1010,230,300);g.addColorStop(0,'rgba(185,255,31,.55)');g.addColorStop(1,'rgba(185,255,31,0)');x.fillStyle=g;x.fillRect(640,0,640,560);
g=x.createRadialGradient(170,520,0,170,520,240);g.addColorStop(0,'rgba(185,255,31,.22)');g.addColorStop(1,'rgba(185,255,31,0)');x.fillStyle=g;x.fillRect(0,300,420,420);
x.strokeStyle='rgba(7,8,13,.14)';x.lineWidth=1.2;[[1090,170,92],[1090,170,56],[150,260,44]].forEach(r=>{x.beginPath();x.arc(r[0],r[1],r[2],0,7);x.stroke()});[[1010,128,7,'#B9FF1F'],[196,350,5,'#B9FF1F'],[1182,318,6,'#07080D']].forEach(d=>dot(d[0],d[1],d[2],d[3]));
/* header */
ls('-1px');x.fillStyle='#07080D';x.font='800 27px '+FS;x.fillText('Yellllcode',56,62);const lw=x.measureText('Yellllcode').width;dot(56+lw+10,54,4.5,'#B9FF1F');dot(56+lw+23,54,4.5,'#B9FF1F');
ls('1px');x.fillStyle='#6B685F';x.font=MO;x.fillText('WEBSITES · AUTOMATION · AI',300,60);ls('0px');
rr(x,520,38,214,34,17);x.strokeStyle='rgba(7,8,13,.25)';x.lineWidth=1;x.stroke();dot(542,55,5,'#B9FF1F');x.fillStyle='#07080D';x.font='500 14px '+FS;x.fillText('Open for new projects',556,60);
[['Work',774],['About',830],['Services',894],['Process',976]].forEach(l=>x.fillText(l[0],l[1],60));
rr(x,1118,38,106,34,17);x.stroke();x.fillText('Menu',1140,60);dot(1196,50,2.6,'#07080D');dot(1196,60,2.6,'#07080D');
/* headline */
ls('-5px');x.font='800 92px '+FS;x.fillStyle='#07080D';const l1='We build what moves',w1=x.measureText(l1).width;x.fillText(l1,640-w1/2+2,262);
x.font=SF;const wb=x.measureText('business').width;x.font='800 92px '+FS;const wf=x.measureText(' forward.').width,sx=640-(wb+wf)/2;
rr(x,sx+6,372,wb-12,9,4.5);x.fillStyle='#B9FF1F';x.fill();x.fillStyle='#07080D';x.font=SF;x.fillText('business',sx,360);x.font='800 92px '+FS;x.fillText(' forward.',sx+wb,360);
ls('0px');x.font='500 20px '+FS;x.fillStyle='#6B685F';const sb='Websites, automation and AI, connected into one working system.';x.fillText(sb,640-x.measureText(sb).width/2,426);
/* buttons */
rr(x,438,464,222,56,28);x.fillStyle='#B9FF1F';x.fill();x.fillStyle='#07080D';x.font='700 19px '+FS;x.fillText('Start a project  \u2192',468,499);
rr(x,676,464,166,56,28);x.strokeStyle='#07080D';x.lineWidth=1.5;x.stroke();x.fillText('See our work',704,499);
/* proof row */
x.font='600 15px '+FS;const it=['Reply within 24 hours','Fixed scope and price','You own everything we build'],ws=it.map(t=>x.measureText(t).width+28),tot=ws.reduce((p,q)=>p+q,0)+40*2;let px=640-tot/2;
it.forEach((t,i)=>{dot(px+8,577,8,'#B9FF1F');x.strokeStyle='#07080D';x.lineWidth=1.8;x.beginPath();x.moveTo(px+4.5,577.5);x.lineTo(px+7.2,580.2);x.lineTo(px+12,574);x.stroke();x.fillStyle='#07080D';x.fillText(t,px+24,582);px+=ws[i]+40});
/* footer strip */
x.fillStyle='rgba(7,8,13,.12)';x.fillRect(56,640,1168,1);x.font=MO;ls('1px');x.fillStyle='#6B685F';x.fillText('01 / INTRO',56,676);const sc2='SCROLL TO STEP INSIDE';x.fillText(sc2,640-x.measureText(sc2).width/2,676);const rt='YELLLLCODE.COM';x.fillText(rt,1224-x.measureText(rt).width,676);ls('0px')};
const scT=tx(sc);scT.anisotropy=4;drawScreen();
if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('800 40px "General Sans"'),document.fonts.load('500 20px "General Sans"')]).then(()=>{drawScreen();scT.needsUpdate=true}).catch(()=>{});
/* sign: off + neon-on layers */
const sgC=[cvs(1400,300),cvs(1400,300)],sgT=sgC.map(c=>tx(c)),sgD=on=>{const g=sgC[on].getContext('2d'),t='Yellllcode';g.clearRect(0,0,1400,300);let fs=250;g.font=fs+'px Yellowtail,"Kaushan Script","Brush Script MT",cursive';const w=g.measureText(t).width;if(w>1260){fs*=1260/w;g.font=fs+'px Yellowtail,"Kaushan Script","Brush Script MT",cursive'}g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const cx=700,cy=150;
if(on){g.shadowColor='#ff2f93';g.shadowBlur=50}g.strokeStyle=on?'#ff2f93':'#3a1a4a';g.lineWidth=on?30:26;g.strokeText(t,cx,cy);g.shadowBlur=0;
g.strokeStyle=on?'#ff5fa8':'#2a1238';g.lineWidth=on?18:16;g.strokeText(t,cx,cy);
g.fillStyle=on?'#fff4f9':'#5a3a6a';g.fillText(t,cx,cy);{const w2=g.measureText(t).width;g.lineCap='round';g.beginPath();g.moveTo(cx-w2*.36,cy+fs*.4);g.quadraticCurveTo(cx,cy+fs*.5,cx+w2*.36,cy+fs*.36);if(on){g.shadowColor='#20e6f0';g.shadowBlur=30}g.strokeStyle=on?'#20e6f0':'#1b2a3a';g.lineWidth=12;g.stroke();g.shadowBlur=0;g.strokeStyle=on?'#c9fbff':'#2a3d50';g.lineWidth=4;g.stroke()}sgT[on].needsUpdate=true},sg=on=>{sgD(on?1:0);return sgT[on?1:0]};
if(document.fonts&&document.fonts.load)document.fonts.load('200px Yellowtail','Yellllcode').then(()=>{sgD(0);sgD(1)}).catch(()=>{});
/* room */
const pk3=(()=>{const N=2048,c=cvs(N,N),r=cvs(N,N),g=c.getContext('2d'),q=r.getContext('2d'),pw=N/14;g.fillStyle='#07040a';g.fillRect(0,0,N,N);q.fillStyle='#fff';q.fillRect(0,0,N,N);
for(let i=0;i<14;i++){let x=-((i*313)%700);while(x<N){const L=520+Math.random()*420,v=Math.random()*34,y=i*pw;g.fillStyle='rgb('+(66+v)+','+(38+v*.6)+','+(32+v*.5)+')';g.fillRect(x+2,y+2,L-4,pw-4);for(let k=0;k<16;k++){g.strokeStyle='rgba(20,8,6,'+(.08+Math.random()*.18).toFixed(2)+')';g.lineWidth=.6+Math.random()*1.6;const yy=y+4+Math.random()*(pw-8);g.beginPath();g.moveTo(x+2,yy);g.bezierCurveTo(x+L*.3,yy+Math.random()*6-3,x+L*.6,yy+Math.random()*6-3,x+L-2,yy+Math.random()*4-2);g.stroke()}const gv=Math.round(78+Math.random()*60);q.fillStyle='rgb('+gv+','+gv+','+gv+')';q.fillRect(x+2,y+2,L-4,pw-4);x+=L}}
return[c,r]})();
const fT=tx(pk3[0]),rT=new T.CanvasTexture(pk3[1]);[fT,rT].forEach(t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,2);t.anisotropy=8});
const fl=new T.Mesh(new T.PlaneGeometry(8,8),new T.MeshPhysicalMaterial({map:fT,roughnessMap:rT,roughness:1,bumpMap:rT,bumpScale:-.4,clearcoat:.4,clearcoatRoughness:.25,envMapIntensity:1.3}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
const RU={tR:{value:null},tM:{value:rT},uM:{value:new T.Matrix4()}};
const fo=new T.Mesh(new T.PlaneGeometry(8,8),new T.ShaderMaterial({uniforms:RU,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`varying vec2 vU;varying vec4 vP;varying vec3 vW;uniform mat4 uM;void main(){vU=uv*2.;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vP=uM*w;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform sampler2D tR,tM;varying vec2 vU;varying vec4 vP;varying vec3 vW;void main(){float m=texture2D(tM,vU).g;vec2 n=texture2D(tM,vU*3.).rg-.5;vec2 uv=vP.xy/vP.w+n*.0;float rad=.002+m*.012;vec3 c=vec3(0.);for(int i=0;i<9;i++){vec2 o=vec2(float(i/3)-1.,float(i-i/3*3)-1.);c+=texture2D(tR,uv+o*rad).rgb;}c/=9.;vec3 V=normalize(cameraPosition-vW);float f=.3+.7*pow(1.-max(V.y,0.),3.);float k=(1.-m)*1.4;float fade=smoothstep(4.,0.,length(vW.xz-vec2(0.,-.3)));gl_FragColor=vec4(c*f*k*(.35+fade*.65),1.);}`}));fo.rotation.x=-Math.PI/2;fo.position.y=.0015;S.add(fo);
const aoT=(()=>{const c=cvs(128,128),g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(0,0,0,.75)');r.addColorStop(.6,'rgba(0,0,0,.3)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return tx(c)})();
[[0,-.48,1.9,1.1,.8],[.45,-.5,.7,.8,.6],[1.15,.1,.9,.9,.7],[-.2,.1,.5,.4,.3]].forEach(a=>{const m=new T.Mesh(new T.PlaneGeometry(a[2],a[3]),new T.MeshBasicMaterial({map:aoT,transparent:true,opacity:a[4],depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.set(a[0],.011,a[1]);S.add(m)});
const wlT=(()=>{const c=cvs(16,512),g=c.getContext('2d'),r=g.createLinearGradient(0,0,0,512);[[0,'#2a1456'],[.5,'#51206e'],[.85,'#8e2f7c'],[1,'#b8445f']].forEach(a=>r.addColorStop(a[0],a[1]));g.fillStyle=r;g.fillRect(0,0,16,512);return tx(c)})();
const plT=(()=>{const s0=cvs(64,64),g0=s0.getContext('2d'),d=g0.createImageData(64,64);for(let i=0;i<d.data.length;i+=4){const v=128+(Math.random()-.5)*110;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g0.putImageData(d,0,0);const c=cvs(256,256),g=c.getContext('2d');g.imageSmoothingEnabled=true;g.drawImage(s0,0,0,256,256);const t=tx(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(8,4);return t})();const wl=new T.Mesh(new T.PlaneGeometry(8,4),new T.MeshStandardMaterial({map:wlT,roughness:.85,bumpMap:plT,bumpScale:.8}));wl.position.set(0,2,-.9);wl.receiveShadow=true;S.add(wl);
/* ===== hero desk: prop-artist + materials pass (real scale, PBR woods/metals, bevelled edges, wear) ===== */
const grain=(w,h,c0,c1,n)=>{const c=cvs(w,h),g=c.getContext('2d');g.fillStyle=c0;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const y0=Math.random()*h,a=1+Math.random()*5,f=.004+Math.random()*.01,p=Math.random()*9;g.strokeStyle=c1.replace('A',(.04+Math.random()*.16).toFixed(2));g.lineWidth=.5+Math.random()*1.8;g.beginPath();for(let x=0;x<=w;x+=12)g.lineTo(x,y0+Math.sin(x*f+p)*a+Math.sin(x*f*3.1+p*2)*a*.3);g.stroke()}return c};
const wmap=tx(grain(1024,512,'#a67b50','rgba(70,40,20,A)',320));wmap.wrapS=wmap.wrapT=T.RepeatWrapping;wmap.repeat.set(.625,1.33);wmap.offset.set(.5,.5);
const WT=new T.MeshPhysicalMaterial({map:wmap,bumpMap:wmap,bumpScale:.8,roughness:.45,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.8}),AL=M(0xb9bec6,.32,.95),GR=M(0x0f1013,.38,.55),LAM=M(0xd8d3c4,.6),VO=M(0xb9ff1f,.5);
const box=(w,h,d,m,x,y,z,ry)=>{const o=put(new T.Mesh(new T.BoxGeometry(w,h,d),m),x,y,z);if(ry)o.rotation.y=ry;return o};
const rod=(a,b,r,m)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),12),m);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());o.castShadow=o.receiveShadow=true;S.add(o);return o};
/* desk: lacquered oak top, steel frame, glides, cable tray, power strip, 3-drawer pedestal */
put(rb(1.6,.75,.04,.012,WT),0,.74,-.475,-Math.PI/2);
[-1,1].forEach(s=>{const x=s*.72;[-.18,-.78].forEach(z=>box(.04,.68,.04,GR,x,.36,z));box(.05,.03,.68,GR,x,.03,-.48);box(.04,.035,.66,GR,x,.70,-.48);[-.18,-.78].forEach(z=>put(new T.Mesh(new T.CylinderGeometry(.018,.022,.012,16),M(0x2a2d3a,.8)),x,.006,z))});
box(1.44,.05,.02,GR,0,.66,-.8);box(1.2,.04,.2,M(0x0b0c10,.7,.6),0,.62,-.7);box(.3,.035,.05,M(0x1a1c24,.5),.2,.595,-.7);box(.006,.006,.002,new T.MeshBasicMaterial({color:0x4fd36a}),.32,.598,-.674);
box(.4,.52,.5,GR,.45,.3,-.5);[.14,.30,.46].forEach(y=>{box(.38,.145,.012,LAM,.45,y,-.246);box(.16,.012,.016,AL,.45,y+.04,-.236)});
/* monitor: graphite panel, rear housing, chin logo + LED, aluminium neck/hinge/base */
const CR=1.0,MW=.697,MH=.392,cz=x=>-.534+CR-Math.sqrt((CR+.004)**2-x*x),ringM=new T.MeshBasicMaterial({color:0xff2f93,toneMapped:false}),kgM=new T.MeshBasicMaterial({color:0xff2f93,toneMapped:false});
{const bs=new T.Shape(),n=32,hb=(MW/2+.009)/CR,ri=CR+.008,ro=CR+.03;for(let i=0;i<=n;i++){const f=-hb+2*hb*i/n,x=ri*Math.sin(f),y=-ri*Math.cos(f);i?bs.lineTo(x,y):bs.moveTo(x,y)}for(let i=n;i>=0;i--){const f=-hb+2*hb*i/n;bs.lineTo(ro*Math.sin(f),-ro*Math.cos(f))}bs.closePath();
const bg=new T.ExtrudeGeometry(bs,{depth:.424,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:1});bg.rotateX(Math.PI/2);bg.translate(0,.205,0);const bz=new T.Mesh(bg,M(0x101114,.35,.6));bz.position.set(0,1.1,-.534+CR);bz.castShadow=bz.receiveShadow=true;S.add(bz)}
/* curved rear shell + hub + core-sync ring (G7 style) */
{const q=new T.Shape(),n2=32,h2=.25/CR,r1=CR+.03,r2=CR+.088;for(let i=0;i<=n2;i++){const f=-h2+2*h2*i/n2;i?q.lineTo(r1*Math.sin(f),-r1*Math.cos(f)):q.moveTo(r1*Math.sin(f),-r1*Math.cos(f))}for(let i=n2;i>=0;i--){const f=-h2+2*h2*i/n2;q.lineTo(r2*Math.sin(f),-r2*Math.cos(f))}q.closePath();
const g2=new T.ExtrudeGeometry(q,{depth:.25,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:1});g2.rotateX(Math.PI/2);g2.translate(0,.125,0);const rz=new T.Mesh(g2,M(0x15161b,.5,.3));rz.position.set(0,1.11,-.534+CR);rz.castShadow=rz.receiveShadow=true;S.add(rz);
const hub=new T.Mesh(new T.CylinderGeometry(.056,.056,.006,40),M(0x0c0d10,.4,.5));hub.rotation.x=Math.PI/2;hub.position.set(0,1.11,-.641);S.add(hub);const rg3=new T.Mesh(new T.TorusGeometry(.066,.006,10,56),ringM);rg3.position.set(0,1.11,-.642);S.add(rg3)}
box(.05,.007,.002,AL,0,.892,-.537);box(.004,.004,.002,new T.MeshBasicMaterial({color:0xffffff}),.33,.892,cz(.33)+.001);
put(rb(.085,.34,.032,.012,GR),0,.9,-.655);[-1,1].forEach(s=>{rod([0,.771,-.665],[s*.29,.771,-.545],.01,GR);put(new T.Mesh(new T.CylinderGeometry(.016,.018,.008,16),AL),s*.29,.766,-.545)});put(new T.Mesh(new T.CylinderGeometry(.05,.055,.014,28),GR),0,.769,-.665);
const sgm=new T.CylinderGeometry(CR,CR,MH,96,1,true,Math.PI-MW/2/CR,MW/CR);{const u=sgm.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,1-u.getX(i))}
const scr=new T.Mesh(sgm,new T.MeshBasicMaterial({map:scT,toneMapped:false,side:T.BackSide}));scr.position.set(0,1.1,-.534+CR);S.add(scr);
/* desk mat + mechanical keyboard (2-tone instanced keycaps) + mouse */
put(rb(.82,.34,.004,.012,M(0x17181e,.92)),0,.7625,-.30,-Math.PI/2);
put(rb(.44,.14,.018,.006,M(0x0d0e12,.6,.25)),0,.77,-.28,-Math.PI/2);{const ug=new T.Mesh(new T.PlaneGeometry(.412,.114),kgM);ug.rotation.x=-Math.PI/2;ug.position.set(0,.7805,-.2853);S.add(ug)}
const kg=rb(.026,.026,.009,.005,M(0xffffff,.5)).geometry;kg.rotateX(-Math.PI/2);{const P=kg.attributes.position;kg.computeBoundingBox();const y0=kg.boundingBox.min.y,hy=kg.boundingBox.max.y-y0;for(let i=0;i<P.count;i++){const t=(P.getY(i)-y0)/hy,f=1-.2*t*t;P.setX(i,P.getX(i)*f);P.setZ(i,P.getZ(i)*f)}}
const km=new T.InstancedMesh(kg,new T.MeshStandardMaterial({color:0xffffff,roughness:.82,metalness:0,envMapIntensity:.18}),61),dd=new T.Object3D(),cc=new T.Color();let k=0;
const kc=[],kdn=new Float32Array(61),kdt=new Uint8Array(61);const pk2=(x,z,sx,col,rt)=>{kc.push([x,z,sx,rt||0]);dd.position.set(x,.7915,z);dd.scale.set(sx,1,1);dd.rotation.set(rt||0,0,0);dd.updateMatrix();km.setMatrixAt(k,dd.matrix);km.setColorAt(k++,cc.set(col))};
for(let r=0;r<4;r++)for(let c=0;c<14;c++)pk2(-.19+c*.0292,-.328+r*.0285,1,r==0&&c==0?0xb9ff1f:(c==0||c==13||r==3&&(c<2||c>11))?0x40444f:0x2b2e37,.09-r*.045);
[[-.17,1.4],[-.125,1.2],[0,5.2],[.125,1.2],[.17,1.4]].forEach(a=>pk2(a[0],-.2715,a[1],a[1]==5.2?0x2b2e37:0x40444f,-.09));km.castShadow=true;S.add(km);
put(new T.Mesh(new T.SphereGeometry(.03,24,16),M(0x15161c,.42,0)),.3,.778,-.27).scale.set(1,.5,1.6);box(.0015,.002,.03,M(0x050507,.5),.3,.7925,-.285);put(new T.Mesh(new T.CylinderGeometry(.005,.005,.008,12),VO),.3,.7925,-.292).rotation.z=Math.PI/2;
/* ceramic mug with coffee + steam */
put(new T.Mesh(new T.CylinderGeometry(.04,.036,.09,32,1,true),new T.MeshPhysicalMaterial({color:0xf2eee0,roughness:.35,clearcoat:1,clearcoatRoughness:.06,side:T.DoubleSide,envMapIntensity:.9})),.52,.805,-.42);put(new T.Mesh(new T.CylinderGeometry(.036,.036,.006,32),M(0xf6f2e4,.3)),.52,.763,-.42);put(new T.Mesh(new T.CylinderGeometry(.034,.034,.002,32),M(0x2a160c,.12)),.52,.835,-.42);put(new T.Mesh(new T.TorusGeometry(.0385,.0035,8,36),M(0xf2eee0,.3)),.52,.85,-.42,Math.PI/2);put(new T.Mesh(new T.TorusGeometry(.024,.006,10,20),M(0xf6f2e4,.3)),.563,.805,-.42,0,Math.PI/2);
const sg2=(()=>{const c=cvs(64,64),g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return tx(c)})();
const steam=[0,1,2].map(()=>{const p=new T.Sprite(new T.SpriteMaterial({map:sg2,transparent:true,opacity:0,depthWrite:false}));S.add(p);return p});
/* notebook + pen, phone */
{const nb=box(.16,.022,.22,M(0x11131a,.7),-.55,.771,-.3,.25);box(.15,.018,.21,M(0xeee8d6,.9),-.55,.7715,-.3,.25).position.x-=.002;box(.012,.0235,.222,VO,-.5,.771,-.3,.25)}
rod([-.5,.792,-.34],[-.58,.794,-.22],.004,VO);put(rb(.07,.15,.008,.008,M(0x0a0b10,.12,.6)),-.2,.768,-.07,-Math.PI/2,.4);
/* speakers, headphone stand */
[-1,1].forEach(s=>{put(rb(.1,.17,.1,.012,GR),s*.46,.855,-.62);put(new T.Mesh(new T.TorusGeometry(.036,.005,8,28),M(0x0c0d11,.55)),s*.46,.825,-.5695);put(new T.Mesh(new T.CircleGeometry(.032,28),M(0x1b1d27,.6,.2)),s*.46,.825,-.5685);put(new T.Mesh(new T.SphereGeometry(.011,14,8,0,6.3,0,1.57),M(0x2a2d3a,.4,.3)),s*.46,.825,-.568).rotation.x=Math.PI/2;put(new T.Mesh(new T.CircleGeometry(.014,20),M(0x2a2d3a,.35,.6)),s*.46,.895,-.5695);put(new T.Mesh(new T.TorusGeometry(.016,.003,8,20),AL),s*.46,.895,-.5697)});
put(new T.Mesh(new T.CylinderGeometry(.05,.05,.01,24),AL),.58,.765,-.6);rod([.58,.77,-.6],[.58,.97,-.6],.006,AL);put(new T.Mesh(new T.TorusGeometry(.075,.012,10,28,Math.PI),M(0x1a1c26,.5)),.58,.975,-.6);put(new T.Mesh(new T.TorusGeometry(.075,.016,8,24,Math.PI*.5),M(0x0b0c10,.85)),.58,.975,-.6).rotation.z=Math.PI/4;[-1,1].forEach(s=>{put(new T.Mesh(new T.CylinderGeometry(.034,.034,.03,20),M(0x2a2d3a,.4,.3)),.58+s*.075,.97,-.6).rotation.z=Math.PI/2;put(new T.Mesh(new T.CylinderGeometry(.03,.03,.012,20),M(0x0b0c10,.8)),.58+s*.06,.97,-.6).rotation.z=Math.PI/2;put(new T.Mesh(new T.TorusGeometry(.024,.01,10,22),M(0x0b0c10,.85)),.58+s*.056,.97,-.6,0,Math.PI/2)});
/* articulated lamp: weighted base, two arms, elbow, shade, bulb */
put(new T.Mesh(new T.CylinderGeometry(.07,.08,.015,32),AL),-.68,.7675,-.6);rod([-.68,.775,-.6],[-.72,.98,-.62],.007,GR);put(new T.Mesh(new T.SphereGeometry(.014,12,10),AL),-.72,.98,-.62);rod([-.72,.98,-.62],[-.56,1.12,-.585],.007,GR);
const hd=put(new T.Mesh(new T.ConeGeometry(.07,.1,24,1,true),M(0x15161c,.4,.7)),-.55,1.12,-.58,Math.PI-.5);hd.material.side=T.DoubleSide;
const bulb=new T.Mesh(new T.SphereGeometry(.02,12,8),new T.MeshBasicMaterial({color:0xffc27a,toneMapped:false}));bulb.position.set(-.55,1.09,-.58);S.add(bulb);
/* plant: terracotta-white pot, soil, layered leaves */
put(new T.Mesh(new T.CylinderGeometry(.05,.04,.08,24),M(0xe9e3d0,.7)),.72,.8,-.64);put(new T.Mesh(new T.CylinderGeometry(.046,.046,.004,20),M(0x2b1d14,1)),.72,.839,-.64);
const LG=(()=>{const g=new T.PlaneGeometry(.06,.16,4,10),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=(p.getY(i)+.08)/.16,w=Math.pow(Math.sin(Math.PI*Math.min(.98,Math.max(.02,v))),.75)*(1.1-.35*v),x=p.getX(i)*w;p.setX(i,x);p.setY(i,v*.16);p.setZ(i,v*v*.05+Math.abs(x)*.5)}g.computeVertexNormals();return g})(),LM=[0x3c7a2b,0x4c9238,0x2f6a28].map(c=>new T.MeshStandardMaterial({color:c,roughness:.5,side:T.DoubleSide,envMapIntensity:.5})),lvs=[],leaf=(m,x,y,z,a,t,sc)=>{const l=new T.Mesh(LG,m);l.userData.t=t;lvs.push(l);l.rotation.order='YXZ';l.position.set(x,y,z);l.rotation.set(t,a,0);l.scale.setScalar(sc);l.castShadow=true;S.add(l);return l};
for(let i=0;i<11;i++){const a=i*2.4;leaf(LM[i%3],.72+Math.cos(a)*.008,.84,-.64+Math.sin(a)*.008,a,.3+(i%4)*.17,.85+(i%3)*.2)}
const ledM=new T.MeshBasicMaterial({color:0xb9ff1f,toneMapped:false}),led=new T.Mesh(new T.BoxGeometry(1.5,.012,.012),ledM);led.position.set(0,.71,-.15);S.add(led);
const cb=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(0,.8,-.6),new T.Vector3(.02,.7,-.7),new T.Vector3(.1,.62,-.7),new T.Vector3(.2,.6,-.7)]),24,.005,6),M(0x0b0c12,.6));cb.castShadow=true;S.add(cb);
/* ===== detail pass: room, desk, shelf, window, chair ===== */
{const e=new T.Scene(),r0=new T.Mesh(new T.BoxGeometry(20,8,20),new T.MeshBasicMaterial({color:0x2a1248,side:T.BackSide}));r0.position.y=3;e.add(r0);
const w=new T.Mesh(new T.PlaneGeometry(4,3),new T.MeshBasicMaterial({color:new T.Color(0xff6a3d).multiplyScalar(3)}));w.position.set(-6,2.5,-4);w.lookAt(0,1,2);e.add(w);
const k=new T.Mesh(new T.PlaneGeometry(2,1),new T.MeshBasicMaterial({color:new T.Color(0xffb066).multiplyScalar(3)}));k.position.set(-2,3,1);k.lookAt(0,1,0);e.add(k);
const pk=new T.Mesh(new T.PlaneGeometry(3,1.2),new T.MeshBasicMaterial({color:new T.Color(0xff2f93).multiplyScalar(2.4)}));pk.position.set(5,2.5,-3);pk.lookAt(0,1,0);e.add(pk);const cy=new T.Mesh(new T.PlaneGeometry(2.5,1),new T.MeshBasicMaterial({color:new T.Color(0x20e6f0).multiplyScalar(2)}));cy.position.set(5,1.5,3);cy.lookAt(0,1,0);e.add(cy);
S.environment=new T.PMREMGenerator(R).fromScene(e).texture}
const DKM=M(0x15161c,.4,.7),WD=M(0x6b4f3a,.6);
put(new T.Mesh(new T.BoxGeometry(8,.1,.02),M(0x0b0c12,.6)),0,.05,-.89);
put(rb(1.9,1.2,.012,.05,M(0x3a1a63,.95)),0,.008,-.05,-Math.PI/2);
/* window with dusk skyline */
const palmG=(g,x,b,lean,h,sc)=>{g.strokeStyle='#12041f';g.lineCap='round';g.lineWidth=10*sc;g.beginPath();g.moveTo(x,b);g.quadraticCurveTo(x+lean*.15,b-h*.55,x+lean,b-h);g.stroke();const X=x+lean,Y=b-h;g.lineWidth=5*sc;[-2.95,-2.5,-2.05,-1.6,-1.15,-.7,-.25].forEach(a=>{g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+Math.cos(a)*70*sc,Y+Math.sin(a)*60*sc,X+Math.cos(a)*120*sc,Y+Math.sin(a)*25*sc+55*sc);g.stroke()})};
const ws=(()=>{const W=512,H=748,c=cvs(W,H),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,H);[[0,'#1f0c5a'],[.2,'#5e2a9e'],[.38,'#c93d9c'],[.52,'#ff6a78'],[.64,'#ff9a52'],[.72,'#ffd27a']].forEach(a=>gr.addColorStop(a[0],a[1]));g.fillStyle=gr;g.fillRect(0,0,W,H);
g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<46;i++)g.fillRect((i*97)%W,(i*53)%150,1.6,1.6);
const rg=g.createRadialGradient(256,560,8,256,560,320);rg.addColorStop(0,'rgba(255,244,180,.95)');rg.addColorStop(.22,'rgba(255,180,100,.55)');rg.addColorStop(1,'rgba(255,90,140,0)');g.fillStyle=rg;g.fillRect(0,180,W,568);
g.fillStyle='#fff3b8';g.beginPath();g.arc(256,560,74,0,7);g.fill();
[[120,250,170,10,'rgba(110,35,150,.5)'],[390,300,190,12,'rgba(255,120,175,.45)'],[160,380,210,11,'rgba(120,35,140,.45)'],[380,450,230,13,'rgba(255,170,120,.4)'],[130,500,180,8,'rgba(140,40,130,.4)']].forEach(q=>{g.fillStyle=q[4];g.beginPath();g.ellipse(q[0],q[1],q[2],q[3],0,0,7);g.fill()});
const sy=640,sea=g.createLinearGradient(0,sy,0,H);sea.addColorStop(0,'#ff9f6a');sea.addColorStop(.35,'#a83a8f');sea.addColorStop(1,'#1c0a3d');g.fillStyle=sea;g.fillRect(0,sy,W,H-sy);
for(let i=0;i<16;i++){g.fillStyle='rgba(255,236,170,'+(.8-i*.045).toFixed(2)+')';const w=90-i*4+((i*37)%10);g.fillRect(256-w/2,sy+4+i*6.5,w,2.4)}
for(let i=0;i<16;i++){const bx=i*34-8,bh=70+((i*53)%9)*17+(i==6?120:0)+(i==11?90:0),bw=30+(i%3)*4;g.fillStyle=i%2?'#2c0f4e':'#3a1560';g.fillRect(bx,sy-bh,bw,bh);if(i==6)g.fillRect(bx+bw/2-1,sy-bh-30,2,30);for(let r=0;r<bh/13;r++)for(let q=0;q<3;q++)if(((r*5+q*3+i)%5)<2){g.fillStyle=(r+q+i)%3?'rgba(255,214,140,.9)':((r+i)%2?'rgba(255,80,160,.95)':'rgba(40,230,240,.9)');g.fillRect(bx+4+q*9,sy-bh+6+r*13,4,6)}}
g.strokeStyle='rgba(255,90,170,.9)';g.lineWidth=2;g.beginPath();g.arc(410,sy-70,46,0,7);g.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(410,sy-70);g.lineTo(410+Math.cos(a)*46,sy-70+Math.sin(a)*46);g.stroke()}
palmG(g,70,H,40,520,1.25);palmG(g,448,H,-30,400,1);palmG(g,500,H,-12,300,.8);
return tx(c)})();
put(new T.Mesh(new T.BoxGeometry(1.2,1.7,.05),DKM),-2.1,1.75,-.88).castShadow=false;
const wn=new T.Mesh(new T.PlaneGeometry(1.08,1.58),new T.MeshBasicMaterial({map:ws,toneMapped:false}));wn.position.set(-2.1,1.75,-.85);S.add(wn);
[[-.18,0,.028,1.58],[.18,0,.028,1.58],[0,.263,1.08,.026],[0,-.263,1.08,.026]].forEach(d=>{put(rb(d[2],d[3],.03,.008,DKM),-2.1+d[0],1.75+d[1],-.838).castShadow=false});
put(rb(1.36,1.86,.02,.02,M(0x1d1a26,.5,.3)),-2.1,1.75,-.893);put(rb(1.46,.04,.14,.012,M(0x3a2a22,.5,.1)),-2.1,.89,-.82);
put(new T.Mesh(new T.CylinderGeometry(.008,.008,.03,12),AL),-2.1,1.75,-.815,Math.PI/2);box(.07,.01,.012,AL,-2.065,1.75,-.8);
put(new T.Mesh(new T.CylinderGeometry(.03,.024,.05,16),M(0xe9e3d0,.7)),-1.65,.935,-.82);for(let i=0;i<6;i++){const a=i*2.1;leaf(LM[(i+1)%3],-1.65+Math.cos(a)*.006,.96,-.82+Math.sin(a)*.006,a,.35+(i%3)*.2,.5+(i%2)*.12)}
const wlight=new T.PointLight(0xff6a7a,1.4,5,2);wlight.position.set(-2.1,1.7,-.3);S.add(wlight);
const smSz=(innerWidth<800||devicePixelRatio<=1)?1024:2048;
const sun=new T.SpotLight(0xff8a4a,16,10,.85,.9,1.4);sun.position.set(-2.1,1.8,-.7);sun.target.position.set(-.2,.3,.4);sun.castShadow=true;sun.shadow.mapSize.set(smSz,smSz);sun.shadow.bias=-.001;sun.shadow.normalBias=.06;sun.shadow.radius=9;sun.shadow.blurSamples=20;sun.shadow.camera.near=.1;S.add(sun,sun.target);
/* wall art + shelf with books and plant */
put(rb(.5,.7,.015,.01,M(0xf6f2e4,.6)),1.2,1.75,-.88);const psT=(()=>{const W=352,H=512,c=cvs(W,H),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,H);[[0,'#2a0f6a'],[.4,'#e0369a'],[.7,'#ff7a4a'],[1,'#ffc060']].forEach(a=>gr.addColorStop(a[0],a[1]));g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='#ffe08a';g.beginPath();g.arc(176,300,96,0,7);g.fill();g.fillStyle=gr;for(let i=0;i<7;i++)g.fillRect(70,310+i*i*1.6+i*8,212,3+i*1.6);g.fillStyle='#14051f';g.fillRect(0,420,W,92);palmG(g,70,430,20,230,.8);palmG(g,290,430,-20,190,.7);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=5;g.strokeRect(14,14,W-28,H-28);return tx(c)})();
const dt=new T.Mesh(new T.PlaneGeometry(.44,.62),new T.MeshBasicMaterial({map:psT}));dt.position.set(1.2,1.75,-.866);S.add(dt);
put(rb(.4,.4,.015,.01,M(0x0a0610,.5)),1.75,1.95,-.88);
{const c=cvs(256,256),g=c.getContext('2d'),r=g.createLinearGradient(0,0,256,256);r.addColorStop(0,'#20e6f0');r.addColorStop(1,'#ff2f93');g.fillStyle=r;g.fillRect(0,0,256,256);g.fillStyle='#0a0610';g.beginPath();g.arc(128,128,66,0,7);g.fill();g.fillStyle=r;for(let i=0;i<5;i++)g.fillRect(50,112+i*i*2+i*6,156,2+i);const m=new T.Mesh(new T.PlaneGeometry(.34,.34),new T.MeshBasicMaterial({map:tx(c)}));m.position.set(1.75,1.95,-.866);S.add(m)}
put(new T.Mesh(new T.BoxGeometry(1.0,.03,.22),WD),1.6,1.3,-.78);
for(let i=0;i<8;i++){const h=.16+.05*(i%3),b=put(new T.Mesh(new T.BoxGeometry(.035,h,.15),M([0xb9ff1f,0xe8e4d3,0x3b6fe0,0xe86a4a,0x2f9e8f][i%5],.7)),1.2+i*.045,1.315+h/2,-.78);b.rotation.z=i==7?.25:0}
put(new T.Mesh(new T.CylinderGeometry(.045,.035,.08,16),M(0xe9e3d0,.7)),1.85,1.355,-.78);[0,1,2].forEach(i=>{const l=put(new T.Mesh(new T.SphereGeometry(.03,10,8),M(0x8fd11f,.7)),1.85+(i-1)*.03,1.44+i%2*.03,-.78);l.scale.set(.5,1.5,.5);l.rotation.z=(i-1)*.5});
/* detail pass 2 (from desk-setup research: monitor light bar, OSD buttons, key legends, cable management, speaker drivers, headset cushions, phone screen, chair arms) */
const lbar=new T.SpotLight(0xffe2bd,0,1.4,.9,1,2);lbar.position.set(0,1.335,-.5);lbar.target.position.set(0,.76,-.22);S.add(lbar,lbar.target);
{box(.3,.016,.022,M(0x15161c,.4,.7),0,1.322,-.56);box(.28,.004,.012,new T.MeshBasicMaterial({color:new T.Color(0xffe2bd).multiplyScalar(2),toneMapped:false}),0,1.313,-.553);
[.2,.22,.24,.26].forEach(x=>box(.01,.006,.002,M(0x2a2d3a,.4,.5),x,.892,cz(x)+.001));
const lg=(()=>{const W=1120,H=312,c=cvs(W,H),g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';const rows=[['ESC','1','2','3','4','5','6','7','8','9','0','-','=','DEL'],['TAB','Q','W','E','R','T','Y','U','I','O','P','[',']','\\'],['CAPS','A','S','D','F','G','H','J','K','L',';',"'",'ENT',''],['SHFT','Z','X','C','V','B','N','M',',','.','/','UP','','']];rows.forEach((r,ri)=>r.forEach((t,ci)=>{if(!t)return;const mod=(ci==0||ci==13||ri==3&&(ci<2||ci>11))&&!(ri==0&&ci==0);g.fillStyle=(ri==0&&ci==0)?'#0b0c10':mod?'#c9ced8':'#a9afbc';g.font=(t.length>1?'700 19px ':'700 30px ')+'Helvetica,Arial,sans-serif';g.fillText(t,ci*80+40,(ri*.0285+.01305)/.1115*H)}));return tx(c)})();
const kl=new T.Mesh(new T.PlaneGeometry(.4096,.1115),new T.MeshBasicMaterial({map:lg,transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));kl.rotation.x=-Math.PI/2;kl.position.set(0,.7982,-.2853);S.add(kl);
[[[.3,.775,-.32],[.31,.766,-.38],[.29,.764,-.5],[.24,.7,-.68]],[[0,.774,-.35],[0,.766,-.5],[.04,.72,-.66],[.1,.62,-.7]]].forEach(a=>{const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(a.map(q=>new T.Vector3(...q))),20,.0025,6),M(0x0b0c12,.7));m.castShadow=true;S.add(m)});
[-1,1].forEach(s=>{const x=s*.46;put(new T.Mesh(new T.TorusGeometry(.031,.004,8,24),AL),x,.86,-.566);put(new T.Mesh(new T.CircleGeometry(.012,16),M(0x050507,.3,.6)),x,.86,-.5655);put(new T.Mesh(new T.CircleGeometry(.011,16),M(0x2a2d3a,.3,.8)),x,.915,-.567);put(new T.Mesh(new T.TorusGeometry(.012,.002,8,16),AL),x,.915,-.566);box(.04,.006,.004,M(0x050507,.5),x,.79,-.569);box(.006,.006,.002,new T.MeshBasicMaterial({color:0xff2f93,toneMapped:false}),x+.04,.79,-.569);
put(new T.Mesh(new T.TorusGeometry(.03,.009,8,20),M(0x0b0c10,.9)),.58+s*.066,.97,-.6,0,Math.PI/2);put(new T.Mesh(new T.CircleGeometry(.022,20),new T.MeshBasicMaterial({color:new T.Color(0xff2f93).multiplyScalar(1.6),toneMapped:false})),.58+s*.092,.97,-.6,0,s*Math.PI/2)});
const ph=(()=>{const c=cvs(256,560),g=c.getContext('2d'),r=g.createLinearGradient(0,0,256,560);r.addColorStop(0,'#2a0f6a');r.addColorStop(.5,'#e0369a');r.addColorStop(1,'#ff9a4a');g.fillStyle=r;g.fillRect(0,0,256,560);g.fillStyle='#fff';g.textAlign='center';g.font='700 84px Helvetica,Arial,sans-serif';g.fillText('9:41',128,200);g.font='500 22px Helvetica,Arial,sans-serif';g.fillText('Vice City',128,240);return tx(c)})();
const pm=new T.Mesh(new T.PlaneGeometry(.064,.144),new T.MeshBasicMaterial({map:ph,color:0xbbbbbb,toneMapped:false}));pm.rotation.x=-Math.PI/2;pm.rotation.y=.4;pm.position.set(-.2,.7752,-.07);S.add(pm);
for(let i=0;i<9;i++){const a=i*2.4+1,l=put(new T.Mesh(new T.SphereGeometry(.035,10,8),M(i%2?0x7fc41f:0x4a9a22,.6)),.72+Math.cos(a)*.04,.9+i*.008,-.64+Math.sin(a)*.04);l.scale.set(.4,1.7+i%3*.3,.28);l.rotation.set(Math.sin(a)*.8,a,Math.cos(a)*.8)}}
/* set dressing (story cluster): energy can, pen cup, printouts, coffee ring, sticky notes, window glass glare */
{put(new T.Mesh(new T.CylinderGeometry(.033,.033,.12,24),new T.MeshStandardMaterial({color:0xff2f93,roughness:.25,metalness:.85,envMapIntensity:1.2})),.62,.82,-.22);put(new T.Mesh(new T.CylinderGeometry(.033,.033,.01,24),AL),.62,.884,-.22);put(new T.Mesh(new T.CylinderGeometry(.034,.034,.025,24),new T.MeshStandardMaterial({color:0x20e6f0,roughness:.3,metalness:.8})),.62,.78,-.22);
put(new T.Mesh(new T.CylinderGeometry(.03,.026,.09,20,1,true),new T.MeshStandardMaterial({color:0x15161c,roughness:.5,metalness:.4,side:T.DoubleSide})),-.38,.805,-.52);
[[0xb9ff1f,-.01,.07,.1],[0xff5fa8,.008,.085,-.08],[0x20e6f0,0,.075,0]].forEach(a=>rod([-.38+a[1],.8,-.52],[-.38+a[1]+a[3]*.3,.8+a[2]+.02,-.52+a[3]*.1],.0035,M(a[0],.5)));
box(.15,.002,.21,M(0xeee8d6,.9),-.42,.762,-.1,.2);box(.15,.002,.21,M(0xe6e0cc,.9),-.415,.764,-.1,.12);
const rg=new T.Mesh(new T.RingGeometry(.026,.034,32),new T.MeshBasicMaterial({color:0x2a160c,transparent:true,opacity:.4,depthWrite:false}));rg.rotation.x=-Math.PI/2;rg.position.set(.47,.7625,-.36);S.add(rg);
[[0xb9ff1f,-.95,1.24,.08],[0xff5fa8,-.86,1.2,-.1],[0x20e6f0,-.9,1.1,.05]].forEach(a=>{const n=new T.Mesh(new T.PlaneGeometry(.1,.1),new T.MeshStandardMaterial({color:a[0],roughness:.9}));n.position.set(a[1],a[2],-.872);n.rotation.z=a[3];n.receiveShadow=true;S.add(n)});
const gl=(()=>{const c=cvs(256,256),g=c.getContext('2d'),r=g.createLinearGradient(0,0,256,256);r.addColorStop(.25,'rgba(255,255,255,0)');r.addColorStop(.42,'rgba(255,230,240,.5)');r.addColorStop(.48,'rgba(255,255,255,0)');r.addColorStop(.62,'rgba(255,255,255,.28)');r.addColorStop(.7,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,256,256);return tx(c)})();
const gp=new T.Mesh(new T.PlaneGeometry(1.08,1.58),new T.MeshBasicMaterial({map:gl,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));gp.position.set(-2.1,1.75,-.835);S.add(gp)}
/* chair, angled away from the desk */
{const g=new T.Group(),ad=(m,x,y,z)=>{m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m},cm=new T.MeshPhysicalMaterial({color:0x1c1e27,roughness:.8,sheen:1,sheenRoughness:.5,sheenColor:new T.Color(0xff5fa8)});ad(new T.Mesh(new T.CylinderGeometry(.24,.22,.07,28),cm),0,.48,0);const bk=ad(rb(.46,.52,.05,.04,cm),0,.78,-.24);bk.rotation.x=-.12;ad(new T.Mesh(new T.CylinderGeometry(.03,.03,.34,10),DKM),0,.28,0);for(let i=0;i<5;i++){const a=i*Math.PI*2/5,l=ad(new T.Mesh(new T.BoxGeometry(.3,.03,.04),DKM),Math.cos(a)*.15,.08,Math.sin(a)*.15);l.rotation.y=-a;ad(new T.Mesh(new T.SphereGeometry(.028,10,8),cm),Math.cos(a)*.3,.03,Math.sin(a)*.3)}[-1,1].forEach(s=>{ad(new T.Mesh(new T.BoxGeometry(.03,.2,.03),DKM),s*.26,.58,-.05);ad(rb(.07,.28,.035,.012,cm),s*.26,.69,-.05).rotation.x=-Math.PI/2});const hr=ad(rb(.28,.13,.06,.035,cm),0,1.12,-.29);hr.rotation.x=-.12;g.position.set(1.15,0,.1);g.rotation.y=-2.5;S.add(g)}
/* light enhancers: lime bias light behind the monitor, sign halo, lamp beam, dust */
const bias=new T.PointLight(0xff3d9a,0,2.5,2);bias.position.set(0,1.1,-.8);S.add(bias);
const hg=(()=>{const c=cvs(128,128),g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return tx(c)})();
const halo=new T.Sprite(new T.SpriteMaterial({map:(()=>{const c=cvs(128,128),g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,47,147,.9)');r.addColorStop(1,'rgba(255,47,147,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return tx(c)})(),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));halo.scale.set(3.4,1.1,1);halo.position.set(0,1.78,-.84);S.add(halo);
const hal2=new T.Sprite(new T.SpriteMaterial({map:hg,color:0xffc27a,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));hal2.scale.set(.5,.5,1);hal2.position.set(-.55,1.09,-.58);S.add(hal2);
const wgl=new T.Sprite(new T.SpriteMaterial({map:hg,color:0xff6a8a,transparent:true,opacity:.25,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));wgl.scale.set(2.8,3.4,1);wgl.position.set(-2.1,1.75,-.8);S.add(wgl);
const VT={value:0};const plane=new T.Sprite(new T.SpriteMaterial({map:hg,color:0xffd0d0,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false})),shoot=new T.Sprite(new T.SpriteMaterial({map:hg,color:0xfff0d8,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));plane.scale.setScalar(.045);shoot.scale.set(.2,.014,1);shoot.material.rotation=-.5;plane.position.z=shoot.position.z=-.846;S.add(plane,shoot);
const vols=[],vb=(a,b,n,col,w0,w1,h0,h1,o)=>{const A=new T.Vector3(...a),D=new T.Vector3(...b).sub(A);for(let i=0;i<n;i++){const t=i/(n-1),p=new T.Sprite(new T.SpriteMaterial({map:hg,color:col,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));p.position.copy(A).addScaledVector(D,t);p.scale.set(w0+(w1-w0)*t,h0+(h1-h0)*t,1);p.userData.o=o*Math.pow(1-t,1.3)*(.25+.75*Math.min(1,t*6));S.add(p);vols.push(p)}};
vb([-.55,1.09,-.58],[.05,.78,-.32],16,0xffc27a,.07,.5,.07,.5,.07);
vb([-2.1,1.75,-.8],[-.9,0,1.2],26,0xff9a7a,1.0,1.9,1.4,2.2,.045);
const rim=new T.PointLight(0x20e6f0,0,3,2);rim.position.set(.9,1.5,-.8);S.add(rim);const cyan=new T.PointLight(0x20e6f0,0,4,2);cyan.position.set(1.5,1.0,.4);S.add(cyan);const under=new T.PointLight(0xff2f93,0,1.8,2);under.position.set(0,.45,-.1);S.add(under);

const DN=160,dp=new Float32Array(DN*3),dq=new Float32Array(DN*3);for(let i=0;i<DN;i++){dq[i*3]=-.7+Math.random()*1.2;dq[i*3+1]=.8+Math.random()*.7;dq[i*3+2]=-.75+Math.random()*1}
const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(dp,3));S.add(new T.Points(dg,new T.PointsMaterial({color:0xffb8c8,size:.006,transparent:true,opacity:.22,blending:T.AdditiveBlending,depthWrite:false})));
const anim=()=>{tk+=.016;VT.value=tk;mxs+=(mx-mxs)*.05;mys+=(my-mys)*.05;
if(sOn>.05){const bs=Math.max(0,Math.sin(tk*.6))*.5+.1;if(Math.random()<bs*.45*Math.min(1,sOn*2))kdn[(Math.random()*61)|0]=1;for(let i=0;i<61;i++){const d=kdn[i];if(d>0||kdt[i]){kdn[i]=Math.max(0,d-.09);kdt[i]=d>0?1:0;dd.position.set(kc[i][0],.7915-.0038*d,kc[i][1]);dd.scale.set(kc[i][2],1,1);dd.rotation.set(kc[i][3],0,0);dd.updateMatrix();km.setMatrixAt(i,dd.matrix);km.instanceMatrix.needsUpdate=true}}}
lvs.forEach((l,i)=>{l.rotation.x=l.userData.t+Math.sin(tk*1.3+i*1.7)*.035+Math.sin(tk*3.1+i)*.012;l.rotation.z=Math.sin(tk*1.1+i*2.3)*.03});
{const u2=(tk*.03)%1;plane.position.set(-2.62+u2*1.1,2.28+Math.sin(u2*3)*.02,-.846);plane.material.opacity=(Math.sin(tk*5)>.7?1:.3)*Math.sin(u2*Math.PI);const q=(tk%11)/11;if(q<.1){const w=q/.1;shoot.position.set(-1.75-w*.6,2.38-w*.28,-.846);shoot.material.opacity=Math.sin(w*Math.PI)*.9}else shoot.material.opacity=0}
vols.forEach((p,i)=>p.material.opacity=p.userData.o*(.85+.15*Math.sin(tk*.35+i*1.3)));steam.forEach((p,i)=>{const t=(tk*.25+i/3)%1;p.position.set(.52+Math.sin(t*6+i)*.012,.86+t*.14,-.42);p.material.opacity=Math.sin(t*Math.PI)*.18;p.scale.setScalar(.03+t*.05)});for(let i=0;i<DN;i++){dp[i*3]=dq[i*3]+Math.sin(tk*.4+i)*.04;dp[i*3+1]=dq[i*3+1]+Math.sin(tk*.3+i*1.7)*.05;dp[i*3+2]=dq[i*3+2]+Math.cos(tk*.35+i*.6)*.04}dg.attributes.position.needsUpdate=true;
ledM.color.set(0xff2f93).multiplyScalar(.3+sOn*1.6);ringM.color.setHSL(.72+.2*Math.sin(tk*.35),1,.58).multiplyScalar(.2+sOn*1.5);kgM.color.setHSL(.72+.2*Math.sin(tk*.35+1.1),1,.58).multiplyScalar(.06+sOn*.45);ledG.color.setHSL(.72+.2*Math.sin(tk*.35+2.2),1,.58).multiplyScalar(.1+sOn*.5);bias.intensity=sOn*1.1;halo.material.opacity=sOn*.25;hal2.material.opacity=.4+Math.sin(tk*2.1)*.04;tagM.opacity=.5+sOn*.5;tg.material.opacity=.08+sOn*.15;cyan.intensity=.25+sOn*1.2;rim.intensity=sOn*1.8;lbar.intensity=sOn*.55;under.intensity=sOn*1.6;neon.forEach(m=>{if(m.isSprite)m.material.opacity=m.userData.o*sOn;else m.material.color.copy(m.userData.c).multiplyScalar(.12+sOn*2.4*(1-.1*Math.max(0,Math.sin(tk*37)*Math.sin(tk*11.3))))})};
/* sign */
put(rb(1.8,.5,.01,.02,new T.MeshStandardMaterial({color:0x0d0a16,roughness:.92,metalness:0,envMapIntensity:.1})),0,1.78,-.888);{const cb2=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(.8,1.56,-.872),new T.Vector3(.82,1.3,-.884),new T.Vector3(.92,.95,-.886),new T.Vector3(.93,.78,-.83)]),30,.004,6),M(0x0b0c12,.6));cb2.castShadow=true;S.add(cb2)}
const neon=[],lsT=(()=>{const c=cvs(8,128),g=c.getContext('2d'),r=g.createLinearGradient(0,0,0,128);[[0,0],[.2,.05],[.38,.4],[.5,1],[.62,.4],[.8,.05],[1,0]].forEach(a=>r.addColorStop(a[0],'rgba(255,255,255,'+a[1]+')'));g.fillStyle=r;g.fillRect(0,0,8,128);return tx(c)})(),gm=col=>new T.MeshBasicMaterial({map:lsT,color:col,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),ledG=gm(0xff2f93);{const lgm=new T.Mesh(new T.PlaneGeometry(1.7,.13),ledG);lgm.position.set(0,.71,-.14);S.add(lgm)}
[[0xff2f93,-.45,.25],[0x20e6f0,.45,.2]].forEach(a=>{const p=new T.Sprite(new T.SpriteMaterial({map:hg,color:a[0],transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));p.scale.set(2.9,1.6,1);p.position.set(a[1],1.78,-.897);p.userData.o=a[2];S.add(p);neon.push(p)});
const tagC=cvs(1560,240),tagT=tx(tagC),tagM=new T.MeshBasicMaterial({map:tagT,transparent:true,opacity:.45,toneMapped:false,depthWrite:false});
const drawTag=()=>{const g=tagC.getContext('2d'),t='BUILD THAT GROW';g.clearRect(0,0,1560,240);let fs=200;g.font=fs+'px Pricedown,Impact,sans-serif';const w=g.measureText(t).width;if(w>1470){fs*=1470/w;g.font=fs+'px Pricedown,Impact,sans-serif'}g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const cx=780,cy=128;
g.fillStyle='rgba(255,47,147,.9)';g.fillText(t,cx+9,cy+9);g.strokeStyle='#0a0610';g.lineWidth=26;g.strokeText(t,cx,cy);g.strokeStyle='#ffffff';g.lineWidth=11;g.strokeText(t,cx,cy);
const gr=g.createLinearGradient(0,cy-fs*.45,0,cy+fs*.45);gr.addColorStop(0,'#ff5fa8');gr.addColorStop(.55,'#ff8a4a');gr.addColorStop(1,'#ffc94a');g.fillStyle=gr;g.fillText(t,cx,cy);tagT.needsUpdate=true};
drawTag();if(document.fonts&&document.fonts.load)document.fonts.load('200px Pricedown','BUILD THAT GROW').then(drawTag).catch(()=>{});
const tag=new T.Mesh(new T.PlaneGeometry(1.3,.2),tagM);tag.position.set(0,1.435,-.868);S.add(tag);
const tg=new T.Sprite(new T.SpriteMaterial({map:hg,color:0xff4f9a,transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));tg.scale.set(2.2,.8,1);tg.position.set(0,1.435,-.88);S.add(tg);

const off=new T.Mesh(new T.PlaneGeometry(1.4,.3),new T.MeshBasicMaterial({map:sg(0),transparent:true}));off.position.set(0,1.78,-.872);S.add(off);
const onM=new T.MeshBasicMaterial({map:sg(1),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),on=new T.Mesh(new T.PlaneGeometry(1.4,.3),onM);on.position.set(0,1.78,-.87);S.add(on);
/* light: hemi + moon fill + warm lamp key + ivory screen glow + lime sign glow */
S.add(new T.HemisphereLight(0xd96aa8,0x2a1250,.3));
const pinkL=new T.DirectionalLight(0xff4f9a,.22);pinkL.position.set(-2.5,2,1.5);S.add(pinkL);
const fill=new T.DirectionalLight(0x2fe0ea,.3);fill.position.set(2.5,2,1.5);S.add(fill);
const key=new T.SpotLight(0xffb066,3.4,3.5,.9,1,2);key.position.set(-.55,1.09,-.58);key.target.position.set(-.12,.76,-.4);key.castShadow=true;key.shadow.mapSize.set(smSz,smSz);key.shadow.bias=-.0006;key.shadow.normalBias=.04;key.shadow.radius=5;key.shadow.blurSamples=16;S.add(key,key.target);
const glow=new T.PointLight(0xf1ecdc,.5,1.2,2);glow.position.set(0,1.02,-.42);S.add(glow);
const lime=new T.PointLight(0xb9ff1f,0,3,2);lime.position.set(0,1.6,-.5);S.add(lime);
/* camera: wide establishing -> dolly in -> fill the screen */
const A=[1.9,1.38,1.85],Al=[0,1.12,-.5],B=[.55,1.2,.85],Bl=[0,1.1,-.55];let dEnd=1;
const rs=()=>{const W=st.clientWidth,H=st.clientHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.fov=W/H<1?56:38;cam.updateProjectionMatrix();const t=Math.tan(cam.fov*Math.PI/360);dEnd=Math.min(MH/2/t,MW/2/(t*cam.aspect))*.97};
const ro=new ResizeObserver(rs);ro.observe(st);offs.push(()=>ro.disconnect());rs();
let sOn=0,tk=0,ps=from||0,mx=0,my=0,mxs=0,mys=0,done=0;let lt=0,tgt=0;lsn('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function renderAll(){if(!PX){R.render(S,cam);return}
try{cam.updateMatrixWorld();
if(PX.rt&&ps<.65){const up=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion),d=new T.Vector3();up.y*=-1;cam.getWorldDirection(d);rc.up.copy(up);rc.position.set(cam.position.x,-cam.position.y,cam.position.z);rc.lookAt(rc.position.x+d.x,rc.position.y-d.y,rc.position.z+d.z);rc.projectionMatrix.copy(cam.projectionMatrix);rc.updateMatrixWorld();RU.uM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(rc.projectionMatrix).multiply(rc.matrixWorldInverse);fl.visible=fo.visible=false;R.setRenderTarget(PX.rt);R.render(S,rc);fl.visible=fo.visible=true}
const{main,lv}=PX;R.getDrawingBufferSize(PX.v);const w=PX.v.x|0,h=PX.v.y|0;if(w!==main.width||h!==main.height){main.setSize(w,h);lv.forEach((q,i)=>{const a=Math.max(2,w>>(i+1)),b=Math.max(2,h>>(i+1));q[0].setSize(a,b);q[1].setSize(a,b)})}
R.setRenderTarget(main);R.render(S,cam);
const pass=(m,tg)=>{PX.quad.material=m;R.setRenderTarget(tg);R.render(PX.sc,PX.oc)};
PX.br.uniforms.t.value=main.texture;pass(PX.br,lv[0][1]);
lv.forEach((q,i)=>{const src=i?lv[i-1][1]:lv[0][1],tex=i?src.texture:lv[0][1].texture;PX.bl.uniforms.t.value=tex;PX.bl.uniforms.d.value.set(1/q[0].width,0);pass(PX.bl,q[0]);PX.bl.uniforms.t.value=q[0].texture;PX.bl.uniforms.d.value.set(0,1/q[0].height);pass(PX.bl,q[1])});
const u=PX.cp.uniforms;u.tS.value=main.texture;lv.forEach((q,i)=>u['b'+i].value=q[1].texture);u.uT.value=tk%100;u.uF.value=1-cl(ps,.6,.92);u.uR.value.set(w,h);pass(PX.cp,null)}
catch(e){console.warn('[intro] post fx off:',e);PX=null;fl.visible=fo.visible=true;R.setRenderTarget(null);R.toneMapping=T.ACESFilmicToneMapping;R.render(S,cam)}}
let PX=null;
try{if(!(R.capabilities.isWebGL2&&(R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float'))))throw new Error('no float RT');
const mk=(w,h,s)=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:s||0,depthBuffer:!!s});
const v=new T.Vector2();R.getDrawingBufferSize(v);const w=Math.max(2,v.x|0),h=Math.max(2,v.y|0),lv=[];for(let i=0;i<5;i++){const a=Math.max(2,w>>(i+1)),b=Math.max(2,h>>(i+1));lv.push([mk(a,b),mk(a,b)])}
const vs='varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',SM=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:f,depthTest:false,depthWrite:false});
const br=SM({t:{value:null}},'uniform sampler2D t;varying vec2 vU;void main(){vec3 c=texture2D(t,vU).rgb;float l=max(c.r,max(c.g,c.b));c*=smoothstep(1.1,2.2,l);gl_FragColor=vec4(c,1.);}');
const bl=SM({t:{value:null},d:{value:new T.Vector2()}},'uniform sampler2D t;uniform vec2 d;varying vec2 vU;void main(){vec3 c=texture2D(t,vU).rgb*.227027;c+=(texture2D(t,vU+d*1.3846).rgb+texture2D(t,vU-d*1.3846).rgb)*.3162162;c+=(texture2D(t,vU+d*3.2308).rgb+texture2D(t,vU-d*3.2308).rgb)*.0702703;gl_FragColor=vec4(c,1.);}');
const cu={tS:{value:null},uT:{value:0},uF:{value:1},uE:{value:.8},uR:{value:new T.Vector2(1,1)}};for(let i=0;i<5;i++)cu['b'+i]={value:null};
const cp=SM(cu,`uniform sampler2D tS,b0,b1,b2,b3,b4;uniform float uT,uF,uE;uniform vec2 uR;varying vec2 vU;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 q=vU-.5;float r2=dot(q,q);vec2 ca=q*r2*.012*uF;
vec3 c=vec3(texture2D(tS,vU+ca).r,texture2D(tS,vU).g,texture2D(tS,vU-ca).b);
vec2 px=1./uR;vec3 sh=c*5.-texture2D(tS,vU+vec2(px.x,0.)).rgb-texture2D(tS,vU-vec2(px.x,0.)).rgb-texture2D(tS,vU+vec2(0.,px.y)).rgb-texture2D(tS,vU-vec2(0.,px.y)).rgb;c=max(c+(sh-c)*.12,0.);
vec3 b=texture2D(b0,vU).rgb*.5+texture2D(b1,vU).rgb*.45+texture2D(b2,vU).rgb*.4+texture2D(b3,vU).rgb*.35+texture2D(b4,vU).rgb*.3;
vec3 x=c+b*.28*uF;vec3 t=aces(x*uE);float l=dot(t,vec3(.299,.587,.114));
vec3 g=mix(t,vec3(l),-.18);g=mix(g,g*vec3(1.08,.96,1.1),1.-l);g*=mix(vec3(1.),vec3(1.06,1.,.92),l);g=pow(g,vec3(1.08));g=mix(g,g*g*(3.-2.*g),.35);
g*=1.-smoothstep(.25,.95,r2*2.4)*.7*uF;
vec3 o=mix(x,g,uF);o+=(hs(gl_FragCoord.xy+fract(uT)*91.)-.5)/180.;gl_FragColor=vec4(max(o,0.),1.);
#include <colorspace_fragment>
}`);
const sc=new T.Scene(),quad=new T.Mesh(new T.PlaneGeometry(2,2),br);quad.frustumCulled=false;sc.add(quad);
const rt=new T.WebGLRenderTarget(1024,576,{type:T.HalfFloatType});RU.tR.value=rt.texture;
PX={main:mk(w,h,4),lv,br,bl,cp,sc,oc:new T.OrthographicCamera(-1,1,1,-1,0,1),quad,rt,v};R.toneMapping=T.NoToneMapping}
catch(e){console.warn('[intro] post fx unavailable:',e);PX=null;fo.visible=false}
const rc=new T.PerspectiveCamera();
function frame0(){if(done)return;requestAnimationFrame(frame);
{const nw=performance.now(),dt=lt?Math.min(nw-lt,100):0;lt=nw;ps+=(tgt-ps)*(1-Math.exp(-dt/140))}
let a,b,la,lb,u;if(ps<.5){u=E(cl(ps,0,.5));a=A;b=B;la=Al;lb=Bl}else{u=E(cl(ps,.5,.93));a=B;b=[0,1.1,-.5345+dEnd];la=Bl;lb=[0,1.1,-.5345]}
const m=(1-cl(ps,0,.5))*.12,L=(i,q,z)=>q[i]+(z[i]-q[i])*u;{const sw=1-cl(ps,.5,.85);cam.position.set(L(0,a,b)+mxs*m+Math.sin(tk*.5)*.008*sw,L(1,a,b)-mys*m*.55+Math.sin(tk*.7)*.005*sw,L(2,a,b))}cam.lookAt(L(0,la,lb),L(1,la,lb),L(2,la,lb));
const s=E(cl(ps,.1,.4)),f=s<1&&Math.sin(ps*220)>.55?.35:1;onM.opacity=s*f;sOn=s*f;lime.intensity=s*f*1.4;
c1.style.opacity=1-cl(ps,.08,.3);st.style.setProperty('--gta',(1-cl(ps,.55,.9)).toFixed(3));c2.style.opacity=cl(ps,.5,.62)*(1-cl(ps,.82,.93));if(live){cam.updateMatrixWorld();const W=st.clientWidth,Hh=st.clientHeight,hw=MW/2,hh=MH/2,P=[[-hw,1.1+hh],[hw,1.1+hh],[hw,1.1-hh],[-hw,1.1-hh]].flatMap(p=>{vv.set(p[0],p[1],-.534+CR-Math.sqrt(CR*CR-p[0]*p[0])).project(cam);return[(vv.x+1)/2*W,(1-vv.y)/2*Hh]});fr.style.transform=HM(LW,Math.round(LW*9/16),P);fr.style.pointerEvents=ps>.8?'auto':'none';fr.style.setProperty('--on',smo(.4,.72,ps).toFixed(3));fr.style.setProperty('--cta',smo(.8,.92,ps).toFixed(3))}
anim();renderAll()}
function finish(skip){if(done)return;done=1;clearInterval(ci);offs.forEach(fn=>fn());sec.classList.add('out');window.__introEnd();setTimeout(()=>{try{S.traverse(o=>{o.geometry&&o.geometry.dispose();const m=o.material;m&&(Array.isArray(m)?m:[m]).forEach(x=>{x.map&&x.map.dispose();x.dispose()})});R.dispose();R.forceContextLoss&&R.forceContextLoss()}catch(e){}sec.remove()},skip?500:800)}
sec.querySelector('.ds-skip').addEventListener('click',()=>finish(1));lsn('keydown',e=>{if(e.key==='Escape')finish(1)});
const adv=d=>{if(!done)tgt=cl(tgt+d,0,1)};
sec.addEventListener('wheel',e=>{e.preventDefault();adv((e.deltaMode===1?e.deltaY*16:e.deltaMode===2?e.deltaY*innerHeight:e.deltaY)/(innerHeight*1.8))},{passive:false});
let ty=0;sec.addEventListener('touchstart',e=>{ty=e.touches[0].clientY},{passive:true});
sec.addEventListener('touchmove',e=>{e.preventDefault();const y=e.touches[0].clientY;adv((ty-y)/(innerHeight*1.1));ty=y},{passive:false});
lsn('keydown',e=>{const k=e.key;if(k==='ArrowDown'||k==='PageDown'||(k===' '&&e.target.tagName!=='BUTTON'))adv(.12);else if(k==='ArrowUp'||k==='PageUp')adv(-.12);else if(k==='End')adv(1);else if(k==='Home')adv(-1)});
function frame(){try{frame0()}catch(e){done=1;console.error(e);fb('render error: '+(e&&e.message))}}
frame()};window.__dsBack=()=>{if(!window.__dsTpl||document.getElementById('ds'))return;const n=window.__dsTpl.cloneNode(true);n.classList.add('back');document.body.appendChild(n);window.__introBegin&&window.__introBegin();dsRun(1)};
const dsRun=from=>{try{dsBoot(from)}catch(e){console.error(e);console.warn('[intro] 3D scene skipped: setup error');window.__introFallback()}};(window.THREE||window.__threeDone)?dsRun():addEventListener('three-ready',()=>dsRun(),{once:true})
