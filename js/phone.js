window.Phone=build=>{
const $=i=>document.getElementById(i),all=q=>[...document.querySelectorAll(q)],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const W=780,H=1646,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
const F='"Schibsted Grotesk",system-ui,sans-serif',cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=t=>1-(1-cl(t))**3;
const T=(s,x,y,z,w=500,f='#fff',al='left')=>{c.font=`${w} ${z}px ${F}`;c.fillStyle=f;c.textAlign=al;c.fillText(s,x,y)};
const R=(x,y,w,h,r,f)=>{r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();if(f){c.fillStyle=f;c.fill()}};
const wrap=(s,m,z,w)=>{c.font=`${w} ${z}px ${F}`;const o=[];let l='';for(const k of s.split(' ')){const n=l?l+' '+k:k;if(l&&c.measureText(n).width>m){o.push(l);l=k}else l=n}o.push(l);return o};
const tick=(x,y,s,f,p=1)=>{c.strokeStyle=f;c.lineWidth=s*.2;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(x-s*.42,y+s*.02);c.lineTo(x-s*.1,y+s*.33);if(p>.4)c.lineTo(x-s*.1+s*.56*cl((p-.4)/.6),y+s*.33-s*.68*cl((p-.4)/.6));c.stroke()};
const top=(t,f='#fff')=>{T(t,86,84,34,650,f);R(W/2-104,38,208,60,30,'#000');c.fillStyle=f;R(W-128,58,54,27,8,f);c.fillRect(W-71,66,5,11);for(let i=0;i<4;i++)c.fillRect(W-196+i*13,84-(9+i*6),8,9+i*6)};
const ear=(x,y,s,a,b)=>{c.strokeStyle=a;c.lineWidth=s*.07;c.beginPath();c.arc(x,y-s*.62,s*.16,0,7);c.stroke();c.fillStyle=a;c.beginPath();c.arc(x,y,s*.46,Math.PI,0);c.lineTo(x+s*.56,y+s*.1);c.lineTo(x-s*.56,y+s*.1);c.fill();c.fillStyle=b;c.beginPath();c.arc(x,y-s*.16,s*.13,0,7);c.fill();for(let i=-3;i<4;i++){c.beginPath();c.arc(x+i*s*.16,y+s*.22,s*.075,0,7);c.fill()}};
let zones=[],hot=null;
const find=(x,y)=>{for(let i=zones.length;i--;){const[a,b,w,h]=zones[i];if(x>=a-6&&x<=a+w+6&&y>=b-6&&y<=b+h+6)return zones[i]}};
const zone=(x,y,w,h,f)=>zones.push([x,y,w,h,f]);
const btn=(s,x,y,w,h,f,o={})=>{const{fill='#3ddc84',ink='#06170f',z=36,r=h/2}=o,on=hot&&hot[0]===x&&hot[1]===y&&hot[2]===w;R(x,y,w,h,r,fill);if(on){R(x,y,w,h,r,'#ffffff40')}T(s,x+w/2,y+h/2+z*.35,z,650,ink,'center');zone(x,y,w,h,f)};
const fit=(s,x,y,m,z,w,f,al)=>{c.font=`${w} ${z}px ${F}`;const k=Math.min(1,m/c.measureText(s).width);T(s,x,y,z*k,w,f,al)};
const art=(k,x,y,s,a)=>{c.lineCap=c.lineJoin='round';
if(k==='ear')return ear(x,y+s*.1,s*.8,a,'#fff6e6');
if(k==='hoop'){c.strokeStyle=a;c.lineWidth=s*.075;[-.27,.27].forEach(d=>{c.beginPath();c.arc(x+d*s,y,s*.21,0,7);c.stroke()});return}
if(k==='cake'){R(x-s*.46,y+s*.28,s*.92,s*.08,s*.04,'#ffffffcc');R(x-s*.36,y-s*.1,s*.72,s*.38,s*.05,a);R(x-s*.36,y-s*.14,s*.72,s*.15,s*.06,'#fff6e6');c.fillStyle='#fff6e6';[-.24,-.04,.17].forEach((d,i)=>{R(x+d*s,y-s*.05,s*.1,s*(.13+i%2*.07),s*.05,'#fff6e6')});c.fillStyle='#d8263f';[-.2,0,.2].forEach(d=>{c.beginPath();c.arc(x+d*s,y-s*.19,s*.065,0,7);c.fill()});return}
c.fillStyle=a;c.beginPath();[[-.14,-.42],[.14,-.42],[.44,-.24],[.36,-.02],[.23,-.09],[.28,.44],[-.28,.44],[-.23,-.09],[-.36,-.02],[-.44,-.24]].forEach(([u,v],i)=>c[i?'lineTo':'moveTo'](x+u*s,y+v*s));c.closePath();c.fill();c.strokeStyle='#ffffffb0';c.lineWidth=s*.022;c.beginPath();c.moveTo(x-s*.1,y-s*.41);c.lineTo(x,y-s*.2);c.lineTo(x+s*.1,y-s*.41);c.moveTo(x,y-s*.2);c.lineTo(x,y+s*.02);c.moveTo(x-s*.26,y+s*.34);c.lineTo(x+s*.26,y+s*.34);c.stroke()};
const goods={Jewellery:{shop:'Little Ghungroo',line:['Earrings that','talk back'],items:[['Pearl jhumkas',650,'ear','#c98a1b'],['Oxidised hoops',480,'hoop','#5f6b66'],['Temple studs',540,'ear','#a3521d'],['Gold hoops',720,'hoop','#c98a1b']]},
Cakes:{shop:'Butter Paper',line:['Baked at six,','gone by noon'],items:[['Chocolate truffle',850,'cake','#5a2e1c'],['Pineapple cream',700,'cake','#eab53c'],['Strawberry',780,'cake','#e0627a'],['Red velvet',900,'cake','#a11f2d']]},
Clothes:{shop:'Kapda Kona',line:['Cotton that','can breathe'],items:[['Red cotton kurta',1150,'kurta','#b8322a'],['Indigo kurta',1350,'kurta','#27408b'],['Mustard kurta',1250,'kurta','#d1921c'],['Green kurta',1190,'kurta','#2f6b4a']]}};
const rs=n=>'₹'+n.toLocaleString('en-IN');
const chat=(name,msgs,typing,t,{sub='Sample chatbot',opts=[],clock='2:14'}={})=>{c.fillStyle='#0b1512';c.fillRect(0,0,W,H);c.strokeStyle='#12241d';c.lineWidth=5;for(let y=260;y<H;y+=120)for(let x=(y/120%2|0)*60+30;x<W;x+=120){R(x,y,46,30,12);c.stroke()}
let y=H-170;for(let i=opts.length;i--;){y-=88;btn(opts[i][0],40,y,W-80,88,opts[i][1],{fill:'#123d30',ink:'#7df0b0'});c.strokeStyle='#3ddc84';c.lineWidth=3;R(40,y,W-80,88,44);c.stroke();y-=14}if(opts.length)y-=10;
if(typing){R(40,y-84,150,84,34,'#1d2c26');for(let i=0;i<3;i++){c.fillStyle='#a9b8af';c.beginPath();c.arc(80+i*34,y-42-(calm?0:Math.max(0,Math.sin(t*8-i*.8))*9),9,0,7);c.fill()}y-=104}
for(let i=msgs.length;i--&&y>120;){const[me,s,d]=msgs[i];if(d){y-=s;R(40,y,600,s,34,'#22332c');d(40,y,600);y-=20;continue}
const l=wrap(s,520,37,450),w=Math.max(...l.map(q=>c.measureText(q).width))+64+(me?46:0),h=l.length*48+44;y-=h;const x=me?W-40-w:40;R(x,y,w,h,34,me?'#0c6b50':'#22332c');l.forEach((q,n)=>T(q,x+32,y+58+n*48,37,450));if(me){tick(W-88,y+h-28,20,'#7df0b0');tick(W-76,y+h-28,20,'#7df0b0')}y-=20}
R(0,0,W,216,0,'#123d30');top(clock);c.fillStyle='#f6f4ed';c.beginPath();c.arc(94,162,38,0,7);c.fill();T((name[0]||'S').toUpperCase(),94,176,40,700,'#123d30','center');fit(name,152,156,560,38,650);T(sub,152,196,28,450,'#b4d3c6');
R(30,H-130,W-150,88,44,'#22332c');T('Message',74,H-75,34,450,'#8fa198');c.fillStyle='#3ddc84';c.beginPath();c.arc(W-72,H-86,44,0,7);c.fill();c.fillStyle='#06170f';c.beginPath();c.moveTo(W-92,H-108);c.lineTo(W-50,H-86);c.lineTo(W-92,H-64);c.lineTo(W-84,H-86);c.fill()};
const tabs=(id,list,f,on=0)=>{const b=list.map((s,i)=>{const e=document.createElement('button');e.type='button';if(Array.isArray(s)){e.className='sw';e.style.background=`linear-gradient(135deg,${s[1]} 50%,${s[2]} 50%)`;e.setAttribute('aria-label',s[0])}else e.textContent=s;e.onclick=()=>set(i);return e}),set=(i,q)=>{b.forEach((e,n)=>e.setAttribute('aria-pressed',n===i));if(!q)f(i)};$(id).replaceChildren(...b);set(on,1);return set};
let mine='';const named=[];const field=$('name');field?.addEventListener('input',()=>{mine=field.value.trim();named.forEach(f=>f(mine));note()});
const contact=(want,extra=()=>'')=>{const w=[['neil','Neil','918591897995'],['dhruv','Dhruv','917828811571']];const say=n=>`Hi ${n}, I'm looking for ${want}${mine?` for ${mine}`:''}${extra()}. Can we talk?`;note=()=>w.forEach(([i,n,p])=>{$(i).href=`https://wa.me/${p}?text=${encodeURIComponent(say(n))}`});note();return t=>chat('Neil',[[1,say('Neil')]],false,t,{sub:'Your message',clock:'11:05'})};
let note=()=>{};
const secs=all('section');let at=0,scene=-1,since=0;
const place=()=>{const m=innerHeight/2,b=secs.map(s=>{const r=s.getBoundingClientRect();return[r.top,r.height]});let v=0;for(let i=0;i<b.length;i++){const[y,h]=b[i];if(y<=m)v=i+(i<b.length-1?cl((m-y-h*.62)/(h*.38+b[i+1][1]*.12)):0)}return v};
const nav=$('nav'),links=[...nav.querySelectorAll('a')],bar=nav.querySelector('i'),home=links.find(l=>l.getAttribute('aria-current'));
const lit=a=>{links.forEach(l=>l.classList.toggle('on',l===a));bar.style.width=(a?a.offsetWidth:0)+'px';if(a)bar.style.transform=`translateX(${a.offsetLeft}px)`};
links.forEach(l=>{l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')lit(l)});l.addEventListener('click',()=>lit(l))});nav.addEventListener('pointerleave',()=>lit(home));const relit=()=>lit(home);addEventListener('resize',relit);addEventListener('pageshow',relit);document.fonts?.ready.then(relit);relit();
const screens=build({$,all,c,W,H,T,R,wrap,tick,top,ear,art,fit,btn,zone,chat,goods,rs,tabs,named,contact,calm,cl,ez,mine:()=>mine,note:()=>note()});
const wide=[[.44,0,1.2,-.16,-.3,-.12],[.44,0,1.2,0,-.12,.01],[.44,0,1.2,-.04,6.55,-.03],[.44,0,1.2,0,6.13,.02]],slim=[[0,-3,.9,-.14,-.2,-.08],[2.7,-2,.7,0,-.5,.2],[2.7,-4,.8,.1,5.8,.1],[2.7,-4,.8,0,6.05,0]];
const near=all('canvas.near').map(n=>{n.width=W;n.height=H;const k=secs.indexOf(n.closest('section')),x=n.getContext('2d');n.addEventListener('click',e=>{if(Math.round(at)!==k)return;const b=n.getBoundingClientRect(),z=find((e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H);if(z)z[4]()});return[k,x,n]});
const draw=now=>{const n=Math.max(0,Math.min(screens.length-1,Math.round(at)));if(n!==scene){if(screens[n]!==screens[scene])since=now;scene=n}zones=[];c.textBaseline='alphabetic';c.globalAlpha=1;screens[n]((now-since)/1000);if(innerWidth<=600)for(const[k,x]of near)if(k===n)x.drawImage(cv,0,0)};
let ok=false;
try{
const X=THREE,ren=new X.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});ren.outputEncoding=X.sRGBEncoding;ren.toneMapping=X.ACESFilmicToneMapping;ren.autoClear=false;
const S=new X.Scene(),cam=new X.PerspectiveCamera(30,1,.1,100);cam.position.z=20;
const st=new X.Scene();st.add(new X.Mesh(new X.BoxGeometry(40,40,40),new X.MeshBasicMaterial({color:0x07100c,side:X.BackSide})));
[[-14,6,4,1,18,8,0xffffff,9],[13,9,-3,1,12,12,0xbfffe0,5],[0,17,2,16,1,5,0xffffff,7],[6,-14,8,14,1,3,0x3ddc84,3],[-5,3,17,2.4,13,1,0xffffff,4]].forEach(([x,y,z,w,h,d,k,p])=>{const m=new X.Mesh(new X.BoxGeometry(w,h,d),new X.MeshBasicMaterial({color:new X.Color(k).multiplyScalar(p)}));m.position.set(x,y,z);st.add(m)});
S.environment=new X.PMREMGenerator(ren).fromScene(st,.025).texture;
const rr=(w,h,r)=>{const s=new X.Shape(),x=w/2,y=h/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-Math.PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,Math.PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,Math.PI/2,Math.PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5);return s};
const face=(w,h,r)=>{const g=new X.ShapeGeometry(rr(w,h,r),24),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g};
const ph=new X.Group(),metal=new X.MeshStandardMaterial({color:0x8f978f,metalness:1,roughness:.24}),put=(g,m,x=0,y=0,z=0)=>{const o=new X.Mesh(g,m);o.position.set(x,y,z);ph.add(o);return o};
const ex=(w,h,r,d,b)=>new X.ExtrudeGeometry(rr(w-b*2,h-b*2,r-b),{depth:d-b*2,bevelThickness:b,bevelSize:b,bevelSegments:6,curveSegments:24}).translate(0,0,-(d-b*2)/2);
put(ex(3.62,7.36,.62,.4,.09),metal);put(face(3.5,7.24,.57),new X.MeshBasicMaterial({color:0x020303}),0,0,.202);
const tex=new X.CanvasTexture(cv);tex.encoding=X.sRGBEncoding;tex.anisotropy=ren.capabilities.getMaxAnisotropy();tex.generateMipmaps=false;tex.minFilter=X.LinearFilter;
const glass=put(face(3.34,7.05,.5),new X.MeshBasicMaterial({map:tex,toneMapped:false}),0,0,.206);
put(face(3.5,7.24,.57),new X.MeshStandardMaterial({color:0,roughness:.08,metalness:0,transparent:true,blending:X.AdditiveBlending,depthWrite:false,envMapIntensity:.16}),0,0,.21);
[[1.82,1.1,1.1],[-1.82,1.5,.6],[-1.82,.7,.6]].forEach(([x,y,h])=>put(ex(.08,h,.035,.14,.02),metal,x,y,0));
const bk=document.createElement('canvas');bk.width=512;bk.height=1060;const b=bk.getContext('2d');b.fillStyle='#16382c';b.fillRect(0,0,512,1060);b.translate(256,560);b.scale(4.4,4.4);b.translate(-37.5,-34);b.lineCap=b.lineJoin='round';b.lineWidth=2.6;b.strokeStyle='#f6f4ed';b.stroke(new Path2D('M17 18v32M17 18h12c5 0 8 3 8 8s-3 8-8 8H17M17 34h13c6 0 9 3 9 8s-3 8-9 8H17M38 50l10-32 10 32M42 39h12'));b.strokeStyle=b.fillStyle='#d1bd94';b.lineWidth=2;b.stroke(new Path2D('M35 29c2-3 4-4 7-4'));b.beginPath();b.arc(43,24.5,2,0,7);b.fill();
const bt=new X.CanvasTexture(bk);bt.encoding=X.sRGBEncoding;const back=put(face(3.5,7.24,.57),new X.MeshPhysicalMaterial({map:bt,roughness:.42,metalness:.1,clearcoat:.7,clearcoatRoughness:.2}),0,0,-.202);back.rotation.y=Math.PI;
const cb=put(ex(2.9,1,.5,.16,.05),new X.MeshStandardMaterial({color:0x1b3a2f,metalness:.7,roughness:.3}),0,2.75,-.25);
[-.9,0].forEach(x=>{const r=put(new X.CylinderGeometry(.36,.36,.12,48),metal,x,2.75,-.34);r.rotation.x=Math.PI/2;const g=put(new X.CylinderGeometry(.29,.29,.13,48),new X.MeshPhysicalMaterial({color:0x05080a,roughness:.05,metalness:.3,clearcoat:1}),x,2.75,-.345);g.rotation.x=Math.PI/2});
const fl=put(new X.CylinderGeometry(.12,.12,.12,24),new X.MeshStandardMaterial({color:0xfff2d0,emissive:0x554a30}),.85,2.75,-.3);fl.rotation.x=Math.PI/2;
S.add(ph);const sun=new X.DirectionalLight(0xffffff,.7);sun.position.set(-4,6,-9);S.add(sun);
const bg=new X.Scene(),bc=new X.OrthographicCamera(-1,1,1,-1,0,1),U={t:{value:0},a:{value:1},m:{value:new X.Vector2(.7,.5)},r:{value:new X.Vector3(0,0,9)},s:{value:0}};
bg.add(new X.Mesh(new X.PlaneGeometry(2,2),new X.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`precision highp float;varying vec2 v;uniform float t,a,s;uniform vec2 m;uniform vec3 r;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=v*vec2(a,1.),q=p-m*vec2(a,1.);float d=length(q);vec2 w=p+q*.35*exp(-d*3.);
float k=length(p-r.xy*vec2(a,1.)),e=exp(-abs(k-r.z*.9)*16.)*exp(-r.z*1.6);w+=e*.12;
float f=n(w*1.7+vec2(t*.05,s*.5-t*.03));f=n(w*2.3+f*1.9+vec2(-t*.04,s*.3));float l=pow(1.-abs(f*2.-1.),2.6);
vec3 c=vec3(.012,.022,.018)+vec3(.012,.1,.062)*l*.8+vec3(.03,.24,.15)*exp(-d*2.4)*.75+vec3(.2,.7,.45)*e*.5;
c*=mix(.35,1.,smoothstep(0.,.75,v.x+.25*(1.-step(1.,a))+.0));c+=(h(gl_FragCoord.xy+t)-.5)*.012;gl_FragColor=vec4(c,1.);}`})));
let hw=5,small=false;const size=()=>{const w=innerWidth,h=$('gl').clientHeight||innerHeight;ren.setPixelRatio(Math.min(devicePixelRatio||1,1.75));ren.setSize(w,h,false);cam.aspect=U.a.value=w/h;cam.updateProjectionMatrix();hw=Math.tan(Math.PI/12)*20*cam.aspect;small=w<=600};size();addEventListener('resize',size);
let mx=0,my=0,tx=0,ty=0,spin=0,drag=null,kick=0,lp=0,ls=-1,lastBox='';
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}if(drag!==null){spin+=(e.clientX-drag)*.009;drag=e.clientX}},{passive:true});
const ray=new X.Raycaster(),pt=new X.Vector2(),free=e=>!e.target.closest('a,button,input,label,summary,details,canvas.near');
const hit=e=>{pt.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(pt,cam);const h=ray.intersectObject(glass)[0];return h&&find(h.uv.x*W,(1-h.uv.y)*H)};
const onPhone=e=>{hit(e);return ray.intersectObject(glass).length>0};let down=null;addEventListener('pointerdown',e=>{if(!free(e))return;down=[e.clientX,e.clientY];U.r.value.set(e.clientX/innerWidth,1-e.clientY/innerHeight,0);const z=hit(e);kick=z?.03:.1;if(e.pointerType==='mouse'&&e.button===0&&!z&&e.target.matches('section')){drag=e.clientX;e.preventDefault()}});
addEventListener('pointerup',e=>{drag=null;if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<9&&free(e)){const z=hit(e);if(small&&onPhone(e))$('try').querySelector('.near').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'});else if(z){U.r.value.z=9;z[4]()}}down=null});addEventListener('pointercancel',()=>{drag=down=null});addEventListener('blur',()=>{drag=down=null});
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;hot=free(e)?hit(e)||null:null;document.documentElement.style.cursor=hot?'pointer':''},{passive:true});
let poses=[];const box=[];for(const x of[-1.81,1.81])for(const y of[-3.68,3.68])for(const z of[-.38,.22])box.push(new X.Vector3(x,y,z));
const fitAll=()=>{const w=innerWidth,h=$('gl').clientHeight||innerHeight,un=2*Math.tan(Math.PI/12)*20/h,floor=h-(w<=760?76:8);poses=(small?slim:wide).map((k,i)=>{k=k.slice();k[0]*=hw;if(small&&i)return k;
let hi=w<=1000?76:12,lo=floor,wide=w*(small?.94:w>1000?.4:.48),cx=w/2+k[0]/un;const e=secs[i],y0=e.getBoundingClientRect().top;
if(small){const m=e.lastElementChild;hi=m.getBoundingClientRect().bottom-y0+8;cx=w/2}
if(lo-hi<170)hi=lo-170;const g=new X.Object3D(),v=new X.Vector3();cam.updateMatrixWorld();
for(let n=0;n<9;n++){g.position.set(k[0],k[1],0);g.scale.setScalar(k[2]);g.rotation.set(k[3],k[4],k[5]);g.updateMatrixWorld();let a=9e9,b=-9e9,c=9e9,d=-9e9;for(const q of box){v.copy(q).applyMatrix4(g.matrixWorld).project(cam);const X0=(v.x+1)/2*w,Y0=(1-v.y)/2*h;a=Math.min(a,X0);b=Math.max(b,X0);c=Math.min(c,Y0);d=Math.max(d,Y0)}
k[2]*=Math.min((lo-hi-8)/(d-c),wide/(b-a));k[0]+=(Math.min(small||w<=1000?cx:Math.max(cx,w*.585+(b-a)/2),w-14-(b-a)/2)-(a+b)/2)*un;k[1]-=((hi+lo)/2-(c+d)/2)*un}
return k})};
size();fitAll();addEventListener('resize',fitAll);document.fonts?.ready.then(fitAll);
const s5=x=>x*x*(3-2*x);
const frame=now=>{const dt=Math.min(.05,(now-lp)/1000||.016);lp=now;const goal=place();at=calm?goal:at+(goal-at)*(1-Math.exp(-dt*7));
if(now-ls>(small?45:33)){ls=now;draw(now);tex.needsUpdate=true}
const K=poses,i=Math.max(0,Math.min(K.length-2,Math.floor(at))),f=s5(at-i),A=K[i],B=K[i+1],v=A.map((x,n)=>x+(B[n]-x)*f);
tx+=(mx-tx)*.06;ty+=(my-ty)*.06;if(drag===null)spin+=(Math.round(spin/6.2832)*6.2832-spin)*(1-Math.exp(-dt*3));kick*=.92;const o=calm?0:now/1000;
ph.position.set(v[0],v[1]+(calm?0:Math.sin(o*.9)*.07),0);ph.scale.setScalar(v[2]*(1-kick*.3));ph.rotation.set(v[3]+(calm?0:ty*.12)+kick,v[4]+(calm?0:tx*.2)+spin,v[5]);
U.t.value=o;U.s.value=at;U.r.value.z+=dt;U.m.value.set(tx*.5+.5,.5-ty*.5);ren.clear();ren.render(bg,bc);ren.render(S,cam)};
at=place();ren.setAnimationLoop(now=>{if(!document.hidden)frame(now)});ok=true;
}catch(e){console.log('flat phone: '+e.message)}
if(!ok){$('gl').hidden=true;cv.id='flat';document.body.prepend(cv);cv.style.zIndex=1;cv.onclick=e=>{const z=find(e.offsetX/cv.offsetWidth*W,e.offsetY/cv.offsetHeight*H);if(z)z[4]()};setInterval(()=>{at=Math.round(place());draw(performance.now());cv.style.display=innerWidth<=600&&at?'none':''},60)}
};
