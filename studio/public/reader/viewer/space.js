"use strict";(()=>{var Mb=Object.defineProperty;var bb=(n,e,t)=>e in n?Mb(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var xx=(n,e,t)=>bb(n,typeof e!="symbol"?e+"":e,t);function Tc(n,e=!1){let t=Array.isArray(e?.slots)?e.slots.length:n;return!Number.isFinite(t)||t<1?1:Math.max(1,Math.ceil(t/2))}var Hl=n=>Math.max(1,n)/63;function Wp(n,e){let t=Math.round(n*Math.max(0,Math.min(1,e)));return{left:t,right:n-t}}function vx(n,e){let t=n.filter(c=>c.mat==="\u0421\u0440\u0435\u0437");if(!t.length||t.length===e)return n;let i=t.map(c=>{let l=c.p.filter((u,h)=>h%3===2);return[Math.min(...l),Math.max(...l)]}),s=Math.min(...i.map(c=>c[0])),o=(Math.max(...i.map(c=>c[1]))-s)/e,a=Array.from({length:e},(c,l)=>{let u=Math.min(t.length-1,Math.floor((l+.5)*t.length/e)),h=t[u],[f,d]=i[u],g=Math.max(1e-8,d-f);return{...h,p:h.p.map((x,m)=>m%3===2?s+l*o+(x-f)/g*o*(l===e-1?1:.977):x)}});return[...n.filter(c=>c.mat!=="\u0421\u0440\u0435\u0437"),...a]}var sr={gravity:"\u0413\u0440\u0430\u0432\u0438\u0442\u0430\u0446\u0438\u044F",explode:"\u0412\u0437\u0440\u044B\u0432-\u0441\u0445\u0435\u043C\u0430",gallery:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F",layers:"\u0421\u043B\u043E\u0438",custom:"\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F",accordion:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",sphere:"\u0421\u0444\u0435\u0440\u0430",cascade:"\u041A\u0430\u0441\u043A\u0430\u0434",vortex:"\u0412\u0438\u0445\u0440\u044C",dna:"\u0414\u041D\u041A",mobius:"\u041B\u0435\u043D\u0442\u0430 \u041C\u0451\u0431\u0438\u0443\u0441\u0430",petals:"\u0426\u0432\u0435\u0442\u043E\u043A",solar:"\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",rain:"\u0414\u043E\u0436\u0434\u044C",flock:"\u0420\u043E\u0439",domino:"\u0414\u043E\u043C\u0438\u043D\u043E",rooms:"\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",stairs:"\u0411\u0435\u0441\u043A\u043E\u043D\u0435\u0447\u043D\u0430\u044F \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430",cube:"\u041A\u0443\u0431",drain:"\u0412\u043E\u0434\u043E\u0432\u043E\u0440\u043E\u0442",float:"\u041D\u0435\u0432\u0435\u0441\u043E\u043C\u043E\u0441\u0442\u044C",burst:"\u0412\u0437\u0440\u044B\u0432 \u0438\u0437 \u043A\u043E\u0440\u0435\u0448\u043A\u0430",fabric:"\u0422\u043A\u0430\u043D\u044C",path:"\u0422\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u044F"},wb={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",cloth:"\u0422\u043A\u0430\u043D\u044C",vinyl:"\u0412\u0438\u043D\u0438\u043B",metal:"\u041C\u0435\u0442\u0430\u043B\u043B",plastic:"\u041F\u043B\u0430\u0441\u0442\u0438\u043A",board:"\u0424\u0430\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u043A\u0430\u0440\u0442\u043E\u043D"},Sb=[0,0,1,1],jt=(n,e,t,i)=>Number.isFinite(n)?+Math.min(t,Math.max(e,n)).toFixed(4):i,Xp=n=>jt(n,0,1,0);function ga(n={},e=!0){let t=Sb.map((s,r)=>jt(n?.curve?.[r],0,1,s)),i=new Map;if(Array.isArray(n?.points))for(let s of n.points.slice(0,16)){if(!Number.isFinite(s?.at)||!Number.isFinite(s.v))continue;let r=Xp(s.at);i.set(r,{at:r,v:jt(s.v,0,e?1:2,1)})}return{curve:t,points:[...i.values()].sort((s,r)=>s.at-r.at)}}function Tb(n){return{camera:ga(n?.camera),book:ga(n?.book),light:ga(n?.light,!1),sound:ga(n?.sound,!1),stock:ga(n?.stock),binding:ga(n?.binding),set:ga(n?.set)}}function Ab(n,[e,t,i,s]){if(n<=0||n>=1||e===t&&i===s)return n;let r=(c,l,u)=>c*(3*(1-c)*((1-c)*l+c*u)+c*c),o=0,a=1;for(let c=0;c<17;c++){let l=(o+a)*.5;r(l,e,i)<n?o=l:a=l}return r((o+a)*.5,t,s)}function wr(n,e,t=!0){if(!n)return t?e:1;let i={at:0,v:t?0:1},s={at:1,v:1};for(let r of n.points)if(r.at<=e)i=r;else{s=r;break}return i.at===e||s.at<=i.at?i.v:i.v+(s.v-i.v)*Ab((e-i.at)/(s.at-i.at),n.curve)}function Gl(n={}){return{x:jt(n?.x,-8,8,-3),y:jt(n?.y,-8,8,2),z:jt(n?.z,.5,8,5),gain:jt(n?.gain,0,2,1)}}function qp(n={}){return{page:jt(Math.round(n.page),1,600,1),x:jt(n.x,-10,10,0),y:jt(n.y,-7,7,0),z:jt(n.z,-14,12,0),scale:jt(n.scale,.15,3,1),angle:jt(n.angle,-180,180,0),tilt:jt(n.tilt,-85,85,0)}}function Eb(n={}){return{paper:n?.paper===!0,collisions:n?.collisions!==!1,sag:jt(n?.sag,0,100,60),shadows:jt(n?.shadows,0,100,68),settle:n?.settle===!0,drop:jt(n?.drop,1,18,4),gravity:jt(n?.gravity,-100,100,0),wind:jt(n?.wind,0,100,0),heading:jt(n?.heading,-180,180,0),noise:jt(n?.noise,0,100,0),tether:jt(n?.tether,0,100,0),x:jt(n?.x,-100,100,0),y:jt(n?.y,-100,100,0),z:jt(n?.z,-12,12,0),spring:jt(n?.spring,0,100,0),lag:jt(n?.lag,-100,100,0),spin:jt(n?.spin,-180,180,0),axis:["x","y","z"].includes(n?.axis)?n.axis:"y",depth:jt(n?.depth,0,200,100),manual:n?.manual===!0,progress:jt(n?.progress,0,100,100)}}function Cb(n){if(!Array.isArray(n))return[];let e=[];for(let t of n.slice(0,320)){if(!Array.isArray(t)||!Number.isFinite(t[0])||!Number.isFinite(t[1]))continue;let i=Xp(t[0]),s=Xp(t[1]),r=e.at(-1);(!r||Math.hypot(i-r[0],s-r[1])>.001)&&e.push([i,s])}return e}function yx(n,e){let t=new Map;if(Array.isArray(n.placed))for(let i of n.placed.slice(0,300))Number.isInteger(i?.page)&&i.page<=e&&i.page>0&&t.set(i.page,qp(i));return{forces:Eb(n.forces),path:Cb(n.path),threadVisible:n.threadVisible!==!1,skin:typeof n.skin=="string"&&Object.hasOwn(wb,n.skin)?n.skin:"paper",lamps:n.lamps===!0,key:Gl(n.key),rim:Gl(n.rim??{x:2,y:4,z:2}),placed:[...t.values()],scatter:jt(n.scatter,0,100,50),inertia:jt(n.inertia,0,100,48),fanCount:jt(Math.round(n.fanCount),1,4,1),diffusion:jt(n.diffusion,0,100,45),fiber:jt(n.fiber,0,100,40)}}function Yp(n){return{tracks:Tb(n.tracks),dof:jt(n.dof,0,100,0),blur:jt(n.blur,0,100,0),lock:n.lock===!0,fx:jt(n.fx,0,100,50),fy:jt(n.fy,0,100,50)}}var VR={wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",ring:"\u041E\u0440\u0431\u0438\u0442\u0430",table:"3D-\u0441\u0442\u043E\u043B",...sr};var Rb={glass:"\u0421\u0442\u0435\u043A\u043B\u043E",ink:"\u0413\u0440\u0430\u0444\u0438\u0442",light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F"},Ib=n=>typeof n=="string"&&/^#[a-f\d]{6}$/i.test(n)?n.slice(1):"",Pb=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function _x(n){if(n.get("embed")!=="1")return null;let e=n.get("skin"),t=Ib("#"+n.get("accent"));return{skin:Pb(Rb,e)?e:"glass",hideMenu:n.get("menu")==="0",accent:t?"#"+t:""}}var Wh=n=>Math.min(.95,Math.max(.05,n)),Do=(n,e={},t="")=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))i.setAttribute(s,r);return i.textContent=t,i};function Mx(n,e,t){let i=Do("div",{class:"authorGuides"}),s=Do("div",{class:"guideBar"}),r=Do("div",{class:"guideBox"}),o=Do("div",{class:"guideMarks"}),a="",c=new Set,l=null,u=!0,h=[],f=0;i.append(o,r,s),r.hidden=!0,i.hidden=!0,document.body.appendChild(i);let d=S=>({x:S.clientX/innerWidth,y:S.clientY/innerHeight}),g=S=>(S*100).toFixed(3)+"%",x=(S,E,w)=>{S.style.left=g(E),S.style.top=g(w)};function m(S,E,w,M=!1){let C=Do("button",{type:"button"},S);w!=null&&C.setAttribute("aria-pressed",String(w)),C.onclick=E,C.disabled=M,s.appendChild(C)}function p(){s.replaceChildren(),a==="lights"&&s.appendChild(Do("span",{},"\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0441\u0432\u0435\u0442\u0430")),a==="select"&&(s.appendChild(Do("span",{},c.size?"\u0412\u044B\u0431\u0440\u0430\u043D\u043E \xB7 "+c.size:"\u041E\u0431\u0432\u0435\u0434\u0438 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B")),m("\u041F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",()=>y("y"),null,c.size<2),m("\u041F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",()=>y("x"),null,c.size<2),m("\u0421\u0435\u0442\u043A\u0430",()=>{u=!u,p()},u),m("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C",()=>{let S=e().design.placed.filter(E=>!c.has(E.page));t({placed:S}),c.clear(),p()},null,!c.size)),m("\u0413\u043E\u0442\u043E\u0432\u043E",()=>_(""))}function _(S){a=S,c.clear(),l=null,i.hidden=!a,r.hidden=!0,p(),b(),document.body.classList.toggle("editing-guides",!!S)}function v(S){let E=new Map(e().design.placed.map(w=>[w.page,w]));for(let w of h)if(c.has(w.page)){let M=qp(S(w.p));E.set(M.page,M)}t({placed:[...E.values()].slice(0,300)})}function y(S){let E=h.filter(M=>c.has(M.page));if(!E.length)return;let w=E.reduce((M,C)=>M+C.p[S],0)/E.length;v(M=>({...M,[S]:u?Math.round(w*4)/4:w}))}function b(){if(!a||!n()||l)return;o.replaceChildren();let S=(E,w,M,C,I)=>{let U=Do("button",{"data-id":C,"aria-pressed":String(I),"aria-label":M},M);x(U,E,w),o.appendChild(U)};if(a==="lights")for(let E of["key","rim"]){let{x:w,y:M}=n().lampPoint(E);S(Wh(w),Wh(M),E==="key"?"\u0420\u0438\u0441\u0443\u044E\u0449\u0438\u0439":"\u041A\u043E\u043D\u0442\u0440\u043E\u0432\u043E\u0439",E,E==="key")}else{h=n().anchors();for(let E of h)E.x>=0&&E.x<=1&&E.y>=0&&E.y<=1&&S(E.x,E.y,String(E.page),E.page,c.has(E.page))}}function T(){!a||f||(f=requestAnimationFrame(()=>{f=0,b()}))}return i.onpointerdown=S=>{if(s.contains(S.target))return;let E=d(S),w=S.target.closest("button"),M=w?.dataset.id;if(!(a==="lights"&&!M))if(S.preventDefault(),i.setPointerCapture(S.pointerId),a==="lights")l={kind:"light",id:M,el:w,pos:E};else if(M){let C=Number(M);S.shiftKey&&c.has(C)?c.delete(C):(!S.shiftKey&&!c.has(C)&&c.clear(),c.add(C)),l={kind:"move",pos:E},p()}else S.shiftKey||c.clear(),l={kind:"rect",pos:E,add:new Set(c)},r.hidden=!1,x(r,E.x,E.y),r.style.width=r.style.height="0"},i.onpointermove=S=>{if(!l||!i.hasPointerCapture(S.pointerId))return;let{kind:E,pos:w}=l,M=d(S);if(E==="light"){x(l.el,Wh(M.x),Wh(M.y));let C=n().planePoint(M.x,M.y,.16);C&&t({[l.id]:Gl({...e().design[l.id],x:C.x,y:C.y}),lamps:!0},!0)}else if(E==="move")for(let C of o.children)c.has(+C.dataset.id)&&(C.style.translate=(M.x-w.x)*innerWidth+"px "+(M.y-w.y)*innerHeight+"px");else{let C=Math.min(M.x,w.x),I=Math.min(M.y,w.y),U=Math.abs(M.x-w.x),k=Math.abs(M.y-w.y);x(r,C,I),r.style.width=g(U),r.style.height=g(k),c=new Set(l.add);for(let z of h)z.x>=C&&z.x<=C+U&&z.y>=I&&z.y<=I+k&&c.add(z.page);for(let z of o.children)z.setAttribute("aria-pressed",String(c.has(+z.dataset.id)));p()}},i.onpointerup=S=>{if(!l)return;let{kind:E,pos:w}=l,M=d(S);if(E==="move"&&Math.hypot(w.x-M.x,w.y-M.y)>.002&&v(C=>{let I=n().planePoint(w.x,w.y,C.z,!0),U=n().planePoint(M.x,M.y,C.z,!0);if(!I||!U)return C;let k=z=>{let O=C[z]+U[z]-I[z];return u?Math.round(O*4)/4:O};return{...C,x:k("x"),y:k("y")}}),E==="light"){let C=n().planePoint(M.x,M.y,.16);C&&t({[l.id]:Gl({...e().design[l.id],x:C.x,y:C.y}),lamps:!0})}l=null,r.hidden=!0,p(),T()},i.onpointercancel=()=>{l=null,r.hidden=!0,T()},{show:_,update:T,get active(){return a}}}function bx(n){if(!n.length)throw Error("\u041F\u0443\u0441\u0442\u043E\u0439 PDF");if(n.every(s=>!s))return{format:"single",total:n.length};if(n.every(Boolean))return{format:"spread",total:n.length*2};if(!n[0]&&n.slice(1).every(Boolean))return{format:"mixed",total:n.length*2-1};let e=[],t=[null],i=[];for(let[s,r]of n.entries()){let o=t.length,a=r?[o,o+1]:[o],c=e.length;e.push(r?o:0,a.at(-1)),i.push(a);for(let l of a)t.push({ix:s,pair:r,right:l!==o,slot:c})}return{format:"rows",rows:i,layers:t,slots:e,total:t.length-1}}function xa(n,e){return n?.layers?n.layers[e]:n==="mixed"?{ix:Math.floor(e/2),pair:e>1,right:e%2===1&&e>1}:{ix:n?Math.floor((e-1)/2):e-1,pair:!!n,right:!!n&&e%2===0}}function Uo(n,e){return n?.layers?n.layers[e].slot:n===!0?e-(e-1)%2:e-e%2}function Sr(n,e){return n?.slots?n.slots[e]||0:e}function Zp(n,e,t){let i=Uo(n,e);return n?.rows?n.rows[i/2+t]?.[0]||0:t>0?i+2:i<=1?0:Math.max(1,i-2)}function $p(n,e,t){if(!Number.isInteger(e)||e<1||e>t)return[];let i=Uo(n,e),s=Sr(n,i)!==e,r=Sr(n,i+(s?2:-1));return(s?[e,r]:[r,e]).filter(o=>o>0&&o<=t)}function wx(n,e,t){return[...new Set(e.flatMap(i=>$p(n,i,t)))].sort((i,s)=>i-s)}function Lb(n,e,t,i){let s=Uo(n,e),r=Sr(n,s)!==e,o=s+Number(r),a=r?1:-1,c=u=>{let h=Sr(n,o+u*a);return h>0&&h<=t?h:0},l=c(2);return{reverse:c(1),below:l,deep:l&&i.includes(l)?c(4):0}}function Wl(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}async function Db(n,e,{split:t,source:i,fit:s}){let{ix:r,pair:o,right:a}=xa(t,n),{canvas:c}=await i.render(r,Math.max(120,e*(o?2:1)));try{return s(c,o,a,e)}finally{c.width=c.height=1}}async function Xl(n,e,t,i,s){let{split:r,total:o}=t,a=Lb(r,n,o,i.vellum),c={nextIsFilm:i.vellum.includes(a.below)};for(let[l,u]of Object.entries(a)){if(!u)continue;let h=Math.min(l==="deep"?228:l==="reverse"?510:765,Math.max(52,Math.round(e*.48))),f=s?s[u-1]:await Db(u,h,t),d=Wl(h,Math.min(1800,Math.max(1,Math.round(h*f.height/f.width)))),g=d.getContext("2d");l==="reverse"&&(g.translate(h,0),g.scale(-1,1)),g.imageSmoothingQuality="high",g.drawImage(f,0,0,h,d.height),s||(f.width=f.height=1),c[l]=d}return c}function Ub(n,e){let t=e==="white",i=e==="opaque";for(let s=0;s<n.length;s+=4){let r=255-Math.min(n[s],n[s+1],n[s+2]);if(r<=3){n[s+3]=0;continue}let o=r/255;if(t)n[s]=255,n[s+1]=254,n[s+2]=249,n[s+3]=243*o;else if(i)n[s+3]=255*Math.min(1,o*3.8);else{let a=1-(n[s]*.2126+n[s+1]*.7152+n[s+2]*.0722)/255;n[s+3]=o*(168+80*a);for(let c=0;c<3;c++)n[s+c]=255-(255-n[s+c])/o}}return n}function Jp(n,e){let t=Wl(n.width,n.height),i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,t.width,t.height);return Ub(s.data,e),i.putImageData(s,0,0),t}function Ac(n,e,t,i=Wl(n.width,n.height),s=null){let{width:r,height:o}=n,a=i.getContext("2d"),c=t.translucency/100,l=t.vellumInk;(!e.ink||e.mode!==l)&&(e.ink=Jp(n,l),e.verso=e.reverse&&Jp(e.reverse,l),e.mode=l);let u=s||Wl(r,o),h=u.getContext("2d");h.save(),h.clearRect(0,0,r,o),h.fillStyle="#f7f8f6",h.globalAlpha=1-c,h.fillRect(0,0,r,o),e.verso&&(h.globalAlpha=c*(l==="white"?.74:.53),h.drawImage(e.verso,0,0,r,o)),h.globalAlpha=1,h.drawImage(e.ink,0,0),h.restore(),a.save(),a.fillStyle="#faf9f7",a.fillRect(0,0,r,o),a.imageSmoothingQuality="high";let f=d=>{let g=(t.design?.diffusion??45)/100;if(!g)return d;let x=Wl(Math.max(32,Math.round(d.width/(1+g**2*11))),Math.max(32,Math.round(d.height/(1+g**2*11))));return x.getContext("2d").drawImage(d,0,0,x.width,x.height),x};return e.deep&&(a.drawImage(e.deep,0,0,r,o),a.globalAlpha=1-c*.84,a.fillStyle="#f9faf8",a.fillRect(0,0,r,o),a.globalAlpha=1),e.below&&(e.nextIsFilm?((!e.nextInk||e.nextMode!==l)&&(e.nextInk=Jp(e.below,l),e.nextMode=l),a.drawImage(e.nextInk,0,0,r,o)):a.drawImage(f(e.below),0,0,r,o)),a.drawImage(u,0,0),a.restore(),s||(u.width=u.height=1),i}async function Sx(n,e,t,i){if(!i.vellum.includes(n))return e;let s=await Xl(n,e.width,t,i),r=Ac(e,s,i);return e.width=e.height=1,r}var Vr=.7070707070707071;function ql(n){return n&&[n.w,n.h].every(e=>Number.isFinite(e)&&e>0&&e<1e5)&&n.w/n.h>=.02&&n.w/n.h<=50}function Tx(n,e){let t=new Map;n.forEach(({width:s,height:r},o)=>{let a=s*25.4/72/(e[o]?2:1),c=r*25.4/72;if(!ql({w:a,h:c}))return;let l=[Math.round(a),Math.round(c)].join(","),u=t.get(l)||{w:+a.toFixed(3),h:+c.toFixed(3),count:0};u.count+=e[o]?2:1,t.set(l,u)});let[i]=[...t.values()].sort((s,r)=>r.count-s.count);return i?{w:i.w,h:i.h,mixed:[...t.values()].some(s=>Math.abs(s.w-i.w)>.8||Math.abs(s.h-i.h)>.8)}:null}function Ax(n){if(!ql(n))return"\u0424\u043E\u0440\u043C\u0430\u0442 PDF";if(n.estimated)return"\u041F\u0440\u043E\u043F\u043E\u0440\u0446\u0438\u0438 "+(n.w/n.h).toFixed(2).replace(".",",")+" \xD7 1";let e=i=>String(Math.abs(i-Math.round(i))<.14?Math.round(i):Math.round(i*10)/10).replace(".",","),t=[[210,297,"\u04104"],[148,210,"\u04105"],[297,420,"\u04103"],[105,148,"\u04106"]].find(([i,s])=>Math.abs(i-Math.min(n.w,n.h))<.45&&Math.abs(s-Math.max(n.w,n.h))<.45);return(t?t[2]+" \xB7 ":"")+e(n.w)+" \xD7 "+e(n.h)+" \u043C\u043C"}function Xh(n,e){let t=Math.max(1,Math.min(n,Math.floor((n>800?2600:n*2.7)*e),Math.round(n*Math.sqrt(e/Vr))));return{w:t,h:Math.max(1,Math.round(t/e))}}function Ex(n){let e=n/Vr;return{x:Math.min(e,1),y:Math.min(1,1/e)}}var Ec=Object.freeze({version:"c4e4b05e3f84",title:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D \u043A\u0430\u043A \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439",author:"\u041C\u0430\u0440\u0438\u043D\u0430 \u0423\u0441\u0442\u0438\u043D\u043E\u0432\u0441\u043A\u0430\u044F",total:127,width:1600,height:2240,columns:4,thumbWidth:300,thumbHeight:420,trim:{w:282.222,h:395.111},contentsPage:4,spread:116,flight:100});function Nb(){let{version:n,total:e,columns:t,thumbWidth:i,thumbHeight:s}=Ec,r=t*t,o=new Map;function a(u){let h=new Image;return h.decoding="async",h.src="demo/"+n+"/"+u+".webp",h.decode().then(()=>h)}function c(u){if(o.has(u))return o.get(u);let h=a("sheet-"+u).catch(f=>{throw o.get(u)===h&&o.delete(u),f});return o.set(u,h),o.size>2&&o.delete(o.keys().next().value),h}function l(u){if(!Number.isInteger(u)||u<0||u>=e)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430")}return{count:e,async size(u){return l(u),{width:Ec.width,height:Ec.height}},async render(u,h){l(u);let f=h<=640,d=await(f?c(Math.floor(u/r)):a(String(u+1).padStart(3,"0"))),g=document.createElement("canvas"),x=g.width=f?i:d.naturalWidth,m=g.height=f?s:d.naturalHeight,p=f?u%t*x:0,_=f?Math.floor(u%r/t)*m:0;return g.getContext("2d",{alpha:!1}).drawImage(d,p,_,x,m,0,0,x,m),{canvas:g}},releaseThumbs(){o.clear()},close(){o.clear()}}}function Kp(n){let{version:e,total:t,title:i,author:s,trim:r,flight:o}=Ec;return{preview:!1,id:null,contents:zb,demo:"sdvig",versionId:e,title:i,author:s,firstPage:2,settings:n({view:"orbit",start:o,paper:"silk",bindingType:"open",light:"studio",translucency:15},!1,t),source:Nb(),total:t,split:!1,trim:{...r},sheets:Array(t).fill(!1),estimated:!1}}var Fb=[[5,"\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435. \u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u044F",134,96],[7,"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430",134,136],[9,"\u0427\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438",134,176],[11,"\u041A\u0430\u043A \u0441\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0444\u043E\u0440\u043C\u044B",134,216],[13,"\u0420\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0433\u043E \u0434\u0438\u0437\u0430\u0439\u043D\u0430 \u0438 \u0435\u0433\u043E \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u044F\u0437\u044B\u043A\u0430",254,278],[15,"\u0414\u043E \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430. \u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C",254,318],[23,"\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430",254,358],[32,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B",254,398],[43,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435",254,438],[51,"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435",254,478],[61,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u0433\u043B\u0430\u0432\u0435",254,518,57],[62,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0432 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u043A\u0435",366,576],[63,"\u041F\u0440\u0430\u0432\u0438\u043B\u0430, \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435 \u0438 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F",366,616],[69,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0431\u0443\u043A\u0432",366,656],[79,"\u041C\u043E\u0434\u0443\u043B\u0438 \u0438 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u0442\u0435\u043A\u0441\u0442\u0430",366,696],[91,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u0443\u0447\u0430\u0441\u0442\u0438\u0435 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F",366,736],[101,"\u041D\u0435\u0439\u0440\u043E\u0441\u0435\u0442\u0438 \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u0437\u043D\u0430\u043A\u043E\u0432",366,776],[112,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0433\u043B\u0430\u0432\u0435",110,816,72],[113,"\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B",110,889],[116,"\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0442\u043E\u0433",110,929],[119,"\u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0445 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432",110,969],[123,"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439",110,1009]];function zb(n,e,t){let i=e.indexOf(Ec.contentsPage);if(i<0)return;let s=document.createElement("nav");s.className="demo-toc",s.setAttribute("aria-label","\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u043A\u043D\u0438\u0433\u0438");for(let[r,o,a,c,l=40]of Fb){let u=document.createElement("a"),h=r-r%2;u.href=t?"#reading/"+r:"#reading/"+h+"-"+(h+1),u.title=o+" \xB7 "+r,u.setAttribute("aria-label",u.title),u.draggable=!1,u.style.left=100*(i+a/800)/e.length+"%",u.style.top=100*c/1120+"%",u.style.width=100*(755-a)/(800*e.length)+"%",u.style.height=100*l/1120+"%",s.append(u)}n.append(s)}var Qp={open:["\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u043A\u0440\u044B\u0448\u043A\u0438"],staples:["\u0421\u043A\u043E\u0431\u044B","\u0414\u0432\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0441\u043A\u043E\u0431\u044B \u043F\u043E \u0441\u0433\u0438\u0431\u0443"],singer:["\u0417\u0438\u043D\u0433\u0435\u0440","\u0427\u0430\u0441\u0442\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u0447\u043A\u0430 \u043F\u043E \u043A\u043E\u0440\u0435\u0448\u043A\u0443"],knot:["\u0421\u0442\u0435\u0436\u043E\u043A \u0438 \u0443\u0437\u0435\u043B\u043E\u043A","\u0425\u043B\u043E\u043F\u043A\u043E\u0432\u044B\u0439 \u0448\u043D\u0443\u0440 \u0441 \u0434\u0432\u0443\u043C\u044F \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u043C\u0438 \u043A\u043E\u043D\u0446\u0430\u043C\u0438"],glue:["\u041A\u043B\u0435\u0435\u0432\u043E\u0439 \xB7 \u041A\u0411\u0421","\u041F\u0440\u044F\u043C\u043E\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0441 \u0431\u0438\u0433\u043E\u0432\u043A\u043E\u0439 \u0443 \u043E\u0431\u043B\u043E\u0436\u043A\u0438"],otabind:["\u041E\u0442\u0430\u0431\u0438\u043D\u0434","\u041A\u043E\u0440\u0435\u0448\u043E\u043A \u043E\u0431\u043B\u043E\u0436\u043A\u0438 \u043E\u0442\u0441\u0442\u0430\u0451\u0442 \u043E\u0442 \u0431\u043B\u043E\u043A\u0430"],case5:["\u0422\u0432\u0451\u0440\u0434\u044B\u0439 \u2116 5","\u0422\u043A\u0430\u043D\u0435\u0432\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u0438 \u0442\u0440\u0438 \u043B\u0435\u043D\u0442\u044B \u043B\u044F\u0441\u0441\u0435"],case8:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 8","\u041E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0430 \u043D\u0430 \u043A\u043E\u0440\u0435\u0448\u043A\u0435 \u0438 \u0434\u0432\u0435 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u043A\u0438"],case9:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 9","\u041B\u044C\u043D\u044F\u043D\u0430\u044F \u043E\u043A\u0430\u043D\u0442\u043E\u0432\u043A\u0430 \u0431\u043B\u043E\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0430\u043A\u043B\u0430\u0434\u043D\u044B\u043C\u0438 \u043A\u0440\u044B\u0448\u043A\u0430\u043C\u0438"],flap:["\u0422\u0440\u0438 \u0441\u0433\u0438\u0431\u0430","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u043E\u0431\u043B\u043E\u0436\u043A\u0430 \u0441 \u0437\u0430\u0433\u043D\u0443\u0442\u044B\u043C \u043A\u043B\u0430\u043F\u0430\u043D\u043E\u043C"],swiss:["\u0428\u0432\u0435\u0439\u0446\u0430\u0440\u0441\u043A\u0438\u0439","\u0411\u043B\u043E\u043A \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D \u043D\u0430 \u0437\u0430\u0434\u043D\u0435\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u043E\u0431\u043B\u043E\u0436\u043A\u0438. \u041F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E"],coptic:["\u041A\u043E\u043F\u0442\u0441\u043A\u0438\u0439","\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u0441\u0433\u0438\u0431\u044B \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u0446\u0435\u043F\u043E\u0447\u043A\u0430\u043C\u0438 \u0438\u0437 \u043D\u0438\u0442\u0435\u0439"],japanese:["\u042F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \xB7 \u0451\u0446\u0443\u043C\u044D-\u0442\u043E\u0434\u0437\u0438","\u0427\u0435\u0442\u044B\u0440\u0435 \u043F\u0440\u043E\u043A\u043E\u043B\u0430 \u0432\u0434\u043E\u043B\u044C \u043A\u0440\u0430\u044F. \u0428\u043D\u0443\u0440 \u043E\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0438 \u0443\u0433\u043B\u044B"],wire:["\u0414\u0432\u043E\u0439\u043D\u0430\u044F \u043F\u0440\u0443\u0436\u0438\u043D\u0430 \xB7 Wire-O","\u041F\u0430\u0440\u043D\u044B\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0435\u0442\u043B\u0438 \u0438 \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0430\u044F \u043F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F"],coil:["\u0421\u043F\u0438\u0440\u0430\u043B\u044C","\u041D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043D\u0430\u044F \u0441\u043F\u0438\u0440\u0430\u043B\u044C \u0438 \u043A\u0440\u0443\u0433\u043B\u044B\u0435 \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F"],screws:["\u0412\u0438\u043D\u0442\u044B","\u0422\u0440\u0438 \u043B\u0430\u0442\u0443\u043D\u043D\u044B\u0435 \u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u043D\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0439 \u043F\u043B\u0430\u043D\u043A\u0435 \u0443 \u043A\u0440\u0430\u044F"]},kb=new Set(["open","singer","knot","flap","japanese","coptic"]),Ob=n=>kb.has(n),Hr=n=>!!n&&Ob(n.bindingType)&&n.design?.threadVisible!==!1;var Bb={process:"\u0426\u0432\u0435\u0442",white:"\u0411\u0435\u043B\u0438\u043B\u0430",opaque:"\u0426\u0432\u0435\u0442 + \u0431\u0435\u043B\u0438\u043B\u0430"},jp={bindingType:"glue",thread:"#cd240b",vellum:[],translucency:74,vellumInk:"process"};function Cx(n,e){return{bindingType:typeof n.bindingType=="string"&&Object.hasOwn(Qp,n.bindingType)?n.bindingType:jp.bindingType,thread:typeof n.thread=="string"&&/^#[a-f0-9]{6}$/i.test(n.thread)?n.thread:jp.thread,vellum:[...new Set((Array.isArray(n.vellum)?n.vellum:[]).filter(t=>Number.isInteger(t)&&t>=1&&t<=e))].sort((t,i)=>t-i),vellumInk:typeof n.vellumInk=="string"&&Object.hasOwn(Bb,n.vellumInk)?n.vellumInk:"process",translucency:Number.isFinite(n.translucency)?Math.round(Math.max(15,Math.min(95,n.translucency))):jp.translucency}}function em(n,e,t=Tc(e)){let i=["staples","singer","knot"].includes(n),s=Hl(t),r=["otabind","swiss","coptic","wire","coil"].includes(n),o=["japanese","screws"].includes(n),a=i?.286:{glue:.768,flap:.68,case5:1.28,case8:1.13,case9:.92,otabind:1.06,coil:.91,wire:1.08}[n]||1,c=a*(i?.1:["open","case5","case8","case9","screws"].includes(n)?.3:.15),l=c+(a-c)*s;return{leaves:t,cover:c,depth:l,pile:(i?.28:r?.78:n==="glue"?.87:1)*s,ridge:r?.19:i?.35:o?1.67:n==="glue"?1.66:1,open:o?.31:n==="glue"?.165:r?0:i?.08:n==="case5"?.09:.03,flexibility:r?1.07:o?.67:i?1.18:1,soft:i,pinned:o,flat:r}}var Vb={smooth:"\u041F\u043B\u0430\u0432\u043D\u043E",linear:"\u041B\u0438\u043D\u0435\u0439\u043D\u043E",arc:"\u041F\u043E \u043E\u0440\u0431\u0438\u0442\u0435",in:"\u0421 \u0440\u0430\u0437\u0433\u043E\u043D\u043E\u043C",out:"\u0421 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435\u043C",hold:"\u0421\u0442\u0443\u043F\u0435\u043D\u044C"},Hb=20,Yl=(n,e,t,i=0)=>Number.isFinite(n)?Number(Math.min(t,Math.max(e,n)).toFixed(5)):i,nm=(n,e)=>n.map((t,i)=>t+e[i]),va=(n,e)=>n.map((t,i)=>t-e[i]),Gr=(n,e)=>n.map(t=>t*e),Zl=n=>Gr(n,1/(Math.hypot(...n)||1)),tm=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Gb=(n,e)=>n.reduce((t,i,s)=>t+i*e[s],0),Rx=(n,e)=>e.map((t,i)=>Yl(n?.[i],-68,68,t));function $l(n={}){let e=Rx(n.t,[0,0,0]),t=Rx(n.p,[0,0,8]);return Math.hypot(...va(t,e))<.09&&(t[2]=e[2]+(e[2]>0?-.1:.1)),{at:Yl(n.at,0,1),p:t,t:e,r:Yl(n.r,-1080,1080),f:Yl(n.f,9,450,45),aspect:Yl(n.aspect,.2,6,1.42),curve:typeof n.curve=="string"&&Object.hasOwn(Vb,n.curve)?n.curve:"smooth"}}function Px(n){let e=new Map;if(Array.isArray(n))for(let t of n.slice(0,Hb)){if(!t||!Array.isArray(t.p)||!Array.isArray(t.t)||!Number.isFinite(t.at))continue;let i=$l(t);e.set(i.at,i)}return Array.from(e.values()).sort((t,i)=>t.at-i.at)}function Ix(n,e,t,i,s){if(!(i>0&&s>0))return 0;let r=(e-n)/i,o=(t-e)/s;return r*o<=0?0:3*(i+s)/((2*s+i)/r+(2*i+s)/o)}function Wb(n,e,t){let i=Math.hypot(...n),s=Math.hypot(...e),r=Zl(n),o=Zl(e),a=Math.min(1,Math.max(-1,Gb(r,o))),c=Math.acos(a),l=va(o,Gr(r,a));return Math.hypot(...l)<1e-7&&(l=tm(r,Math.abs(r[1])<.9?[0,1,0]:[1,0,0])),Gr(nm(Gr(r,Math.cos(t*c)),Gr(Zl(l),Math.sin(t*c))),i+(s-i)*t)}function Lx(n,e){if(!n?.length)return null;let t=n.findIndex(x=>x.at>e);if(t<=0)return{...n[t===0?0:n.length-1],at:e};let i=n[t-1],s=n[t],r=n[t-2]||i,o=n[t+1]||s,a=s.at-i.at,c=(e-i.at)/a;if(i.curve==="hold")return{...i,at:e};let l=c*c*(3-2*c),u=i.curve==="linear"?c:i.curve==="in"?c*c:i.curve==="out"?1-(1-c)**2:l,h=(x,m,p,_)=>{let v=m+(p-m)*u;if(i.curve!=="smooth")return v;let y=r.curve==="smooth"?Ix(x,m,p,i.at-r.at,a):0,b=s.curve==="smooth"?Ix(m,p,_,a,o.at-s.at):0;return v+a*(y*c*(c-1)**2+b*c*c*(c-1))},f=x=>i[x].map((m,p)=>h(r[x][p],m,s[x][p],o[x][p])),d=f("t"),g=f("p");return(i.curve==="arc"||Math.hypot(...va(g,d))<.08)&&(g=nm(d,Wb(va(i.p,i.t),va(s.p,s.t),u))),{at:e,t:d,p:g,r:h(r.r,i.r,s.r,o.r),f:h(r.f,i.f,s.f,o.f),aspect:h(r.aspect,i.aspect,s.aspect,o.aspect),curve:i.curve}}function Dx(n,e,t){return n.f*Math.tan(e*Math.PI/360)/12*Math.min(1,t/(n.aspect||t))}function im(n){let e=Zl(va(n.t,n.p)),t=Zl(tm(e,Math.abs(e[1])>.999999?[0,0,1]:[0,1,0])),i=tm(t,e),s=n.r*Math.PI/180;return{direction:e,right:nm(Gr(t,Math.cos(s)),Gr(i,Math.sin(s))),up:va(Gr(i,Math.cos(s)),Gr(t,Math.sin(s)))}}var _i={silk:{label:"\u0421\u0430\u0442\u0438\u043D",color:16776956,shimmer:1,roughness:0,tooth:1,bulk:1},matte:{label:"\u041C\u0430\u0442\u043E\u0432\u0430\u044F",color:16251126,shimmer:.17,roughness:.235,tooth:1.75,bulk:1.06},warm:{label:"\u041A\u0440\u0435\u043C\u043E\u0432\u0430\u044F",color:16772819,shimmer:.48,roughness:.108,tooth:1.3,bulk:1.18},coated:{label:"\u041C\u0435\u043B\u043E\u0432\u0430\u043D\u043D\u0430\u044F",color:16580095,shimmer:1.18,roughness:-.052,tooth:.67,bulk:.87},offset:{label:"\u041E\u0444\u0441\u0435\u0442\u043D\u0430\u044F",color:16184814,shimmer:.09,roughness:.28,tooth:2.24,bulk:1.25},cotton:{label:"\u0425\u043B\u043E\u043F\u043E\u043A",color:16775660,shimmer:.18,roughness:.245,tooth:3.6,bulk:1.48},kraft:{label:"\u041A\u0440\u0430\u0444\u0442",color:13411448,shimmer:.095,roughness:.29,tooth:3.3,bulk:1.31},gloss:{label:"\u0413\u043B\u044F\u043D\u0435\u0446",color:16777215,shimmer:1.82,roughness:-.205,tooth:.38,bulk:.83},linen:{label:"\u041B\u0451\u043D",color:15985624,shimmer:.45,roughness:.165,tooth:2.9,bulk:1.42}},qh={plain:"\u0411\u0435\u0437 \u043E\u0442\u0434\u0435\u043B\u043A\u0438",gold:"\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",silver:"\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",copper:"\u041C\u0435\u0434\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",relief:"\u041A\u043E\u043D\u0433\u0440\u0435\u0432",stamp:"\u0421\u043B\u0435\u043F\u043E\u0435 \u0442\u0438\u0441\u043D\u0435\u043D\u0438\u0435",varnish:"\u0412\u044B\u0431\u043E\u0440\u043E\u0447\u043D\u044B\u0439 \u043B\u0430\u043A"},Yh={stock:"\u041F\u043E \u0441\u0432\u0435\u0442\u0443",white:"\u0411\u0435\u043B\u0430\u044F \u0446\u0438\u043A\u043B\u043E\u0440\u0430\u043C\u0430",glass:"\u0421\u0442\u0435\u043A\u043B\u043E",steel:"\u0428\u043B\u0438\u0444\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043C\u0435\u0442\u0430\u043B\u043B",linen:"\u0422\u043A\u0430\u043D\u044C",stone:"\u0411\u0435\u0442\u043E\u043D",wood:"\u0414\u0435\u0440\u0435\u0432\u043E",mirror:"\u0417\u0435\u0440\u043A\u0430\u043B\u043E",none:"\u0411\u0435\u0437 \u0441\u0442\u043E\u043B\u0430"},om={stock:"\u041F\u043E \u0441\u0446\u0435\u043D\u0435",color:"\u0426\u0432\u0435\u0442",gradient:"\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442",photo:"\u0421\u0432\u043E\u0451 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435"},Xb={none:"\u0411\u0435\u0437 \u043F\u043E\u0434\u0438\u0443\u043C\u0430",disc:"\u041A\u0440\u0443\u0433\u043B\u044B\u0439 \u043F\u043E\u0434\u0438\u0443\u043C",block:"\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0431\u043B\u043E\u043A",plate:"\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u0430\u044F \u0432\u0438\u0442\u0440\u0438\u043D\u0430"},qb={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",ink:"\u041A\u0440\u0430\u0441\u043A\u0430",foil:"\u041C\u0435\u0442\u0430\u043B\u043B\u0438\u043A",fade:"\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442",photo:"\u041F\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043E\u0431\u0440\u0435\u0437\u0435"},Yb={svg:"\u041A\u043E\u043D\u0442\u0443\u0440 SVG",none:"\u0411\u0435\u0437 \u0432\u044B\u0441\u0435\u0447\u043A\u0438",circle:"\u041A\u0440\u0443\u0433",window:"\u041E\u043A\u043D\u043E",oval:"\u041E\u0432\u0430\u043B",slot:"\u041F\u0440\u043E\u0440\u0435\u0437\u044C"},Ux={cover:"\u041E\u0431\u043B\u043E\u0436\u043A\u0430",spine:"\u041A\u043E\u0440\u0435\u0448\u043E\u043A",end:"\u0421 \u0442\u043E\u0440\u0446\u0430",back:"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",open:"\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u0438\u0435",spread:"\u0420\u0430\u0437\u0432\u043E\u0440\u043E\u0442",over:"\u0421\u0432\u0435\u0440\u0445\u0443",turn:"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",ring:"\u041E\u0440\u0431\u0438\u0442\u0430",table:"3D-\u0441\u0442\u043E\u043B",...sr,close:"\u0417\u0430\u043A\u0440\u044B\u0442\u0438\u0435"},Zb={still:"\u0421\u0442\u0430\u0442\u0438\u043A\u0430",in:"\u041D\u0430\u0435\u0437\u0434",out:"\u041E\u0442\u044A\u0435\u0437\u0434",arc:"\u041E\u0431\u043B\u0451\u0442",slide:"\u0421\u043A\u043E\u043B\u044C\u0436\u0435\u043D\u0438\u0435",swing:"\u041F\u043E \u0434\u0443\u0433\u0435",orbit:"\u041E\u0431\u043B\u0451\u0442 360\xB0"},$b={fade:"\u0427\u0435\u0440\u0435\u0437 \u0447\u0451\u0440\u043D\u044B\u0439",cut:"\u0421\u043A\u043B\u0435\u0439\u043A\u0430",glide:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",morph:"\u0418\u0437 \u0440\u0430\u0437\u043B\u0451\u0442\u0430 \u0432 \u0440\u0430\u0437\u043B\u0451\u0442"};var Jb=["front","back","spine","jacket","mask","music","backdrop","edge","frontEnd","rearEnd","sticker","caseArt"],yi=(n,e,t,i)=>Number.isFinite(n)?Math.max(e,Math.min(n,t)):i,an=(n,e,t,i)=>Math.round(yi(n,e,t,i)),Vi=(n,e,t)=>typeof e=="string"&&Object.hasOwn(n,e)?e:t,sm=n=>typeof n=="string"&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(n)?n:"",rr=(n,e)=>typeof n=="string"&&/^#[a-f0-9]{6}$/i.test(n)?n:e,rm=(n,e)=>Array.isArray(n)?n.filter(t=>t&&typeof t=="object").slice(0,e):[];function Kb(n={}){return{ground:Vi(Yh,n?.ground,"stock"),sky:Vi(om,n?.sky,"stock"),color:rr(n?.color,"#f1ede5"),second:rr(n?.second,"#837d76"),reflection:an(n?.reflection,0,100,65),window:Vi({none:1,panes:1,blinds:1},n?.window,"none"),drift:an(n?.drift,0,100,30),mount:Vi(Xb,n?.mount,"none"),standColor:rr(n?.standColor,"#f3efe6"),height:an(n?.height,5,120,42),copies:an(n?.copies,1,7,1),stack:an(n?.stack,1,12,1),float:an(n?.float,0,100,0)}}function jb(n={}){return{corner:an(n?.corner,0,100,0),board:an(n?.board,0,100,0),edge:Vi(qb,n?.edge,"paper"),ink:rr(n?.ink,"#be482a"),tail:rr(n?.tail,"#4033c4"),elastic:n?.elastic===!0,clip:n?.clip===!0,seal:n?.seal===!0,plastic:n?.plastic===!0,box:n?.box===!0,accent:rr(n?.accent,"#dd442c"),boxColor:rr(n?.boxColor,"#21334c"),slide:an(n?.slide,0,100,0)}}var Qb=[24,35,50,85,100];function Nx(n={},e=600){let t=n.camera,{tracks:i,...s}=Yp(n);return{...s,keys:Px(n.keys),move:Vi(Zb,n.move,"in"),zoom:an(n.zoom,55,300,100),focal:Qb.includes(n.focal)?n.focal:0,hand:an(n.hand,0,100,0),follow:n.follow===!0,focusA:an(n.focusA,0,e,0),focusB:an(n.focusB,0,e,0),camera:t&&typeof t=="object"?{yaw:yi(t.yaw,-30,30,0),tilt:yi(t.tilt,-7,7,.6),zoom:yi(t.zoom,.4,10,1),x:yi(t.x,-3,3,0),y:yi(t.y,-3,3,0)}:null}}function ew(n){return n&&typeof n=="object"?{x:yi(n.x,-4,4,0),y:yi(n.y,-4,4,0),yaw:yi(n.yaw,-40,40,0),tilt:yi(n.tilt,-9,9,0),zoom:yi(n.zoom,.1,42,1)}:null}function tw(n={},e=600){let t=n.grade||{},i=n.still,s=new Map;for(let r of rm(n.bank,3))Number.isInteger(r.slot)&&r.slot>=0&&r.slot<3&&s.set(r.slot,{slot:r.slot,...Nx(r,e)});return{...Nx(n,e),tracks:Yp(n).tracks,kind:Vi(Ux,n.kind,"spread"),page:an(n.page,1,e,1),seconds:+yi(n.seconds,1,45,5).toFixed(3),light:an(n.light,0,7,5),background:rr(n.background,"#000000"),join:Vi($b,n.join,"fade"),speed:an(n.speed,40,220,100),slot:an(n.slot,0,2,0),bank:[...s.values()],rate:an(n.rate,10,200,100),reverse:n.reverse===!0,loop:n.loop===!0,bpm:n.bpm?an(n.bpm,40,240,120):0,beat:an(n.beat,0,100,30),still:i&&typeof i=="object"?{at:yi(i.at,0,1,.5),start:yi(i.start,0,1440,0),length:yi(i.length,1,45,5),kind:Vi(Ux,i.kind,""),page:an(i.page,1,e,1),clock:yi(i.clock,0,1620,0),age:yi(i.age,0,45,0),book:yi(i.book,0,1,1),pose:ew(i.pose)}:null,grade:{paper:Vi(_i,t.paper,""),finish:Vi(qh,t.finish,""),binding:rr(t.binding,""),type:Vi(Qp,t.type,""),ground:Vi(Yh,t.ground,""),tint:rr(t.tint,""),scatter:yi(t.scatter,-1,100,-1)}}}function nw(n={},e=600){return{fold:Vi({wing:1,concertina:1,pocket:1,poster:1,photo:1,card:1},n.fold,"wing"),flex:an(n.flex,0,100,50),crease:an(n.crease,0,100,0),page:an(n.page,1,e,1),shape:Vi(Yb,n.shape,"none"),x:an(n.x,5,95,58),y:an(n.y,5,95,48),size:an(n.size,5,84,38),width:an(n.width,35,100,100),height:an(n.height,35,100,100),wing:an(n.wing,0,95,0),art:sm(n.art),stencil:sm(n.stencil),paper:Vi(_i,n.paper,""),weight:n.weight?an(n.weight,60,350,140):0}}function Fx(n={},e=600){return n=n||{},{...yx(n,e),stage:Kb(n.stage),build:jb(n.build),weight:an(n.weight,60,350,140),finish:Vi(qh,n.finish,"plain"),strength:an(n.strength,0,100,80),wear:an(n.wear,0,100,0),ribbon:an(n.ribbon,0,e,0),ribbonColor:rr(n.ribbonColor,"#da3524"),media:Object.fromEntries(Jb.map(t=>[t,sm(n.media?.[t])])),leaves:rm(n.leaves,48).filter(t=>t.page>=1&&t.page<=e).map(t=>nw(t,e)),repeat:n.repeat===!0,scenes:rm(n.scenes,32).map(t=>tw(t,e)),volume:an(n.volume,0,100,50),fx:n.fx!==!1}}function zx(n,e=140,t=_i.silk){let i=e/140,s=Math.max(.56,Math.min(1.75,i**.72*t.bulk));return{...n,depth:(n.cover??0)+(n.depth-(n.cover??0))*s,pile:n.pile*s,flexibility:n.flexibility*Math.pow(i,-.65),caliper:i*t.bulk}}function kx(n){return n.reduce((e,t)=>e+t.seconds,0)}function Ox(n){let e=[0];for(let t of n)e.push(e.at(-1)+t.seconds);return e}function Zh(n,e,t){let i=Math.max(0,Math.min(n.length-1,e.findLastIndex(s=>s<=t)));return{index:i,scene:n[i],progress:yi((t-e[i])/n[i].seconds,0,1,0)}}var Jl=class extends Error{constructor(){super(...arguments);xx(this,"name","PublicationError")}};var Bx={studio:1,soft:4,contrast:0},am=[...Object.keys(sr),"show","fan","ring","wave","tunnel","table","archive"],iw=["case","studio","read","orbit",...am];function sw(n={},e=1){let{paper:t,light:i,binding:s,start:r,view:o}=n;return{design:Fx(n.design,e),paper:typeof t=="string"&&Object.hasOwn(_i,t)?t:"silk",light:Object.hasOwn(Bx,i)?i:"studio",binding:typeof s=="string"&&/^#[a-f0-9]{6}$/i.test(s)?s:"#142544",start:Math.min(e,Math.max(1,Math.round(Number(r))||1)),view:iw.includes(o)?o:"case",...Cx(n,e)}}function Cc(n,e,t){let i=sw(n,t);return i.vellum=wx(e,i.vellum,t),i}function Wr({view:n,start:e,light:t}){return{mode:n==="case"?"spine":am.includes(n)?"orbit":n,page:e,look:Bx[t],one:!1,focus:"case",angle:am.includes(n)?n:"spread"}}function rw({count:n,split:e}){if(!Number.isInteger(n)||n<1||n>300||!Array.isArray(e)||n!==e.length||e.some(s=>typeof s!="boolean"))throw new Jl("\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446");let t=bx(e),i=t.format==="rows"?t:t.format==="mixed"?"mixed":t.format==="spread";return{total:t.total,split:i}}function ow(n,e,t){let i=new Map,s=new Map;function r(o,a){let c=a==="hd"?s:i;if(c.has(o))return c.get(o);let l=new Image;l.decoding="async",l.src="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(o),kind:a});let u=l.decode().then(()=>l).catch(h=>{throw c.get(o)===u&&c.delete(o),h});return c.set(o,u),c.size>(a==="hd"?2:16)&&c.delete(c.keys().next().value),u}return{count:t,async size(o){let a=await r(o+1,"mini");return{width:a.naturalWidth,height:a.naturalHeight}},async render(o,a){if(!Number.isInteger(o)||o<0||o>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let c=await r(o+1,a<=640?"mini":"hd"),l=document.createElement("canvas");return l.width=c.naturalWidth,l.height=c.naturalHeight,l.getContext("2d",{alpha:!1}).drawImage(c,0,0),{canvas:l}}}}var $h;function aw(){return window.PDFEngine?Promise.resolve(window.PDFEngine):($h||($h=new Promise((n,e)=>{let t=document.createElement("script");t.src="viewer/pdf_engine.js",t.onload=()=>n(window.PDFEngine),t.onerror=()=>{$h=null,e(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u043E\u0434\u0443\u043B\u044C \u0447\u0442\u0435\u043D\u0438\u044F PDF."))},document.head.appendChild(t)})),$h)}function cw(n,e,t){let i=new Map,s=!1;function r(){for(let[a,c]of i){if(!s&&i.size<=3)break;c.users===0&&(i.delete(a),c.loading.then(l=>l.close()).catch(()=>{}))}}async function o(a){let c="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(a),kind:"sheet"}),[l,u]=await Promise.all([aw(),fetch(c).then(h=>{if(!h.ok)throw Error("\u042D\u0442\u043E\u0442 \u0432\u044B\u043F\u0443\u0441\u043A \u0443\u0436\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.");return h.arrayBuffer()})]);return l.open(new Uint8Array(u))}return{count:t,size(a){return this.render(a,0)},async render(a,c){if(s||!Number.isInteger(a)||a<0||a>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let l=Math.floor(a/6),u=i.get(l)||{loading:o(l),users:0};i.delete(l),i.set(l,u),u.users++;try{let h=await u.loading;return c?await h.render(a%6,c,{previewOnly:!0}):await h.size(a%6)}catch(h){throw i.get(l)===u&&i.delete(l),u.users===1&&u.loading.then(f=>f.close()).catch(()=>{}),h}finally{u.users--,r()}},async close(){s=!0,r()}}}function lw(n,e){let t=document.getElementById("accessGate"),i=t.querySelector("input"),s=t.querySelector("[role=alert]"),r=t.querySelector("button"),o=t.querySelector("a");o.hidden=window.parent===window;let a=new URL(location.href);return a.searchParams.delete("embed"),o.href=a.href,t.hidden=!1,i.focus(),new Promise(c=>{t.onsubmit=async l=>{if(l.preventDefault(),!r.disabled){s.textContent="",r.disabled=!0;try{let u=await fetch("/api?op=unlock",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,password:i.value})});if(!u.ok){s.textContent=(await u.json()).error||"\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B.",i.select();return}let h=await e();if(h.status===403){s.textContent="\u0420\u0430\u0437\u0440\u0435\u0448\u0438 cookies \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0441\u0430\u0439\u0442\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0443 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u043E\u043A\u043D\u0435.";return}t.hidden=!0,i.value="",t.onsubmit=null,c(h)}catch{s.textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435."}finally{r.disabled=!1}}}})}async function Vx(n){if(typeof document<"u"&&document.documentElement?.dataset?.edition==="sdvig"){let l=Kp(Cc);return l.standalone=!0,l.settings.view="case",l.settings.start=l.firstPage,l}let e=n.get("preview"),t=n.get("id");if(!e&&!t&&n.get("demo")==="sdvig")return Kp(Cc);if(!e&&!t)throw new Jl("\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043A\u043D\u0438\u0433\u0443 \u043D\u0435\u043F\u043E\u043B\u043D\u0430\u044F.");let i=e?{preview:e}:{id:t},s=()=>fetch("/api?"+new URLSearchParams({op:"manifest",...i}),{cache:"no-store"}),r=await s();if(!e&&r.status===403&&typeof document<"u"&&(r=await lw(t,s)),!r.ok)throw new Jl(r.status===401||r.status===403?"\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 \u0441\u0442\u0443\u0434\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A.":"\u041A\u043D\u0438\u0433\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0430\u0432\u0442\u043E\u0440 \u0437\u0430\u043A\u0440\u044B\u043B \u0434\u043E\u0441\u0442\u0443\u043F.");let o=await r.json(),{total:a,split:c}=rw(o);if(!e&&o.download&&typeof document<"u"){let l=document.getElementById("downloadPdf");l.href="/api?"+new URLSearchParams({op:"download",id:t,versionId:o.versionId}),l.hidden=!1}return{hideMenu:n.get("embed")==="1"&&n.get("menu")==="0",artwork:l=>"/api?"+new URLSearchParams({op:"art",...i,file:l}),preview:!!e,id:e?null:t,versionId:o.versionId,title:o.title||"\u041A\u043D\u0438\u0433\u0430",author:o.author||"",settings:Cc(o.settings,c,a),source:o.format==="sheets"?cw(i,o.versionId,o.count):ow(i,o.versionId,o.count),total:a,split:c,trim:o.trim,sheets:o.split,estimated:o.format!=="sheets"}}async function Hx(n){if(ql(n.trim))return n.trim;let{source:e,sheets:t}=n,i=[...new Set([0,1,Math.floor(t.length/2),t.length-1])].filter(o=>o<t.length),s=await Promise.all(i.map(o=>e.size(o).catch(()=>null))),r=Tx(s.map(o=>o||{}),i.map(o=>t[o]));return ql(r)?{...r,estimated:n.estimated}:{w:Vr,h:1,estimated:!0}}function Gx({id:n,versionId:e}){if(!n)return()=>{};let t=0,i=0,s=null,r=!1,o=!document.hidden,a=!0,c=(f,d)=>{fetch("/api?op=event",{method:"POST",keepalive:!0,headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,versionId:e,page:t,kind:f,seconds:d})}).catch(()=>{})};function l(){if(s===null)return;let f=Math.min(60,Math.floor((performance.now()-s)/1e3));f>0&&c("time",f),s=null}function u(){!t||!o||!a||s!==null||(r||(r=!0,c("open")),i!==t&&(c("visit"),i=t),s=performance.now())}function h(f){o=f,o?u():l()}return document.addEventListener("visibilitychange",()=>h(!document.hidden)),window.addEventListener("pagehide",()=>h(!1)),window.addEventListener("pageshow",()=>h(!document.hidden)),window.parent!==window&&"IntersectionObserver"in window&&(a=!1,new IntersectionObserver(([d])=>{a=d.isIntersecting,a?u():l()}).observe(document.documentElement)),setInterval(()=>{l(),u()},3e4),f=>{f!==t&&(l(),t=f,u())}}var hi=["archive","tunnel","wave",...Object.keys(sr)],uw=2350,hw=2380,or=n=>Math.min(1,Math.max(0,n)),Ti=n=>Math.atan2(Math.sin(n),Math.cos(n)),Wx=(n,e)=>Math.max(3.99/e,5.68/n);function Jh(n,e,t){let i=n<=860&&(e>590||e>=n);return Math.max(.4,Math.min(.82,1-((i?251:156)+(t?52:0))/e))}function He(n){let e=or(n);return e*e*(3-2*e)}function Xx(n,e){let t=1-He(e/.26),i=Math.min(1.08,n),s=i*Math.pow(n/i,t);return{zoom:s,pan:t*s/n}}function qx(n=!1){let e=0,t=0,i="wave",s=0,r=0,o=0,a=0,c="book",l=!n,u=1,h=hi.map(x=>+(x===i)),f=h,d=!1,g=1760;return{get target(){return i},get goal(){return c},get moving(){return l},get active(){return c==="out"||o>0},get finale(){return c==="closed"||a>0},get running(){return d?!1:c==="closed"?a<1:c==="out"?a>0||o<1||u<1||l:o>0||a>0},pause(){l=!l,d=!l&&c==="out"},relaunch(){t=e=0,l=!0,d=!1},show(x,m=null){hi.indexOf(x)!==-1&&(d=!1,(x!==i||c!=="out")&&(t=e+t*(1-He(u)),e=0),x!==i&&(f=h.slice(),u=o>0&&!n?0:1,i=x,u===1&&(h=hi.map(_=>+(_===x)))),c!=="out"&&(l=!n),c="out",m&&(s=m.clock,e=m.age??0,t=0,r=x==="tunnel"?m.travel:0,l=m.moving),n&&(o=1,a=0))},seek(x){c!=="out"||o<1||u<1||!Number.isFinite(x)||(i==="wave"&&(s=x),i==="tunnel"&&(r=x))},gather(x=!1,m=!1){d=!1,g=m?1150:1760,c=x?"closed":"book",n&&(o=0,a=x?1:0)},reset(){t=e=o=a=s=r=0,c="book",u=1,d=!1,h=hi.map(x=>+(x===i))},tick(x){if(d&&(x=0),c!=="closed"&&a>0?a=or(a-x/1380):c!=="out"&&o>0?o=or(o-x/g):c==="closed"?a=or(a+x/hw):c==="out"&&(o=or(o+x/uw)),u<1){u=or(u+x/1450);let m=He(u);h=f.map((p,_)=>p+(+(hi[_]===i)-p)*m)}return l&&o>0&&(s+=x/1e3,e+=x/1e3,r+=x/1e3*He((h[1]-.7)/.3)*He((o-.7)/.3)),(!o||!h[1]&&i!=="tunnel")&&(r=0),!o&&c!=="out"&&(s=0,u=1,h=hi.map(m=>+(m===i))),{expanded:o,clock:s,age:e+t*(1-He(u)),travel:r,weights:h,shut:He(a/.52),dark:He((a-.67)/.33)}}}}function Yx(n,e,t){let i=Math.min(n.length,Math.max(1,Math.round(Math.sqrt(n.length*e/t*3.55/4.58)))),s=Math.ceil(n.length/i),r=Math.min(15.96*e*.935/(4.58*i+.5),15.96*t/(3.55*s+.5)),o=[];for(let a=0;a<n.length;a++){let c=Math.floor(a/i),l=a%i,u=Math.min(i,n.length-c*i),h=(l+(c%2?i-u:0)-(i-1)/2)*4.58;for(let[f,d]of n[a].entries()){let g=n[a].length>1?f*2-1:d===1&&n.length>1?1:0;o.push({p:d,x:(h+g*1.012)*r,y:((s-1)/2-c)*3.55*r,row:c,scale:r})}}return o}var cm=["table","glass","fan","ring"],Kh=n=>n==="fan"||n==="ring",Kl=n=>cm.includes(n),Zx=(n,e,t=!1)=>t?((Math.round(n)-1)%e+e)%e+1:Math.max(1,Math.min(e,Math.round(n))),lm=(n,e)=>n-e*Math.round(n/e);function Rc(n){let e=[];return n.forEach((t,i)=>{let s=t[0],r=t.at(-1),o=t.join("\u2013");t.forEach((a,c)=>e[a]={first:s,last:r,label:o,number:i+1,side:t.length===1?0:c===0?-1:1})}),{rows:n,pages:e}}var $x=n=>Kl(n)||n==="show";function Jx(n,e,t){let i=or(t),s=n.seam*.38,r=1-e.seam*.38,o=He((i-s)/(r-s)),a=n.seam>0?1-He(i/Math.max(.001,s)):He((i-r)/Math.max(.001,1-r)),c=n.seam>0?n.seam*a:e.seam*a,l={zoom:1.03,yaw:-.61,tilt:.67,panX:0,panY:0},u={shut:n.shut+(e.shut-n.shut)*o,seam:c};for(let h in l){let f=n.seam?l[h]:n[h],d=e.seam?l[h]:e[h],g=h==="yaw"||h==="tilt",x=f+(g?Ti(d-f):d-f)*o,m=(n.seam?n:e)[h]-x;u[h]=x+(g?Ti(m):m)*a}return i===0?{...n}:i===1?{...e}:u}function Kx(n,e,t){if(n<1||n>e)return 0;let i=Uo(t,n),s=Sr(t,Sr(t,i)===n?i-1:i+2);return s>=1&&s<=e?s:0}function jx(n=!1){let e=[],t=new Map;function i(o){return t.has(o)||t.set(o,{x:0,y:0,dx:0,dy:0,order:0,lift:0,turn:0,back:!1,focus:0}),t.get(o)}let s={level:0,glass:0,selected:0,hover:0,held:0,close:0,active:!1,lit:!1,layout:"table",count:0,fan:0,ring:0,fanAt:0,ringAt:0,spread:.68,pitch:.6,aperture:.68,incline:.6,scrubbing:0,preview:null,sequence:null,folded:!1,crease:0,seek:null},r={...s,marks:t,leaf:i,get browsing(){return r.active&&Kh(r.layout)},get paired(){return!!r.sequence},get index(){return r.paired?r.sequence.pages[r.selected]?.number||1:r.selected},enter(o,a,c=0,l=null){r.layout=Kh(o)?o:"table",r.active=!0,r.lit=o==="glass",l&&(r.sequence=l),r.count=r.paired?r.sequence.rows.length:c,(r.paired||!r.selected)&&r.select(a),r.fan||(r.fanAt=r.index),r.ring||(r.ringAt=r.index)},select(o){if(!o)return;r.paired&&(o=r.sequence.pages[o].first),r.selected=o;let a=e.indexOf(o);if(a!==e.length-1||a<0){a>=0&&e.splice(a,1),e.push(o);for(let c=Math.max(0,a<0?e.length-1:a);c<e.length;c++)i(e[c]).order=c+1}r.close&&(r.close=o)},flip(){if(!r.selected)return;if(r.paired){r.sequence.pages[r.selected].side&&(r.folded=!r.folded);return}let o=i(r.selected);o.back=!o.back},clear(){r.close=r.held=r.hover=0,r.folded=!1;for(let o of t.values())o.dx=o.dy=0,o.back=!1},leave(){r.active=!1,r.lit=!1,r.preview=null,r.scrubbing=r.held=r.hover=r.close=0},reset(){t.clear(),e.length=0,Object.assign(r,s)},step(o){let a=!1,c=(h,f,d,g,x=1/0)=>{let m=d-h[f];if(m===0)return;let p=n?1:1-Math.exp(-o/g),_=n?m:Math.max(-x,Math.min(x,m*p));h[f]=Math.abs(m)<6e-4?d:h[f]+_,a=!0};if(c(r,"level",+r.active,r.active?135:210),c(r,"glass",+r.lit,120),c(r,"fan",+(r.active&&r.layout==="fan"),153),c(r,"ring",+(r.active&&r.layout==="ring"),153),c(r,"crease",+r.folded,142),r.seek&&(r.seek.phase+=Math.min(o,50)/440,r.seek.phase>=1&&(r.seek=null),a=!0),r.fan||r.ring){let h=r.scrubbing||r.sequence?.pages[r.selected]?.number||r.selected,f=r.sequence?.rows.length||r.count,d=Math.min(1,o/26),g=f?lm(h-r.ringAt,f):h-r.ringAt,x=r.layout==="ring"?g:h-r.fanAt;r.browsing&&!n&&Math.abs(x)>6?(r.seek={phase:0},r.fanAt=h,r.ringAt+=g,a=!0):(r.fan?c(r,"fanAt",h,r.scrubbing?36:116,d*1.14):r.fanAt=h,r.ring?c(r,"ringAt",r.ringAt+g,r.scrubbing?36:122,d*.88):r.ringAt+=g),c(r,"spread",r.aperture,90),c(r,"pitch",r.incline,90)}r.hover&&i(r.hover);let l=r.close||(r.preview!=null?r.selected:0),u=l&&[...t].some(([h,f])=>h!==l&&f.focus>.012);for(let[h,f]of t){c(f,"x",f.dx,h===r.held?23:110),c(f,"y",f.dy,h===r.held?23:110),c(f,"turn",+f.back,174);let d=r.browsing&&h===r.selected&&r.preview!=null,g=u?0:d?r.preview:+(r.close===h);c(f,"focus",g,d?32:l!==h&&l?49:108),c(f,"lift",h===r.held?1:h===(r.held||r.hover)&&!r.close?.68:h===r.selected?.19:0,96)}return a}};return r}var Qx=[0,5,10,15,22,28,34,40];function ev(n,e,t=null){t&&(e=t.pages[e].first),n=or(n/40)*40;let i=(l,u)=>He((n-l)/(u-l)),s=i(20.3,22.9)*(1-i(26.9,29.4)),r=i(26.9,29.4),o=i(27.5,29.5),a=i(30,32),c={sequence:t,paired:!!t,level:o,glass:i(28,30)*(1-i(34,35.7)),selected:e,marks:new Map([[e,{x:0,y:0,order:2,turn:0,lift:a,focus:a}]]),hover:0};return{t:n,weights:[r,s,Math.max(0,1-s-r)],clock:n,expanded:i(15,18.55)*(1-i(34,36.98)),travel:Math.max(0,Math.min(n,26.9)-21.7)*1.47,shut:1-i(11.25,14.55)+i(37,39.02),dark:1-i(.14,2.25)+i(39.15,40),macro:1-i(4.55,9.95),shadow:i(9.7,10.7)*(1-i(12,13.85)),rx:.18*Math.sin(n*.63)*(1-i(20.3,21.98)),ry:.32*Math.sin((n-16)*.49)*(1-i(20.3,21.98)),panX:0,panY:0,zoom:1,desk:c,anchor:n>=34?e:0}}function jh(n,e=4/3){let t=(i,s)=>Math.hypot((n[i].x-n[s].x)*e,n[i].y-n[s].y);return{x:1-(n[8].x+n[4].x)*.5,y:(n[8].y+n[4].y)*.5,size:t(0,9),pinch:t(4,8)/Math.max(.02,t(5,17))}}var nv=["case","seam","reverse",...cm,"show",...hi],iv={read:"reading",studio:"studio",spine:"binding",orbit:"flight",plan:"flatplan"},sv={read:"\u0427\u0442\u0435\u043D\u0438\u0435",studio:"\u0421\u0442\u0443\u0434\u0438\u044F",spine:"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442",orbit:"\u041F\u043E\u043B\u0451\u0442",plan:"\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"},tv={read:"read",page:"read",spread:"read",spine:"spine",orbit:"orbit",gallery:"plan",plan:"plan",...Object.fromEntries(Object.entries(iv).map(([n,e])=>[e,n]))};function Xr(n,e,t=!1){if(t?.rows)return t.rows[t.layers[n]?.slot/2]||[];let i=t===!0?n-(n-1)%2:n-n%2;return[i,i+1].filter(s=>s>=1&&s<=e)}function ar(n,e=!1,t=!1){let i=[];for(let s=1;s<=n;){let r=e?[s]:Xr(s,n,t);i.push(r),s=r[r.length-1]+1}return i}function Qh({mode:n,page:e=1,one:t=!1,look:i=1,focus:s="case",individual:r=!1,top:o=!1,angle:a="spread"},c=600,l=!1,u=1){let h="#"+iv[n];if(n==="plan")return h+(e>1?"/"+e:"")+(r?"?view=pages":"");let f=i>=0&&i<8&&i!==u?"?light="+(i+1):"";if(n==="spine")return h+"/"+s+f+(f?"&":"?")+"page="+e;if(n==="orbit"&&nv.includes(a))return h+"/"+e+f+(f?"&":"?")+"view="+a;if(n==="read"){if(t)return h+"/"+e;let g=Xr(e,c,l);return g.length===1?e===1?h:h+"/spread/"+e:h+"/"+g.join("-")}let d=n==="studio"&&o?(f?"&":"?")+"view=top":"";return h+"/"+e+f+d}function rv(n,e=600,t=!1,i=1){let[s,r=""]=n.replace(/^#\/?/,"").toLowerCase().split("?"),[o,a,c]=s.split("/"),l=Object.hasOwn(tv,o)?tv[o]:"studio",u=new URLSearchParams(r),h=c||a||u.get("page")||"",f=(v,y,b)=>/^\d+$/.test(v)?Math.min(y,Math.max(1,Number(v))):Math.min(b,y);if(o==="frames"){let v=f(a,7,2)-1,y=v===4?"seam":"case";return{mode:v<4?"studio":v===6?"orbit":"spine",angle:v===6?"reverse":"spread",top:!1,page:1,one:!1,look:v,focus:y,individual:!1}}let d=f(h.split(/[-–]/)[0],e,1),g=o==="spread"||a==="spread"||/^[0-9]+[-–][0-9]+$/.test(h)||u.get("view")==="spread",x=l==="read"?!g&&(!!h||o==="page"||t):t,m=f(u.get("light"),8,i+1)-1,p=["case","seam","macro","top","head","back"].includes(a)?a:"case",_=l==="orbit"&&nv.includes(u.get("view"))?u.get("view"):"spread";return{mode:l,angle:_,top:l==="studio"&&u.get("view")==="top",page:l==="spine"?f(u.get("page")||"",e,1):d,one:x,look:m,focus:p,individual:u.get("view")==="pages"}}function um(n,e,t){let{x:i,y:s}=t;return{across:i*n+s*e,down:i*e-s*n}}var jl=n=>!!n&&n.u>.8&&(n.v>.86||n.v<.14);function ov(n,e,t){let{across:i,down:s}=um(e,t,n.axis);return jl(n)&&-i*n.side>0&&s*(n.v>.5?1:-1)>Math.abs(i)*.52?"fold":n.u>.875&&!jl(n)&&Math.abs(s)>Math.abs(i)*1.75?"riffle":Math.abs(i)>=Math.abs(s)*.72?"flip":"pan"}function av(n,e){let t=Math.min(.998,Math.max(0,n/Math.max(1,e)));return Math.acos(1-2*t)/Math.PI}function cv(n,e,t){let i=Math.max(28,Math.min(82,e*.15));return n>=i||n>=Math.max(14,i*.36)&&t>.33}function lv(){let n=-1/0,e=0,t=!1;return(i,s)=>(s-n>185&&(e=0,t=!1),n=s,t||(e*i<0&&(e=0),e+=i,Math.abs(e)<32)?0:(t=!0,Math.sign(e)))}var jn=n=>document.getElementById(n),ya=(n,e,t="")=>{let i=document.createElement(n);return i.className=e,i.textContent=t,i};function uv({fit:n,open:e,changed:t,close:i}){let s=jn("thumbs"),r=jn("gallery"),o=jn("goto"),a=0,c,l,u=!1,h=0,f=1,d,g=()=>!s.hidden;function x(S,E,w){let M=ya("a",w);return M.href=Qh(S,l.total,l.split),M.setAttribute("aria-label",E),M.title=E,M.onclick=C=>{C.ctrlKey||C.metaKey||C.shiftKey||C.altKey||(C.preventDefault(),f=S.page,t(f,u),e(S))},M}function m(){let S=innerWidth<610,E=innerWidth-2*parseFloat(getComputedStyle(s).paddingLeft),w=S?u?4:2:Math.max(2,Math.floor((E+14)/(u?121:195))),M=Math.max(u?2:1,Math.min(u?20:12,Math.floor(E/(u?72:112)))),C=Math.min(M,Math.max(u?2:1,w-h*(u?2:1)));r.style.setProperty("--cols",C),jn("fpMinus").disabled=h<=-2||C>=M,jn("fpPlus").disabled=C<=(u?2:1)}function p(S,E=!0){f=Math.max(l.firstPage,Math.min(l.total,Math.round(S)||1)),o.value=f;for(let M of r.querySelectorAll(".current"))M.classList.remove("current");let w=jn("leaf-"+f)?.closest(".fp-tile");if(w&&(w.classList.add("current"),E)){let M=w.getBoundingClientRect(),C=jn("fpHead").getBoundingClientRect().height;s.scrollTop+=M.top-(s.clientHeight+C-M.height)/2}}function _(){let S=ya("img","");return S.src="icon.svg",S.alt="",S.loading="lazy",S.decoding="async",S}function v(){for(let S of r.querySelectorAll("canvas"))S.width=S.height=1}function y(S){c?.disconnect();let E=++a,{total:w,pdf:M,split:C}=l,I=ar(w,u,C).filter(ie=>ie[0]>=l.firstPage),U=new Set,k=new Set,z=new Set,O=new Map,Q=innerWidth<=760?2:4,Z=Math.min(innerWidth<=760?232:304,Math.floor(Math.sqrt(18e6/w)));async function fe(){for(;E===a&&z.size<Q&&U.size;){let ie=U.values().next().value;if(U.delete(ie),!ie.isConnected||!k.has(ie)||z.has(ie))continue;let de=Number(ie.dataset.p),{ix:ee,pair:ae,right:H}=l.sourceLayer(C,de);z.add(ie);let F;try{let V=O.get(ee)||{users:0,ready:M.render(ee,ae?620:440)};V.users++,O.set(ee,V);let $;try{if({canvas:$}=await V.ready,E!==a||!k.has(ie))continue;F=n($,ae,H,Z)}finally{--V.users===0&&(O.delete(ee),$&&($.width=$.height=1))}let ce=await Sx(de,F,{source:M,fit:n,split:C,total:w},l.settings);E===a&&k.has(ie)?ie.replaceChildren(ce):ce.width=ce.height=1}catch{F&&(F.width=F.height=1),E===a&&k.has(ie)&&(ie.firstElementChild.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+de)}finally{z.delete(ie)}}}c=new IntersectionObserver(ie=>{if(E===a){for(let{target:de,isIntersecting:ee}of ie)if(ee)k.add(de),!z.has(de)&&!de.querySelector("canvas")&&U.add(de);else{k.delete(de),U.delete(de);let ae=de.querySelector("canvas");ae&&(ae.width=ae.height=1,de.replaceChildren(_()))}for(let de=z.size;de<Q&&U.size;de++)fe()}},{root:s,rootMargin:"240px"}),v(),r.replaceChildren(),r.classList.toggle("leaves",u),jn("overview").textContent="\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D",jn("fpCount").textContent=w-l.firstPage+1+" \u0441\u0442\u0440.";for(let ie of[jn("fpPages"),jn("fpPairs")]){let de=u===(ie.id==="fpPages");ie.classList.toggle("on",de),ie.setAttribute("aria-pressed",de)}let be=document.createDocumentFragment();for(let ie of I){let de=ie[0],ee=ie.length===1,ae=de===1||!!C?.rows,H=ya("article","fp-tile"),F=x({mode:"read",page:de,one:u},ee?"\u0427\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+de:"\u0427\u0438\u0442\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 "+ie.join("\u2013"),"fp-image"),V=ya("div","fp-line");!u&&ee&&ae&&F.append(ya("span","fp-empty"));for(let ce of ie){let ge=ya("span","fp-leaf");ge.id="leaf-"+ce,ge.dataset.p=ce,ge.append(_()),F.append(ge),c.observe(ge);let Ue=x({mode:"read",page:ce,one:!0},"\u0422\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+ce,"fp-page");Ue.textContent=ce,V.append(Ue)}!u&&ee&&!ae&&F.append(ya("span","fp-empty"));let $=x({mode:"studio",page:de},"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 3D \xB7 "+ie.join("\u2013"),"fp-3d");$.textContent="3D",V.insertBefore($,V.children[1]||null),ee&&!u&&ae&&V.prepend($),H.append(F,V),be.append(H)}r.append(be),m(),s.scrollTop=0,p(f,S)}function b(S){p(S),t(f,u)}function T(S){S!==u&&(u=S,h=0,y(!0),t(f,u))}return jn("fpPairs").onclick=()=>T(!1),jn("fpPages").onclick=()=>T(!0),jn("fpMinus").onclick=()=>{h--,m(),p(f)},jn("fpPlus").onclick=()=>{h++,m(),p(f)},jn("jump").onclick=()=>e({mode:"read",page:Math.min(l.total,Math.max(l.firstPage,Math.round(+o.value)||1)),one:!0}),o.onkeydown=S=>{S.key==="Enter"&&(S.preventDefault(),jn("jump").click())},o.oninput=()=>{if(+o.value>0&&+o.value<=l.total){let S=o.value;b(+S),o.value=S}},jn("closethumbs").onclick=i,window.addEventListener("resize",()=>{g()&&m()}),{active:g,show(S,E=!1){g()||(d=document.activeElement),l=S,f=S.page,u=S.individual,h=0,o.min=S.firstPage,o.max=S.total,s.hidden=!1,jn("hud").inert=!0,jn("scene").inert=!0,y(S.center),E?(o.focus(),o.select()):jn("closethumbs").focus({preventScroll:!0})},hide(){g()&&(a++,c?.disconnect(),c=null,v(),s.hidden=!0,r.replaceChildren(),jn("hud").inert=!1,jn("scene").inert=!1,d?.isConnected&&d.focus?.({preventScroll:!0}))},get page(){return f},get individual(){return u}}}var Wv=0,$m=1,Xv=2;var Bu=1,qv=2,Ar=3,vs=0,fi=1,hn=2,co=0,Aa=1,Jm=2,Km=3,jm=4,Yv=5,Ho=100,Zv=101,$v=102,Jv=103,Kv=104,jv=200,Qv=201,e1=202,t1=203,Af=204,Ef=205,n1=206,i1=207,s1=208,r1=209,o1=210,a1=211,c1=212,l1=213,u1=214,$f=0,Jf=1,Kf=2,Ea=3,jf=4,Qf=5,ed=6,td=7,Qm=0,h1=1,f1=2,lo=0,d1=1,p1=2,m1=3,g1=4,x1=5,v1=6,y1=7;var eg=300,Oa=301,Ba=302,nd=303,id=304,Vu=306,fr=1e3,Tr=1001,Go=1002,Qi=1003,sd=1004;var Va=1005;var Hi=1006,il=1007;var Ks=1008;var pr=1009,tg=1010,ng=1011,sl=1012,rd=1013,Yo=1014,mr=1015,Zo=1016,od=1017,ad=1018,rl=1020,ig=35902,sg=35899,rg=1021,og=1022,ts=1023,Xc=1026,ol=1027,cd=1028,ld=1029,ag=1030,ud=1031;var hd=1033,Hu=33776,Gu=33777,Wu=33778,Xu=33779,fd=35840,dd=35841,pd=35842,md=35843,gd=36196,xd=37492,vd=37496,yd=37808,_d=37809,Md=37810,bd=37811,wd=37812,Sd=37813,Td=37814,Ad=37815,Ed=37816,Cd=37817,Rd=37818,Id=37819,Pd=37820,Ld=37821,Dd=36492,Ud=36494,Nd=36495,Fd=36283,zd=36284,kd=36285,Od=36286;var Ca=2300,qc=2301,Tf=2302,zm=2400,km=2401,Om=2402,_1=2500;var M1=3200,b1=3201;var cg=0,w1=1,Ns="",Un="srgb",Ra="srgb-linear",hu="linear",Rn="srgb";var Sa=7680;var Bm=519,S1=512,T1=513,A1=514,lg=515,E1=516,C1=517,R1=518,I1=519,Vm=35044,Ha=35048;var ug="300 es",hr=2e3,fu=2001;var jr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ji=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hv=1234567,au=Math.PI/180,Yc=180/Math.PI;function $o(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ji[n&255]+Ji[n>>8&255]+Ji[n>>16&255]+Ji[n>>24&255]+"-"+Ji[e&255]+Ji[e>>8&255]+"-"+Ji[e>>16&15|64]+Ji[e>>24&255]+"-"+Ji[t&63|128]+Ji[t>>8&255]+"-"+Ji[t>>16&255]+Ji[t>>24&255]+Ji[i&255]+Ji[i>>8&255]+Ji[i>>16&255]+Ji[i>>24&255]).toLowerCase()}function Qt(n,e,t){return Math.max(e,Math.min(t,n))}function hg(n,e){return(n%e+e)%e}function fw(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function dw(n,e,t){return n!==e?(t-n)/(e-n):0}function cu(n,e,t){return(1-t)*n+t*e}function pw(n,e,t,i){return cu(n,e,1-Math.exp(-t*i))}function mw(n,e=1){return e-Math.abs(hg(n,e*2)-e)}function gw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function xw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function vw(n,e){return n+Math.floor(Math.random()*(e-n+1))}function yw(n,e){return n+Math.random()*(e-n)}function _w(n){return n*(.5-Math.random())}function Mw(n){n!==void 0&&(hv=n);let e=hv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bw(n){return n*au}function ww(n){return n*Yc}function Sw(n){return(n&n-1)===0&&n!==0}function Tw(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Aw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ew(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gc(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function as(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ga={DEG2RAD:au,RAD2DEG:Yc,generateUUID:$o,clamp:Qt,euclideanModulo:hg,mapLinear:fw,inverseLerp:dw,lerp:cu,damp:pw,pingpong:mw,smoothstep:gw,smootherstep:xw,randInt:vw,randFloat:yw,randFloatSpread:_w,seededRandom:Mw,degToRad:bw,radToDeg:ww,isPowerOfTwo:Sw,ceilPowerOfTwo:Tw,floorPowerOfTwo:Aw,setQuaternionFromProperEuler:Ew,normalize:as,denormalize:Gc},qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),T=Math.atan2(b,p*_);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}let y=a*_;if(c=c*m+f*y,l=l*m+d*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this.z=Qt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this.z=Qt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hm.copy(this).projectOnVector(e),this.sub(hm)}reflect(e){return this.sub(hm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hm=new N,fv=new kn,Wt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],_=s[1],v=s[4],y=s[7],b=s[2],T=s[5],S=s[8];return r[0]=o*x+a*_+c*b,r[3]=o*m+a*v+c*T,r[6]=o*p+a*y+c*S,r[1]=l*x+u*_+h*b,r[4]=l*m+u*v+h*T,r[7]=l*p+u*y+h*S,r[2]=f*x+d*_+g*b,r[5]=f*m+d*v+g*T,r[8]=f*p+d*y+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fm.makeScale(e,t)),this}rotate(e){return this.premultiply(fm.makeRotation(-e)),this}translate(e,t){return this.premultiply(fm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fm=new Wt;function fg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function du(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function P1(){let n=du("canvas");return n.style.display="block",n}var dv={};function Zc(n){n in dv||(dv[n]=!0,console.warn(n))}function L1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var pv=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mv=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cw(){let n={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rn&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rn&&(s.r=Wc(s.r),s.g=Wc(s.g),s.b=Wc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?hu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zc("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zc("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ra]:{primaries:e,whitePoint:i,transfer:hu,toXYZ:pv,fromXYZ:mv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:i,transfer:Rn,toXYZ:pv,fromXYZ:mv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}var mn=Cw();function Kr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ic,$c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ic===void 0&&(Ic=du("canvas")),Ic.width=e.width,Ic.height=e.height;let s=Ic.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ic}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=du("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Kr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Kr(t[i]/255)*255):t[i]=Kr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rw=0,Wo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rw++}),this.uuid=$o(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dm(s[o].image)):r.push(dm(s[o]))}else r=dm(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function dm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Iw=0,pm=new N,On=class n extends jr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Tr,s=Tr,r=Hi,o=Ks,a=ts,c=pr,l=n.DEFAULT_ANISOTROPY,u=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iw++}),this.uuid=$o(),this.name="",this.source=new Wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pm).x}get height(){return this.source.getSize(pm).y}get depth(){return this.source.getSize(pm).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fr:e.x=e.x-Math.floor(e.x);break;case Tr:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fr:e.y=e.y-Math.floor(e.y);break;case Tr:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=eg;On.DEFAULT_ANISOTROPY=1;var Yt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,b=(p+1)/2,T=(u+f)/4,S=(h+x)/4,E=(g+m)/4;return v>y&&v>b?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=S/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=E/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=S/r,s=E/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this.z=Qt(this.z,e.z,t.z),this.w=Qt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this.z=Qt(this.z,e,t),this.w=Qt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cf=class extends jr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new On(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Hi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ys=class extends Cf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},pu=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rf=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(cr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(cr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=cr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,cr):cr.fromBufferAttribute(r,o),cr.applyMatrix4(e.matrixWorld),this.expandByPoint(cr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ef.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ef.copy(i.boundingBox)),ef.applyMatrix4(e.matrixWorld),this.union(ef)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cr),cr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ql),tf.subVectors(this.max,Ql),Pc.subVectors(e.a,Ql),Lc.subVectors(e.b,Ql),Dc.subVectors(e.c,Ql),No.subVectors(Lc,Pc),Fo.subVectors(Dc,Lc),_a.subVectors(Pc,Dc);let t=[0,-No.z,No.y,0,-Fo.z,Fo.y,0,-_a.z,_a.y,No.z,0,-No.x,Fo.z,0,-Fo.x,_a.z,0,-_a.x,-No.y,No.x,0,-Fo.y,Fo.x,0,-_a.y,_a.x,0];return!mm(t,Pc,Lc,Dc,tf)||(t=[1,0,0,0,1,0,0,0,1],!mm(t,Pc,Lc,Dc,tf))?!1:(nf.crossVectors(No,Fo),t=[nf.x,nf.y,nf.z],mm(t,Pc,Lc,Dc,tf))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qr=[new N,new N,new N,new N,new N,new N,new N,new N],cr=new N,ef=new _s,Pc=new N,Lc=new N,Dc=new N,No=new N,Fo=new N,_a=new N,Ql=new N,tf=new N,nf=new N,Ma=new N;function mm(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ma.fromArray(n,r);let a=s.x*Math.abs(Ma.x)+s.y*Math.abs(Ma.y)+s.z*Math.abs(Ma.z),c=e.dot(Ma),l=t.dot(Ma),u=i.dot(Ma);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Pw=new _s,eu=new N,gm=new N,dr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pw.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eu.subVectors(e,this.center);let t=eu.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(eu,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eu.copy(e.center).add(gm)),this.expandByPoint(eu.copy(e.center).sub(gm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yr=new N,xm=new N,sf=new N,zo=new N,vm=new N,rf=new N,ym=new N,Xo=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yr.copy(this.origin).addScaledVector(this.direction,t),Yr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xm.copy(e).add(t).multiplyScalar(.5),sf.copy(t).sub(e).normalize(),zo.copy(this.origin).sub(xm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(sf),a=zo.dot(this.direction),c=-zo.dot(sf),l=zo.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(xm).addScaledVector(sf,f),d}intersectSphere(e,t){Yr.subVectors(e.center,this.origin);let i=Yr.dot(this.direction),s=Yr.dot(Yr)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Yr)!==null}intersectTriangle(e,t,i,s,r){vm.subVectors(t,e),rf.subVectors(i,e),ym.crossVectors(vm,rf);let o=this.direction.dot(ym),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zo.subVectors(this.origin,e);let c=a*this.direction.dot(rf.crossVectors(zo,rf));if(c<0)return null;let l=a*this.direction.dot(vm.cross(zo));if(l<0||c+l>o)return null;let u=-a*zo.dot(ym);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,g,x,m)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Uc.setFromMatrixColumn(e,0).length(),r=1/Uc.setFromMatrixColumn(e,1).length(),o=1/Uc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lw,e,Dw)}lookAt(e,t,i){let s=this.elements;return Ps.subVectors(e,t),Ps.lengthSq()===0&&(Ps.z=1),Ps.normalize(),ko.crossVectors(i,Ps),ko.lengthSq()===0&&(Math.abs(i.z)===1?Ps.x+=1e-4:Ps.z+=1e-4,Ps.normalize(),ko.crossVectors(i,Ps)),ko.normalize(),of.crossVectors(Ps,ko),s[0]=ko.x,s[4]=of.x,s[8]=Ps.x,s[1]=ko.y,s[5]=of.y,s[9]=Ps.y,s[2]=ko.z,s[6]=of.z,s[10]=Ps.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],v=i[7],y=i[11],b=i[15],T=s[0],S=s[4],E=s[8],w=s[12],M=s[1],C=s[5],I=s[9],U=s[13],k=s[2],z=s[6],O=s[10],Q=s[14],Z=s[3],fe=s[7],be=s[11],ie=s[15];return r[0]=o*T+a*M+c*k+l*Z,r[4]=o*S+a*C+c*z+l*fe,r[8]=o*E+a*I+c*O+l*be,r[12]=o*w+a*U+c*Q+l*ie,r[1]=u*T+h*M+f*k+d*Z,r[5]=u*S+h*C+f*z+d*fe,r[9]=u*E+h*I+f*O+d*be,r[13]=u*w+h*U+f*Q+d*ie,r[2]=g*T+x*M+m*k+p*Z,r[6]=g*S+x*C+m*z+p*fe,r[10]=g*E+x*I+m*O+p*be,r[14]=g*w+x*U+m*Q+p*ie,r[3]=_*T+v*M+y*k+b*Z,r[7]=_*S+v*C+y*z+b*fe,r[11]=_*E+v*I+y*O+b*be,r[15]=_*w+v*U+y*Q+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=h*m*l-x*f*l+x*c*d-a*m*d-h*c*p+a*f*p,v=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,y=u*x*l-g*h*l+g*a*d-o*x*d-u*a*p+o*h*p,b=g*h*c-u*x*c-g*a*f+o*x*f+u*a*m-o*h*m,T=t*_+i*v+s*y+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=_*S,e[1]=(x*f*r-h*m*r-x*s*d+i*m*d+h*s*p-i*f*p)*S,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*S,e[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*S,e[4]=v*S,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*S,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*S,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*S,e[8]=y*S,e[9]=(g*h*r-u*x*r-g*i*d+t*x*d+u*i*p-t*h*p)*S,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*S,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*S,e[12]=b*S,e[13]=(u*x*s-g*h*s+g*i*f-t*x*f-u*i*m+t*h*m)*S,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*S,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*S,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,_=c*l,v=c*u,y=c*h,b=i.x,T=i.y,S=i.z;return s[0]=(1-(x+p))*b,s[1]=(d+y)*b,s[2]=(g-v)*b,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+v)*S,s[9]=(m-_)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Uc.set(s[0],s[1],s[2]).length(),o=Uc.set(s[4],s[5],s[6]).length(),a=Uc.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],lr.copy(this);let l=1/r,u=1/o,h=1/a;return lr.elements[0]*=l,lr.elements[1]*=l,lr.elements[2]*=l,lr.elements[4]*=u,lr.elements[5]*=u,lr.elements[6]*=u,lr.elements[8]*=h,lr.elements[9]*=h,lr.elements[10]*=h,t.setFromRotationMatrix(lr),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=hr,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===hr)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fu)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=hr,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===hr)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===fu)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Uc=new N,lr=new At,Lw=new N(0,0,0),Dw=new N(1,1,1),ko=new N,of=new N,Ps=new N,gv=new At,xv=new kn,es=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xv.setFromEuler(this),this.setFromQuaternion(xv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";var Jc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uw=0,vv=new N,Nc=new kn,Zr=new At,af=new N,tu=new N,Nw=new N,Fw=new kn,yv=new N(1,0,0),_v=new N(0,1,0),Mv=new N(0,0,1),bv={type:"added"},zw={type:"removed"},Fc={type:"childadded",child:null},_m={type:"childremoved",child:null},Ai=class n extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uw++}),this.uuid=$o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new es,i=new kn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new Wt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nc.setFromAxisAngle(e,t),this.quaternion.multiply(Nc),this}rotateOnWorldAxis(e,t){return Nc.setFromAxisAngle(e,t),this.quaternion.premultiply(Nc),this}rotateX(e){return this.rotateOnAxis(yv,e)}rotateY(e){return this.rotateOnAxis(_v,e)}rotateZ(e){return this.rotateOnAxis(Mv,e)}translateOnAxis(e,t){return vv.copy(e).applyQuaternion(this.quaternion),this.position.add(vv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yv,e)}translateY(e){return this.translateOnAxis(_v,e)}translateZ(e){return this.translateOnAxis(Mv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?af.copy(e):af.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),tu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zr.lookAt(tu,af,this.up):Zr.lookAt(af,tu,this.up),this.quaternion.setFromRotationMatrix(Zr),s&&(Zr.extractRotation(s.matrixWorld),Nc.setFromRotationMatrix(Zr),this.quaternion.premultiply(Nc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bv),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zw),_m.child=e,this.dispatchEvent(_m),_m.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bv),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tu,e,Nw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tu,Fw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ai.DEFAULT_UP=new N(0,1,0);Ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ur=new N,$r=new N,Mm=new N,Jr=new N,zc=new N,kc=new N,wv=new N,bm=new N,wm=new N,Sm=new N,Tm=new Yt,Am=new Yt,Em=new Yt,Vo=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ur.subVectors(e,t),s.cross(ur);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ur.subVectors(s,t),$r.subVectors(i,t),Mm.subVectors(e,t);let o=ur.dot(ur),a=ur.dot($r),c=ur.dot(Mm),l=$r.dot($r),u=$r.dot(Mm),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Jr)===null?!1:Jr.x>=0&&Jr.y>=0&&Jr.x+Jr.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Jr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jr.x),c.addScaledVector(o,Jr.y),c.addScaledVector(a,Jr.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Tm.setScalar(0),Am.setScalar(0),Em.setScalar(0),Tm.fromBufferAttribute(e,t),Am.fromBufferAttribute(e,i),Em.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Tm,r.x),o.addScaledVector(Am,r.y),o.addScaledVector(Em,r.z),o}static isFrontFacing(e,t,i,s){return ur.subVectors(i,t),$r.subVectors(e,t),ur.cross($r).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ur.subVectors(this.c,this.b),$r.subVectors(this.a,this.b),ur.cross($r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;zc.subVectors(s,i),kc.subVectors(r,i),bm.subVectors(e,i);let c=zc.dot(bm),l=kc.dot(bm);if(c<=0&&l<=0)return t.copy(i);wm.subVectors(e,s);let u=zc.dot(wm),h=kc.dot(wm);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(zc,o);Sm.subVectors(e,r);let d=zc.dot(Sm),g=kc.dot(Sm);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(kc,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return wv.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(wv,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(zc,o).addScaledVector(kc,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},D1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oo={h:0,s:0,l:0},cf={h:0,s:0,l:0};function Cm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var at=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mn.workingColorSpace){return this.r=e,this.g=t,this.b=i,mn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mn.workingColorSpace){if(e=hg(e,1),t=Qt(t,0,1),i=Qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Cm(o,r,e+1/3),this.g=Cm(o,r,e),this.b=Cm(o,r,e-1/3)}return mn.colorSpaceToWorking(this,s),this}setStyle(e,t=Un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let i=D1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kr(e.r),this.g=Kr(e.g),this.b=Kr(e.b),this}copyLinearToSRGB(e){return this.r=Wc(e.r),this.g=Wc(e.g),this.b=Wc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return mn.workingToColorSpace(Ki.copy(this),e),Math.round(Qt(Ki.r*255,0,255))*65536+Math.round(Qt(Ki.g*255,0,255))*256+Math.round(Qt(Ki.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mn.workingColorSpace){mn.workingToColorSpace(Ki.copy(this),t);let i=Ki.r,s=Ki.g,r=Ki.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mn.workingColorSpace){return mn.workingToColorSpace(Ki.copy(this),t),e.r=Ki.r,e.g=Ki.g,e.b=Ki.b,e}getStyle(e=Un){mn.workingToColorSpace(Ki.copy(this),e);let t=Ki.r,i=Ki.g,s=Ki.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Oo),this.setHSL(Oo.h+e,Oo.s+t,Oo.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oo),e.getHSL(cf);let i=cu(Oo.h,cf.h,t),s=cu(Oo.s,cf.s,t),r=cu(Oo.l,cf.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ki=new at;at.NAMES=D1;var kw=0,Qr=class extends jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kw++}),this.uuid=$o(),this.name="",this.type="Material",this.blending=Aa,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Af,this.blendDst=Ef,this.blendEquation=Ho,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Aa&&(i.blending=this.blending),this.side!==vs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Af&&(i.blendSrc=this.blendSrc),this.blendDst!==Ef&&(i.blendDst=this.blendDst),this.blendEquation!==Ho&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ea&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Sa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Sa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ia=class extends Qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=Qm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mi=new N,lf=new qe,Ow=0,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ow++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vm,this.updateRanges=[],this.gpuType=mr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)lf.fromBufferAttribute(this,t),lf.applyMatrix3(e),this.setXY(t,lf.x,lf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyMatrix3(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyMatrix4(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyNormalMatrix(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.transformDirection(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gc(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=as(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gc(t,this.array)),t}setX(e,t){return this.normalized&&(t=as(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gc(t,this.array)),t}setY(e,t){return this.normalized&&(t=as(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=as(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gc(t,this.array)),t}setW(e,t){return this.normalized&&(t=as(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=as(t,this.array),i=as(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=as(t,this.array),i=as(i,this.array),s=as(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=as(t,this.array),i=as(i,this.array),s=as(s,this.array),r=as(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vm&&(e.usage=this.usage),e}};var mu=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var gu=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var en=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Bw=0,Js=new At,Rm=new Ai,Oc=new N,Ls=new _s,nu=new _s,Ni=new N,An=class n extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bw++}),this.uuid=$o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fg(e)?gu:mu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Js.makeRotationFromQuaternion(e),this.applyMatrix4(Js),this}rotateX(e){return Js.makeRotationX(e),this.applyMatrix4(Js),this}rotateY(e){return Js.makeRotationY(e),this.applyMatrix4(Js),this}rotateZ(e){return Js.makeRotationZ(e),this.applyMatrix4(Js),this}translate(e,t,i){return Js.makeTranslation(e,t,i),this.applyMatrix4(Js),this}scale(e,t,i){return Js.makeScale(e,t,i),this.applyMatrix4(Js),this}lookAt(e){return Rm.lookAt(e),Rm.updateMatrix(),this.applyMatrix4(Rm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oc).negate(),this.translate(Oc.x,Oc.y,Oc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new en(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ls.setFromBufferAttribute(r),this.morphTargetsRelative?(Ni.addVectors(this.boundingBox.min,Ls.min),this.boundingBox.expandByPoint(Ni),Ni.addVectors(this.boundingBox.max,Ls.max),this.boundingBox.expandByPoint(Ni)):(this.boundingBox.expandByPoint(Ls.min),this.boundingBox.expandByPoint(Ls.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Ls.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];nu.setFromBufferAttribute(a),this.morphTargetsRelative?(Ni.addVectors(Ls.min,nu.min),Ls.expandByPoint(Ni),Ni.addVectors(Ls.max,nu.max),Ls.expandByPoint(Ni)):(Ls.expandByPoint(nu.min),Ls.expandByPoint(nu.max))}Ls.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ni.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ni));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ni.fromBufferAttribute(a,l),c&&(Oc.fromBufferAttribute(e,l),Ni.add(Oc)),s=Math.max(s,i.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new N,c[E]=new N;let l=new N,u=new N,h=new N,f=new qe,d=new qe,g=new qe,x=new N,m=new N;function p(E,w,M){l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(C),a[E].add(x),a[w].add(x),a[M].add(x),c[E].add(m),c[w].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,w=_.length;E<w;++E){let M=_[E],C=M.start,I=M.count;for(let U=C,k=C+I;U<k;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new N,y=new N,b=new N,T=new N;function S(E){b.fromBufferAttribute(s,E),T.copy(b);let w=a[E];v.copy(w),v.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(T,w);let C=y.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,C)}for(let E=0,w=_.length;E<w;++E){let M=_[E],C=M.start,I=M.count;for(let U=C,k=C+I;U<k;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new qt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sv=new At,ba=new Xo,uf=new dr,Tv=new N,hf=new N,ff=new N,df=new N,Im=new N,pf=new N,Av=new N,mf=new N,Vt=class extends Ai{constructor(e=new An,t=new Ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){pf.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Im.fromBufferAttribute(h,e),o?pf.addScaledVector(Im,u):pf.addScaledVector(Im.sub(t),u))}t.add(pf)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uf.copy(i.boundingSphere),uf.applyMatrix4(r),ba.copy(e.ray).recast(e.near),!(uf.containsPoint(ba.origin)===!1&&(ba.intersectSphere(uf,Tv)===null||ba.origin.distanceToSquared(Tv)>(e.far-e.near)**2))&&(Sv.copy(r).invert(),ba.copy(e.ray).applyMatrix4(Sv),!(i.boundingBox!==null&&ba.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ba)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,b=v;y<b;y+=3){let T=a.getX(y),S=a.getX(y+1),E=a.getX(y+2);s=gf(this,p,e,i,l,u,h,T,S,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=gf(this,o,e,i,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,b=v;y<b;y+=3){let T=y,S=y+1,E=y+2;s=gf(this,p,e,i,l,u,h,T,S,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,v=m+1,y=m+2;s=gf(this,o,e,i,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Vw(n,e,t,i,s,r,o,a){let c;if(e.side===fi?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===vs,a),c===null)return null;mf.copy(a),mf.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(mf);return l<t.near||l>t.far?null:{distance:l,point:mf.clone(),object:n}}function gf(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,hf),n.getVertexPosition(c,ff),n.getVertexPosition(l,df);let u=Vw(n,e,t,i,hf,ff,df,Av);if(u){let h=new N;Vo.getBarycoord(Av,hf,ff,df,h),s&&(u.uv=Vo.getInterpolatedAttribute(s,a,c,l,h,new qe)),r&&(u.uv1=Vo.getInterpolatedAttribute(r,a,c,l,h,new qe)),o&&(u.normal=Vo.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};Vo.getNormal(hf,ff,df,f.normal),u.face=f,u.barycoord=h}return u}var Ei=class n extends An{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(h,2));function g(x,m,p,_,v,y,b,T,S,E,w){let M=y/S,C=b/E,I=y/2,U=b/2,k=T/2,z=S+1,O=E+1,Q=0,Z=0,fe=new N;for(let be=0;be<O;be++){let ie=be*C-U;for(let de=0;de<z;de++){let ee=de*M-I;fe[x]=ee*_,fe[m]=ie*v,fe[p]=k,l.push(fe.x,fe.y,fe.z),fe[x]=0,fe[m]=0,fe[p]=T>0?1:-1,u.push(fe.x,fe.y,fe.z),h.push(de/S),h.push(1-be/E),Q+=1}}for(let be=0;be<E;be++)for(let ie=0;ie<S;ie++){let de=f+ie+z*be,ee=f+ie+z*(be+1),ae=f+(ie+1)+z*(be+1),H=f+(ie+1)+z*be;c.push(de,ee,H),c.push(ee,ae,H),Z+=6}a.addGroup(d,Z,w),d+=Z,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ns(n){let e={};for(let t=0;t<n.length;t++){let i=Wa(n[t]);for(let s in i)e[s]=i[s]}return e}function Hw(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mn.workingColorSpace}var Bd={clone:Wa,merge:ns},Gw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ww=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gw,this.fragmentShader=Ww,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wa(e.uniforms),this.uniformsGroups=Hw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},xu=class extends Ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=hr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bo=new N,Ev=new qe,Cv=new qe,ti=class extends xu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(au*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yc*2*Math.atan(Math.tan(au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bo.x,Bo.y).multiplyScalar(-e/Bo.z),Bo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bo.x,Bo.y).multiplyScalar(-e/Bo.z)}getViewSize(e,t){return this.getViewBounds(e,Ev,Cv),t.subVectors(Cv,Ev)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(au*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bc=-90,Vc=1,If=class extends Ai{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(Bc,Vc,e,t);s.layers=this.layers,this.add(s);let r=new ti(Bc,Vc,e,t);r.layers=this.layers,this.add(r);let o=new ti(Bc,Vc,e,t);o.layers=this.layers,this.add(o);let a=new ti(Bc,Vc,e,t);a.layers=this.layers,this.add(a);let c=new ti(Bc,Vc,e,t);c.layers=this.layers,this.add(c);let l=new ti(Bc,Vc,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===hr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fu)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},vu=class extends On{constructor(e=[],t=Oa,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pf=class extends ys{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ei(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:Wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fi,blending:co});r.uniforms.tEquirect.value=t;let o=new Vt(s,r),a=t.minFilter;return t.minFilter===Ks&&(t.minFilter=Hi),new If(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},_n=class extends Ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xw={type:"move"},Kc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xw)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var cs=class extends Ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var eo=class extends On{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Qi,u=Qi,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jc=class extends qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hc=new At,Rv=new At,xf=[],Iv=new _s,qw=new At,iu=new Vt,su=new dr,yu=class extends Vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,qw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _s),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hc),Iv.copy(e.boundingBox).applyMatrix4(Hc),this.boundingBox.union(Iv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hc),su.copy(e.boundingSphere).applyMatrix4(Hc),this.boundingSphere.union(su)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(iu.geometry=this.geometry,iu.material=this.material,iu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),su.copy(this.boundingSphere),su.applyMatrix4(i),e.ray.intersectsSphere(su)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hc),Rv.multiplyMatrices(i,Hc),iu.matrixWorld=Rv,iu.raycast(e,xf);for(let o=0,a=xf.length;o<a;o++){let c=xf[o];c.instanceId=r,c.object=this,t.push(c)}xf.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new eo(new Float32Array(s*this.count),s,this.count,cd,mr));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pm=new N,Yw=new N,Zw=new Wt,ji=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Pm.subVectors(i,t).cross(Yw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Pm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zw.getNormalMatrix(e),s=this.coplanarPoint(Pm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wa=new dr,$w=new qe(.5,.5),vf=new N,Qc=class{constructor(e=new ji,t=new ji,i=new ji,s=new ji,r=new ji,o=new ji){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hr,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],v=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,p-g,b-_).normalize(),s[1].setComponents(l+o,d+u,p+g,b+_).normalize(),s[2].setComponents(l+a,d+h,p+x,b+v).normalize(),s[3].setComponents(l-a,d-h,p-x,b-v).normalize(),i)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,b-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,b-y).normalize(),t===hr)s[5].setComponents(l+c,d+f,p+m,b+y).normalize();else if(t===fu)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wa)}intersectsSprite(e){wa.center.set(0,0,0);let t=$w.distanceTo(e.center);return wa.radius=.7071067811865476+t,wa.applyMatrix4(e.matrixWorld),this.intersectsSphere(wa)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(vf.x=s.normal.x>0?e.max.x:e.min.x,vf.y=s.normal.y>0?e.max.y:e.min.y,vf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var el=class extends Qr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lf=new N,Df=new N,Pv=new At,ru=new Xo,yf=new dr,Lm=new N,Lv=new N,Uf=class extends Ai{constructor(e=new An,t=new el){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Lf.fromBufferAttribute(t,s-1),Df.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Lf.distanceTo(Df);e.setAttribute("lineDistance",new en(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yf.copy(i.boundingSphere),yf.applyMatrix4(s),yf.radius+=r,e.ray.intersectsSphere(yf)===!1)return;Pv.copy(s).invert(),ru.copy(e.ray).applyMatrix4(Pv);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=u.getX(x),_=u.getX(x+1),v=_f(this,e,ru,c,p,_,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=_f(this,e,ru,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=_f(this,e,ru,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=_f(this,e,ru,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _f(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Lf.fromBufferAttribute(a,s),Df.fromBufferAttribute(a,r),t.distanceSqToSegment(Lf,Df,Lm,Lv)>i)return;Lm.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Lm);if(!(l<e.near||l>e.far))return{distance:l,point:Lv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Dv=new N,Uv=new N,_u=class extends Uf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Dv.fromBufferAttribute(t,s),Uv.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Dv.distanceTo(Uv);e.setAttribute("lineDistance",new en(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pa=class extends On{constructor(e,t,i,s,r,o,a,c,l,u,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Ds=class extends On{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},La=class extends On{constructor(e,t,i=Yo,s,r,o,a=Qi,c=Qi,l,u=Xc,h=1){if(u!==Xc&&u!==ol)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mu=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var bu=class n extends An{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,u=new qe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new en(o,3)),this.setAttribute("normal",new en(a,3)),this.setAttribute("uv",new en(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Da=class n extends An{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new en(h,3)),this.setAttribute("normal",new en(f,3)),this.setAttribute("uv",new en(d,2));function _(){let y=new N,b=new N,T=0,S=(t-e)/i;for(let E=0;E<=r;E++){let w=[],M=E/r,C=M*(t-e)+e;for(let I=0;I<=s;I++){let U=I/s,k=U*c+a,z=Math.sin(k),O=Math.cos(k);b.x=C*z,b.y=-M*i+m,b.z=C*O,h.push(b.x,b.y,b.z),y.set(z,S,O).normalize(),f.push(y.x,y.y,y.z),d.push(U,1-M),w.push(g++)}x.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){let M=x[w][E],C=x[w+1][E],I=x[w+1][E+1],U=x[w][E+1];(e>0||w!==0)&&(u.push(M,C,U),T+=3),(t>0||w!==r-1)&&(u.push(C,I,U),T+=3)}l.addGroup(p,T,0),p+=T}function v(y){let b=g,T=new qe,S=new N,E=0,w=y===!0?e:t,M=y===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let k=I/s*c+a,z=Math.cos(k),O=Math.sin(k);S.x=w*O,S.y=m*M,S.z=w*z,h.push(S.x,S.y,S.z),f.push(0,M,0),T.x=z*.5+.5,T.y=O*.5*M+.5,d.push(T.x,T.y),g++}for(let I=0;I<s;I++){let U=b+I,k=C+I;y===!0?u.push(k,k+1,U):u.push(k+1,k,U),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Us=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new qe:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],o=[],a=new N,c=new At;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},tl=class extends Us{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new qe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nf=class extends tl{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pg(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Mf=new N,Dm=new pg,Um=new pg,Nm=new pg,ls=class extends Us{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Mf.subVectors(s[0],s[1]).add(s[0]),l=Mf);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Mf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Mf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Dm.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,m),Um.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,m),Nm.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Dm.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Um.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Nm.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Dm.calc(c),Um.calc(c),Nm.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nv(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Jw(n,e){let t=1-n;return t*t*e}function Kw(n,e){return 2*(1-n)*n*e}function jw(n,e){return n*n*e}function lu(n,e,t,i){return Jw(n,e)+Kw(n,t)+jw(n,i)}function Qw(n,e){let t=1-n;return t*t*t*e}function eS(n,e){let t=1-n;return 3*t*t*n*e}function tS(n,e){return 3*(1-n)*n*n*e}function nS(n,e){return n*n*n*e}function uu(n,e,t,i,s){return Qw(n,e)+eS(n,t)+tS(n,i)+nS(n,s)}var wu=class extends Us{constructor(e=new qe,t=new qe,i=new qe,s=new qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new qe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(uu(e,s.x,r.x,o.x,a.x),uu(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ff=class extends Us{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(uu(e,s.x,r.x,o.x,a.x),uu(e,s.y,r.y,o.y,a.y),uu(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Su=class extends Us{constructor(e=new qe,t=new qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new qe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zf=class extends Us{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends Us{constructor(e=new qe,t=new qe,i=new qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new qe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(lu(e,s.x,r.x,o.x),lu(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Au=class extends Us{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(lu(e,s.x,r.x,o.x),lu(e,s.y,r.y,o.y),lu(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends Us{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new qe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Nv(a,c.x,l.x,u.x,h.x),Nv(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new qe().fromArray(s))}return this}},kf=Object.freeze({__proto__:null,ArcCurve:Nf,CatmullRomCurve3:ls,CubicBezierCurve:wu,CubicBezierCurve3:Ff,EllipseCurve:tl,LineCurve:Su,LineCurve3:zf,QuadraticBezierCurve:Tu,QuadraticBezierCurve3:Au,SplineCurve:Eu}),Of=class extends Us{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new kf[s.type]().fromJSON(s))}return this}},Cu=class extends Of{constructor(e){super(),this.type="Path",this.currentPoint=new qe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Su(this.currentPoint.clone(),new qe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Tu(this.currentPoint.clone(),new qe(e,t),new qe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new wu(this.currentPoint.clone(),new qe(e,t),new qe(i,s),new qe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Eu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new tl(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qo=class extends Cu{constructor(e){super(e),this.uuid=$o(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Cu().fromJSON(s))}return this}};function iS(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=U1(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=cS(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Ru(r,o,t,a,c,l,0),o}function U1(n,e,t,i,s){let r;if(s===yS(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Fv(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Fv(o/i|0,n[o],n[o+1],r);return r&&nl(r,r.next)&&(Pu(r),r=r.next),r}function Ua(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(nl(t,t.next)||Qn(t.prev,t,t.next)===0)){if(Pu(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ru(n,e,t,i,s,r,o){if(!n)return;!o&&r&&dS(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?rS(n,i,s,r):sS(n)){e.push(c.i,n.i,l.i),Pu(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=oS(Ua(n),e),Ru(n,e,t,i,s,r,2)):o===2&&aS(n,e,t,i,s,r):Ru(Ua(n),e,t,i,s,r,1);break}}}function sS(n){let e=n.prev,t=n,i=n.next;if(Qn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&ou(s,a,r,c,o,l,g.x,g.y)&&Qn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rS(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Qn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),x=Math.max(a,c,l),m=Math.max(u,h,f),p=Hm(d,g,e,t,i),_=Hm(x,m,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ou(a,u,c,h,l,f,v.x,v.y)&&Qn(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ou(a,u,c,h,l,f,y.x,y.y)&&Qn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ou(a,u,c,h,l,f,v.x,v.y)&&Qn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ou(a,u,c,h,l,f,y.x,y.y)&&Qn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function oS(n,e){let t=n;do{let i=t.prev,s=t.next.next;!nl(i,s)&&F1(i,t,t.next,s)&&Iu(i,s)&&Iu(s,i)&&(e.push(i.i,t.i,s.i),Pu(t),Pu(t.next),t=n=s),t=t.next}while(t!==n);return Ua(t)}function aS(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gS(o,a)){let c=z1(o,a);o=Ua(o,o.next),c=Ua(c,c.next),Ru(o,e,t,i,s,r,0),Ru(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function cS(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=U1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(mS(l))}s.sort(lS);for(let r=0;r<s.length;r++)t=uS(s[r],t);return t}function lS(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function uS(n,e){let t=hS(n,e);if(!t)return e;let i=z1(t,n);return Ua(i,i.next),Ua(t,t.next)}function hS(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(nl(n,t))return t;do{if(nl(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&N1(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Iu(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&fS(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function fS(n,e){return Qn(n.prev,n,e.prev)<0&&Qn(e.next,n,n.next)<0}function dS(n,e,t,i){let s=n;do s.z===0&&(s.z=Hm(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,pS(s)}function pS(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Hm(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function mS(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function N1(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function ou(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&N1(n,e,t,i,s,r,o,a)}function gS(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!xS(n,e)&&(Iu(n,e)&&Iu(e,n)&&vS(n,e)&&(Qn(n.prev,n,e.prev)||Qn(n,e.prev,e))||nl(n,e)&&Qn(n.prev,n,n.next)>0&&Qn(e.prev,e,e.next)>0)}function Qn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function nl(n,e){return n.x===e.x&&n.y===e.y}function F1(n,e,t,i){let s=wf(Qn(n,e,t)),r=wf(Qn(n,e,i)),o=wf(Qn(t,i,n)),a=wf(Qn(t,i,e));return!!(s!==r&&o!==a||s===0&&bf(n,t,e)||r===0&&bf(n,i,e)||o===0&&bf(t,n,i)||a===0&&bf(t,e,i))}function bf(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function wf(n){return n>0?1:n<0?-1:0}function xS(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&F1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Iu(n,e){return Qn(n.prev,n,n.next)<0?Qn(n,e,n.next)>=0&&Qn(n,n.prev,e)>=0:Qn(n,e,n.prev)<0||Qn(n,n.next,e)<0}function vS(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function z1(n,e){let t=Gm(n.i,n.x,n.y),i=Gm(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Fv(n,e,t,i){let s=Gm(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Pu(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gm(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yS(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Wm=class{static triangulate(e,t,i=2){return iS(e,t,i)}},Ta=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];zv(e),kv(i,e);let o=e.length;t.forEach(zv);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,kv(i,t[c]);let a=Wm.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function zv(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Na=class n extends An{constructor(e=new qo([new qe(.5,.5),new qe(-.5,.5),new qe(-.5,-.5),new qe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new en(s,3)),this.setAttribute("uv",new en(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:_S,v,y=!1,b,T,S,E;p&&(v=p.getSpacedPoints(u),y=!0,f=!1,b=p.computeFrenetFrames(u,!1),T=new N,S=new N,E=new N),f||(m=0,d=0,g=0,x=0);let w=a.extractPoints(l),M=w.shape,C=w.holes;if(!Ta.isClockWise(M)){M=M.reverse();for(let _e=0,we=C.length;_e<we;_e++){let ve=C[_e];Ta.isClockWise(ve)&&(C[_e]=ve.reverse())}}function U(_e){let ve=10000000000000001e-36,Me=_e[0];for(let xe=1;xe<=_e.length;xe++){let Ee=xe%_e.length,Ne=_e[Ee],xt=Ne.x-Me.x,mt=Ne.y-Me.y,P=xt*xt+mt*mt,R=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Me.x),Math.abs(Me.y)),j=ve*R*R;if(P<=j){_e.splice(Ee,1),xe--;continue}Me=Ne}}U(M),C.forEach(U);let k=C.length,z=M;for(let _e=0;_e<k;_e++){let we=C[_e];M=M.concat(we)}function O(_e,we,ve){return we||console.error("THREE.ExtrudeGeometry: vec does not exist"),_e.clone().addScaledVector(we,ve)}let Q=M.length;function Z(_e,we,ve){let Me,xe,Ee,Ne=_e.x-we.x,xt=_e.y-we.y,mt=ve.x-_e.x,P=ve.y-_e.y,R=Ne*Ne+xt*xt,j=Ne*P-xt*mt;if(Math.abs(j)>Number.EPSILON){let re=Math.sqrt(R),Ae=Math.sqrt(mt*mt+P*P),le=we.x-xt/re,it=we.y+Ne/re,Xe=ve.x-P/Ae,ht=ve.y+mt/Ae,tt=((Xe-le)*P-(ht-it)*mt)/(Ne*P-xt*mt);Me=le+Ne*tt-_e.x,xe=it+xt*tt-_e.y;let Pe=Me*Me+xe*xe;if(Pe<=2)return new qe(Me,xe);Ee=Math.sqrt(Pe/2)}else{let re=!1;Ne>Number.EPSILON?mt>Number.EPSILON&&(re=!0):Ne<-Number.EPSILON?mt<-Number.EPSILON&&(re=!0):Math.sign(xt)===Math.sign(P)&&(re=!0),re?(Me=-xt,xe=Ne,Ee=Math.sqrt(R)):(Me=Ne,xe=xt,Ee=Math.sqrt(R/2))}return new qe(Me/Ee,xe/Ee)}let fe=[];for(let _e=0,we=z.length,ve=we-1,Me=_e+1;_e<we;_e++,ve++,Me++)ve===we&&(ve=0),Me===we&&(Me=0),fe[_e]=Z(z[_e],z[ve],z[Me]);let be=[],ie,de=fe.concat();for(let _e=0,we=k;_e<we;_e++){let ve=C[_e];ie=[];for(let Me=0,xe=ve.length,Ee=xe-1,Ne=Me+1;Me<xe;Me++,Ee++,Ne++)Ee===xe&&(Ee=0),Ne===xe&&(Ne=0),ie[Me]=Z(ve[Me],ve[Ee],ve[Ne]);be.push(ie),de=de.concat(ie)}let ee;if(m===0)ee=Ta.triangulateShape(z,C);else{let _e=[],we=[];for(let ve=0;ve<m;ve++){let Me=ve/m,xe=d*Math.cos(Me*Math.PI/2),Ee=g*Math.sin(Me*Math.PI/2)+x;for(let Ne=0,xt=z.length;Ne<xt;Ne++){let mt=O(z[Ne],fe[Ne],Ee);ce(mt.x,mt.y,-xe),Me===0&&_e.push(mt)}for(let Ne=0,xt=k;Ne<xt;Ne++){let mt=C[Ne];ie=be[Ne];let P=[];for(let R=0,j=mt.length;R<j;R++){let re=O(mt[R],ie[R],Ee);ce(re.x,re.y,-xe),Me===0&&P.push(re)}Me===0&&we.push(P)}}ee=Ta.triangulateShape(_e,we)}let ae=ee.length,H=g+x;for(let _e=0;_e<Q;_e++){let we=f?O(M[_e],de[_e],H):M[_e];y?(S.copy(b.normals[0]).multiplyScalar(we.x),T.copy(b.binormals[0]).multiplyScalar(we.y),E.copy(v[0]).add(S).add(T),ce(E.x,E.y,E.z)):ce(we.x,we.y,0)}for(let _e=1;_e<=u;_e++)for(let we=0;we<Q;we++){let ve=f?O(M[we],de[we],H):M[we];y?(S.copy(b.normals[_e]).multiplyScalar(ve.x),T.copy(b.binormals[_e]).multiplyScalar(ve.y),E.copy(v[_e]).add(S).add(T),ce(E.x,E.y,E.z)):ce(ve.x,ve.y,h/u*_e)}for(let _e=m-1;_e>=0;_e--){let we=_e/m,ve=d*Math.cos(we*Math.PI/2),Me=g*Math.sin(we*Math.PI/2)+x;for(let xe=0,Ee=z.length;xe<Ee;xe++){let Ne=O(z[xe],fe[xe],Me);ce(Ne.x,Ne.y,h+ve)}for(let xe=0,Ee=C.length;xe<Ee;xe++){let Ne=C[xe];ie=be[xe];for(let xt=0,mt=Ne.length;xt<mt;xt++){let P=O(Ne[xt],ie[xt],Me);y?ce(P.x,P.y+v[u-1].y,v[u-1].x+ve):ce(P.x,P.y,h+ve)}}}F(),V();function F(){let _e=s.length/3;if(f){let we=0,ve=Q*we;for(let Me=0;Me<ae;Me++){let xe=ee[Me];ge(xe[2]+ve,xe[1]+ve,xe[0]+ve)}we=u+m*2,ve=Q*we;for(let Me=0;Me<ae;Me++){let xe=ee[Me];ge(xe[0]+ve,xe[1]+ve,xe[2]+ve)}}else{for(let we=0;we<ae;we++){let ve=ee[we];ge(ve[2],ve[1],ve[0])}for(let we=0;we<ae;we++){let ve=ee[we];ge(ve[0]+Q*u,ve[1]+Q*u,ve[2]+Q*u)}}i.addGroup(_e,s.length/3-_e,0)}function V(){let _e=s.length/3,we=0;$(z,we),we+=z.length;for(let ve=0,Me=C.length;ve<Me;ve++){let xe=C[ve];$(xe,we),we+=xe.length}i.addGroup(_e,s.length/3-_e,1)}function $(_e,we){let ve=_e.length;for(;--ve>=0;){let Me=ve,xe=ve-1;xe<0&&(xe=_e.length-1);for(let Ee=0,Ne=u+m*2;Ee<Ne;Ee++){let xt=Q*Ee,mt=Q*(Ee+1),P=we+Me+xt,R=we+xe+xt,j=we+xe+mt,re=we+Me+mt;Ue(P,R,j,re)}}}function ce(_e,we,ve){c.push(_e),c.push(we),c.push(ve)}function ge(_e,we,ve){Qe(_e),Qe(we),Qe(ve);let Me=s.length/3,xe=_.generateTopUV(i,s,Me-3,Me-2,Me-1);L(xe[0]),L(xe[1]),L(xe[2])}function Ue(_e,we,ve,Me){Qe(_e),Qe(we),Qe(Me),Qe(we),Qe(ve),Qe(Me);let xe=s.length/3,Ee=_.generateSideWallUV(i,s,xe-6,xe-3,xe-2,xe-1);L(Ee[0]),L(Ee[1]),L(Ee[3]),L(Ee[1]),L(Ee[2]),L(Ee[3])}function Qe(_e){s.push(c[_e*3+0]),s.push(c[_e*3+1]),s.push(c[_e*3+2])}function L(_e){r.push(_e.x),r.push(_e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return MS(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new kf[s.type]().fromJSON(s)),new n(i,e.options)}},_S={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new qe(r,o),new qe(a,c),new qe(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new qe(o,1-c),new qe(l,1-h),new qe(f,1-g),new qe(x,1-p)]:[new qe(a,1-c),new qe(u,1-h),new qe(d,1-g),new qe(m,1-p)]}};function MS(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bn=class n extends An{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let _=p*f-o;for(let v=0;v<l;v++){let y=v*h-r;g.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),b=_+1+l*(p+1),T=_+1+l*p;d.push(v,y,T),d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new en(g,3)),this.setAttribute("normal",new en(x,3)),this.setAttribute("uv",new en(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Lu=class n extends An{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new N,g=new qe;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,v=_,y=_+i+1,b=_+i+2,T=_+1;a.push(v,y,T),a.push(y,b,T)}}this.setIndex(a),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(l,3)),this.setAttribute("uv",new en(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Du=class n extends An{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new N,f=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let T=b/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(T+y,1-v),_.push(l++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let v=u[p][_+1],y=u[p][_],b=u[p+1][_],T=u[p+1][_+1];(p!==0||o>0)&&d.push(v,y,T),(p!==i-1||c<Math.PI)&&d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new en(g,3)),this.setAttribute("normal",new en(x,3)),this.setAttribute("uv",new en(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Uu=class n extends An{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new en(a,3)),this.setAttribute("normal",new en(c,3)),this.setAttribute("uv",new en(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var to=class n extends An{constructor(e=new Au(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new qe,u=new N,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new en(h,3)),this.setAttribute("normal",new en(f,3)),this.setAttribute("uv",new en(d,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),_(),p()}function m(v){u=e.getPointAt(v/t,u);let y=o.normals[v],b=o.binormals[v];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,E=Math.sin(S),w=-Math.cos(S);c.x=w*y.x+E*b.x,c.y=w*y.y+E*b.y,c.z=w*y.z+E*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let b=(s+1)*(v-1)+(y-1),T=(s+1)*v+(y-1),S=(s+1)*v+y,E=(s+1)*(v-1)+y;g.push(b,T,E),g.push(T,S,E)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)l.x=v/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new kf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var dn=class extends Qr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cg,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nu=class extends dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Bf=class extends Qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=M1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vf=class extends Qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sf(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function bS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wS(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Ov(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function k1(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Fa=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hf=class extends Fa{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zm,endingEnd:zm}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case km:r=e,a=2*t-i;break;case Om:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case km:o=e,c=2*i-t;break;case Om:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+_*o[l+b]+v*o[c+b]+y*o[h+b];return r}},Gf=class extends Fa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Wf=class extends Fa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ms=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sf(t,this.TimeBufferType),this.values=Sf(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sf(e.times,Array),values:Sf(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case qc:t=this.InterpolantFactoryMethodLinear;break;case Tf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return qc;case this.InterpolantFactoryMethodSmooth:return Tf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&bS(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Tf,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ms.prototype.ValueTypeName="";Ms.prototype.TimeBufferType=Float32Array;Ms.prototype.ValueBufferType=Float32Array;Ms.prototype.DefaultInterpolation=qc;var no=class extends Ms{constructor(e,t,i){super(e,t,i)}};no.prototype.ValueTypeName="bool";no.prototype.ValueBufferType=Array;no.prototype.DefaultInterpolation=Ca;no.prototype.InterpolantFactoryMethodLinear=void 0;no.prototype.InterpolantFactoryMethodSmooth=void 0;var Fu=class extends Ms{constructor(e,t,i,s){super(e,t,i,s)}};Fu.prototype.ValueTypeName="color";var io=class extends Ms{constructor(e,t,i,s){super(e,t,i,s)}};io.prototype.ValueTypeName="number";var Xf=class extends Fa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},so=class extends Ms{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Xf(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Ms{constructor(e,t,i){super(e,t,i)}};ro.prototype.ValueTypeName="string";ro.prototype.ValueBufferType=Array;ro.prototype.DefaultInterpolation=Ca;ro.prototype.InterpolantFactoryMethodLinear=void 0;ro.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends Ms{constructor(e,t,i,s){super(e,t,i,s)}};oo.prototype.ValueTypeName="vector";var zu=class{constructor(e="",t=-1,i=[],s=_1){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=$o(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(TS(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Ms.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=wS(c);c=Ov(c,1,u),l=Ov(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new io(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];k1(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let _=0;_!==f[g].morphTargets.length;++_){let v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new io(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";i(oo,d+".position",f,"pos",s),i(so,d+".quaternion",f,"rot",s),i(oo,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function SS(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return io;case"vector":case"vector2":case"vector3":case"vector4":return oo;case"color":return Fu;case"quaternion":return so;case"bool":case"boolean":return no;case"string":return ro}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function TS(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=SS(n.type);if(n.times===void 0){let t=[],i=[];k1(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var qf=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},O1=new qf,Yf=class{constructor(e){this.manager=e!==void 0?e:O1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Yf.DEFAULT_MATERIAL_NAME="__DEFAULT";var ku=class extends Ai{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},za=class extends ku{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fm=new At,Bv=new N,Vv=new N,Xm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=pr,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qc,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Bv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bv),Vv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vv),t.updateMatrixWorld(),Fm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fm,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ka=class extends xu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qm=class extends Xm{constructor(){super(new ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends ku{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ai.DEFAULT_UP),this.updateMatrix(),this.target=new Ai,this.shadow=new qm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zf=class extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var mg="\\[\\]\\.:\\/",AS=new RegExp("["+mg+"]","g"),gg="[^"+mg+"]",ES="[^"+mg.replace("\\.","")+"]",CS=/((?:WC+[\/:])*)/.source.replace("WC",gg),RS=/(WCOD+)?/.source.replace("WCOD",ES),IS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gg),PS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gg),LS=new RegExp("^"+CS+RS+IS+PS+"$"),DS=["material","materials","bones","map"],Ym=class{constructor(e,t,i){let s=i||Tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(AS,"")}static parseTrackName(e){let t=LS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);DS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tn.Composite=Ym;Tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tn.prototype.GetterByBindingType=[Tn.prototype._getValue_direct,Tn.prototype._getValue_array,Tn.prototype._getValue_arrayElement,Tn.prototype._getValue_toArray];Tn.prototype.SetterByBindingTypeAndVersioning=[[Tn.prototype._setValue_direct,Tn.prototype._setValue_direct_setNeedsUpdate,Tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_array,Tn.prototype._setValue_array_setNeedsUpdate,Tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_arrayElement,Tn.prototype._setValue_arrayElement_setNeedsUpdate,Tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_fromArray,Tn.prototype._setValue_fromArray_setNeedsUpdate,Tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TI=new Float32Array(1);var Hv=new At,Ou=class{constructor(e,t,i=0,s=1/0){this.ray=new Xo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Jc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hv),this}intersectObject(e,t=!0,i=[]){return Zm(e,this,i,t),i.sort(Gv),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Zm(e[s],this,i,t);return i.sort(Gv),i}};function Gv(n,e){return n.distance-e.distance}function Zm(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Zm(r[o],e,t,!0)}}function xg(n,e,t,i){let s=US(i);switch(t){case rg:return n*e;case cd:return n*e/s.components*s.byteLength;case ld:return n*e/s.components*s.byteLength;case ag:return n*e*2/s.components*s.byteLength;case ud:return n*e*2/s.components*s.byteLength;case og:return n*e*3/s.components*s.byteLength;case ts:return n*e*4/s.components*s.byteLength;case hd:return n*e*4/s.components*s.byteLength;case Hu:case Gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wu:case Xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dd:case md:return Math.max(n,16)*Math.max(e,8)/4;case fd:case pd:return Math.max(n,8)*Math.max(e,8)/2;case gd:case xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _d:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Md:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ad:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ed:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Id:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ld:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Dd:case Ud:case Nd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fd:case zd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kd:case Od:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function US(n){switch(n){case pr:case tg:return{byteLength:1,components:1};case sl:case ng:case Zo:return{byteLength:2,components:1};case od:case ad:return{byteLength:2,components:4};case Yo:case rd:case mr:return{byteLength:4,components:1};case ig:case sg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ly(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function BS(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var VS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,HS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,GS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,YS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ZS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$S=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,JS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,e2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,t2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,n2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,i2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,u2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,h2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,f2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,d2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x2="gl_FragColor = linearToOutputTexel( gl_FragColor );",v2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,b2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,S2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,R2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,D2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,U2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,O2=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,B2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,V2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,H2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,J2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,iT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,oT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,uT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_T=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,MT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ST=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,TT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,AT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ET=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,CT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,IT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,PT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,LT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,DT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,UT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,NT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,FT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,OT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,BT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,VT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,YT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ZT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$T=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,JT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,QT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,aA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,vA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:VS,alphahash_pars_fragment:HS,alphamap_fragment:GS,alphamap_pars_fragment:WS,alphatest_fragment:XS,alphatest_pars_fragment:qS,aomap_fragment:YS,aomap_pars_fragment:ZS,batching_pars_vertex:$S,batching_vertex:JS,begin_vertex:KS,beginnormal_vertex:jS,bsdfs:QS,iridescence_fragment:e2,bumpmap_pars_fragment:t2,clipping_planes_fragment:n2,clipping_planes_pars_fragment:i2,clipping_planes_pars_vertex:s2,clipping_planes_vertex:r2,color_fragment:o2,color_pars_fragment:a2,color_pars_vertex:c2,color_vertex:l2,common:u2,cube_uv_reflection_fragment:h2,defaultnormal_vertex:f2,displacementmap_pars_vertex:d2,displacementmap_vertex:p2,emissivemap_fragment:m2,emissivemap_pars_fragment:g2,colorspace_fragment:x2,colorspace_pars_fragment:v2,envmap_fragment:y2,envmap_common_pars_fragment:_2,envmap_pars_fragment:M2,envmap_pars_vertex:b2,envmap_physical_pars_fragment:D2,envmap_vertex:w2,fog_vertex:S2,fog_pars_vertex:T2,fog_fragment:A2,fog_pars_fragment:E2,gradientmap_pars_fragment:C2,lightmap_pars_fragment:R2,lights_lambert_fragment:I2,lights_lambert_pars_fragment:P2,lights_pars_begin:L2,lights_toon_fragment:U2,lights_toon_pars_fragment:N2,lights_phong_fragment:F2,lights_phong_pars_fragment:z2,lights_physical_fragment:k2,lights_physical_pars_fragment:O2,lights_fragment_begin:B2,lights_fragment_maps:V2,lights_fragment_end:H2,logdepthbuf_fragment:G2,logdepthbuf_pars_fragment:W2,logdepthbuf_pars_vertex:X2,logdepthbuf_vertex:q2,map_fragment:Y2,map_pars_fragment:Z2,map_particle_fragment:$2,map_particle_pars_fragment:J2,metalnessmap_fragment:K2,metalnessmap_pars_fragment:j2,morphinstance_vertex:Q2,morphcolor_vertex:eT,morphnormal_vertex:tT,morphtarget_pars_vertex:nT,morphtarget_vertex:iT,normal_fragment_begin:sT,normal_fragment_maps:rT,normal_pars_fragment:oT,normal_pars_vertex:aT,normal_vertex:cT,normalmap_pars_fragment:lT,clearcoat_normal_fragment_begin:uT,clearcoat_normal_fragment_maps:hT,clearcoat_pars_fragment:fT,iridescence_pars_fragment:dT,opaque_fragment:pT,packing:mT,premultiplied_alpha_fragment:gT,project_vertex:xT,dithering_fragment:vT,dithering_pars_fragment:yT,roughnessmap_fragment:_T,roughnessmap_pars_fragment:MT,shadowmap_pars_fragment:bT,shadowmap_pars_vertex:wT,shadowmap_vertex:ST,shadowmask_pars_fragment:TT,skinbase_vertex:AT,skinning_pars_vertex:ET,skinning_vertex:CT,skinnormal_vertex:RT,specularmap_fragment:IT,specularmap_pars_fragment:PT,tonemapping_fragment:LT,tonemapping_pars_fragment:DT,transmission_fragment:UT,transmission_pars_fragment:NT,uv_pars_fragment:FT,uv_pars_vertex:zT,uv_vertex:kT,worldpos_vertex:OT,background_vert:BT,background_frag:VT,backgroundCube_vert:HT,backgroundCube_frag:GT,cube_vert:WT,cube_frag:XT,depth_vert:qT,depth_frag:YT,distanceRGBA_vert:ZT,distanceRGBA_frag:$T,equirect_vert:JT,equirect_frag:KT,linedashed_vert:jT,linedashed_frag:QT,meshbasic_vert:eA,meshbasic_frag:tA,meshlambert_vert:nA,meshlambert_frag:iA,meshmatcap_vert:sA,meshmatcap_frag:rA,meshnormal_vert:oA,meshnormal_frag:aA,meshphong_vert:cA,meshphong_frag:lA,meshphysical_vert:uA,meshphysical_frag:hA,meshtoon_vert:fA,meshtoon_frag:dA,points_vert:pA,points_frag:mA,shadow_vert:gA,shadow_frag:xA,sprite_vert:vA,sprite_frag:yA},ut={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Er={basic:{uniforms:ns([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:ns([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new at(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:ns([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:ns([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:ns([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new at(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:ns([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:ns([ut.points,ut.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:ns([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:ns([ut.common,ut.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:ns([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:ns([ut.sprite,ut.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:ns([ut.common,ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:ns([ut.lights,ut.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Er.physical={uniforms:ns([Er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Vd={r:0,b:0,g:0},Xa=new es,_A=new At;function MA(n,e,t,i,s,r,o){let a=new at(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,b=g(v);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let b=g(y);b&&(b.isCubeTexture||b.mapping===Vu)?(u===void 0&&(u=new Vt(new Ei(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Wa(Er.backgroundCube.uniforms),vertexShader:Er.backgroundCube.vertexShader,fragmentShader:Er.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Xa.copy(y.backgroundRotation),Xa.x*=-1,Xa.y*=-1,Xa.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xa.y*=-1,Xa.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_A.makeRotationFromEuler(Xa)),u.material.toneMapped=mn.getTransfer(b.colorSpace)!==Rn,(h!==b||f!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Vt(new bn(2,2),new ei({name:"BackgroundMaterial",uniforms:Wa(Er.background.uniforms),vertexShader:Er.background.vertexShader,fragmentShader:Er.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=mn.getTransfer(b.colorSpace)!==Rn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Vd,dg(n)),i.buffers.color.setClear(Vd.r,Vd.g,Vd.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:_}}function bA(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,C,I,U,k){let z=!1,O=h(U,I,C);r!==O&&(r=O,l(r.object)),z=d(M,U,I,k),z&&g(M,U,I,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(M,C,I,U),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,C,I){let U=I.wireframe===!0,k=i[M.id];k===void 0&&(k={},i[M.id]=k);let z=k[C.id];z===void 0&&(z={},k[C.id]=z);let O=z[U];return O===void 0&&(O=f(c()),z[U]=O),O}function f(M){let C=[],I=[],U=[];for(let k=0;k<t;k++)C[k]=0,I[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,C,I,U){let k=r.attributes,z=C.attributes,O=0,Q=I.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let be=k[Z],ie=z[Z];if(ie===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),be===void 0||be.attribute!==ie||ie&&be.data!==ie.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function g(M,C,I,U){let k={},z=C.attributes,O=0,Q=I.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let be=z[Z];be===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(be=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(be=M.instanceColor));let ie={};ie.attribute=be,be&&be.data&&(ie.data=be.data),k[Z]=ie,O++}r.attributes=k,r.attributesNum=O,r.index=U}function x(){let M=r.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){let I=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;I[M]=1,U[M]===0&&(n.enableVertexAttribArray(M),U[M]=1),k[M]!==C&&(n.vertexAttribDivisor(M,C),k[M]=C)}function _(){let M=r.newAttributes,C=r.enabledAttributes;for(let I=0,U=C.length;I<U;I++)C[I]!==M[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function v(M,C,I,U,k,z,O){O===!0?n.vertexAttribIPointer(M,C,I,k,z):n.vertexAttribPointer(M,C,I,U,k,z)}function y(M,C,I,U){x();let k=U.attributes,z=I.getAttributes(),O=C.defaultAttributeValues;for(let Q in z){let Z=z[Q];if(Z.location>=0){let fe=k[Q];if(fe===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),fe!==void 0){let be=fe.normalized,ie=fe.itemSize,de=e.get(fe);if(de===void 0)continue;let ee=de.buffer,ae=de.type,H=de.bytesPerElement,F=ae===n.INT||ae===n.UNSIGNED_INT||fe.gpuType===rd;if(fe.isInterleavedBufferAttribute){let V=fe.data,$=V.stride,ce=fe.offset;if(V.isInstancedInterleavedBuffer){for(let ge=0;ge<Z.locationSize;ge++)p(Z.location+ge,V.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ge=0;ge<Z.locationSize;ge++)m(Z.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ge=0;ge<Z.locationSize;ge++)v(Z.location+ge,ie/Z.locationSize,ae,be,$*H,(ce+ie/Z.locationSize*ge)*H,F)}else{if(fe.isInstancedBufferAttribute){for(let V=0;V<Z.locationSize;V++)p(Z.location+V,fe.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let V=0;V<Z.locationSize;V++)m(Z.location+V);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let V=0;V<Z.locationSize;V++)v(Z.location+V,ie/Z.locationSize,ae,be,ie*H,ie/Z.locationSize*V*H,F)}}else if(O!==void 0){let be=O[Q];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(Z.location,be);break;case 3:n.vertexAttrib3fv(Z.location,be);break;case 4:n.vertexAttrib4fv(Z.location,be);break;default:n.vertexAttrib1fv(Z.location,be)}}}}_()}function b(){E();for(let M in i){let C=i[M];for(let I in C){let U=C[I];for(let k in U)u(U[k].object),delete U[k];delete C[I]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let I in C){let U=C[I];for(let k in U)u(U[k].object),delete U[k];delete C[I]}delete i[M.id]}function S(M){for(let C in i){let I=i[C];if(I[M.id]===void 0)continue;let U=I[M.id];for(let k in U)u(U[k].object),delete U[k];delete I[M.id]}}function E(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function wA(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function SA(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==ts&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let E=S===Zo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==pr&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==mr&&!E)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:b,maxSamples:T}}function TA(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ji,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:i,v=_*4,y=p.clippingState||null;c.value=y,y=u(g,f,v,d);for(let b=0;b!==v;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function AA(n){let e=new WeakMap;function t(o,a){return a===nd?o.mapping=Oa:a===id&&(o.mapping=Ba),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===nd||a===id)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Pf(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var cl=4,B1=[.125,.215,.35,.446,.526,.582],Za=20,vg=new ka,V1=new at,yg=null,_g=0,Mg=0,bg=!1,Ya=(1+Math.sqrt(5))/2,al=1/Ya,H1=[new N(-Ya,al,0),new N(Ya,al,0),new N(-al,0,Ya),new N(al,0,Ya),new N(0,Ya,-al),new N(0,Ya,al),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],EA=new N,Wd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=EA}=r;yg=this._renderer.getRenderTarget(),_g=this._renderer.getActiveCubeFace(),Mg=this._renderer.getActiveMipmapLevel(),bg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yg,_g,Mg),this._renderer.xr.enabled=bg,e.scissorTest=!1,Hd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Oa||e.mapping===Ba?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yg=this._renderer.getRenderTarget(),_g=this._renderer.getActiveCubeFace(),Mg=this._renderer.getActiveMipmapLevel(),bg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Hi,minFilter:Hi,generateMipmaps:!1,type:Zo,format:ts,colorSpace:Ra,depthBuffer:!1},s=G1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=G1(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=CA(r)),this._blurMaterial=RA(r,e,t)}return s}_compileMaterial(e){let t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,vg)}_sceneToCubeUV(e,t,i,s,r){let c=new ti(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(V1),h.toneMapping=lo,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Ia({name:"PMREM.Background",side:fi,depthWrite:!1,depthTest:!1}),m=new Vt(new Ei,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(V1),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let b=this._cubeSize;Hd(s,y*b,v>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Oa||e.mapping===Ba;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=X1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=W1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Hd(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,vg)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=H1[(s-r-1)%H1.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Vt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Za-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Za;m>Za&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Za}`);let p=[],_=0;for(let S=0;S<Za;++S){let E=S/x,w=Math.exp(-E*E/2);p.push(w),S===0?_+=w:S<m&&(_+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let y=this._sizeLods[s],b=3*y*(s>v-cl?s-v+cl:0),T=4*(this._cubeSize-y);Hd(t,b,T,3*y,2*y),c.setRenderTarget(t),c.render(h,vg)}};function CA(n){let e=[],t=[],i=[],s=n,r=n-cl+1+B1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-cl?c=B1[o-n+cl-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,E=T>2?0:-1,w=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];_.set(w,x*g*T),v.set(f,m*g*T);let M=[T,T,T,T,T,T];y.set(M,p*g*T)}let b=new An;b.setAttribute("position",new qt(_,x)),b.setAttribute("uv",new qt(v,m)),b.setAttribute("faceIndex",new qt(y,p)),e.push(b),s>cl&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function G1(n,e,t){let i=new ys(n,e,t);return i.texture.mapping=Vu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hd(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function RA(n,e,t){let i=new Float32Array(Za),s=new N(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:Za,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:co,depthTest:!1,depthWrite:!1})}function W1(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:co,depthTest:!1,depthWrite:!1})}function X1(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:co,depthTest:!1,depthWrite:!1})}function Dg(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function IA(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===nd||c===id,u=c===Oa||c===Ba;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Wd(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Wd(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function PA(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Zc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function LA(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let b=_[v+0],T=_[v+1],S=_[v+2];f.push(b,T,T,S,S,b)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let b=v+0,T=v+1,S=v+2;f.push(b,T,T,S,S,b)}}else return;let m=new(fg(f)?gu:mu)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function DA(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function UA(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function NA(n,e,t){let i=new WeakMap,s=new Yt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let w=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*b*4*h),S=new pu(T,y,b,h);S.type=mr,S.needsUpdate=!0;let E=v*4;for(let M=0;M<h;M++){let C=m[M],I=p[M],U=_[M],k=y*b*4*M;for(let z=0;z<C.count;z++){let O=z*E;d===!0&&(s.fromBufferAttribute(C,z),T[k+O+0]=s.x,T[k+O+1]=s.y,T[k+O+2]=s.z,T[k+O+3]=0),g===!0&&(s.fromBufferAttribute(I,z),T[k+O+4]=s.x,T[k+O+5]=s.y,T[k+O+6]=s.z,T[k+O+7]=0),x===!0&&(s.fromBufferAttribute(U,z),T[k+O+8]=s.x,T[k+O+9]=s.y,T[k+O+10]=s.z,T[k+O+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:S,size:new qe(y,b)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function FA(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var uy=new On,q1=new La(1,1),hy=new pu,fy=new Rf,dy=new vu,Y1=[],Z1=[],$1=new Float32Array(16),J1=new Float32Array(9),K1=new Float32Array(4);function hl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Y1[s];if(r===void 0&&(r=new Float32Array(s),Y1[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ci(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ri(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xd(n,e){let t=Z1[e];t===void 0&&(t=new Int32Array(e),Z1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ci(t,e))return;n.uniform2fv(this.addr,e),Ri(t,e)}}function OA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ci(t,e))return;n.uniform3fv(this.addr,e),Ri(t,e)}}function BA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ci(t,e))return;n.uniform4fv(this.addr,e),Ri(t,e)}}function VA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ci(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ri(t,e)}else{if(Ci(t,i))return;K1.set(i),n.uniformMatrix2fv(this.addr,!1,K1),Ri(t,i)}}function HA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ci(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ri(t,e)}else{if(Ci(t,i))return;J1.set(i),n.uniformMatrix3fv(this.addr,!1,J1),Ri(t,i)}}function GA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ci(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ri(t,e)}else{if(Ci(t,i))return;$1.set(i),n.uniformMatrix4fv(this.addr,!1,$1),Ri(t,i)}}function WA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function XA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ci(t,e))return;n.uniform2iv(this.addr,e),Ri(t,e)}}function qA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ci(t,e))return;n.uniform3iv(this.addr,e),Ri(t,e)}}function YA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ci(t,e))return;n.uniform4iv(this.addr,e),Ri(t,e)}}function ZA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function $A(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ci(t,e))return;n.uniform2uiv(this.addr,e),Ri(t,e)}}function JA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ci(t,e))return;n.uniform3uiv(this.addr,e),Ri(t,e)}}function KA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ci(t,e))return;n.uniform4uiv(this.addr,e),Ri(t,e)}}function jA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(q1.compareFunction=lg,r=q1):r=uy,t.setTexture2D(e||r,s)}function QA(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fy,s)}function eE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||dy,s)}function tE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hy,s)}function nE(n){switch(n){case 5126:return zA;case 35664:return kA;case 35665:return OA;case 35666:return BA;case 35674:return VA;case 35675:return HA;case 35676:return GA;case 5124:case 35670:return WA;case 35667:case 35671:return XA;case 35668:case 35672:return qA;case 35669:case 35673:return YA;case 5125:return ZA;case 36294:return $A;case 36295:return JA;case 36296:return KA;case 35678:case 36198:case 36298:case 36306:case 35682:return jA;case 35679:case 36299:case 36307:return QA;case 35680:case 36300:case 36308:case 36293:return eE;case 36289:case 36303:case 36311:case 36292:return tE}}function iE(n,e){n.uniform1fv(this.addr,e)}function sE(n,e){let t=hl(e,this.size,2);n.uniform2fv(this.addr,t)}function rE(n,e){let t=hl(e,this.size,3);n.uniform3fv(this.addr,t)}function oE(n,e){let t=hl(e,this.size,4);n.uniform4fv(this.addr,t)}function aE(n,e){let t=hl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cE(n,e){let t=hl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lE(n,e){let t=hl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function uE(n,e){n.uniform1iv(this.addr,e)}function hE(n,e){n.uniform2iv(this.addr,e)}function fE(n,e){n.uniform3iv(this.addr,e)}function dE(n,e){n.uniform4iv(this.addr,e)}function pE(n,e){n.uniform1uiv(this.addr,e)}function mE(n,e){n.uniform2uiv(this.addr,e)}function gE(n,e){n.uniform3uiv(this.addr,e)}function xE(n,e){n.uniform4uiv(this.addr,e)}function vE(n,e,t){let i=this.cache,s=e.length,r=Xd(t,s);Ci(i,r)||(n.uniform1iv(this.addr,r),Ri(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||uy,r[o])}function yE(n,e,t){let i=this.cache,s=e.length,r=Xd(t,s);Ci(i,r)||(n.uniform1iv(this.addr,r),Ri(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fy,r[o])}function _E(n,e,t){let i=this.cache,s=e.length,r=Xd(t,s);Ci(i,r)||(n.uniform1iv(this.addr,r),Ri(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||dy,r[o])}function ME(n,e,t){let i=this.cache,s=e.length,r=Xd(t,s);Ci(i,r)||(n.uniform1iv(this.addr,r),Ri(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hy,r[o])}function bE(n){switch(n){case 5126:return iE;case 35664:return sE;case 35665:return rE;case 35666:return oE;case 35674:return aE;case 35675:return cE;case 35676:return lE;case 5124:case 35670:return uE;case 35667:case 35671:return hE;case 35668:case 35672:return fE;case 35669:case 35673:return dE;case 5125:return pE;case 36294:return mE;case 36295:return gE;case 36296:return xE;case 35678:case 36198:case 36298:case 36306:case 35682:return vE;case 35679:case 36299:case 36307:return yE;case 35680:case 36300:case 36308:case 36293:return _E;case 36289:case 36303:case 36311:case 36292:return ME}}var Sg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=nE(t.type)}},Tg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bE(t.type)}},Ag=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},wg=/(\w+)(\])?(\[|\.)?/g;function j1(n,e){n.seq.push(e),n.map[e.id]=e}function wE(n,e,t){let i=n.name,s=i.length;for(wg.lastIndex=0;;){let r=wg.exec(i),o=wg.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){j1(t,l===void 0?new Sg(a,n,e):new Tg(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Ag(a),j1(t,h)),t=h}}}var ll=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);wE(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Q1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var SE=37297,TE=0;function AE(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var ey=new Wt;function EE(n){mn._getMatrix(ey,mn.workingColorSpace,n);let e=`mat3( ${ey.elements.map(t=>t.toFixed(4))} )`;switch(mn.getTransfer(n)){case hu:return[e,"LinearTransferOETF"];case Rn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ty(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+AE(n.getShaderSource(e),a)}else return r}function CE(n,e){let t=EE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function RE(n,e){let t;switch(e){case d1:t="Linear";break;case p1:t="Reinhard";break;case m1:t="Cineon";break;case g1:t="ACESFilmic";break;case v1:t="AgX";break;case y1:t="Neutral";break;case x1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gd=new N;function IE(){mn.getLuminanceCoefficients(Gd);let n=Gd.x.toFixed(4),e=Gd.y.toFixed(4),t=Gd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qu).join(`
`)}function LE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function DE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function qu(n){return n!==""}function ny(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function iy(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var UE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eg(n){return n.replace(UE,FE)}var NE=new Map;function FE(n,e){let t=$t[e];if(t===void 0){let i=NE.get(e);if(i!==void 0)t=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Eg(t)}var zE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sy(n){return n.replace(zE,kE)}function kE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ry(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function OE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===qv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ar&&(e="SHADOWMAP_TYPE_VSM"),e}function BE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Oa:case Ba:e="ENVMAP_TYPE_CUBE";break;case Vu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function VE(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ba&&(e="ENVMAP_MODE_REFRACTION"),e}function HE(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qm:e="ENVMAP_BLENDING_MULTIPLY";break;case h1:e="ENVMAP_BLENDING_MIX";break;case f1:e="ENVMAP_BLENDING_ADD";break}return e}function GE(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function WE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=OE(t),l=BE(t),u=VE(t),h=HE(t),f=GE(t),d=PE(t),g=LE(r),x=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qu).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qu).join(`
`),p.length>0&&(p+=`
`)):(m=[ry(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qu).join(`
`),p=[ry(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==lo?"#define TONE_MAPPING":"",t.toneMapping!==lo?$t.tonemapping_pars_fragment:"",t.toneMapping!==lo?RE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,CE("linearToOutputTexel",t.outputColorSpace),IE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qu).join(`
`)),o=Eg(o),o=ny(o,t),o=iy(o,t),a=Eg(a),a=ny(a,t),a=iy(a,t),o=sy(o),a=sy(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ug?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ug?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+m+o,y=_+p+a,b=Q1(s,s.VERTEX_SHADER,v),T=Q1(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(T)||"",z=I.trim(),O=U.trim(),Q=k.trim(),Z=!0,fe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,T);else{let be=ty(s,b,"vertex"),ie=ty(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+be+`
`+ie)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||Q==="")&&(fe=!1);fe&&(C.diagnostics={runnable:Z,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(b),s.deleteShader(T),E=new ll(s,x),w=DE(s,x)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,SE)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=TE++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}var XE=0,Cg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rg(e),t.set(e,i)),i}},Rg=class{constructor(e){this.id=XE++,this.code=e,this.usedTimes=0}};function qE(n,e,t,i,s,r,o){let a=new Jc,c=new Cg,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,C,I,U){let k=I.fog,z=U.geometry,O=w.isMeshStandardMaterial?I.environment:null,Q=(w.isMeshStandardMaterial?t:e).get(w.envMap||O),Z=Q&&Q.mapping===Vu?Q.image.height:null,fe=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let be=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ie=be!==void 0?be.length:0,de=0;z.morphAttributes.position!==void 0&&(de=1),z.morphAttributes.normal!==void 0&&(de=2),z.morphAttributes.color!==void 0&&(de=3);let ee,ae,H,F;if(fe){let bt=Er[fe];ee=bt.vertexShader,ae=bt.fragmentShader}else ee=w.vertexShader,ae=w.fragmentShader,c.update(w),H=c.getVertexShaderID(w),F=c.getFragmentShaderID(w);let V=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),ce=U.isInstancedMesh===!0,ge=U.isBatchedMesh===!0,Ue=!!w.map,Qe=!!w.matcap,L=!!Q,_e=!!w.aoMap,we=!!w.lightMap,ve=!!w.bumpMap,Me=!!w.normalMap,xe=!!w.displacementMap,Ee=!!w.emissiveMap,Ne=!!w.metalnessMap,xt=!!w.roughnessMap,mt=w.anisotropy>0,P=w.clearcoat>0,R=w.dispersion>0,j=w.iridescence>0,re=w.sheen>0,Ae=w.transmission>0,le=mt&&!!w.anisotropyMap,it=P&&!!w.clearcoatMap,Xe=P&&!!w.clearcoatNormalMap,ht=P&&!!w.clearcoatRoughnessMap,tt=j&&!!w.iridescenceMap,Pe=j&&!!w.iridescenceThicknessMap,We=re&&!!w.sheenColorMap,rt=re&&!!w.sheenRoughnessMap,nt=!!w.specularMap,Je=!!w.specularColorMap,gt=!!w.specularIntensityMap,q=Ae&&!!w.transmissionMap,Ie=Ae&&!!w.thicknessMap,Be=!!w.gradientMap,Ye=!!w.alphaMap,Ve=w.alphaTest>0,ye=!!w.alphaHash,te=!!w.extensions,pe=lo;w.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(pe=n.toneMapping);let et={shaderID:fe,shaderType:w.type,shaderName:w.name,vertexShader:ee,fragmentShader:ae,defines:w.defines,customVertexShaderID:H,customFragmentShaderID:F,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ge,batchingColor:ge&&U._colorsTexture!==null,instancing:ce,instancingColor:ce&&U.instanceColor!==null,instancingMorph:ce&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ra,alphaToCoverage:!!w.alphaToCoverage,map:Ue,matcap:Qe,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:Z,aoMap:_e,lightMap:we,bumpMap:ve,normalMap:Me,displacementMap:f&&xe,emissiveMap:Ee,normalMapObjectSpace:Me&&w.normalMapType===w1,normalMapTangentSpace:Me&&w.normalMapType===cg,metalnessMap:Ne,roughnessMap:xt,anisotropy:mt,anisotropyMap:le,clearcoat:P,clearcoatMap:it,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ht,dispersion:R,iridescence:j,iridescenceMap:tt,iridescenceThicknessMap:Pe,sheen:re,sheenColorMap:We,sheenRoughnessMap:rt,specularMap:nt,specularColorMap:Je,specularIntensityMap:gt,transmission:Ae,transmissionMap:q,thicknessMap:Ie,gradientMap:Be,opaque:w.transparent===!1&&w.blending===Aa&&w.alphaToCoverage===!1,alphaMap:Ye,alphaTest:Ve,alphaHash:ye,combine:w.combine,mapUv:Ue&&x(w.map.channel),aoMapUv:_e&&x(w.aoMap.channel),lightMapUv:we&&x(w.lightMap.channel),bumpMapUv:ve&&x(w.bumpMap.channel),normalMapUv:Me&&x(w.normalMap.channel),displacementMapUv:xe&&x(w.displacementMap.channel),emissiveMapUv:Ee&&x(w.emissiveMap.channel),metalnessMapUv:Ne&&x(w.metalnessMap.channel),roughnessMapUv:xt&&x(w.roughnessMap.channel),anisotropyMapUv:le&&x(w.anisotropyMap.channel),clearcoatMapUv:it&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:rt&&x(w.sheenRoughnessMap.channel),specularMapUv:nt&&x(w.specularMap.channel),specularColorMapUv:Je&&x(w.specularColorMap.channel),specularIntensityMapUv:gt&&x(w.specularIntensityMap.channel),transmissionMapUv:q&&x(w.transmissionMap.channel),thicknessMapUv:Ie&&x(w.thicknessMap.channel),alphaMapUv:Ye&&x(w.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Me||mt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Ue||Ye),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:$,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:de,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ue&&w.map.isVideoTexture===!0&&mn.getTransfer(w.map.colorSpace)===Rn,decodeVideoTextureEmissive:Ee&&w.emissiveMap.isVideoTexture===!0&&mn.getTransfer(w.emissiveMap.colorSpace)===Rn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===hn,flipSided:w.side===fi,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:te&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&w.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)M.push(C),M.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(_(M,w),v(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=g[w.type],C;if(M){let I=Er[M];C=Bd.clone(I.uniforms)}else C=w.uniforms;return C}function b(w,M){let C;for(let I=0,U=u.length;I<U;I++){let k=u[I];if(k.cacheKey===M){C=k,++C.usedTimes;break}}return C===void 0&&(C=new WE(n,M,w,r),u.push(C)),C}function T(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function S(w){c.remove(w)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:T,releaseShaderCache:S,programs:u,dispose:E}}function YE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ZE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function oy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ay(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,g,x,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||ZE),i.length>1&&i.sort(f||oy),s.length>1&&s.sort(f||oy)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function $E(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ay,n.set(i,[o])):s>=r.length?(o=new ay,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function JE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new at};break;case"SpotLight":t={position:new N,direction:new N,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function KE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var jE=0;function QE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function e3(n){let e=new JE,t=KE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let s=new N,r=new At,o=new At;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,v=0,y=0,b=0,T=0,S=0;l.sort(QE);for(let w=0,M=l.length;w<M;w++){let C=l[w],I=C.color,U=C.intensity,k=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=I.r*U,h+=I.g*U,f+=I.b*U;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],U);S++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,Z=t.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=z,i.directionalShadowMatrix[d]=C.shadow.matrix,_++}i.directional[d]=O,d++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(I).multiplyScalar(U),O.distance=k,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[x]=O;let Q=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,Q.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[x]=Q.matrix,C.castShadow){let Z=t.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=z,y++}x++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(I).multiplyScalar(U),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=O,m++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let Q=C.shadow,Z=t.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=O,g++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(U),O.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[p]=O,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==v||E.numSpotShadows!==y||E.numSpotMaps!==b||E.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=S,E.directionalLength=d,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=v,E.numSpotShadows=y,E.numSpotMaps=b,E.numLightProbes=S,i.version=jE++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function cy(n){let e=new e3(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function t3(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cy(n),e.set(s,[a])):r>=o.length?(a=new cy(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var n3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function s3(n,e,t){let i=new Qc,s=new qe,r=new qe,o=new Yt,a=new Bf({depthPacking:b1}),c=new Vf,l={},u=t.maxTextureSize,h={[vs]:fi,[fi]:vs,[hn]:hn},f=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:n3,fragmentShader:i3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new An;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Vt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let p=this.type;this.render=function(T,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(co),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==Ar&&this.type===Ar,k=p===Ar&&this.type!==Ar;for(let z=0,O=T.length;z<O;z++){let Q=T[z],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let fe=Z.getFrameExtents();if(s.multiply(fe),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/fe.x),s.x=r.x*fe.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/fe.y),s.y=r.y*fe.y,Z.mapSize.y=r.y)),Z.map===null||U===!0||k===!0){let ie=this.type!==Ar?{minFilter:Qi,magFilter:Qi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new ys(s.x,s.y,ie),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let be=Z.getViewportCount();for(let ie=0;ie<be;ie++){let de=Z.getViewport(ie);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),I.viewport(o),Z.updateMatrices(Q,ie),i=Z.getFrustum(),y(S,E,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===Ar&&_(Z,E),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,C)};function _(T,S){let E=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ys(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(S,null,E,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(S,null,E,d,x,null)}function v(T,S,E,w){let M=null,C=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=E.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let I=M.uuid,U=S.uuid,k=l[I];k===void 0&&(k={},l[I]=k);let z=k[U];z===void 0&&(z=M.clone(),k[U]=z,S.addEventListener("dispose",b)),M=z}if(M.visible=S.visible,M.wireframe=S.wireframe,w===Ar?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:h[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=n.properties.get(M);I.light=E}return M}function y(T,S,E,w,M){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ar)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let U=e.update(T),k=T.material;if(Array.isArray(k)){let z=U.groups;for(let O=0,Q=z.length;O<Q;O++){let Z=z[O],fe=k[Z.materialIndex];if(fe&&fe.visible){let be=v(T,fe,w,M);T.onBeforeShadow(n,T,S,E,U,be,Z),n.renderBufferDirect(E,null,U,be,T,Z),T.onAfterShadow(n,T,S,E,U,be,Z)}}}else if(k.visible){let z=v(T,k,w,M);T.onBeforeShadow(n,T,S,E,U,z,null),n.renderBufferDirect(E,null,U,z,T,null),T.onAfterShadow(n,T,S,E,U,z,null)}}let I=T.children;for(let U=0,k=I.length;U<k;U++)y(I[U],S,E,w,M)}function b(T){T.target.removeEventListener("dispose",b);for(let E in l){let w=l[E],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var r3={[$f]:Jf,[Kf]:ed,[jf]:td,[Ea]:Qf,[Jf]:$f,[ed]:Kf,[td]:jf,[Qf]:Ea};function o3(n,e){function t(){let q=!1,Ie=new Yt,Be=null,Ye=new Yt(0,0,0,0);return{setMask:function(Ve){Be!==Ve&&!q&&(n.colorMask(Ve,Ve,Ve,Ve),Be=Ve)},setLocked:function(Ve){q=Ve},setClear:function(Ve,ye,te,pe,et){et===!0&&(Ve*=pe,ye*=pe,te*=pe),Ie.set(Ve,ye,te,pe),Ye.equals(Ie)===!1&&(n.clearColor(Ve,ye,te,pe),Ye.copy(Ie))},reset:function(){q=!1,Be=null,Ye.set(-1,0,0,0)}}}function i(){let q=!1,Ie=!1,Be=null,Ye=null,Ve=null;return{setReversed:function(ye){if(Ie!==ye){let te=e.get("EXT_clip_control");ye?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Ie=ye;let pe=Ve;Ve=null,this.setClear(pe)}},getReversed:function(){return Ie},setTest:function(ye){ye?V(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(ye){Be!==ye&&!q&&(n.depthMask(ye),Be=ye)},setFunc:function(ye){if(Ie&&(ye=r3[ye]),Ye!==ye){switch(ye){case $f:n.depthFunc(n.NEVER);break;case Jf:n.depthFunc(n.ALWAYS);break;case Kf:n.depthFunc(n.LESS);break;case Ea:n.depthFunc(n.LEQUAL);break;case jf:n.depthFunc(n.EQUAL);break;case Qf:n.depthFunc(n.GEQUAL);break;case ed:n.depthFunc(n.GREATER);break;case td:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ye=ye}},setLocked:function(ye){q=ye},setClear:function(ye){Ve!==ye&&(Ie&&(ye=1-ye),n.clearDepth(ye),Ve=ye)},reset:function(){q=!1,Be=null,Ye=null,Ve=null,Ie=!1}}}function s(){let q=!1,Ie=null,Be=null,Ye=null,Ve=null,ye=null,te=null,pe=null,et=null;return{setTest:function(bt){q||(bt?V(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(bt){Ie!==bt&&!q&&(n.stencilMask(bt),Ie=bt)},setFunc:function(bt,Nt,Ot){(Be!==bt||Ye!==Nt||Ve!==Ot)&&(n.stencilFunc(bt,Nt,Ot),Be=bt,Ye=Nt,Ve=Ot)},setOp:function(bt,Nt,Ot){(ye!==bt||te!==Nt||pe!==Ot)&&(n.stencilOp(bt,Nt,Ot),ye=bt,te=Nt,pe=Ot)},setLocked:function(bt){q=bt},setClear:function(bt){et!==bt&&(n.clearStencil(bt),et=bt)},reset:function(){q=!1,Ie=null,Be=null,Ye=null,Ve=null,ye=null,te=null,pe=null,et=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,b=null,T=null,S=new at(0,0,0),E=0,w=!1,M=null,C=null,I=null,U=null,k=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Q=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),O=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),O=Q>=2);let fe=null,be={},ie=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),ee=new Yt().fromArray(ie),ae=new Yt().fromArray(de);function H(q,Ie,Be,Ye){let Ve=new Uint8Array(4),ye=n.createTexture();n.bindTexture(q,ye),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<Be;te++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(Ie,0,n.RGBA,1,1,Ye,0,n.RGBA,n.UNSIGNED_BYTE,Ve):n.texImage2D(Ie+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ve);return ye}let F={};F[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(n.DEPTH_TEST),o.setFunc(Ea),ve(!1),Me($m),V(n.CULL_FACE),_e(co);function V(q){u[q]!==!0&&(n.enable(q),u[q]=!0)}function $(q){u[q]!==!1&&(n.disable(q),u[q]=!1)}function ce(q,Ie){return h[q]!==Ie?(n.bindFramebuffer(q,Ie),h[q]=Ie,q===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ie),q===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ie),!0):!1}function ge(q,Ie){let Be=d,Ye=!1;if(q){Be=f.get(Ie),Be===void 0&&(Be=[],f.set(Ie,Be));let Ve=q.textures;if(Be.length!==Ve.length||Be[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,te=Ve.length;ye<te;ye++)Be[ye]=n.COLOR_ATTACHMENT0+ye;Be.length=Ve.length,Ye=!0}}else Be[0]!==n.BACK&&(Be[0]=n.BACK,Ye=!0);Ye&&n.drawBuffers(Be)}function Ue(q){return g!==q?(n.useProgram(q),g=q,!0):!1}let Qe={[Ho]:n.FUNC_ADD,[Zv]:n.FUNC_SUBTRACT,[$v]:n.FUNC_REVERSE_SUBTRACT};Qe[Jv]=n.MIN,Qe[Kv]=n.MAX;let L={[jv]:n.ZERO,[Qv]:n.ONE,[e1]:n.SRC_COLOR,[Af]:n.SRC_ALPHA,[o1]:n.SRC_ALPHA_SATURATE,[s1]:n.DST_COLOR,[n1]:n.DST_ALPHA,[t1]:n.ONE_MINUS_SRC_COLOR,[Ef]:n.ONE_MINUS_SRC_ALPHA,[r1]:n.ONE_MINUS_DST_COLOR,[i1]:n.ONE_MINUS_DST_ALPHA,[a1]:n.CONSTANT_COLOR,[c1]:n.ONE_MINUS_CONSTANT_COLOR,[l1]:n.CONSTANT_ALPHA,[u1]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(q,Ie,Be,Ye,Ve,ye,te,pe,et,bt){if(q===co){x===!0&&($(n.BLEND),x=!1);return}if(x===!1&&(V(n.BLEND),x=!0),q!==Yv){if(q!==m||bt!==w){if((p!==Ho||y!==Ho)&&(n.blendEquation(n.FUNC_ADD),p=Ho,y=Ho),bt)switch(q){case Aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jm:n.blendFunc(n.ONE,n.ONE);break;case Km:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Km:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jm:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}_=null,v=null,b=null,T=null,S.set(0,0,0),E=0,m=q,w=bt}return}Ve=Ve||Ie,ye=ye||Be,te=te||Ye,(Ie!==p||Ve!==y)&&(n.blendEquationSeparate(Qe[Ie],Qe[Ve]),p=Ie,y=Ve),(Be!==_||Ye!==v||ye!==b||te!==T)&&(n.blendFuncSeparate(L[Be],L[Ye],L[ye],L[te]),_=Be,v=Ye,b=ye,T=te),(pe.equals(S)===!1||et!==E)&&(n.blendColor(pe.r,pe.g,pe.b,et),S.copy(pe),E=et),m=q,w=!1}function we(q,Ie){q.side===hn?$(n.CULL_FACE):V(n.CULL_FACE);let Be=q.side===fi;Ie&&(Be=!Be),ve(Be),q.blending===Aa&&q.transparent===!1?_e(co):_e(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ye=q.stencilWrite;a.setTest(Ye),Ye&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ee(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(q){M!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),M=q)}function Me(q){q!==Wv?(V(n.CULL_FACE),q!==C&&(q===$m?n.cullFace(n.BACK):q===Xv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),C=q}function xe(q){q!==I&&(O&&n.lineWidth(q),I=q)}function Ee(q,Ie,Be){q?(V(n.POLYGON_OFFSET_FILL),(U!==Ie||k!==Be)&&(n.polygonOffset(Ie,Be),U=Ie,k=Be)):$(n.POLYGON_OFFSET_FILL)}function Ne(q){q?V(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function xt(q){q===void 0&&(q=n.TEXTURE0+z-1),fe!==q&&(n.activeTexture(q),fe=q)}function mt(q,Ie,Be){Be===void 0&&(fe===null?Be=n.TEXTURE0+z-1:Be=fe);let Ye=be[Be];Ye===void 0&&(Ye={type:void 0,texture:void 0},be[Be]=Ye),(Ye.type!==q||Ye.texture!==Ie)&&(fe!==Be&&(n.activeTexture(Be),fe=Be),n.bindTexture(q,Ie||F[q]),Ye.type=q,Ye.texture=Ie)}function P(){let q=be[fe];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function re(){try{n.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function it(){try{n.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Xe(){try{n.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ht(){try{n.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function tt(){try{n.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pe(){try{n.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function We(q){ee.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),ee.copy(q))}function rt(q){ae.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),ae.copy(q))}function nt(q,Ie){let Be=l.get(Ie);Be===void 0&&(Be=new WeakMap,l.set(Ie,Be));let Ye=Be.get(q);Ye===void 0&&(Ye=n.getUniformBlockIndex(Ie,q.name),Be.set(q,Ye))}function Je(q,Ie){let Ye=l.get(Ie).get(q);c.get(Ie)!==Ye&&(n.uniformBlockBinding(Ie,Ye,q.__bindingPointIndex),c.set(Ie,Ye))}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},fe=null,be={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,b=null,T=null,S=new at(0,0,0),E=0,w=!1,M=null,C=null,I=null,U=null,k=null,ee.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:$,bindFramebuffer:ce,drawBuffers:ge,useProgram:Ue,setBlending:_e,setMaterial:we,setFlipSided:ve,setCullFace:Me,setLineWidth:xe,setPolygonOffset:Ee,setScissorTest:Ne,activeTexture:xt,bindTexture:mt,unbindTexture:P,compressedTexImage2D:R,compressedTexImage3D:j,texImage2D:tt,texImage3D:Pe,updateUBOMapping:nt,uniformBlockBinding:Je,texStorage2D:Xe,texStorage3D:ht,texSubImage2D:re,texSubImage3D:Ae,compressedTexSubImage2D:le,compressedTexSubImage3D:it,scissor:We,viewport:rt,reset:gt}}function a3(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,R){return d?new OffscreenCanvas(P,R):du("canvas")}function x(P,R,j){let re=1,Ae=mt(P);if((Ae.width>j||Ae.height>j)&&(re=j/Math.max(Ae.width,Ae.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let le=Math.floor(re*Ae.width),it=Math.floor(re*Ae.height);h===void 0&&(h=g(le,it));let Xe=R?g(le,it):h;return Xe.width=le,Xe.height=it,Xe.getContext("2d").drawImage(P,0,0,le,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ae.width+"x"+Ae.height+") to ("+le+"x"+it+")."),Xe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ae.width+"x"+Ae.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,R,j,re,Ae=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let le=R;if(R===n.RED&&(j===n.FLOAT&&(le=n.R32F),j===n.HALF_FLOAT&&(le=n.R16F),j===n.UNSIGNED_BYTE&&(le=n.R8)),R===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.R8UI),j===n.UNSIGNED_SHORT&&(le=n.R16UI),j===n.UNSIGNED_INT&&(le=n.R32UI),j===n.BYTE&&(le=n.R8I),j===n.SHORT&&(le=n.R16I),j===n.INT&&(le=n.R32I)),R===n.RG&&(j===n.FLOAT&&(le=n.RG32F),j===n.HALF_FLOAT&&(le=n.RG16F),j===n.UNSIGNED_BYTE&&(le=n.RG8)),R===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.RG8UI),j===n.UNSIGNED_SHORT&&(le=n.RG16UI),j===n.UNSIGNED_INT&&(le=n.RG32UI),j===n.BYTE&&(le=n.RG8I),j===n.SHORT&&(le=n.RG16I),j===n.INT&&(le=n.RG32I)),R===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.RGB8UI),j===n.UNSIGNED_SHORT&&(le=n.RGB16UI),j===n.UNSIGNED_INT&&(le=n.RGB32UI),j===n.BYTE&&(le=n.RGB8I),j===n.SHORT&&(le=n.RGB16I),j===n.INT&&(le=n.RGB32I)),R===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),j===n.UNSIGNED_INT&&(le=n.RGBA32UI),j===n.BYTE&&(le=n.RGBA8I),j===n.SHORT&&(le=n.RGBA16I),j===n.INT&&(le=n.RGBA32I)),R===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),R===n.RGBA){let it=Ae?hu:mn.getTransfer(re);j===n.FLOAT&&(le=n.RGBA32F),j===n.HALF_FLOAT&&(le=n.RGBA16F),j===n.UNSIGNED_BYTE&&(le=it===Rn?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(P,R){let j;return P?R===null||R===Yo||R===rl?j=n.DEPTH24_STENCIL8:R===mr?j=n.DEPTH32F_STENCIL8:R===sl&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Yo||R===rl?j=n.DEPTH_COMPONENT24:R===mr?j=n.DEPTH_COMPONENT32F:R===sl&&(j=n.DEPTH_COMPONENT16),j}function b(P,R){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qi&&P.minFilter!==Hi?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function T(P){let R=P.target;R.removeEventListener("dispose",T),E(R),R.isVideoTexture&&u.delete(R)}function S(P){let R=P.target;R.removeEventListener("dispose",S),M(R)}function E(P){let R=i.get(P);if(R.__webglInit===void 0)return;let j=P.source,re=f.get(j);if(re){let Ae=re[R.__cacheKey];Ae.usedTimes--,Ae.usedTimes===0&&w(P),Object.keys(re).length===0&&f.delete(j)}i.remove(P)}function w(P){let R=i.get(P);n.deleteTexture(R.__webglTexture);let j=P.source,re=f.get(j);delete re[R.__cacheKey],o.memory.textures--}function M(P){let R=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(R.__webglFramebuffer[re]))for(let Ae=0;Ae<R.__webglFramebuffer[re].length;Ae++)n.deleteFramebuffer(R.__webglFramebuffer[re][Ae]);else n.deleteFramebuffer(R.__webglFramebuffer[re]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[re])}else{if(Array.isArray(R.__webglFramebuffer))for(let re=0;re<R.__webglFramebuffer.length;re++)n.deleteFramebuffer(R.__webglFramebuffer[re]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let re=0;re<R.__webglColorRenderbuffer.length;re++)R.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[re]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let j=P.textures;for(let re=0,Ae=j.length;re<Ae;re++){let le=i.get(j[re]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(j[re])}i.remove(P)}let C=0;function I(){C=0}function U(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function k(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function z(P,R){let j=i.get(P);if(P.isVideoTexture&&Ne(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let re=P.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(j,P,R);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+R)}function O(P,R){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){F(j,P,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+R)}function Q(P,R){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){F(j,P,R);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+R)}function Z(P,R){let j=i.get(P);if(P.version>0&&j.__version!==P.version){V(j,P,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+R)}let fe={[fr]:n.REPEAT,[Tr]:n.CLAMP_TO_EDGE,[Go]:n.MIRRORED_REPEAT},be={[Qi]:n.NEAREST,[sd]:n.NEAREST_MIPMAP_NEAREST,[Va]:n.NEAREST_MIPMAP_LINEAR,[Hi]:n.LINEAR,[il]:n.LINEAR_MIPMAP_NEAREST,[Ks]:n.LINEAR_MIPMAP_LINEAR},ie={[S1]:n.NEVER,[I1]:n.ALWAYS,[T1]:n.LESS,[lg]:n.LEQUAL,[A1]:n.EQUAL,[R1]:n.GEQUAL,[E1]:n.GREATER,[C1]:n.NOTEQUAL};function de(P,R){if(R.type===mr&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Hi||R.magFilter===il||R.magFilter===Va||R.magFilter===Ks||R.minFilter===Hi||R.minFilter===il||R.minFilter===Va||R.minFilter===Ks)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,fe[R.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,fe[R.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,fe[R.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,be[R.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,be[R.minFilter]),R.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ie[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Qi||R.minFilter!==Va&&R.minFilter!==Ks||R.type===mr&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ee(P,R){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",T));let re=R.source,Ae=f.get(re);Ae===void 0&&(Ae={},f.set(re,Ae));let le=k(R);if(le!==P.__cacheKey){Ae[le]===void 0&&(Ae[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),Ae[le].usedTimes++;let it=Ae[P.__cacheKey];it!==void 0&&(Ae[P.__cacheKey].usedTimes--,it.usedTimes===0&&w(R)),P.__cacheKey=le,P.__webglTexture=Ae[le].texture}return j}function ae(P,R,j){return Math.floor(Math.floor(P/j)/R)}function H(P,R,j,re){let le=P.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,j,re,R.data);else{le.sort((Pe,We)=>Pe.start-We.start);let it=0;for(let Pe=1;Pe<le.length;Pe++){let We=le[it],rt=le[Pe],nt=We.start+We.count,Je=ae(rt.start,R.width,4),gt=ae(We.start,R.width,4);rt.start<=nt+1&&Je===gt&&ae(rt.start+rt.count-1,R.width,4)===Je?We.count=Math.max(We.count,rt.start+rt.count-We.start):(++it,le[it]=rt)}le.length=it+1;let Xe=n.getParameter(n.UNPACK_ROW_LENGTH),ht=n.getParameter(n.UNPACK_SKIP_PIXELS),tt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Pe=0,We=le.length;Pe<We;Pe++){let rt=le[Pe],nt=Math.floor(rt.start/4),Je=Math.ceil(rt.count/4),gt=nt%R.width,q=Math.floor(nt/R.width),Ie=Je,Be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,q),t.texSubImage2D(n.TEXTURE_2D,0,gt,q,Ie,Be,j,re,R.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Xe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,tt)}}function F(P,R,j){let re=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(re=n.TEXTURE_3D);let Ae=ee(P,R),le=R.source;t.bindTexture(re,P.__webglTexture,n.TEXTURE0+j);let it=i.get(le);if(le.version!==it.__version||Ae===!0){t.activeTexture(n.TEXTURE0+j);let Xe=mn.getPrimaries(mn.workingColorSpace),ht=R.colorSpace===Ns?null:mn.getPrimaries(R.colorSpace),tt=R.colorSpace===Ns||Xe===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Pe=x(R.image,!1,s.maxTextureSize);Pe=xt(R,Pe);let We=r.convert(R.format,R.colorSpace),rt=r.convert(R.type),nt=v(R.internalFormat,We,rt,R.colorSpace,R.isVideoTexture);de(re,R);let Je,gt=R.mipmaps,q=R.isVideoTexture!==!0,Ie=it.__version===void 0||Ae===!0,Be=le.dataReady,Ye=b(R,Pe);if(R.isDepthTexture)nt=y(R.format===ol,R.type),Ie&&(q?t.texStorage2D(n.TEXTURE_2D,1,nt,Pe.width,Pe.height):t.texImage2D(n.TEXTURE_2D,0,nt,Pe.width,Pe.height,0,We,rt,null));else if(R.isDataTexture)if(gt.length>0){q&&Ie&&t.texStorage2D(n.TEXTURE_2D,Ye,nt,gt[0].width,gt[0].height);for(let Ve=0,ye=gt.length;Ve<ye;Ve++)Je=gt[Ve],q?Be&&t.texSubImage2D(n.TEXTURE_2D,Ve,0,0,Je.width,Je.height,We,rt,Je.data):t.texImage2D(n.TEXTURE_2D,Ve,nt,Je.width,Je.height,0,We,rt,Je.data);R.generateMipmaps=!1}else q?(Ie&&t.texStorage2D(n.TEXTURE_2D,Ye,nt,Pe.width,Pe.height),Be&&H(R,Pe,We,rt)):t.texImage2D(n.TEXTURE_2D,0,nt,Pe.width,Pe.height,0,We,rt,Pe.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){q&&Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,nt,gt[0].width,gt[0].height,Pe.depth);for(let Ve=0,ye=gt.length;Ve<ye;Ve++)if(Je=gt[Ve],R.format!==ts)if(We!==null)if(q){if(Be)if(R.layerUpdates.size>0){let te=xg(Je.width,Je.height,R.format,R.type);for(let pe of R.layerUpdates){let et=Je.data.subarray(pe*te/Je.data.BYTES_PER_ELEMENT,(pe+1)*te/Je.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ve,0,0,pe,Je.width,Je.height,1,We,et)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ve,0,0,0,Je.width,Je.height,Pe.depth,We,Je.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ve,nt,Je.width,Je.height,Pe.depth,0,Je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ve,0,0,0,Je.width,Je.height,Pe.depth,We,rt,Je.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ve,nt,Je.width,Je.height,Pe.depth,0,We,rt,Je.data)}else{q&&Ie&&t.texStorage2D(n.TEXTURE_2D,Ye,nt,gt[0].width,gt[0].height);for(let Ve=0,ye=gt.length;Ve<ye;Ve++)Je=gt[Ve],R.format!==ts?We!==null?q?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ve,0,0,Je.width,Je.height,We,Je.data):t.compressedTexImage2D(n.TEXTURE_2D,Ve,nt,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Be&&t.texSubImage2D(n.TEXTURE_2D,Ve,0,0,Je.width,Je.height,We,rt,Je.data):t.texImage2D(n.TEXTURE_2D,Ve,nt,Je.width,Je.height,0,We,rt,Je.data)}else if(R.isDataArrayTexture)if(q){if(Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,nt,Pe.width,Pe.height,Pe.depth),Be)if(R.layerUpdates.size>0){let Ve=xg(Pe.width,Pe.height,R.format,R.type);for(let ye of R.layerUpdates){let te=Pe.data.subarray(ye*Ve/Pe.data.BYTES_PER_ELEMENT,(ye+1)*Ve/Pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,Pe.width,Pe.height,1,We,rt,te)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Pe.width,Pe.height,Pe.depth,We,rt,Pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,nt,Pe.width,Pe.height,Pe.depth,0,We,rt,Pe.data);else if(R.isData3DTexture)q?(Ie&&t.texStorage3D(n.TEXTURE_3D,Ye,nt,Pe.width,Pe.height,Pe.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Pe.width,Pe.height,Pe.depth,We,rt,Pe.data)):t.texImage3D(n.TEXTURE_3D,0,nt,Pe.width,Pe.height,Pe.depth,0,We,rt,Pe.data);else if(R.isFramebufferTexture){if(Ie)if(q)t.texStorage2D(n.TEXTURE_2D,Ye,nt,Pe.width,Pe.height);else{let Ve=Pe.width,ye=Pe.height;for(let te=0;te<Ye;te++)t.texImage2D(n.TEXTURE_2D,te,nt,Ve,ye,0,We,rt,null),Ve>>=1,ye>>=1}}else if(gt.length>0){if(q&&Ie){let Ve=mt(gt[0]);t.texStorage2D(n.TEXTURE_2D,Ye,nt,Ve.width,Ve.height)}for(let Ve=0,ye=gt.length;Ve<ye;Ve++)Je=gt[Ve],q?Be&&t.texSubImage2D(n.TEXTURE_2D,Ve,0,0,We,rt,Je):t.texImage2D(n.TEXTURE_2D,Ve,nt,We,rt,Je);R.generateMipmaps=!1}else if(q){if(Ie){let Ve=mt(Pe);t.texStorage2D(n.TEXTURE_2D,Ye,nt,Ve.width,Ve.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,We,rt,Pe)}else t.texImage2D(n.TEXTURE_2D,0,nt,We,rt,Pe);m(R)&&p(re),it.__version=le.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function V(P,R,j){if(R.image.length!==6)return;let re=ee(P,R),Ae=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+j);let le=i.get(Ae);if(Ae.version!==le.__version||re===!0){t.activeTexture(n.TEXTURE0+j);let it=mn.getPrimaries(mn.workingColorSpace),Xe=R.colorSpace===Ns?null:mn.getPrimaries(R.colorSpace),ht=R.colorSpace===Ns||it===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let tt=R.isCompressedTexture||R.image[0].isCompressedTexture,Pe=R.image[0]&&R.image[0].isDataTexture,We=[];for(let ye=0;ye<6;ye++)!tt&&!Pe?We[ye]=x(R.image[ye],!0,s.maxCubemapSize):We[ye]=Pe?R.image[ye].image:R.image[ye],We[ye]=xt(R,We[ye]);let rt=We[0],nt=r.convert(R.format,R.colorSpace),Je=r.convert(R.type),gt=v(R.internalFormat,nt,Je,R.colorSpace),q=R.isVideoTexture!==!0,Ie=le.__version===void 0||re===!0,Be=Ae.dataReady,Ye=b(R,rt);de(n.TEXTURE_CUBE_MAP,R);let Ve;if(tt){q&&Ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,gt,rt.width,rt.height);for(let ye=0;ye<6;ye++){Ve=We[ye].mipmaps;for(let te=0;te<Ve.length;te++){let pe=Ve[te];R.format!==ts?nt!==null?q?Be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te,0,0,pe.width,pe.height,nt,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te,gt,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te,0,0,pe.width,pe.height,nt,Je,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te,gt,pe.width,pe.height,0,nt,Je,pe.data)}}}else{if(Ve=R.mipmaps,q&&Ie){Ve.length>0&&Ye++;let ye=mt(We[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,gt,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Pe){q?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,We[ye].width,We[ye].height,nt,Je,We[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,gt,We[ye].width,We[ye].height,0,nt,Je,We[ye].data);for(let te=0;te<Ve.length;te++){let et=Ve[te].image[ye].image;q?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te+1,0,0,et.width,et.height,nt,Je,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te+1,gt,et.width,et.height,0,nt,Je,et.data)}}else{q?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,nt,Je,We[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,gt,nt,Je,We[ye]);for(let te=0;te<Ve.length;te++){let pe=Ve[te];q?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te+1,0,0,nt,Je,pe.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te+1,gt,nt,Je,pe.image[ye])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),le.__version=Ae.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function $(P,R,j,re,Ae,le){let it=r.convert(j.format,j.colorSpace),Xe=r.convert(j.type),ht=v(j.internalFormat,it,Xe,j.colorSpace),tt=i.get(R),Pe=i.get(j);if(Pe.__renderTarget=R,!tt.__hasExternalTextures){let We=Math.max(1,R.width>>le),rt=Math.max(1,R.height>>le);Ae===n.TEXTURE_3D||Ae===n.TEXTURE_2D_ARRAY?t.texImage3D(Ae,le,ht,We,rt,R.depth,0,it,Xe,null):t.texImage2D(Ae,le,ht,We,rt,0,it,Xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ee(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Ae,Pe.__webglTexture,0,xe(R)):(Ae===n.TEXTURE_2D||Ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,Ae,Pe.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(P,R,j){if(n.bindRenderbuffer(n.RENDERBUFFER,P),R.depthBuffer){let re=R.depthTexture,Ae=re&&re.isDepthTexture?re.type:null,le=y(R.stencilBuffer,Ae),it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xe=xe(R);Ee(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe,le,R.width,R.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,le,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,le,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,P)}else{let re=R.textures;for(let Ae=0;Ae<re.length;Ae++){let le=re[Ae],it=r.convert(le.format,le.colorSpace),Xe=r.convert(le.type),ht=v(le.internalFormat,it,Xe,le.colorSpace),tt=xe(R);j&&Ee(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,ht,R.width,R.height):Ee(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,ht,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ht,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(R.depthTexture);re.__renderTarget=R,(!re.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),z(R.depthTexture,0);let Ae=re.__webglTexture,le=xe(R);if(R.depthTexture.format===Xc)Ee(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ae,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ae,0);else if(R.depthTexture.format===ol)Ee(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ae,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ae,0);else throw new Error("Unknown depthTexture format")}function Ue(P){let R=i.get(P),j=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),re){let Ae=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,re.removeEventListener("dispose",Ae)};re.addEventListener("dispose",Ae),R.__depthDisposeCallback=Ae}R.__boundDepthTexture=re}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let re=P.texture.mipmaps;re&&re.length>0?ge(R.__webglFramebuffer[0],P):ge(R.__webglFramebuffer,P)}else if(j){R.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[re]),R.__webglDepthbuffer[re]===void 0)R.__webglDepthbuffer[re]=n.createRenderbuffer(),ce(R.__webglDepthbuffer[re],P,!1);else{let Ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=R.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,le)}}else{let re=P.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ce(R.__webglDepthbuffer,P,!1);else{let Ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,le)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(P,R,j){let re=i.get(P);R!==void 0&&$(re.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Ue(P)}function L(P){let R=P.texture,j=i.get(P),re=i.get(R);P.addEventListener("dispose",S);let Ae=P.textures,le=P.isWebGLCubeRenderTarget===!0,it=Ae.length>1;if(it||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=R.version,o.memory.textures++),le){j.__webglFramebuffer=[];for(let Xe=0;Xe<6;Xe++)if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer[Xe]=[];for(let ht=0;ht<R.mipmaps.length;ht++)j.__webglFramebuffer[Xe][ht]=n.createFramebuffer()}else j.__webglFramebuffer[Xe]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer=[];for(let Xe=0;Xe<R.mipmaps.length;Xe++)j.__webglFramebuffer[Xe]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(it)for(let Xe=0,ht=Ae.length;Xe<ht;Xe++){let tt=i.get(Ae[Xe]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ee(P)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Xe=0;Xe<Ae.length;Xe++){let ht=Ae[Xe];j.__webglColorRenderbuffer[Xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[Xe]);let tt=r.convert(ht.format,ht.colorSpace),Pe=r.convert(ht.type),We=v(ht.internalFormat,tt,Pe,ht.colorSpace,P.isXRRenderTarget===!0),rt=xe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,We,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,j.__webglColorRenderbuffer[Xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),de(n.TEXTURE_CUBE_MAP,R);for(let Xe=0;Xe<6;Xe++)if(R.mipmaps&&R.mipmaps.length>0)for(let ht=0;ht<R.mipmaps.length;ht++)$(j.__webglFramebuffer[Xe][ht],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,ht);else $(j.__webglFramebuffer[Xe],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0);m(R)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(it){for(let Xe=0,ht=Ae.length;Xe<ht;Xe++){let tt=Ae[Xe],Pe=i.get(tt),We=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(We=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(We,Pe.__webglTexture),de(We,tt),$(j.__webglFramebuffer,P,tt,n.COLOR_ATTACHMENT0+Xe,We,0),m(tt)&&p(We)}t.unbindTexture()}else{let Xe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Xe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Xe,re.__webglTexture),de(Xe,R),R.mipmaps&&R.mipmaps.length>0)for(let ht=0;ht<R.mipmaps.length;ht++)$(j.__webglFramebuffer[ht],P,R,n.COLOR_ATTACHMENT0,Xe,ht);else $(j.__webglFramebuffer,P,R,n.COLOR_ATTACHMENT0,Xe,0);m(R)&&p(Xe),t.unbindTexture()}P.depthBuffer&&Ue(P)}function _e(P){let R=P.textures;for(let j=0,re=R.length;j<re;j++){let Ae=R[j];if(m(Ae)){let le=_(P),it=i.get(Ae).__webglTexture;t.bindTexture(le,it),p(le),t.unbindTexture()}}}let we=[],ve=[];function Me(P){if(P.samples>0){if(Ee(P)===!1){let R=P.textures,j=P.width,re=P.height,Ae=n.COLOR_BUFFER_BIT,le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=i.get(P),Xe=R.length>1;if(Xe)for(let tt=0;tt<R.length;tt++)t.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer);let ht=P.texture.mipmaps;ht&&ht.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let tt=0;tt<R.length;tt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Ae|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Ae|=n.STENCIL_BUFFER_BIT)),Xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,it.__webglColorRenderbuffer[tt]);let Pe=i.get(R[tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,j,re,0,0,j,re,Ae,n.NEAREST),c===!0&&(we.length=0,ve.length=0,we.push(n.COLOR_ATTACHMENT0+tt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(we.push(le),ve.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ve)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Xe)for(let tt=0;tt<R.length;tt++){t.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,it.__webglColorRenderbuffer[tt]);let Pe=i.get(R[tt]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let R=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function xe(P){return Math.min(s.maxSamples,P.samples)}function Ee(P){let R=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ne(P){let R=o.render.frame;u.get(P)!==R&&(u.set(P,R),P.update())}function xt(P,R){let j=P.colorSpace,re=P.format,Ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Ra&&j!==Ns&&(mn.getTransfer(j)===Rn?(re!==ts||Ae!==pr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),R}function mt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=O,this.setTexture3D=Q,this.setTextureCube=Z,this.rebindTextures=Qe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Ee}function c3(n,e){function t(i,s=Ns){let r,o=mn.getTransfer(s);if(i===pr)return n.UNSIGNED_BYTE;if(i===od)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ad)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ig)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tg)return n.BYTE;if(i===ng)return n.SHORT;if(i===sl)return n.UNSIGNED_SHORT;if(i===rd)return n.INT;if(i===Yo)return n.UNSIGNED_INT;if(i===mr)return n.FLOAT;if(i===Zo)return n.HALF_FLOAT;if(i===rg)return n.ALPHA;if(i===og)return n.RGB;if(i===ts)return n.RGBA;if(i===Xc)return n.DEPTH_COMPONENT;if(i===ol)return n.DEPTH_STENCIL;if(i===cd)return n.RED;if(i===ld)return n.RED_INTEGER;if(i===ag)return n.RG;if(i===ud)return n.RG_INTEGER;if(i===hd)return n.RGBA_INTEGER;if(i===Hu||i===Gu||i===Wu||i===Xu)if(o===Rn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fd||i===dd||i===pd||i===md)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===md)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gd||i===xd||i===vd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gd||i===xd)return o===Rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yd||i===_d||i===Md||i===bd||i===wd||i===Sd||i===Td||i===Ad||i===Ed||i===Cd||i===Rd||i===Id||i===Pd||i===Ld)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_d)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Md)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Td)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ad)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ed)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Id)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ld)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dd||i===Ud||i===Nd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Dd)return o===Rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ud)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fd||i===zd||i===kd||i===Od)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Od)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rl?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var l3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ig=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Mu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ei({vertexShader:l3,fragmentShader:u3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pg=class extends jr{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ig,p={},_=t.getContextAttributes(),v=null,y=null,b=[],T=[],S=new qe,E=null,w=new ti;w.viewport=new Yt;let M=new ti;M.viewport=new Yt;let C=[w,M],I=new Zf,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let V=b[F];return V===void 0&&(V=new Kc,b[F]=V),V.getTargetRaySpace()},this.getControllerGrip=function(F){let V=b[F];return V===void 0&&(V=new Kc,b[F]=V),V.getGripSpace()},this.getHand=function(F){let V=b[F];return V===void 0&&(V=new Kc,b[F]=V),V.getHandSpace()};function z(F){let V=T.indexOf(F.inputSource);if(V===-1)return;let $=b[V];$!==void 0&&($.update(F.inputSource,F.frame,l||o),$.dispatchEvent({type:F.type,data:F.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Q);for(let F=0;F<b.length;F++){let V=T[F];V!==null&&(T[F]=null,b[F].disconnect(V))}U=null,k=null,m.reset();for(let F in p)delete p[F];e.setRenderTarget(v),d=null,f=null,h=null,s=null,y=null,H.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ce=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=_.stencil?ol:Xc,ce=_.stencil?rl:Yo);let Ue={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ys(f.textureWidth,f.textureHeight,{format:ts,type:pr,depthTexture:new La(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ys(d.framebufferWidth,d.framebufferHeight,{format:ts,type:pr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),H.setContext(s),H.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(F){for(let V=0;V<F.removed.length;V++){let $=F.removed[V],ce=T.indexOf($);ce>=0&&(T[ce]=null,b[ce].disconnect($))}for(let V=0;V<F.added.length;V++){let $=F.added[V],ce=T.indexOf($);if(ce===-1){for(let Ue=0;Ue<b.length;Ue++)if(Ue>=T.length){T.push($),ce=Ue;break}else if(T[Ue]===null){T[Ue]=$,ce=Ue;break}if(ce===-1)break}let ge=b[ce];ge&&ge.connect($)}}let Z=new N,fe=new N;function be(F,V,$){Z.setFromMatrixPosition(V.matrixWorld),fe.setFromMatrixPosition($.matrixWorld);let ce=Z.distanceTo(fe),ge=V.projectionMatrix.elements,Ue=$.projectionMatrix.elements,Qe=ge[14]/(ge[10]-1),L=ge[14]/(ge[10]+1),_e=(ge[9]+1)/ge[5],we=(ge[9]-1)/ge[5],ve=(ge[8]-1)/ge[0],Me=(Ue[8]+1)/Ue[0],xe=Qe*ve,Ee=Qe*Me,Ne=ce/(-ve+Me),xt=Ne*-ve;if(V.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(xt),F.translateZ(Ne),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ge[10]===-1)F.projectionMatrix.copy(V.projectionMatrix),F.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let mt=Qe+Ne,P=L+Ne,R=xe-xt,j=Ee+(ce-xt),re=_e*L/P*mt,Ae=we*L/P*mt;F.projectionMatrix.makePerspective(R,j,re,Ae,mt,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ie(F,V){V===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(V.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let V=F.near,$=F.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&($=m.depthFar)),I.near=M.near=w.near=V,I.far=M.far=w.far=$,(U!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,k=I.far),I.layers.mask=F.layers.mask|6,w.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;let ce=F.parent,ge=I.cameras;ie(I,ce);for(let Ue=0;Ue<ge.length;Ue++)ie(ge[Ue],ce);ge.length===2?be(I,w,M):I.projectionMatrix.copy(w.projectionMatrix),de(F,I,ce)};function de(F,V,$){$===null?F.matrix.copy(V.matrixWorld):(F.matrix.copy($.matrixWorld),F.matrix.invert(),F.matrix.multiply(V.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(V.projectionMatrix),F.projectionMatrixInverse.copy(V.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Yc*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(F){return p[F]};let ee=null;function ae(F,V){if(u=V.getViewerPose(l||o),g=V,u!==null){let $=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ce=!1;$.length!==I.cameras.length&&(I.cameras.length=0,ce=!0);for(let L=0;L<$.length;L++){let _e=$[L],we=null;if(d!==null)we=d.getViewport(_e);else{let Me=h.getViewSubImage(f,_e);we=Me.viewport,L===0&&(e.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(y))}let ve=C[L];ve===void 0&&(ve=new ti,ve.layers.enable(L),ve.viewport=new Yt,C[L]=ve),ve.matrix.fromArray(_e.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(_e.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(we.x,we.y,we.width,we.height),L===0&&(I.matrix.copy(ve.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ce===!0&&I.cameras.push(ve)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let L=h.getDepthInformation($[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<$.length;L++){let _e=$[L].camera;if(_e){let we=p[_e];we||(we=new Mu,p[_e]=we);let ve=h.getCameraImage(_e);we.sourceTexture=ve}}}}for(let $=0;$<b.length;$++){let ce=T[$],ge=b[$];ce!==null&&ge!==void 0&&ge.update(ce,V,l||o)}ee&&ee(F,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),g=null}let H=new ly;H.setAnimationLoop(ae),this.setAnimationLoop=function(F){ee=F},this.dispose=function(){}}},qa=new es,h3=new At;function f3(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,dg(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,qa.copy(y),qa.x*=-1,qa.y*=-1,qa.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qa.y*=-1,qa.z*=-1),m.envMapRotation.value.setFromMatrix4(h3.makeRotationFromEuler(qa)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function d3(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(g(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",m));let b=v.program;i.updateUBOMapping(_,b);let T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function u(_){let v=h();_.__bindingPointIndex=v;let y=n.createBuffer(),b=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,S=y.length;T<S;T++){let E=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,M=E.length;w<M;w++){let C=E[w];if(d(C,T,w,b)===!0){let I=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],k=0;for(let z=0;z<U.length;z++){let O=U[z],Q=x(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,I+k,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,b){let T=_.value,S=v+"_"+y;if(b[S]===void 0)return typeof T=="number"||typeof T=="boolean"?b[S]=T:b[S]=T.clone(),!0;{let E=b[S];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return b[S]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(_){let v=_.uniforms,y=0,b=16;for(let S=0,E=v.length;S<E;S++){let w=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,C=w.length;M<C;M++){let I=w[M],U=Array.isArray(I.value)?I.value:[I.value];for(let k=0,z=U.length;k<z;k++){let O=U[k],Q=x(O),Z=y%b,fe=Z%Q.boundary,be=Z+fe;y+=fe,be!==0&&b-be<Q.storage&&(y+=b-be),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=Q.storage}}}let T=y%b;return T>0&&(y+=b-T),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ul=class{constructor(e={}){let{canvas:t=P1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lo,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Un;let T=0,S=0,E=null,w=-1,M=null,C=new Yt,I=new Yt,U=null,k=new at(0),z=0,O=t.width,Q=t.height,Z=1,fe=null,be=null,ie=new Yt(0,0,O,Q),de=new Yt(0,0,O,Q),ee=!1,ae=new Qc,H=!1,F=!1,V=new At,$=new N,ce=new Yt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function Qe(){return E===null?Z:1}let L=i;function _e(A,D){return t.getContext(A,D)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),L===null){let D="webgl2";if(L=_e(D,A),L===null)throw _e(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let we,ve,Me,xe,Ee,Ne,xt,mt,P,R,j,re,Ae,le,it,Xe,ht,tt,Pe,We,rt,nt,Je,gt;function q(){we=new PA(L),we.init(),nt=new c3(L,we),ve=new SA(L,we,e,nt),Me=new o3(L,we),ve.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),xe=new UA(L),Ee=new YE,Ne=new a3(L,we,Me,Ee,ve,nt,xe),xt=new AA(y),mt=new IA(y),P=new BS(L),Je=new bA(L,P),R=new LA(L,P,xe,Je),j=new FA(L,R,P,xe),Pe=new NA(L,ve,Ne),Xe=new TA(Ee),re=new qE(y,xt,mt,we,ve,Je,Xe),Ae=new f3(y,Ee),le=new $E,it=new t3(we),tt=new MA(y,xt,mt,Me,j,d,c),ht=new s3(y,j,ve),gt=new d3(L,xe,ve,Me),We=new wA(L,we,xe),rt=new DA(L,we,xe),xe.programs=re.programs,y.capabilities=ve,y.extensions=we,y.properties=Ee,y.renderLists=le,y.shadowMap=ht,y.state=Me,y.info=xe}q();let Ie=new Pg(y,L);this.xr=Ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=we.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=we.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(O,Q,!1))},this.getSize=function(A){return A.set(O,Q)},this.setSize=function(A,D,B=!0){if(Ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,Q=D,t.width=Math.floor(A*Z),t.height=Math.floor(D*Z),B===!0&&(t.style.width=A+"px",t.style.height=D+"px"),this.setViewport(0,0,A,D)},this.getDrawingBufferSize=function(A){return A.set(O*Z,Q*Z).floor()},this.setDrawingBufferSize=function(A,D,B){O=A,Q=D,Z=B,t.width=Math.floor(A*B),t.height=Math.floor(D*B),this.setViewport(0,0,A,D)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(ie)},this.setViewport=function(A,D,B,J){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,D,B,J),Me.viewport(C.copy(ie).multiplyScalar(Z).round())},this.getScissor=function(A){return A.copy(de)},this.setScissor=function(A,D,B,J){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,D,B,J),Me.scissor(I.copy(de).multiplyScalar(Z).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(A){Me.setScissorTest(ee=A)},this.setOpaqueSort=function(A){fe=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(A=!0,D=!0,B=!0){let J=0;if(A){let W=!1;if(E!==null){let he=E.texture.format;W=he===hd||he===ud||he===ld}if(W){let he=E.texture.type,Re=he===pr||he===Yo||he===sl||he===rl||he===od||he===ad,Te=tt.getClearColor(),Se=tt.getClearAlpha(),Ce=Te.r,je=Te.g,Oe=Te.b;Re?(g[0]=Ce,g[1]=je,g[2]=Oe,g[3]=Se,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ce,x[1]=je,x[2]=Oe,x[3]=Se,L.clearBufferiv(L.COLOR,0,x))}else J|=L.COLOR_BUFFER_BIT}D&&(J|=L.DEPTH_BUFFER_BIT),B&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),tt.dispose(),le.dispose(),it.dispose(),Ee.dispose(),xt.dispose(),mt.dispose(),j.dispose(),Je.dispose(),gt.dispose(),re.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Ot),Ie.removeEventListener("sessionend",Pt),Ct.stop()};function Be(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=xe.autoReset,D=ht.enabled,B=ht.autoUpdate,J=ht.needsUpdate,W=ht.type;q(),xe.autoReset=A,ht.enabled=D,ht.autoUpdate=B,ht.needsUpdate=J,ht.type=W}function Ve(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ye(A){let D=A.target;D.removeEventListener("dispose",ye),te(D)}function te(A){pe(A),Ee.remove(A)}function pe(A){let D=Ee.get(A).programs;D!==void 0&&(D.forEach(function(B){re.releaseProgram(B)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,D,B,J,W,he){D===null&&(D=ge);let Re=W.isMesh&&W.matrixWorld.determinant()<0,Te=Ze(A,D,B,J,W);Me.setMaterial(J,Re);let Se=B.index,Ce=1;if(J.wireframe===!0){if(Se=R.getWireframeAttribute(B),Se===void 0)return;Ce=2}let je=B.drawRange,Oe=B.attributes.position,ze=je.start*Ce,wt=(je.start+je.count)*Ce;he!==null&&(ze=Math.max(ze,he.start*Ce),wt=Math.min(wt,(he.start+he.count)*Ce)),Se!==null?(ze=Math.max(ze,0),wt=Math.min(wt,Se.count)):Oe!=null&&(ze=Math.max(ze,0),wt=Math.min(wt,Oe.count));let kt=wt-ze;if(kt<0||kt===1/0)return;Je.setup(W,J,Te,B,Se);let Rt,zt=We;if(Se!==null&&(Rt=P.get(Se),zt=rt,zt.setIndex(Rt)),W.isMesh)J.wireframe===!0?(Me.setLineWidth(J.wireframeLinewidth*Qe()),zt.setMode(L.LINES)):zt.setMode(L.TRIANGLES);else if(W.isLine){let dt=J.linewidth;dt===void 0&&(dt=1),Me.setLineWidth(dt*Qe()),W.isLineSegments?zt.setMode(L.LINES):W.isLineLoop?zt.setMode(L.LINE_LOOP):zt.setMode(L.LINE_STRIP)}else W.isPoints?zt.setMode(L.POINTS):W.isSprite&&zt.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Zc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),zt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))zt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let dt=W._multiDrawStarts,Ut=W._multiDrawCounts,St=W._multiDrawCount,fn=Se?P.get(Se).bytesPerElement:1,Ln=Ee.get(J).currentProgram.getUniforms();for(let Nn=0;Nn<St;Nn++)Ln.setValue(L,"_gl_DrawID",Nn),zt.render(dt[Nn]/fn,Ut[Nn])}else if(W.isInstancedMesh)zt.renderInstances(ze,kt,W.count);else if(B.isInstancedBufferGeometry){let dt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Ut=Math.min(B.instanceCount,dt);zt.renderInstances(ze,kt,Ut)}else zt.render(ze,kt)};function et(A,D,B){A.transparent===!0&&A.side===hn&&A.forceSinglePass===!1?(A.side=fi,A.needsUpdate=!0,Le(A,D,B),A.side=vs,A.needsUpdate=!0,Le(A,D,B),A.side=hn):Le(A,D,B)}this.compile=function(A,D,B=null){B===null&&(B=A),p=it.get(B),p.init(D),v.push(p),B.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),A!==B&&A.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let J=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let he=W.material;if(he)if(Array.isArray(he))for(let Re=0;Re<he.length;Re++){let Te=he[Re];et(Te,B,W),J.add(Te)}else et(he,B,W),J.add(he)}),p=v.pop(),J},this.compileAsync=function(A,D,B=null){let J=this.compile(A,D,B);return new Promise(W=>{function he(){if(J.forEach(function(Re){Ee.get(Re).currentProgram.isReady()&&J.delete(Re)}),J.size===0){W(A);return}setTimeout(he,10)}we.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let bt=null;function Nt(A){bt&&bt(A)}function Ot(){Ct.stop()}function Pt(){Ct.start()}let Ct=new ly;Ct.setAnimationLoop(Nt),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(A){bt=A,Ie.setAnimationLoop(A),A===null?Ct.stop():Ct.start()},Ie.addEventListener("sessionstart",Ot),Ie.addEventListener("sessionend",Pt),this.render=function(A,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(D),D=Ie.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,D,E),p=it.get(A,v.length),p.init(D),v.push(p),V.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),ae.setFromProjectionMatrix(V,hr,D.reversedDepth),F=this.localClippingEnabled,H=Xe.init(this.clippingPlanes,F),m=le.get(A,_.length),m.init(),_.push(m),Ie.enabled===!0&&Ie.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&En(he,D,-1/0,y.sortObjects)}En(A,D,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(fe,be),Ue=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Ue&&tt.addToRenderList(m,A),this.info.render.frame++,H===!0&&Xe.beginShadows();let B=p.state.shadowsArray;ht.render(B,A,D),H===!0&&Xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,W=m.transmissive;if(p.setupLights(),D.isArrayCamera){let he=D.cameras;if(W.length>0)for(let Re=0,Te=he.length;Re<Te;Re++){let Se=he[Re];se(J,W,A,Se)}Ue&&tt.render(A);for(let Re=0,Te=he.length;Re<Te;Re++){let Se=he[Re];Y(m,A,Se,Se.viewport)}}else W.length>0&&se(J,W,A,D),Ue&&tt.render(A),Y(m,A,D);E!==null&&S===0&&(Ne.updateMultisampleRenderTarget(E),Ne.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(y,A,D),Je.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],H===!0&&Xe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function En(A,D,B,J){if(A.visible===!1)return;if(A.layers.test(D.layers)){if(A.isGroup)B=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(D);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ae.intersectsSprite(A)){J&&ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(V);let Re=j.update(A),Te=A.material;Te.visible&&m.push(A,Re,Te,B,ce.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ae.intersectsObject(A))){let Re=j.update(A),Te=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ce.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ce.copy(Re.boundingSphere.center)),ce.applyMatrix4(A.matrixWorld).applyMatrix4(V)),Array.isArray(Te)){let Se=Re.groups;for(let Ce=0,je=Se.length;Ce<je;Ce++){let Oe=Se[Ce],ze=Te[Oe.materialIndex];ze&&ze.visible&&m.push(A,Re,ze,B,ce.z,Oe)}}else Te.visible&&m.push(A,Re,Te,B,ce.z,null)}}let he=A.children;for(let Re=0,Te=he.length;Re<Te;Re++)En(he[Re],D,B,J)}function Y(A,D,B,J){let W=A.opaque,he=A.transmissive,Re=A.transparent;p.setupLightsView(B),H===!0&&Xe.setGlobalState(y.clippingPlanes,B),J&&Me.viewport(C.copy(J)),W.length>0&&ue(W,D,B),he.length>0&&ue(he,D,B),Re.length>0&&ue(Re,D,B),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function se(A,D,B,J){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new ys(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?Zo:pr,minFilter:Ks,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mn.workingColorSpace}));let he=p.state.transmissionRenderTarget[J.id],Re=J.viewport||C;he.setSize(Re.z*y.transmissionResolutionScale,Re.w*y.transmissionResolutionScale);let Te=y.getRenderTarget(),Se=y.getActiveCubeFace(),Ce=y.getActiveMipmapLevel();y.setRenderTarget(he),y.getClearColor(k),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),Ue&&tt.render(B);let je=y.toneMapping;y.toneMapping=lo;let Oe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),H===!0&&Xe.setGlobalState(y.clippingPlanes,J),ue(A,B,J),Ne.updateMultisampleRenderTarget(he),Ne.updateRenderTargetMipmap(he),we.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let wt=0,kt=D.length;wt<kt;wt++){let Rt=D[wt],zt=Rt.object,dt=Rt.geometry,Ut=Rt.material,St=Rt.group;if(Ut.side===hn&&zt.layers.test(J.layers)){let fn=Ut.side;Ut.side=fi,Ut.needsUpdate=!0,ke(zt,B,J,dt,Ut,St),Ut.side=fn,Ut.needsUpdate=!0,ze=!0}}ze===!0&&(Ne.updateMultisampleRenderTarget(he),Ne.updateRenderTargetMipmap(he))}y.setRenderTarget(Te,Se,Ce),y.setClearColor(k,z),Oe!==void 0&&(J.viewport=Oe),y.toneMapping=je}function ue(A,D,B){let J=D.isScene===!0?D.overrideMaterial:null;for(let W=0,he=A.length;W<he;W++){let Re=A[W],Te=Re.object,Se=Re.geometry,Ce=Re.group,je=Re.material;je.allowOverride===!0&&J!==null&&(je=J),Te.layers.test(B.layers)&&ke(Te,D,B,Se,je,Ce)}}function ke(A,D,B,J,W,he){A.onBeforeRender(y,D,B,J,W,he),A.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(y,D,B,J,A,he),W.transparent===!0&&W.side===hn&&W.forceSinglePass===!1?(W.side=fi,W.needsUpdate=!0,y.renderBufferDirect(B,D,J,W,A,he),W.side=vs,W.needsUpdate=!0,y.renderBufferDirect(B,D,J,W,A,he),W.side=hn):y.renderBufferDirect(B,D,J,W,A,he),A.onAfterRender(y,D,B,J,W,he)}function Le(A,D,B){D.isScene!==!0&&(D=ge);let J=Ee.get(A),W=p.state.lights,he=p.state.shadowsArray,Re=W.state.version,Te=re.getParameters(A,W.state,he,D,B),Se=re.getProgramCacheKey(Te),Ce=J.programs;J.environment=A.isMeshStandardMaterial?D.environment:null,J.fog=D.fog,J.envMap=(A.isMeshStandardMaterial?mt:xt).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?D.environmentRotation:A.envMapRotation,Ce===void 0&&(A.addEventListener("dispose",ye),Ce=new Map,J.programs=Ce);let je=Ce.get(Se);if(je!==void 0){if(J.currentProgram===je&&J.lightsStateVersion===Re)return Ke(A,Te),je}else Te.uniforms=re.getUniforms(A),A.onBeforeCompile(Te,y),je=re.acquireProgram(Te,Se),Ce.set(Se,je),J.uniforms=Te.uniforms;let Oe=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Oe.clippingPlanes=Xe.uniform),Ke(A,Te),J.needsLights=Fe(A),J.lightsStateVersion=Re,J.needsLights&&(Oe.ambientLightColor.value=W.state.ambient,Oe.lightProbe.value=W.state.probe,Oe.directionalLights.value=W.state.directional,Oe.directionalLightShadows.value=W.state.directionalShadow,Oe.spotLights.value=W.state.spot,Oe.spotLightShadows.value=W.state.spotShadow,Oe.rectAreaLights.value=W.state.rectArea,Oe.ltc_1.value=W.state.rectAreaLTC1,Oe.ltc_2.value=W.state.rectAreaLTC2,Oe.pointLights.value=W.state.point,Oe.pointLightShadows.value=W.state.pointShadow,Oe.hemisphereLights.value=W.state.hemi,Oe.directionalShadowMap.value=W.state.directionalShadowMap,Oe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Oe.spotShadowMap.value=W.state.spotShadowMap,Oe.spotLightMatrix.value=W.state.spotLightMatrix,Oe.spotLightMap.value=W.state.spotLightMap,Oe.pointShadowMap.value=W.state.pointShadowMap,Oe.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=je,J.uniformsList=null,je}function ot(A){if(A.uniformsList===null){let D=A.currentProgram.getUniforms();A.uniformsList=ll.seqWithValue(D.seq,A.uniforms)}return A.uniformsList}function Ke(A,D){let B=Ee.get(A);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function Ze(A,D,B,J,W){D.isScene!==!0&&(D=ge),Ne.resetTextureUnits();let he=D.fog,Re=J.isMeshStandardMaterial?D.environment:null,Te=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ra,Se=(J.isMeshStandardMaterial?mt:xt).get(J.envMap||Re),Ce=J.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,je=!!B.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Oe=!!B.morphAttributes.position,ze=!!B.morphAttributes.normal,wt=!!B.morphAttributes.color,kt=lo;J.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(kt=y.toneMapping);let Rt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,zt=Rt!==void 0?Rt.length:0,dt=Ee.get(J),Ut=p.state.lights;if(H===!0&&(F===!0||A!==M)){let Gn=A===M&&J.id===w;Xe.setState(J,A,Gn)}let St=!1;J.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==Ut.state.version||dt.outputColorSpace!==Te||W.isBatchedMesh&&dt.batching===!1||!W.isBatchedMesh&&dt.batching===!0||W.isBatchedMesh&&dt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&dt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&dt.instancing===!1||!W.isInstancedMesh&&dt.instancing===!0||W.isSkinnedMesh&&dt.skinning===!1||!W.isSkinnedMesh&&dt.skinning===!0||W.isInstancedMesh&&dt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&dt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&dt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&dt.instancingMorph===!1&&W.morphTexture!==null||dt.envMap!==Se||J.fog===!0&&dt.fog!==he||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==Xe.numPlanes||dt.numIntersection!==Xe.numIntersection)||dt.vertexAlphas!==Ce||dt.vertexTangents!==je||dt.morphTargets!==Oe||dt.morphNormals!==ze||dt.morphColors!==wt||dt.toneMapping!==kt||dt.morphTargetsCount!==zt)&&(St=!0):(St=!0,dt.__version=J.version);let fn=dt.currentProgram;St===!0&&(fn=Le(J,D,W));let Ln=!1,Nn=!1,xs=!1,cn=fn.getUniforms(),ln=dt.uniforms;if(Me.useProgram(fn.program)&&(Ln=!0,Nn=!0,xs=!0),J.id!==w&&(w=J.id,Nn=!0),Ln||M!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),cn.setValue(L,"projectionMatrix",A.projectionMatrix),cn.setValue(L,"viewMatrix",A.matrixWorldInverse);let Jn=cn.map.cameraPosition;Jn!==void 0&&Jn.setValue(L,$.setFromMatrixPosition(A.matrixWorld)),ve.logarithmicDepthBuffer&&cn.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&cn.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,Nn=!0,xs=!0)}if(W.isSkinnedMesh){cn.setOptional(L,W,"bindMatrix"),cn.setOptional(L,W,"bindMatrixInverse");let Gn=W.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),cn.setValue(L,"boneTexture",Gn.boneTexture,Ne))}W.isBatchedMesh&&(cn.setOptional(L,W,"batchingTexture"),cn.setValue(L,"batchingTexture",W._matricesTexture,Ne),cn.setOptional(L,W,"batchingIdTexture"),cn.setValue(L,"batchingIdTexture",W._indirectTexture,Ne),cn.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&cn.setValue(L,"batchingColorTexture",W._colorsTexture,Ne));let Hn=B.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&Pe.update(W,B,fn),(Nn||dt.receiveShadow!==W.receiveShadow)&&(dt.receiveShadow=W.receiveShadow,cn.setValue(L,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ln.envMap.value=Se,ln.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&D.environment!==null&&(ln.envMapIntensity.value=D.environmentIntensity),Nn&&(cn.setValue(L,"toneMappingExposure",y.toneMappingExposure),dt.needsLights&&st(ln,xs),he&&J.fog===!0&&Ae.refreshFogUniforms(ln,he),Ae.refreshMaterialUniforms(ln,J,Z,Q,p.state.transmissionRenderTarget[A.id]),ll.upload(L,ot(dt),ln,Ne)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ll.upload(L,ot(dt),ln,Ne),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&cn.setValue(L,"center",W.center),cn.setValue(L,"modelViewMatrix",W.modelViewMatrix),cn.setValue(L,"normalMatrix",W.normalMatrix),cn.setValue(L,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Gn=J.uniformsGroups;for(let Jn=0,nr=Gn.length;Jn<nr;Jn++){let pi=Gn[Jn];gt.update(pi,fn),gt.bind(pi,fn)}}return fn}function st(A,D){A.ambientLightColor.needsUpdate=D,A.lightProbe.needsUpdate=D,A.directionalLights.needsUpdate=D,A.directionalLightShadows.needsUpdate=D,A.pointLights.needsUpdate=D,A.pointLightShadows.needsUpdate=D,A.spotLights.needsUpdate=D,A.spotLightShadows.needsUpdate=D,A.rectAreaLights.needsUpdate=D,A.hemisphereLights.needsUpdate=D}function Fe(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,D,B){let J=Ee.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ee.get(A.texture).__webglTexture=D,Ee.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:B,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,D){let B=Ee.get(A);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0};let G=L.createFramebuffer();this.setRenderTarget=function(A,D=0,B=0){E=A,T=D,S=B;let J=!0,W=null,he=!1,Re=!1;if(A){let Se=Ee.get(A);if(Se.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(Se.__webglFramebuffer===void 0)Ne.setupRenderTarget(A);else if(Se.__hasExternalTextures)Ne.rebindTextures(A,Ee.get(A.texture).__webglTexture,Ee.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Oe=A.depthTexture;if(Se.__boundDepthTexture!==Oe){if(Oe!==null&&Ee.has(Oe)&&(A.width!==Oe.image.width||A.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(A)}}let Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Re=!0);let je=Ee.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(je[D])?W=je[D][B]:W=je[D],he=!0):A.samples>0&&Ne.useMultisampledRTT(A)===!1?W=Ee.get(A).__webglMultisampledFramebuffer:Array.isArray(je)?W=je[B]:W=je,C.copy(A.viewport),I.copy(A.scissor),U=A.scissorTest}else C.copy(ie).multiplyScalar(Z).floor(),I.copy(de).multiplyScalar(Z).floor(),U=ee;if(B!==0&&(W=G),Me.bindFramebuffer(L.FRAMEBUFFER,W)&&J&&Me.drawBuffers(A,W),Me.viewport(C),Me.scissor(I),Me.setScissorTest(U),he){let Se=Ee.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,Se.__webglTexture,B)}else if(Re){let Se=D;for(let Ce=0;Ce<A.textures.length;Ce++){let je=Ee.get(A.textures[Ce]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ce,je.__webglTexture,B,Se)}}else if(A!==null&&B!==0){let Se=Ee.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,B)}w=-1},this.readRenderTargetPixels=function(A,D,B,J,W,he,Re,Te=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re]),Se){Me.bindFramebuffer(L.FRAMEBUFFER,Se);try{let Ce=A.textures[Te],je=Ce.format,Oe=Ce.type;if(!ve.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=A.width-J&&B>=0&&B<=A.height-W&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Te),L.readPixels(D,B,J,W,nt.convert(je),nt.convert(Oe),he))}finally{let Ce=E!==null?Ee.get(E).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(A,D,B,J,W,he,Re,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re]),Se)if(D>=0&&D<=A.width-J&&B>=0&&B<=A.height-W){Me.bindFramebuffer(L.FRAMEBUFFER,Se);let Ce=A.textures[Te],je=Ce.format,Oe=Ce.type;if(!ve.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Te),L.readPixels(D,B,J,W,nt.convert(je),nt.convert(Oe),0);let wt=E!==null?Ee.get(E).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,wt);let kt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await L1(L,kt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.deleteBuffer(ze),L.deleteSync(kt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,D=null,B=0){let J=Math.pow(2,-B),W=Math.floor(A.image.width*J),he=Math.floor(A.image.height*J),Re=D!==null?D.x:0,Te=D!==null?D.y:0;Ne.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,B,0,0,Re,Te,W,he),Me.unbindTexture()};let oe=L.createFramebuffer(),me=L.createFramebuffer();this.copyTextureToTexture=function(A,D,B=null,J=null,W=0,he=null){he===null&&(W!==0?(Zc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=W,W=0):he=0);let Re,Te,Se,Ce,je,Oe,ze,wt,kt,Rt=A.isCompressedTexture?A.mipmaps[he]:A.image;if(B!==null)Re=B.max.x-B.min.x,Te=B.max.y-B.min.y,Se=B.isBox3?B.max.z-B.min.z:1,Ce=B.min.x,je=B.min.y,Oe=B.isBox3?B.min.z:0;else{let Hn=Math.pow(2,-W);Re=Math.floor(Rt.width*Hn),Te=Math.floor(Rt.height*Hn),A.isDataArrayTexture?Se=Rt.depth:A.isData3DTexture?Se=Math.floor(Rt.depth*Hn):Se=1,Ce=0,je=0,Oe=0}J!==null?(ze=J.x,wt=J.y,kt=J.z):(ze=0,wt=0,kt=0);let zt=nt.convert(D.format),dt=nt.convert(D.type),Ut;D.isData3DTexture?(Ne.setTexture3D(D,0),Ut=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ne.setTexture2DArray(D,0),Ut=L.TEXTURE_2D_ARRAY):(Ne.setTexture2D(D,0),Ut=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let St=L.getParameter(L.UNPACK_ROW_LENGTH),fn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ln=L.getParameter(L.UNPACK_SKIP_PIXELS),Nn=L.getParameter(L.UNPACK_SKIP_ROWS),xs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Rt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ce),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Oe);let cn=A.isDataArrayTexture||A.isData3DTexture,ln=D.isDataArrayTexture||D.isData3DTexture;if(A.isDepthTexture){let Hn=Ee.get(A),Gn=Ee.get(D),Jn=Ee.get(Hn.__renderTarget),nr=Ee.get(Gn.__renderTarget);Me.bindFramebuffer(L.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,nr.__webglFramebuffer);for(let pi=0;pi<Se;pi++)cn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(A).__webglTexture,W,Oe+pi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(D).__webglTexture,he,kt+pi)),L.blitFramebuffer(Ce,je,Re,Te,ze,wt,Re,Te,L.DEPTH_BUFFER_BIT,L.NEAREST);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Ee.has(A)){let Hn=Ee.get(A),Gn=Ee.get(D);Me.bindFramebuffer(L.READ_FRAMEBUFFER,oe),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,me);for(let Jn=0;Jn<Se;Jn++)cn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Hn.__webglTexture,W,Oe+Jn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Hn.__webglTexture,W),ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gn.__webglTexture,he,kt+Jn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Gn.__webglTexture,he),W!==0?L.blitFramebuffer(Ce,je,Re,Te,ze,wt,Re,Te,L.COLOR_BUFFER_BIT,L.NEAREST):ln?L.copyTexSubImage3D(Ut,he,ze,wt,kt+Jn,Ce,je,Re,Te):L.copyTexSubImage2D(Ut,he,ze,wt,Ce,je,Re,Te);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ln?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ut,he,ze,wt,kt,Re,Te,Se,zt,dt,Rt.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(Ut,he,ze,wt,kt,Re,Te,Se,zt,Rt.data):L.texSubImage3D(Ut,he,ze,wt,kt,Re,Te,Se,zt,dt,Rt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,he,ze,wt,Re,Te,zt,dt,Rt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,he,ze,wt,Rt.width,Rt.height,zt,Rt.data):L.texSubImage2D(L.TEXTURE_2D,he,ze,wt,Re,Te,zt,dt,Rt);L.pixelStorei(L.UNPACK_ROW_LENGTH,St),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ln),L.pixelStorei(L.UNPACK_SKIP_ROWS,Nn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,xs),he===0&&D.generateMipmaps&&L.generateMipmap(Ut),Me.unbindTexture()},this.initRenderTarget=function(A){Ee.get(A).__webglFramebuffer===void 0&&Ne.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ne.setTextureCube(A,0):A.isData3DTexture?Ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ne.setTexture2DArray(A,0):Ne.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){T=0,S=0,E=null,Me.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mn._getDrawingBufferColorSpace(e),t.unpackColorSpace=mn._getUnpackColorSpace()}};var py={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},uo=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new zg(e)}),this.register(function(e){return new kg(e)}),this.register(function(e){return new Hg(e)}),this.register(function(e){return new Gg(e)}),this.register(function(e){return new Wg(e)}),this.register(function(e){return new Xg(e)}),this.register(function(e){return new Og(e)}),this.register(function(e){return new Bg(e)}),this.register(function(e){return new Vg(e)}),this.register(function(e){return new qg(e)}),this.register(function(e){return new Yg(e)}),this.register(function(e){return new Zg(e)}),this.register(function(e){return new $g(e)}),this.register(function(e){return new Jg(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,s){let r=new Fg,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,s,r,t)})}},nn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Ug="KHR_mesh_quantization",Fs={};Fs[Qi]=nn.NEAREST;Fs[sd]=nn.NEAREST_MIPMAP_NEAREST;Fs[Va]=nn.NEAREST_MIPMAP_LINEAR;Fs[Hi]=nn.LINEAR;Fs[il]=nn.LINEAR_MIPMAP_NEAREST;Fs[Ks]=nn.LINEAR_MIPMAP_LINEAR;Fs[Tr]=nn.CLAMP_TO_EDGE;Fs[fr]=nn.REPEAT;Fs[Go]=nn.MIRRORED_REPEAT;var my={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},p3=new at,gy=12,m3=1179937895,g3=2,xy=8,x3=1313821514,v3=5130562;function Yu(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function y3(n){return new TextEncoder().encode(n).buffer}function _3(n){return Yu(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function M3(n,e,t){let i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<n.itemSize;r++){let o;n.itemSize>4?o=n.array[s*n.itemSize+r]:(r===0?o=n.getX(s):r===1?o=n.getY(s):r===2?o=n.getZ(s):r===3&&(o=n.getW(s)),n.normalized===!0&&(o=Ga.normalize(o,n.array))),i.min[r]=Math.min(i.min[r],o),i.max[r]=Math.max(i.max[r],o)}return i}function yy(n){return Math.ceil(n/4)*4}function Ng(n,e=0){let t=yy(n.byteLength);if(t!==n.byteLength){let i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let s=n.byteLength;s<t;s++)i[s]=e;return i.buffer}return n}function vy(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function b3(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}var Fg=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;i=s.options;let a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(a),h=Object.keys(c);if(u.length>0&&(o.extensionsUsed=u),h.length>0&&(o.extensionsRequired=h),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),i.binary===!0){let f=new FileReader;f.readAsArrayBuffer(l),f.onloadend=function(){let d=Ng(f.result),g=new DataView(new ArrayBuffer(xy));g.setUint32(0,d.byteLength,!0),g.setUint32(4,v3,!0);let x=Ng(y3(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(xy));m.setUint32(0,x.byteLength,!0),m.setUint32(4,x3,!0);let p=new ArrayBuffer(gy),_=new DataView(p);_.setUint32(0,m3,!0),_.setUint32(4,g3,!0);let v=gy+m.byteLength+x.byteLength+g.byteLength+d.byteLength;_.setUint32(8,v,!0);let y=new Blob([p,m,x,g,d],{type:"application/octet-stream"}),b=new FileReader;b.readAsArrayBuffer(y),b.onloadend=function(){t(b.result)}}}else if(o.buffers&&o.buffers.length>0){let f=new FileReader;f.readAsDataURL(l),f.onloadend=function(){let d=f.result;o.buffers[0].uri=d,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let i=new N;for(let s=0,r=e.count;s<r;s++)if(Math.abs(i.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),s=new N;for(let r=0,o=i.count;r<o;r++)s.fromBufferAttribute(i,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(s.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(d){return d.colorSpace===Un?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof Pa&&(e=await this.decompressTextureAsync(e)),t instanceof Pa&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=vy();c.width=o,c.height=a;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);let u=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);let d=i(e),g=l.getImageData(0,0,o,a).data;for(let x=2;x<g.length;x+=4)u.data[x]=d(g[x]/256)*256}if(r){l.drawImage(r,0,0,o,a);let d=i(t),g=l.getImageData(0,0,o,a).data;for(let x=1;x<g.length;x+=4)u.data[x]=d(g[x]/256)*256}l.putImageData(u,0,0);let f=(e||t).clone();return f.source=new Wo(c),f.colorSpace=Ns,f.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case nn.BYTE:case nn.UNSIGNED_BYTE:a=1;break;case nn.SHORT:case nn.UNSIGNED_SHORT:a=2;break;default:a=4}let c=e.itemSize*a;r===nn.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=yy(s*c),u=new DataView(new ArrayBuffer(l)),h=0;for(let g=i;g<i+s;g++){for(let x=0;x<e.itemSize;x++){let m;e.itemSize>4?m=e.array[g*e.itemSize+x]:(x===0?m=e.getX(g):x===1?m=e.getY(g):x===2?m=e.getZ(g):x===3&&(m=e.getW(g)),e.normalized===!0&&(m=Ga.normalize(m,e.array))),t===nn.FLOAT?u.setFloat32(h,m,!0):t===nn.INT?u.setInt32(h,m,!0):t===nn.UNSIGNED_INT?u.setUint32(h,m,!0):t===nn.SHORT?u.setInt16(h,m,!0):t===nn.UNSIGNED_SHORT?u.setUint16(h,m,!0):t===nn.BYTE?u.setInt8(h,m):t===nn.UNSIGNED_BYTE&&u.setUint8(h,m),h+=a}h%c!==0&&(h+=c-h%c)}let f={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(f.target=r),r===nn.ARRAY_BUFFER&&(f.byteStride=c),this.byteOffset+=l,o.bufferViews.push(f),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=Ng(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(i.bufferViews.push(a)-1)}})}processAccessor(e,t,i,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=nn.FLOAT;else if(e.array.constructor===Int32Array)a=nn.INT;else if(e.array.constructor===Uint32Array)a=nn.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=nn.SHORT;else if(e.array.constructor===Uint16Array)a=nn.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=nn.BYTE;else if(e.array.constructor===Uint8Array)a=nn.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let c=M3(e,i,s),l;t!==void 0&&(l=e===t.index?nn.ELEMENT_ARRAY_BUFFER:nn.ARRAY_BUFFER);let u=this.processBufferView(e,a,i,s,l),h={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[e.itemSize]};return e.normalized===!0&&(h.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(h)-1}processImage(e,t,i,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(e)||o.images.set(e,{});let u=o.images.get(e),h=s+":flipY/"+i.toString();if(u[h]!==void 0)return u[h];a.images||(a.images=[]);let f={mimeType:s},d=vy();d.width=Math.min(e.width,c.maxTextureSize),d.height=Math.min(e.height,c.maxTextureSize);let g=d.getContext("2d",{willReadFrequently:!0});if(i===!0&&(g.translate(0,d.height),g.scale(1,-1)),e.data!==void 0){t!==ts&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let m=new Uint8ClampedArray(e.height*e.width*4);for(let p=0;p<m.length;p+=4)m[p+0]=e.data[p+0],m[p+1]=e.data[p+1],m[p+2]=e.data[p+2],m[p+3]=e.data[p+3];g.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(b3(d,s).then(m=>r.processBufferViewImage(m)).then(m=>{f.bufferView=m})):f.uri=$c.getDataURL(d,s);let x=a.images.push(f)-1;return u[h]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:Fs[e.magFilter],minFilter:Fs[e.minFilter],wrapS:Fs[e.wrapS],wrapT:Fs[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let i=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof Pa&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,a)});let c=r.textures.push(a)-1;return s.textures.set(e,c),c}async processMaterialAsync(e){let t=this.cache,i=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);let s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(Yu(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(c,a),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let l={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(l,e.emissiveMap),s.emissiveTexture=l}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===hn&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});let o=i.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,i=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let y=0,b=e.material.length;y<b;y++)s.push(e.material[y].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=nn.LINES:e.isLineLoop?a=nn.LINE_LOOP:e.isLine?a=nn.LINE_STRIP:e.isPoints?a=nn.POINTS:a=e.material.wireframe?nn.LINES:nn.TRIANGLES;let c={},l={},u=[],h=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=o.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let g=null;for(let y in o.attributes){if(y.slice(0,5)==="morph")continue;let b=o.attributes[y];if(y=f[y]||y.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(y)||(y="_"+y),t.attributes.has(this.getUID(b))){l[y]=t.attributes.get(this.getUID(b));continue}g=null;let S=b.array;y==="JOINTS_0"&&!(S instanceof Uint16Array)&&!(S instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new qt(new Uint16Array(S),b.itemSize,b.normalized)):(S instanceof Uint32Array||S instanceof Int32Array)&&!y.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${y}" converted to type FLOAT.`),g=uo.Utils.toFloat32BufferAttribute(b));let E=this.processAccessor(g||b,o);E!==null&&(y.startsWith("_")||this.detectMeshQuantization(y,b),l[y]=E,t.attributes.set(this.getUID(b),E))}if(d!==void 0&&o.setAttribute("normal",d),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let y=[],b=[],T={};if(e.morphTargetDictionary!==void 0)for(let S in e.morphTargetDictionary)T[e.morphTargetDictionary[S]]=S;for(let S=0;S<e.morphTargetInfluences.length;++S){let E={},w=!1;for(let M in o.morphAttributes){if(M!=="position"&&M!=="normal"){w||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),w=!0);continue}let C=o.morphAttributes[M][S],I=M.toUpperCase(),U=o.attributes[M];if(t.attributes.has(this.getUID(C,!0))){E[I]=t.attributes.get(this.getUID(C,!0));continue}let k=C.clone();if(!o.morphTargetsRelative)for(let z=0,O=C.count;z<O;z++)for(let Q=0;Q<C.itemSize;Q++)Q===0&&k.setX(z,C.getX(z)-U.getX(z)),Q===1&&k.setY(z,C.getY(z)-U.getY(z)),Q===2&&k.setZ(z,C.getZ(z)-U.getZ(z)),Q===3&&k.setW(z,C.getW(z)-U.getW(z));E[I]=this.processAccessor(k,o),t.attributes.set(this.getUID(U,!0),E[I])}h.push(E),y.push(e.morphTargetInfluences[S]),e.morphTargetDictionary!==void 0&&b.push(T[S])}c.weights=y,b.length>0&&(c.extras={},c.extras.targetNames=b)}let x=Array.isArray(e.material);if(x&&o.groups.length===0)return null;let m=!1;if(x&&o.index===null){let y=[];for(let b=0,T=o.attributes.position.count;b<T;b++)y[b]=b;o.setIndex(y),m=!0}let p=x?e.material:[e.material],_=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let y=0,b=_.length;y<b;y++){let T={mode:a,attributes:l};if(this.serializeUserData(o,T),h.length>0&&(T.targets=h),o.index!==null){let E=this.getUID(o.index);(_[y].start!==void 0||_[y].count!==void 0)&&(E+=":"+_[y].start+":"+_[y].count),t.attributes.has(E)?T.indices=t.attributes.get(E):(T.indices=this.processAccessor(o.index,o,_[y].start,_[y].count),t.attributes.set(E,T.indices)),T.indices===null&&delete T.indices}let S=await this.processMaterialAsync(p[_[y].materialIndex]);S!==null&&(T.material=S),u.push(T)}m===!0&&o.setIndex(null),c.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(y){y.writeMesh&&y.writeMesh(e,c)});let v=i.meshes.push(c)-1;return t.meshes.set(r,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[Ug])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let s=e.split("_",1)[0];py[s]&&py[s].includes(i)&&(this.extensionsUsed[Ug]=!0,this.extensionsRequired[Ug]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,s={type:i?"orthographic":"perspective"};return i?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:Ga.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let i=this.json,s=this.nodeMap;i.animations||(i.animations=[]),e=uo.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let l=0;l<r.length;++l){let u=r[l],h=Tn.parseTrackName(u.name),f=Tn.findNode(t,h.nodeName),d=my[h.propertyName];if(h.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(h.objectIndex):f=void 0),!f||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let g=1,x=u.values.length/u.times.length;d===my.morphTargetInfluences&&(x/=f.morphTargetInfluences.length);let m;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",x/=3):u.getInterpolation()===Ca?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new qt(u.times,g)),output:this.processAccessor(new qt(u.values,x)),interpolation:m}),o.push({sampler:a.length-1,target:{node:s.get(f),path:d}})}let c={name:e.name||"clip_"+i.animations.length,samplers:a,channels:o};return this.serializeUserData(e,c),i.animations.push(c),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,s=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],c=new Float32Array(r.bones.length*16),l=new At;for(let h=0;h<r.bones.length;++h)a.push(i.get(r.bones[h])),l.copy(r.boneInverses[h]),l.multiply(e.bindMatrix).toArray(c,h*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new qt(c,16)),joints:a,skeleton:i.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(i.trs){let a=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();Yu(a,[0,0,0,1])||(r.rotation=a),Yu(c,[0,0,0])||(r.translation=c),Yu(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),_3(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(s.set(e,o),e.children.length>0){let a=[];for(let c=0,l=e.children.length;c<l;c++){let u=e.children[c];if(u.visible||i.onlyVisible===!1){let h=await this.processNodeAsync(u);h!==null&&a.push(h)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let c=e.children[o];if(c.visible||i.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new cs;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let i=[];for(let s=0;s<e.length;s++)e[s]instanceof cs?await this.processSceneAsync(e[s]):i.push(e[s]);i.length>0&&await this.processObjectsAsync(i);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},zg=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,s=i.json,r=i.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},kg=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Og=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Bg=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Vg=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Hg=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Gg=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Wg=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Xg=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(p3)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},qg=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Yg=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Zg=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},$g=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.bumpMap){let o={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Jg=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new At,l=new N,u=new kn,h=new N;for(let d=0;d<s.count;d++)s.getMatrixAt(d,c),c.decompose(l,u,h),l.toArray(r,d*3),u.toArray(o,d*4),h.toArray(a,d*3);let f={TRANSLATION:i.processAccessor(new qt(r,3)),ROTATION:i.processAccessor(new qt(o,4)),SCALE:i.processAccessor(new qt(a,3))};s.instanceColor&&(f._COLOR_0=i.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};uo.Utils={insertKeyframe:function(n,e){let i=n.getValueSize(),s=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),o=n.createInterpolant(new n.ValueBufferType(i)),a;if(n.times.length===0){s[0]=e;for(let c=0;c<i;c++)r[c]=0;a=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;s[0]=e,s.set(n.times,1),r.set(o.evaluate(e),0),r.set(n.values,i),a=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;s[s.length-1]=e,s.set(n.times,0),r.set(n.values,0),r.set(o.evaluate(e),n.values.length),a=s.length-1}else for(let c=0;c<n.times.length;c++){if(Math.abs(n.times[c]-e)<.001)return c;if(n.times[c]<e&&n.times[c+1]>e){s.set(n.times.slice(0,c+1),0),s[c+1]=e,s.set(n.times.slice(c+1),c+2),r.set(n.values.slice(0,(c+1)*i),0),r.set(o.evaluate(e),(c+1)*i),r.set(n.values.slice((c+1)*i),(c+2)*i),a=c+1;break}}return n.times=s,n.values=r,a},mergeMorphTargetTracks:function(n,e){let t=[],i={},s=n.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=Tn.parseTrackName(o.name),c=Tn.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(qc)}let l=c.morphTargetInfluences.length,u=c.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let h;if(i[c.uuid]===void 0){h=o.clone();let d=new h.ValueBufferType(l*h.times.length);for(let g=0;g<h.times.length;g++)d[g*l+u]=h.values[g];h.name=(a.nodeName||"")+".morphTargetInfluences",h.values=d,i[c.uuid]=h,t.push(h);continue}let f=o.createInterpolant(new o.ValueBufferType(1));h=i[c.uuid];for(let d=0;d<h.times.length;d++)h.values[d*l+u]=f.evaluate(h.times[d]);for(let d=0;d<o.times.length;d++){let g=this.insertKeyframe(h,o.times[d]);h.values[g*l+u]=o.values[d]}}return n.tracks=t,n},toFloat32BufferAttribute:function(n){let e=new qt(new Float32Array(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return e.array.set(n.array),e;for(let t=0,i=n.count;t<i;t++)for(let s=0;s<n.itemSize;s++)e.setComponent(t,s,n.getComponent(t,s));return e}};var Wi=Uint8Array,zs=Uint16Array,n0=Int32Array,i0=new Wi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),s0=new Wi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),_y=new Wi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ay=function(n,e){for(var t=new zs(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new n0(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},Ey=Ay(i0,2),w3=Ey.b,jg=Ey.r;w3[28]=258,jg[258]=28;var Cy=Ay(s0,0),vL=Cy.b,My=Cy.r,Qg=new zs(32768);for(wn=0;wn<32768;++wn)ho=(wn&43690)>>1|(wn&21845)<<1,ho=(ho&52428)>>2|(ho&13107)<<2,ho=(ho&61680)>>4|(ho&3855)<<4,Qg[wn]=((ho&65280)>>8|(ho&255)<<8)>>1;var ho,wn,Ju=(function(n,e,t){for(var i=n.length,s=0,r=new zs(e);s<i;++s)n[s]&&++r[n[s]-1];var o=new zs(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new zs(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],u=e-n[s],h=o[n[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Qg[h]>>c]=l}else for(a=new zs(i),s=0;s<i;++s)n[s]&&(a[s]=Qg[o[n[s]-1]++]>>15-n[s]);return a}),$a=new Wi(288);for(wn=0;wn<144;++wn)$a[wn]=8;var wn;for(wn=144;wn<256;++wn)$a[wn]=9;var wn;for(wn=256;wn<280;++wn)$a[wn]=7;var wn;for(wn=280;wn<288;++wn)$a[wn]=8;var wn,qd=new Wi(32);for(wn=0;wn<32;++wn)qd[wn]=5;var wn,S3=Ju($a,9,0);var T3=Ju(qd,5,0);var Ry=function(n){return(n+7)/8|0},Iy=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Wi(n.subarray(e,t))};var A3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Yd=function(n,e,t){var i=new Error(e||A3[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Yd),!t)throw i;return i};var fo=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Zu=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Kg=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var s=t.length,r=t.slice();if(!s)return{t:Ly,l:0};if(s==1){var o=new Wi(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(b,T){return b.f-T.f}),t.push({s:-1,f:25001});var a=t[0],c=t[1],l=0,u=1,h=2;for(t[0]={s:-1,f:a.f+c.f,l:a,r:c};u!=s-1;)a=t[t[l].f<t[h].f?l++:h++],c=t[l!=u&&t[l].f<t[h].f?l++:h++],t[u++]={s:-1,f:a.f+c.f,l:a,r:c};for(var f=r[0].s,i=1;i<s;++i)r[i].s>f&&(f=r[i].s);var d=new zs(f+1),g=e0(t[u-1],d,0);if(g>e){var i=0,x=0,m=g-e,p=1<<m;for(r.sort(function(T,S){return d[S.s]-d[T.s]||T.f-S.f});i<s;++i){var _=r[i].s;if(d[_]>e)x+=p-(1<<g-d[_]),d[_]=e;else break}for(x>>=m;x>0;){var v=r[i].s;d[v]<e?x-=1<<e-d[v]++-1:++i}for(;i>=0&&x;--i){var y=r[i].s;d[y]==e&&(--d[y],++x)}g=e}return{t:new Wi(d),l:g}},e0=function(n,e,t){return n.s==-1?Math.max(e0(n.l,e,t+1),e0(n.r,e,t+1)):e[n.s]=t},by=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new zs(++e),i=0,s=n[0],r=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==s&&a!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=n[a]}return{c:t.subarray(0,i),n:e}},$u=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},Py=function(n,e,t){var i=t.length,s=Ry(e+2);n[s]=i&255,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=t[r];return(s+4+i)*8},wy=function(n,e,t,i,s,r,o,a,c,l,u){fo(e,u++,t),++s[256];for(var h=Kg(s,15),f=h.t,d=h.l,g=Kg(r,15),x=g.t,m=g.l,p=by(f),_=p.c,v=p.n,y=by(x),b=y.c,T=y.n,S=new zs(19),E=0;E<_.length;++E)++S[_[E]&31];for(var E=0;E<b.length;++E)++S[b[E]&31];for(var w=Kg(S,7),M=w.t,C=w.l,I=19;I>4&&!M[_y[I-1]];--I);var U=l+5<<3,k=$u(s,$a)+$u(r,qd)+o,z=$u(s,f)+$u(r,x)+o+14+3*I+$u(S,M)+2*S[16]+3*S[17]+7*S[18];if(c>=0&&U<=k&&U<=z)return Py(e,u,n.subarray(c,c+l));var O,Q,Z,fe;if(fo(e,u,1+(z<k)),u+=2,z<k){O=Ju(f,d,0),Q=f,Z=Ju(x,m,0),fe=x;var be=Ju(M,C,0);fo(e,u,v-257),fo(e,u+5,T-1),fo(e,u+10,I-4),u+=14;for(var E=0;E<I;++E)fo(e,u+3*E,M[_y[E]]);u+=3*I;for(var ie=[_,b],de=0;de<2;++de)for(var ee=ie[de],E=0;E<ee.length;++E){var ae=ee[E]&31;fo(e,u,be[ae]),u+=M[ae],ae>15&&(fo(e,u,ee[E]>>5&127),u+=ee[E]>>12)}}else O=S3,Q=$a,Z=T3,fe=qd;for(var E=0;E<a;++E){var H=i[E];if(H>255){var ae=H>>18&31;Zu(e,u,O[ae+257]),u+=Q[ae+257],ae>7&&(fo(e,u,H>>23&31),u+=i0[ae]);var F=H&31;Zu(e,u,Z[F]),u+=fe[F],F>3&&(Zu(e,u,H>>5&8191),u+=s0[F])}else Zu(e,u,O[H]),u+=Q[H]}return Zu(e,u,O[256]),u+Q[256]},E3=new n0([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Ly=new Wi(0),C3=function(n,e,t,i,s,r){var o=r.z||n.length,a=new Wi(i+o+5*(1+Math.ceil(o/7e3))+s),c=a.subarray(i,a.length-s),l=r.l,u=(r.r||0)&7;if(e){u&&(c[0]=r.r>>3);for(var h=E3[e-1],f=h>>13,d=h&8191,g=(1<<t)-1,x=r.p||new zs(32768),m=r.h||new zs(g+1),p=Math.ceil(t/3),_=2*p,v=function(_e){return(n[_e]^n[_e+1]<<p^n[_e+2]<<_)&g},y=new n0(25e3),b=new zs(288),T=new zs(32),S=0,E=0,w=r.i||0,M=0,C=r.w||0,I=0;w+2<o;++w){var U=v(w),k=w&32767,z=m[U];if(x[k]=z,m[U]=k,C<=w){var O=o-w;if((S>7e3||M>24576)&&(O>423||!l)){u=wy(n,c,0,y,b,T,E,M,I,w-I,u),M=S=E=0,I=w;for(var Q=0;Q<286;++Q)b[Q]=0;for(var Q=0;Q<30;++Q)T[Q]=0}var Z=2,fe=0,be=d,ie=k-z&32767;if(O>2&&U==v(w-ie))for(var de=Math.min(f,O)-1,ee=Math.min(32767,w),ae=Math.min(258,O);ie<=ee&&--be&&k!=z;){if(n[w+Z]==n[w+Z-ie]){for(var H=0;H<ae&&n[w+H]==n[w+H-ie];++H);if(H>Z){if(Z=H,fe=ie,H>de)break;for(var F=Math.min(ie,H-2),V=0,Q=0;Q<F;++Q){var $=w-ie+Q&32767,ce=x[$],ge=$-ce&32767;ge>V&&(V=ge,z=$)}}}k=z,z=x[k],ie+=k-z&32767}if(fe){y[M++]=268435456|jg[Z]<<18|My[fe];var Ue=jg[Z]&31,Qe=My[fe]&31;E+=i0[Ue]+s0[Qe],++b[257+Ue],++T[Qe],C=w+Z,++S}else y[M++]=n[w],++b[n[w]]}}for(w=Math.max(w,C);w<o;++w)y[M++]=n[w],++b[n[w]];u=wy(n,c,l,y,b,T,E,M,I,w-I,u),l||(r.r=u&7|c[u/8|0]<<3,u-=7,r.h=m,r.p=x,r.i=w,r.w=C)}else{for(var w=r.w||0;w<o+l;w+=65535){var L=w+65535;L>=o&&(c[u/8|0]=l,L=o),u=Py(c,u+1,n.subarray(w,L))}r.i=o}return Iy(a,0,i+Ry(u)+s)},R3=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),I3=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=R3[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var P3=function(n,e,t,i,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),o=new Wi(r.length+n.length);o.set(r),o.set(n,r.length),n=o,s.w=r.length}return C3(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,s)},Dy=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Gi=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};function L3(n,e){return P3(n,e||{},0,0)}var Uy=function(n,e,t,i){for(var s in n){var r=n[s],o=e+s,a=i;Array.isArray(r)&&(a=Dy(i,r[1]),r=r[0]),r instanceof Wi?t[o]=[r,a]:(t[o+="/"]=[new Wi(0),a],Uy(r,o,t,i))}},Sy=typeof TextEncoder<"u"&&new TextEncoder,D3=typeof TextDecoder<"u"&&new TextDecoder,U3=0;try{D3.decode(Ly,{stream:!0}),U3=1}catch{}function Ku(n,e){if(e){for(var t=new Wi(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(Sy)return Sy.encode(n);for(var s=n.length,r=new Wi(n.length+(n.length>>1)),o=0,a=function(u){r[o++]=u},i=0;i<s;++i){if(o+5>r.length){var c=new Wi(o+8+(s-i<<1));c.set(r),r=c}var l=n.charCodeAt(i);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|n.charCodeAt(++i)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return Iy(r,0,o)}var t0=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&Yd(9),e+=i+4}return e},Ty=function(n,e,t,i,s,r,o,a){var c=i.length,l=t.extra,u=a&&a.length,h=t0(l);Gi(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(r<0&&8),n[e++]=s&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&Yd(10),Gi(n,e,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,r!=-1&&(Gi(n,e,t.crc),Gi(n,e+4,r<0?-r-2:r),Gi(n,e+8,t.size)),Gi(n,e+12,c),Gi(n,e+14,h),e+=16,o!=null&&(Gi(n,e,u),Gi(n,e+6,t.attrs),Gi(n,e+10,o),e+=14),n.set(i,e),e+=c,h)for(var g in l){var x=l[g],m=x.length;Gi(n,e,+g),Gi(n,e+2,m),n.set(x,e+4),e+=4+m}return u&&(n.set(a,e),e+=u),e},N3=function(n,e,t,i,s){Gi(n,e,101010256),Gi(n,e+8,t),Gi(n,e+10,t),Gi(n,e+12,i),Gi(n,e+16,s)};function Ny(n,e){e||(e={});var t={},i=[];Uy(n,"",t,e);var s=0,r=0;for(var o in t){var a=t[o],c=a[0],l=a[1],u=l.level==0?0:8,h=Ku(o),f=h.length,d=l.comment,g=d&&Ku(d),x=g&&g.length,m=t0(l.extra);f>65535&&Yd(11);var p=u?L3(c,l):c,_=p.length,v=I3();v.p(c),i.push(Dy(l,{size:c.length,crc:v.d(),c:p,f:h,m:g,u:f!=o.length||g&&d.length!=x,o:s,compression:u})),s+=30+f+m+_,r+=76+2*(f+m)+(x||0)+_}for(var y=new Wi(r+22),b=s,T=r-s,S=0;S<i.length;++S){var h=i[S];Ty(y,h.o,h,h.f,h.u,h.c.length);var E=30+h.f.length+t0(h.extra);y.set(h.c,h.o+E),Ty(y,s,h,h.f,h.u,h.c.length,h.o,h.m),s+=16+E+(h.m?h.m.length:0)}return N3(y,s,i.length,T,b),y}var us=class{constructor(e,t="",i=[],s=[]){this.name=e,this.type=t,this.metadata=i,this.properties=s,this.children=[]}addMetadata(e,t){this.metadata.push({key:e,value:t})}addProperty(e,t=[]){this.properties.push({property:e,metadata:t})}addChild(e){this.children.push(e)}toString(e=0){let t="	".repeat(e),i=this.metadata.map(u=>{let h=u.key,f=u.value;if(Array.isArray(f)){let d=[];return d.push(`${h} = {`),f.forEach(g=>{d.push(`${t}		${g}`)}),d.push(`${t}	}`),d.join(`
`)}else return`${h} = ${f}`}),s=i.length?` (
${i.map(u=>`${t}	${u}`).join(`
`)}
${t})`:"",r=this.properties.map(u=>{let h=u.property,f=u.metadata.length?` (
${u.metadata.map(d=>`${t}		${d}`).join(`
`)}
${t}	)`:"";return`${t}	${h}${f}`}),o=this.children.map(u=>u.toString(e+1)),a=[];if(r.length>0&&a.push(...r),o.length>0){r.length>0&&a.push("");for(let u=0;u<o.length;u++)a.push(o[u]),u<o.length-1&&a.push("")}let c=a.join(`
`),l=this.type?this.type+" ":"";return`${t}def ${l}"${this.name}"${s}
${t}{
${c}
${t}}`}},$d=class{constructor(){this.textureUtils=null}setTextureUtils(e){this.textureUtils=e}parse(e,t,i,s){this.parseAsync(e,s).then(t).catch(i)}async parseAsync(e,t={}){t=Object.assign({ar:{anchoring:{type:"plane"},planeAnchoring:{alignment:"horizontal"}},includeAnchoringProperties:!0,onlyVisible:!0,quickLookCompatible:!1,maxTextureSize:1024},t);let i=new Set,s={},r="model.usda";s[r]=null;let o=new us("Root","Xform"),a=new us("Scenes","Scope");a.addMetadata("kind",'"sceneLibrary"'),o.addChild(a);let c="Scene",l=new us(c,"Xform");l.addMetadata("customData",["bool preliminary_collidesWithEnvironment = 0",`string sceneName = "${c}"`]),l.addMetadata("sceneName",`"${c}"`),t.includeAnchoringProperties&&(l.addProperty(`token preliminary:anchoring:type = "${t.ar.anchoring.type}"`),l.addProperty(`token preliminary:planeAnchoring:alignment = "${t.ar.planeAnchoring.alignment}"`)),a.addChild(l);let u,h={},f={};By(e,l,h,i,s,t);let d=G3(h,f,t.quickLookCompatible);u=Oy()+`
`+o.toString()+`

`+d.toString(),s[r]=Ku(u),u=null;for(let x in f){let m=f[x];if(m.isCompressedTexture===!0){if(this.textureUtils===null)throw new Error("THREE.USDZExporter: setTextureUtils() must be called to process compressed textures.");m=await this.textureUtils.decompress(m)}let p=F3(m.image,m.flipY,t.maxTextureSize),_=await new Promise(v=>p.toBlob(v,"image/png",1));s[`textures/Texture_${x}.png`]=new Uint8Array(await _.arrayBuffer())}let g=0;for(let x in s){let m=s[x],p=34+x.length;g+=p;let _=g&63;if(_!==4){let v=64-_,y=new Uint8Array(v);s[x]=[m,{extra:{12345:y}}]}g=m.length}return Ny(s,{level:0})}};function ky(n,e){let t=n.name;return t=t.replace(/[^A-Za-z0-9_]/g,""),/^[0-9]/.test(t)&&(t="_"+t),t===""&&(n.isCamera?t="Camera":t="Object"),e.has(t)&&(t=t+"_"+n.id),e.add(t),t}function F3(n,e,t){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){let i=t/Math.max(n.width,n.height),s=document.createElement("canvas");s.width=n.width*Math.min(1,i),s.height=n.height*Math.min(1,i);let r=s.getContext("2d");return e===!0&&(r.translate(0,s.height),r.scale(1,-1)),r.drawImage(n,0,0,s.width,s.height),s}else throw new Error("THREE.USDZExporter: No valid image data found. Unable to process texture.")}var bs=7;function Oy(){return`#usda 1.0
(
	customLayerData = {
		string creator = "Three.js USDZExporter"
	}
	defaultPrim = "Root"
	metersPerUnit = 1
	upAxis = "Y"
)
`}function By(n,e,t,i,s,r){for(let o=0,a=n.children.length;o<a;o++){let c=n.children[o];if(c.visible===!1&&r.onlyVisible===!0)continue;let l;if(c.isMesh){let u=c.geometry,h=c.material;if(h.isMeshStandardMaterial){let f="geometries/Geometry_"+u.id+".usda";if(!(f in s)){let d=k3(u);s[f]=Ku(Oy()+`
`+d.toString())}h.uuid in t||(t[h.uuid]=h),l=z3(c,u,t[h.uuid],i)}else console.warn("THREE.USDZExporter: Unsupported material type (USDZ only supports MeshStandardMaterial)",c)}else c.isCamera?l=q3(c,i):l=Vy(c,i);l&&(e.addChild(l),By(c,l,t,i,s,r))}}function Vy(n,e){let t=ky(n,e),i=Hy(n.matrix);n.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n);let s=new us(t,"Xform");return s.addProperty(`matrix4d xformOp:transform = ${i}`),s.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]'),s}function z3(n,e,t,i){let s=Vy(n,i);return s.addMetadata("prepend references",`@./geometries/Geometry_${e.id}.usda@</Geometry>`),s.addMetadata("prepend apiSchemas",'["MaterialBindingAPI"]'),s.addProperty(`rel material:binding = </Materials/Material_${t.id}>`),s}function Hy(n){let e=n.elements;return`( ${Zd(e,0)}, ${Zd(e,4)}, ${Zd(e,8)}, ${Zd(e,12)} )`}function Zd(n,e){return`(${n[e+0]}, ${n[e+1]}, ${n[e+2]}, ${n[e+3]})`}function k3(n){let e=new us("Geometry"),t=O3(n);return e.addChild(t),e}function O3(n){let e="Geometry",t=n.attributes,i=t.position.count,s=new us(e,"Mesh");s.addProperty(`int[] faceVertexCounts = [${B3(n)}]`),s.addProperty(`int[] faceVertexIndices = [${V3(n)}]`),s.addProperty(`normal3f[] normals = [${r0(t.normal,i)}]`,['interpolation = "vertex"']),s.addProperty(`point3f[] points = [${r0(t.position,i)}]`);for(let o=0;o<4;o++){let a=o>0?o:"",c=t["uv"+a];c!==void 0&&s.addProperty(`texCoord2f[] primvars:st${a} = [${H3(c)}]`,['interpolation = "vertex"'])}let r=t.color;return r!==void 0&&s.addProperty(`color3f[] primvars:displayColor = [${r0(r,i)}]`,['interpolation = "vertex"']),s.addProperty('uniform token subdivisionScheme = "none"'),s}function B3(n){let e=n.index!==null?n.index.count:n.attributes.position.count;return Array(e/3).fill(3).join(", ")}function V3(n){let e=n.index,t=[];if(e!==null)for(let i=0;i<e.count;i++)t.push(e.getX(i));else{let i=n.attributes.position.count;for(let s=0;s<i;s++)t.push(s)}return t.join(", ")}function r0(n,e){if(n===void 0)return console.warn("USDZExporter: Normals missing."),Array(e).fill("(0, 0, 0)").join(", ");let t=[];for(let i=0;i<n.count;i++){let s=n.getX(i),r=n.getY(i),o=n.getZ(i);t.push(`(${s.toPrecision(bs)}, ${r.toPrecision(bs)}, ${o.toPrecision(bs)})`)}return t.join(", ")}function H3(n){let e=[];for(let t=0;t<n.count;t++){let i=n.getX(t),s=n.getY(t);e.push(`(${i.toPrecision(bs)}, ${1-s.toPrecision(bs)})`)}return e.join(", ")}function G3(n,e,t=!1){let i=new us("Materials");for(let s in n){let r=n[s];i.addChild(W3(r,e,t))}return i}function W3(n,e,t=!1){let i=new us(`Material_${n.id}`,"Material");function s(o,a,c){let l=o.source.id+"_"+o.flipY;e[l]=o;let u=o.channel>0?"st"+o.channel:"st",h={1e3:"repeat",1001:"clamp",1002:"mirror"},f=o.repeat.clone(),d=o.offset.clone(),g=o.rotation,x=Math.sin(g),m=Math.cos(g);d.y=1-d.y-f.y,t?(d.x=d.x/f.x,d.y=d.y/f.y,d.x+=x/f.x,d.y+=m-1):(d.x+=x*f.x,d.y+=(1-m)*f.y);let p=new us(`PrimvarReader_${a}`,"Shader");p.addProperty('uniform token info:id = "UsdPrimvarReader_float2"'),p.addProperty("float2 inputs:fallback = (0.0, 0.0)"),p.addProperty(`token inputs:varname = "${u}"`),p.addProperty("float2 outputs:result");let _=new us(`Transform2d_${a}`,"Shader");_.addProperty('uniform token info:id = "UsdTransform2d"'),_.addProperty(`token inputs:in.connect = </Materials/Material_${n.id}/PrimvarReader_${a}.outputs:result>`),_.addProperty(`float inputs:rotation = ${(g*(180/Math.PI)).toFixed(bs)}`),_.addProperty(`float2 inputs:scale = ${zy(f)}`),_.addProperty(`float2 inputs:translation = ${zy(d)}`),_.addProperty("float2 outputs:result");let v=new us(`Texture_${o.id}_${a}`,"Shader");return v.addProperty('uniform token info:id = "UsdUVTexture"'),v.addProperty(`asset inputs:file = @textures/Texture_${l}.png@`),v.addProperty(`float2 inputs:st.connect = </Materials/Material_${n.id}/Transform2d_${a}.outputs:result>`),c!==void 0&&v.addProperty(`float4 inputs:scale = ${X3(c)}`),v.addProperty(`token inputs:sourceColorSpace = "${o.colorSpace===Ns?"raw":"sRGB"}"`),v.addProperty(`token inputs:wrapS = "${h[o.wrapS]}"`),v.addProperty(`token inputs:wrapT = "${h[o.wrapT]}"`),v.addProperty("float outputs:r"),v.addProperty("float outputs:g"),v.addProperty("float outputs:b"),v.addProperty("float3 outputs:rgb"),(n.transparent||n.alphaTest>0)&&v.addProperty("float outputs:a"),[p,_,v]}n.side===hn&&console.warn("THREE.USDZExporter: USDZ does not support double sided materials",n);let r=new us("PreviewSurface","Shader");if(r.addProperty('uniform token info:id = "UsdPreviewSurface"'),n.map!==null?(r.addProperty(`color3f inputs:diffuseColor.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:rgb>`),n.transparent?r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`):n.alphaTest>0&&(r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`),r.addProperty(`float inputs:opacityThreshold = ${n.alphaTest}`)),s(n.map,"diffuse",n.color).forEach(a=>i.addChild(a))):r.addProperty(`color3f inputs:diffuseColor = ${Fy(n.color)}`),n.emissiveMap!==null){r.addProperty(`color3f inputs:emissiveColor.connect = </Materials/Material_${n.id}/Texture_${n.emissiveMap.id}_emissive.outputs:rgb>`);let o=new at(n.emissive.r*n.emissiveIntensity,n.emissive.g*n.emissiveIntensity,n.emissive.b*n.emissiveIntensity);s(n.emissiveMap,"emissive",o).forEach(c=>i.addChild(c))}else n.emissive.getHex()>0&&r.addProperty(`color3f inputs:emissiveColor = ${Fy(n.emissive)}`);if(n.normalMap!==null&&(r.addProperty(`normal3f inputs:normal.connect = </Materials/Material_${n.id}/Texture_${n.normalMap.id}_normal.outputs:rgb>`),s(n.normalMap,"normal").forEach(a=>i.addChild(a))),n.aoMap!==null){r.addProperty(`float inputs:occlusion.connect = </Materials/Material_${n.id}/Texture_${n.aoMap.id}_occlusion.outputs:r>`);let o=new at(n.aoMapIntensity,n.aoMapIntensity,n.aoMapIntensity);s(n.aoMap,"occlusion",o).forEach(c=>i.addChild(c))}if(n.roughnessMap!==null){r.addProperty(`float inputs:roughness.connect = </Materials/Material_${n.id}/Texture_${n.roughnessMap.id}_roughness.outputs:g>`);let o=new at(n.roughness,n.roughness,n.roughness);s(n.roughnessMap,"roughness",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:roughness = ${n.roughness}`);if(n.metalnessMap!==null){r.addProperty(`float inputs:metallic.connect = </Materials/Material_${n.id}/Texture_${n.metalnessMap.id}_metallic.outputs:b>`);let o=new at(n.metalness,n.metalness,n.metalness);s(n.metalnessMap,"metallic",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:metallic = ${n.metalness}`);if(n.alphaMap!==null?(r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.alphaMap.id}_opacity.outputs:r>`),r.addProperty("float inputs:opacityThreshold = 0.0001"),s(n.alphaMap,"opacity").forEach(a=>i.addChild(a))):r.addProperty(`float inputs:opacity = ${n.opacity}`),n.isMeshPhysicalMaterial){if(n.clearcoatMap!==null){r.addProperty(`float inputs:clearcoat.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatMap.id}_clearcoat.outputs:r>`);let o=new at(n.clearcoat,n.clearcoat,n.clearcoat);s(n.clearcoatMap,"clearcoat",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:clearcoat = ${n.clearcoat}`);if(n.clearcoatRoughnessMap!==null){r.addProperty(`float inputs:clearcoatRoughness.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatRoughnessMap.id}_clearcoatRoughness.outputs:g>`);let o=new at(n.clearcoatRoughness,n.clearcoatRoughness,n.clearcoatRoughness);s(n.clearcoatRoughnessMap,"clearcoatRoughness",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:clearcoatRoughness = ${n.clearcoatRoughness}`);r.addProperty(`float inputs:ior = ${n.ior}`)}return r.addProperty("int inputs:useSpecularWorkflow = 0"),r.addProperty("token outputs:surface"),i.addChild(r),i.addProperty(`token outputs:surface.connect = </Materials/Material_${n.id}/PreviewSurface.outputs:surface>`),i}function Fy(n){return`(${n.r}, ${n.g}, ${n.b})`}function X3(n){return`(${n.r}, ${n.g}, ${n.b}, 1.0)`}function zy(n){return`(${n.x}, ${n.y})`}function q3(n,e){let t=ky(n,e),i=Hy(n.matrix);n.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n);let s=new us(t,"Camera");s.addProperty(`matrix4d xformOp:transform = ${i}`),s.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]');let r=n.isOrthographicCamera?"orthographic":"perspective";s.addProperty(`token projection = "${r}"`);let o=`(${n.near.toPrecision(bs)}, ${n.far.toPrecision(bs)})`;s.addProperty(`float2 clippingRange = ${o}`);let a;n.isOrthographicCamera?a=((Math.abs(n.left)+Math.abs(n.right))*10).toPrecision(bs):a=n.getFilmWidth().toPrecision(bs),s.addProperty(`float horizontalAperture = ${a}`);let c;if(n.isOrthographicCamera?c=((Math.abs(n.top)+Math.abs(n.bottom))*10).toPrecision(bs):c=n.getFilmHeight().toPrecision(bs),s.addProperty(`float verticalAperture = ${c}`),n.isPerspectiveCamera){let l=n.getFocalLength().toPrecision(bs);s.addProperty(`float focalLength = ${l}`);let u=n.focus.toPrecision(bs);s.addProperty(`float focusDistance = ${u}`)}return s}function ju(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new An,l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Gy(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=Gy(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Gy(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new qt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var po=Object.freeze({width:210,height:297,caliper:.175}),Wy=po.width/po.height,Xy=2.8,Ja=Xy*Wy,gn=2/Wy,o0=po.caliper*Xy/po.height,Jo=po.caliper*2/po.width,Cr=Object.freeze({curve:12,open:0,flexLeaf:37,translucency:12,exposure:100});function qy(n,e,t){let i=new Float64Array(n+1),s=new Float64Array(n+1),r=o=>t[3*o];return(o,a,c,l)=>{for(let u=0;u<=e;u++){let h=u*(n+1),f=r(h),d=a[h];s[0]=d;for(let x=1;x<=n;x++){let m=r(h+x)-r(h+x-1);s[x]=a[h+x];let p=s[x]-s[x-1]+m*l;i[x]=i[x-1]+Math.sqrt(m*m*c*c+p*p)}let g=Ja/i[n];o[h]=f;for(let x=1,m=1;x<=n;x++){let p=x*i[n]/n;for(;m<n&&i[m]<p;)m++;let _=(p-i[m-1])/(i[m]-i[m-1]);o[h+x]=f+g*(r(h+m-1)*(1-_)+r(h+m)*_-f),a[h+x]=d+g*(s[m-1]*(1-_)+s[m]*_-d)}}}}function Y3(n,e,t){if(!t||!t.w)return 0;let i=(.5+.5*n*t.w)**2;return t.x*i+(e>0?t.y:t.z)*i*i*(e/(gn*.5))**4}function Ka(n,e,t,i,s=!1){let r=i.curl.value,o=i.twist.value;for(let a=0;a<n.count;a++){let c=n.getX(a),l=n.getY(a),u=n.getZ(a)+Y3(c,l,i.flexure?.value),h=r+o*l;t&&t.setXY(a,(s?-.5:.5)*c+.5,l/gn+.5),Math.abs(h)<1e-4?e.setXYZ(a,c,l,u):e.setXYZ(a,Math.sin(h*c)/h,l,u+2*Math.sin(h*c*.5)**2/h)}}function ja(n,e){if(!e||e.x<=.001)return!1;let{x:t,y:i}=e;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s);n.setZ(s,n.getZ(s)+t*(.72*Math.sin(r*.68+o*.28-i*1.27)+.32*Math.sin(o*.94-r*.16+i*.8)))}return!0}var Yy=new WeakMap;function Z3(n,e){if(!n?.userData.cut||!n.image?.getContext)return!0;let t=n.image,{width:i,height:s}=t,r=Yy.get(t);if(!r){let c=t.getContext("2d").getImageData(0,0,i,s).data;r=new Uint8Array(i*s);for(let l=0;l<r.length;l++)r[l]=c[l*4+3];Yy.set(t,r)}let o=Math.min(i-1,Math.max(0,Math.floor(i*e.x))),a=Math.min(s-1,Math.max(0,Math.floor(s*(1-e.y))));return r[a*i+o]>=118}function Zy(n,e,t){let i=n.clone(),{position:s,uv:r}=i.attributes,o=new Vt(i,e[0]?.material);i.deleteAttribute("normal");let a=i.boundingSphere=new dr,c=[],l=gn/2;function u(h){let f=null;for(let d=0;d<e.length;d++){let g=e[d];if(!g.visible)continue;let{matrixWorld:x,scale:m,material:p}=g,_=p.uniforms,v=_.cloth.value,y=p.transparent?g.renderOrder:0;if(f&&y<f.order)continue;let b=_.flexure?.value,T=(b?Math.abs(b.x)+Math.max(Math.abs(b.y),Math.abs(b.z)):0)+(Math.abs(_.curl.value)+l*Math.abs(_.twist.value))*.5;if(a.center.setFromMatrixPosition(x),a.radius=Math.hypot(m.x,l*m.y,(T+.002)*m.z)+1.04*v.x,!!h.ray.intersectsSphere(a)&&!(f&&y===f.order&&a.center.distanceTo(h.ray.origin)>f.distance+a.radius)){Ka(g.geometry.attributes.position,s,t[d].userData.cut?r:null,_),s.applyMatrix4(x),ja(s,v),c.length=0,o.raycast(h,c);for(let S of c)f&&y===f.order&&f.distance<=S.distance||Z3(t[d],S.uv)&&(f={object:g,distance:S.distance,order:y,back:S.faceIndex*3>=n.groups[5].start})}}return f}return{pick:u,dispose:()=>i.dispose()}}function $3(n){let e=n.map(({pts:i,r:s})=>{let r=new ls(i.map(o=>new N(...o)),!1,"catmullrom",.5);return new to(r,Math.max(7,Math.ceil(r.getLength()/.012)),s,6,!1)}),t=ju(e);for(let i of e)i.dispose();return t.deleteAttribute("uv"),t}function J3(n,[e,t],i=!1){let s=p=>Math.max(1,Math.floor(p/(i?24:64)));function r(p){let _=[];for(let v=0;v<p;v+=v<5||v>p-7?1:s(p))_.push(v);return _.push(p),_}let o=r(e),a=r(t),c=a.flatMap(p=>o.map(_=>p*(e+1)+_)),l=new An;i&&(l.sourceIndices=c);for(let p of["position","normal","uv","color"]){let _=n.attributes[p];if(!_)continue;let v=new qt(new Float32Array(c.length*_.itemSize),_.itemSize);c.forEach((y,b)=>v.copyAt(b,_,y)),l.setAttribute(p,v)}let u=n.index.array,h=p=>[p%(e+1),Math.floor(p/(e+1))],[f,d,g]=[u[0],u[1],u[2]].map(h),x=(d[0]-f[0])*(g[1]-f[1])<(d[1]-f[1])*(g[0]-f[0]),m=[];for(let p=0;p<a.length-1;p++)for(let _=0;_<o.length-1;_++){let v=p*o.length+_,y=v+o.length;x?m.push(v,y,v+1,y,y+1,v+1):m.push(v,v+1,y,y,v+1,y+1)}return l.setIndex(m),l}function $y(n){n.index||n.setIndex(Array.from({length:n.attributes.position.count},(t,i)=>i));let e=n.index.array;for(let t=0;t<e.length;t+=3){let i=e[t];e[t]=e[t+1],e[t+1]=i}return n.computeVertexNormals(),n}function K3(n){let e=n.attributes.normal,t=new N;for(let i=0;i<e.count;i++)t.fromBufferAttribute(e,i),t.lengthSq()<1e-8?t.set(0,0,1):t.normalize(),e.setXYZ(i,t.x,t.y,t.z)}function j3(n,e){if(!e?.userData.cut&&!n?.userData.cut)return n;let t=document.createElement("canvas"),i=n?.image||e.image;t.width=i.width,t.height=i.height;let s=t.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,t.width,t.height),n?.image&&s.drawImage(i,0,0),e.userData.cut&&(s.globalCompositeOperation="destination-in",s.translate(t.width,0),s.scale(-1,1),s.drawImage(e.image,0,0,t.width,t.height));let r=new Ds(t);return r.colorSpace=Un,r.userData.poseOnly=!0,r}function Jd(n,e,t=!1,i=!1,s=n.geometry){let r=n.material;if(!s.attributes.position||r.visible===!1)return;let o=r.uniforms?.ink,a=n.name==="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442";if(r.isShaderMaterial&&!o&&!a||n.name==="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"||!s.drawRange.count)return;let{grid:c,yarns:l}=n.userData,u=l?.length?$3(l):c?J3(s,c,i):s.clone(),{position:h,uv:f}=u.attributes;if(!c&&!l&&s.index&&Number.isFinite(s.drawRange.count)){let{start:v,count:y}=s.drawRange;if(!y)return;u.setIndex(Array.from(s.index.array.slice(v,v+y))),u.setDrawRange(0,1/0)}if(u.clearGroups(),o){let v=r.uniforms,y=s.groups[5];if(y&&u.index){let b=u.index.array;u.setIndex(Array.from(t?b.slice(y.start,y.start+y.count):b.slice(0,y.start)))}Ka(h,h,f,v,t),u.computeVertexNormals()}r.side===fi&&$y(u),u.attributes.normal||u.computeVertexNormals();let d=r.uniforms,g=t?j3(d.joinSide.value?d.otherHalf.value:d.hasBack.value?d.verso.value:null,o.value):o?.value??r.map,x=r.color?.clone()||d?.paperTint?.value?.clone()||new at(a?e.thread:16777215),m=["\u0421\u0440\u0435\u0437","\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432","\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439"].includes(n.name);m&&e.design.build.edge!=="paper"&&x.set(e.design.build.ink);let p=new dn({color:x,side:r.side===hn&&!l?hn:vs,roughness:r.roughness??.79,metalness:m&&e.design.build.edge==="foil"?.68:r.metalness??0,transparent:r.transparent,opacity:r.opacity,alphaTest:o?.value?.userData.cut?.46:r.alphaTest||0,vertexColors:!!(r.vertexColors&&u.attributes.color)});f&&g?.image&&!g.isDataTexture&&g.image.width>1&&g.image.height>1&&(p.map=g);let _=new Vt(u,p);return _.name=n.name+(t?" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442":""),i||u.applyMatrix4(n.matrixWorld),!i&&o&&ja(h,d.cloth?.value)&&u.computeVertexNormals(),K3(u),_}function Jy(n,e,t){let i=new _n;i.name="Sdvig";for(let a of n)a?.visible&&(a.updateWorldMatrix(!0,!0),a.traverseVisible(c=>{if(!c.isMesh||c.isInstancedMesh||!c.geometry)return;let l=Jd(c,e);l&&i.add(l),l&&c.material.uniforms?.ink&&i.add(Jd(c,e,!0))}));if(!i.children.length)throw Error("\u0414\u043B\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430 \u0432\u044B\u0431\u0435\u0440\u0438 \u043A\u043D\u0438\u0433\u0443 \u0438\u043B\u0438 \u0440\u0430\u0437\u043B\u0451\u0442.");let s=t/1e3;i.rotation.x=-Math.PI*.5,i.scale.setScalar(s),i.updateMatrixWorld(!0);let r=new _s().setFromObject(i,!0),o=r.getCenter(new N);return i.position.set(-o.x,-r.min.y,-o.z),i.updateMatrixWorld(!0),i}function Ky(n){for(let e of n.children)e.material.map?.userData.poseOnly&&e.material.map.dispose(),e.geometry.dispose(),e.material.dispose();n.removeFromParent(),n.clear()}async function jy(n,e){let t=new cs;t.add(n),t.updateMatrixWorld(!0);try{if(e==="usdz"){for(let o of n.children){if(o.material.side!==hn)continue;let a=o.geometry,c=$y(a.clone());a.index||a.setIndex(Array.from({length:a.attributes.position.count},(l,u)=>u)),o.geometry=ju([a,c]),o.material.side=vs,a.dispose(),c.dispose()}let r=await new $d().parseAsync(t,{quickLookCompatible:!0,maxTextureSize:1536});return new Blob([r],{type:"model/vnd.usdz+zip"})}let i=await new uo().parseAsync(t,{binary:!0,maxTextureSize:2048});return new Blob([i],{type:"model/gltf-binary"})}finally{Ky(n)}}var Qu;function a0(){Qu?.()}function Qy(n,e){a0();let t=document.createElement("button");t.textContent="\u041D\u0430\u0439\u0442\u0438 \u0441\u0442\u043E\u043B \u0432 AR";let i=document.createElement("button");i.textContent="\u041E\u0442\u043C\u0435\u043D\u0430";let s=document.createElement("div");s.className="guideBar",s.style.zIndex="101",s.append(t,i),document.body.appendChild(s);let r=!1,o=()=>{r||(r=!0,Qu===o&&(Qu=null),window.removeEventListener("pagehide",o),s.remove(),Ky(n))};Qu=o,window.addEventListener("pagehide",o,{once:!0}),i.onclick=o,t.onclick=async()=>{if(r||t.disabled)return;t.disabled=i.disabled=!0,t.textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 AR\u2026";let a,c,l,u,h=!1,f=()=>{h||(h=!0,l?.cancel(),c?.setAnimationLoop(null),u?.material.dispose(),u?.geometry.dispose(),c?.dispose(),o())};try{if(!navigator.xr)throw Error();if(a=await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["hit-test"],optionalFeatures:["local-floor"]}),a.addEventListener("end",f,{once:!0}),r){await a.end();return}if(Qu=null,s.remove(),c=new ul({antialias:!0,alpha:!0}),c.xr.enabled=!0,c.xr.setReferenceSpaceType("local"),await c.xr.setSession(a),h)return;let d=await a.requestReferenceSpace("viewer");if(h)return;if(l=await a.requestHitTestSource({space:d}),h){l.cancel();return}let g=new cs,x=new ti(60,1,.01,25),m=new _n;m.add(n),m.visible=!1,m.matrixAutoUpdate=!1,u=new Vt(new Lu(.055,.067,46).rotateX(-Math.PI/2),new Ia({color:16733490,side:hn})),u.visible=!1,u.matrixAutoUpdate=!1;let p=new ao(16776180,2.1);p.position.set(1,2,-1),g.add(m,u,p,new za(16777215,10460059,1.8)),a.addEventListener("select",()=>{u.visible&&(m.matrix.copy(u.matrix),m.matrixWorldNeedsUpdate=!0,m.visible=!0)}),c.setAnimationLoop((_,v)=>{if(!v)return;let y=v.getHitTestResults(l)[0]?.getPose(c.xr.getReferenceSpace());u.visible=!!y,y&&(u.matrix.fromArray(y.transform.matrix),u.matrixWorldNeedsUpdate=!0),c.render(g,x)})}catch{if(h)return;a&&await a.end().catch(()=>{}),f(),e("AR \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041D\u0430 iPhone \u0438\u043B\u0438 iPad \u043E\u0442\u043A\u0440\u043E\u0439 \u0444\u0430\u0439\u043B USDZ.")}}}var t_=(n,e,t)=>n+(e-n)*t,e_=(n,e,t)=>"#"+new at(n).lerp(new at(e),t).getHexString();function n_(n,e,t){if(!e)return n;let i=n.design,s=i.stage,r=e.binding?e_(n.binding,e.binding,e.cover):n.binding,o=e.type&&e.cover>=.5?e.type:n.bindingType,a=e.ground&&e.environment>=.5?e.ground:s.ground,c=s.sky==="stock"?t??0:s.color,l={...s,ground:a,sky:e.tint?"color":s.sky,color:e.tint?e_(c,e.tint,e.environment):s.color},u=e.scatter>=0?t_(i.scatter,e.scatter,e.environment):i.scatter;return{...n,binding:r,bindingType:o,design:{...i,stage:l,scatter:Math.min(100,u+e.beat*17)}}}function i_(n,e,t){let{foil:i,paperTint:s,stock:r,paperMaterials:o,trimMaterials:a,clothMaterials:c}=t,l=n.design,u=_i[n.paper],h=_i[e?.paper]||u,f=e?.material||0,d=(m,p)=>t_(m,p,f);r.value.set(d(u.shimmer,h.shimmer),d(u.roughness,h.roughness),d(u.tooth,h.tooth)),s.value.setHex(u.color).lerp(new at(h.color),f);for(let m of o)m.map?.userData.leaf?.paper||(m.color.copy(s.value),m.userData.sheetStock.value.copy(r.value),m.bumpScale=16e-5*r.value.z);for(let m of a)m.color.copy(s.value).multiplyScalar(.978);for(let m of c)m.color.set(n.binding);let g=e?.finish&&e.finish!==l.finish,x=g&&f>=.5?e.finish:l.finish;i.value.x=Object.keys(qh).indexOf(x),i.value.y=l.strength/100*(g?Math.abs(1-2*f):1)}function s_(n,e,t,i){let s=i.optics;if(!s||i.manual)return e;let{lensTime:r=0,sceneTime:o=0}=i,a=t?.group.visible&&s.focusA?t.locate(s.focusA):null;if(a){let c=t.locate(s.focusB||s.focusA);c&&a.lerp(c,He((r-.12)/.76)),s.follow&&(n.position.add(a.clone().sub(e)),n.clearViewOffset(),n.lookAt(a)),e=a}if(s.focal&&!i.rig){let c=s.focal/54.12,l=s.follow&&a?e:i.target,u=n.position.clone().sub(l).multiplyScalar(c);n.position.copy(l).add(u),n.zoom*=c}if(s.move==="orbit"&&!i.rig){let c=2*Math.PI*r,l=new N(0,0,1),u=n.position.clone().sub(e);t?.group.visible?(l.set(0,1,0),n.up.set(0,1,0)):Math.hypot(u.x,u.y)<.13*u.length()&&(u.applyAxisAngle(new N(1,0,0),.63),n.up.set(0,0,1)),n.position.copy(u.applyAxisAngle(l,c)).add(e),n.up.applyAxisAngle(l,c),n.lookAt(e)}if(s.hand){let c=(l,u)=>s.hand*13e-5*(Math.sin(l*o)+.38*Math.sin(u*o+1.6));n.rotateX(c(2.84,8.95)),n.rotateY(c(1.87,10.42)),n.rotateZ(c(1.24,6.15)*.63)}return e}function Q3(n,e,t,i){n.computeBoundingBox();let{min:s,max:r}=n.boundingBox,o=e<0?-s.x:r.x,a=Math.max(r.y,-s.y),c=Object.entries(n.attributes),l=c.reduce((m,[,p])=>m+p.itemSize,0),u=Array.from({length:n.attributes.position.count},(m,p)=>c.flatMap(([,_])=>Array.from({length:_.itemSize},(v,y)=>_.getComponent(p,y)))),h=[-1,1].map(m=>Array.from({length:14},(p,_)=>{let v=_*Math.PI/26,y=Math.cos(v)*e,b=Math.sin(v)*m,T=e*(o-t)+y*t,S=m*(a-t)+b*t;return{x:T,y:S,nx:y,ny:b,d:y*T+b*S}})),f=n.index?.array||u.map((m,p)=>p),d=[];for(let m=0;m<f.length;m+=3){let p=[u[f[m]],u[f[m+1]],u[f[m+2]]];for(let _ of h)for(let{nx:v,ny:y,d:b}of _){if(!p.length)break;let T=E=>v*E[0]+y*E[1]-b;if(p.every(E=>T(E)<1e-7))continue;let S=[];for(let E=0;E<p.length;E++){let w=p[E],M=p[(E+1)%p.length],C=T(w),I=T(M);C<=0&&S.push(w),C>0!=I>0&&S.push(w.map((U,k)=>U+(M[k]-U)*C/(C-I)))}p=S}for(let _=1;_<p.length-1;_++)d.push(p[0],p[_],p[_+1])}if((i||r.z-s.z<.05)&&r.z-s.z>1e-4){let m=(p,_)=>c.flatMap(([v,y])=>v==="position"?[p.x,p.y,_]:v==="normal"?[p.nx,p.ny,0]:v==="uv"?[p.x,p.y]:Array(y.itemSize).fill(.92));for(let p of h)for(let _=1;_<p.length;_++){let v=p[_-1],y=p[_];d.push(m(v,s.z),m(y,s.z),m(v,r.z),m(v,r.z),m(y,s.z),m(y,r.z))}}if(!d.length||d[0].length!==l)return n;let g=new An,x=0;for(let[m,p]of c){let _=new Float32Array(d.length*p.itemSize);for(let v=0;v<d.length;v++)for(let y=0;y<p.itemSize;y++)_[v*p.itemSize+y]=d[v][x+y];g.setAttribute(m,new qt(_,p.itemSize)),x+=p.itemSize}return g.normalizeNormals(),g}function r_(n,e){let t=[...n.children,...e.children].filter(i=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C","\u0421\u0440\u0435\u0437"].includes(i.name)).map(i=>({o:i,source:i.geometry,r:0}));return i=>{for(let s of t){let{o:r,source:o}=s,a=r.name==="\u0421\u0440\u0435\u0437",c=(a?i.corner:i.board)*.0032;c!==s.r&&(r.geometry!==o&&r.geometry.dispose(),r.geometry=c?Q3(o,r.userData.board||1,c,a):o,s.r=c)}}}function Kd(n,e,t){if(!t||n>=t||e>=t)return 0;let i=t-n,s=t-e;return 1-Math.max(i,s)/Math.hypot(i,s)}function jd(n,e,t,i){let s=n.clone(),r=s.attributes.position,o=i/2;for(let a=0;a<r.count;a++){let c=Math.sin(r.getX(a)*Math.PI/2),l=o*Math.sin(r.getY(a)*Math.PI/i),u=1-e*c,h=o-Math.abs(l),f=Kd(u,h,t);r.setXY(a,c-e*(t-u)*f,l-Math.sign(l)*(t-h)*f)}return s.computeBoundingBox(),s.computeBoundingSphere(),s}var eh=class n extends Vt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ti;let i=this,s=t.color!==void 0?new at(t.color):new at(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new ji,h=new N,f=new N,d=new N,g=new At,x=new N(0,0,-1),m=new Yt,p=new N,_=new N,v=new Yt,y=new At,b=this.camera,T=new ys(r,o,{samples:l,type:Zo}),S=new ei({name:c.name!==void 0?c.name:"unspecified",uniforms:Bd.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=T.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=y,this.material=S,this.onBeforeRender=function(E,w,M){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),g.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),_.subVectors(f,x),_.reflect(h).negate(),_.add(f),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(h),b.lookAt(_),b.far=M.far,b.updateMatrixWorld(),b.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(b.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let I=b.projectionMatrix;v.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(v)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-a,I.elements[14]=m.w,i.visible=!1;let U=E.getRenderTarget(),k=E.xr.enabled,z=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(T),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(w,b),E.xr.enabled=k,E.shadowMap.autoUpdate=z,E.setRenderTarget(U);let O=M.viewport;O!==void 0&&E.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}};eh.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var th=new N;function js(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;th.copy(e),th[i]=0,th.normalize();let l=.5*o/(o+a),u=1-th.angleTo(n)/c;return Math.sign(th[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Rr=class n extends Ei{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new N,l=new N,u=new N(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new N,m=.5/o;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[_+0]=js(x,l,"z","y",r,i),d[_+1]=1-js(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-js(x,l,"z","y",r,i),d[_+1]=1-js(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-js(x,l,"x","z",r,e),d[_+1]=js(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-js(x,l,"x","z",r,e),d[_+1]=1-js(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-js(x,l,"x","y",r,e),d[_+1]=1-js(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=js(x,l,"x","y",r,e),d[_+1]=1-js(x,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var o_=`
 uniform vec3 skyTop,skyFoot;
 uniform sampler2D skyPhoto;
 uniform vec4 skyInfo;
 vec3 skyAt(vec2 uv){
  if(skyInfo.x>2.5){
   vec2 st=(uv-.5)*vec2(min(1.,skyInfo.y),min(1.,1./skyInfo.y))+.5;
   return texture2D(skyPhoto,st).rgb;
  }
  if(skyInfo.x>1.5)return mix(skyFoot,skyTop,smoothstep(-.1,1.08,uv.y*.88+uv.x*.12));
  return skyTop;
 }
`,a_=o_+`
 uniform vec4 roomLight;
 uniform vec3 edgeA,edgeB;
 uniform sampler2D edgeArt;
 uniform float edgeStyle;
 float gobo(vec3 p){
  if(roomLight.x<.5)return 1.;
  vec2 hit=p.xy-p.z*vec2(-.76,.46);
  vec2 q=mat2(.93,.367,-.367,.93)*hit+vec2(.38,.6)+vec2(.74,.52)*sin(roomLight.y);
  float softness=.035+.018*abs(p.z);
  if(roomLight.x>1.5){
   float band=abs(fract(q.y*1.83)-.5);
   return .55+.57*smoothstep(.15-softness,.15+softness,band);
  }
  vec2 muntin=smoothstep(vec2(.037-softness),vec2(.037+softness),abs(q));
  float reach=1.-smoothstep(2.2,2.95,max(abs(q.x),abs(q.y)));
  return .58+.64*muntin.x*muntin.y*reach;
 }
`,c_=`
 // Neutral seamless sweep or a continuous photo backing with real contact shadows.
 float finishId=roomLight.z;
 if(finishId>.5||skyInfo.x>.5){
   vec2 screen=gl_FragCoord.xy/skyInfo.zw;
   vec3 tint=skyAt(screen);
   vec3 base=skyInfo.x>.5?tint:vec3(1.);
   vec2 uv=coord;
   float fleck=texture2D(surfaceTex,uv*.74).g-.51;
   if(finishId>1.5&&finishId<2.5){
    base*=vec3(.69,.82,.83)*(.9+.12*abs(sin(uv.x*.43-uv.y*.24)));
   }else if(finishId>2.5&&finishId<3.5){
    float brush=texture2D(surfaceTex,uv*vec2(.04,4.)).g-.54;
    float line=.5+.5*cos(.88*uv.x+.39*uv.y);
    base*=vec3(.62,.67,.72)*(.4+.56*line+.12*brush+.048*tooth);
   }else if(finishId>3.5&&finishId<4.5){
    base*=vec3(.66,.56,.47)*(.76+.87*fleck+.075*tooth);
   }else if(finishId>4.5&&finishId<5.5){
    float haze=texture2D(surfaceTex,uv*.037).g;
    float grit=texture2D(surfaceTex,uv*.32).r;
    base*=vec3(.55,.53,.49)*(.42+.23*grit+.29*haze+.115*tooth);
   }else if(finishId>5.5&&finishId<6.5){
    float wave=sin(uv.y*3.1+sin(uv.x*1.4))+sin(uv.y*1.3+uv.x*.63);
    float ring=sin(uv.y*51.+wave*3.9+1.5*sin(uv.y*9.));
    float seam=1.-smoothstep(.0,.012,abs(fract(uv.y*1.63)-.5));
    float grain=texture2D(surfaceTex,vec2(uv.x*.19,uv.y*2.7)).g-.49;
    base*=vec3(.51,.249,.102)*(.84+.084*ring+.088*wave+.23*grain+.07*tooth-.34*seam);
   }else if(finishId>6.5)base*=vec3(.19,.21,.23);
   vec3 shade=clamp(regular*1.17,vec3(.27),vec3(1.));
   vec3 contact=mix(ao,vec3(1.),roomLight.w);
   outgoingLight=base*shade*contact*brightness;
   if(finishId>1.5)outgoingLight*=1.09-.12*smoothstep(.45,5.1,length(uv));
 }
`,l_=`
 if(edgeStyle>.5){
   float vertical=clamp(worldSheet.y/2.82+.5,0.,1.);
   float across=clamp(worldSheet.z/.18,0.,1.);
   vec3 shade=edgeA;
   if(edgeStyle>3.5)shade=texture2D(edgeArt,vec2(across,vertical)).rgb;
   else if(edgeStyle>2.5)shade=mix(edgeB,edgeA,vertical);
   float lum=dot(outgoingLight,vec3(.27,.57,.16));
   if(edgeStyle>1.5&&edgeStyle<2.5){
    vec3 shine=reflect(-normalize(vViewPosition),normalize(normal));
    float streak=pow(.5+.5*sin(shine.x*9.+shine.z*6.),6.);
    outgoingLight=shade*(.31+lum*1.19+streak*.67)+vec3(.96,.91,.8)*streak*.36;
   }else outgoingLight=shade*(.19+lum*1.05);
 }
`;function u_(){return{skyInfo:{value:new Yt(0,1,1,1)},skyTop:{value:new at},skyFoot:{value:new at},skyPhoto:{value:null},roomLight:{value:new Yt},edgeA:{value:new at},edgeB:{value:new at},edgeArt:{value:null},edgeStyle:{value:0}}}function eC(n){let e=new eh(new bn(90,90),{clipBias:.001,textureWidth:1024,textureHeight:1024,multisample:0});return e.material.transparent=!0,e.material.depthWrite=!1,e.material.uniforms.intensity={value:0},e.material.fragmentShader=`uniform float intensity;
`+e.material.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0","base.rgb, intensity"),e.renderOrder=-2,e.name="\u0417\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",n.add(e),e}function tC(n){let e=new dn({roughness:.65}),t=new dn({roughness:.8}),i=new dn({roughness:.63}),s=new dn({roughness:.79}),r=[[new Rr(2.066,2.875,.179,2,.014),e,0,0,.0895],[new Rr(1.991,2.81,.131,2,.009),t,.043,0,.09],[new bn(2.026,2.853),i,.008,0,.1805],[new bn(.171,2.827),s,-1.035,0,.0895]],o=new Ai,a=r.map(([c,l,u,h,f],d)=>{let g=new yu(c,l,84);g.name="\u0422\u0438\u0440\u0430\u0436 \xB7 "+["\u041A\u0440\u044B\u0448\u043A\u0438","\u041E\u0431\u0440\u0435\u0437","\u041F\u0435\u0447\u0430\u0442\u044C","\u041A\u043E\u0440\u0435\u0448\u043E\u043A"][d],g.frustumCulled=!1,g.castShadow=d===0,g.receiveShadow=!0,n.add(g);let x=new At().compose(new N(u,h,f),new kn().setFromEuler(new es(0,d===3?-Math.PI/2:0,0)),new N(1,1,1));return{mesh:g,local:x}});return(c,l,u,h,f,d,g,x)=>{let m=0;e.color.set(c.binding),t.color.set(l.build.edge==="paper"?"#f4f0e5":l.build.ink);for(let[p,_]of[[i,h],[s,f("spine")]])p.color.set(_?16777215:c.binding),p.map!==_&&(p.map=_||null,p.needsUpdate=!0);for(let p=0;p<l.stage.copies;p++){let _=Math.ceil(p/2),v=p%2?-1:1,y=p?l.stage.stack:l.stage.stack-1;for(let b=0;b<y;b++){let T=p?v*(x+1.28+2.35*(_-1))*u.x:0,S=p?(.64*_-.28)*u.y:0;o.position.set(T,S,g+d*b),o.rotation.set(0,0,.046*Math.sin(b*2.3+p)+(p?v*-.12:0)),o.scale.set(u.x,u.y,d/.184),o.updateMatrix();for(let{mesh:E,local:w}of a)E.setMatrixAt(m,new At().multiplyMatrices(o.matrix,w));m++}}for(let{mesh:p}of a)p.visible=!!m,p.count=m,p.instanceMatrix.needsUpdate=!0}}function h_(n,e,t,i,s){let r=new Vt(new bn(2,2),new ei({depthWrite:!1,depthTest:!1,uniforms:i,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:o_+`varying vec2 v;void main(){gl_FragColor=vec4(skyAt(v),1.);
#include <colorspace_fragment>
}`}));r.name="\u0417\u0430\u0434\u043D\u0438\u043A",r.frustumCulled=!1,r.renderOrder=-20,n.add(r);let o=new _n;o.name="\u042D\u043A\u0441\u043F\u043E\u0437\u0438\u0446\u0438\u044F",n.add(o);let a=new _n;o.add(a);let c=tC(a),l=new dn({roughness:.64}),u=new Vt(new Da(1,1,1,96),l),h=new Vt(new Rr(2,2,1,3,.036),l);u.name="\u041F\u043E\u0434\u0438\u0443\u043C",h.name="\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0431\u043B\u043E\u043A",u.rotation.x=Math.PI/2;for(let m of[u,h])m.castShadow=!0,m.receiveShadow=!0,o.add(m);let f,d=0,g="",x;return{step(m,p){return!p?.float&&!(p?.drift&&p.window!=="none")?!1:(d+=Math.min(100,m)*.001,!0)},prepare(m,p,_,v,y,b,T,S,E){let w=m.design,M=w.stage,C=w.build,I=p("backdrop"),U=I?.image,k=E??d,{width:z,height:O}=s.domElement,Q=M.sky==="photo"&&!I?"color":M.sky,Z=Object.keys(Yh).indexOf(M.ground),fe=Q!=="stock"||Z>0||M.mount!=="none"||M.copies>1||M.stack>1||!!M.float||M.window!=="none";r.visible=!S&&(Q!=="stock"||M.ground==="white"),i.skyTop.value.set(Q==="stock"?"#ffffff":M.color),i.skyFoot.value.set(M.second),i.skyPhoto.value=I||null,i.skyInfo.value.set(Object.keys(om).indexOf(Q),U?z*U.height/O/U.width:1,z,O);let be=M.float*.011,ie=v*(M.stack-1),de=M.mount==="none"?0:M.height*.01,ee=be*(1+.166*Math.sin(k*1.41)),ae=ie+de;i.roomLight.value.set(["none","panes","blinds"].indexOf(M.window),k*M.drift*.013,Z,Math.min(1,ae*4+ee*3)),i.edgeA.value.set(C.ink),i.edgeB.value.set(C.tail),i.edgeArt.value=p("edge")||null,i.edgeStyle.value=C.edge==="photo"&&!p("edge")?1:["paper","ink","foil","fade","photo"].indexOf(C.edge);let H=y?1.06:2.08,F=(H+Math.ceil((M.copies-1)/2)*2.35)*t.x,V=[y,M.copies,M.stack,v,m.binding,C.ink,C.edge,w.media.spine,!!p("spine")].join("|");(g!==V||_!==x)&&(c(m,w,t,_,p,v,-ie,H),g=V,x=_,s.shadowMap.needsUpdate=!0),e.position.z=-.004-ae,o.visible=!b,h.visible=M.mount==="block"||M.mount==="plate",u.visible=M.mount==="disc",h.scale.set(F+.49,t.y*1.88,de);let $=Math.hypot(F,t.y*1.62)+.27;u.scale.set($,de,$),h.position.z=u.position.z=-ie-de*.5-.003,l.color.set(M.standColor),l.transparent!==(M.mount==="plate")&&(l.transparent=M.mount==="plate",l.opacity=l.transparent?.43:1,l.roughness=l.transparent?.09:.56,l.needsUpdate=!0);let ce=!S&&!b&&M.ground!=="none"&&(!T||fe),ge=ce&&["glass","steel","mirror"].includes(M.ground)&&M.reflection>0;return ge&&!f&&(f=eC(n)),f&&(f.visible=ge,f.position.z=e.position.z+.002,f.material.uniforms.intensity.value=M.reflection*.01*(M.ground==="mirror"?1:M.ground==="glass"?.52:.29)),{visible:ce,custom:fe,lifted:ee,shift:ae,at:k,pitch:be*.073*Math.cos(k*1.23),yaw:be*.08*Math.sin(k*.92),scale:M.copies>1?Math.max(1,F/H*.92):1+Math.min(.6,(ae+be)*.215)}},orient(m){f&&(f.visible=f.visible&&m)}}}function f_(n){let e=new cs,t=new ka(-1,1,1,-1,0,1),i,s=-1,r=-1,o={rgb:{value:null},zMap:{value:null},plane:{value:1},aperture:{value:0},shutter:{value:0},nearFar:{value:new qe},px:{value:new qe},invertPV:{value:new At},oldPV:{value:new At}},a=new ei({depthTest:!1,depthWrite:!1,uniforms:o,vertexShader:`varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 st;
 uniform sampler2D rgb,zMap;
 uniform float plane,aperture,shutter;
 uniform vec2 nearFar,px;
 uniform mat4 invertPV,oldPV;
 void main(){
  float z=texture2D(zMap,st).x;
  float depth=nearFar.x*nearFar.y/(nearFar.y-z*(nearFar.y-nearFar.x));
  float radius=min(.027,aperture*abs(plane/depth-1.)*.095);
  vec4 past=oldPV*invertPV*vec4(st*2.-1.,z*2.-1.,1.);
  vec2 speed=clamp(.5*(past.xy/max(.0001,past.w)+1.)-st,-.09,.09)*shutter;
  vec4 c=texture2D(rgb,st);
  float size=length(speed)+radius;
  if(size>0.00015){
   for(int i=1;i<=16;i++){
    float q=float(i)/16.;
    float a=2.399963*float(i);
    vec2 delta=vec2(cos(a),sin(a))*px*sqrt(q)*radius;
    c+=texture2D(rgb,clamp(st+delta+speed*(q-.5),0.,1.));
   }
   c/=17.;
  }
  gl_FragColor=c;
  #include <colorspace_fragment>
 }`});e.add(new Vt(new bn(2,2),a));let c=new At;return(l,u,h,f)=>{let d=f.optics;if(!d?.dof&&!d?.blur){i&&(i.dispose(),i=null,o.rgb.value=o.zMap.value=null),s=-1,n.render(l,u);return}let{width:g,height:x}=n.domElement;(!i||i.width!==g||i.height!==x)&&(i?.dispose(),s=-1,i=new ys(g,x,{depthTexture:new La(g,x)}),o.rgb.value=i.texture,o.zMap.value=i.depthTexture,o.px.value.set(x/g,1)),n.setRenderTarget(i);try{n.render(l,u)}finally{n.setRenderTarget(null)}let m=Math.abs(f.time-r);c.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),o.invertPV.value.copy(c).invert(),o.nearFar.value.set(u.near,u.far),o.plane.value=Math.max(.01,-h.clone().applyMatrix4(u.matrixWorldInverse).z),o.aperture.value=d.dof/100,o.shutter.value=f.index===s&&m>0&&m<.24?d.blur/100*Math.min(2,1/(24*m)):0,n.render(e,t),o.oldPV.value.copy(c),s=f.index,r=f.time}}var{min:ec,max:mo,sin:ws,cos:Qd,exp:c0,abs:d_,sqrt:fl,PI:Qa}=Math;function nC(n,e,t,i){if(e<=0||n<=0||i<=0)return 0;let s=fl(2*n/e);if(i<s)return .5*e*i*i;let r=i-s,o=e*s*t;for(let a=0;a<20&&o>.005;a++){let c=2*o/e;if(r<c)return n-r*(o-.5*e*r);o*=t,r-=c}return n}function p_(n,e,t,i){let s=.035+.257*t*(1-i)+.285*e*i,r=d_(n)/100;return[s*(1-r)+.76*r*(n<0?1-e:e),.68-.45*r]}function m_(n,e,t,i){if(!n||!(n.wind||n.gravity||n.noise||n.tether||n.spin||n.spring||n.depth!==100))return null;let s=15.96*e*.41,r=15.96*t*.43,o=n.heading*Qa/180,a=Qd(o)*n.wind/100,c=ws(o)*n.wind/100,l=n.spring/100,u=n.noise/100,h=n.spin*Qa/180,f=n.depth/100,d=s*n.x/100,g=r*n.y/100,x=n.tether/100,m=d_(n.gravity)*.063,p=Math.sign(n.gravity),_={dx:0,dy:0,dz:0,angle:0,curl:0};return(v,y,b,T,S=1)=>{let E=1/fl(S),w=mo(0,i-.18*(S-1)*(1-c0(-i*2))),M=y*2.39996,C=w*1.63+M,I=E*(.68+.21*ws(C)+.09*ws(C*2.27))*(1-c0(-2*T)),U=l*c0(-2.41*T)*ws(T*Qa*3.6)*ws(T*Qa),k=v.x*(1+U)+a*s*.61*I+u*s*.12*(ws(w*1.56+M)+.36*Qd(w*3.35+y)),z=v.y*(1+U)+c*r*.68*I+u*r*.16*(Qd(w*1.79+M)+.31*ws(w*4.12-y)),O=v.z*f+u*2*ws(w*2.1+y*1.1)+(f-1)*3.2*ws(M),Q=z-p*nC(mo(0,r*.84+p*z),m*fl(S),.08+.78*l,mo(0,w-b*.45)),Z=x*(1+.08*l*ws(3*w+M))*(.91+.09*T),fe=n.paper&&n.collisions?mo(0,Z-.48):0,be=1-Z+fe*fe/(fe+.25);return _.dx=T*(k*be+d*Z-v.x),_.dy=T*(Q*be+g*Z-v.y),_.dz=T*(ec(30,O*be+n.z*Z+.008*b*x)-v.z),_.angle=T*h*w,_.curl=T*((.16*u+.001*n.wind)*Qd(3.41*w+M)+l*.14*ws(C))*ec(1.2,.72+.63*l),_}}function g_(n,e){if(!e?.manual||!n||n.anchor||n.desk?.level||n.shut)return n;let t=e.progress/100,i=e.paper&&e.settle,s=ec(n.expanded,i?t*2:t),r=s*2.35;return{...n,expanded:s,age:i?mo(0,2*t-1)*e.drop:r,clock:r,travel:r}}function x_(n,e=1){let t=ec(2.5,mo(.42,n/140));return{mass:t,flex:ec(1.95,mo(.22,(t*e)**-1.42))}}function v_(n,e,t,i){let s=.23+.17*i+.08/fl(t),r=ec(1,.79+.09*i+.076/fl(t)),o=ec(1,mo(0,(n/e-s)/(r-s))),a=He(o/.8),c=mo(0,(o-.73)/.27),l=.125*ws(c*Qa)*(1-c)/fl(t);return{slide:a,hop:l,rest:He(o),impact:ws(o*Qa)*ws(o*Qa)}}var dl=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {

		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );

		#ifdef USE_REVERSED_DEPTH_BUFFER

			return step( depth, compare );

		#else

			return step( compare, depth );

		#endif

	}

	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {

		return unpackRGBATo2Half( texture2D( shadow, uv ) );

	}

	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {

		float occlusion = 1.0;

		vec2 distribution = texture2DDistribution( shadow, uv );

		#ifdef USE_REVERSED_DEPTH_BUFFER

			float hard_shadow = step( distribution.x, compare );

		#else

			float hard_shadow = step( compare, distribution.x );

		#endif

		if ( hard_shadow != 1.0 ) {

			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance ); // Chebeyshevs inequality
			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 ); // 0.3 reduces light bleed
			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );

		}
		return occlusion;

	}

	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

		float shadow = 1.0;

		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;

		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

		if ( frustumTest ) {

		#if defined( SHADOWMAP_TYPE_PCF )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;

			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;

			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );

		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;

			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;

			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );

		#elif defined( SHADOWMAP_TYPE_VSM )

			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );

		#else // no percentage-closer filtering:

			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );

		#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	// cubeToUV() maps a 3D direction vector suitable for cube texture mapping to a 2D
	// vector suitable for 2D texture mapping. This code uses the following layout for the
	// 2D texture:
	//
	// xzXZ
	//  y Y
	//
	// Y - Positive y direction
	// y - Negative y direction
	// X - Positive x direction
	// x - Negative x direction
	// Z - Positive z direction
	// z - Negative z direction
	//
	// Source and test bed:
	// https://gist.github.com/tschw/da10c43c467ce8afd0c4

	vec2 cubeToUV( vec3 v, float texelSizeY ) {

		// Number of texels to avoid at the edge of each square

		vec3 absV = abs( v );

		// Intersect unit cube

		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;

		// Apply scale to avoid seams

		// two texels less per square (one texel will do for NEAREST)
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );

		// Unwrap

		// space: -1 ... 1 range for each square
		//
		// #X##		dim    := ( 4 , 2 )
		//  # #		center := ( 1 , 1 )

		vec2 planar = v.xy;

		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;

		if ( absV.z >= almostOne ) {

			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;

		} else if ( absV.x >= almostOne ) {

			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;

		} else if ( absV.y >= almostOne ) {

			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;

		}

		// Transform to UV space

		// scale := 0.5 / dim
		// translate := ( center + 0.5 ) / dim
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );

	}

	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );

		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {

			// dp = normalized distance from light to fragment position
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear ); // need to clamp?
			dp += shadowBias;

			// bd3D = base direction 3D
			vec3 bd3D = normalize( lightToPosition );

			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );

			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )

				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;

				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );

			#else // no percentage-closer filtering

				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );

			#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

#endif
`;function l0(n,e=!1){let t=dl.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),i=dl.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",t);if(t<0||i<0)return dl;let s=n?10:14,r=n?16:28;return dl.slice(0,t)+`#if defined( SHADOWMAP_TYPE_PCF )
  vec2 uv=shadowCoord.xy,texel=1./shadowMapSize;
  float z=shadowCoord.z;
  mat2 spin=mat2(-.73736888,.67549029,-.67549029,-.73736888);
  // Project each offset back to the local receiver plane. Without this
  // correction a large light makes a grazing sheet shadow itself.
  vec3 dx=dFdx(shadowCoord.xyz),dy=dFdy(shadowCoord.xyz);
  float det=dx.x*dy.y-dx.y*dy.x;
  vec2 slope=vec2(dx.z*dy.y-dy.z*dx.y,dy.z*dx.x-dx.z*dy.x);
  slope=clamp(slope*sign(det)/max(abs(det),1.e-14),vec2(-1.25),vec2(1.25));
  float angle=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.0058388))));
  vec2 seed=vec2(cos(angle),sin(angle)),disk=seed;
  // Search across the entire projected light, including its lit side. A
  // quadratic spiral keeps the close contacts between pages well sampled.
  float cone=.161*shadowRadius;
  float limit=.014*shadowRadius;
  float gapSum=0.,weightSum=0.;
  for(int i=0;i<${s};i++){
    float t=(float(i)+.45)/${s}.;
    float reach=.66*texel.x+limit*t*t;
    vec2 delta=disk*reach;
    float dz=z+dot(slope,delta)-unpackRGBAToDepth(texture2D(shadowMap,uv+delta));
    float weight=smoothstep(.50,1.15,cone*dz/reach)*step(.00018,dz);
    gapSum+=weight*dz;weightSum+=weight;
    disk=spin*disk;
  }
  float separation=gapSum/max(.0001,weightSum);
  float radius=min(limit,.93*texel.x+cone*separation);
  disk=vec2(-seed.y,seed.x);
  shadow=0.;
  for(int i=0;i<${r};i++){
    float t=(float(i)+.5)/${r}.;
    vec2 delta=disk*radius*sqrt(t);
    float depth=z+dot(slope,delta)-.038*length(delta);
    shadow+=(1.5-t)*texture2DCompare(shadowMap,uv+delta,depth);
    disk=spin*disk;
  }
  shadow/=${r}.;
  ${e?`
  // When the turning leaf lines up with the key its footprint can be
  // narrower than one depth texel. Resolve the contact in paper space
  // and retain the depth map for the rest of the scene.
  if(flatTurn>0. && abs(bookPoint.x)<.58){
    float contact=1.-smoothstep(.22,.58,abs(bookPoint.x));
    shadow=mix(shadow,foldVisibility(bookPoint,shadowRadius),contact);
  }`:""}
 `+dl.slice(i)}var y_=`
 uniform vec2 paperTrace[21];
 vec2 tracePoint(int i, float y){
   vec2 b=paperTrace[i+7];
   return mix(b,y<0.?paperTrace[i]:paperTrace[i+14],min(abs(y)/1.4,1.));
 }
 // Project the bent sheet onto the open spread from a finite light.
 // The sewn edge is fixed. Measure each strip's height from that edge
 // so the tiny offset between mesh faces cannot cast a detached line.
 float foldVisibility(vec3 p,float radius){
   vec2 root=tracePoint(0,p.y);
   float side=p.x<root.x?-1.:1.,d=abs(p.x-root.x);
   vec2 cone=radius*.059*(1.+raySlope*raySlope);
   float blocked=0.;
   for(int i=1;i<7;i++){
     vec2 tip=tracePoint(i,p.y);
     float h=max(0.,tip.y-root.y);
     float span=side*(tip.x-root.x-raySlope.x*h);
     float blur=.002+h*cone.x;
     float cover=smoothstep(-blur,blur,span-d);
     // The ray can clear the head or tail of the page near its ends.
     float z=h*d/max(.002,max(span,d));
     float edge=.004+z*cone.y;
     float lip=1.4-abs(p.y+raySlope.y*z);
     blocked=max(blocked,cover*smoothstep(-edge,edge,lip));
   }
   return 1.-blocked;
 }
 // Integrate the changing solid angle of each strip as seen by a point
 // on the resting sheet. A distant leaf casts a softer, cooler shadow.
 vec2 sheetOcclusion(vec3 p){
   vec2 from=tracePoint(0,p.y);
   float minD=10.,horizon=0.;
   float lip=1.-smoothstep(1.22,1.63,abs(p.y));
   for(int i=1;i<7;i++){
     vec2 to=tracePoint(i,p.y);
     vec2 v=to-from,q=p.xz-from;
     vec2 nearPt=from+v*clamp(dot(q,v)/max(dot(v,v),.000001),0.,1.);
     vec2 sep=p.xz-nearPt;
     minD=min(minD,dot(sep,sep));
     vec2 a=from-p.xz,b=to-p.xz;
     float av=a.x*inversesqrt(.00001+dot(a,a)),bv=b.x*inversesqrt(.00001+dot(b,b));
     horizon+=abs(av-bv)*.5*smoothstep(.0,.06,max(a.y,b.y))/(1.+.65*abs(a.y+b.y));
     from=to;
   }
   return vec2(exp(-6.3*sqrt(minD)),min(horizon,1.)*lip);
 }
`;function __(n){let e=document.createElement("canvas");e.width=2048,e.height=160;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,e.width,e.height),t.lineCap=t.lineJoin="round";for(let[s,r]of[[7,.055],[4,.09],[2.5,.16],[1.45,.23]])for(let o of n.threadpaths.closed)t.beginPath(),t.strokeStyle="rgba(0,0,0,"+r+")",t.lineWidth=s*o.r*1024,o.pts.forEach(([,a,c],l)=>t[l?"lineTo":"moveTo"]((a+1.4)/2.8*e.width,(1-c/.18)*e.height)),t.stroke();let i=new Ds(e);return i.anisotropy=4,i}var M_=`
 uniform vec2 pileHeight;
 uniform float flatTurn;
 varying vec3 bookPoint;
 uniform float flax,layerRise,caseMode,brightness,turnLight;
 uniform vec3 flatRef,outerColor;
 uniform sampler2D floorTex,lightTex,surfaceTex,stitchMap;
 uniform float opacityPaper,turnPhase;
 uniform vec2 raySlope;
 varying vec3 worldSheet;
 varying float paperSpan;
 uniform float closingAngle;
 float fineFibre(vec2 uv){
   vec3 h=fract(uv.xyx*vec3(.1031,.1030,.0973));
   h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);
 }
 vec3 daylight(vec2 xy){
   float edge=dot(xy,vec2(.802,-.597));
   float sky=smoothstep(.55,3.18,edge);
   float reveal=smoothstep(-3.68,-1.15,edge);
   float sun=1.-smoothstep(.34,1.91,abs(xy.y+.25*xy.x-.18));
   vec3 gain=mix(vec3(.66,.70,.78),vec3(1.12,1.106,1.08),reveal);
   gain*=mix(vec3(1.),vec3(.68,.705,.76),sky);
   return mix(vec3(1.),gain*(.98+.055*sun),flax);
 }
 // Compress just the bright shoulder, preserving ink and mid-tone contrast.
 vec3 shoulder(vec3 c){
   vec3 excess=max(vec3(0.),c-.76);
   return min(vec3(.76),c)+.24*excess/(excess+.24);
 }
`,b_=`
 vec2 bounds=mix(vec2(2.09*cos(.47*layerRise),1.43),vec2(.99,1.423),caseMode);
 vec2 at=coord-vec2(.03*caseMode,0.);
 vec2 b=abs(at)-bounds;
 float gap=length(max(b,vec2(0.)));
 float liftAtPoint=layerRise*smoothstep(.02,1.92,abs(coord.x))*(1.-caseMode);
 float pile=mix(mix(pileHeight.x,pileHeight.y,smoothstep(-.16,.16,coord.x)),.168,caseMode);
 float height=pile+liftAtPoint*.78;
 float contact=.49*exp(-gap*83.-liftAtPoint*11.)+.245*exp(-gap*16.-liftAtPoint*3.);
 float broad=.175*exp(-gap*3.55-liftAtPoint*1.6);
 vec2 projectedEdge=abs(at+raySlope*(.84*height))-(bounds-vec2(.039,.025));
 float penumbra=.038+height*.46;
 float shade=1.-smoothstep(-penumbra*.5,penumbra,max(projectedEdge.x,projectedEdge.y));
 vec3 ao=vec3(1.)-vec3(1.,.965,.905)*(contact+broad);
 ao*=1.-.36*shade*exp(-liftAtPoint*1.4);
 vec2 uvSet=coord/10.6+.5;
 vec3 stone=texture2D(floorTex,clamp(uvSet,.001,.999)).rgb;
 float border=smoothstep(.31,.52,max(abs(uvSet.x-.5),abs(uvSet.y-.5)));
 stone=mix(stone,outerColor,border);
 float linen=texture2D(surfaceTex,coord*1.13).r-.53;
 vec3 table=regular*stone*ao*daylight(coord);
 float falloff=1.-.17*flax*smoothstep(1.3,4.45,length(at*vec2(.84,1.)));
 outgoingLight=table*(1.055+tooth*.038)*brightness*(1.+flax*.69*linen)*falloff;
`,w_=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float grain=texture2D(surfaceTex,vBumpMapUv).r-.53;
 roughnessFactor=clamp(.81-.295*inkDepth+grain*.27,.43,.94);
`,S_=`
 vec3 nWorld=normalize(inverseTransformDirection(normal,viewMatrix));
 vec3 vWorld=normalize(cameraPosition-worldSheet);
 vec3 lamp=normalize(vec3(raySlope,1.));
 float fibreSheen=pow(1.-clamp(dot(nWorld,vWorld),0.,1.),4.);
 vec3 reflected=reflect(-vWorld,nWorld);
 float facing=max(0.,dot(reflected,lamp));
 float grazing=pow(facing,13.+inkDepth*14.);
 // Broad rectangular highlight from the softbox, stretched along the fold.
 vec3 mirror=reflected-normalize(vec3(-.58,.55,1.));
 float windowLight=exp(-dot(mirror*mirror,vec3(4.1,2.15,3.55)));
 float keyLevel=smoothstep(.035,.69,dot(regular,vec3(.23,.65,.12))+.20*inkDepth);
 vec3 gleam=incoming*brightness*(.014+.028*inkDepth)*grazing*keyLevel;
 gleam+=brightness*(.025+flax*.018)*windowLight*vec3(1.,.966,.88)*(1.-.68*inkDepth);
 outgoingLight+=gleam+incoming*.03*fibreSheen*(1.-.72*inkDepth);
 float hinge=mix(abs(worldSheet.x),paperSpan,smoothstep(0.,.19,closingAngle));
 float inSpine=(1.-caseMode)*(1.-turnLight*smoothstep(.15,.55,worldSheet.z));
 float gutter=exp(-hinge*10.4)*inSpine;
 float ridge=exp(-pow(abs(hinge-.155)*7.5,2.))*inSpine;
 outgoingLight*=vec3(1.)-gutter*vec3(.238,.286,.326);
 outgoingLight+=incoming*diffuseColor.rgb*brightness*(vec3(.036,.021,.012)*gutter+.061*ridge*keyLevel);
 // Registration is in the sheet's UV frame, even when it twists in the air.
 float speck=fineFibre(floor(vBumpMapUv*vec2(1240.,1420.)))-.5;
 float detail=1.-smoothstep(.002,.01,fwidth(vBumpMapUv.x));
 // Multiple scales of pulp locked to UVs. Filter fibres smaller than
 // a pixel to keep quiet shadows when the book turns.
 vec2 uvF=vBumpMapUv;
 float coarse=texture2D(surfaceTex,uvF*.293).g-.5;
 float fibre=texture2D(surfaceTex,vec2(uvF.x*1.94+uvF.y*.42,uvF.y*.49)).r-.5;
 float grainMix=grain*.47+fibre*.19*detail+coarse*.135;
 outgoingLight*=1.+grainMix*(1.-.36*inkDepth)+speck*(.009+.025*detail);
 outgoingLight+=vec3(.006,.004,.002)*fibreSheen*detail;
`,T_=`
 vec2 sideUV=vec2(worldSheet.x+worldSheet.y,worldSheet.z);
 float lint=texture2D(surfaceTex,sideUV*1.4).r-.52;
 outgoingLight*=1.+.47*lint;
`;function A_(n,e,t){let i=new _n;i.name="\u041F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u043D\u043E\u0441\u0442\u0438",n.add(i);let s=new _n,r=new _n;i.add(s,r);let o=new dn({roughness:.82}),a=new dn({color:14276817,metalness:.38,roughness:.23}),c=new dn({roughness:.73,side:hn});function l(I,U,k,z,O,Q,Z){let fe=new Vt(k,z);return fe.name=U,fe.castShadow=fe.receiveShadow=!0,fe.position.set(O,Q,Z),I.add(fe),fe}function u(I,U,k,z,O,Q,Z,fe,be){return l(I,U,new Rr(k,z,O,2,Math.min(.01,O*.41,k*.41,z*.41)),Q,Z,fe,be)}for(let I of[-1,1])u(s,"\u0420\u0435\u0437\u0438\u043D\u043A\u0430",.097,2.911,.013,o,.706,0,.09+I*.124),u(s,"\u0420\u0435\u0437\u0438\u043D\u043A\u0430",.096,.013,.253,o,.706,I*1.451,.09);let h=new ls([[-.054,-.31,.014],[-.054,-.035,.014],[-.046,.012,.014],[.017,.035,.01],[.055,.006,.003],[.055,-.29,.002],[.038,-.32,.006],[0,-.331,.009],[-.02,-.31,.014],[-.02,-.045,.019],[-.004,-.027,.023],[.021,-.043,.023],[.021,-.237,.023]].map(I=>new N(...I))),f=l(i,"\u0421\u043A\u0440\u0435\u043F\u043A\u0430",new to(h,124,.009,9,!1),a,-.45,1.428,.202);f.rotation.z=.14;let d=new dn({roughness:.43,alphaTest:.32}),g=l(i,"\u041D\u0430\u043A\u043B\u0435\u0439\u043A\u0430",new bu(.253,72),d,-.514,-.86,.203);g.rotation.z=-.194;let x=l(i,"\u041F\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0435",new bn(.58,.58),new dn({roughness:.43,alphaTest:.24}),-.514,-.86,.203);x.rotation.z=-.194;let m=new Nu({color:15333887,roughness:.19,transparent:!0,opacity:.22,clearcoat:1,depthWrite:!1,side:hn});m.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 glint=reflect(-normalize(vViewPosition),normal);
   float strip=pow(max(0.,cos(glint.x*3.1+glint.y*1.88+1.2)),17.);
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.1);
   outgoingLight+=strip*.48+rim*.36;
   diffuseColor.a=min(.77,.057+rim*.53+strip*.22);
   #include <opaque_fragment>
  `)};let p=u(i,"\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F \u043E\u0431\u043B\u043E\u0436\u043A\u0430",2.128,2.901,.225,m,-.012,0,.09);p.castShadow=!1,p.renderOrder=10;let _=new qo;_.moveTo(-1.1,-1.49),_.lineTo(1.09,-1.49),_.lineTo(1.09,-.294),_.bezierCurveTo(.8,-.25,.8,.25,1.09,.294),_.lineTo(1.09,1.49),_.lineTo(-1.1,1.49),_.closePath();let v=new Na(_,{depth:.021,bevelSegments:2,steps:1,bevelSize:.003,bevelThickness:.004}),y=v.attributes.uv;for(let I=0;I<y.count;I++)y.setXY(I,y.getX(I)/2.19+.5,y.getY(I)/2.98+.5);let b=l(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043B\u0438\u0446\u043E",v,c.clone(),0,0,.26);l(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",v,c,0,0,-.085);for(let I of[-1,1])u(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u0442\u043E\u0440\u0435\u0446",2.2,.027,.342,c,-.006,I*1.482,.099);u(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043A\u043E\u0440\u0435\u0448\u043E\u043A",.029,2.963,.342,c,-1.095,0,.098);let T=f.clone();e.add(T),T.name="\u0421\u043A\u0440\u0435\u043F\u043A\u0430 \xB7 \u043B\u0438\u0441\u0442",T.userData.board=1;let S=(I,U,k)=>{I.material.color.set(U?16777215:k),I.material.map!==U&&(I.material.map=U||null,I.material.needsUpdate=!0)},E=0,w=0,M;function C(){r.position.set(-2.44*E,.14*E,.115*Math.sin(Math.PI*E)),r.rotation.z=.052*E}return{assign(I){let U=I.build;s.visible=U.elastic,o.color.set(U.accent),f.visible=T.visible=U.clip,p.visible=U.plastic;let k=t(I.media.sticker);if(g.visible=U.seal&&!k,x.visible=U.seal&&!!k,d.color.set(U.accent),S(x,k,U.accent),k){let O=k.image.width/k.image.height;x.scale.set(Math.min(1,O),Math.min(1,1/O),1)}let z=I.media.jacket?.203:.18;g.position.z=x.position.z=z+.003,f.position.z=z,r.visible=U.box,c.color.set(U.boxColor),S(b,t(I.media.caseArt),U.boxColor),M!==U.slide&&(M=U.slide,w=E=M/100),C()},update(I){if(!T.visible)return;let U=I.geometry.attributes.position,k=U.count-1;T.position.set(U.getX(k)-.31,U.getY(k)+.012,U.getZ(k)+.006)},get open(){return w>.5},get extension(){return r.visible?E:0},toggle(){return w=w>.5?0:1,w},step(I){return E===w?!1:(E=Math.abs(E-w)<.002?w:w+(E-w)*Math.exp(-I*.006),C(),!0)}}}function u0(n,e,t){let i=new Map;for(let s of n.leaves)for(let r of $p(e,s.page,t))i.set(r,s);return i}function ep(n,e,t,i){if(!e||e.shape==="none"&&e.width===100&&e.height===100)return n;let{width:s,height:r}=n,o=document.createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d"),c=Math.min(e.width,e.height),l=s*c/e.width,u=r*c/e.height;if((l<s||u<r)&&(a.fillStyle="#fff",a.fillRect(0,0,s,r)),a.drawImage(n,t?s-l:0,(r-u)*.5,l,u),e.shape==="none")return o;let h=s*(t?1-e.x/100:e.x/100),f=r*e.y/100,d=s*e.width/100,g=r*e.height/100,x=Math.max(1,Math.min(d,g)*e.size/200),m=x*s/d,p=x*r/g;if(e.shape==="svg"){if(i){let v=Math.max(i.width,i.height),y=m*2*i.width/v,b=p*2*i.height/v;a.save(),a.translate(h,f),t&&a.scale(-1,1),a.globalCompositeOperation="destination-out",a.drawImage(i,-y/2,-b/2,y,b),a.restore()}return o}let _=(v,y)=>{a.beginPath();let b=m+v,T=p+v;if(e.shape==="circle"||e.shape==="oval")a.ellipse(h,f,b,e.shape==="circle"?T:T*1.48,0,0,Math.PI*2);else{let S=e.shape==="slot"?T*.22:T;a.roundRect(h-b,f-S,b*2,S*2,Math.min(S,b*.06))}a.globalCompositeOperation=y?"destination-out":"source-over",a.fillStyle=y?"black":"rgba(57,41,20,.32)",a.fill()};return _(Math.max(1,s*.0018),!1),_(0,!0),o}function E_(n,e,t,i,s){let r=new _n;e.add(r);let o=new Map,a=new Map,c,l,u=Promise.resolve(),h=0,f=0,d=new eo(new Uint8Array([255,255,255,255]),1,1);d.needsUpdate=!0;function g(H,F,V){let $=new Vt(F,new dn({roughness:.72,side:hn,...V}));return $.castShadow=$.receiveShadow=!0,$.visible=!1,H.add($),$}function x(H,F,V,$,ce,ge,Ue=0){let Qe=g(H,new bn(F,V),{});return Qe.position.set($,ce,ge),Qe.rotation.y=Ue,Qe}let m=x(r,1.976,2.844,.031,0,-.0017,Math.PI),p=n.children.find(H=>H.name==="\u0424\u043E\u0440\u0437\u0430\u0446"&&H.userData.board===1),_=x(p||n,1.898,2.838,1.061,0,-.002,Math.PI),v=x(r,.163,2.835,-1.03,0,.088,-Math.PI/2),y=new _n;r.add(y);let b=x(y,2.113,2.886,-.013,0,.195),T=x(y,2.113,2.886,-.013,0,-.014,Math.PI),S=g(y,new Ei(.012,2.886,.216),{color:15131095});S.position.set(-1.073,0,.091);let E=g(y,new Ei(.26,2.878,.005),{color:16051938});E.position.set(.916,0,.182);let w=g(y,new Ei(.012,2.882,.021),{color:16051938});w.position.set(1.043,0,.187);let M=g(n,new bn(1,1,6,80),{roughness:.41}),C=g(r,new bn(1,1,6,28),{roughness:.41}),I=[-1,1].map(H=>({side:H,sheet:n.children.find(F=>F.name===(H<0?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430")),obj:g(n,new bn(1,1,40,36),{}),amount:0,goal:0}));function U(H,F){H.visible=!!F,H.material.map!==F&&(H.material.map=F||null,H.material.needsUpdate=!0)}let k={side:1,sheet:n.children.find(H=>H.name==="\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435"),obj:g(n,new bn(1,1,40,36),{}),amount:0,goal:0};for(let H of I)H.obj.userData.board=H.side;let z=H=>o.get(H)?.texture,O=A_(r,n,z);function Q(){O.assign(c.design);let H=c.design.media;U(m,z(H.back)),U(_,z(H.back)),U(v,z(H.spine));let F=!!z(H.jacket);U(b,z(H.jacket)),U(T,z(H.back)||z(H.jacket)),y.visible=F&&h<.997,S.visible=E.visible=w.visible=F,v.position.x={case5:-1.049,case8:-1.045,case9:-1.01,otabind:-1.089,swiss:-1.053,open:-1.012}[c.bindingType]||-1.026,v.scale.x=c.bindingType==="case9"?.74:1,t()}function Z(H){if(o.has(H))return o.get(H).promise;let F={};o.set(H,F);let V=new Image;return V.src=i(H),F.promise=V.decode().then(()=>{if(o.get(H)!==F)return;let $=Math.min(1,2304/Math.max(V.naturalWidth,V.naturalHeight)),ce=document.createElement("canvas");ce.width=Math.max(1,Math.round(V.naturalWidth*$)),ce.height=Math.max(1,Math.round(V.naturalHeight*$));let ge=ce.getContext("2d");H!==c.design.media.sticker&&!c.design.leaves.some(Qe=>Qe.stencil===H)&&(ge.fillStyle="#fff",ge.fillRect(0,0,ce.width,ce.height)),ge.drawImage(V,0,0,ce.width,ce.height);let Ue=F.texture=new Ds(ce);Ue.colorSpace=Un,Ue.anisotropy=4,Q()}).catch(()=>{o.get(H)===F&&s("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F.")}),F.promise}function fe(H){let F=H.design;c?.design.media.jacket!==F.media.jacket&&(f=h=0),c=H;let V=new Set(Object.keys(F.media).filter($=>$!=="music").map($=>F.media[$]).filter(Boolean));for(let $ of F.leaves)$.wing&&$.art&&V.add($.art),$.stencil&&V.add($.stencil);for(let[$,ce]of o)V.has($)||(ce.texture?.dispose(),o.delete($));u=Promise.all([...V].map(Z)),M.material.color.set(F.ribbonColor),C.material.color.copy(M.material.color),Q()}function be(H){let F=H.sheet.geometry.attributes,V=1;for(;V<F.uv.count&&F.uv.getY(V)===F.uv.getY(0);)V++;return{pos:F.position,w:V,h:F.uv.count/V-1}}function ie(H,F){let{side:V,obj:$}=H,ce=H.leaf,ge=H===k;if($.visible=!!ce?.wing&&(!ge||F.turning),!$.visible)return;U($,z(ce.art)||d),$.material.color.set(ce.art?16777215:16118505);let Ue=$.geometry.attributes.position,Qe=$.geometry.attributes.uv,{pos:L,w:_e,h:we}=be(H),ve=(1-H.amount)*Math.PI,Me=ce.wing*.0196*ce.width/100;for(let xe=0;xe<Ue.count;xe++){let Ee=Qe.getY(xe)*we,Ne=Math.floor(Ee),xt=Ee-Ne,mt=(Ne+1)*_e-1,P=Math.min(L.count-1,mt+_e),R=V===1?Qe.getX(xe):1-Qe.getX(xe),j=L.getX(mt)*(1-xt)+L.getX(P)*xt,re=L.getZ(mt)*(1-xt)+L.getZ(P)*xt,Ae=L.getY(mt)*(1-xt)+L.getY(P)*xt,le=Math.atan2(L.getZ(mt)-L.getZ(mt-1),V*(L.getX(mt)-L.getX(mt-1))),it=ve+le,Xe=.006+.017*Math.sin(R*Math.PI)*Math.sin(ve),ht=Me*R,tt=j+V*(ht*Math.cos(it)-Xe*Math.sin(le)),Pe=re+ht*Math.sin(it)+Xe*Math.cos(le);if(ce.fold==="poster"){let We=Me*.72;tt=j,Pe=re+.011;for(let rt=0;rt<4;rt++){let nt=Math.min(1,Math.max(0,4*R-rt))*We,Je=Math.max(0,Math.min(1,H.amount*1.48-.16*rt)),gt=le+(rt%2===0?Math.PI-.016:.014)*(1-Je);tt+=V*nt*Math.cos(gt),Pe+=nt*Math.sin(gt)}}else if(ce.fold==="photo"||ce.fold==="card"){let We=H.amount,rt=Math.sin(Math.PI*We),nt=Me*(ce.fold==="photo"?.8:.91),Je=nt*(ce.fold==="photo"?1.14:.614),gt=V*(.14+.52*We+.24*rt),q=(Qe.getX(xe)-.5)*nt,Ie=(Qe.getY(xe)-.5)*Je;tt=V*(.84+We*1.57)+q*Math.cos(gt)-Ie*Math.sin(gt),Ae=.33-1.64*We+q*Math.sin(gt)+Ie*Math.cos(gt),Pe=(.046+Math.max(.16,re))*(1-We)+.021+rt*(.49+q*.17+Ie*.21)}else if(ce.fold==="concertina"){let We=Me/1.6,rt=(1-H.amount)*Math.PI*.975+.025;tt=j,Pe=re+.007;for(let nt=0;nt<3;nt++){let Je=Math.min(1,Math.max(0,3*R-nt))*We,gt=le+(nt%2===0?rt:.015);tt+=V*Je*Math.cos(gt),Pe+=Je*Math.sin(gt)}}else if(ce.fold==="pocket"){let We=Math.abs(R-.5)*2,rt=Math.max(0,(Ee/we-.58)/.42),nt=(.58+.29*We)*Math.min(1,Ee/we/.58),Je=rt*(.36-.29*We);Ae=L.getY(0)+(L.getY(we*_e)-L.getY(0))*(nt+Je*(1-2*H.amount)),tt=j-V*ht*Math.cos(le),Pe=re-V*(j-tt)*Math.sin(le)+.035+.05*Math.sin(R*Math.PI)+Je*.9*Math.sin(H.amount*Math.PI)+.02*rt}else if(H.amount<.5){let We=(_e-1)*R*ce.wing/100,rt=mt-Math.floor(We),nt=We%1,Je=Math.min(L.count-1,rt+_e),gt=Be=>(Be(rt)*(1-nt)+Be(rt-1)*nt)*(1-xt)+(Be(Je)*(1-nt)+Be(Je-1)*nt)*xt,q=(1-2*H.amount)**3,Ie=Math.atan2(L.getZ(rt)-L.getZ(rt-1),V*(L.getX(rt)-L.getX(rt-1)));tt+=(gt(Be=>L.getX(Be))-V*Xe*Math.sin(Ie)-tt)*q,Pe+=(gt(Be=>L.getZ(Be))+Xe*Math.cos(Ie)-Pe)*q}Ue.setXYZ(xe,tt,Ae,Pe)}Ue.needsUpdate=!0,$.geometry.computeVertexNormals(),$.geometry.boundingSphere=null}function de(H,F,V){let $=H.geometry.attributes.position,ce=H.geometry.attributes.uv,ge=c.design.ribbon,Ue=V.ribbonHere;if(H.visible=!!ge,!H.visible)return;let Qe=V.ribbonSide??(ge<V.page?-1:1);H.userData.board=Qe;let{pos:L,w:_e,h:we}=be(I[Qe===1?1:0]);for(let ve=0;ve<$.count;ve++){let Me=ce.getX(ve)-.5,xe=1-ce.getY(ve),Ne=1-(.11+.89*(F?0:V.ribbonExposure??(Ue?1:0)))*(1-xe),xt=1.392-Ne*3.1+(xe>.98?Me*.04:0),mt=.145+.326*Ne+.066*Math.sin(5.1*Ne),P=Math.round(Math.max(0,Math.min(1,.5+xt/2.8))*we)*_e+Math.round(mt/1.98*(_e-1)),R=xt<-1.4?Math.max(.007,.04-(Math.abs(xt)-1.4)*.13):Ue||V.ribbonExposure>0?L.getZ(P)+.011:.041;$.setXYZ(ve,(F?-.956+mt:Qe*mt)+Me*.063,xt,(F?.105:R)+.002*Math.cos(Me*6)+.012*Math.sin(21*Ne)*Math.max(0,Ne-.9)*4)}$.needsUpdate=!0,H.geometry.computeVertexNormals(),H.geometry.boundingSphere=null}function ee(H){l=H,O.update(I[1].sheet);for(let F of I){let V=F.side<0?H.leftLeaf:H.rightLeaf,$=V?.page;F.leaf?.page!==$&&(F.amount=a.get($)??0),F.leaf=V,F.goal=a.get($)??0,ie(F,H)}k.leaf=H.turnLeaf,k.amount=a.get(k.leaf?.page)??0,ie(k,H),de(M,!1,H),de(C,!0,H)}function ae(H){let F=O.step(H),V=($,ce)=>$===ce||(F=!0,Math.abs($-ce)<.002)?ce:$+(ce-$)*(1-Math.exp(-H*.007));if(h=V(h,f),y.position.set(2.46*h,0,.22*Math.sin(Math.PI*h)),y.rotation.z=.09*Math.sin(Math.PI*h),y.visible=!!b.material.map&&h<.997,l)for(let $ of I)$.amount!==$.goal&&($.amount=V($.amount,$.goal),ie($,l));return F}return{finish:fe,update:ee,step:ae,get ready(){return u},file:z,art:H=>z(c?.design.media[H]),get front(){return z(c.design.media.front)},get mask(){return z(c.design.media.mask)},get caseOpen(){return O.open},get caseExtension(){return O.extension},toggleCase(){let H=O.toggle();return t(),H},get center(){return I.reduce((H,F)=>H+F.side*F.amount*(F.leaf?.wing||0)*.0098*(F.leaf?.fold==="poster"?2.88:F.leaf?.fold==="concertina"?1.87:["card","photo"].includes(F.leaf?.fold)?.53:1),0)},get extension(){return Math.max(0,...[...I,k].map(H=>H.amount*(H.leaf?.wing||0)/100*(H.leaf?.fold==="poster"?3.26:H.leaf?.fold==="concertina"?1.9:1)))},get unwrapped(){return!!f},toggleJacket(){return f=1-f,t(),f},wing(H){let F=I.find(V=>V.leaf?.page===H);F&&(F.goal=1-F.goal,a.set(H,F.goal),t())}}}var{PI:nh,cos:iC,sin:sC}=Math;function C_(n,{add:e,box:t,tube:i,trim:s}){let r=(o,a,c,l,u,h,f)=>{let d=new Da(h,h,f,32);d.rotateX(nh/2),d.translate(c,l,u),e(o,a,d)};if(n==="wire"||n==="coil"){let o=n==="coil",a=Math.max(5,Math.min(40,Math.round((o?26:19)*Math.sqrt(s.y/s.x)))),c=2.67/a,l=o?"enamel":"wire";for(let u of[!0,!1]){let h=u?"shut":"open",f=u?-.993:0,d=u?.088:.126,g=u?.119:.139,x=u?.132:.119,m=(_,v)=>[f+g*iC(_),v,d+x*sC(_)],p=(_,v,y,b=0,T=34)=>Array.from({length:T+1},(S,E)=>m(_+(v-_)*E/T,y+b*E/T));for(let _=0;_<a;_++){let v=-1.335+(_+.5)*c,y=o?[0]:[-.021,.021];for(let T of y){let S=v+T,E=u?.73:.19,w=o?p(E-nh,E+nh,S-c/2,c):p(E,E+nh*1.89,S);if(i(h,l,w,o?.0095:.0068,44),!o&&T<0){let M=E+nh*1.89;i(h,l,[m(M,S),m(M+.06,S+.012),m(M+.06,S+.03),m(M,S+.042)],.0068,12)}}let b=u?[-.903]:[-.134,.134];for(let T of b){let S=u?.175:.161;o?r(h,"hole",T,v,S,.017,.002):t(h,"hole",T,v,S,.034,.073,.0019,9e-4)}}}}else if(n==="screws"){t("shut","linen",-.918,0,.18,.171,2.85,.012,.004),t("shut","linen",-.918,0,.006,.171,2.85,.012,.004),t("shut","score",-.821,0,.177,.008,2.843,.006);for(let o of[-1.184,0,1.184])for(let a of[!0,!1]){let c=a?"shut":"open",l=a?.184:.161,u=a?-.919:0;r(c,"brass",u,o,l/2,.021,l),r(c,"hole",u,o,l+.001,.05,.004),r(c,"brass",u,o,l+.004,.046,.006),r(c,"gold",u,o,l+.009,.039,.005),r(c,"brass",u,o,l+.013,.033,.005);let h=new Ei(.046,.005,.002);h.rotateZ(o*.78+.23),h.translate(u,o,l+.016),e(c,"hole",h)}}else if(n==="japanese"){for(let a of[-1.284,-.428,.428,1.284])r("shut","hole",-.859,a,.176,.017,.002),i("shut","thread",[[-.859,a,.159],[-.859-.01,a,.187],[-.989,a,.185],[-1.011,a,.169],[-1.013,a,.01],[-.99,a,-.003],[-.859,a,-.004],[-.859,a,.018]],.0095,64),i("open","thread",[[-.131,a,.146],[-.122,a,.17],[0,a,.169],[.122,a,.17],[.131,a,.146]],.008,28);for(let a of[-.006,.187])i("shut","thread",[[-.859,-1.286,a],[-.859,-.428,a],[-.859,.428,a],[-.859,1.286,a]],.009,35);for(let a of[-.128,.128])i("open","thread",[[a,-1.284,.166],[a,0,.168],[a,1.284,.166]],.008);for(let a of[-1,1])i("shut","thread",[[-.859,a*1.284,.175],[-.859,a*1.303,.187],[-.859,a*1.425,.186],[-.859,a*1.442,.159],[-.859,a*1.442,.024],[-.859,a*1.425,-.005],[-.859,a*1.284,-.006]],.009,50)}else if(n==="coptic")for(let o of[-1.25,-.84,-.34,.34,.84,1.25]){for(let a=0;a<8;a++){let c=.032+a*.01435;for(let l of[-1,1])i("shut",l===1?"thread":"ply",[[-.991,o,c],[-1.002,o+l*.019,c+.003],[-1.006,o+l*.02,c+.01],[-1.002,o,c+.017]],.0048,16),i("open","thread",[new N((a-4)*.027,o,.028).toArray(),[(a-3.5)*.027,o+l*.016,.013],[(a-3)*.027,o,.026]],.004,10)}for(let a of[-1,1]){let c=.087+a*.088;i("shut","thread",[[-.915,o,c-a*.016],[-.919,o,c+a*.007],[-.962,o,c+a*.004],[-1.005,o,c-a*.024],[-1.001,o,c-a*.036]],.0062,26)}}}function R_(n,e,t,i={x:1,y:1}){let s="",r=[],o=[],a=[...n.children,...e.children],c=a.filter(f=>f.name==="\u041F\u0435\u0447\u0430\u0442\u044C").map(f=>[f.geometry.attributes.uv,f.geometry.attributes.uv.array.slice()]),l=["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438","\u041F\u0440\u043E\u043A\u043E\u043B\u044B"];function u(){for(let f of r)f.removeFromParent(),f.geometry.dispose(),f.material.dispose();r=[],o=[]}function h(f){u();let d=f==="open",g=["case5","case9","case8"].includes(f);for(let ee of a)l.includes(ee.name)&&(ee.visible=d),["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"].includes(ee.name)&&o.push([ee.material,"thread",1]),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(ee.name)&&ee.parent===e&&(ee.visible=d||["otabind","swiss","coptic","japanese","screws","wire","coil"].includes(f)),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(ee.name)&&ee.parent===n&&(ee.visible=!["knot","staples","singer","wire","coil"].includes(f));let x={case5:.219,case8:.062,case9:.024,otabind:.086,screws:.153,japanese:.153,wire:.105,coil:.104,coptic:.065,swiss:.112}[f]??.022,m=d?0:(x+.001)/1.979;for(let[ee,ae]of c){for(let H=0;H<ee.count;H++)ee.setXY(H,(ae[2*H]-m)/(1-m),.5+(ae[2*H+1]-.5)/(1-m));ee.needsUpdate=!0}if(d)return;let p=new Map;function _(ee,ae,H){if(H.index){let V=H.toNonIndexed();H.dispose(),H=V}let F=ee+"/"+ae;p.has(F)||p.set(F,{where:ee,kind:ae,list:[]}),p.get(F).list.push(H)}function v(ee,ae,H,F,V,$,ce,ge,Ue=.0018){let Qe=new Rr($,ce,ge,3,Math.min($/2,ce/2,ge/2,Ue));Qe.translate(H,F,V),_(ee,ae,Qe)}function y(ee,ae,H,F,V,$,ce,ge,Ue){v("shut",ae,H,F,V,$,ce,ge,Ue),v(ee?"front":"back",ae,(ee?-1:1)*(H+1.0695),F,ee?.1746-V:V,$,ce,ge,Ue)}function b(ee,ae,H,F,V=28){let $=new ls(H.map(([ce,ge,Ue])=>new N(ce,ge,Ue)));_(ee,ae,new to($,V,F,12,!1))}let T=["singer","staples","knot"].includes(f),S=f==="otabind",E=f==="flap",w=f==="wire",M=f==="coil",C=w||M,I=f==="screws",U=f==="japanese",k=f==="coptic",z=f==="swiss",O=g&&f!=="case8"||z?"linen":"paper",Q=g?2.858:2.847,Z=S?-1.078:z?-1.045:f==="case5"?-1.037:f==="case8"?-1.024:f==="case9"?-.999:T?-1.018:-1.002,fe=f==="case8"?.039:g?.018:.009,be=f==="case9"?"ivory":O;function ie(ee,ae,H){let F=new qo(ee.map(([$,ce])=>new qe($,ce))),V=new Na(F,{steps:1,depth:H,bevelEnabled:!1});V.rotateX(Math.PI/2),V.translate(0,H/2,0),_("shut",ae,V)}if(T||S||f==="case5"||z){let ae=[],H=T?.037:z?.005:S?.045:.032,F=T?.087:S?.084:.086;for(let $=0;$<=36;$++){let ce=$/36*Math.PI;ae.push([Z-fe*.5+H*(1-Math.sin(ce)),.0875-F*Math.cos(ce)])}let V=ae.map(([$,ce])=>[$+fe*.73,.0875+(ce-.0875)*(1-fe*4)]);ie([[-.941,.0875-F],...ae,[-.941,.0875+F],[-.941,V.at(-1)[1]],...V.reverse(),[-.941,V.at(-1)[1]]],O,Q)}else!C&&!I&&!k&&!U&&v("shut",O,Z,0,.0875,fe,f==="case9"?2.805:Q,f==="case9"?.126:.171,.008);!C&&!I&&!k&&!U&&v("open",O,z?.04:0,0,.008,S?.36:z?.39:.24,Q,.013,.005);for(let ee of[!0,!1]){let ae=ee?.164:.011,H=f==="case8"?-.959:-.948;!T&&!S&&!z&&!C&&!I&&!k&&!U&&f!=="case5"&&v("shut",O,(Z+H)/2,0,f==="case9"?ee?.147:.028:ae,H-Z+.008,Q,f==="case9"?.006:.019,.005);let F=ee?.1757:4e-4;if(x>.001&&(y(ee,be,-.962+x/2,0,F,x,Q,.0036,.0014),!T&&!C&&y(ee,"score",-.963+x,0,F,.0036,Q-.004,.0039,.0015)),f==="glue"||S){let V=S?[-.917,-.879]:[-.9];for(let $ of V)y(ee,"score",$,0,F,.0036,Q-.004,.0028,.001),y(ee,"ivory",$+.0029,0,F,.0013,Q-.004,.0022,5e-4)}if(f==="case9"||f==="case8"||f==="case5"){let V=f==="case8"?"lining":f==="case5"?"linen":"ivory";for(let $ of[-1,1])y(ee,V,.031,$*1.426,ae,1.987,.009,.023,.003),f==="case8"&&y(ee,"paper",.031,$*1.43,F,1.99,.016,.009,.003);y(ee,V,1.021,0,ae,.009,2.851,.023,.003),f==="case8"&&(y(ee,"paper",-.951,0,ae,.02,2.861,.033,.005),v("shut","score",-.978,0,ae,.011,2.845,.023,.004)),f==="case9"&&y(ee,"ivory",-.964,0,ae,.017,2.855,.029,.003)}}if(z&&(v("shut","linen",-.98,0,.059,.046,2.798,.068,.008),v("open","linen",.066,0,.029,.104,2.8,.018),v("open","linen",-.17,0,.033,.118,2.844,.004),v("open","score",-.227,0,.034,.004,2.842,.004)),(C||I||U||k)&&C_(f,{add:_,box:v,tube:b,trim:i}),S){for(let ee=0;ee<8;ee++){let ae=.038+ee*.01435;b("shut","ivory",[[-.986,-1.401,ae-.006],[-.999,-1.401,ae],[-.986,-1.401,ae+.006]],.00145,12),b("shut","ivory",[[-.986,1.401,ae-.006],[-.999,1.401,ae],[-.986,1.401,ae+.006]],.00145,12)}for(let ee of[-1,1])v("open","ivory",ee*.129,0,.016,.034,2.808,.009)}if(f==="case5"){for(let ee of[-1,1]){v("shut","ivory",-.991,ee*1.405,.088,.018,.012,.114);for(let ae=0;ae<16;ae++){let H=.034+ae*.0071;b("shut",ae%2?"gold":"linen",[[-.99,ee*1.397,H],[-.997,ee*1.413,H+.002],[-.984,ee*1.407,H+.003]],.0033,10)}}for(let ee=0;ee<3;ee++){let ae=["ruby","gold","blue"][ee],H=.055+ee*.032,F=(V,$,ce,ge)=>{let Ue=new bn(.056,.22,6,24),Qe=Ue.attributes.position;for(let L=0;L<Qe.count;L++){let _e=Qe.getX(L),we=Qe.getY(L)/.22+.5;Qe.setXYZ(L,$+_e+(.018+ee*.059)*we*we,ce+(.222+ee*.033)*we+_e*.36*we,ge+.021*Math.sin(we*5+ee*.6)+.002*Math.cos(_e*115))}Ue.computeVertexNormals(),_(V,ae,Ue)};F("shut",-.915,1.377,H),F("open",.118+ee*.039,1.373,.047+ee*.008)}}if(E){for(let ee of[-1,1])b("shut","ivory",[[.275,ee*1.424,.033],[.91,ee*1.424,.033],[1.028,ee*1.424,.029],[1.026,ee*1.424,.009],[.956,ee*1.424,.006]],.0028,46);y(!0,"paper",1.022,0,.158,.016,2.844,.033,.005),y(!0,"paper",.692,0,.144,.664,2.839,.005),y(!0,"score",.36,0,.144,.004,2.839,.005),y(!1,"paper",1.022,0,.018,.012,2.844,.034,.005),y(!1,"paper",.658,0,.0305,.728,2.839,.005),y(!1,"score",.294,0,.0305,.004,2.839,.005);for(let ee of[-1,1])y(!1,"ivory",.65,ee*1.421,.026,.732,.004,.004);for(let ee=0;ee<8;ee++)v("shut","thread",-.985,1.401,.037+ee*.01435,.019,.004,.003)}if(T){let ee=f==="staples",ae=f==="knot",H=ee?"wire":"thread";for(let F of[!0,!1]){let V=F?"shut":"open",$=(ge,Ue=0,Qe=0)=>F?[Z-fe/2-Ue,ge,.088+Qe]:[Qe,ge,.057+Ue],ce=ge=>{let Ue=new Du(ae?.013:.0062,12,8);Ue.scale(...F?[.34,1,1]:[1,1,.34]),Ue.translate(...$(ge,8e-4)),_(V,"hole",Ue)};if(ee)for(let ge of[-.68,.68]){let Ue=ge-.077,Qe=ge+.077;if(ce(Ue),ce(Qe),F)b(V,H,[$(Ue,-.01),$(Ue,.003),$(Ue+.009,.005),$(Qe-.009,.005),$(Qe,.003),$(Qe,-.01)],.0037,36);else for(let L of[-1,1])b(V,H,[$(ge+L*.077,-.009),$(ge+L*.077,.004),$(ge+L*.064,.006),$(ge+L*.022,.003)],.0034,18)}else if(ae){let ge=(Ue,Qe)=>{let L=new ls(Ue.map(ve=>new N(...$(...ve)))),_e=Math.max(24,Math.ceil(L.getLength()*222)),we=L.computeFrenetFrames(_e,!1);for(let ve=0;ve<3;ve++){let Me=[];for(let xe=0;xe<=_e;xe++){let Ee=xe*.89+ve*2*Math.PI/3;Me.push(L.getPointAt(xe/_e).addScaledVector(we.normals[xe],Qe*.49*Math.cos(Ee)).addScaledVector(we.binormals[xe],Qe*.49*Math.sin(Ee)).toArray())}b(V,ve===1?"ply":"thread",Me,Qe*.59,_e)}};for(let Ue of[-1.12,0,1.12])ce(Ue);for(let Ue of[-1,1])ge([[0,-.004],[Ue*.022,.01],[Ue*.53,.009],[Ue*1.102,.009],[Ue*1.12,-.004]],.0083),F&&(ge([[Ue*.005,.008],[Ue*.019,.021,.009],[Ue*.013,.043,.013],[-Ue*.013,.041,.002],[-Ue*.017,.026,-.003],[0,.018,.011]],.009),Ue<0?ge([[0,.024,.007],[-.038,.052,.02],[-.119,.081,.017],[-.206,.139,.009],[-.286,.161,.001]],.0082):ge([[0,.028,.012],[.035,.051,.035],[.099,.052,.085],[.143,.047,.13],[.198,.071,.15]],.0082))}else{for(let ge=0;ge<43;ge++){let Ue=-1.333+ge*.062,Qe=8e-4*Math.sin(ge*12.23);ce(Ue),b(V,H,[$(Ue,-.003,Qe),$(Ue+.006,.003,Qe),$(Ue+.031,.004,Qe),$(Ue+.056,.003,Qe),$(Ue+.062,-.003,Qe)],.003,16)}ce(1.333),F&&b(V,H,[$(1.333),$(1.384,.008),$(1.421,.012,.008),$(1.457,.028,.018)],.0024)}}}let de={brass:13408597,wire:14278625,hole:2496533,ivory:15656403,lining:2378159,ruby:11735090,blue:2243974,gold:15707431};for(let{where:ee,kind:ae,list:H}of p.values()){let F=ju(H);H.forEach(Qe=>Qe.dispose());let V=ae==="wire"||ae==="brass",$=ae==="linen",ce=new dn({color:de[ae]??16777215,side:hn,roughness:V?.23:$?.86:["ruby","blue","gold"].includes(ae)?.34:.66,metalness:V?.57:0});Object.hasOwn(de,ae)||o.push([ce,["thread","ply"].includes(ae)?"thread":"binding",ae==="score"?.39:ae==="ply"?.7:1]);let ge=new Vt(F,ce);ee==="shut"&&T&&["thread","ply","wire","hole"].includes(ae)&&(ge.userData.atFold=!0),ge.name=$?"\u0422\u043A\u0430\u043D\u044C":"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 "+ae,ae==="enamel"&&(ce.roughness=.24,ce.metalness=.14),(ae==="thread"||ae==="ply"||ae==="wire")&&(ce.roughness=V?.18:.82),ge.castShadow=!0,ge.receiveShadow=!0,(ee==="shut"?e:ee==="open"?n:n.children.find(Qe=>Qe.userData.board===(ee==="front"?-1:1)&&Qe.name==="\u0424\u043E\u0440\u0437\u0430\u0446")).add(ge),r.push(ge),t(ge)}}return(f,d=1)=>{s!==f.bindingType&&(h(f.bindingType),s=f.bindingType);let g=Hr(f);for(let x of a)l.includes(x.name)&&(x.visible=g&&s==="open");for(let x of r)["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 thread","\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 ply"].includes(x.name)&&(x.visible=g);for(let x of r)x.userData.atFold&&(x.scale.z=1/d,x.position.z=.088*(1-1/d));for(let[x,m,p]of o)x.color.set(f[m]).multiplyScalar(p)}}function I_(n){let e=n.bindings.filter(o=>!["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),t=n.closed.filter(o=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),i=t.find(o=>o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"),s=Math.min(...i.p.filter((o,a)=>a%3===0)),r=i.p[2]+7e-4;for(let o of t){let a=o.p[2]>.1,c=a?-1:1,l=o.p.map((u,h)=>h%3===0?c*(u-s+.111):h%3===2&&a?r-u:u);e.push({...o,p:l,side:c,print:o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"?o.p:null})}return e}function P_(n,e=!1){let i=e?2:4,s=n.N,r=n.M,o=s*2,a=r*i,c=n.right.p,l=new Float32Array((o+1)*(r+1)*3);function u(d,g,x,m,p,_){let v=d[g],y=d[g+x],b=m===0?2*v-y:d[g-x],T=m+2>p?2*y-v:d[g+x*2];return v+.5*_*(y-b+_*(2*b-5*v+4*y-T+_*(3*(v-y)+T-b)))}let h={p:new Float32Array((o+1)*(a+1)*3),i:[]},f={p:new Float32Array(h.p.length),i:[]};for(let[d,g]of[[h,c],[f,n.left.p]]){for(let x=0;x<=r;x++)for(let m=0;m<=o;m++){let p=Math.min(s-1,Math.floor(m/2));for(let _=0;_<3;_++)l[(x*(o+1)+m)*3+_]=u(g,(x*(s+1)+p)*3+_,3,p,s,m/2-p)}for(let x=0;x<=a;x++){let m=Math.min(r-1,Math.floor(x/i));for(let p=0;p<=o;p++){let _=x*(o+1)+p;for(let v=0;v<3;v++)d.p[3*_+v]=u(l,(m*(o+1)+p)*3+v,(o+1)*3,m,r,x/i-m);if(p<o&&x<a){let v=_+o+1;d===h?d.i.push(_,_+1,v+1,_,v+1,v):d.i.push(_,v+1,_+1,_,v,v+1)}}}}return{N:o,M:a,right:h,left:f,split:n.split,rx:2,ry:i}}var{PI:ni,sin:tn,cos:Ii,exp:ks,max:nc,min:go,sqrt:D_}=Math,Qs=n=>nc(0,go(1,+n||0)),tp=16776956;function rC(n,e,t){let i=new Uint8Array(4*n*e),s=51519526,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++)for(let c=0;c<n;c++){let l=(c+a*n)*4,u=t(c,a,r);i[l]=i[l+1]=i[l+2]=go(255,nc(0,u)),i[l+3]=255}let o=new eo(i,n,e,ts);return o.wrapS=o.wrapT=fr,o.generateMipmaps=!0,o.magFilter=Hi,o.minFilter=Ks,o.anisotropy=4,o.needsUpdate=!0,o}function Ko(n,e){let t=n.material,i=!!e?.userData.cut;!!t.alphaTest!==i&&(t.alphaTest=i?.012:0,t.needsUpdate=!0);let s=t.userData.paper&&e?.userData.transmission||0;t.userData.vellum&&(t.userData.vellum.value=s),t.transparent!==!!s&&(t.transparent=!!s,t.depthWrite=!s,t.needsUpdate=!0,n.renderOrder=s?8:0),n.material.userData.printLink=e||null,(e||null)!==t.map&&(!!e!=!!t.map&&(t.needsUpdate=!0),t.map=e||null)}function ih(n,e){let t=new An;return t.setAttribute("position",new en(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function pl(n,e,t,i){let s=n.attributes.position.array,r=n.attributes.normal.array;for(let o=0;o<t;o++)for(let a=0;a<e;a++){let c=(o*e+a)*3,l=a?c-3:c,u=a===e-1?c:c+3,h=o?c-3*e:c,f=o===t-1?c:c+3*e,d=s[u]-s[l],g=s[u+1]-s[l+1],x=s[u+2]-s[l+2],m=s[f]-s[h],p=s[f+1]-s[h+1],_=s[f+2]-s[h+2],v=g*_-x*p,y=x*m-d*_,b=d*p-g*m,T=i/D_(nc(1e-22,v*v+y*y+b*b));r[c]=v*T,r[c+1]=y*T,r[c+2]=b*T}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0,n.boundingSphere=null}function tc(n,e,t,i,s=!0){let r=new Vt(t,i);return r.name=e,r.castShadow=s,r.receiveShadow=!0,n.add(r),r}var oC={\u041F\u043E\u043B\u043E\u0442\u043D\u043E:1320260,\u0424\u043E\u0440\u0437\u0430\u0446:15328208,\u0424\u0430\u043B\u044C\u0446:4798771,\u041A\u0430\u0440\u0442\u043E\u043D:11639936,\u0421\u0440\u0435\u0437:15262934,\u0421\u0433\u0438\u0431\u044B:15920092,\u041A\u0440\u0430\u0439:14011070,\u041F\u0440\u043E\u043A\u043E\u043B\u044B:4988948,\u041D\u0438\u0442\u044C:13444107,\u041F\u0435\u0447\u0430\u0442\u044C:16381422};function U_(n,e,t){let i=new Map,s=[];function r(u,h){let f=h+"-"+u;return i.has(f)||i.set(f,{key:u,side:h,p:[],i:[]}),i.get(f)}for(let u of e==="bindings"?I_(n):n[e]){let h=u.side||0,f=r(u.mat,h),d=f.p.length/3;u.print&&(f.print=u.print);for(let g of u.p)f.p.push(g);for(let g of u.i)f.i.push(g+d)}let o=r("\u041D\u0438\u0442\u044C",0),a=[],c=[];o.shading=[];for(let u of n.threadpaths[e]){let h=new ls(u.pts.map(_=>new N(..._)),!1,"catmullrom",.5),f=h.getLength(),d=3,g=Math.max(10,Math.ceil(f/(e==="closed"?.00182:.00245))),x=h.computeFrenetFrames(g,!1),m=h.getSpacedPoints(g),p=e==="closed"?12:9;if(e==="closed"){f<.1&&c.push(m[0],m[g]);for(let _=2;_<g-1;_+=5){let v=m[_],y=tn(v.y*1317+v.z*728)*ni,b=x.normals[_],T=x.binormals[_],S=x.tangents[_],E=b.clone().multiplyScalar(Ii(y)).addScaledVector(T,tn(y)),w=v.clone().addScaledVector(E,u.r*.88),M=w.clone().addScaledVector(E,u.r*(.64+.31*tn(v.y*2574))),C=M.clone().lerp(w,.34).addScaledVector(S,.0013);M.addScaledVector(S,.0031+.0017*Ii(y)),a.push(...w.toArray(),...C.toArray(),...C.toArray(),...M.toArray())}}for(let _=0;_<d;_++){let v=o.p.length/3;for(let y=0;y<=g;y++){let b=y*f/g,T=b*ni*2/.0164+2*ni*_/d+.082*tn(b*136),S=u.r*(1+.036*tn(b*184)+.017*tn(b*563)),E=.962+.045*Ii(4.1*_+.7)+.026*tn(b*97+_),w=.47*S,M=.58*S,C=m[y],I=x.normals[y],U=x.binormals[y];for(let k=0;k<p;k++){let z=k*2*ni/p+T,O=w*Ii(T)+M*Ii(z),Q=w*tn(T)+M*tn(z);o.p.push(C.x+O*I.x+Q*U.x,C.y+O*I.y+Q*U.y,C.z+O*I.z+Q*U.z);let fe=(.76+.24*Ii(z-T))*E;if(o.shading.push(fe,fe*(1+.07*tn(_*2)),fe),y){let be=v+y*p+k,ie=v+y*p+(k+1)%p;o.i.push(be-p,ie-p,be,ie-p,ie,be)}}}}}if(a.length){let u=new An;u.setAttribute("position",new en(a,3));let h=new _u(u,new el({color:12530459,transparent:!0,opacity:.27,depthWrite:!1}));h.name="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438",t.add(h)}let l;for(let{side:u,key:h,p:f,i:d,shading:g,print:x}of i.values()){let m=new dn({color:oC[h]||tp,roughness:h==="\u041D\u0438\u0442\u044C"?.73:.87,side:hn});if(h==="\u0421\u0433\u0438\u0431\u044B"&&c.length)for(let v=0;v<f.length;v+=3){if(f[v]>-.99)continue;let y=16;for(let b of c){let T=(f[v+1]-b.y)*102,S=(f[v+2]-b.z)*131;y=go(y,T*T+S*S)}f[v]+=.00106*ks(-y)*go(1,(-.99-f[v])*170)}let p=ih(f,d);if(g&&(p.setAttribute("color",new en(g,3)),m.vertexColors=!0),h==="\u041F\u0435\u0447\u0430\u0442\u044C"){let v=[],y=x||f;for(let b=0;b<y.length;b+=3)v.push((y[b]-.031)/1.979+.5,y[b+1]/2.846+.5);p.setAttribute("uv",new en(v,2))}if(h==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"){let v=[];for(let y=0;y<f.length;y+=3)v.push((u||1)*f[y]*2.85+f[y+2],f[y+1]*2.85+f[y+2]);p.setAttribute("uv",new en(v,2))}let _=tc(t,h,p,m,!0);_.userData.board=u,h==="\u041D\u0438\u0442\u044C"&&(_.userData.yarns=n.threadpaths[e]),h==="\u041F\u0435\u0447\u0430\u0442\u044C"&&(l=_),u&&s.push({obj:_,side:u})}return{boards:s,title:l}}function N_(n,e=63){let t=new _n;t.name="\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A";let{title:i}=U_({...n,closed:vx(n.closed,e)},"closed",t);return{group:t,cover:s=>s&&Ko(i,s),hit:s=>s.intersectObject(i,!1)[0]}}function F_(n,e=!1,t=63){let i=new _n;i.name="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0411\u043B\u043E\u043A";let{N:s,M:r,left:o,right:a,split:c,rx:l,ry:u}=P_(n,e),h=(r+1)*(s+1),{boards:f,title:d}=U_(n,"bindings",i),g=[-1,1].map(Y=>{let ue=new bn(1,1,12,1),ke=tc(i,"\u0428\u0430\u0440\u043D\u0438\u0440",ue,new dn({color:13220516,side:hn,roughness:.9}));return ke.userData.board=Y,()=>{let Le=ue.attributes.position;for(let ot=0;ot<=12;ot++){let Ke=ot/12,Ze=xe.layFlat?.004*(1-Ke)+(.017*ae+.004*H)*Ke:.084*(1-Ke)+(.119*ae+.004*H)*Ke,st=.046*(1-Ke)+(x+xt(Y)+.119*H-.004*ae)*Ke+.003*tn(Ke*ni);Le.setXYZ(ot,Y*Ze,1.398,st),Le.setXYZ(ot+12+1,Y*Ze,-1.398,st)}Le.needsUpdate=!0,ue.computeVertexNormals(),ue.boundingSphere=null}}),x=n.base,m=n.pulp;function p(Y){return new dn({color:tp,roughness:.84,side:Y,shadowSide:hn,vertexColors:!0})}function _(Y,se,ue){let ke=Y<0?o:a,Le=ih(ke.p,ke.i);Le.attributes.position.setUsage(Ha);let ot=new Float32Array(2*h),Ke=new Float32Array(2*h),Ze=new Float32Array(3*h);for(let G=0;G<h;G++){let oe=G%(s+1)/s,me=Math.floor(G/(s+1))/r;ot[2*G]=Y<0?1-oe:oe,Ke[2*G]=1-ot[2*G],ot[2*G+1]=Ke[2*G+1]=me;let A=1-.32*ks(-60*oe)-.045*ks(-15*oe)-.018*Math.pow(oe,15);Ze[3*G]=Ze[3*G+1]=Ze[3*G+2]=A}Le.setAttribute("color",new qt(Ze,3)),Le.setAttribute("uv",new qt(ot,2));let st=tc(i,se,Le,p(vs));st.userData.grid=[s,r];let Fe={s:Y,geo:Le,face:st};if(st.material.userData.paper=!0,st.userData.board=Y,ue){let G=new An;G.setIndex(Le.getIndex());for(let oe of["position","normal","color"])G.setAttribute(oe,Le.attributes[oe]);G.setAttribute("uv",new qt(Ke,2)),Fe.verso=tc(i,se+" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",G,p(fi),!1),Fe.verso.userData.board=Y,Fe.verso.userData.grid=[s,r],st.material.userData.back={value:null},Fe.verso.material.userData.back={value:null},Fe.verso.material.userData.paper=!0}return Fe}let v=_(-1,"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),y=_(1,"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),b=_(-1,"\u041B\u0435\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),T=_(1,"\u041F\u0440\u0430\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),S=_(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",!0),E=Array.from({length:3},(Y,se)=>_(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435 "+(se+2),!0));function w(Y,se,ue){Ko(Y.face,se),Ko(Y.verso,ue),Y.face.material.userData.back.value=ue||null,Y.verso.material.userData.back.value=se||null}let M;function C(Y){M||(M=new eo(new Uint8Array([249,250,247,90]),1,1),M.colorSpace=Un);let se=Y.userData.transmission;return M.userData.transmission!==se&&(M.userData.transmission=se,M.image.data[3]=Math.round(255*(1-se)),M.needsUpdate=!0),M}let I=[v.face,y.face,v.verso,y.verso],U=[];for(let Y=0;Y<s;Y++)U.push(Y);for(let Y=0;Y<r;Y++)U.push(Y*(s+1)+s);for(let Y=s;Y>=0;Y--)U.push(r*(s+1)+Y);let k=U.length,z=U.filter(Y=>Y%(s+1)%l===0&&Math.floor(Y/(s+1))%u===0),O=z.length,Q=t*3,Z=rC(256,512,(Y,se,ue)=>{let ke=se>>3;return[187,215,237,245,249,241,231,199][se%8]+8*(ue()-.5)+5*tn(ke*2.455)+2*Ii(.5*Y+ke)});function fe(Y){let se=new Float32Array(3*O*(Q+1)),ue=new Float32Array(2*O*(Q+1)),ke=[],Le=new Float32Array(se.length);for(let Ze=0;Ze<=Q;Ze++)for(let st=0;st<O;st++){let Fe=Ze*O+st;ue[2*Fe]=st/(O-1)*7,ue[2*Fe+1]=Ze/(3*(t+1));let G=Math.floor(Ze/3),oe=[.64,1,.94][Ze%3]*(.977+.023*Ii(1.32*G))*(G%8===0&&Ze%3===0?.81:1);Le[3*Fe]=oe,Le[3*Fe+1]=oe*.996,Le[3*Fe+2]=oe*.984,Ze<Q&&st<O-1&&(Y>0?ke.push(Fe,Fe+1,Fe+1+O,Fe,Fe+1+O,Fe+O):ke.push(Fe,Fe+1+O,Fe+1,Fe,Fe+O,Fe+1+O))}let ot=ih(se,ke);ot.setAttribute("uv",new qt(ue,2)),ot.setAttribute("color",new qt(Le,3));let Ke=new dn({map:Z,color:16776696,roughness:.8,vertexColors:!0,side:hn});return tc(i,"\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",ot,Ke).userData.board=Y,{g:ot,s:Y}}let be=[fe(-1),fe(1)];function ie(Y){let se=[],ue=new Float32Array(k*6);for(let Ze=1;Ze<k;Ze++){let st=Ze*2;se.push(st-2,st-1,st,st,st-1,st+1)}let ke=ih(ue,se),Le=new dn({color:tp,roughness:.78,side:hn}),ot=tc(i,"\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",ke,Le,!1);ot.userData.board=Y.s,ot.userData.moving=Y===S||E.includes(Y);let Ke=Y.verso.geometry;Ke.setAttribute("position",Y.geo.attributes.position.clone().setUsage(Ha)),Y.rim=ot,Y.thicken=()=>{let Ze=Y.geo.attributes.position.array,st=Y.geo.attributes.normal.array,Fe=Ke.attributes.position.array,G=ke.attributes.position.array;for(let oe=0;oe<Ze.length;oe++)Fe[oe]=Ze[oe]-o0*(Y.gauge||xe.caliper||1)*st[oe];for(let oe=0;oe<k;oe++){let me=3*U[oe];for(let A=0;A<3;A++)G[oe*6+A]=Ze[me+A],G[oe*6+3+A]=Fe[me+A]}ke.attributes.position.needsUpdate=Ke.attributes.position.needsUpdate=!0,ke.computeVertexNormals(),ke.boundingSphere=Ke.boundingSphere=null}}[v,y,S,...E].forEach(ie);let de,ee,ae,H,F,V=new Float32Array(h),$=new Float32Array(h),ce=new Float32Array(h),ge=new Float32Array(h),Ue=qy(s,r,a.p),Qe=new Float32Array(h),L=new Float32Array(h),_e=be.flatMap(({s:Y})=>[0,.47].map(se=>{let ue=Y<0?o:a,ke=ih(ue.p,ue.i),Le=new dn({color:se?tp:16382196,roughness:.82,side:hn}),ot=tc(i,"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",ke,Le);return ot.userData.grid=[s,r],ot.userData.board=Y,ot.userData.wind=se?.69:.36,{g:ke,s:Y,lift:se,slip:ot}}));function we(Y,se){if(!xe.corner)return;let ue=Ja*(se?.width||100)/100,ke=2.8*(se?.height||100)/100,Le=xe.corner*.0032,ot=Math.max(0,Math.floor(s*(1-Le/ue)));for(let Ke=0;Ke<=r;Ke++){let Ze=Math.min(Ke,r-Ke)*ke/r;if(!(Ze>=Le))for(let st=s;st>=ot;st--){let Fe=(s-st)*ue/s,G=Kd(Fe,Ze,Le);if(!G)continue;let oe=(Ke*(s+1)+st)*3,me=st-(Le-Fe)*G*s/ue,A=Math.floor(me),D=me-A,B=(Ke*(s+1)+A)*3;for(let J=0;J<3;J++)Y[oe+J]=Y[B+J]*(1-D)+Y[B+J+3]*D;Y[oe+1]+=(Ke<r*.5?1:-1)*(Le-Ze)*G}}}function ve({g:Y,s:se,lift:ue,slip:ke}){let Le=se>0?V:$,ot=se>0?Qe:L,Ke=se<0?de:1-de,Ze=Wp(t,de);if(ke.visible=(se<0?Ze.left:Ze.right)>1&&F>0,!ke.visible)return;let st=Y.attributes.position.array;for(let Fe=0;Fe<h;Fe++){let G=Fe%(s+1)/s,oe=(se>0?ce:ge)[Fe],me=a.p[Fe*3+1],A=ot[Fe],D=A*(ue?.11:.23),B=D*G;st[Fe*3]=se*(oe+B)*ae,st[Fe*3+1]=me*(1+D*.33),st[Fe*3+2]=Le[Fe]+H*(oe+B)-.0036-(1-ue)*A}we(st),pl(Y,s+1,r+1,se)}function Me(Y,se,ue){let ke=se/1.4,Le=(1-ue*ke)*.5,ot=2.3*ue+de*7,Ke=.014*Y**4*(.81+.19*tn(3*se+ot))+(.031*Le**5+.017*(1-Le)**6)*Y**3+.006*ke**8*(1-ks(-4*Y)),Ze=go(1,(ue>0?1-de:de)*18)*go(1,F*3.9)*(1+.34*F);return Ke*Ze}let xe={pile:Hl(t),ridge:1,flexibility:1,open:0},Ee=!1,Ne=()=>x+Math.max(.004,m*xe.pile)+.004;function xt(Y){if(!xe.layFlat)return 0;let se=Y<0?de:1-de;return Ne()-x-nc(.004,m*se*xe.pile)}function mt(Y){if(!!Y.layFlat!=!!xe.layFlat)for(let se of[v,y,b,T,S,...E]){let ue=se.geo.attributes.color;for(let ke=0;ke<=s;ke++){let Le=ke/s,ot=1-.018*Math.pow(Le,15)-(Y.layFlat?0:.32*ks(-60*Le)+.045*ks(-15*Le));for(let Ke=ke;Ke<h;Ke+=s+1)ue.setXYZ(Ke,ot,ot,ot)}ue.needsUpdate=!0}xe=Y,Ee=!0}function P(){let Y=s+1;if(xe.layFlat){let se=Ne();for(let ue=0;ue<=s;ue++){let ke=ue/s,Le=Ja*ke,ot=F*.12*tn(ni*ke);for(let Ke=ue;Ke<h;Ke+=Y)ge[Ke]=ce[Ke]=Le,$[Ke]=V[Ke]=se+ot,L[Ke]=Qe[Ke]=0}return}for(let se=0;se<=s;se++){let ue=se/s,ke=(de-c)*m*(1-ks(-10*ue))*xe.pile,Le=F*.115*tn(ni*ue)*(1.25-.65*ue),ot=ae+(1-ae)*ks(-12*ue);for(let Ke=se;Ke<h;Ke+=Y){let Ze=a.p[Ke*3+1],st=ni*de*10,G=(.65*F+.23*Math.abs(de-c))*ue*ue*Math.min(1,Hl(t))*(.012*tn(3.2*Ze+2*ue+st)+.003*Ii(6*Ze-ue*3));Qe[Ke]=Me(ue,Ze,1),L[Ke]=Me(ue,Ze,-1);let oe=a.p[Ke*3+2]-x,me=o.p[Ke*3+2]-x,A=(xe.ridge-1)*(1-ks(-30*ue))*ks(-6*ue),D=(oe+(oe-m*(1-c))*A)*xe.pile,B=(me+(me-m*c)*A)*xe.pile,J=Math.min(.003,o0*(xe.caliper||1)*.5);V[Ke]=x+nc(J,(D-ke+Le+G+Qe[Ke])*ot),$[Ke]=x+nc(J,(B+ke+Le-.86*G+L[Ke])*ot)}}Ue(ce,V,ae,H),Ue(ge,$,ae,H)}function R({g:Y,s:se}){let ue=Y.attributes.position.array,ke=se<0?$:V,Le=se<0?L:Qe,ot=se<0?de:1-de,Ke=Wp(t,de),Ze=3*(se<0?Ke.left:Ke.right),st=x+xt(se);if(Y.setDrawRange(0,6*(O-1)*Ze),!!Ze){for(let Fe=0;Fe<=Ze;Fe++){let G=Math.floor(Fe/3),oe=Fe%3,me=(G+[0,.19,.82][oe])/(Ze/3),A=me+.0017*tn(G*.785398)*tn(me*ni),D=(1-A)*(.004+.008*ot),B=.0015*tn(G*.77)+64e-5*Ii(G*2.71)+.00125*tn(A*11)+29e-5*(G%8-3.5),J=Fe===Ze?0:oe===0?-49e-5:24e-5,W=(xe.layFlat?.014:.116)*(1-A),he=B*(1-A*A*A*A);for(let Re=0;Re<O;Re++){let Te=z[Re],Se=3*(Fe*O+Re),Ce=(se>0?ce:ge)[Te],je=a.p[Te*3+1],Oe=Te%(s+1)/s,ze=A*Le[Te]*.23,wt=W*ks(-8*Oe)+Oe*(D+he+J+ze);ue[Se]=se*(Ce+wt)*ae,ue[Se+1]=je*(1+ze*.33+.58*J+5e-4*(1-A)+.53*he+46e-5*tn(G*1.2+3*Ce)*(1-A));let kt=go(.55*(ke[Te]-st),.004*(1-ks(-4*Ce))+.014*Oe**4);if(ue[Se+2]=st+H*(Ce+wt)+A*(ke[Te]-st-Le[Te]-.0036*go(1,Le[Te]*1e3))+(A**5-A)*kt,xe.corner){let Rt=xe.corner*.0032,zt=Ja*(1-Oe),dt=1.4-Math.abs(je),Ut=Kd(zt,dt,Rt);ue[Se]-=se*ae*(Rt-zt)*Ut,ue[Se+1]-=Math.sign(je)*(Rt-dt)*Ut,ue[Se+2]-=H*(Rt-zt)*Ut}}}pl(Y,O,Ze+1,se)}}let j=new Float32Array(153),re=!1,Ae=0,le=1,it=.18;function Xe(Y){if(!n.elastic)return;let se=Math.acos(1-2*(re?1-Y:Y))*48/ni,ue=Math.min(47,Math.floor(se)),ke=se-ue,Le=n.elastic[ue],ot=n.elastic[ue+1],Ke=re?-1:1;for(let Ze=0;Ze<153;Ze++)j[Ze]=Ke*(Le[Ze]+ke*(ot[Ze]-Le[Ze]))}function ht(Y,se){let ue=Y*16,ke=se*8,Le=Math.min(15,ue|0),ot=Math.min(7,ke|0),Ke=ue-Le,Ze=ke-ot,st=ot*17+Le,Fe=j;return(Fe[st]*(1-Ke)+Fe[st+1]*Ke)*(1-Ze)+(Fe[st+17]*(1-Ke)+Fe[st+18]*Ke)*Ze}function tt({s:Y,geo:se,verso:ue,thicken:ke},Le,ot,Ke,Ze,st){let Fe=se.attributes.position.array,G=tn(ni*Le),oe=ni*Le,me=Ke?1:-1;Ze&&(ot*=Math.abs(Ii(oe)),Xe(Le));let A=.66*D_(ot),D=.052,B=ni*.952*Math.pow(ot,.53);for(let W=0;W<=r;W++){let he=W/r,Re=0,Te=0,Se=0,Ce=(Ze?Le>.5:Y<0)?ge:ce,je=Ce[W*(s+1)+s]+1.4;for(let Oe=0;Oe<=s;Oe++){let ze=Oe+W*(s+1),wt=ze*3,kt=Oe/s,Rt=Ce[ze],zt=a.p[wt+1],dt=0,Ut=(Rt+me*zt-je+A)*Math.SQRT1_2;if(ot>0&&Ut>0){let St=go(B,Ut/D),fn=nc(0,Ut-D*St),Ln=(D*tn(St)+fn*Ii(St)-Ut)*Math.SQRT1_2;Rt+=Ln,zt+=me*Ln,dt=D*(1-Ii(St))+fn*tn(St)}if(Ze){if(!Oe)Re=Rt*ae*(1-2*Le),Te=V[ze]*(1-Le)+$[ze]*Le+Rt*H,Se=ee;else{let Ln=kt-.5/s,Nn=(V[ze]-V[ze-1])/(ce[ze]-ce[ze-1])+H,xs=($[ze]-$[ze-1])/(ge[ze]-ge[ze-1])+H,cn=Math.atan2(Nn,ae),ln=ni-Math.atan2(xs,ae),Hn=G*((1.67*Ii(oe)+.94)*(Ln-.44)+.37*tn(ni*(1.45*Ln-.48*Le))-.17),Gn=(it-.5)*2*(he-.5),Jn=re?1-Le:Le,nr=G*((.24+.49*Ln)*Gn+.086*tn(3*oe+1.4*Ln)),pi=.088*G*Ln**2*tn(12*Jn-3.5*Ln-2*Gn)*Math.exp(-3.2*(Jn-.73)**2),Mr=.027*G*Ln**3*tn(4*oe+3*he+2*Ln);Se=cn*(1-Le)+ln*Le+le*(.87*Hn+(re?-1:1)*(.87*nr+pi)+Mr+ht(Ln,he)*(.24+.76*Ln))*(1-ks(-8*Ln))*(1-.48*ee),Se=Math.max(cn,Math.min(ln,Se));let ir=Ja/s;Re+=ir*Ii(Se),Te+=ir*tn(Se)}let St=ee+(ni-2*ee)*Le,fn=Rt-Ce[ze];Le>.5&&(dt=-dt),Fe[wt]=Re+fn*Ii(St)-dt*tn(St),Fe[wt+1]=zt+le*((.5-it)*.082*G*kt**1.65*(.68+.18*Ii(ni*he))+.008*tn(2*oe)*kt*kt),Fe[wt+2]=Te+fn*tn(St)+dt*Ii(St)+st}else{if(!st&&Y===(re?-1:1)&&Ae){let St=1-Math.abs(he-it);dt+=Ae*(.078*kt**4*St**3+.015*kt**3*St),Rt-=Ae*.0031*kt**4*St**4}Fe[wt]=Y*(Rt*ae-dt*H),Fe[wt+1]=zt,Fe[wt+2]=(Y<0?$[ze]:V[ze])+Rt*H+dt*ae+st}}}let J=se.userData.leaf;if(J&&(J.width!==100||J.height!==100)){let W=se.userData.copy||(se.userData.copy=new Float32Array(Fe.length));W.set(Fe);for(let he=0;he<=r;he++)for(let Re=0;Re<=s;Re++){let Te=Re*J.width/100,Se=Math.max(0,Math.min(r,r/2+(he-r/2)*J.height/100)),Ce=Math.floor(Te),je=Math.floor(Se),Oe=Te-Ce,ze=Se-je,wt=(he*(s+1)+Re)*3,kt=(je*(s+1)+Ce)*3,Rt=Ce<s?kt+3:kt,zt=je<r?kt+(s+1)*3:kt,dt=zt+Rt-kt;for(let Ut=0;Ut<3;Ut++)Fe[wt+Ut]=((1-Oe)*W[kt+Ut]+Oe*W[Rt+Ut])*(1-ze)+((1-Oe)*W[zt+Ut]+Oe*W[dt+Ut])*ze;Fe[wt+2]+=.002}}we(Fe,J),pl(se,s+1,r+1,Y),ue&&ke()}let Pe={};function We(Y){Ye(),te&&bt(0),Y.cover&&Ko(d,Y.cover);let se=Qs(Y.fraction),ue=Qs(Y.open),ke=Qs(Y.curve),Le=v.geo.userData.leaf!==Y.leftLeaf||y.geo.userData.leaf!==Y.rightLeaf;for(let[A,D]of[[v,Y.leftLeaf],[y,Y.rightLeaf],[S,Y.turnLeaf]])A.geo.userData.leaf=D,A.gauge=D?.weight?D.weight/140:xe.caliper;let ot=Le||Ee||de!==se||Pe.open!==ue||F!==ke,Ke=Qs(Math.max(Y.foldL,(Y.leftLeaf?.crease||0)/100)),Ze=Qs(Math.max(Y.foldR,(Y.rightLeaf?.crease||0)/100)),st=Y.turn!=null;Ee=!1,de=se,F=ke,ee=xe.layFlat?.47*ue:xe.open+(.47-xe.open)*ue,ae=Ii(ee),H=tn(ee);let Fe=re?-1:1,G=it;it=Qs(Y.grip??.18),re=Y.direction===-1,le=(.36+Qs(Y.flexLeaf??Cr.flexLeaf/100))*xe.flexibility*(Y.turnLeaf?.weight?Math.pow((xe.weight||140)/Y.turnLeaf.weight,.65):1),le*=1.6-.012*(Y.turnLeaf?.flex??50);let oe=st?re?1-Y.turn:Y.turn:0,me=Ae;if(Ae=st?le*(Math.min(1,oe*17)*Math.exp(-((oe-.105)**2)/.0067)+.15*Math.exp(-((oe-.29)**2)/.0012)):0,Ae<1e-4&&(Ae=0),ot){for(let{obj:A,side:D}of f){A.rotation.y=-D*ee;let B=xe.layFlat?.102:0;A.position.set(D*(x*H-B*ae),0,x*(1-ae)+xt(D)-B*H)}g.forEach(A=>A()),P(),be.forEach(R),_e.forEach(ve)}for(let[A,D,B,J,W,he,Re,Te,Se,Ce]of[[v,b,Ke,!!Y.upperL,Pe.l,Pe.ul,Y.left,Y.leftBack,Y.leftUnder,1],[y,T,Ze,!!Y.upperR,Pe.r,Pe.ur,Y.right,Y.rightBack,Y.rightUnder,0]]){if(B>0&&Re?.userData.raw&&Se){let Rt=Re.userData.raw;w(A,Rt,Te?.userData.raw||C(Rt))}else w(A,Re,Te);let je=A.s===(re?-1:1)?Ae:0,Oe=A.s===Fe?me:0;(ot||je!==Oe||je&&it!==G||B!==W||J!==he)&&tt(A,Ce,B,J,!1,0);let ze=A.geo.userData.leaf,wt=!!(ze&&(ze.shape!=="none"||ze.width<100||ze.height<100))||B>0||!!je;D.source=Se;let kt=D.face.visible;D.face.visible=wt,wt&&(Ko(D.face,Se),(ot||!kt)&&tt(D,Ce,0,!1,!1,-.00315))}if(S.rim.visible=S.face.visible=S.verso.visible=st,st){let A=Y.front?.userData.raw||Y.front,D=Y.back?.userData.raw||Y.back;w(S,A,D),!D&&A?.userData.transmission&&Ko(S.verso,C(A)),!A&&D?.userData.transmission&&Ko(S.face,C(D)),tt(S,Qs(Y.turn+(Y.batch?.length||0)*.042*tn(ni*Y.turn)),Qs(Y.turnFold),!!Y.turnUpper,!0,.00195)}for(let A=0;A<E.length;A++){let D=E[A],B=Y.batch?.[A];if(D.rim.visible=D.face.visible=D.verso.visible=!!B,!B)continue;D.geo.userData.leaf=B.spec,D.gauge=B.spec?.weight?B.spec.weight/140:xe.caliper,w(D,B.front,B.back);let J=Y.turn+(Y.batch.length-2*(A+1))*.042*tn(ni*Y.turn);le=(.36+Qs(Y.flexLeaf??.6))*xe.flexibility*(1.6-.012*(B.spec?.flex??50))*Math.pow((xe.weight||140)/(B.spec?.weight||xe.weight||140),.65),tt(D,Qs(J),(B.spec?.crease||0)/100,!1,!0,.00195+(2*Y.turn-1)*.0019*(A+1))}Pe={open:ue,l:Ke,r:Ze,ul:!!Y.upperL,ur:!!Y.upperR}}function rt(Y){i.updateWorldMatrix(!0,!0);let se=Y.intersectObjects(I,!1)[0];if(!se)return null;if(Y.ray.direction.z>0){let Le=Y.intersectObjects(f.map(ot=>ot.obj),!1)[0];if(Le&&Le.distance<se.distance)return null}let ue=se.object===v.face||se.object===v.verso?-1:1,ke=ue<0?1-se.uv.x:se.uv.x;return(se.object===v.verso||se.object===y.verso)&&(ke=1-ke),{side:ue,u:ke,v:se.uv.y,point:se.point}}function nt(Y){let se=S.geo.attributes.position.array;for(let ue=0;ue<3;ue++)for(let ke=0;ke<7;ke++){let Le=3*(Math.round(ue*r/2)*(s+1)+Math.round(ke*s/6));Y[7*ue+ke].set(se[Le],se[Le+2])}}function Je(Y){let se=Math.round(r/2)*(s+1)+s;Y.set($[se]-L[se],V[se]-Qe[se])}let gt=new Map,q=[new Float32Array(3*h),new Float32Array(3*h)],Ie=new N,Be=new At;function Ye(Y){for(let[se,{page:ue,under:ke,visible:Le,saved:ot}]of gt)Y&&Y!==se||(ue.geo.attributes.position.array.set(ot),pl(ue.geo,s+1,r+1,ue.s),ue.thicken(),ke.face.visible=Le,gt.delete(se))}function Ve(Y){if(!Y){Ye();return}let se=Array.isArray(Y)?Y:[Y];for(let ue of gt.keys())se.some(ke=>ke.side===ue)||Ye(ue);for(let ue of se)ye(ue)}function ye(Y){if(Y.progress<=.078||Y.progress>=.53){Ye(Y.side);return}let{side:se,reversed:ue,matrix:ke,twist:Le,curl:ot,progress:Ke}=Y,Ze=se<0?v:y,st=se<0?b:T,Fe=Ze.geo.attributes.position.array,G=Ze.geo.attributes.uv.array,oe=q[se<0?0:1];gt.has(se)||(oe.set(Fe),gt.set(se,{page:Ze,under:st,visible:st.face.visible,saved:oe}),st.face.visible||(Ko(st.face,st.source),tt(st,0,0,!1,!1,-.0035)),st.face.visible=!0),i.updateWorldMatrix(!0,!1),Be.copy(i.matrixWorld).invert().multiply(ke);let me=ue?-1:1;for(let A=0;A<h;A++){let D=me*(2*G[A*2]-1),B=gn*(G[A*2+1]-.5),J=ot+Le*B,W=D*J,he=Math.abs(J)<1e-4?D:tn(W)/J,Re=Math.abs(J)<1e-4?0:2*tn(W*.5)**2/J;Ie.set(he,B,Re+me*Jo/2).applyMatrix4(Be);let Te=A%(s+1)/s,Se=.078+.055*(1-Te),Ce=He((Ke-Se)/(.35-Se)),je=3*A;Fe[je]=oe[je]+(Ie.x-oe[je])*Ce,Fe[je+1]=oe[je+1]+(Ie.y-oe[je+1])*Ce,Fe[je+2]=oe[je+2]+(Ie.z-oe[je+2])*Ce+.075*Te*Te*tn(ni*Ce)}pl(Ze.geo,s+1,r+1,se),Ze.thicken()}let te=0,pe=[];function et(){let Y=(se,ue,ke=0,Le=!1,ot=null)=>{let Ke=se.attributes.position.array,Ze=Le?se.drawRange.count/(6*(O-1))+1:r+1,st=Le?O:s+1,Fe=Ke.slice(0,Ze*st*3),G=new Float32Array(Fe.length),oe=.005+.095*(xe.pile/(xe.depth||1))*(ue<0?de:1-de);for(let me=0;me<Ze*st;me++){let A=me*3,D=Le?z[me%O]*3:A,B=Le?Math.floor(me/st)/(Ze-1):1,J=(oe-ke)*B,W=Ja*(D/3%(s+1))/s+.082+(Le?.0015*tn(5.2*B*Ze)*(1-B):0);G[A]=ue*(W*ae-J*H),G[A+1]=a.p[D+1],G[A+2]=x+W*H+J*ae}pe.push({g:se,s:ue,original:Fe,target:G,width:st,rows:Ze,page:ot})};for(let{g:se,s:ue}of be)se.drawRange.count>0&&Y(se,ue,0,!0);for(let{g:se,s:ue,slip:ke,lift:Le}of _e)ke.visible&&Y(se,ue,.0027-.001*Le);for(let se of[v,y,b,T])se.face.visible&&Y(se.geo,se.s,se.verso?0:.0035,!1,se)}function bt(Y){if(te!==Y){te||et(),te=Y;for(let{g:se,s:ue,original:ke,target:Le,width:ot,rows:Ke,page:Ze}of pe){let st=se.attributes.position.array;if(!Y)st.set(ke);else for(let Fe=0;Fe<ke.length;Fe++)st[Fe]=ke[Fe]+(Le[Fe]-ke[Fe])*Y;pl(se,ot,Ke,ue),Ze?.verso&&Ze.thicken()}Y||(pe.length=0)}}let Nt=[new At,new At],Ot=new At,Pt=new At,Ct=!1;function En(Y){if(Y&&Ye(),!Y&&!Ct)return;Ct=Y>0;let se=.0873,ue=Qs((Y-.05)/.78);bt(ue*ue*(3-2*ue)),Pt.makeTranslation(-.987*Y,0,.068+.0204*Y),Pt.multiply(Ot.makeRotationY(ni*Y*.5)),Pt.multiply(Ot.makeScale(1-(1-.01435/.027)*te,1,1-.42*te)),Pt.multiply(Ot.makeTranslation(0,0,-.068));for(let ke=0;ke<2;ke++){let Le=Nt[ke].makeTranslation(-1.0695*Y,0,se);Le.multiply(Ot.makeRotationY(ke?0:ni*Y)),Le.multiply(Ot.makeTranslation(0,0,x-se)),Le.multiply(Ot.makeRotationY((ke?1:-1)*ee*Y)),Le.multiply(Ot.makeTranslation(0,0,-x))}for(let ke of i.children)if(ke.updateMatrix(),ke.matrixAutoUpdate=!Ct,Ct){let Le=ke.userData.board;Le?ke.matrix.premultiply(Nt[Le>0?1:0]):ke.matrix.premultiply(Pt)}}return{group:i,update:We,hit:rt,sampleLeaf:nt,sampleBlock:Je,shut:En,land:Ve,setProfile:mt}}var np=[po.width/32,po.height/32],ip=`
 uniform vec3 stock;
 float silkTooth(sampler2D source,vec2 uv,float fibre){
   vec2 along=vec2(uv.x*1.73+.37*uv.y,uv.y*.64);
   float finish=texture2D(source,along).r-.549;
   float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
   float detail=1.-smoothstep(.004,.035,footprint);
   return clamp(.54*fibre+.46*finish,-.15,.15)*(.23+.77*detail)*stock.z;
 }
 // Two broad softboxes. The calendered surface diffuses the key while
 // the ink picks up a narrower reflection at a raking angle.
 float silkLight(vec3 n,vec3 eye,vec3 lamp,float ink,float tooth){
   vec3 r=reflect(-eye,n);
   vec3 delta=r-normalize(lamp+vec3(.09,.04,.68));
   vec3 strip=r-normalize(vec3(.74,.37,.57));
   float side=exp(-dot(strip*strip,vec3(11.,2.8,8.)));
   float box=exp(-dot(delta*delta,vec3(5.,2.,4.))*(1.+ink*1.32));
   float fresnel=pow(1.-clamp(dot(n,eye),0.,1.),3.);
   float response=.042-.021*ink+fresnel*(.052+.11*ink);
   return stock.x*((.94*box+.57*side)*response*(1.+tooth*.73)+.038*fresnel);
 }
`,z_=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float toothUV=silkTooth(surfaceTex,vBumpMapUv,texture2D(surfaceTex,vBumpMapUv).r-.549);
 roughnessFactor=clamp(.685-.156*inkDepth+toothUV*.24+stock.y,.48,.97);
`,k_=`
 vec3 nWorld=normalize(inverseTransformDirection(normal,viewMatrix));
 vec3 vWorld=normalize(cameraPosition-worldSheet);
 vec3 lamp=normalize(vec3(raySlope,1.));
 vec3 reflected=reflect(-vWorld,nWorld);
 float whiteField=1.-smoothstep(.015,.75,inkDepth);
 // Let the linen bounce warm the fold without tinting the whites brown.
 float level=dot(incoming,vec3(.2126,.7152,.0722));
 vec3 key=mix(incoming,vec3(level),flax*(.32+.41*whiteField));
 vec3 gloss=vec3(silkLight(nWorld,vWorld,lamp,inkDepth,toothUV));
 vec3 pigment=regular*(1.+toothUV*(.132-.061*inkDepth));
 pigment*=1.+.096*whiteField-.046*inkDepth;
 outgoingLight=(pigment+gloss)*key*brightness;
 float hinge=mix(abs(worldSheet.x),paperSpan,smoothstep(0.,.19,closingAngle));
 float inSpine=(1.-caseMode)*(1.-turnLight*smoothstep(.15,.55,worldSheet.z))*(1.-layFlat);
 float gutter=exp(-hinge*13.8)*inSpine;
 float ridge=exp(-pow(abs(hinge-.145)*6.8,2.))*inSpine;
 outgoingLight*=vec3(1.)-gutter*vec3(.222,.247,.272);
 outgoingLight+=key*diffuseColor.rgb*brightness*(vec3(.03,.022,.017)*gutter+.049*ridge);
`;var{abs:is,min:O_,max:ml,sin:B_,cos:V_,sqrt:aC}=Math,Ss=N,H_=gn*.5,h0=new Ss,sh=new Ss,f0=new Ss,sp=new Ss,cC=new Ss(1,0,0),G_=new Ss(0,1,0),lC=new Ss(0,0,1);function uC(n,e){return{sheet:n,index:e,center:new Ss,axes:[new Ss,new Ss,new Ss],r:[0,0,0],extent:new Ss,body:null}}function ic(n,e){let{r:t,axes:i}=n;return t[0]*is(i[0].dot(e))+t[1]*is(i[1].dot(e))+t[2]*is(i[2].dot(e))}function hC(n,e){let{sheet:t,axes:i,center:s,r,extent:o}=n,{scale:a,quaternion:c}=t,l=t.material.uniforms,u=l.flexure.value,h=l.curl.value,f=is(l.twist.value)*H_,d=Math.atan(.5*u.x*u.w*a.z/Math.max(a.x,1e-10));i[0].set(V_(d),0,B_(d)).applyQuaternion(c),i[1].copy(G_).applyQuaternion(c),i[2].crossVectors(i[0],i[1]);let g=Jo*.55+.002+.27*is(h)+.51*f+ml(is(u.y),is(u.z));r[0]=a.x*V_(d)+a.z*is(B_(d))*(g+.635*is(u.x)),r[1]=H_*a.y,r[2]=a.z*(g+.135*is(u.x)),s.set(0,0,a.z*(.25*h+.375*u.x)).applyQuaternion(c).add(t.position),o.set(ic(n,cC),ic(n,G_),ic(n,lC)),n.body=e}function fC(n,e,t,i,s,r){let o=-s,a=s,c=i-r,l=i+r,u=n.center.dot(t);for(let d of n.body.slabs)if(d!==n&&d.sheet.visible){let g=d.center.dot(t)-u,x=ic(d,t);o=O_(o,g-x),a=ml(a,g+x)}for(let d of e.body.slabs)if(d!==e&&d.sheet.visible){let g=d.center.dot(t)-u,x=ic(d,t);c=O_(c,g-x),l=ml(l,g+x)}let h=a-c,f=l-o;return h<f||h===f&&n.index<e.index?h:-f}function dC(n,e,t){if(sh.subVectors(e.center,n.center),is(sh.x)>=n.extent.x+e.extent.x||is(sh.y)>=n.extent.y+e.extent.y||is(sh.z)>=n.extent.z+e.extent.z)return!1;let i=1/0;for(let s=0;s<15;s++){let r;if(s<6)r=s<3?n.axes[s]:e.axes[s-3];else{f0.crossVectors(n.axes[Math.floor((s-6)/3)],e.axes[s%3]);let h=f0.lengthSq();if(h<1e-10)continue;r=f0.multiplyScalar(1/aC(h))}let o=sh.dot(r),a=ic(n,r),c=ic(e,r),l=a+c-is(o);if(l<=1e-6)return!1;if(l>=i)continue;let u=t?fC(n,e,r,o,a,c):o<0||o===0&&e.index<n.index?-l:l;is(u)<i&&(i=is(u),sp.copy(r).multiplyScalar(Math.sign(u)))}return sp.multiplyScalar(i+2e-5),!0}function W_(n,e){n.offset.addScaledVector(sp,e);for(let t of n.slabs)t.center.addScaledVector(sp,e)}function d0(n){return n.center.x-n.extent.x}function pC(n,e){return d0(n)-d0(e)||n.index-e.index}function X_(n,e){let t=n.map(uC),i=g=>g.map((x,m)=>({slabs:x.map(p=>t[p-1]),index:m,offset:new Ss,mass:1})),s=i(e),r=i(n.map((g,x)=>[x+1])),o=[];function a(g,x,m){let p=g?s:r;o.length=0;for(let _ of p){_.offset.set(0,0,0),_.mass=x[_.index];for(let v of _.slabs)v.sheet.visible&&(hC(v,_),o.push(v))}for(let _=0;_<20;_++){o.sort(pC);let v=!1;for(let y=0;y<o.length;y++){let b=o[y],T=b.body,S=b.center.x+b.extent.x;for(let E=y+1;E<o.length;E++){let w=o[E],M=w.body;if(d0(w)>S)break;if(T===M||!dC(b,w,_>=3))continue;v=!0;let C=T.mass/(T.mass+M.mass);W_(T,C-1),W_(M,C)}}if(!v)break}for(let _ of p)for(let v of _.slabs)v.sheet.position.addScaledVector(_.offset,m);return p}let c=new Int32Array(n.length),l=new Int32Array(n.length),u=new Float32Array(n.length),h=new Float32Array(n.length),f=new Ss;function d(g,x,m){c.fill(-1),l.fill(-1),u.fill(0),h.fill(0),f.copy(x).applyQuaternion(m);let p=g?s:r;for(let v of p)for(let y of v.slabs)y.body=v;function _(v,y,b){b>u[v]?(l[v]=c[v],h[v]=u[v],u[v]=b,c[v]=y):b>h[v]&&(h[v]=b,l[v]=y)}for(let v=0;v<n.length;v++){let y=n[v];if(y.visible)for(let b=v+1;b<n.length;b++){let T=n[b];if(!T.visible||t[v].body===t[b].body)continue;let S=ml(y.scale.x,y.scale.y)+ml(T.scale.x,T.scale.y);h0.subVectors(T.position,y.position);let E=h0.lengthSq()/(S*S);if(E>10)continue;let w=h0.dot(f)/S,M=ml(0,E-.78*w*w),C=(1-E*.1)/(1+M);_(v,b,C*(w>0?1:.48)),_(b,v,C*(w<0?1:.48))}}return{first:c,second:l}}return{resolve:a,neighbours:d}}var{sin:pt,cos:Et,PI:Pi,max:Fn,min:It,sqrt:Li,ceil:Ts,round:Xi,exp:mC,abs:p0,hypot:rp}=Math,hs=2*Pi,rh=n=>n-Math.floor(n),Ir=(n,e=0)=>rh(pt(63.164*n+71.19*e+1.539)*43758.5453),oh=(n,e)=>e<2?.5:n/(e-1),op=(n,e,t)=>n+hs*(Xi((e-n)/hs)-Xi(t/hs)),m0=(n,e,t)=>e>=1?n:n*He(t/(1-e));function gC({count:n,w:e,h:t,t:i,gap:s},r){let o=Ts(n/2),a=e>t*1.1,c=(a?e:t)*(.6+.25*s),l=(a?t:e)*(.21+.08*s)*It(1,.72+n*.08),u=It(3.75,Fn(.44,o/12)),h=It(c/o*.65,l*.4,(a?e:t)*.11,1.3);for(let f=1;f<o&&c*f/(o-1)<h*4.94;f++){let d=Pi*u*f/(o-1),g=2*l*It(p0(pt(d)),p0(Et(d)));h=It(h,rp(c*f/(o-1),g)/4.94)}return(f,d)=>{let g=oh(f>>1,o),x=g*hs*u+Pi*(f%2)+i*.75,m=l*pt(x),p=l*Et(x),_=(g-.5)*c;d(r,a?_:p,a?-p:_,m,h,-.22,.7*Et(x),a?-.36:1.16,.11)}}function xC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o},a){let c=It(Fn(e,t)*.338,It(e,t)*.44)*(.76+.26*r),l=Fn(1,Xi(Li(n/8))),u=Ts(n/l),h=It(1.25,2*c*pt(Pi/Fn(3,u))*.236/o.x,c*.84/(gn*l*o.y)),f=e<t,d=-.88+.12*pt(i*.4);return(g,x)=>{let m=hs*Math.floor(g/l)/u,p=m+i*.21,_=(g%l-(l-1)*.5)*h*2.83*o.y,v=.5*(m+.48*i)+.26-hs*Xi((.5*(m+.48*s)+.26)/hs),y=Et(p),b=pt(p),T=Et(d),S=pt(d),E=(c-_*Et(v))*y,w=(c-_*Et(v))*b,M=_*pt(v),C=Math.atan2(-S*b,T)+v,I=Math.asin(-S*y),U=op(Math.atan2(T*y,-b),p+Pi/2,m+s*.21+Pi/2),k=w*T-M*S;x(a,f?-k:E,f?E:k,w*S+M*T,h,C,I,U+(f?Pi/2:0),0)}}function q_(n,e,t){let i=0,s=e*(e+1)*.5+e*t,r=Array.from({length:e},(o,a)=>{let c=Xi(n*((a+1)*(a+2)*.5+(a+1)*t)/s),l={first:i,last:c,index:a,count:c-i};return i=c,l});return o=>r.find(a=>o<a.last)}function vC({count:n,w:e,h:t,t:i,gap:s,trim:r},o){let a=Fn(1,Xi(Li(n/4.5))),c=It(e,t)*(.4+.092*s),l=q_(n,a,.4);return(u,h)=>{let{first:f,index:d,count:g}=l(u),x=(d+1)/a,m=Ti(hs*(u-f)/g+d*2.39996)+.25*pt(i*.4+.54*x),p=.5+.5*Et(i*1.03+x*1.35),_=Et(7*m+.23*i),v=.085+.69*p+.18*(1-x),y=c*It(.68,(.25+.19*x)*1.75*(.93+.07*_)/Li(a)),b=n===1?0:c*(.2/a+.55*d/Fn(1,a-1)+.1),T=It(1.47,y/(4*Fn(r.x,.91*r.y)),c*(.12+x)*2.46/Fn(4,g)/r.y),S=n===1?0:b+2*T*r.x*Et(v),E=c*.67*(1-x)+2*T*r.x*pt(v);h(o,S*Et(m),S*pt(m),E,T,.4+.16*p,-v,m,0)}}function yC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o,centreWidth:a=2},c){let l=It(7,Fn(1,Xi(Li((n-1)/5.5)))),u=.79+.2*r,h=e>=t,f=It(e*.46,t*.76)*u,d=It(t*.46,e*.76)*u,g=It(f,d),x=q_(n-1,l,.5),m=rp(a*o.x,gn*.5*o.y),p=It(It(g*.225,1.22)/Fn(o.x,o.y*.84),g*(.21+.42/l)/m);return(_,v)=>{if(!_){v(c,0,0,.2,p,.22,.38*pt(i*.58),-.13,.1);return}let{first:y,index:b,count:T}=x(_-1),S=(b+1)/l,E=.21+.77*(1-S),w=hs*(_-1-y)/T+b*2.17,M=w+i*E,C=.23+.77*S,I=C*f*Et(M),U=C*d*pt(M),k=g*C*.68*(h?pt(M):Et(M)),z=1-k/36,O=.1*pt(.12*i+b*.87),Q=g*.77/l,Z=2*g*C*pt(Pi/Fn(3,T)),fe=It(1.06,Q*.31/o.y,Z/(4.56*o.x)),be=op(Math.atan2(d*Et(M),-f*pt(M)),M+Pi/2,w+Pi/2+s*E);v(c,z*(I*Et(O)-U*pt(O)),z*(I*pt(O)+U*Et(O)),k,fe*(.84+.16*S)*(.9+.15*Et(2*M+b)),-.27+.26*pt(M),.27*Et(M),be+O,.048)}}function _C({count:n,w:e,h:t,t:i,gap:s,exposure:r=1},o){let a=It(n,Fn(1,Xi(Li(n*e/(t*2.15))))),c=Ts(n/a),l=e*(.59+.24*s)/a,u=It(e*.134,t*.156,Li(e*t/(14*n))*.83,l/5.6,4.2/c);return(h,f)=>{let d=Math.floor(h/a),g=h%a-(It(a,n-d*a)-1)*.5,x=n===1?.5+.33*pt(i*.63):rh(Ir(h)+i*(.058+.062*Ir(h,1))),m=It(x,1-x)/.09,p=He(m),_=i*(1.15+Ir(h,4))+h,v=(g+(Ir(d,2)-.5)*.81)*l+pt(_)*u*.28,y=((d-(c-1)*.5)*5.56+.25*Et(_))*u;f(m0(o,r,m),v,t*(.5-x)*1.12*(1-y/36),y,u*(.01+.99*p),-.28+.84*pt(_*.86),.64*Et(_),.28*pt(_*.53),.08*pt(_*1.3))}}function MC({count:n,w:e,h:t,t:i,gap:s},r){let o=It(e,t)*(.12+.14*s),a=Fn(1,Xi(Li(n*.84))),c=Ts(n/a),l=It(o*(n===1?.72:.36),Li(e*t/n)*.185,3.8/c),u=(h,f)=>[.24*e*pt(h*.84)+o*.5*Et(f*7+h),.22*t*pt(h*1.3+.32)+.04*t*Et(h*3)];return(h,f)=>{let d=Math.floor(h/a),g=It(a,n-d*a),x=oh(d,c),m=.79*i-2.85*x,p=d*2.4+m+hs*(h%a)/g,[_,v]=u(m,x),y=u(m+.02,x),b=pt(4.2*i+x*9+Ir(h)*.6),T=g<2?0:o*(.53+.53*x)*(.93+.14*Ir(h,1)),S=g<2?l:It(l,o*(.53+.53*x)*.368*pt(Pi/g)),E=(d-(c-1)*.5)*5.5*l+1.6*Et(.72*i);f(r,_+T*Et(p),v+T*pt(p),E,S*(.73+.33*Ir(h,3)),-.48+.19*b,.26*Et(p),Math.atan2(y[1]-v,p0(y[0]-_)+.015)*.6,.48*b)}}function bC({count:n,w:e,h:t,t:i,gap:s},r){let o=It(n,Fn(2,Xi(Li(n*e/t*2.35)))),a=Ts(n/o),c=It(e*.72/o,t*.45/a)*(.69+.31*s),l=It(c*.57,t*.134),u=(.5-.5*Et(i*.74))*(n+3)-1,h=-.32,f=.46,d=pt(h),g=Et(h),x=pt(f),m=Et(f);return(p,_)=>{let v=Math.floor(p/o),y=p%o,b=v%2?-1:1,T=He((u-p)/2.75)*1.17,S=(y-(It(o,n-v*o)-1)*.5)*c*b+b*1.414*l*pt(T),E=1.414*l*(Et(T)-.43),w=(v-(a-1)*.5)*l*4.38,M=S*g+w*d,C=w*g-S*d,I=d*b*pt(T);_(r,M,E*m-C*x,E*x+C*m,l,Math.atan2(x*Et(T)-m*I,-x*b*pt(T)-m*d*Et(T)),Math.asin(g*m),Math.atan2(g*x,-d),.01)}}function wC({count:n,w:e,h:t,t:i,gap:s},r){let o=Ts(Li(n*.36)),a=Ts(n/(o*o)),c=It(e/(o*5.45),t/(o*2.41+a*2.95),1.25)*(.8+.2*s),l=4.09*c,u=.59+.22*pt(i*.42);return(h,f)=>{let d=h%o,g=Math.floor(h/o)%o,x=Math.floor(h/(o*o)),m=(g+d+x)%3===1,p=(d-(o-1)*.5)*l,_=(g-(o-1)*.5)*l,v=(x-(a-1)*.5)*2.92*c,y=p*pt(u)+_*Et(u),b=u+(m?Pi/2:0),T=.51;f(r,p*Et(u)-_*pt(u),v*Et(T)+y*pt(T),y*Et(T)-v*pt(T),c,Math.atan2(-Et(T)*Et(b),pt(T)),Math.asin(-Et(T)*pt(b)),Math.atan2(pt(T)*pt(b),Et(b)),0)}}function SC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o,exposure:a=1},c){let l=It(6,Fn(.66,n/17)),u=It(e*.339,t*.375)*(.73+.28*r),h=It(1.37,u*.345/o.x,u*l*2.04/n/o.y),f=.48,d=pt(f),g=Et(f);return(x,m)=>{let p=U=>n<5?oh(x,n):(x+.5-U*It(3,n*.085))/n,_=U=>{let k=p(U);return(k*l+(n<5?0:Math.floor(k)*(Xi(l)-l)))*hs+U*.49},v=n<5?p(i):rh(p(i)),y=_(i),b=_(s)+Pi/2,T=y+Pi/2,S=pt(T),E=Et(T),w=u*Et(y),M=(v-.5)*t*(.53+.09*r),C=n<5?1:It(v,1-v)*It(n,24),I=.01+.99*He(C);m(m0(c,a,C),u*pt(y),M*g-w*d,M*d+w*g,h*I,Math.atan2(d,g*E)-Pi/2,Math.asin(g*S),op(Math.atan2(d*S,E),T,b),.008)}}function TC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o},a){let c=It(e,t)*(.41+.16*r),l=Fn(1,Xi(Li(Ts(n/6)*.71))),u=Ts(Ts(n/6)/l),h=It(c/(4.04*l*o.x),c/(2.86*u*o.y)),f=.67+.36*i,d=-.36+.14*pt(i*.5);return(g,x)=>{let m=g%6,p=Math.floor(g/6),_=m>=4,v=m===4?1:-1,y=_?0:Ti(m*Pi/2),b=f+y,T=((p%l+.5)/l-.5)*c,S=(.5-(Math.floor(p/l)+.5)/u)*c,E=_?v*c*.5:S,w=_?-v*S:c*.5,M=T*Et(b)+w*pt(b),C=-T*pt(b)+w*Et(b),I=pt(d),U=Et(d);x(a,M,E*U-C*I,E*I+C*U,h,Math.atan2(I,U*Et(b))-(_?v*Pi/2:0),Math.asin(U*pt(b)),op(Math.atan2(I*pt(b),Et(b)),-b,-(.67+.36*s+y)),0)}}function AC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,exposure:o=1},a){let c=It(e,t)*(.275+.15*r),l=It(c*.31,c*.91/Li(n));return(u,h)=>{let f=v=>n===1?.58+.31*Et(v*.64):u/n-v*.104,d=v=>(f(v)*2.34-.34*Math.floor(f(v)))*hs+v*.58,g=rh(f(i)),x=d(i),m=.054+.946*Li(g),p=It(g,1-g)*15,_=d(s)+1.24;h(m0(a,o,p),c*m*Et(x),c*m*pt(x),-9*(1-g)**2+1.3*g,l*(.012+m*He(p)),-.19+.75*(1-g),.09+.52*(1-g),x+1.24-hs*Xi(_/hs),.15*(1-He((n-100)/120)))}}function EC({count:n,w:e,h:t,t:i,gap:s},r){let o=Fn(1,Xi(Math.cbrt(n)*1.48)),a=.52+.28*s,c=It(n,Fn(1,Xi(Li(n*e/(o*t))))),l=Ts(n/(o*c)),u=Ts(n/(c*l)),h=e*a/c,f=t*a/l,d=It(e*.145,t*.18,.24*Li(e*t/n),h/6.92,f/6.92,3.5/u),g=.24*pt(i*.4),x=Et(g),m=pt(g);return(p,_)=>{let v=Math.floor(p/(c*l)),y=Math.floor(p/c)%l,b=i*(.22+.24*Ir(p,5))+p*1.21,T=h*(p%c-(c-1)*.5+.32*pt(i*.72+v*2.4))+.54*d*Et(b),S=f*(y-(l-1)*.5+.37*Et(i*.62+v*1.75))+.54*d*pt(b*1.1),E=d*(6.85*(v-(u-1)*.5)+.46*pt(b*.74));_(r,T*x+E*m,S,E*x-T*m+1.5*pt(i*.33),d*(.76+.41*Ir(p)),pt(b*.5)*.8,Et(b*.77)*.95,(Ir(p,1)-.5)*1.16+.63*pt(b*.4),.09*pt(b))}}function CC({count:n,w:e,h:t,t:i,gap:s},r){let o=Fn(1,Xi(Li(n*1.2))),a=Ts(n/o),c=.64+.35*s,l=It(e,t)*.4*c,u=It(e*.14,t*.157,Li(e*t/n)*.19,3.65/a,l*.358*pt(Pi/Fn(o,2))),h=rh((i+1.6)/7.6),f=(1-mC(-h*6.4))*(1-He((h-.775)/.225)),d=He((f-.48)/.42);return(g,x)=>{let m=Math.floor(g/o),p=It(o,n-m*o),_=oh(m,a),v=Ti(m*2.39996+.5+hs*(g%o)/p),y=.49+.47*Li(_),b=f*c*y,T=It(u,l*y*.39*pt(Pi/Fn(p,2))),S=u*((m-(a-1)*.5)*5.1*f+.024*(g-(n-1)*.5));x(r,e*.4*b*Et(v),t*(.41*b*pt(v)+(1-f)*.135*(_-.5)),S,T*(.32+.68*f*f),d*Et(g)*1.34,d*pt(g*.71)*1.01,f*v,.16*d*(1-f))}}function RC({count:n,w:e,h:t,gap:i,trim:s},r){let o=It(n,Fn(1,Xi(Li(n*e/t*.71*s.y/s.x)))),a=Ts(n/o),c=It(e/(o*4*s.x),t/(a*gn*s.y))*(.69+.235*i);return(l,u)=>{let h=Math.floor(l/o),f=l%o,d=h%2?o-1-f:f;u(r,4*s.x*c*(d-(o-1)*.5),gn*s.y*c*((a-1)*.5-h),0,c,0,0,0,0)}}var IC=[[.04,.68],[.14,.36],[.23,.26],[.32,.29],[.48,.68],[.58,.78],[.71,.7],[.93,.19]];function PC(n,e,t){let s=(n?.length>1?n:IC).map(([c,l])=>[(c-.5)*e,(.5-l)*t]),r=[0];for(let c=1;c<s.length;c++)r.push(r[c-1]+rp(s[c][0]-s[c-1][0],s[c][1]-s[c-1][1]));let o=r.at(-1);return{at:c=>{let l=Fn(0,It(1,c))*o,u=0,h=s.length-1;for(;h>u+1;){let d=u+h>>1;r[d]<l?u=d:h=d}let f=(l-r[u])/Fn(1e-6,r[h]-r[u]);return[s[u][0]+f*(s[h][0]-s[u][0]),s[u][1]+f*(s[h][1]-s[u][1])]},length:o}}function LC({count:n,w:e,h:t,t:i,gap:s,path:r,trim:o},a){let c=.59+.29*s,{at:l,length:u}=PC(r,e*c,t*c),h=Fn(1,n-1),f=It(.065,.75/h),d=Fn(.7,o.x,o.y*.82),g=It(1.34,e*.14,t*.16,Fn(.048,u*(.59-.23*s)/(h*d))),x=It(.85*g,9/h),m=x/(.85*g);return(p,_)=>{let v=oh(p,n),[y,b]=l(v),T=l(v-f),S=l(v+f),E=S[0]-T[0],w=S[1]-T[1];rp(E,w)<1e-5&&(E=y-T[0],w=b-T[1]);let M=Math.atan2(w,E),C=x*h*(v-.5+.017*pt(i*.94+v*8))+.3*pt(i*.71),I=1-C/36;_(a,y*I,b*I,C,g*I,.069*m*pt(i+v*9),.076*m,M,.018*m)}}var Y_={dna:gC,mobius:xC,petals:vC,solar:yC,rain:_C,flock:MC,domino:bC,rooms:wC,stairs:SC,cube:TC,drain:AC,float:EC,burst:CC,fabric:RC,path:LC};var{sin:As,cos:xo,PI:x0,min:bi,max:gl,sqrt:sc}=Math,g0=2*x0,Z_=Object.fromEntries(hi.map((n,e)=>[n,e]));function DC({count:n,w:e,h:t,t:i,gap:s,trim:r},o){let a=t>e,c=a?t:e,l=a?e:t,u=a?1.39:.13,h=-.57+.09*As(i*.71),f=bi(l*.198,c*.32),d=4*f*r.x,g=bi(c*.89,d*n*.93)*(.63+.36*s),x=n*(.5+.39*As(i*.4)),m=gl(1.25,g/d*.38),p=T=>Math.tanh((T-x)/m),_=p(0),v=1/(p(n)-_),y=bi(.43,(.994*d/g-1/n)/gl(1e-5,v/m-1/n)),b=T=>g*((1-y)*T/n+y*(p(T)-_)*v-.5);return(T,S)=>{let E=b(T),w=b(T+1),M=Math.acos(bi(.996,(w-E)/d)),C=(E+w)*.5,I=d*(.23-.5*As(M)),U=-I*As(h);S(o,C*xo(u)-U*As(u),C*As(u)+U*xo(u),I*xo(h),f,h,0,u,M)}}function UC({count:n,w:e,h:t,spin:i,gap:s},r){let o=bi(e,t)*(.31+.145*s)*bi(1,sc(n/7)),a=bi(bi(e,t)*bi(.159,.321/sc(n))*(1.09-.18*s),o*.814/sc(n)),c=-.28;return(l,u)=>{let h=Math.asin(1-2*(l+.5)/n),f=Ti(h*sc(x0*1.41*n))+i,d=o*xo(h)*As(f),g=o*As(h);u(r,d*xo(c)-g*As(c),d*As(c)+g*xo(c),o*xo(h)*xo(f),a,-h,f,c,-.09)}}function NC({count:n,w:e,h:t,t:i,gap:s},r){let o=bi(n,gl(1,Math.round(sc(n*e/t*.37)))),a=Math.ceil(n/o),c=bi(e*.64,o*t*.62)*(.68+.32*s),l=t*(.55+.24*s)*bi(1,(a-1)*.52,.72+a*.04),u=bi(c/o*.206,t/a*.37,1.58)*(1.08-.18*s);return(h,f)=>{let d=Math.floor(h/o),g=bi(o,n-d*o),x=a===1?0:d/(a-1)-.5,m=(h%o-(g-1)*.5)*(d%2?-1:1),p=As(i*1.17-x*6.4-m*.51),_=x*13+.46*p,v=1-_/36,y=m*c/o+x*e*.25,b=-x*l+u*(.5*p-.2*m);f(r,y*v,b*v,_,u*v,-.8+.22*p,.12,-.12,.08)}}function FC({count:n,w:e,h:t,spin:i,gap:s,trim:r},o){let a=bi(5,gl(1,sc(n)*.36)),c=bi(e*bi(.395,.272+.013*n),t*.68)*(.67+.33*s),l=t*(.49+.18*s),u=bi(1.34,t/a*.19,e*.15,c*.65/sc(n));return(h,f)=>{let d=n===1?.5:h/(n-1),g=Ti(g0*a*d)+i,x=c*(.175+.825*d),m=x*xo(g),p=x*As(g)+c*.12*As(d*5+i),_=(d-.55)*l-m*.225,v=x*As(x0*bi(.5,a/gl(1,n-1)))*.444/r.x;f(o,p,_,m,bi(u*(.28+.72*d),v),-.34,g,.26,.1)}}var $_={accordion:DC,sphere:UC,cascade:NC,vortex:FC,...Y_},zC=Object.keys($_);function J_(){let n={};return(e,t,i,s,r,o)=>{let a=[],c=e.desk?.sequence?.rows[0]?.length||1,l=0,u=0;for(let x of zC){let m=e.weights[Z_[x]]||0;if(!m){n[x]=null;continue}let p=x==="vortex"?-.53:.21,_=e.clock*p;e.branchTime!=null?n[x]=e.branchTime:(n[x]==null||m===1&&e.expanded===1)&&(n[x]=e.clock);let v=n[x],y=_-Math.round(v*p/g0)*g0,b=m*e.expanded;a.push($_[x]({count:t,w:15.96*i*.9,h:15.96*s*.94,t:e.clock,ref:v,exposure:b,spin:y,trim:r,gap:o,centreWidth:c,path:e.options?.design.path},m)),l+=m,u=gl(u,m)}let h=x=>e.weights[Z_[x]]||0,f=h("fabric"),d=h("accordion"),g=f+d+h("path")+h("cube")+h("rooms")+h("domino")+h("mobius")+h("petals")+h("burst")+h("drain");return{active:a,total:l,strongest:u,rigid:g,cloth:f,pleat:d,band:h("mobius"),steps:h("stairs"),cascade:h("cascade"),vortex:h("vortex")}}}var ah=`
 uniform sampler2D palmMask;
 uniform vec2 bufferSize;
 uniform float handAmount;
 uniform vec4 rig;
 uniform float beam;
 uniform vec2 seamLight;
 float handShade(float height){
  if(handAmount<.001)return 1.;
  vec2 st=gl_FragCoord.xy/bufferSize;
  st+=vec2(.024,-.017)*height;
  return 1.-.69*handAmount*texture2D(palmMask,st).r;
 }
`,K_=`
 float band=abs(coord.x+.32*coord.y-beam);
 float slit=exp(-band*band*19.);
 float spill=exp(-band*band*1.35);
 float lightSum=dot(rig,vec4(1.));
`,j_=`
 vec3 rimNormal=normalize(inverseTransformDirection(normal,viewMatrix));
 float grazingEdge=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.1);
 float lip=smoothstep(.04,1.,dot(rimNormal,normalize(vec3(.84,.72,.24))));
 vec3 cleanLight=regular*brightness;
 vec3 studioBase=mix(outgoingLight,cleanLight,.16);
 vec3 gallery=mix(outgoingLight,cleanLight,.43)*vec3(1.,1.014,1.027);
 float grazingRim=grazingEdge*grazingEdge;
 vec3 blackRoom=studioBase*(.83+.58*lip)+vec3(.08,.095,.11)*(grazingRim+.033*lip);
 vec3 scan=studioBase*(.115+.42*spill+1.38*slit)+vec3(.14,.16,.18)*slit*(.14+grazingRim);
 vec3 redRoom=studioBase*vec3(1.19,.084,.063)+vec3(.18,.005,.002)*(.65*lip+grazingRim);
 outgoingLight=outgoingLight*(1.-lightSum)+gallery*rig.x+blackRoom*rig.y+scan*rig.z+redRoom*rig.w;
 // A soft strip travels along the sewn edge, picking up each stitch in
 // sequence. Its footprint follows the binding, not the camera viewport.
 float raking=worldSheet.y-seamLight.y+.26*(worldSheet.x+.99);
 float strip=exp(-raking*raking*10.4);
 float pool=exp(-raking*raking*1.72);
 float reach=exp(-max(0.,worldSheet.x+.98)*1.13);
 outgoingLight*=mix(vec3(1.),vec3(.28,.306,.34)+reach*vec3(1.,.959,.913)*(.71*pool+.42*strip),seamLight.x);
`,Q_=`
 vec3 galleryFloor=regular*ao*vec3(.805,.829,.865)*brightness;
 vec3 scanFloor=ao*vec3(.052,.074,.10)*(.12+slit+.3*spill);
 vec3 darkroom=ao*vec3(.25,.002,.006)*exp(-length(coord-vec2(1.,.98))*.58);
 outgoingLight=outgoingLight*(1.-lightSum)+galleryFloor*rig.x+scanFloor*rig.z+darkroom*rig.w;
`;function kC(n,e){let t=.24*Math.sin(n*1.8),i=1.13-(n-9.7)*.285;return[[0,.4],[-.23,.25],[-.39,.12],[-.5,-.02],[-.57,-.16],[-.22,-.08],[-.25,-.32],[-.28,-.48],[-.29,-.61],[-.065,-.14],[-.06,-.41],[-.06,-.59],[-.05,-.74],[.105,-.12],[.13,-.37],[.15,-.54],[.17,-.66],[.248,-.055],[.31,-.23],[.35,-.34],[.39,-.45]].map(([r,o],a)=>{let c=r+.027*Math.sin(a*.45+n*3),l=o+.04*Math.cos(a*.23+n*3);return{x:1-i-.55*(c*Math.cos(t)-l*Math.sin(t))/e,y:.61+.55*(l*Math.cos(t)+c*Math.sin(t))}})}function eM(){let n=document.createElement("canvas"),e=document.createElement("canvas"),t=n.getContext("2d"),i=e.getContext("2d"),s=new Ds(n);s.generateMipmaps=!1,s.minFilter=Hi;let r={value:new Yt(0,0,0,0)},o={value:0},a={value:new qe},c={value:s},l={value:0},u=new Yt(0,0,0,0),h={value:new qe},f=0,d=[],g=!1,x=!1;function m(_){_.getDrawingBufferSize(a.value);let v=Math.max(112,Math.round(270*innerWidth/innerHeight));(n.width!==v||n.height!==270)&&s.dispose(),n.width=e.width=v,n.height=e.height=270,s.needsUpdate=!0,p(d)}function p(_){let v=n.width,y=n.height;t.fillStyle="black",t.fillRect(0,0,v,y);for(let b of _){if(b?.length!==21)continue;let T=Math.max(.4,Math.min(1.65,jh(b,v/y).size*4.8)),S=M=>(1-b[M].x)*v,E=M=>b[M].y*y;i.clearRect(0,0,v,y),i.fillStyle=i.strokeStyle="white",i.lineCap=i.lineJoin="round";let w=(M,C,I=!1)=>{i.lineWidth=C*T,i.beginPath();for(let U of M)i.lineTo(S(U),E(U));I&&(i.closePath(),i.fill()),i.stroke()};w([0,1,2,5,9,13,17],21,!0);for(let M of[1,5,9,13,17])w([M,M+1,M+2],M===1?15:12),w([M+2,M+3],M===17?8:10);i.lineWidth=35*T,i.beginPath(),i.moveTo(S(0),E(0)),i.lineTo(S(0)+(S(0)-S(9))*4,E(0)+(E(0)-E(9))*4),i.stroke(),t.filter="blur("+(3.6+Math.max(0,1.55-T)*5.5)+"px)",t.drawImage(e,0,0),t.filter="none"}s.needsUpdate=!0}return{uniforms:{rig:r,beam:o,bufferSize:a,palmMask:c,handAmount:l,seamLight:h},resize:m,hands(_){return!d.length&&!_.length?!1:(d=_,d.length&&p(d),l.value=d.length?1:0,!0)},light(_){u.set(+(_===4),+(_===5),+(_===6),+(_===7)),x||(r.value.copy(u),x=!0)},step(_){let v=r.value.clone().sub(u).length();return v>0&&r.value.lerp(u,v<5e-4?1:1-Math.exp(-_/163)),f+=_/1e3,o.value=2.86*Math.sin(f*.74),v>0||r.value.z>0},demo(_,v){Number.isFinite(v)&&(r.value.copy(u),o.value=2.86*Math.sin(v*.74));let y=Math.min(1,(_?.t||0)/7.6);h.value.set(_?.macro||0,-1.12+1.88*y*y*(3-2*y)),!d.length&&_?.shadow?(p([kC(_.t,innerWidth/innerHeight)]),l.value=_.shadow,g=!0):g&&(g=!1,p(d),l.value=d.length?1:0)}}}var ap=(n,e,t,i,s)=>Math.min(e*(.918-.065*i)/gn,n*(s?.88:.84)/(t?4:2));function tM(n,e,t,i,s,r,o){let a=t*ap(e/t,o?.96:Jh(e,t,!0),i,s,r),c=Math.max(0,n.zoom-1)*a,l=c*(i?2:1),u=c*gn/2;n.panX=Math.min(l,Math.max(-l,n.panX)),n.panY=Math.min(u,Math.max(-u,n.panY))}function nM(n){let e=Array.from({length:n},()=>({})),t=Array.from({length:n},()=>({})),i=new Array(n).fill(null);return(s,r,o,a,c)=>{let l=c.number-1,u=e[l];if(c.side>0)return u;let h=s.seek,f=t[l];if(i[l]!==h&&(h&&Object.assign(f,u),i[l]=h),v0(u,s,l+1,r,o,a,c),h&&f.scale){let d=He(h.phase);for(let g in u)u[g]=f[g]+(u[g]-f[g])*d}return u}}function v0(n,e,t,i,s,r,o=null){let a=15.96*s*.91,c=15.96*r,l=e.fan,u=e.ring,h=He(u/(l+u||1)),f=e.spread,d=e.pitch,g=t-e.fanAt,x=Math.abs(g),m=1-Math.exp(-x*(.19+.23*f)),p=Math.sign(g)*(.74*m+.26*x/Math.max(1,i-1)),_=Math.min(c*(o?.68:.74),a*(o?.491:.78)),v=(a*.5-_*(o?.53:.38))*(.58+.42*f),y=p*v,b=_*(.096-(.19+.16*f)*p*p),T=6.4-(o?8.2:5.3)*m-.075*x+.018*Math.tanh(g*3),S=1-He(x),E=_*(1-.32*Math.abs(p)),w=i/2,M=lm(t-e.ringAt,i),I=1.48*(Math.tanh(.276*M)/Math.tanh(.276*w))+(Math.PI-1.48)*M/w,U=Math.sin(I),k=Math.cos(I),z=(1-k)/2,O=Math.min(c*(o?.51:.56),a*(o?.47:.735))*(1-.66*Math.tanh(Math.abs(M)*.19)),Q=U*a*(.37+.03*d),Z=c*(-.14+z*(.26+.26*d)),fe=6.4-z*21-(o?3.5*Math.tanh(Math.abs(M)*.55):0)+U*(1-z)**3,be=1-He((Math.abs(M)-.2)/2.8),ie=(F,V)=>F+(V-F)*h,de=ie(Math.exp(-x*1.1),be),ee=e.marks.get(o?.first||t)?.lift||0,ae=Math.max(0,ee-.19);n.z=ie(T,fe)+ae*1.45;let H=1-n.z/36;return n.x=ie(y,Q)*H,n.y=(ie(b,Z)+ae*c*.073)*H,n.scale=ie(E,O)/gn*H,n.fold=ie(S,1-He(Math.abs(M))),n.paper=ie(S,1-z),n.rx=ie(.055*S,(.04+z*(.09+.38*d))*(1-z)),n.ry=ie(-p*(.65+.37*f)*S,.5*I-.77*U),n.rz=ie(-p*(.49+.54*f),-.14*U),n.curl=.047+.124*(1-de),n.focus=de,n.shade=ie(.51+.49*Math.exp(-x*.34),.39+.34*(1-z)+.27*be)+ae*.27,n}var{sin:sn,cos:zi,PI:Wn,max:fs,min:ii,abs:jo}=Math,Jt=(n,e,t)=>n+(e-n)*t,ki=N,OC=`
 uniform float curl, twist;
 uniform vec4 flexure,neighbourA,neighbourB;
 uniform vec2 cloth;
 uniform vec3 lightDir;
 uniform float browseLight;
 uniform mat4 beforeLeaf,afterLeaf;
 uniform vec4 bendPair;
 uniform vec2 proximity;
 varying vec2 paperUV;
 varying vec3 paperNormal;
 varying vec3 eyeRay;
 varying float depth,face,contactShade;
 // Project into the neighbour's sheet coordinates. Only the side of
 // this leaf facing that neighbour receives the soft contact shadow.
 vec3 droop(vec2 at, vec4 f){
   float edge=.5+.5*at.x*f.w;
   float t=at.y/${gn/2};
   float e2=edge*edge;
   float tip=(at.y>0.?f.y:f.z);
   float lift=tip*t*t*t*t;
   return vec3(e2*(f.x+e2*lift),edge*f.w*(f.x+2.*e2*lift),${8/gn}*e2*e2*tip*t*t*t);
 }
 float shelter(vec3 at,vec3 axis,mat4 other,vec2 bend,vec4 sheetFlex,vec3 ray){
   vec3 q=(other*vec4(at,1.)).xyz;
   vec2 bounds=vec2(1.,${gn/2});
   vec2 xy=clamp(q.xy,-bounds,bounds);
   float k=bend.x+bend.y*xy.y;
   vec3 delta=vec3(xy,.5*k*xy.x*xy.x+droop(xy,sheetFlex).x)-q;
   float rr=dot(delta,delta);
   float facing=dot(mat3(other)*axis,delta)*inversesqrt(.001+rr);
   float wrap=.24+.76*smoothstep(-.19,.7,facing);
   float ambient=wrap/(1.+8.5*rr);
   if(browseLight<.001)return ambient;
   // Project the softbox onto the adjacent sheet. The caster must be in
   // front of this receiver. Widen the penumbra with their separation.
   vec3 dir=normalize(mat3(other)*ray);
   float gap=delta.z*sign(dir.z);
   float distanceToLight=gap/max(.14,abs(dir.z));
   vec2 outside=abs(q.xy+dir.xy*distanceToLight)-bounds;
   float edge=length(max(outside,0.))+min(0.,max(outside.x,outside.y));
   float width=.115+.255*clamp(distanceToLight,0.,2.);
   float veil=(1.-smoothstep(-.48*width,width,edge))*smoothstep(.0,.13,gap);
   veil*=smoothstep(.1,.45,abs(dir.z))/(1.+.21*gap*gap);
   return mix(ambient,max(.39*ambient,veil),browseLight);
 }
 void main(){
   paperUV=position.xy/vec2(2.,${gn})+.5;face=normal.z;
   float x=position.x,y=position.y;
   float k=curl+twist*y;
   float a=x*k;
   float dx=abs(k)<.0001?x:sin(a)/k;
   float halfSin=sin(a*.5);
   float dz=abs(k)<.0001?0.:2.*halfSin*halfSin/k;
   vec3 tangent=vec3(cos(a),0.,sin(a));
   vec3 crossGrain=vec3(-twist*x*x*sin(a)/3.,1.,.5*twist*x*x);
   vec3 sag=droop(position.xy,flexure);
   dz+=sag.x;tangent.z+=sag.y;crossGrain.z+=sag.z;
   vec3 axis=cross(tangent,crossGrain);
   paperNormal=normalMatrix*axis;
   vec3 local=vec3(dx,y,dz+position.z);
   vec4 p=modelViewMatrix*vec4(local,1.);
   if(cloth.x>.001){
    vec3 world=(modelMatrix*vec4(local,1.)).xyz;
    float a=world.x*.68+world.y*.28-cloth.y*1.27;
    float b=world.y*.94-world.x*.16+cloth.y*.8;
    float z=cloth.x*(.72*sin(a)+.32*sin(b));
    vec2 g=cloth.x*vec2(.4896*cos(a)-.0512*cos(b),.2016*cos(a)+.3008*cos(b));
    p+=viewMatrix*vec4(0.,0.,z,0.);
    paperNormal-=mat3(viewMatrix)*vec3(g,0.)*length(paperNormal);
   }
   vec3 ray=vec3(0.,0.,1.);
   if(browseLight>.001)ray=(normalize(-p.xyz)+.14*lightDir)*normalMatrix;
   contactShade=1.;
   if(proximity.x>0.)contactShade-=proximity.x*shelter(local,axis*face,beforeLeaf,bendPair.xy,neighbourA,ray);
   if(proximity.y>0.)contactShade-=proximity.y*shelter(local,axis*face,afterLeaf,bendPair.zw,neighbourB,ray);
   contactShade=max(.34,contactShade);
   eyeRay=-p.xyz;
   depth=-p.z;
   gl_Position=projectionMatrix*p;
 }`,BC=`
 ${ah}
 ${ip}
 uniform sampler2D ink,verso,fibres,otherHalf;
 uniform float onTable,glass,hasBack,picked,focal,defocus,printScale;
 uniform vec3 lightDir, tint, paperTint;
 uniform float gain, shade, mist, opacity, joinSide, transmission;
 varying vec2 paperUV;
 varying vec3 paperNormal;
 varying vec3 eyeRay;
 varying float depth,face,contactShade;
 void main(){
   vec2 st=paperUV;
   vec3 n=normalize(paperNormal);
   bool back=face<-.5;
   if(back){st.x=1.-st.x;n=-n;}
   vec2 uv=vec2(st.x,(st.y-.5)*printScale+.5);
   vec2 rev=vec2(1.-uv.x,uv.y);
   // A through cut belongs to this physical sheet. Even when the
   // reverse shows the other half of a spread the hole stays in place.
   vec4 recto=texture2D(ink,back?rev:uv,1.55*defocus);
   #ifdef DIE_CUT
    if(recto.a<.46)discard;
   #endif
   vec3 front=recto.rgb;
   vec3 behind=mix(vec3(.985),texture2D(verso,back?uv:rev,1.55*defocus).rgb,hasBack);
   vec3 printRGB=back?behind:front;
   // The reverse of a floating spread reads left to right too.
   if(back&&abs(joinSide)>.5)printRGB=texture2D(otherHalf,uv,1.55*defocus).rgb;
   vec3 transmitted=back?front:behind;
   vec2 surface=paperUV*vec2(${np.join(",")});
   float pulp=silkTooth(fibres,surface,texture2D(fibres,surface).r-.549);
   float inkLevel=1.-dot(printRGB,vec3(.21,.72,.07));
   printRGB*=paperTint*(1.+pulp*(.132-.061*inkLevel)-.046*inkLevel);
   printRGB*=mix(vec3(1.),transmitted,(transmission*.06+.31*glass*(1.-.67*focal))*(1.-.55*pulp));
   float key=max(dot(n,lightDir),0.);
   float rim=pow(max(0.,1.-abs(n.z)),3.);
   float falloff=1.-mist*smoothstep(23.,108.,depth);
   float glint=silkLight(n,normalize(eyeRay),lightDir,inkLevel,pulp);
   vec3 softbox=mix(tint,vec3(1.),.78-.24*inkLevel);
   vec3 diffuse=printRGB*(vec3(.352,.351,.348)+softbox*.91*key);
   vec2 edge=min(st,1.-st)/max(fwidth(st),vec2(.0001));
   if(joinSide*(paperUV.x-.5)<0.)edge.x=10000.;
   float cut=1.-smoothstep(.0,.72,min(edge.x,edge.y));
   vec3 colour=((diffuse+glint*softbox)*contactShade+cut*.075)*shade;
   float body=.715+.35*abs(dot(n,lightDir));
   colour=mix(colour,printRGB*(body+.145*glass)+glint*(1.-.6*glass),onTable);
   float gutter=joinSide<0.?1.-paperUV.x:paperUV.x;
   float fold=abs(joinSide)*(1.-.5*glass);
   colour*=1.-fold*(.31*exp(-gutter*93.)+.099*exp(-gutter*23.));
   colour+=printRGB*fold*.025*shade*exp(-pow(abs(gutter-.074)*16.,2.));
   float line=1.-smoothstep(.75,1.8,min(edge.x,edge.y));
   colour=mix(colour,vec3(.96,.034,.012),line*picked);
   colour*=mix(1.,.092+.18*glass,defocus);
   if(abs(face)<.5)colour=vec3(.83,.824,.81)*shade*contactShade*(.54+.46*key);
   float sweep=exp(-pow(abs((gl_FragCoord.x/bufferSize.x-.5)*5.-beam),2.)*5.);
   colour*=mix(vec3(1.),vec3(1.13,.14,.12),rig.w*(1.-onTable));
   colour*=1.+rig.z*(1.-onTable)*(sweep*1.1-.64)+rig.y*(rim*.6-.13)*(1.-onTable);
   colour*=handShade((36.-depth)*.18);
   gl_FragColor=vec4(colour*gain*falloff*falloff,opacity*(1.-glass*.29*(1.-.94*focal)));
   #include <colorspace_fragment>
 }`;function VC(n,e,t){let s=fs(24,n*6),r=Array.from({length:fs(2,n)},()=>new ki),o=new ls(r,!1,"catmullrom",.42),a=new An,c=[],l=new qt(new Float32Array((s+1)*9*3),3).setUsage(Ha),u=new qt(new Float32Array(l.array.length),3).setUsage(Ha),h=new qt(new Float32Array(l.array.length),3),f=[],d=[];for(let b=0;b<9;b++)f.push(zi(2*Wn*b/9)),d.push(sn(2*Wn*b/9));for(let b=0;b<=s;b++)for(let T=0;T<9;T++){let S=b*9+T,E=b*9+(T+1)%9,w=.9+.1*zi(T*6*Wn/9+b*.89);h.setXYZ(S,w,w,w),b&&c.push(S-9,E-9,S,E-9,E,S)}a.setAttribute("position",l),a.setAttribute("color",h),a.setAttribute("normal",u),a.setIndex(c);let g=new Vt(a,new ei({side:hn,vertexColors:!0,uniforms:{lightDir:e,mist:t,dye:{value:new at}},vertexShader:`varying vec3 yarn,axis; varying float depth;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    depth=-p.z;yarn=color;axis=normalMatrix*normal;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying vec3 yarn,axis; varying float depth;
   uniform vec3 lightDir,dye;uniform float mist;
   void main(){
    vec3 n=normalize(axis);
    float diffuse=max(0.,dot(n,lightDir));
    float sheen=pow(max(0.,dot(n,normalize(lightDir+vec3(0.,0.,1.)))),12.);
    vec3 colour=yarn*dye*(.52+.92*diffuse)+vec3(.065)*sheen;
    float fade=1.-mist*smoothstep(23.,108.,depth);
    gl_FragColor=vec4(colour*fade*fade,1.);
    #include <colorspace_fragment>
   }`}));g.name="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442",g.frustumCulled=!1;let x=new ki,m=new ki,p=new ki,_=new ki,v=new ki;function y(b,T=n){if(g.visible=b>1e-4&&T>1,!!g.visible){o.points.length!==T&&(o.points=r.slice(0,T)),o.getPoint(0,x),_.set(0,0,1);for(let S=0;S<=s;S++){o.getPoint(ii(1,(S+1)/s),m),S<s&&p.subVectors(m,x).normalize(),Math.abs(p.dot(_))>.99&&_.set(0,1,0),v.crossVectors(p,_).normalize(),_.crossVectors(v,p);for(let E=0;E<9;E++){let w=f[E],M=d[E],C=w*_.x+M*v.x,I=w*_.y+M*v.y,U=w*_.z+M*v.z;u.setXYZ(S*9+E,C,I,U),l.setXYZ(S*9+E,x.x+b*C,x.y+b*I,x.z+b*U)}x.copy(m)}l.needsUpdate=u.needsUpdate=!0}}return{mesh:g,points:r,update:y}}function iM(n,e,{trim:t={x:1,y:1},uniforms:i={},fibres:s=null,reverse:r=[],leafAt:o=()=>null,transmission:a={value:Cr.translucency/100}}={}){let c=new _n;c.name="\u0420\u0430\u0437\u043B\u0451\u0442";let l=new Ei(2,gn,Jo,32,16,1),u=new bn(4,4.8);function h(){return new ei({transparent:!0,depthWrite:!1,uniforms:{penumbra:{value:0},opacity:{value:0},width:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;
   uniform float opacity,width,penumbra;
   void main(){
    vec2 q=abs(v-.5)*vec2(4.,4.8)-vec2(width,${gn/2-.006});
    float d=length(max(q,0.))+min(0.,max(q.x,q.y));
    float radius=max(penumbra,fwidth(d));
    float contact=1.-smoothstep(-.52*radius,.58*radius,d);
    float ambient=1.-smoothstep(-radius,1.6*radius,d);
    gl_FragColor=vec4(0.,0.,0.,opacity*mix(ambient,contact,.52));
   }`})}let f={value:new qe},d={value:0},g={value:0},x={value:0},m={value:new ki},p={value:new at},_={value:1},v={value:0},y=e.map(te=>{let pe=new On(te);return pe.colorSpace=Un,pe.anisotropy=4,pe.needsUpdate=!0,pe}),b=n.flat().map(te=>{let pe=y[te-1],et=y[r[te]-1],bt=new ei({vertexShader:OC,fragmentShader:BC,uniforms:{flexure:{value:new Yt(0,0,0,0)},neighbourA:{value:new Yt(0,0,0,0)},neighbourB:{value:new Yt(0,0,0,0)},beforeLeaf:{value:new At},afterLeaf:{value:new At},bendPair:{value:new Yt},proximity:{value:new qe},...i,cloth:f,onTable:d,glass:g,transmission:a,browseLight:x,printScale:{value:pe.repeat.y},verso:{value:et||pe},otherHalf:{value:pe},hasBack:{value:+!!et},fibres:{value:s},picked:{value:0},ink:{value:pe},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},opacity:{value:1},joinSide:{value:0},lightDir:m,tint:p,gain:_,mist:v}}),Nt=new Vt(l,bt);return Nt.name="\u041B\u0438\u0441\u0442 "+te,Nt.userData.page=te,c.add(Nt),Nt}),T=new Set(n.filter(te=>te.length>1).map(te=>te[0])),S=0,E=[];function w(te,pe){if(S!==te){for(let et of E)et.dispose();S=te,E=S?[-1,1].map(et=>jd(l,et,S*.0032,gn)):[]}for(let et of b){let bt=et.userData.page,Nt=y[bt-1],Ot=T.has(bt),Pt=o(bt);et.geometry=S?E[Ot?0:1]:l;let Ct=Pt?.shape==="svg"&&Pt.stencil?pe(Pt.stencil)?.image:null,En=Nt.userData;if(!Pt&&!En.leaf||En.leaf===Pt&&En.stencil===Ct)continue;let Y=e[bt-1];Nt.image!==Y&&(Nt.image.width=Nt.image.height=1),Nt.image=ep(Y,Pt,Ot,Ct),Nt.needsUpdate=!0,En.leaf=Pt,En.stencil=Ct,En.cut=!!Pt&&Pt.shape!=="none",!!et.material.defines.DIE_CUT!==En.cut&&(En.cut?et.material.defines.DIE_CUT=1:delete et.material.defines.DIE_CUT,et.material.needsUpdate=!0);let se=et.material.uniforms;i.paperTint&&(se.paperTint=Pt?.paper?{value:new at(_i[Pt.paper].color)}:i.paperTint),et.material.uniformsNeedUpdate=!0}}let M=b.map(()=>{let te=new Vt(u,h());return te.visible=!1,c.add(te),te}),C=b.length,I=VC(C,m,v);c.add(I.mesh);let U=X_(b,n),k=new Float32Array(C),z=new Float32Array(C),O=new kn,Q=new kn,Z=new ki,fe=new ki,be=new kn,ie=new es(0,0,0,"ZYX"),de=new es(0,0,0,"YXZ"),ee=new kn,ae=new kn,H=new ki(0,0,1),F=b.map(()=>new At),V=new at,$={},ce=new kn,ge=new ki,Ue=new kn,Qe=new kn,L=nM(n.length),_e=new ki,we=new ki(1,0,0),ve=new ki(0,1,0),Me=new kn;function xe(te,pe,et,bt,Nt,Ot,Pt){pe.multiply(Me.setFromAxisAngle(ve,-et*bt));let Ct=jo(Ot)<1e-4?1:sn(Ot)/Ot,En=jo(Ot)<1e-4?0:(1-zi(Ot))/Ot;te.add(_e.set(et*(Ct+Pt),0,-En).applyQuaternion(pe).multiplyScalar(Nt))}let Ee,Ne,xt,mt,P,R=new Float32Array(C).fill(NaN),j=new Float32Array(C),re=Array.from({length:C},(te,pe)=>pe),Ae=n.map(te=>te[0]-1);function le(te){let pe=te.marks,et=P?Ae:re,bt=P?Ne:Ee;et.sort((Nt,Ot)=>(pe.get(Nt+1)?.order||0)-(pe.get(Ot+1)?.order||0)||Nt-Ot);for(let Nt=0;Nt<et.length;Nt++){let Ot=et[Nt],Pt=bt[Ot],Ct=pe.get(Ot+1),En=0;if(Ct?.order)for(let Y=0;Y<Nt;Y++){let se=et[Y],ue=pe.get(se+1),ke=P?Pt.span+bt[se].span+.02:2.02,Le=jo((Pt.x-bt[se].x)/Pt.scale+Ct.x-(ue?.x||0));if(Le>=ke)continue;let ot=jo((Pt.y-bt[se].y)/Pt.scale+Ct.y-(ue?.y||0));if(ot>=gn+.02)continue;let Ke=He(ii(ke-Le,gn+.02-ot)/.08);En=fs(En,Ke*(j[se]+.035+.19*(ue?.lift||0)))}j[Ot]=En+.56*(Ct?.lift||0)+1.2*sn(Wn*He(Ct?.turn||0))}}let it=new _n;c.add(it);let Xe=new Ei(2.07*t.x,2.93*t.y,.084),ht=new dn({roughness:.65}),tt=new dn({roughness:.86}),Pe=new Uu(.24,.016,8,56);for(let te of[-1,1]){let pe=new Vt(Xe,ht);pe.position.set(te*3.42,te*3.75,te*2.7),pe.rotation.set(-.88,-.14,-.24),pe.scale.setScalar(1.46),it.add(pe)}let We=Array.from({length:Math.ceil(n.length/5)},()=>{let te=new Vt(Pe,tt);return te.name="\u0421\u0442\u0435\u0436\u043E\u043A \u0442\u0435\u0442\u0440\u0430\u0434\u0438",te.visible=!1,c.add(te),te}),rt=new Map,nt=J_();function Je(te,pe,et,bt,Nt){let Ot=null,{expanded:Pt,clock:Ct,travel:En=0,weights:[Y,se,ue],page:ke,rx:Le,ry:ot,flex:Ke=Cr.flexLeaf/100}=te,Ze=He(Pt),[st=0,Fe=0,G=0,oe=0,me=0]=te.weights.slice(3),A=te.options,D=A?.design,B=Hr(A);B&&I.mesh.material.uniforms.dye.value.set(A.thread);let J=.45+.011*(D?.scatter??50),W=ii(1,pe*1.22,et*1.38);it.visible=Fe*Ze>.001,it.visible&&(ht.color.set(A?.binding||"#142544"),B&&tt.color.set(A.thread),it.scale.setScalar(Fe*Ze*W*J));let he=te.desk,Re=(he?.level||0)*Y;P=he?.sequence;let Te=P?n.length:C,Se=nt(te,Te,pe,et,t,(D?.scatter??50)/100);f.value.set(Se.cloth*Ze,Ct);let Ce=D?.forces,je=m_(Ce,pe,et,Ct),ze=!!Ce?.paper&&!te.anchor&&Re<.999?He((Pt-.22)/.68)*(1-Re):0;if(ze)for(let vt=0;vt<C;vt++){let De=y[vt].userData.leaf,yn=x_(De?.weight||D.weight||140,_i[De?.paper||A.paper]?.bulk);if(z[vt]=yn.flex,P){let lt=P.pages[vt+1],Dn=lt.number-1;lt.side<=0?k[Dn]=yn.mass:k[Dn]=(k[Dn]+yn.mass)*.5}else k[vt]=yn.mass}let wt=te.age??fs(0,Ct-(te.branchTime||0)),kt=Se.pleat+Se.cloth+Se.band,Rt=Se.rigid+oe+Fe+ue+Se.steps,zt=1-kt-(Se.rigid-kt)*.975-.9*Se.steps-.55*Se.cascade-oe*(1-ii(1,1.02*J/Te))-Fe*(1-ii(1,1.12*J/Te))-ue*(1-ii(1,3.2/Te)),dt=Rt>.99999&&fs(Se.strongest,ue,oe,Fe)>.99999&&Pt===1,Ut=ze&&Ce.settle?wt/Ce.drop:0,St=He((Ut-.4)/.6)*ze,fn=ze&&Ce.collisions?He((Ut-.1)/.215)*ze:0,Ln=He((Te-30)/135);fn&&Se.cloth&&(f.value.x*=1-fn),St&&(it.scale.multiplyScalar(1-St),it.visible=it.visible&&St<.999,f.value.x*=1-St);let Nn=st+Fe+G+oe+me+Se.total,xs=!!P;for(let vt of We)vt.visible=!1;let cn=He((he?.fan||0)+(he?.ring||0));x.value=cn*Re*Ze,ze&&(x.value=fs(x.value,ze)),d.value=Re*Ze*(1-cn),g.value=(he?.glass||0)*d.value,(pe!==xt||et!==mt)&&(xt=pe,mt=et,Ee=Yx(n,pe,et),Ne=n.flatMap(vt=>{let De=Ee[vt[0]-1],yn=Ee[vt.at(-1)-1],lt={...De,x:(De.x+yn.x)*.5,span:vt.length};return vt.map(()=>lt)})),m.value.fromArray(bt.loc).normalize(),p.value.set(bt.key).lerp(V.set(bt.edge),.11),_.value=Nt,v.value=.91*se,c.rotation.set(Le*Ze,ot*Ze,0,"YXZ");let ln=ze&&Ce.collisions?Rt*ze:0;if(c.position.set(0,0,0),je&&ln>0){let vt=je(c.position,0,.5,ln*(1-St),D.weight/140);c.position.set(vt.dx,vt.dy,vt.dz),vt.angle&&c.rotateOnAxis(Ce.axis==="z"?H:Ce.axis==="y"?ve:we,vt.angle)}let Hn=pe<.88,Gn=Hn?ii(et*.695,pe*.88):ii(1.28,et*1.32,pe*.536),Jn=He((Te-32)/100),nr=(P?1.02:1.27)*(1-Jn*(Hn?.18:.07)),pi=ii(1,pe/.95),Mr=He((ii(se,Pt)-.45)/.55),ir=He((Te-1)/14),Co=fs(0,Te-(P?16:28))*.5*(1-zi(En*.236))*Mr,Bi=1-(1-se)**2,vc=4*se*(1-se),yc=1-.19*sn(Wn*Pt)**2,kh=he?.held||he?.hover,_c=(P?Ne:Ee)[kh-1],Mc=he?.marks.get(kh),Ro=0;if(Re>0){le(he);for(let vt of he.marks.values())Ro=fs(Ro,He(vt.focus))}for(let vt=0;vt<C;vt++){let De=b[vt],yn=vt+1,lt=De.material.uniforms,Dn=P?.pages[yn],Lt=Dn?Ne[vt]:Ee[vt],li=Dn?.first||yn,un=Dn?.side||0,Bt=(Dn?.number||yn)-1,rs=Bt/fs(1,Te-1),Io=he?.marks.get(li),Op=he?.selected===li,Cn=He(Io?.focus||0),Bp=Io?.lift||0,Vp=un&&Op&&he.crease||0;lt.joinSide.value=un;let K0=Lt.x+(Io?.x||0)*Lt.scale,j0=Lt.y+(Io?.y||0)*Lt.scale,zl=_c&&!he.close?Math.exp(-((_c.x+(Mc?.x||0)*Lt.scale-K0)**2+(_c.y+(Mc?.y||0)*Lt.scale-j0)**2)/(Lt.scale**2*9)):0,Po=r[yn],gi=M[vt],Hp=Op||Cn||Pt<.68&&(yn===ke||yn===ke+1);lt.ink.value=Hp&&te.hd?.(yn)||y[vt],lt.otherHalf.value=Hp&&un&&te.hd?.(yn-un)||y[vt-un],lt.verso.value=Hp&&Po&&te.hd?.(Po)||y[Po-1]||y[vt],lt.focal.value=d.value*Cn,lt.defocus.value=Re*Ze*Ro*(1-Cn)*He((Pt-.58)/.42),lt.picked.value=te.pointed===li?1:Op&&te.t==null?d.value*(1-Cn)*He((Pt-.7)/.3):0,lt.opacity.value=1,De.material.polygonOffset=!1,lt.proximity.value.set(0,0),lt.flexure.value.set(0,0,0,0),De.material.transparent=g.value>.001,De.material.depthWrite=!De.material.transparent;let wc=te.anchor===li,ha=jo(li-ke)/C,Oh=te.anchor&&!wc,[Q0,ex]=Oh?[.32+.27*ha,.635-.25*ha]:p_(Ce?.lag||0,rs,ha,Se.vortex),kl=ze?k[Bt]:1,pb=ze*(Math.sqrt(kl)-1)*.52,Zt=He((Pt-Q0)/ex-pb*sn(Wn*He((Pt-Q0)/ex))*.32);De.visible=Zt>2e-4;let Bh=!!(!Dn&&Io?.back&&Po),Ol=wc?un||((Bh?Po:yn)===ke?-1:1):li<=ke?-1:1,fa=un?li<ke?-1:1:Ol,Vh=un?0:Ol,Or=sn(Wn*Zt),da=rs*Wn*2.35-Ct*.66-.91,Bl=zi(da),tx=.35*sn(Ct*.71+Lt.x*.22+Lt.row*.63),Gp=Bt*.604+En*.19,nx=(1-Mr)*(1-He((Bt-Co)/18)),ix=Jt(ii(3,Te*.48),4.72,ir)+.38*sn(Bt*.158+Ct*.55)+nx*3.1,mb=Jt(13-Bt*2,36-(12.4+(Bt-Co)*(P?1.19:.765))*pi,ir),sx=Gp-Wn/2;if(te.t!=null){let yt=te.branchTime!=null||te.t<26.9?0:7.643999999999999;R[vt]=Math.round((Bt*.604+yt*.19-Wn/2)/(2*Wn))}else(se===0||se===1&&Zt===1||Number.isNaN(R[vt]))&&(R[vt]=Math.round(sx/(2*Wn)));let rx=Hn?17.1:20.1,ox=(rs-.5)*rx+.55*sn(da),ax=3.1*sn(da)+.41*sn(2*da+.34),gb=4.05*Bl*Gn*yc,xb=(Hn?-ax:ox)*Gn*yc,vb=(Hn?ox:ax)*Gn*yc,yb=Lt.x,_b=Lt.y+tx*.21;Z.set((yb*Y+xb*ue)*(1-se)+ix*zi(Gp)*pi*Bi,(_b*Y+vb*ue)*(1-se)+ix*sn(Gp)*pi*Bi,(tx-Lt.x**2*.008)*Y+(mb-16*nx)*se+gb*ue);let cx=(Y*Lt.scale+se*pi*(P?1.035:1.29)+ue*Gn*yc*nr)*(1-.44*vc),lx=.07*sn(Ct+Lt.row)*Y-.46*se,ux=-Lt.x*.015*Y+.2*se,hx=.012*sn(Ct+Lt.x*.21)*Y,fx=0;if(Nn){let yt=(_t,qn,xi,ui,Kn,br=0,zn=0,vi=0,Br=0)=>{Z.x+=_t*qn,Z.y+=_t*xi,Z.z+=_t*ui,cx+=_t*Kn,lx+=br*_t,ux+=zn*_t,hx+=vi*_t,fx+=_t*Br};for(let _t of Se.active)_t(Bt,yt);if(st){let _t=Lt.scale,qn=ii(J,1.74*_t),xi=Lt.x*1.03+sn(Ct*.72+Bt*3.8)*.72*qn,ui=Lt.y+zi(Ct*.81+Bt*1.19)*.64*qn,Kn=(Math.round(2*Lt.x/(4.58*_t))&2)+(Lt.row&1),br=Te<3?1.6*sn(Bt*.45+Ct*.46):_t*((Kn-1.5)*2.8+.32*sn(Bt*.45+Ct*.46)),zn=rt.get(li);if(te.t!=null?zn=null:!zn&&te.cursor&&(zn={x:0,y:0,dx:0,dy:0,t:Ct},rt.set(li,zn)),zn){let vi=ii(.05,fs(0,Ct-zn.t));zn.t=Ct;let Br=xi-(te.cursor?.x??0)*pe,Lo=ui-(te.cursor?.y??0),ma=te.cursor?J*65/(1+Br*Br+Lo*Lo)**1.62:0;for(let os of["x","y"])zn["d"+os]=(zn["d"+os]+vi*(ma*(os==="x"?Br:Lo)-zn[os]*14))*Math.exp(-vi*3.8),zn[os]+=zn["d"+os]*vi}yt(st,xi+(zn?.x||0),ui+(zn?.y||0),br,_t*.87,.3*zi(Bt+Ct),.29*sn(Ct+Bt*.86),.14*zi(Ct*.62+Bt)+(zn?.x||0)*.13)}let Kt=W*J;if(Fe){let _t=Math.floor(Bt/5),qn=(_t*1.3+Bt*.27)/fs(1,Math.floor((Te-1)/5)*1.3+(Te-1)*.27)-.5;yt(Fe,qn*4.85*Kt,qn*7.5*Kt,qn*5.7*Kt,W*1.42,-.92,.1,-.28)}if(oe){let _t=rs-.5;yt(oe,_t*9*Kt,_t*5*Kt,_t*14*Kt,1.72*W,-.42,-.65,.08)}if(G){let _t=pe<et*1.14,qn=Math.floor(Bt/3),xi=Math.ceil(Te/3),ui=ii(3,Te-qn*3),Kn=Bt%3-(ui-1)/2,zn=18+((xi-1)*(.5-.5*zi(Ct*ii(.18,5/fs(1,xi-1))))-qn)*7.9,vi=(_t?3.2:4.48)*(.91+.21*J),Br=7.98*(_t?et:pe),Lo=7.98*(_t?pe:et),ma=ii(1.14,Lo/(_t?4.6:3.26),Br/((ui-1)*vi+(_t?3.08:4.24))),os=Kn*vi*ma,Vl=He((zn-18)/13)*(Lo*.64+ma*2.7)*(qn%2?-1:1);yt(G,_t?Vl:os,_t?os:Vl,zn,ma,_t?.32*Kn:0,_t?0:-.42*Kn)}if(me){let _t=te.placements?.get(li);_t?yt(me,_t.x*ii(1,pe),_t.y,_t.z,_t.scale,0,_t.tilt*Wn/180,_t.angle*Wn/180):yt(me,Lt.x,Lt.y,-.35+sn(Bt*.47)*.3,Lt.scale*.94)}}if(be.setFromEuler(ie.set(lx*Zt,ux*Zt,(hx+(sx-2*Wn*R[vt])*se)*Zt)),ue){let yt=rx/(2.35*Wn)+.55*Bl,Kt=3.1*Bl+.82*zi(2*da+.34),_t=-4.05*sn(da);ee.setFromEuler(de.set(Math.atan2(Kt,Math.hypot(yt,_t))*ue*Zt,Math.atan2(-yt,-_t)*ue*Zt,(.54*Bl+.19*sn(da+.73))*ue*Zt)),Hn&&ee.premultiply(ae.setFromAxisAngle(H,Wn/2*ue*Zt)),be.premultiply(ee)}let Hh=sn(Bt*.145+4.4*Zt);De.position.set(Jt(Vh,Z.x,Zt)+Or*(fa*(Hn?.31:.92)+.24*Hh),Z.y*Zt+Or*.69*sn(Bt*.112+Zt*2),Jt(.084+.025*(1-ha),Z.z,Zt)+Or*(.93+.49*Hh)),De.scale.setScalar(Jt(.984,cx,Zt)*(1-(Hn?.21:.07)*Or)),De.quaternion.setFromEuler(ie.set(0,-Vh*(te.hinge||0)*(1-Zt),0)).multiply(be),Or&&De.rotateY(Or*(-fa*.62+.17*Hh));let $s=Jt(te.hinge||0,.04*Y+.11*se+.07*ue*(1-Jn)+fx,Zt)+Or*.15*Ke;lt.curl.value=(.13*Y+.33*se+.21*ue+.082*sn(Bt*.17+1.45*Ct))*Zt+Or*fa*.56*Ke,un&&(lt.curl.value*=.45),lt.curl.value*=1-.88*Nn,lt.twist.value=0,lt.twist.value=(.057+.035*ue)*sn(Ct*1.18+Bt*.122)*Zt+Or*.13*Hh*Ke,ue&&P&&!un&&(lt.curl.value*=1-.55*ue,lt.twist.value*=1-ue),lt.shade.value=Jt(.59,1,Zt)*(.97-.21*ue*(1-Bl)-.035*zi(Bt*.84)),te.pointed===li&&(lt.shade.value+=.22);let Is=Re*Zt,pa=0,dx=(te.anchor?He((Pt-.94)/.06):He((Is-.84)/.16))*(1-cn);if(gi.visible=dx>.001&&Cn<.56,De.renderOrder=Is>.8?2+(Io?.order||0)+(Cn>.05?1e6:0):0,Is>0){let yt=Bp*.56+zl*.047,Kt=He(Io?.turn||0),_t=sn(Kt*Wn),qn=.012+Lt.scale*(j[li-1]+.047*zl),xi=11.4*Cn;Z.set(Jt(K0,0,Cn),Jt(j0,0,Cn),qn+xi),De.position.lerp(Z,Is);let ui=Jt(Lt.scale,15.96*ap(pe,et,un,Vp,!1)*(1-xi/36),Cn);if($s=Jt($s,.018+.04*Cn+.48*Vp,Is),De.scale.setScalar(Jt(De.scale.x,ui,Is)),pa=Wn*Kt*He(Is),be.setFromEuler(ie.set((-.12*yt-.023*zl)*(1-Cn),.08*Bp*(1-Cn),.016*sn(Bt*3.1)*(Bp+zl)*(1-Cn))),De.quaternion.slerp(be,Is),lt.curl.value=Jt(lt.curl.value,(.013+.006*zi(Bt*7)+yt*.24+_t*.34)*(1-.68*Cn),Is),lt.twist.value=Jt(lt.twist.value,(.009+.028*zl)*sn(vt*.28)*(1-Cn),Is),gi.visible){let Kn=ii(1,qn/Lt.scale+Cn*4),br=gi.material.uniforms;br.width.value=fs(.07,jo(zi(Wn*Kt))),br.penumbra.value=.067+.54*Kn,br.opacity.value=(.39-.23*Kn)*dx*(1-He(Cn/.56))*(1-.65*_t),gi.scale.set(Lt.scale,Lt.scale,1),gi.position.set(De.position.x+Lt.scale*(.029+.22*Kn),De.position.y-Lt.scale*(.041+.31*Kn),-.04),gi.renderOrder=1}if(Oh){let Kn=sn(Wn*Zt);De.position.set(Jt(Vh,Z.x,Zt)+fa*Kn*((un?2.1:1.17)+.46*ha),Z.y*Zt+Kn*(.28*sn(Lt.row*1.17)+.29*fa),Jt(.078+.042*(1-ha),ii(Z.z,1.65),Zt)+Kn*(.55+.48*ha)),De.scale.setScalar(Jt(.984,Lt.scale,Zt)),De.quaternion.setFromEuler(ie.set(0,-Vh*(te.hinge||0),0)).slerp(be,Zt),pa=Wn*Kt*Zt,De.rotateY(-fa*Kn*.62),gi.visible&&(gi.position.x=De.position.x+Lt.scale*.03,gi.position.y=De.position.y-Lt.scale*.04),lt.curl.value=Jt(.04,lt.curl.value,Zt)+Kn*.28*fa*Ke,lt.twist.value*=Zt}}if(cn>0&&Is>0){let yt=Dn?L(he,Te,pe,et,Dn):v0($,he,Bt+1,Te,pe,et),Kt=cn*(Oh?He((Zt-.33)/.67):Is),_t=Dn?0:Math.sin(He(Io?.turn||0)*Wn);Dn&&(pa*=1-Kt),ge.set(yt.x*(1-Cn),yt.y*(1-Cn),Jt(yt.z+_t*3.25,11.4,Cn));let qn=15.96*ap(pe,et,un,Vp,!0)*(1-11.4/36),xi=Jt(yt.scale,qn,Cn),ui=Jt((un?.048:yt.curl)*yt.paper+.16*_t,.011,Cn);ce.setFromEuler(ie.set(yt.rx*(1-Cn),yt.ry*(1-Cn),yt.rz*(1-Cn))),$s=Jt($s,.06*yt.paper+.48*he.crease*yt.fold,Kt),De.position.lerp(ge,Kt),De.scale.setScalar(Jt(De.scale.x,xi,Kt)),Kt===1?De.quaternion.copy(ce):(Ue.copy(be).invert().multiply(ce),De.quaternion.multiply(Qe.identity().slerp(Ue,Kt))),cn>.5&&(De.renderOrder=Cn>.05?1e6:2),lt.curl.value=Jt(lt.curl.value,ui,Kt),lt.twist.value=Jt(lt.twist.value,.03*sn(yn*.48)*(1-Cn)*yt.paper,Kt),lt.shade.value=Jt(lt.shade.value,Jt(yt.shade,1,Cn),Kt)}let px=Se.rigid+oe+Fe+ue*Jn*.88;if(px){let yt=1-px*Zt;lt.twist.value*=yt,lt.curl.value*=yt}if(Se.cloth){let yt=Se.cloth*Zt;!un&&Te>1&&De.translateX((Bt===0?1:-1)*De.scale.x*t.x*yt)}if(je&&!wc&&!Oh&&Zt>0&&ln<1){let yt=je(De.position,Bt,rs,Zt*(1-Is*.96)*(1-ln),kl);De.position.x+=yt.dx,De.position.y+=yt.dy,De.position.z+=yt.dz,yt.angle&&(Ce.axis==="x"?De.rotateX(yt.angle):Ce.axis==="z"?De.rotateZ(yt.angle):De.rotateY(yt.angle)),lt.curl.value+=yt.curl,$s+=yt.curl*.45}let Sc=0;if(ze&&Zt>0){let yt=ze*Zt,Kt=Ce.collisions?fs(0,zt):1,_t=Ct*2.35+Bt*2.39996-.29*kl,qn=Kt*(.026+Ce.wind*76e-5+Ce.noise*55e-5)*yt/Math.sqrt(kl);if(De.rotateX(qn*sn(_t)),De.rotateZ(.43*qn*zi(_t*.83)),Ce.settle){let zn=v_(wt,Ce.drop,kl,rs),vi=yt*zn.slide;Sc=yt*zn.rest;let Br=Lt.scale*(.022+zn.hop+1.25*zn.impact);if(De.position.lerp(Z.set(Lt.x,Lt.y,Br),vi),Se.pleat&&fn){let os=fn*(1-vi)*Se.pleat*Lt.scale,Vl=Te>110?10:Te>40?7:4;De.position.z+=os*(Bt*3%Vl-(Vl-1)*.5)*2.32}let Lo=Jt(De.scale.x,ii(De.scale.x,Lt.scale*(.73-.17*Ln-.15*Se.pleat)),fn),ma=Jt(vi,He((vi-.78)/.22),fn);if(De.scale.setScalar(Jt(Lo,Lt.scale,ma)),De.quaternion.slerp(Q,vi),$s=Jt($s,.004,vi),lt.curl.value=Jt(lt.curl.value,.008+zn.hop*.24,vi),lt.twist.value*=1-vi,lt.shade.value=Jt(lt.shade.value,1,vi),vi>.6){let os=gi.material.uniforms;gi.visible=!0,os.width.value=1,os.opacity.value=He((vi-.6)/.4)*(.16+.22*Sc),os.penumbra.value=.07+.53*(1-Sc),gi.position.set(De.position.x+.028*Lt.scale,De.position.y-.035*Lt.scale,-.04),gi.scale.set(Lt.scale,Lt.scale,1)}}let xi=un||(Bt===0?1:-1),ui=Kt*z[vt]*yt*(1-Sc)*Ce.sag*.01,br=-.174*(1-2*(De.quaternion.x**2+De.quaternion.y**2))+.048*sn(_t)+(.04+Ce.wind*.0013)*sn(_t*1.6);lt.flexure.value.set(ui*br,ui*(.092+.101*zi(_t+xi)),ui*(.063-.124*sn(_t*.81-xi)),xi)}if(wc){let yt=He((1-Pt)/.29),Kt=He((Pt-.145)/.47),_t=te.hinge||0,qn=Bh?Wn:0,xi=Jt(.984,un?ii(1.38,pe*2.15):ii(1.86,pe*3.1),Kt);Z.set(0,0,.14+_t+4.9*Kt),un?(be.setFromEuler(ie.set(-.12*Kt,0,0)),$s=Jt($s,_t+.13*Kt,yt)):(Z.x=Ol*(1-.59*Kt),be.setFromEuler(ie.set(-.12*Kt,-Ol*(_t+.13*Kt),0))),De.position.lerp(Z,yt),De.scale.setScalar(Jt(De.scale.x,xi,yt)),De.quaternion.slerp(be,yt),pa=Jt(pa,qn,yt),De.renderOrder=1000001,lt.curl.value=Jt(lt.curl.value,.086*Kt,yt),lt.twist.value*=1-yt,lt.shade.value=Jt(lt.shade.value,1,yt),De.visible=Pt>.136,Bh&&Po!==yn&&(lt.verso.value=te.hd?.(Po)||y[Po-1])}pa&&De.rotateY(pa);let Gh=y[vt].userData.leaf,mx=t.x*(Gh?Gh.width*.01:1),gx=t.y*(Gh?Gh.height*.01:1);if(De.scale.x*=mx,De.scale.y*=gx,De.scale.z*=t.x,Se.pleat&&!un&&Te>1&&!wc){let yt=Bt===0?1:-1;De.rotateY(-yt*$s*Se.pleat*(1-Sc)),De.translateX(yt*De.scale.x*Se.pleat*Zt*(1-Sc))}if(gi.visible&&(gi.scale.x*=mx,gi.scale.y*=gx),B&&xs&&un<=0){let yt=-gn/2+.009,Kt=un?0:Bt===0?-1:1,_t=lt.curl.value+lt.twist.value*yt,qn=jo(_t)<1e-4?Kt:sn(_t*Kt)/_t,xi=jo(_t)<1e-4?0:(1-zi(_t*Kt))/_t;if(fe.set(qn,yt,xi).multiply(De.scale).applyQuaternion(De.quaternion).add(De.position),Fe*Ze>.001&&Bt%5===0){let ui=We[Bt/5],Kn=De.scale.y*Fe*Ze;ui.visible=!0,ui.quaternion.copy(De.quaternion),ui.rotateX(Wn/2),ui.scale.set(Kn*.64,Kn*.33,Kn),ui.position.set(0,.24*De.scale.y,0).applyQuaternion(De.quaternion).add(fe)}I.points[Bt].set(0,-.55+1.1*rs,.108).lerp(fe,Ze)}if(un&&(lt.twist.value=0,xe(De.position,De.quaternion,un,$s,De.scale.x,lt.curl.value,6e-4*(1-Se.rigid*Zt)),gi.visible&&(gi.position.x+=_e.x,gi.position.y+=_e.y,gi.material.uniforms.width.value=zi($s))),wc&&Pt<.53&&Pt>.078){De.updateWorldMatrix(!0,!1);let yt={sheet:De,side:Ol,reversed:Bh,progress:Pt,matrix:De.matrixWorld,curl:lt.curl.value,twist:lt.twist.value};Ot=Ot?[Ot,yt]:yt}}let Fl=Ce?.settle&&wt>Ce.drop*.26;if(ze&&Ce.collisions&&St<.999&&(!dt||Fl)){let vt=U.resolve(P,k,ze);if(B&&xs)for(let{index:De,offset:yn}of vt)I.points[De].addScaledVector(yn,ze*Ze),De%5===0&&We[De/5]?.visible&&We[De/5].position.addScaledVector(yn,ze)}let bc=(.36*ue+.44*se+.57*x.value+.46*Se.total)*He((Pt-.44)/.43),Zs=ze?Jt(bc,Ce.shadows*.0061,ze):bc;if(Zs>.001){let vt=ze?U.neighbours(P,m.value,O.copy(c.quaternion).invert()):null;for(let De=0;De<C;De++)b[De].updateMatrix(),F[De].copy(b[De].matrix).invert();for(let De=0;De<C;De++){let yn=b[De],lt=yn.material.uniforms;if(!yn.visible)continue;let Dn=P?.pages[De+1],Lt=Dn?.side>0?-1:0,li=Te>2?He(he?.ring||0)*x.value:0,un=vt?vt.first[De]:Dn?(n[Dn.number-2]||(li?n.at(-1):null))?.at(Lt)-1:De-1,Bt=vt?vt.second[De]:Dn?(n[Dn.number]||(li?n[0]:null))?.at(Lt)-1:De+1;if(b[un]?.visible){let rs=b[un].material.uniforms;lt.beforeLeaf.value.multiplyMatrices(F[un],yn.matrix),lt.bendPair.value.x=rs.curl.value,lt.bendPair.value.y=rs.twist.value,lt.neighbourA.value.copy(rs.flexure.value),lt.proximity.value.x=Zs*(!vt&&Dn?.number===1?li:1)}if(b[Bt]?.visible){let rs=b[Bt].material.uniforms;lt.afterLeaf.value.multiplyMatrices(F[Bt],yn.matrix),lt.bendPair.value.z=rs.curl.value,lt.bendPair.value.w=rs.twist.value,lt.neighbourB.value.copy(rs.flexure.value),lt.proximity.value.y=Zs*(!vt&&Dn?.number===Te?li:1)}}}let pn=He((fs(Y,se,ue,Fe,oe,Se.strongest)-.81)/.19),mi=.019*ue+.015*se+.017*Y+.023*Fe+.014*oe+.016*Se.total*W;return I.update(+B*mi*(1-St)*He((Pt-.8)/.18)*(1-Re)*pn,xs?Te:0),Ot}let gt=new ki;function q(te){te.getWorldDirection(gt).applyQuaternion(be.copy(c.quaternion).invert());for(let pe of b)pe.visible&&!pe.material.transparent&&!pe.renderOrder&&(pe.renderOrder=gt.dot(pe.position))}let Ie=Zy(l,b,y);function Be(te){if(!Ee)return null;let pe=Ie.pick(te);if(!pe)return null;let et=pe.object.userData.page,bt=P?et-P.pages[et].side:r[et]||et,Nt=pe.back?bt:et;return{page:et,facing:Nt,scale:Ee[0].scale,center:pe.object.getWorldPosition(new ki)}}function Ye(){for(let te of y)te.dispose(),te.image?.tagName==="CANVAS"&&(te.image.width=te.image.height=1);for(let te of e)te?.tagName==="CANVAS"&&(te.width=te.height=1);for(let te of E)te.dispose();for(let te of b)te.material.dispose();Ie.dispose(),u.dispose();for(let te of M)te.material.dispose();Xe.dispose(),ht.dispose(),tt.dispose(),Pe.dispose(),rt.clear(),l.dispose(),I.mesh.geometry.dispose(),I.mesh.material.dispose(),c.removeFromParent()}function Ve(te){let pe=b[te-1];if(!pe?.visible)return null;let et=pe.getWorldPosition(new ki),bt=P?.pages[te];if(bt?.side){let Nt=b[te-bt.side-1];Nt?.visible&&et.lerp(Nt.getWorldPosition(new ki),.5)}return et}function ye(te,pe){if(!P||!Ne)return[];let et=Math.min(1,te.aspect);return n.map(bt=>{let Nt=bt[0],Ot=Ne[Nt-1],Pt=pe.get(Nt)||{page:Nt,x:Ot.x/et,y:Ot.y,z:-.35+sn((P.pages[Nt].number-1)*.47)*.3,angle:0,tilt:0,scale:Ot.scale*.94},Ct=Ve(Nt);if(!Ct)return null;let En=Ct.project(te);return{page:Nt,x:(En.x+1)*.5,y:(1-En.y)*.5,p:Pt}}).filter(Boolean)}return{group:c,update:Je,pick:Be,locate:Ve,anchors:ye,finish:w,dispose:Ye,frontToBack:q,prints:n.map(te=>te.map(pe=>b[pe-1]))}}var sM=["\u0413\u0430\u043B\u0435\u0440\u0435\u044F","\u0411\u0435\u0437\u0434\u043D\u0430","\u0421\u043A\u0430\u043D\u0435\u0440","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"],xl=[{name:"\u041B\u0443\u0447",base:4473930,key:16772824,loc:[-3.9,1.39,3.91],power:2.12,sky:14412799,fill:1.06,edge:9156095,rim:.8,bg:1053725,yaw:.37,tilt:.63},{name:"\u041B\u0451\u043D",base:12889229,key:16773086,loc:[-3.4,2.13,3.1],power:1.76,sky:16775935,fill:1.32,edge:14806015,rim:.84,bg:7561547,yaw:-.255,tilt:.757},{name:"\u041A\u043E\u0431\u0430\u043B\u044C\u0442",base:1653661,key:14149631,loc:[2.3,-2.48,3.82],power:2.32,sky:10533887,fill:1.03,edge:4684799,rim:1.56,bg:396850,yaw:.23,tilt:.77},{name:"\u041A\u0438\u043D\u043E\u0432\u0430\u0440\u044C",base:13839897,key:16768974,loc:[-3.46,1.18,2.55],power:2.18,sky:16770009,fill:1.05,edge:16728348,rim:1.34,bg:4460037,yaw:-.18,tilt:.46}];function rM(n,e,t=()=>{},i={x:1,y:1},s=125,r,o,a=Tc(s)){let c=new ul({antialias:!0,powerPreference:"high-performance",alpha:!0});c.shadowMap.enabled=!0,c.shadowMap.type=Bu,c.outputColorSpace=Un;let l=f_(c),u=new cs,h=new ti(25,1,.24,120),f=eM(),d={value:new N},g=new Vt(new bn(460,460),new ei({depthWrite:!1,uniforms:{...f.uniforms,lit:{value:0},visibleGlass:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${ah}
   uniform float lit,visibleGlass;
   void main(){
    vec2 p=gl_FragCoord.xy/bufferSize-.5;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float glow=1.-.44*dot(p,p);
    vec3 surface=mix(vec3(.006,.006,.0065),vec3(.86,.884,.896),lit);
    gl_FragColor=vec4((surface*glow+grain*(.0012+.019*lit))*visibleGlass*handShade(-.05),1.);
    #include <colorspace_fragment>
   }`}));g.position.z=-.42,g.visible=!1,g.renderOrder=-2,u.add(g);let x=F_(e,innerWidth<700,a),m=new _n,p=new _n;m.scale.set(i.x,i.y,i.x),p.scale.copy(m.scale),m.add(x.group),u.add(m,p);let _=new za(16777215,11575956,1);_.position.set(0,0,10);let v=new ao,y=new ao;v.castShadow=!0,v.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048),Object.assign(v.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20}),v.shadow.camera.updateProjectionMatrix(),v.shadow.bias=-43e-6,v.shadow.normalBias=.00175;let b=l0(innerWidth<760),T=l0(innerWidth<760,!0),S={value:0},E={value:__(e)},w={value:Array.from({length:21},()=>new qe)},M={value:new qe(.14,.14)},C={value:0},I={value:0},U={value:Cr.translucency/100},k={value:0},z={value:0};c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!0,y.position.set(1.3,3.9,1.58);let O=new ao(16774889,0);O.position.set(-1.8,1.1,-3.8),u.add(_,v,y,O);let Q=document.createElement("canvas");Q.width=Q.height=512;let Z=Q.getContext("2d");Z.fillStyle="#eee",Z.fillRect(0,0,512,512);let fe=445,be=()=>(fe=Math.imul(fe,1664525)+1013904223>>>0)/4294967296;for(let G of[8,28,100,512]){let oe=document.createElement("canvas");oe.width=oe.height=G;let me=oe.getContext("2d"),A=me.createImageData(G,G);for(let D=0;D<G*G;D++){let B=255*be();A.data.set([B,B,B,255],4*D)}me.putImageData(A,0,0),Z.globalAlpha=G===512?.145:.058,Z.drawImage(oe,0,0,512,512)}let ie=new Ds(Q);ie.wrapS=ie.wrapT=Go,ie.repeat.set(54,54),ie.anisotropy=4;let de=new Vt(new bn(110,110),new dn({roughness:.92,map:ie,bumpMap:ie,bumpScale:.0035}));de.position.z=-.003,de.receiveShadow=!0,u.add(de);let ee=u_(),ae=h_(u,de,i,ee,c),H=new at,F=N_(e,a),V=r_(x.group,F.group),$=F.group.getObjectByName("\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438");F.group.visible=!1,p.add(F.group);let ce=[],ge={value:new N(1,1,1)},Ue={value:0},Qe={value:0},L={value:new qe},_e={value:1},we={value:null},ve={value:null},Me={value:new at},xe={value:0},Ee=Array.from({length:4},()=>[]);for(let G of["surface","flux"])for(let oe=0;oe<4;oe++){let me=new Image,A=new On(me);me.src=e.maps[G][oe],A.colorSpace=Un,A.anisotropy=4,Ee[oe].push(me.decode().then(()=>{A.needsUpdate=!0,t()}).catch(()=>{})),ce[oe]||(ce[oe]={}),ce[oe][G]=A}let Ne={},xt={value:0},mt=[];for(let G of["linen","pulp"]){let oe=new Image,me=new On(oe);me.wrapS=me.wrapT=fr,me.anisotropy=6,oe.src=e.surface3[G],mt.push(oe.decode().then(()=>{me.needsUpdate=!0,t()}).catch(()=>{})),Ne[G]=me}let P=new On(Ne.pulp.image),R=new On(Ne.linen.image),j=new On(Ne.pulp.image);for(let G of[P,j,R])G.wrapS=G.wrapT=fr,G.anisotropy=6,mt.push(G.image.decode().then(()=>{G.needsUpdate=!0,t()}).catch(()=>{}));j.repeat.set(4.18,5.852),P.repeat.set(...np);let re={value:new N(1,0,1)},Ae={value:new at(16776956)},le={value:new Yt},it={value:null},Xe={value:new N(i.x,i.y,i.x)},ht={value:new N(.4,.45,0)},tt=[],Pe=[],We=[],rt=[],nt=(G,oe=!1)=>{let me=G.material,A=!!me.userData.paper,D=!!me.userData.back,B=G.name==="\u041D\u0438\u0442\u044C",J=G.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"||G.name==="\u0422\u043A\u0430\u043D\u044C",W=G.name==="\u0422\u0438\u0442\u0443\u043B \u2022 \u043E\u0431\u043B\u043E\u0436\u043A\u0430"||G.name==="\u041F\u0435\u0447\u0430\u0442\u044C",he=G.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")||G.userData.moving===!0,Re=G.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",Te=G.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",Se=G.name==="\u0421\u0433\u0438\u0431\u044B"||G.name==="\u041A\u0440\u0430\u0439",Ce=A&&!he;B&&(me.roughness=.89),A&&(me.userData.sheetStock={value:re.value.clone()},We.push(me),me.roughness=.685,me.bumpMap=P,me.bumpScale=16e-5),(Re||Te||G.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&rt.push(me),W&&(tt.push(me),me.bumpMap=j,me.bumpScale=.032),J&&(G.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"&&Pe.push(me),me.bumpMap=R,me.bumpScale=.024,me.roughness=.81);let je=oe?"ground":B?"cotton":J?"case":A?D?he?"turn":"leaf":"under":W?"cover":Se?"fold":Re?"edges":Te?"slip":"board";me.customProgramCacheKey=()=>G.name==="\u0421\u0440\u0435\u0437"?"book-trim":G.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?he?"turnEdge":"pageEdge":je,D&&(me.userData.show={value:0},me.userData.vellum={value:0},me.userData.turning=he),me.onBeforeCompile=Oe=>{Object.assign(Oe.uniforms,ee,f.uniforms,{stock:me.userData.sheetStock||re,foil:le,plateMap:it,air:d,objectScale:Xe,closingAngle:C,layFlat:I,flatTurn:z,windWeight:{value:Te?G.userData.wind:1}}),(oe||Ce)&&(Oe.fragmentShader=Oe.fragmentShader.replace("#include <shadowmap_pars_fragment>",Ce?T:b)),Object.assign(Oe.uniforms,{pileHeight:M,textureControls:ht,stitches:S,stitchMap:E,paperTrace:w,opacityPaper:U,turnPhase:k,floorTex:we,lightTex:ve,surfaceTex:{value:oe||J?Ne.linen:Ne.pulp},flax:xt,flatRef:ge,layerRise:Ue,caseMode:Qe,raySlope:L,brightness:_e,outerColor:Me,turnLight:xe}),D&&(Oe.uniforms.veil=me.userData.vellum,Oe.uniforms.reversePrint=me.userData.back,Oe.uniforms.reverseAmount=me.userData.show),Oe.vertexShader=`uniform vec3 objectScale;varying vec3 worldSheet;varying vec3 bookPoint;varying float paperSpan;
`+Oe.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldSheet=(modelMatrix*vec4(transformed,1.)).xyz/objectScale;bookPoint=transformed;paperSpan=abs(position.x);`),!he&&(A||Te||G.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&(Oe.vertexShader=`uniform vec3 air;uniform float windWeight;
`+Oe.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float freeTip=smoothstep(.22,1.97,abs(position.x));
     float push=position.x<0.?air.x:air.y;
     float flutter=.66+.34*sin(air.z+position.y*3.+windWeight*2.7);
     transformed.z+=push*freeTip*freeTip*windWeight*flutter;
    `)),Oe.fragmentShader=["uniform float layFlat;uniform vec3 textureControls;uniform float stitches;uniform vec4 foil;uniform sampler2D plateMap;",M_,ah,a_,A?ip:"",Ce?y_:"",D?"uniform sampler2D reversePrint; uniform float reverseAmount;uniform float veil;":""].join(`
`)+`
`+Oe.fragmentShader,(A||W)&&(Oe.fragmentShader=Oe.fragmentShader.replace("#include <roughnessmap_fragment>",A?z_:w_)),D&&(Oe.fragmentShader=Oe.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","#ifdef USE_MAP","vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y),1.65).rgb;","float versoDensity=1.-dot(verso,vec3(.2126,.7152,.0722));","float formation=texture2D(surfaceTex,vMapUv*vec2(2.4,3.35)).r-.5;","if(veil>0.){float grazing=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),3.);diffuseColor.a+=min(1.-diffuseColor.a,(.045+.24*textureControls.y)*grazing+.025*formation+.09*textureControls.y);}","diffuseColor.rgb*=mix(vec3(1.),vec3(.08)+.92*verso,reverseAmount*(.76+.24*versoDensity)*(1.-formation*.64));","#endif"].join(`
`))),Oe.fragmentShader=Oe.fragmentShader.replace("#include <opaque_fragment>",["vec2 coord=worldSheet.xy;","vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));","float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;",...oe?[b_]:["vec2 projection=coord-(worldSheet.z-.123)*raySlope;","vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;","incoming=mix(incoming,vec3(.85),.053)*daylight(projection);","outgoingLight=regular*incoming*brightness;",...A||W?[A?k_:S_,he?`
        float glow=max(0.,-dot(nWorld,lamp));
        float wrap=1.-smoothstep(.0,1.28,worldSheet.z);
        vec3 scatter=vec3(1.,.929,.82)*(.05+.085*wrap+.49*glow);
        outgoingLight+=turnLight*diffuseColor.rgb*incoming*brightness*(.048+opacityPaper*scatter);
        // Both sides of the lifted paper meet the same contact shadow.
        // Horizontal distance alone would darken the whole upright leaf.
        float toFold=length(bookPoint.xz-vec2(0.,pileHeight.x));
        float edgeView=1.-smoothstep(0.,.34,abs(dot(nWorld,vWorld)));
        float foldShade=exp(-mix(8.,4.,edgeView)*toFold);
        outgoingLight*=1.-vec3(.37,.399,.43)*foldShade*flatTurn*smoothstep(0.,.85,turnLight);
      `:"",Ce?`
        if(turnPhase>0.){
          vec2 occ=sheetOcclusion(mix(worldSheet,bookPoint,flatTurn))*smoothstep(0.,mix(.235,.85,flatTurn),turnLight);
          outgoingLight*=1.-occ.x*vec3(.37,.399,.43)-occ.y*vec3(.218,.241,.26);
          outgoingLight+=diffuseColor.rgb*incoming*occ.y*opacityPaper*vec3(.094,.068,.05);
        }
      `:""]:[],...!J&&!B&&!A&&!W?[T_]:[],...Re?[`
       // Groups of folded signatures give a varying cut, brighter along
       // the projecting edges and occluded near the endpaper.
       float seamPitch=vMapUv.y*64.;
       float rows=1.-smoothstep(.45,1.2,fwidth(seamPitch));
       float valleys=pow(.5+.5*cos(seamPitch*6.283185),4.);
       float section=.5+.5*cos(.78539816*seamPitch);
       float foot=exp(-abs(worldSheet.z-.034-.47*layerRise*abs(coord.x))*63.);
       outgoingLight*=1.16-.17*valleys*rows-.068*section-.24*foot;
       outgoingLight+=incoming*vec3(.078,.074,.066)*(1.-foot)*brightness;
     `]:[],...Te?["outgoingLight*=vec3(.83,.82,.8);"]:[],...Se?[`
       // Eight gatherings are separated by recessed folds. The atlas follows
       // the actual sewing holes and the occlusion fades on the end caps.
       float stitchAO=mix(1.,texture2D(stitchMap,vec2(worldSheet.y/2.8+.5,worldSheet.z/.18)).r,stitches);
       float depth=caseMode*(1.-smoothstep(-.997,-.966,worldSheet.x));
       float fold=(worldSheet.z-.031)/.01435;
       float groove=pow(.5+.5*cos(fold*6.283185),4.)*(1.-smoothstep(.3,.95,fwidth(fold)));
       float fibreInk=texture2D(surfaceTex,worldSheet.yz*vec2(4.4,11.9)).r-.51;
       outgoingLight*=mix(vec3(1.),pow(stitchAO,1.58)*(vec3(1.)-vec3(.28,.31,.34)*groove),depth);
       outgoingLight*=1.+.45*fibreInk+.047*tooth;
     `]:[],...B?[`
       float pile=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
       float loose=fineFibre(floor((worldSheet.yz+worldSheet.xx*.43)*vec2(1870.,2640.)));
       outgoingLight*=1.02*(.87+.26*loose);
       outgoingLight+=(diffuseColor.rgb*.14+vec3(.021))*pile*brightness*(.7+.6*loose);
     `]:[],...J?[`
       float weave=texture2D(surfaceTex,vBumpMapUv).r;
       float nap=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
       outgoingLight*=.66+.85*weave;
       outgoingLight+=vec3(.032,.043,.062)*nap*(.8+weave)*brightness;
     `]:[]],K_,oe?Q_:j_,...Ce||Te?[`
      // The boards screen the sky as the opening narrows. Keep a little
      // reflected light from the opposite print in the gutter.
      float aperture=max(0.,1.-closingAngle);
      float opening=paperSpan*sin(aperture*1.57079633);
      float intake=smoothstep(.04,.91,closingAngle)*exp(-opening*2.35);
      float pageEnd=1.-smoothstep(.0,.28,1.4-abs(worldSheet.y));
      intake*=1.-.25*pageEnd;
      outgoingLight*=vec3(1.)-vec3(.76,.803,.84)*intake;
      outgoingLight+=diffuseColor.rgb*brightness*intake*vec3(.027,.017,.011);
    `]:[],...B?[`
      // Preserve the selected thread dye at grazing angles.
      outgoingLight+=diffuseColor.rgb*.24*seamLight.x*strip*(.12+pile)*loose;
    `]:[],...A||W?[`
      float film=pow(max(0.,dot(reflected,normalize(vec3(beam*.34,.26,.92)))),22.);
      outgoingLight+=rig.z*slit*film*vec3(.28,.29,.34)*(.16+.84*inkDepth);
    `]:[],...A?[`#ifdef USE_MAP
      float macroAmount=(1.-smoothstep(.00022,.0012,length(fwidth(vMapUv))))*textureControls.x;
      float fibreLine=texture2D(surfaceTex,vec2(vMapUv.x+vMapUv.y*.21,vMapUv.y)*vec2(51.,12.)).r-.52;
      float reliefInk=clamp(dot(vec2(dFdx(inkDepth),dFdy(inkDepth)),vec2(-.8,1.3)),-.25,.25);
      outgoingLight*=1.+macroAmount*((fibreLine*.72+tooth*.13)*(1.-.7*inkDepth)+reliefInk);
      #endif`]:[],...W?[`
      float skin=textureControls.z;
      float reflection=pow(max(0.,dot(reflected,normalize(vec3(.12,.21,.97)))),17.);
      if(skin==1.)outgoingLight*=.95+.12*sin(vBumpMapUv.y*420.)*sin(vBumpMapUv.x*420.);
      if(skin==2.)outgoingLight+=vec3(.16,.18,.21)*reflection+.025*fibreSheen;
      if(skin==3.){
       float brush=texture2D(surfaceTex,vBumpMapUv*vec2(.21,8.)).r;
       outgoingLight=outgoingLight*(.72+.54*brush)+vec3(.24,.27,.3)*(.26+.85*abs(sin(reflected.y*8.)))*(.32+brush);
      }
      if(skin==4.)outgoingLight+=vec3(.24)*pow(reflection,4.)+fibreSheen*.06;
      if(skin==5.)outgoingLight*=vec3(1.,.945,.84)*(.75+.5*texture2D(surfaceTex,vBumpMapUv).r);
    `]:[],...A||W?[`#ifdef USE_MAP
vec2 margin=min(vMapUv,1.-vMapUv);
float scuff=exp(-max(0.,min(margin.x,margin.y))*74.);
float abrasion=foil.z*clamp(.19+1.6*tooth+.12*sin(110.*worldSheet.y),0.,1.)*scuff;
outgoingLight=mix(outgoingLight,vec3(.68,.57,.45)*incoming,abrasion*.82);
#endif`]:[],...W?[`#ifdef USE_MAP
if(foil.x>.5){
 float stampMask=foil.w>.5?1.-texture2D(plateMap,vMapUv).g:inkDepth;
 float coverage=smoothstep(.22,.88,stampMask)*foil.y;
 vec2 reliefSlope=vec2(dFdx(stampMask),dFdy(stampMask));
 float bevel=clamp(dot(reliefSlope,vec2(-1.6,2.1)),-.8,.8)*foil.y;
 vec3 gloss=reflect(-vWorld,normalize(nWorld+vec3(reliefSlope*.5,0.)));
 float glint=pow(.5+.5*cos(gloss.x*7.+gloss.y*4.+.34*coord.y),9.);
 float flash=pow(.5+.5*cos(gloss.y*12.-gloss.x*8.),16.);
 if(foil.x<3.5){
  vec3 metal=foil.x<1.5?vec3(1.,.592,.129):foil.x<2.5?vec3(.92,.958,1.):vec3(.96,.35,.174);
  vec3 shine=metal*(.33+.21*gloss.z+.28*windowLight+.86*glint+.13*tooth)+vec3(flash*.52);
  outgoingLight=mix(outgoingLight,shine*brightness,coverage)+metal*bevel*.18;
 }else if(foil.x<5.5){
  float edge=foil.x<4.5?bevel:-bevel;
  outgoingLight=outgoingLight*(1.+edge*.87)+max(edge,0.)*.47+coverage*.038*glint;
 }else outgoingLight+=coverage*(.44*glint+.14*flash+.045*windowLight);
}
#endif

      outgoingLight+=inkDepth*.024*windowLight*brightness*max(0.,1.-rig.z);
      float varnish=seamLight.x*reach*strip*(.78+.42*fibre+.32*grain);
      outgoingLight*=1.-.43*inkDepth*inkDepth*(rig.y+rig.x*.38);
      outgoingLight+=vec3(.029,.025,.02)*varnish*(.11+.89*inkDepth);
    `]:[],...Re||Te||G.name==="\u0421\u0440\u0435\u0437"||G.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?[l_]:[],"outgoingLight*=gobo(worldSheet);",oe?"if(roomLight.z<.5&&skyInfo.x<.5){outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);}else{"+c_+"outgoingLight*=gobo(worldSheet)*handShade(worldSheet.z);}":A?"outgoingLight=shoulder(outgoingLight*.89)/.922*handShade(worldSheet.z);":"outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);","#include <opaque_fragment>"].join(`
`))}};nt(de,!0);for(let G of[x.group,F.group])G.traverse(oe=>{oe.isMesh&&nt(oe)});let Je=R_(x.group,F.group,nt,i),gt=!0,q="open",Ie=em("open",s,a),Be=null,Ye=null,Ve=new Map,ye=E_(x.group,F.group,()=>{pe?.finish(Ye.design.build.corner,ye.file),it.value=ye.mask||null,le.value.w=ye.mask?1:0,Be&&Fe.update(Be),c.shadowMap.needsUpdate=!0,t()},r,o),te=new Ou,pe=null,et=xl[1],bt=0,Nt=!1;n.appendChild(c.domElement);let Ot=new N,Pt=!1,Ct,En=1,Y=!1,se=0,ue=!1,ke=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4,Le=1,ot=0,Ke=0,Ze=0;function st(G=1){let oe=Ye?.design,me=et,{x:A,y:D,z:B}=oe?.lamps?oe.key:{x:me.loc[0],y:me.loc[1],z:me.loc[2]};v.position.set(A,D,B),oe?.lamps?y.position.set(oe.rim.x,oe.rim.y,oe.rim.z):y.position.set(1.3,3.9,1.58),v.intensity=me.power*(oe?.lamps?oe.key.gain:1),y.intensity=me.rim*(oe?.lamps?oe.rim.gain:1),L.value.set(A/B,D/B),_e.value=En*G}let Fe={eye(){return Ct},lamps(G){Ye={...Ye,design:{...Ye.design,...G}},st(),c.shadowMap.needsUpdate=!0},anchors(){return pe?.group.visible?pe.anchors(h,Ve):[]},lampPoint(G){let oe=Ye.design[G],me=new N(oe.x*.24,oe.y*.24,.16).project(h);return{x:(1+me.x)*.5,y:(1-me.y)*.5}},planePoint(G,oe,me,A=!1){te.setFromCamera(new qe(G*2-1,1-oe*2),h);let D=new ji(new N(0,0,1),-me);A&&pe&&D.applyMatrix4(pe.group.matrixWorld);let B=te.ray.intersectPlane(D,new N);return B?(A&&pe?(pe.group.worldToLocal(B),B.x/=Math.min(1,h.aspect)):(B.x/=.24,B.y/=.24),B):null},canvas:c.domElement,capture(G=297){let oe=[m,p,pe?.group].filter(me=>me?.visible);for(let me of oe)me.updateWorldMatrix(!0,!0);return h.updateMatrixWorld(!0),{roots:oe,camera:h,focusPoint:Ot,cover:F.group.visible||bt>.5,settings:Ye,mmPerUnit:G/(2.8*i.y),prints:pe?.group.visible?pe.prints:null}},model(G=297){return Jy([m,p,pe?.group],Ye,G/(2.8*i.y))},adapt(G,oe,me=!1){if(Y)return;if(!me){Ke=ot=0,Le!==1&&(Le=1,Fe.resize());return}if(G<=0||G>200||oe-Ze<1200||(ot+=G,Ke++,Ke<36))return;let A=ot/Ke,D=A>34?Math.max(ke?.625:.75,Le-.125):A<19?Math.min(1,Le+.125):Le;D!==Le&&(Le=D,Ze=oe,Fe.resize(),t()),Ke=ot=0},output(G,oe,me=!1){if(ue=!!G&&me,Y=!!G,!G){Fe.resize();return}c.setPixelRatio(1),c.setSize(G,oe,!1),f.resize(c),h.aspect=G/oe,h.updateProjectionMatrix()},finish(G,oe){let me=oe.binding;q=oe.bindingType,gt=q==="open"&&Hr(oe),S.value=+gt,Ye=oe;let A=oe.design;Ve=new Map(A.placed.map(B=>[B.page,B]));let D=["paper","cloth","vinyl","metal","plastic","board"].indexOf(A.skin);ht.value.set(A.fiber/100,A.diffusion/100,D);for(let B of tt)B.bumpMap=D===1?R:j,B.bumpScale=[.032,.04,.004,.006,.003,.075][D],B.metalness=D===3?.34:0;st(),Ie=zx(em(q,s,a),A.weight,G),Ie.weight=A.weight,Ie.corner=A.build.corner,V(A.build),le.value.set(["plain","gold","silver","copper","relief","stamp","varnish"].indexOf(A.finish),A.strength/100,A.wear/100,0),p.scale.z=i.x*Ie.depth,p.position.z=se=i.x*(q==="wire"||q==="coil"?.046:q==="japanese"?.012:0),Ie.layFlat=q==="open",I.value=Ie.layFlat?1:0,x.setProfile(Ie),Je(oe,Ie.depth),c.shadowMap.needsUpdate=!0,re.value.set(G.shimmer,G.roughness,G.tooth),Ae.value.setHex(G.color);for(let B of Pe)B.color.set(me);for(let B of We)B.color.copy(Ae.value),B.bumpScale=16e-5*G.tooth;for(let B of rt)B.color.copy(Ae.value).multiplyScalar(.978);ye.finish(oe),t()},extras:ye,ready:G=>Promise.all([ye.ready,...mt,...Ee[G]||Ee[1]]),mount(G,oe,me,A){pe?.dispose(),pe=iM(G,oe,{trim:i,reverse:me,leafAt:A,uniforms:{...f.uniforms,stock:re,paperTint:Ae},fibres:Ne.pulp,transmission:U}),pe.finish(Ye.design.build.corner,ye.file),pe.group.visible=!1,u.add(pe.group)},hands:f.hands,step:G=>{let oe=ye.step(G),me=ae.step(G,Ye?.design.stage);return(oe||me&&Ye?.design.stage.float)&&(c.shadowMap.needsUpdate=!0),f.step(G)||oe||me},leafAt(G,oe){te.setFromCamera(new qe(2*G/innerWidth-1,1-2*oe/innerHeight),h);let me=pe?.pick(te);if(!me)return null;let A=me.center.project(h);return{page:me.page,facing:me.facing,scale:me.scale,x:(1+A.x)*innerWidth/2,y:(1-A.y)*innerHeight/2}},unmount(){pe?.dispose(),pe=null},maxAnisotropy:c.capabilities.getMaxAnisotropy(),resize(){Y||(c.setPixelRatio(Le*Math.min(devicePixelRatio||1,2,Math.sqrt(6e6/innerWidth/innerHeight))),c.setSize(innerWidth,innerHeight,!1),f.resize(c),h.aspect=innerWidth/innerHeight,h.updateProjectionMatrix())},update(G){Be=G,ye.front&&(G={...G,cover:ye.front}),(ye.art("frontEnd")||ye.art("rearEnd"))&&(G={...G},G.firstSpread&&ye.art("frontEnd")&&(G.left=ye.art("frontEnd")),G.lastSpread&&ye.art("rearEnd")&&(G.right=ye.art("rearEnd"))),x.update(G),ye.update(G),x.sampleBlock(M.value),F.cover(G.cover),Ue.value=G.binding?0:G.open,c.shadowMap.needsUpdate=!0,U.value=G.translucency??Cr.translucency/100,k.value=G.turn==null?0:1,z.value=+(Ie.layFlat&&G.turn!=null&&!G.open&&!G.curve&&!G.foldL&&!G.foldR&&!G.turnFold&&!G.batch?.length&&!G.leftLeaf&&!G.rightLeaf&&!G.turnLeaf&&!Ye.design.ribbon&&!Ye.design.stage.float),k.value&&x.sampleLeaf(w.value),xe.value=G.turn==null?0:Math.sin(Math.PI*G.turn);for(let me of x.group.children){let A=me.material?.userData;if(A?.sheetStock){A.turning&&(me.receiveShadow=!z.value);let D=me.material.map?.userData.leaf,B=_i[D?.paper]||_i[Ye.paper];A.sheetStock.value.set(B.shimmer,B.roughness,B.tooth),me.material.color.setHex(B.color),me.material.bumpScale=16e-5*B.tooth}A?.show&&(A.show.value=A.back.value&&!A.vellum.value&&!me.material.map?.userData.raw?U.value*(A.turning?.062+.245*xe.value:.06):0)}},light(G,oe){f.light(G),G>=4&&(G=1);let me=xl[G];et=me,En=oe,_e.value=oe,xt.value=G===1?1:0;let A=de.material;A.bumpMap=G===1?Ne.linen:ie,G===1&&A.bumpMap.repeat.set(124.3,124.3),A.bumpScale=G===1?.09:.047,A.needsUpdate=!0,we.value=ce[G].surface,ve.value=ce[G].flux,L.value.set(me.loc[0]/me.loc[2],me.loc[1]/me.loc[2]),Me.value.set(me.bg),v.shadow.radius=[1.42,3.55,2.65,2.94][G],c.shadowMap.needsUpdate=!0,_.color.set(me.sky),_.groundColor.set(me.base).lerp(new at(14931660),.45),_.intensity=me.fill,v.color.set(me.key),v.position.set(...me.loc),v.intensity=me.power,y.color.set(me.edge),y.intensity=me.rim;let D=new at(me.key).multiplyScalar(me.power*v.position.z/v.position.length());D.add(new at(me.sky).multiplyScalar(me.fill)),D.add(new at(me.edge).multiplyScalar(me.rim*y.position.z/y.position.length())),ge.value.set(D.r/Math.PI,D.g/Math.PI,D.b/Math.PI),de.material.color.set(16777215),u.background=new at(me.bg),st()},hit(G,oe,me=!1,A=0){let D=(Se,Ce)=>(te.setFromCamera(new qe(2*Se/innerWidth-1,1-2*Ce/innerHeight),h),me?F.hit(te):x.hit(te)),B=D(G,oe);if(!B&&A&&(B=D(G+A,oe)||D(G-A,oe)||D(G,oe+A)||D(G,oe-A)),!B)return null;let J=new N(-1.97*i.x,B.point.y,B.point.z).project(h),W=new N(1.97*i.x,B.point.y,B.point.z).project(h),he=(W.x-J.x)*innerWidth*.5,Re=(J.y-W.y)*innerHeight*.5,Te=Math.hypot(he,Re);return{...B,axis:Te>1?{x:he/Te,y:Re/Te,span:Te}:{x:1,y:0,span:innerWidth}}},render(G){let{orbit:oe,open:me,view:A}=G,D=g_(G.show,Ye?.design.forces),B=n_(Ye,G.grade,G.background);if(q!==B.bindingType){let pn=Ye;Fe.finish(_i[pn.paper],B),Ye=pn,Be&&Fe.update(Be)}(G.grade||Pt)&&(i_(B,G.grade,{foil:le,paperTint:Ae,stock:re,paperMaterials:We,trimMaterials:rt,clothMaterials:Pe}),Je(B,Ie.depth),Pt=!!G.grade),f.demo(D,G.sceneTime),st(G.lightGain??1),d.value.set(...G.wind||[0,0,0]);let J=D?.macro||0,{yaw:W,tilt:he,zoom:Re,panX:Te,panY:Se}=G,Ce=D?.expanded||0,je=He(Ce),Oe=G.bindingTravel,ze=Oe?.shut??D?.shut??0;C.value=ze,ze>0&&d.value.multiplyScalar(1-He(ze*3));let wt=!Oe&&G.spine||ze>=.999,kt=1-He((Ce-.115)/.45),Rt=!wt&&kt>.044;(x.group.visible!==Rt||bt!==ze||kt!==x.group.scale.x)&&(c.shadowMap.needsUpdate=!0),x.shut(ze),bt=ze,m.scale.z=i.x*(1+(Ie.depth-1)*He((ze-.67)/.33)),x.group.scale.setScalar(kt),x.group.position.z=-5*(1-kt),O.intensity=oe?2.38:0,u.background=ue?null:H.set(G.background??(oe?0:Me.value));let zt=ae.prepare(B,ye.art,ye.front||Be?.cover,i.x*Ie.depth*.184,wt,Ce>.08,oe,ue,G.sceneTime??G.time);m.position.z=zt.lifted,p.position.z=se+zt.lifted,m.rotation.set(zt.pitch,zt.yaw,0),p.rotation.copy(m.rotation),ue&&c.setClearColor(0,0),x.group.visible=Rt,F.group.visible=!!wt,Qe.value=wt?1:0;let dt=G.photo||document.body.classList.contains("clean")||document.body.classList.contains("studio-clean")||D?.t!=null||!!G.background,Ut=dt?.93:Jh(innerWidth,innerHeight,oe),St=(D?.desk?.level||0)*He(Ce)*D?.weights[0]*(1-He((D?.desk?.fan||0)+(D?.desk?.ring||0)))||0;g.visible=!ue&&St>.005,g.material.uniforms.lit.value=D?.desk?.glass||0,g.material.uniforms.visibleGlass.value=St;let fn=null;if(pe&&(pe.group.visible=Ce>0,Ce&&(fn=pe.update({...D,options:B,placements:Ve},h.aspect,dt?.96:Ut,Ye?.design.lamps?{...et,loc:v.position.toArray()}:et,_e.value*(Ye?.design.lamps?.35+.5*Ye.design.key.gain+.15*Ye.design.rim.gain:1)))),x.land(Rt?fn:null),Nt&&(c.shadowMap.needsUpdate=!0),Nt=!!fn&&Rt,fn&&Rt)for(let pn of Array.isArray(fn)?fn:[fn]){let mi=pn.sheet,vt=mi.material;vt.uniforms.opacity.value=He((Ce-.35)/.09),Ce<.44&&(mi.visible=Ce>.35,vt.transparent=!0,vt.depthWrite=!1,vt.polygonOffset=!0,vt.polygonOffsetFactor=-2,vt.polygonOffsetUnits=-4),c.shadowMap.needsUpdate=!0}let Ln=Oe?ze:+!!G.spine,Nn=Oe?.seam??(G.spine?A.seam:0),xs=Oe?0:G.spine?A.top:0,cn=Math.max((2.29+.76*xs)/Ut,(3.98-1.62*xs)/h.aspect),ln=Ga.lerp,Hn=ln(oe?Math.max(3.52/Ut,3.93/h.aspect):cn,Math.max(.76/Ut,1.34/h.aspect),Nn),Gn=oe?Wx(h.aspect,Ut):Math.max(3.71/Ut,(h.aspect<1?5.22:4.69)/h.aspect),Jn=ln(Gn,Hn,Ln),nr=ln(Jn,Math.max(3.56/Ut,3.93/h.aspect),Oe?0:ze)/(2*Math.tan(h.fov*Math.PI/360));if(!Oe&&(je||ze)){if(Ce>0){let mi=Xx(Re,Ce);Re=mi.zoom,Te*=mi.pan,Se*=mi.pan}let pn=(mi,vt)=>mi+Ti(vt-mi)*(je||ze);W=pn(W,ze?-.61:0),he=pn(he,ze?.67:0),Re=ln(Re,ze?1.05:D.zoom,je||ze),Te=ln(Te,ze?0:D.panX,je||ze),Se=ln(Se,ze?0:D.panY,je||ze)}if(J>0){let pn=He(D.t/7);W=ln(W,-1.29+.29*pn,J),he=ln(he,1.351-.125*pn,J)}if(ze>0){let pn=Math.sin(Math.PI*ze);Re*=1-.23*pn,Se+=innerHeight*.085*pn*Math.min(1,h.aspect)}D?.anchor&&(he=Ti(he)*(1-He((Ce-.065)/.31)),W=Ti(W)*(1-He((Ce-.08)/.41)));let pi=Math.sin(W),Mr=Math.cos(W),ir=Math.cos(he),Co=Math.sin(he),Bi=new N(0,-.061,.12+.47*me),vc=A.head||0,yc=q==="knot"||q==="screws"?0:q==="staples"?-.68:q==="japanese"?-.428:-.535;Bi.lerp(new N(-.039-.923*Nn+.158*vc,-.048*(1-Nn)+yc*(Nn-vc)+1.342*vc,.087),Ln),Oe||Bi.lerp(new N(-.061,-.048,.087),ze).multiplyScalar(1-je),J>0&&Bi.lerp(new N(-.992,-.82+1.09*He(D.t/7.9),.087),J);let kh=.81+.18*He((D?.t||0)/7.9),_c=wt?p.scale:m.scale;Xe.value.copy(_c),Bi.multiply(_c),wt&&(Bi.z+=se,Bi.x-=ye.caseExtension*1.15*i.x,q==="knot"&&(Bi.z+=.041*i.x*(Nn-vc)));let Mc=nr;if(Math.min(i.x,i.y)<.99){let pn=ln(2.12,1.08,Ln)*i.x,mi=1.46*i.y,vt=0;for(let lt of[-pn,pn])for(let Dn of[-mi,mi])for(let Lt of[-.11*i.x,.12*i.x]){let li=Math.abs(lt*Mr+Dn*pi),un=Math.abs((-lt*pi+Dn*Mr)*ir+Co*Lt);vt=Math.max(vt,(pi*lt-Mr*Dn)*Co+ir*Lt+Math.max(li/(h.aspect*.89),un/Math.min(.86,Ut))/Math.tan(h.fov*Math.PI/360))}let De=Math.max(2.55,vt),yn=He((1-Math.min(i.x,i.y))/.38);Mc=ln(nr,ln(De,nr*Math.max(.47,i.x),Nn),yn)}wt||(Bi.x+=ye.center*i.x*(1-je)),Bi.z+=(zt.lifted*.72-zt.shift*.39)*(1-je)*(1-Nn),Mc*=ln(zt.scale*(wt?1+.7*ye.caseExtension:1),1,Nn);let Ro=ln(ln(Mc,36,je),Math.max(kh,.49/h.aspect)*Math.max(.47,i.x),J);$&&($.visible=gt&&Ro/Re<2.8),h.up.set(-pi*ir,Mr*ir,Co),h.position.set(pi*Co*Ro,-Mr*Co*Ro,ir*Ro).add(Bi),h.lookAt(Bi),h.zoom=Re/(1+ye.extension*.52*(1-Ln)*(1-je));let Fl=Y?c.domElement.width:innerWidth,bc=Y?c.domElement.height:innerHeight;if(h.setViewOffset(Fl,bc,-Te*Fl/innerWidth,-Se*bc/innerHeight-(oe&&!dt?18:0),Fl,bc),G.rig){let pn=G.rig;h.clearViewOffset(),h.position.fromArray(pn.p),h.up.fromArray(im(pn).up),h.lookAt(...pn.t),h.near=.035,h.zoom=Dx(pn,h.fov,h.aspect),Ct=pn}else if(h.near=.24,G.measure){let pn=h.position.toArray(),mi=Bi.toArray(),vt=new N(1,0,0).applyQuaternion(h.quaternion),De=im({p:pn,t:mi,r:0}),yn=Math.atan2(vt.dot(new N(...De.up)),vt.dot(new N(...De.right)))*180/Math.PI;Ct=$l({p:pn,t:mi,r:yn,aspect:h.aspect,f:12*h.zoom/Math.tan(h.fov*Math.PI/360)})}let Zs=G.rig?new N(...G.rig.t):Bi;if(G.optics?.lock){let{fx:pn,fy:mi}=G.optics;if(Zs=new N((pn/100-.5)*(wt?2:4)*i.x,(.5-mi/100)*2.8*i.y,(wt?.18:.12)*i.x),!wt&&!Ce){let vt=x.group.getObjectByName(pn<50?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430"),{uv:De,position:yn}=vt.geometry.attributes,lt=1/0,Dn=0,Lt=pn<50?pn/50:pn/50-1,li=1-mi/100;for(let un=0;un<De.count;un++){let Bt=(De.getX(un)-Lt)**2+(De.getY(un)-li)**2;Bt<lt&&(lt=Bt,Dn=un)}Zs.fromBufferAttribute(yn,Dn),vt.localToWorld(Zs)}h.clearViewOffset(),h.lookAt(Zs)}Zs=s_(h,Zs,pe,{...G,target:Bi}),pe&&Ce>0&&Ce<1&&!D.anchor&&!St&&pe.frontToBack(h),Ot.copy(Zs),h.updateProjectionMatrix(),de.visible=zt.visible&&h.position.z>de.position.z,ae.orient(de.visible),G.sampleOnly||l(u,h,Zs,G)}};return Fe.resize(),Fe}function oM(){let n,e,t,i=!1,s={lift:[.26,1350,4200,.12],brush:[.16,3500,1800,.058],fold:[.18,5800,2400,.12],seam:[.49,940,380,.16],land:[.23,1660,550,.2],sweep:[.84,350,3800,.18],shut:[.46,540,125,.31]};function r(o,a=0,c=1){if(!i||!s[o]||n.state!=="running")return;let[l,u,h,f]=s[o],d=n.currentTime,g=n.createGain(),x=n.createStereoPanner(),m=n.createBiquadFilter(),p=n.createBufferSource();m.type="bandpass",m.Q.value=o==="seam"?2.9:.82,m.frequency.setValueAtTime(u,d),m.frequency.exponentialRampToValueAtTime(h,d+l),x.pan.value=Math.max(-.95,Math.min(.95,a));let _=o==="sweep"?.26:o==="lift"?.073:.015;if(g.gain.setValueAtTime(1e-4,d),g.gain.linearRampToValueAtTime(f*c,d+_),g.gain.exponentialRampToValueAtTime(1e-4,d+l),p.buffer=e,p.connect(m).connect(g).connect(x).connect(t),p.start(d,Math.random()*.73,l),o==="shut"||o==="land"){let v=n.createOscillator(),y=n.createGain();v.frequency.setValueAtTime(o==="shut"?123:272,d),v.frequency.exponentialRampToValueAtTime(65,d+.123),y.gain.setValueAtTime((o==="shut"?.14:.022)*c,d),y.gain.exponentialRampToValueAtTime(1e-4,d+.22),v.connect(y).connect(x),v.start(d),v.stop(d+.23)}}return{play:r,get active(){return i},async toggle(){if(!n){n=new AudioContext,t=n.createGain(),t.connect(n.destination),e=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let o=e.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=(Math.random()*2-1)*(.78+.18*Math.sin(a*.0019)+.04*Math.sin(a*.072))}await n.resume(),i=!i,t.gain.setTargetAtTime(+i,n.currentTime,.008),i&&r("lift",-.37)}}}function HC(n,e){let t=0,i=0,s=0,r=0,o=new Float32Array(e),a=n.length/4;for(let h=0;h<a;h++){let f=n[4*h]/255,d=n[4*h+1]/255,g=n[4*h+2]/255,x=n[4*h+3]/255,m=1-x+x*(.2126*f+.7152*d+.0722*g);t+=m,i+=m*m,s+=x*(Math.max(f,d,g)-Math.min(f,d,g));let p=h%e;p&&Math.abs(m-o[p-1])>.13&&r++,h>=e&&Math.abs(m-o[p])>.13&&r++,o[p]=m}let c=Math.min(1,2.4*Math.sqrt(Math.max(0,i/a-(t/a)**2))),l=s/a,u=Math.min(1,r/a*2);return{contrast:c,chroma:l,edges:u,blank:c<=.045&&u<=.025&&l<=.16}}async function aM(n,e){let t=document.createElement("canvas"),i=[];t.width=48,t.height=60;let s=t.getContext("2d",{willReadFrequently:!0});if(!s)return[];for(let r of n){if(!e())return[];s.clearRect(0,0,48,60),s.drawImage(r,0,0,48,60),i.push(HC(s.getImageData(0,0,48,60).data,48)),i.length%20===0&&await new Promise(o=>setTimeout(o,0))}return i}function GC(n,e=Vr,t=!1){let i=(t?42e5:116e5)/n,s=1,r=Math.min(300,Math.floor(Math.sqrt(1125e4/n)));for(;s<r;){let o=Math.ceil((s+r)/2),{w:a,h:c}=Xh(o,e);a*c>i?r=o-1:s=o}return s}function cp(n){n&&typeof n=="object"&&"width"in n&&(n.width=n.height=1)}var WC=()=>new Promise(n=>setTimeout(n,0));async function cM({total:n,source:e,split:t,fit:i,settings:s,current:r,progress:o,ratio:a=Vr}){let c=ar(n,!1,t),l=new Array(n),u=globalThis.innerWidth<=760||globalThis.navigator?.deviceMemory<=4,h=GC(n,a,u),f=0,d=0,g=performance.now(),x,m=()=>!x&&r();async function p(){performance.now()-g>20&&(g=performance.now(),await WC())}async function _(){for(;m()&&d<c.length;){let y=c[d++],b=new Map;for(let T of y){let S=xa(t,T);b.has(S.ix)||b.set(S.ix,[]),b.get(S.ix).push({...S,p:T})}await Promise.all([...b].map(async([T,S])=>{let E;try{if({canvas:E}=await e.render(T,S[0].pair?h*2:h),!m())return;for(let{p:w,pair:M,right:C}of S)l[w-1]=i(E,M,C,h)}catch(w){x=w}finally{cp(E)}})),m()&&o(++f,c.length),await p()}}let v=!1;try{if(await Promise.all(Array.from({length:Math.min(u?2:4,c.length)},_)),x)throw x;if(!m())return;if(s?.vellum?.length){let y=l.slice();try{for(let b of s.vellum){if(!m())return;let T=await Xl(b,h,{split:t,total:n},s,y);try{l[b-1]=Ac(y[b-1],T,s)}finally{Object.values(T).forEach(cp)}await p()}}finally{for(let b of s.vellum)l[b-1]!==y[b-1]&&cp(y[b-1])}}return m()?(v=!0,{rows:c,images:l}):void 0}finally{e.releaseThumbs?.(),v||l.forEach(cp)}}function lM(n,e=!1){let t=Math.max(0,Math.round(n*100)),i=r=>String(r).padStart(2,"0"),s=t%100?","+i(t%100).replace(/0$/,""):"";return e&&t<6e3?Math.floor(t/100)+s+" \u0441":i(Math.floor(t/6e3))+":"+i(Math.floor(t/100)%60)+s}var lp=["1280x720","720x1280","720x720","1920x1080","1080x1920","1080x1080","3840x2160","2160x3840","2160x2160"];var uM=[12,24,25,30,60],y0=[{ratio:"16:9",width:512,height:288},{ratio:"9:16",width:288,height:512},{ratio:"1:1",width:384,height:384}];function hM(n){let[e,t]=n.split("x").map(Number);return e===t?"1:1":e>t?"16:9":"9:16"}function up(n,e,t=!1){return Math.max(1,Math.ceil(n*e*(t?2:1)-1e-7))}function fM(n){return"Sdvig_"+String(n+1).padStart(6,"0")+".png"}function _0(n,e,t=.5,i=1){let s=n[e],r=n[e+1]-s;if(!Number.isFinite(r)||r<=0)throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u043C\u043E\u043D\u0442\u0430\u0436\u0430.");let o=a=>s+r*Math.max(0,Math.min(.999999,a));return i===1?[o(t)]:Array.from({length:i},(a,c)=>o(c/(i-1)))}var ch=n=>["fan","ring","table","archive"].includes(n),gr=n=>!!n&&(ch(n.kind)||hi.includes(n.kind)),XC=n=>["cover","spine","end","back"].includes(n),qC={cover:[-.59,.68,1.04],back:[Math.PI,Math.PI-.24,.93],spine:[-1.11,1.29,1.26],end:[-2.68,1.13,1.48],spread:[-.23,.62,1.07],over:[0,.01,1.05],open:[-.51,.63,.94],close:[-.51,.63,.94],turn:[-.14,.54,1]},Qo=(n,e,t)=>n+(e-n)*t;function dM(n,e){let[t,i,s]=qC[n.kind]||[0,0,1],r=n.camera||{yaw:t,tilt:i,zoom:s,x:0,y:0},o=He(e),a=o-.5,c=n.move==="in"?1+.19*o:n.move==="out"?1+.19*(1-o):1;return{yaw:r.yaw+(n.move==="arc"?a*1.05:n.move==="swing"?.34*Math.sin(e*Math.PI):0),tilt:r.tilt+(n.move==="arc"?.1*Math.sin(e*Math.PI):0),zoom:r.zoom*n.zoom/100*c,x:r.x+(n.move==="slide"?a*.23:0),y:r.y}}function pM(n,e,t){let i=n.still?.at??t,s=n.loop?.5-.5*Math.cos(i*2*Math.PI):i,r=(n.rate??100)/100,o=s*Math.min(1,r),a=or(n.reverse?1-o:o),c=wr(n.tracks?.book,a),l=wr(n.tracks?.camera,a),u=n.still?.length??n.seconds,h=n.still?.start??e,f=h+c*u*Math.max(r,1),d=(h+s*u)*(n.bpm||0)/60,g=n.bpm?n.beat/100*Math.exp(-8*(d-Math.floor(d))):0;return{phase:a,progress:s,book:c,camera:l,seconds:u,clock:f,beat:g,age:a*u}}function YC(n,e,t,i){let{index:s,scene:r,progress:o}=Zh(e,t,i),{phase:a,progress:c,book:l,camera:u,clock:h,beat:f,seconds:d}=pM(r,t[s],o),g=wr(r.tracks?.light,a,!1)*(1+f*.19),x=wr(r.tracks?.sound,o,!1),m=e[s-1],p=r.still?{kind:r.still.kind,page:r.still.page}:m,_=e[s+1],v=r.kind,y=Math.min(.68,r.seconds*.24),b=dM(r,u),T=r.join==="morph"&&gr(p)&&gr(r),S=T?He(c/.67):He(c*d/Math.min(d*.42,1.45)),E=r.still||(m&&(T||r.join==="glide")?pM(m,t[s-1],1):null),w=r.still?r.still.pose:E?dM(m,E.camera):null;if((r.join==="glide"||T)&&w){let ie=w;for(let de of Object.keys(b)){let ee=b[de]-ie[de];b[de]=ie[de]+(de==="yaw"||de==="tilt"?Ti(ee):ee)*S}}b.zoom*=1+f*.036;let M=r.join==="fade"&&!r.loop&&!r.still?He(o*r.seconds/y):1,C=_?.join==="fade"&&!_.still&&!r.loop&&!r.still?He((1-o)*r.seconds/y):1,I={seam:+(v==="end"||v==="spine"),head:+(v==="end"),top:+(v==="back")},U=v==="open"?1-He((l-.11)/.78):v==="close"?He((l-.11)/.78):0,k=null,z=n.pages[r.page],O=z.first,Q=O,Z=null;if(v==="turn"&&n.rows.length>1){let ie=p?n.pages[p.page].number>z.number:!1,de=z.number===1?-1:z.number===n.rows.length?1:ie?-1:1;Q=n.rows[z.number-1-de][0];let ee=Math.min(.97,2.4/(r.speed/100)/d);Z=He((l-.5)/ee+.5)}if(gr(r)){let ie=T?p.kind:v,de=V=>Qo(+(ie===V),+(v===V),S),ee=n.pages[T?p.page:r.page].number,ae={sequence:n,paired:!0,level:Qo(+ch(ie),+ch(v),S),glass:0,fan:de("fan"),ring:de("ring"),spread:.59,crease:.08,pitch:.23,fanAt:Qo(ee,z.number,S),ringAt:Qo(ee,z.number,S),marks:new Map,hover:0,selected:O},H=hi.map(V=>Qo(+(V===(ch(ie)?"archive":ie)),+(V===(ch(v)?"archive":v)),S)),F=T?Qo(E?.age??0,a*d,He(c/.4)):a*d;k={t:h,age:F,branchTime:r.still?.start??t[s],clock:T?Qo(E?.clock??h,h,S):h,expanded:1,weights:H,travel:(T?Qo(E?.book??l,l,S):l)*7.8,zoom:b.zoom,panX:0,panY:0,rx:b.tilt,ry:b.yaw,desk:ae,pointed:0,page:O,anchor:0}}let fe=Lx(r.keys,u),be={...r.grade,material:wr(r.tracks?.stock,a),cover:wr(r.tracks?.binding,a),environment:wr(r.tracks?.set,a),beat:f};return{index:s,s:r,lightGain:g,volume:x,rig:fe,pose:b,view:I,phase:a,lensTime:u,clock:h,grade:be,closed:XC(v),binding:v==="open"||v==="close"?{shut:U,seam:0}:null,frame:k,opacity:Math.min(M,C),target:O,source:Q,turn:Z}}function lh(n,e){let t=Ox(n);return{times:t,duration:t.at(-1),evaluate:i=>YC(e,n,t,i)}}var uh=(n,e,t)=>t&&n>e?Math.max(0,2*e-n):n;function ZC(n,e,t,i,s=!1){let o=Math.max(1,Math.min(48e3,Math.round((n.duration*(s?2:1)-t)*48e3))),a=new AudioBuffer({sampleRate:48e3,length:o,numberOfChannels:2}),c=i&&[i.getChannelData(0),i.getChannelData(i.numberOfChannels-1)],l=[a.getChannelData(0),a.getChannelData(1)],u=t+312,h=0;for(let f=0;f<o;f+=240){let d=uh(t+f/48e3,n.duration,s),{scene:g,index:x,progress:m}=Zh(e.scenes,n.times,d),p=wr(g.tracks.sound,m,!1),_=g.kind==="turn",v=gr(g);for(let y=f;y<Math.min(o,f+240);y++){let b=uh(t+y/48e3,n.duration,s),T=b-n.times[x]-(_?.5*g.seconds-.1:0),S=e.fx&&T>=0?Math.exp(-T*(v?6:15))*Math.min(1,T*42):0;u=Math.imul(u,1664525)+1013904223>>>0;let E=u/2147483648-1;h+=.44*(E-h);let w=S*((E-h)*(_?.16:.07)+(g.kind==="close"?.12*Math.sin(T*410):0)),M=c?Math.floor(b*i.sampleRate)%i.length:0;for(let C=0;C<2;C++)l[C][y]=Math.min(1,Math.max(-1,p*(w+(c?c[C][M]*e.volume/100:0))))}}return a}async function mM(n,{size:e,sound:t,format:i="mp4",loop:s=!1},r,o,a,c,l,u,h){let{Output:f,Mp4OutputFormat:d,WebMOutputFormat:g,BufferTarget:x,CanvasSource:m,AudioBufferSource:p,canEncodeVideo:_,canEncodeAudio:v}=n;if(!lp.includes(e))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0432\u0438\u0434\u0435\u043E.");let[y,b]=e.split("x").map(Number),T=24,S=y*b>3e6?3e7:85e5,E=i==="webm",w=o.duration*(s?2:1),M=E?"vp9":"avc",C=E?"opus":"aac";if(!window.VideoEncoder||!await _(M,{width:y,height:b,bitrate:S}))throw Error("\u041A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 "+(E?"VP9":"H.264")+" \u0432 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C \u0440\u0430\u0437\u043C\u0435\u0440\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 Chrome.");if(S*w*(E?2:1)/8>6e8)throw Error("\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0440\u043E\u043B\u0438\u043A \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u044B\u0439. \u0421\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 HD.");let I=t&&(a.media.music||a.fx);if(I&&(!window.AudioEncoder||!await v(C,{numberOfChannels:2,sampleRate:48e3,bitrate:128e3})))throw Error("\u0412 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043D\u0435\u0442 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0449\u0438\u043A\u0430 "+C.toUpperCase()+". \u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u0443\u0439 \u0431\u0435\u0437 \u0437\u0432\u0443\u043A\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.");let U;if(I&&a.media.music){let fe=await fetch(c(a.media.music));if(!fe.ok)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443.");U=await new OfflineAudioContext(2,1,48e3).decodeAudioData(await fe.arrayBuffer())}h();let k=document.createElement("canvas");k.width=y,k.height=b;let z=k.getContext("2d",{alpha:E}),O=new f({format:E?new g:new d,target:new x}),Q=new m(k,{codec:M,bitrate:S,alpha:E?"keep":"discard",keyFrameInterval:2}),Z=I?new p({codec:C,bitrate:128e3}):null;O.addVideoTrack(Q,{frameRate:T}),Z&&O.addAudioTrack(Z),await O.start();try{let fe=up(w,T);for(let be=0;be<fe;be++)h(),Z&&be%T===0&&await Z.add(ZC(o,a,be/T,U,s)),await l(uh(be/T,o.duration,s),y,b,ie=>{z.globalAlpha=1,E?z.clearRect(0,0,y,b):(z.fillStyle="#000",z.fillRect(0,0,y,b)),z.globalAlpha=ie,z.drawImage(r,0,0,y,b)}),await Q.add(be/T,1/T),be%4===0&&(u({progress:Math.floor(be*100/fe)}),await new Promise(ie=>setTimeout(ie,0)));return h(),await O.finalize(),new Blob([O.target.buffer],{type:E?"video/webm":"video/mp4"})}catch(fe){try{await O.cancel()}catch{}throw fe}finally{k.width=k.height=1}}var $C=["1920x1080","2048x2048","2160x3840","3840x2160","4096x4096"],gM=[["cover",!0,0,.01,.98,0,1],["three-quarter",!0,-.59,.66,.85],["back",!0,Math.PI,Math.PI-.17,.97,0,1],["spine",!0,-1.23,1.08,1.06],["edge",!0,1.32,1.24,1.03],["binding",!0,-1.04,1.26,1.16,1],["head",!0,-2.68,1.13,1.55,1,0,1],["spread",!1,0,0,1.05],["left",!1,-.52,.68,1.01],["right",!1,.57,.86,1.01]],hp=n=>new Promise((e,t)=>n.toBlob(i=>{i?.size?e(i):t(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C PNG. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435."))},"image/png"));async function xM({size:n,format:e,alpha:t},i,s,r,o,a,c){if(!$C.includes(n))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438.");let[l,u]=n.split("x").map(Number);if(i.output(l,u,!!t),e==="png")return r(),hp(i.canvas);let h={};for(let[f,[d,g,x,m,p,_=0,v=0,y=0]]of gM.entries()){a(),i.render({open:s,spine:g,yaw:x,tilt:m,zoom:p,panX:0,panY:0,orbit:!1,photo:!0,view:{seam:_,top:v,head:y}});let b=await hp(i.canvas);h[String(f+1).padStart(2,"0")+"-"+d+".png"]=new Uint8Array(await b.arrayBuffer()),o({progress:Math.round((f+1)*99/gM.length)})}return a(),new Blob([c(h,{level:0})],{type:"application/zip"})}function JC(n,e=384*1024*1024){let t=[],i,s,r,o,a=0,c=0;function l(){if(i){if(i.end(),o)throw o;t.push({first:a,last:c,blob:new Blob(r,{type:"application/zip"})}),i=r=null}}function u(h,f){i&&s+f.length>e&&l(),i||(s=0,r=[],a=h+1,i=new n.Zip((g,x)=>{if(g){o=g;return}s+=x.byteLength,r.push(x.length>65536?new Blob([x]):x)})),c=h+1;let d=new n.ZipPassThrough(fM(h));if(i.add(d),d.push(f,!0),o)throw o}return{add:u,finish(){return l(),t}}}async function vM(n,e,t,i,s,r,o){let{fps:a=24,alpha:c,loop:l,size:u,scene:h=-1}=n;if(!uM.includes(a)||!lp.includes(u))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0447\u0430\u0441\u0442\u043E\u0442\u0443 \u0438 \u0440\u0430\u0437\u043C\u0435\u0440 PNG.");if(!Number.isInteger(h)||h<-1||h>=t.times.length-1)throw Error("\u0421\u0446\u0435\u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442.");let[f,d]=u.split("x").map(Number),g=h<0?0:t.times[h],x=h<0?t.duration:t.times[h+1]-g,m=up(x,a,l),p=document.createElement("canvas");p.width=f,p.height=d;let _=p.getContext("2d",{alpha:c}),v=JC(o);try{for(let y=0;y<m;y++){r();let b=Math.min(x-1e-6,uh(y/a,x,l));await i(g+b,f,d,S=>{_.globalAlpha=1,c?_.clearRect(0,0,f,d):(_.fillStyle="#000",_.fillRect(0,0,f,d)),_.globalAlpha=S,_.drawImage(e,0,0,f,d)});let T=await hp(p);r(),v.add(y,new Uint8Array(await T.arrayBuffer())),s({progress:Math.floor((y+1)*99/m),step:"PNG \xB7 "+(y+1)+" / "+m})}return r(),v.finish()}finally{p.width=p.height=1}}var dp=5,T0=2,fp=dp+1,S0=new bn(2,gn,dp,T0),bM=S0.attributes.position,hh=new qt(new Float64Array(bM.array.length),3),wM=[],A0=[];for(let n=0;n<S0.index.count;n+=3)wM.push(Array.from(S0.index.array.subarray(n,n+3)));for(let n=0;n<dp;n++)for(let e of[0,T0*fp])A0.push([e+n,e+n+1]);for(let n=0;n<T0*fp;n+=fp)for(let e of[0,dp])A0.push([e+n,e+n+fp]);function KC(n,e){let t=n.material.uniforms;Ka(bM,hh,null,t),hh.applyMatrix4(n.matrixWorld),ja(hh,t.cloth.value);let i=Array.from({length:hh.count},(u,h)=>new N().fromBufferAttribute(hh,h)),s=new _s().setFromPoints(i),r=new N(0,0,1).transformDirection(n.matrixWorld),o=i.map(u=>r.dot(u)),a=Math.min(...o),c=Math.max(...o);return{points:i,bounds:s,separate:u=>u.points.every(h=>r.dot(h)>c+1e-6)||u.points.every(h=>r.dot(h)<a-1e-6),spread:e,page:n.userData.page}}var M0=new Xo,jC=new N,b0=new ji;function yM(n,e){for(let[t,i]of A0){let s=n.points[t],r=n.points[i];M0.origin.copy(s),M0.direction.subVectors(r,s).normalize();for(let[o,a,c]of wM){let l=e.points[o],u=e.points[a],h=e.points[c];b0.setFromCoplanarPoints(l,u,h);let f=b0.distanceToPoint(s),d=b0.distanceToPoint(r);if(!(f*d>=0||Math.min(Math.abs(f),Math.abs(d))<1e-6)&&M0.intersectTriangle(l,u,h,!1,jC))return!0}}return!1}function QC(n){return n.flatMap((e,t)=>e.filter(i=>i.visible).map(i=>KC(i,t)))}function eR(n,e=24){let t=[];n.sort((i,s)=>i.bounds.min.x-s.bounds.min.x);for(let i=0;i<n.length;i++){let s=n[i];for(let r=i+1;r<n.length;r++){let o=n[r];if(o.bounds.min.x>s.bounds.max.x)break;if(!(s.spread===o.spread||!s.bounds.intersectsBox(o.bounds)||s.separate(o)||o.separate(s))&&(yM(s,o)||yM(o,s))&&(t.push(s.page<o.page?[s.page,o.page]:[o.page,s.page]),t.length>=e))return t}}return t}function _M(n,e){let t=63,i=0;for(let s of n){let r=tR.set(s.x,s.y,s.z,1).applyMatrix4(e),o=r.w*1.001,a=(r.x<-o?1:0)|(r.x>o?2:0)|(r.y<-o?4:0)|(r.y>o?8:0)|(r.z<-r.w?16:0)|(r.z>r.w?32:0);if(t&=a,i|=a,i&&!t)return"crop"}return t?"out":i?"crop":null}var tR=new Yt,fh=new N,w0=new At,MM=new At;function*nR(n){let{position:e}=n.geometry.attributes;if(n.userData.grid){let[t,i]=n.userData.grid;for(let s=0;s<=t;s++)yield fh.fromBufferAttribute(e,s),yield fh.fromBufferAttribute(e,i*(t+1)+s);for(let s=1;s<i;s++)yield fh.fromBufferAttribute(e,s*(t+1)),yield fh.fromBufferAttribute(e,s*(t+1)+t)}else{let t=Math.max(1,Math.floor(e.count/2e3));for(let i=0;i<e.count;i+=t)yield fh.fromBufferAttribute(e,i)}}function SM({camera:n,prints:e,roots:t,cover:i}){let s=new Set,r=new Set,o=(c,l)=>{c==="crop"?s.add(l):c==="out"&&r.add(l)};n.updateMatrixWorld(!0),w0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let a=[];if(e){let c=QC(e);for(let l of c)o(_M(l.points,w0),l.page);a=eR(c)}else for(let c of t)c?.visible&&c.traverseVisible(l=>{if(!l.isMesh||!l.geometry?.attributes.position||!l.material?.visible||l.material.side===fi||l.name==="\u041F\u0435\u0447\u0430\u0442\u044C"&&!i)return;let u=l.material.map?.userData?.page;!u&&!l.userData.grid&&!l.userData.cover||!u&&l.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439"||(MM.multiplyMatrices(w0,l.matrixWorld),o(_M(nR(l),MM),u||"\u0431\u043B\u043E\u043A"))});return{crop:[...s],out:[...r].filter(c=>!s.has(c)),collisions:a}}function iR(n,e){let t=document.createElement("canvas");t.width=n.width,t.height=n.height;let i=t.getContext("2d",{alpha:!1});i.globalAlpha=e,i.drawImage(n,0,0);let s=t.toDataURL("image/webp",.94);return t.width=t.height=1,s}async function E0(n,e,t,i,s,r){let{index:o=0,at:a=.5,samples:c=1,size:l,format:u,scene:h=-1}=n,f=u==="inspect",d=t?t.times.length-1:0,g=f?y0:y0.filter(T=>T.ratio===hM(l));if(!g.length||!Number.isFinite(a)||!Number.isInteger(o)||o<0||o>=Math.max(1,d))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438.");let x=t?f&&[1,5,11].includes(c)?c:3:1,m=h<0?0:h,p=t?_0(t.times,o,a)[0]:0,_=[];if(f&&_.push({index:o,t:p,preview:!0}),x>1)for(let T=m;T<(h<0?d:h+1);T++)for(let S of _0(t.times,T,a,x))(!f||Math.abs(S-p)>1e-6)&&_.push({index:T,t:S,preview:!1});let v=[],y=[],b=0;for(let{index:T,t:S,preview:E}of _){r();for(let{ratio:w,width:M,height:C}of g){let I={index:T,t:S,at:t?(S-t.times[T])/(t.times[T+1]-t.times[T]):0,ratio:w};await i(S,M,C,U=>{E&&y.push({...I,url:iR(e.canvas,U)});let k=SM(e.capture());(k.crop.length||k.out.length||k.collisions.length)&&v.push({...I,...k})},!E)}b++,s({progress:Math.floor(b*99/_.length),step:"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \xB7 "+b+" / "+_.length}),b%2===0&&await new Promise(w=>setTimeout(w,0))}return{frames:y,issues:v,samples:b*g.length}}var rc=new N,vo=new kn,C0=new N,sR=new At,TM=()=>new Promise(n=>setTimeout(n,0)),rR=new N(1,1,1);function AM(n){let e=[],t=[],i=[],s=[],r=new kn;function o(c,l,u,h){e.push(c),t.push(l.x,l.y,l.z);let f=r.dot(u)<0?-1:1;r.set(f*u.x,f*u.y,f*u.z,f*u.w),i.push(r.x,r.y,r.z,r.w),s.push(h.x,h.y,h.z)}function a(c,l=!1){n.position.fromArray(t),n.quaternion.fromArray(i),n.scale.fromArray(s);for(let[u,h,f]of[["position",t,3],["quaternion",i,4],["scale",s,3]]){if(!h.some((x,m)=>Math.abs(x-h[m%f])>1e-6)&&!(l&&u==="position"))continue;let g=f===4?so:oo;c.push(new g(n.uuid+"."+u,e,h))}}return{node:n,sample:o,addTracks:a}}function oR(n,e,t){let i=n.geometry,s=i.attributes.position,r=[],o=[],a=[],c=[],l=e.material.uniforms?.ink,u=i.sourceIndices,h=-1;function f(g){let x=e.geometry.attributes.position;if(!l&&h===x.version)return;h=x.version;let m=s.clone();if(l){let v=e.material.uniforms;Ka(t.attributes.position,m,null,v),v.cloth.value.x>.001&&(m.applyMatrix4(e.matrixWorld),ja(m,v.cloth.value),m.applyMatrix4(sR.copy(e.matrixWorld).invert()))}else if(u)u.forEach((v,y)=>m.copyAt(y,x,v));else if(x.count===m.count)m.copyArray(x.array);else return;let p=(v,y)=>v.array.some((b,T)=>Math.abs(b-y.array[T])>1e-5);if(r.push(g),!p(m,s)){o.push(-1);return}if(c.length&&!p(m,c.at(-1))){o.push(c.length-1);return}let _=new An;_.setIndex(i.index),_.setAttribute("position",m),_.computeVertexNormals(),o.push(c.length),c.push(m),a.push(_.attributes.normal),_.dispose()}function d(g){if(!c.length)return;i.morphAttributes.position=c,i.morphAttributes.normal=a,n.updateMorphTargets();let x=o.flatMap(m=>c.map((p,_)=>+(_===m)));g.push(new io(n.uuid+".morphTargetInfluences",r,x))}return{record:f,finish:d}}function aR(n,e,t){let i=n.material.uniforms?.ink,s=new _n;s.name=n.name||"\u0414\u0435\u0442\u0430\u043B\u044C";let r=AM(s),o=[];for(let a of i?[!1,!0]:[!1]){let c=Jd(n,e,a,!0,t);if(!c)return;s.add(c),(i||n.userData.grid||n.name==="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442"||n.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"||n.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432")&&o.push(oR(c,n,t))}return{node:s,keys:r,bends:o,object:n,active:!1}}function cR(n,e,t,i,s){let{object:r,keys:o,bends:a}=n;r.matrixWorld.decompose(rc,vo,C0),vo.normalize();let c=Math.max(0,e-s*.001);if(t){if(!n.active&&e>0&&(n.seen||o.sample(0,rc,vo,R0),o.sample(c,rc,vo,R0)),o.sample(e,rc,vo,C0),i||!n.active)for(let l of a)l.record(e);n.seen=!0}else n.active&&(o.sample(c,rc,vo,C0),o.sample(e,rc,vo,R0));n.active=t}var R0=new N;function lR(n,e,t,i,s,r){let o=rc.subVectors(e.position,t),a=o.length()/e.zoom;o.multiplyScalar(1/e.zoom).add(t);let c=e.view;if(c?.enabled){let l=a*2*Math.tan(e.fov*Math.PI/360);o.add(new N(c.offsetX/c.fullWidth*l*e.aspect,-c.offsetY/c.fullHeight*l,0).applyQuaternion(e.quaternion))}o.applyQuaternion(s).multiplyScalar(i),vo.multiplyQuaternions(s,e.quaternion).normalize(),n.sample(r,o,vo,rR)}async function EM({scene:n=0,ratio:e="16:9"},t,i,s,r,o,a){if(!Number.isInteger(n)||n<0||n>=i.times.length-1)throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u0434\u043B\u044F 3D-\u043C\u043E\u0434\u0435\u043B\u0438.");let[c,l]=e==="9:16"?[216,384]:e==="1:1"?[288,288]:[384,216],u=i.times[n],h=i.times[n+1]-u,f="Sdvig \xB7 "+(n+1),d=new cs,g=new _n,x=new ti(25,c/l,.001,100);g.name=f,g.rotation.x=-Math.PI*.5,x.name="StudioCamera",d.add(g,x);let m=AM(x),p=[],_=new Map,v=Math.ceil(h*16),y=new Ei(2,gn,Jo,12,8,1),b=new Map,T=1536;try{for(let w=0;w<=v;w++){o();let M=h*w/v;await s(u+Math.min(M,h-1e-5),c,l,()=>{let{roots:C,mmPerUnit:I,camera:U,focusPoint:k,settings:z,prints:O}=t.capture(a);O&&(T=768);let Q=I*.001;g.scale.setScalar(Q),lR(m,U,k,Q,g.quaternion,M);let Z=new Set,fe=O?8:16,be=w===0||Math.floor(w*fe/v)!==Math.floor((w-1)*fe/v);for(let ie of C)ie.traverseVisible(de=>{if(!de.isMesh||de.isInstancedMesh||!de.geometry||!de.material.visible||de.name==="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438")return;let ee=de.material.uniforms?.ink;if(de.material.isShaderMaterial&&!ee&&de.name!=="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442")return;let ae=de.uuid+"-"+(de.material.map?.uuid||""),H=_.get(ae);if(!H){let F;if(ee){let V=de.material.uniforms.joinSide.value||1,$=z.design.build.corner*.0032;b.has(V)||b.set(V,$?jd(y,V,$,gn):y),F=b.get(V)}if(H=aR(de,z,F),!H)return;_.set(ae,H),g.add(H.node)}Z.add(H)});for(let ie of _.values())cR(ie,M,Z.has(ie),be,h/v)},!0),w%3===0&&(r({progress:Math.floor(78*w/v),step:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \xB7 "+(w+1)+" / "+(v+1)}),await TM())}if(o(),!_.size)throw Error("\u0421\u0446\u0435\u043D\u0430 \u043D\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0435\u0439.");m.addTracks(p,!0);for(let{keys:w,bends:M}of _.values()){w.addTracks(p);for(let C of M)C.finish(p)}d.updateMatrixWorld(!0),r({progress:82,step:"\u0423\u043F\u0430\u043A\u043E\u0432\u043A\u0430 GLB"}),await TM(),o();let S=new zu(f,h,p),E=await new uo().parseAsync(d,{binary:!0,animations:[S],maxTextureSize:T});if(o(),!E.byteLength)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u043F\u0430\u043A\u043E\u0432\u0430\u0442\u044C GLB.");return new Blob([E],{type:"model/gltf-binary"})}finally{g.traverse(S=>{S.isMesh&&(S.material.map?.userData.poseOnly&&S.material.map.dispose(),S.geometry.dispose(),S.material.dispose())});for(let S of new Set([y,...b.values()]))S.dispose();d.clear()}}var dh=(...n)=>Uint8Array.of(...n),I0=n=>[n&255,n>>>8&255],CM=n=>new TextEncoder().encode(n);function uR(n){let e=n.length/4,t=new Uint32Array(32768),i=new Uint8Array(32768),s=[new Uint32Array(32768),new Uint32Array(32768),new Uint32Array(32768)],r=new Uint16Array(e),o=[];for(let h=0;h<e;h++){let f=4*h,d=n[f]>>3<<10|n[f+1]>>3<<5|n[f+2]>>3;t[d]++||o.push(d);for(let g=0;g<3;g++)s[g][d]+=n[f+g];r[h]=d}let a=h=>{let f=0,d=[31,31,31],g=[0,0,0];for(let p of h){f+=t[p];for(let _=0;_<3;_++){let v=p>>_*5&31;v<d[_]&&(d[_]=v),v>g[_]&&(g[_]=v)}}let x=g.map((p,_)=>(p-d[_])*[.8,1.1,1][_]),m=Math.max(...x);return{values:h,count:f,shift:x.indexOf(m)*5,score:m*Math.sqrt(f)}},c=[a(o)];for(;c.length<256;){let h=0;for(let _=1;_<c.length;_++)c[_].score>c[h].score&&(h=_);let{values:f,count:d,shift:g,score:x}=c[h];if(!x)break;f.sort((_,v)=>(_>>g&31)-(v>>g&31));let m=0,p=0;for(;p<f.length-1&&m<d*.5;)m+=t[f[p++]];c[h]=a(f.slice(0,p)),c.push(a(f.slice(p)))}let l=new Uint8Array(768);for(let h=0;h<c.length;h++){let{values:f,count:d}=c[h];for(let g of f)i[g]=h;for(let g=0;g<3;g++)l[h*3+g]=Math.round(f.reduce((x,m)=>x+s[g][m],0)/d)}let u=new Uint8Array(e);for(let h=0;h<e;h++)u[h]=i[r[h]];return{palette:l,pixels:u}}function hR(n){let e=[],t=9,i=0,s=0,r=258,o=h=>{for(i|=h<<s,s+=t;s>=8;)e.push(i&255),i>>>=8,s-=8};o(256);let a=new Map,c=n[0];for(let h=1;h<n.length;h++){let f=n[h],d=c<<8|f,g=a.get(d);if(g!==void 0){c=g;continue}o(c),r<4096?(a.set(d,r++),r>1<<t&&t<12&&t++):(o(256),a.clear(),r=258,t=9),c=f}o(c),r===1<<t&&t<12&&t++,o(257),s&&e.push(i&255);let l=new Uint8Array(e.length+Math.ceil(e.length/255)+1),u=0;for(let h=0;h<e.length;h+=255){let f=Math.min(255,e.length-h);l[u++]=f,l.set(e.slice(h,h+f),u),u+=f}return l}function fR(n,e){let t=[...I0(n),...I0(e)],i=[CM("GIF89a"),dh(...t,112,0,0,33,255,11),CM("NETSCAPE2.0"),dh(3,1,0,0,0)],s=0;return{add(r,o){let{palette:a,pixels:c}=uR(r),l=hR(c);if(i.push(dh(33,249,4,4,...I0(o),0,0,44,0,0,0,0,...t,135),a,dh(8),l),s+=l.byteLength+800,s>235e6)throw Error("GIF \u0431\u043E\u043B\u044C\u0448\u0435 235 \u041C\u0411. \u0423\u043C\u0435\u043D\u044C\u0448\u0438 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0441\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437.")},finish(){return new Blob([...i,dh(59)],{type:"image/gif"})}}}async function RM({size:n,loop:e},t,i,s,r,o){if(!["480x270","640x360","360x640","480x480"].includes(n))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440 GIF.");let[a,c]=n.split("x").map(Number),l=12,u=document.createElement("canvas");u.width=a,u.height=c;let h=u.getContext("2d",{alpha:!1,willReadFrequently:!0}),f=i.duration*(e?2:1),d=Math.ceil(f*l);if(d>1440)throw Error("\u0414\u043B\u044F GIF \u0441\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0434\u043E \u0434\u0432\u0443\u0445 \u043C\u0438\u043D\u0443\u0442 \u0441 \u0443\u0447\u0451\u0442\u043E\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u0430.");let g=fR(a,c);try{for(let x=0;x<d;x++){o();let m=x/l;await s(m>i.duration?f-m:m,a,c,p=>{h.globalAlpha=1,h.fillStyle="#000",h.fillRect(0,0,a,c),h.globalAlpha=p,h.drawImage(t,0,0,a,c)}),g.add(h.getImageData(0,0,a,c).data,Math.round((x+1)*100/l)-Math.round(x*100/l)),x%3===0&&(r({progress:Math.floor(x*100/d)}),await new Promise(p=>setTimeout(p,0)))}return o(),g.finish()}finally{u.width=u.height=1}}var Tl=Vr,Di=new Map,Vs=0,X=n=>document.getElementById(n),Si=n=>Array.from(document.querySelectorAll(n)),Dt=(n,e)=>X(n).onclick=e,dR={sun:"M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",crease:"M2 5l10 4 10-4v12l-10 4-10-4ZM12 3v2m0 4v2m0 3v2m0 3v2",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8c2 2 2 6 0 8M19 5a10 10 0 0 1 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",scatter:"M5 8 2 5l4-3 4 5ZM15 9l2-6 5 2-2 6ZM3 15l6-3 3 6-6 3ZM14 15l6-1 1 7-6 1Z",archive:"M2 4h5v7H2ZM10 4h4v7h-4ZM17 4h5v7h-5ZM2 14h5v6H2ZM10 14h4v6h-4ZM17 14h5v6h-5Z",tunnel:"M22 12a10 10 0 1 1-10-10 8 8 0 1 1-8 8 6 6 0 1 1 6 6 4 4 0 1 1 4-4",wave:"M2 9c6-14 14 14 20 0M2 14c6-14 14 14 20 0M2 19c6-14 14 14 20 0",fan:"M10 3h7v17h-7zM10 18 5 5l-3 2 6 13M17 7l4 2-3 11",overhead:"M3 4h18v16H3ZM12 4v16M6 8h3m6 0h3M6 11h3m6 0h3",link:"M10 13a5 5 0 0 0 7 .1l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 11a5 5 0 0 0-7-.1L3.9 14A5 5 0 0 0 11 21.1l1.8-1.8",page:"M5 3h10l4 4v14H5ZM14 3v5h5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",spine:"M6 3h12l2 2v14l-2 2H6l-2-2V5l2-2ZM9 3v18M3 7h3m-3 5h3m-3 5h3",box:"M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 10L2.5 7M12 12l9.5-5M12 12v10M7 4.6l9.5 5",read:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",orbit:"M18 9a7 7 0 1 0 1 6M3 12c-5 6 1 9 11 4s11-12 4-10M17 6l3-2m-3 2 3 2",camera:"M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0",upload:"M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 15V3m-5 5 5-5 5 5",hand:"M8 12V5a1.6 1.6 0 1 1 3.2 0v6-8a1.6 1.6 0 1 1 3.2 0v8-6a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7c0 8-10 10-14.3 4.5L2.4 14a1.8 1.8 0 1 1 2.8-2.3L8 14Z",help:"M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",left:"M21 12H3m8-8-8 8 8 8",right:"M3 12h18m-8-8 8 8-8 8",play:"M6 4v16l14-8Z",pause:"M8 5v14m8-14v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",x:"M5 5l14 14M19 5 5 19",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",eye:"M2 12c5-10 15-10 20 0-5 10-15 10-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};function Rh(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+dR[n]+'"/></svg>'}Si("[data-i]").forEach(n=>{n.insertAdjacentHTML("afterbegin",Rh(n.dataset.i)),n.title&&n.setAttribute("aria-label",n.title)});var mp=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=t,document.head.append(i)});async function pR(){let n=await fetch("viewer/book.bin");if(!n.ok)throw new Error("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043A\u043D\u0438\u0433\u0438");let e=await n.blob();if(new Uint8Array(await e.slice(0,1).arrayBuffer())[0]===123)return JSON.parse(await e.text());if("DecompressionStream"in window)try{return await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json()}catch{console.info("gzip fallback")}return await mp("viewer/zip.js"),JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await e.arrayBuffer()))))}var Ge,er=1,Tp=()=>{},ri=(n,e,t)=>Math.min(t,Math.max(e,n)),yh=(n,e,t)=>n+(e-n)*t,mR=()=>innerWidth<680&&innerHeight>innerWidth,$e=null,Mt="studio",Ht=1,Mh=null,Sn=!1,Xt=1,ct=1,wo=mR(),Gt=1,oi=0,ai=0,si=.31,ci=.54,Tt=!0,ps=!1,bh=!1,gp=0,Ft=null,oa="RB",_o=!0,Hs=0,on=!1,IM,PM,wh=new Map,Bn=new Map,bl=n=>wh.get(n)||{amount:0,upper:!1},Mn=()=>Mt==="studio"||Mt==="orbit"||Mt==="spine",xp=()=>Mt==="read"&&wo,rn=n=>Uo(Sn,n),xn=n=>Sr(Sn,n),Xn=n=>n>=1&&n<=Xt,Cs=n=>Xn(n)?xp()?[n]:[xn(rn(n)),xn(rn(n)+1)]:[],N0={back:{yaw:Math.PI,tilt:Math.PI-.21,seam:0,top:1,zoom:.96},head:{head:1,yaw:-2.68,tilt:1.13,seam:1,top:0,zoom:1.55},case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}},tr=!1,Gs=!1,aa="spread",xh=null,Yi=()=>Mt==="orbit"&&(aa==="case"||aa==="seam");function fc(n){_o=!!n,xh=n?{yaw:si,tilt:ci,ms:0}:null,X("circle").classList.toggle("on",_o),X("circle").setAttribute("aria-pressed",String(_o)),X("circle").title=_o?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442"}function ua(n,e=!1){let t=Yi(),i=Zn?.binding||{shut:+t,seam:t?vr.seam:0,panX:oi,panY:ai,yaw:si,tilt:ci,zoom:Gt};aa=n,fc(!1),Zn=null,Gs=!1,Nl();let s={spread:{yaw:-.32,tilt:.62,zoom:1.08},reverse:{yaw:-2.97,tilt:2.82,zoom:1.06},case:{yaw:-.61,tilt:.67,zoom:1.03,seam:0,top:0},seam:{...N0.seam,zoom:1.76}}[n],r={...s,panX:0,panY:0};if(xc("[data-flight]","flight",n),e&&!yr&&i.shut!==+Yi()){let o={...r,shut:+Yi(),seam:s.seam||0};Zn={ms:0,duration:1080+580*(i.seam+o.seam),from:i,to:o,binding:i}}else e&&!yr?Zn={ms:0,duration:660,from:{...vr,panX:oi,panY:ai,yaw:r.yaw-Ti(r.yaw-si),tilt:r.tilt-Ti(r.tilt-ci),zoom:Gt},to:r}:(Yi()&&(vr={...s}),{yaw:si,tilt:ci,panX:oi,panY:ai,zoom:Gt}=r,X("zoom").textContent=Math.round(100*Gt)+"%");Tt=!0}var yr=matchMedia("(prefers-reduced-motion: reduce)").matches,ft=qx(yr),K=jx(yr),$n=oM(),ne=null,Os=null,ta=null,yl=0,ca=null,Es=[0,0,0],dc={rx:0,ry:0,panX:0,panY:0,zoom:1},vn={...dc},na=null,Ws=null,oc=0;function Ih(n){Ws={from:{...vn},to:n,ms:0},OM(yr?380:0)}function OM(n){if(!Ws)return;let{from:e,to:t}=Ws,i=He((Ws.ms+=n)/380);for(let s in vn)vn[s]=yh(e[s],t[s],i);i===1&&(Ws=null),X("zoom").textContent=Math.round(100*vn.zoom)+"%",Tt=!0}var In=ft.tick(0),ss=null,Zi=null,Al=null,Sh=0,yo=null;function Il(){Sh&&(Tt=!0),yo=null,Sh=0}var ms=()=>!!Zi||ft.active,zr=()=>ms()||ft.finale;function Ap(){Ws=null,Object.assign(vn,dc),X("zoom").textContent="100%",Tt=!0}function gR(){if(!K.active||!K.close||Ws)return;let n=K.sequence.pages[K.close].side;tM(vn,innerWidth,innerHeight,n,n?K.crease:0,K.browsing,document.body.classList.contains("clean"))}function BM(n,e=innerWidth/2,t=innerHeight/2){Ws=null;let i=ri(n,.42,7),s=i/vn.zoom;vn.panX=vn.panX*s+(e-innerWidth/2)*(1-s),vn.panY=vn.panY*s+(t-innerHeight/2)*(1-s),vn.zoom=i,X("zoom").textContent=Math.round(100*i)+"%",Tt=!0}function Dr(){let n=ms(),e=ft.goal==="closed";document.body.classList.toggle("performing",n),document.body.classList.toggle("ending",e),X("formations").hidden=!n,X("showplay").hidden=!n||K.active||!!ca,Pl(),X("motion").disabled=!!Zi||ft.goal!=="out",Zi?X("motion").textContent=(ss?.count||0)+" / "+(ss?.length||ar(Xt,!1,Sn).length):X("motion").innerHTML=Rh(ft.moving?"pause":"play")+(ft.moving?"\u041F\u0430\u0443\u0437\u0430":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C");let t=Zi||(K.active?K.layout:ft.target),i=t==="glass"?"table":t;X("spatial").value=vp.matches||Object.hasOwn(sr,i)?i:"",xc("[data-form]","form",i),n||(X("zoom").textContent=Math.round(100*Gt)+"%"),X("stage").style.opacity=In.dark?String(1-In.dark):"",Tt=!0}function F0(n=!1){Al=null,Il(),ne&&mc(),na=Ws=null,pc(),K.reset(),Os=null,yl=0,ta=null,ca=null,Dl(!1),Zi=null,ft.reset(),In=ft.tick(0),n&&(ss=null,$e?.unmount()),Dr()}function Ph(){if(ss)return ss.ready;let n=ss={count:0,length:ar(Xt,!1,Sn).length};return n.ready=cM({total:Xt,source:Mh,split:Sn,fit:_p,ratio:Tl,settings:Ge.settings,current:()=>ss===n,progress:(e,t)=>{n.count=e,Zi&&(X("motion").textContent=e+" / "+t),ne?.loading&&(X("time40").textContent=e+" / "+t)}}).then(e=>!e||ss!==n?!1:(n.sequence=Rc(e.rows),Ge.preview&&(n.proofs=e.images),$e.mount(e.rows,e.images,Array.from({length:Xt+1},(t,i)=>Kx(i,Xt,Sn)),t=>Di.get(t)),!0)).catch(e=>(ss===n&&(ss=null,console.warn("\u0420\u0430\u0437\u043B\u0451\u0442",e)),!1)),n.ready}function z0(n=!1){return!$e||!Mn()||on||Ft||Ui.active()?!1:(ps&&Lr.resume(),_r(!1),J0(),Ys("tweak"),Ys("help"),Mt!=="orbit"&&Fh("orbit"),Up(),fc(!1),Yi()&&ua("spread",n),Mo(""),Gs=!1,Nl(),!0)}async function kr(n=ft.target,e=null){if(ne||K.active&&n===K.layout||!K.active&&!Zi&&ft.goal==="out"&&n===ft.target||(pc(),!z0(!0)))return;Al=null,Il();let t=ia();K.leave(),Os=null,ca=na=null,Zi=n,ft.active?Ih(e?.view||dc):Ap(),Dr();let i=await Ph();Zi!==n||Mt!=="orbit"||(Zi=null,i?(K.sequence=ss.sequence,Kl(n)?(K.enter(n,t,Xt),Ll(K.selected),Mo(Kh(n)?"\u0422\u044F\u043D\u0438 \u0432\u0431\u043E\u043A \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 \u0432\u0432\u0435\u0440\u0445 \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \xB7 F \u2014 \u0441\u0433\u0438\u0431":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u043B\u044E\u0431\u0443\u044E \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \xB7 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F \u2014 \u0441\u0433\u0438\u0431"),ft.show("archive")):(ft.show(n,e),Mo((n==="wave"?"\u0422\u044F\u043D\u0438 \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u043B\u043D\u044B":n==="tunnel"?"\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445 \u0438\u043B\u0438 \u0432\u043D\u0438\u0437":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u0444\u043E\u043D \u0434\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F")+" \xB7 \u043A\u043B\u0438\u043A \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442")),Zn?.binding?Zn.release=!0:$n.play("sweep",-.18)):$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u0440\u0430\u0437\u043B\u0451\u0442."),In=ft.tick(0),Dr(),Vn(!0))}function So(n=!1,e=!1){ne||!zr()&&!n||(pc(),z0()&&(Il(),Al=null,K.active&&(K.selected===Eo(ct)&&(ca={...K,marks:new Map([...K.marks].map(([t,i])=>[t,{...i}]))}),K.leave(),Os=null,na=null),(vn.zoom!==1||vn.panX||vn.panY||Ws)&&Ih({...dc,rx:vn.rx,ry:vn.ry}),Zi=null,ft.gather(n,e),ft.active||(ca=null,K.reset()),$n.play(ft.active?"sweep":"seam",.24),In=ft.tick(0),Dr(),Vn(!0)))}function Ep(n=!1,e=!1){K.active||K.selected&&ft.goal==="out"&&!Zi?Rp(n,e):So(n,e)}function k0(){Ep(ft.goal!=="closed")}function xR(){Zi||ft.goal==="out"?Ep():kr()}function O0(n){let e=hi.indexOf(Zi||ft.target);kr(hi[(e+n+hi.length)%hi.length])}function vR(n){if(OM(n),gR(),Zn?.binding)return;if(yo&&ft.goal==="out"&&!K.active&&!qi&&In.expanded===1&&(yo.ms+=n,yo.ms>=42)){yo.ms=0;let s=Eo($e.leafAt(yo.x,yo.y)?.page||0);Sh!==s&&(Sh=s,Tt=!0),wi.style.cursor=s?"pointer":"grab"}if(K.step(n)&&(Tt=!0),qi?.seeking||K.active&&In.expanded===1&&In.weights[0]===1||!ft.running)return;let e=ft.active,t=ft.finale,i=In.shut;In=ft.tick(n),!ft.active&&e&&(ca=null,K.reset()),i<.96&&In.shut>=.96&&$n.play("shut"),X("stage").style.opacity=In.dark?String(1-In.dark):"",(e!==ft.active||t!==ft.finale)&&Dr(),Tt=!0}function LM(n){if(vh()){if(ft.goal==="closed"){So();return}xr(n)}}function vh(){return!ne&&!Oi&&X("thumbs").hidden&&!X("linkSheet").open&&!document.hidden}Dt("scatter",()=>kr());Dt("gather",()=>Ep());Dt("backForm",()=>O0(-1));Dt("nextForm",()=>O0(1));Dt("curtain",k0);Dt("motion",()=>{ps&&Lr.resume(),ft.pause(),Dr()});var B0;addEventListener("pointermove",n=>{B0={x:(n.clientX/innerWidth-.5)*15.96,y:(.5-n.clientY/innerHeight)*15.96}});document.addEventListener("pointerleave",()=>B0=null);var vp=matchMedia("(max-width: 620px)");function VM(){let n=X("spatial");if(n.length=1,X("formations").classList.toggle("compact",vp.matches),vp.matches)for(let e of Si("[data-form]"))n.add(new Option(e.textContent.trim(),e.dataset.form));for(let[e,t]of Object.entries(sr))n.add(new Option(t,e))}VM();vp.addEventListener("change",()=>{VM(),Dr()});X("spatial").onchange=n=>kr(n.target.value);Si("[data-form]").forEach(n=>n.onclick=()=>kr(n.dataset.form));var Eo=n=>K.sequence?.pages[n]?.first??n,ia=()=>K.selected&&(K.active||ft.goal==="out"&&!ne)?K.selected:ct,Cp=()=>K.active&&In.expanded===1&&In.weights[0]===1&&K.level>.96;function pc(){oc&&oc===Hs&&(Hs++,on=!1),oc=0}function Pl(){let n=K.active,e=K.selected;if(document.body.classList.toggle("atDesk",n),document.body.classList.toggle("browsing",K.browsing),document.body.classList.toggle("glassDesk",n&&K.lit),X("shapeTune").hidden=X("browseScrub").hidden=!K.browsing,X("deskbar").hidden=!n,!n)return;let{number:t,label:i,side:s}=K.sequence.pages[e];if(K.browsing){let a=K.layout==="ring";X("shapeTune").querySelector("span").textContent=a?"\u041D\u0430\u043A\u043B\u043E\u043D":"\u0420\u0430\u0437\u043C\u0430\u0445",qs("shapeAmount",Math.round((a?K.incline:K.aperture)*100)),X("browseScrub").max=K.count,qs("browseScrub",t),X("browseScrub").disabled=K.count===1,X("browseScrub").setAttribute("aria-valuetext",i+" \xB7 "+t+" \u0438\u0437 "+K.count)}X("tidy").title=K.browsing?"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u043A\u0443\u0440\u0441 \u0438 \u0441\u0433\u0438\u0431":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0430",X("lightBox").classList.toggle("on",K.lit),X("lightBox").setAttribute("aria-pressed",String(K.lit)),X("examine").textContent=(K.close?"\u2212 ":"+ ")+i,X("examine").title=(K.close?"\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C ":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C ")+(s?"\u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 ":"\u043B\u0438\u0441\u0442 ")+i,X("leafPrev").disabled=K.count<2||t<=1&&K.layout!=="ring",X("leafNext").disabled=K.count<2||t>=K.count&&K.layout!=="ring";let r=X("turnLeaf"),o=!!s&&K.folded;r.disabled=!s,r.title=s?o?"\u0420\u0430\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u0421\u043E\u0433\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u043B\u0438\u0441\u0442 \u0431\u0435\u0437 \u0441\u0433\u0438\u0431\u0430",r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o)),X("toSpread").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043A\u043D\u0438\u0433\u0435 \xB7 "+i;for(let a of["turnLeaf","leafPrev","leafNext","examine","toSpread","tidy"])X(a).setAttribute("aria-label",X(a).title);Tt=!0}var DM;function Ll(n){!Xn(n)||!K.active||(n=Eo(n),n!==K.selected&&pc(),K.select(n),Pl(),Vn(!0),clearTimeout(DM),K.browsing?DM=setTimeout(()=>{K.active&&K.selected===n&&!on&&UM(n)},85):UM(n))}function UM(n){let e=i=>K.sequence.rows[K.sequence.pages[i].number-1],t=new Set([1,...e(n),...Cs(ct),...Cs(Nr(1)),...Cs(Nr(-1))]);for(let[i,s]of K.marks)if(s.focus>.012)for(let r of e(i))t.add(r);for(let i of Bn.keys())t.has(i)||hc(i);Promise.all(e(n).map(i=>Rs(i))).then(()=>{Tt=!0}).catch(()=>{K.active&&K.selected===n&&$i("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430")})}function Pr(n=K.selected){if(!K.active)return;Mo(""),n=Eo(n),pc();let e=K.close===n;if(e&&Al){let t=Al;kr(t.key,t);return}!e&&n!==K.selected&&Ll(n),K.close||(na={...vn}),K.close=e?0:n,K.held=K.hover=0,Ih(e&&na?na:dc),e&&(na=null),Pl(),$n.play(e?"land":"lift")}function HM(){!K.active||!K.sequence.pages[K.selected].side||(pc(),K.flip(),Pl(),Vn(!0),$n.play("fold",.22))}async function Rp(n=!1,e=!1){if(!K.selected||on||ft.goal!=="out")return;if(ia()<er)return Yn({mode:"spine",page:er,focus:"case",look:Ht});let t=ia(),i=oc=++Hs;on=!0,ra++;try{let s=new Set(Cs(t).filter(Xn)),r=rn(t);for(let o of[r,r+1])if(bl(xn(o)).amount)for(let a of[1,2])s.add(xn(o+(o===r?-a:a)));if(await Promise.all([...s].map(Rs)),i!==Hs||ia()!==t||ft.goal!=="out")return;(t!==ct||Math.cos(ci)<0)&&ua("spread"),ct=t,oc=0,on=!1,Uh(),So(n,e)}catch{i===Hs&&$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{oc===i&&(oc=0),i===Hs&&(on=!1)}}function GM(n,e){if(!Cp()||K.close||on||Ws)return null;let t=$e.leafAt(n,e);if(!t)return null;if(K.browsing)return XM(n,e,t.page);Ll(t.page);let i=Eo(t.page),s=K.leaf(i);return K.held=i,$n.play("lift",n/innerWidth*2-1),{x:n,y:e,p:i,ox:s.x,oy:s.y,scale:t.scale*innerHeight*vn.zoom/15.96,cx:t.x,cy:t.y}}function WM(n,e,t){if(n.browse){yR(n,e,t);return}let i=K.leaf(n.p),s=ri(e-n.x,12-n.cx,innerWidth-12-n.cx),r=ri(t-n.y,12-n.cy,innerHeight-12-n.cy);i.dx=n.ox+s/n.scale,i.dy=n.oy-r/n.scale,Tt=!0}function Th(){K.held&&$n.play("land",0,.52),Os=null,K.preview=null,K.held=K.scrubbing=0,Tt=!0}function XM(n,e,t=0){return K.hover=0,t=Eo(t),{browse:!0,x:n,y:e,p:t||K.selected,hit:t,origin:K.index,pitch:ri(innerWidth*.064,31,96),axis:"",time:performance.now(),last:n,speed:0}}function yR(n,e,t){let i=e-n.x,s=t-n.y;if(!n.axis&&Math.hypot(i,s)>6&&(n.axis=Math.abs(i)>=Math.abs(s)?"x":"y"),n.axis==="x"){let r=n.origin-i/n.pitch,o=K.count;K.scrubbing=K.layout==="ring"?((r-1)%o+o)%o+1:ri(r,1,o),Ur(r);let a=performance.now();n.speed=(n.last-e)/Math.max(12,a-n.time),n.time=a,n.last=e,wi.style.cursor="grabbing",Tt=!0}else if(n.axis==="y"){!K.close&&n.hit&&K.selected!==n.hit&&Ll(n.hit);let r=ri(innerHeight*.155,72,148);K.preview=ri((K.close?1:0)-s/r,0,1),K.held=s<-8&&!K.close?K.selected:0,Tt=!0}}function _R(n,e,t){let i=n.leaf;if(K.preview=null,K.scrubbing=K.hover=K.held=0,t){Ur(i.origin);return}if(!n.moved)K.close||i.hit===K.selected?Pr():i.hit&&Ll(i.hit);else if(i.axis==="x"){let s=performance.now()-i.time<85?i.speed:0,r=Math.abs(s)>.48?ri(s*76/i.pitch,-3,3):0;Ur(i.origin-(e.clientX-i.x)/i.pitch+r)}else if(i.axis==="y"){let s=e.clientY-i.y;(K.close?s>32:s<-32)&&Pr()}Tt=!0}async function MR(n){if(!Xn(n)||K.active||ft.goal!=="out"||ne)return;let e={key:ft.target,clock:In.clock,age:In.age,travel:In.travel,moving:ft.moving,view:{...vn}};K.select(n),await kr("fan"),K.active&&K.layout==="fan"&&K.selected===Eo(n)&&!K.close&&(Al=e,Pr(n))}function Ur(n){if(!K.active)return;let e=Zx(n,K.count,K.layout==="ring");e!==K.index&&Ll(K.sequence.rows[e-1][0])}Dt("leafNext",()=>Ur(K.index+1));Dt("leafPrev",()=>Ur(K.index-1));X("browseScrub").oninput=()=>Ur(gc("browseScrub"));X("shapeAmount").oninput=()=>{let n=di("shapeAmount");K.layout==="ring"?K.incline=n:K.aperture=n,qs("shapeAmount"),Tt=!0};Dt("lightBox",()=>{K.lit=!K.lit,Pl(),Vn(!0)});Dt("examine",()=>Pr());Dt("turnLeaf",HM);Dt("toSpread",()=>Rp());Dt("tidy",()=>{pc(),na=null,Ih(dc),K.browsing?(K.close=K.hover=K.held=0,K.folded=!1,K.layout==="ring"?K.incline=.6:K.aperture=.68):K.clear(),Pl(),Vn(!0)});Dt("fpTable",()=>Yn({mode:"orbit",page:Ui.page,angle:"table",look:Ht}));function Dl(n){X("lightMenu").hidden=!n,X("rigs").setAttribute("aria-expanded",String(n))}Dt("rigs",()=>Dl(X("lightMenu").hidden));Si("[data-set]").forEach(n=>n.onclick=()=>{la(+n.dataset.set,!1),Dl(!1),Vn()});window.addEventListener("pointerdown",n=>{n.target.closest?.("#lights")||Dl(!1)});function qM(){for(let n of Si(".sound"))n.innerHTML=Rh($n.active?"sound":"mute"),n.setAttribute("aria-pressed",String($n.active)),n.title=($n.active?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C")+(n.closest("#direct")?" \u0437\u0432\u0443\u043A \u043F\u043E\u043A\u0430\u0437\u0430":" \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438"),n.setAttribute("aria-label",n.title),n.onclick=async()=>{try{await $n.toggle(),qM(),lc(!0)}catch{$i("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A.")}}}qM();var ds;async function bR(n={}){if(!Ge.preview)return;let e=_=>parent.postMessage({type:"sdvig-export",job:n.job,..._},location.origin);if(ds){e({error:"\u0420\u0435\u043D\u0434\u0435\u0440 \u0443\u0436\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F."});return}a0();let t=ds={cancel:!1},i=Ge.settings.design,{format:s="mp4"}=n,r=s==="inspect",o=["mp4","webm","gif","sequence"].includes(s),a=o||s==="animated"||r&&!!i.scenes.length,c,l=!1,u=0,h=!1,f=Vs,d=ct,g=new Set(Bn.keys()),x=document.body.inert;document.body.inert=!0,document.body.classList.add("rendering");function m(){if(t.cancel||c&&ne!==c)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(!$e)throw Error("3D-\u0441\u0446\u0435\u043D\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430.")}async function p(){let _=performance.now();for(;Oi||on||c?.loading||Zi;){if(t.cancel)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(performance.now()-_>6e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0446\u0435\u043D\u0443 \u0437\u0430 \u043C\u0438\u043D\u0443\u0442\u0443.");await new Promise(v=>setTimeout(v,30))}}try{if(e({progress:0,step:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430"}),await p(),!a&&(!Mn()||!$e||Ui.active()||Ft)&&await Yn({mode:"studio",page:ct,look:Ht},!0),await kp(),m(),c=ne,c&&(h=!c.paused,c.paused=!0,lc(!1)),await p(),m(),d=ct,f=Vs,!a){if(await $e.ready(c?.shot?.s.light??Ht),m(),["glb","usdz","ar"].includes(s)){ac();let I=$e.model(Ge.trim?.h||297);if(s==="ar"){Qy(I,$i),e({done:!0});return}let U=await jy(I,s);m(),e({blob:U,format:s});return}if(r){let U=await E0(n,$e,null,async(k,z,O,Q)=>{m(),l=!0,$e.output(z,O),ac(),Q(c?.shot?.opacity??1)},e,m);m(),e({report:U,done:!0});return}if(!["png","zip"].includes(s))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0444\u0430\u0439\u043B\u0430.");if(s==="zip"){window.fflate||await mp("viewer/zip.js");let I=ct===1&&Xt>1?2:ct;await Promise.all(sa({source:I,target:I}).map(Rs)),m(),u=ct,ct=I,Pn(null)}l=!0;let C=await xM(n,$e,di("open"),ac,e,m,window.fflate?.zipSync);m(),e({blob:C,format:s});return}if(!i.scenes.length)throw Error("\u0414\u043E\u0431\u0430\u0432\u044C \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0441\u0446\u0435\u043D\u0443.");if(["mp4","webm"].includes(s)&&!window.SdvigCodec&&await mp("viewer/encoder.js"),s==="sequence"&&!window.fflate&&await mp("viewer/zip.js"),i.scenes.some(gr)&&!await Ph())throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u043B\u0438\u0441\u0442\u044B \u0434\u043B\u044F \u0440\u0430\u0437\u043B\u0451\u0442\u0430.");m(),++ra;let _=lh(i.scenes,Rc(ar(Xt,!1,Sn))),v=-1,y=0,b=0,T=0,S=C=>e({...C,progress:T+Math.floor(C.progress*(100-T)/100)}),E=s==="webm"||s==="sequence"&&n.alpha;async function w(C,I,U,k,z=!1){m();let O=_.evaluate(C);if(v!==O.index){let Q=sa(O);for(let Z of Bn.keys())!g.has(Z)&&!Q.includes(Z)&&hc(Z);$e.light(O.s.light,1.05),await Promise.all([$e.ready(O.s.light),...Q.map(Rs)]),m(),v=O.index}(y!==I||b!==U)&&($e.output(I,U,E),l=!0,y=I,b=U);try{z||$e.step(1e3/(s==="gif"?12:n.fps||24)),Ah(O),V0(O,C,null,z),k(O.opacity,O)}finally{ct=d,Vs=f}}if(r||o&&n.check){let C=await E0(n,$e,_,w,I=>e({...I,progress:r?I.progress:Math.floor(I.progress*.1)}),m);if(m(),r){e({report:C,done:!0});return}T=10,e({report:C,progress:T,step:"\u0420\u0435\u043D\u0434\u0435\u0440"})}if(s==="sequence"){let C=await vM(n,$e.canvas,_,w,S,m,window.fflate);m(),e({parts:C,format:s});return}let M=s==="animated"?await EM(n,$e,_,w,S,m,Ge.trim?.h||297):s==="gif"?await RM(n,$e.canvas,_,w,S,m):await mM(window.SdvigCodec,n,$e.canvas,_,i,Ge.artwork,w,S,m);m(),e({blob:M,format:s})}catch(_){e({error:t.cancel?"\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.":_.message||"\u041E\u0448\u0438\u0431\u043A\u0430 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430."})}finally{if(document.body.classList.remove("rendering"),document.body.inert=x,l&&$e?.output(),ds=null,$e){if((u||a)&&(!t.cancel||t.userCancel)){ct=u||d,Vs=f,$e.light(ne?.shot?.s.light??Ht,ne?.shot?1.05:di("exposure")),ne?.shot?Ah(ne.shot):Pn();for(let _ of Bn.keys())!g.has(_)&&!Cs(ct).includes(_)&&_!==1&&hc(_)}h&&ne===c&&(c.paused=!1,lc(!0))}Tt=!0}}function YM(){if(ds||!Ge?.preview)return;let n=ne?.shot?.index||0,e=ne?.shot&&ne.paused&&!ne.loading&&!ne.editing?ri((ne.t-ne.custom.times[n])/ne.shot.s.seconds,0,1):null;window.parent.postMessage({type:"sdvig-take",live:{playing:!!ne,paused:!!ne?.paused,ended:!!ne&&ne.t>=ne.duration,index:n,at:e}},location.origin)}function lc(n=!1){let e=ne;if(!e?.custom)return;let t=Ge.settings.design,i=e.music;if(i){if(i.volume=Math.min(1,t.volume/100*(e.shot?.volume??1)),!$n.active||e.paused||e.loading||document.hidden){i.pause();return}n&&i.duration>0&&(i.currentTime=e.t%i.duration),i.paused&&i.play().catch(()=>{ne===e&&$n.active&&!e.paused&&$i("\u0427\u0442\u043E\u0431\u044B \u0443\u0441\u043B\u044B\u0448\u0430\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443, \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u0437\u0432\u0443\u043A\u0430.")})}}document.addEventListener("visibilitychange",()=>lc(!0));async function NM(n,e=0){if(n==="stop"){ne&&El();return}if(n==="pause"){ne&&X("pause40").click();return}ne&&mc(),(Mt!=="orbit"||!$e||Ui.active())&&await Yn({mode:"orbit",page:ct,look:Ht,angle:"spread"},!0),$e&&await Ip(e,n==="cue")}function sa(n){let e=new Set([1,...Xr(n.source,Xt,Sn),...Xr(n.target,Xt,Sn)]);for(let t of[...e]){if(!Di.get(t))continue;let s=rn(t),r=xn(s)===t,o=xn(s+(r?-2:3));Xn(o)&&e.add(o)}return[...e]}function Ah({source:n,target:e,turn:t}){if(t!=null){let i=Math.min(rn(n),rn(e)),s=Math.max(rn(n),rn(e)),r=e>n?1:-1;t<=0?(ct=n,Pn()):t>=1?(ct=e,Pn()):(ct=n,Pn({front:i+1,back:s,left:i,right:s+1,dir:r,pos:r===1?t:1-t,progress:t,target:e,grip:.18}))}else ct=e,Pn(null)}function Eh(n,e=!1){let t=ne;if(t.editing){let u=t.custom.times[t.editing.index+1]-1e-5;n>=u&&(t.paused=!0,n=u)}let i=t.custom.evaluate(n),s=t.shot?.index!==i.index,r=t.t;t.t=n;let o=s?sa(i):[];if(s&&o.some(u=>!Bn.get(u)?.map)){let u=++t.request;t.loading=!0,bo(),Promise.all(o.map(Rs)).then(()=>{ne!==t||u!==t.request||(t.loading=!1,Eh(n,!1),bo())}).catch(()=>{ne===t&&(El(),$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430."))});return}let{s:a,target:c,turn:l}=i;if(t.shot=i,t.music&&(t.music.volume=Math.min(1,i.volume*Ge.settings.design.volume/100)),s){$e.light(a.light,1.05),ct=c;let u=t.custom.times[i.index+1],h=new Set([...o,...sa({source:t.before.page,target:t.before.page})]),f=u<t.duration?sa(t.custom.evaluate(u)):[];for(let d of f)h.add(d);for(let d of Bn.keys())h.has(d)||hc(d);for(let d of f)Rs(d).catch(()=>{});e&&Ge.settings.design.fx&&$n.play(gr(a)?"sweep":i.closed?"seam":"brush",.22,.7*i.volume),Pn(),Tp(c)}l!=null&&(Ah(i),e&&Ge.settings.design.fx&&r<t.custom.times[i.index]+a.seconds*.5&&n>=t.custom.times[i.index]+a.seconds*.5&&$n.play("lift",Math.sign(c-i.source)*.48,i.volume)),X("stage").style.opacity=t.editing?"1":String(i.opacity),n>=t.duration&&(t.paused=!0),s||!e||t.paused||Math.floor(r)!==Math.floor(n)?bo():qs("clock40",n),(!e||s)&&lc(!0),t.music&&Ge.preview&&!ds&&!t.editing&&(!e||t.paused||s||Math.floor(n*24)!==Math.floor(r*24))&&parent.postMessage({type:"sdvig-clock",time:n},location.origin),Tt=!0}function V0(n,e,t,i=!1){let{pose:s,frame:r,view:o,closed:a,binding:c,s:l,rig:u,index:h}=n;$e.render({sampleOnly:i,optics:l,grade:n.grade,lensTime:n.lensTime,sceneTime:n.clock,manual:!!t?.manual,lightGain:n.lightGain,time:e,index:h,rig:t?.manual??u,measure:!!t,background:l.background,yaw:s.yaw,tilt:s.tilt,panX:s.x*innerWidth,panY:s.y*innerHeight,zoom:s.zoom,wind:[0,0,0],open:di("open"),orbit:!0,spine:a,bindingTravel:c,view:o,show:r?{...r,hd:Sl,panX:s.x*innerWidth,panY:s.y*innerHeight,flex:di("flexLeaf")}:null})}function ZM(){let n=ne.editing,{index:e,s:t}=ne.shot;if(V0(ne.shot,ne.t,n),n&&(!n.reply||!ne.paused||n.report)){let i=(ne.t-ne.custom.times[e])/t.seconds;window.parent.postMessage({type:"sdvig-rig",index:e,at:i,pose:$e.eye(),paused:ne.paused},location.origin),n.reply=!0,n.report=!1}}async function $M(n){if(!Ge.preview||!Number.isInteger(n?.index)||!Ge.settings.design.scenes[n.index])return;if(n.action==="start"){ne&&mc(),(Mt!=="orbit"||!$e||Ui.active())&&await Yn({mode:"orbit",page:ct,look:Ht,angle:"spread"},!0),$e&&await Ip(n.index,!0,{index:n.index,at:n.at||0});return}let e=ne?.editing;if(!e||e.index!==n.index||ne.loading)return;if(n.action==="hand"){ne.paused||(ne.paused=!0,bo()),e.manual=$l(n.pose),Tt=!0;return}e.manual=null,e.report=!0;let{times:t}=ne.custom,i=t[e.index],s=t[e.index+1];n.action==="play"?(ne.t>=s-1e-4&&Eh(i),ne.paused=!ne.paused,bo(),Tt=!0):(ne.paused=!0,Eh(i+ri(n.at,0,1)*(s-i)))}function bo(){X("clock40").max=ne.duration,ne.editing&&(ne.editing.report=!0,X("direct").hidden=!0),YM(),lc(),X("pause40").innerHTML=Rh(ne.paused?"play":"pause"),X("pause40").title=ne.t===ne.duration?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437":ne.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",X("pause40").setAttribute("aria-label",X("pause40").title),X("direct").classList.toggle("retain",ne.paused||ne.loading);let n=e=>ne.duration<60?String(Math.floor(e)).padStart(2,"0"):Math.floor(e/60)+":"+String(Math.floor(e)%60).padStart(2,"0");X("time40").textContent=(ne.loading?"\u2026":n(ne.t))+" / "+n(ne.duration),qs("clock40",ne.t)}var D0;function JM(){ne&&(X("direct").classList.add("awake"),clearTimeout(D0),D0=setTimeout(()=>X("direct").classList.remove("awake"),1500))}window.addEventListener("pointermove",JM);window.addEventListener("pointerdown",JM);function mc(){clearTimeout(D0),X("direct").classList.remove("awake");let n=ne.before;ne.music&&(ne.music.pause(),ne.music.removeAttribute("src"),ne.music.load()),ne.custom&&(ct=n.page,Pn(),Pp()),ne=null,Lp(),YM(),X("direct").hidden=!0,document.body.classList.remove("screening"),n&&Mt==="orbit"&&(ua(n.angleKey),{yaw:si,tilt:ci,zoom:Gt,panX:oi,panY:ai,view:vr,rotateMode:Gs}=n,fc(n.flight),Nl(),X("zoom").textContent=Math.round(100*Gt)+"%"),X("stage").style.opacity="",$e?.light(Ht,di("exposure")),Tt=!0}async function Ip(n=0,e=!1,t=null){Number.isInteger(n)||(n=0);let i={page:ct,angleKey:aa,yaw:si,tilt:ci,zoom:Gt,panX:oi,panY:ai,view:{...vr},flight:_o,rotateMode:Gs};if(ne||!z0())return;document.body.classList.contains("clean")&&Ao(),F0(),ua("spread"),Ap();let s=Ge.settings.design,r=s.scenes.length?lh(s.scenes,Rc(ar(Xt,!1,Sn))):null;++ra;let o=ne={editing:t,t:0,paused:e,loading:!0,before:i,custom:r,duration:r?.duration||40,request:0};if(r&&s.media.music){let c=o.music=new Audio(Ge.artwork(s.media.music));c.loop=!0,c.onloadedmetadata=()=>{ne===o&&lc(!0)}}document.body.classList.add("screening"),X("direct").hidden=!1,bo(),X("stage").style.opacity="0",Vn(!0);let a=r&&!(t?gr(s.scenes[n]):s.scenes.some(gr))||await Ph();if(ne===o){if(!a){mc(),Vn(!0),$i("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430.");return}if(o.loading=!1,r){let c=r.times[n]||0;uc(c+r.evaluate(c).s.seconds*(t?t.at:e?.5:0));return}$e.light(5,1.08),uc(0),$n.play("seam",-.5)}}function uc(n,e=!1){if(!ne)return;if(ne.custom)return Eh(ri(n,0,ne.duration),e);let t=ne.t,i=ne.t=ri(n,0,40);if(e)for(let[s,r,o]of[[.42,"brush",-.5],[4.9,"seam",-.3],[10.5,"lift",.36],[12.1,"seam",-.53],[14.5,"land",-.6],[15,"sweep",-.65],[15.6,"sweep",.65],[20.7,"sweep",.48],[22.6,"brush",-.7],[23.6,"lift",.6],[24.1,"brush",-.53],[25.3,"lift",.46],[27.5,"sweep",.3],[29.42,"land",0],[30.4,"lift",-.37],[34.3,"sweep",-.47],[35.3,"sweep",.63],[36.7,"land",0],[37.4,"seam",-.7],[38.94,"shut",0]])t<s&&i>=s&&$n.play(r,o);ne.frame=ev(i,ct,ss.sequence),X("stage").style.opacity=String(1-ne.frame.dark),i===40&&(ne.paused=!0),!e||i===40||Math.floor(t)!==Math.floor(i)?bo():qs("clock40",i),Tt=!0}function yp(n){if(!ne||ne.loading)return;let e=ne.custom?.times||Qx;uc(n<0?e.filter(t=>t<ne.t-.2).at(-1)||0:e.find(t=>t>ne.t+.01)??ne.duration)}function El(){ne&&(mc(),Dr(),Vn(!0),X("play40").focus())}Dt("play40",Ip);Dt("exit40",El);Dt("pause40",()=>{!ne||ne.loading||(ne.t>=ne.duration&&uc(0),ne.paused=!ne.paused,bo())});Dt("prevCue",()=>yp(-1));Dt("nextCue",()=>yp(1));X("clock40").oninput=()=>{ne&&!ne.loading&&uc(gc("clock40"))};var vr={...N0.case},gs="case",Zn=null;function H0(n,e=!0){gs=n,Dh();let t={head:0,...N0[n]};if(n==="seam"&&["knot","singer","staples"].includes(Ge.settings.bindingType)&&(t.zoom=Ge.settings.bindingType==="knot"?1.68:1.55,t.tilt=1.36,t.yaw=-1.24),xc("[data-closeup]","closeup",n),e&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let i=Math.atan2(Math.sin(t.yaw-si),Math.cos(t.yaw-si));Zn={ms:0,from:{head:0,...vr,yaw:t.yaw-i,tilt:ci,panX:oi,panY:ai,zoom:Gt},to:{...t,panX:0,panY:0,zoom:t.zoom||1}}}else Zn=null,vr={...t},si=t.yaw,ci=t.tilt,Gt=t.zoom||1,oi=ai=0,X("zoom").textContent=Math.round(Gt*100)+"%";Tt=!0}var Nr=n=>{let e=xp()?ct+n:Zp(Sn,ct,n);return e>=er?e:0},gc=n=>Number(X(n).value),di=n=>gc(n)/100;function $i(n,e=3100){clearTimeout(IM),X("notice").textContent=n,X("notice").hidden=!1,IM=setTimeout(()=>X("notice").hidden=!0,e)}function Mo(n){clearTimeout(PM),X("caption").textContent=n,PM=setTimeout(()=>X("caption").textContent="",6200)}function qs(n,e){let t=X(n);e!=null&&(t.value=e);let i=Number(t.getAttribute("min")||0),s=Number(t.getAttribute("max")||100);t.style.setProperty("--pct",100*(Number(t.value)-i)/Math.max(s-i,1)+"%");let r=t.previousElementSibling?.querySelector("output");r&&(r.textContent=t.value+"%")}function xc(n,e,t){Si(n).forEach(i=>{let s=i.dataset[e]===String(t);i.classList.toggle("on",s),i.setAttribute("aria-pressed",s)})}function KM(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function _p(n,e,t,i=1400){let{w:s,h:r}=Xh(i,Tl),o=KM(s,r),a=o.getContext("2d"),c=n.width/(e?2:1),l=n.height,u=Math.min(s/c,o.height/l);a.fillStyle="white",a.fillRect(0,0,s,o.height),a.imageSmoothingQuality="high";let h=e?t?0:s-c*u:(s-c*u)/2;return a.drawImage(n,e&&t?c:0,0,c,l,h,(o.height-l*u)/2,c*u,l*u),o}function Mp(n,e){let t=Di.get(e),i=rn(e),s=xn(i)===e,r=t?.shape==="svg"&&t.stencil?$e?.extras.file(t.stencil)?.image:null;t?.shape==="svg"&&t.stencil&&!r&&Promise.resolve().then(()=>$e?.extras.ready).then(()=>{Bn.get(e)===n&&Di.get(e)?.stencil===t.stencil&&$e?.extras.file(t.stencil)&&(Mp(n,e),Mn()&&Pn(),Tt=!0)});let o=(a,c)=>{a.userData.leaf=t,a.userData.cut=!!t&&t.shape!=="none";let l=a.image;a.image=ep(c,t,s,r),l!==c&&l!==a.image&&l!==n.print&&(l.width=l.height=1),a.needsUpdate=!0};o(n.map,n.image),n.film&&o(n.map.userData.raw,n.film)}function jM(n,e){let t=s=>{let r=new On(s);return r.userData.page=e,r.colorSpace=Un,r.anisotropy=Math.min(16,$e.maxAnisotropy),r.needsUpdate=!0,r},i=n.map=t(n.image);if(n.print){let s=i.userData.raw=t(n.film);s.userData.transmission=Ge.settings.translucency/100}e===1&&(i.userData.cover=t(n.print||n.image)),Mp(n,e)}function Rs(n){if(!Xn(n))return Promise.resolve();if(Bn.has(n))return Bn.get(n).load;let e={};return Bn.set(n,e),e.load=(async()=>{let{ix:t,pair:i,right:s}=xa(Sn,n),r=navigator.deviceMemory<=4||innerWidth<=760&&Xt>50,{canvas:o}=await Mh.render(t,r?i?2048:1440:i?3024:2048);try{if(Bn.get(n)!==e)return;e.image=Ge.demo&&!i&&(!r||o.width<=1200)?o:_p(o,i,s,r?Ge.demo?1200:960:1400)}finally{e.image!==o&&(o.width=o.height=1)}let a=Ge.settings;if(a.vellum.includes(n)){if(e.print=e.image,e.proofs=await Xl(n,e.print.width,{source:Mh,fit:_p,total:Xt,split:Sn},a),Bn.get(n)!==e)return;e.film=KM(e.print.width,e.print.height),e.image=Ac(e.print,e.proofs,Ge.settings,void 0,e.film)}return $e&&!e.map&&jM(e,n),e})().catch(t=>{throw Bn.get(n)===e&&Bn.delete(n),t}),e.load}function hc(n){let e=Bn.get(n);Bn.delete(n),e&&G0(e)}function G0(n){for(let e of Object.values(n.proofs||{}))e instanceof HTMLCanvasElement&&(e.width=e.height=1);for(let e of[n.map,n.map?.userData.raw,n.map?.userData.cover])e?.image instanceof HTMLCanvasElement&&!e.image.isConnected&&(e.image.width=e.image.height=1);n.map?.userData.raw?.dispose(),n.map?.userData.cover?.dispose(),n?.film&&(n.film.width=n.film.height=1),n?.map?.dispose(),n?.print&&!n.print.isConnected&&(n.print.width=n.print.height=1),n.image&&!n.image.isConnected&&(n.image.width=n.image.height=1)}function wR(){W0();let n=Sn?.rows?ct:rn(ct);for(let e of Bn.keys())e!==1&&(e<n-3||e>n+4)&&hc(e)}var ra=0;async function Pp(){let n=rn(ct),e=++ra;for(let t of[n+2,n+3,n-1,n-2].map(xn)){if(e!==ra||on||Ft)return;try{await Rs(t),e===ra&&!Ft&&Mn()&&Pn()}catch{}}}var wl=new Map;function SR(n){let e=Bn.get(n);Bn.delete(n),e?.map&&(wl.has(n)&&G0(wl.get(n)),wl.set(n,e))}function W0(){for(let n of wl.values())G0(n);wl.clear()}function Sl(n){return Bn.get(n)?.map||wl.get(n)?.map||null}function Pn(n=Ft){if(!$e)return;n?.held&&n.progress===0&&(n=null),(n||ne||Vs&&rn(ct)!==rn(Vs))&&(Vs=0);let e=rn(ct),t=n?n.left:e,i=n?n.right:e+1,s=y=>Sl(xn(y)),r=bl(xn(t)),o=bl(xn(i)),a=bl(xn(n&&(n.pos<.5?n.front:n.back))),c=n?He((1-n.pos)/.28):1,l=n?He(n.pos/.28):1,u=y=>ri((rn(y)-(Sn===!0?1:0))/(Sn?.slots?.length||2*Math.ceil(Xt/2)),0,1),h=Ge.settings.design,f=Di.get(xn(t)),d=Di.get(xn(i)),g=n&&(Di.get(xn(n.front))||Di.get(xn(n.back))),x=h.ribbon?rn(h.ribbon):-10,m=x===e,p=n&&x===rn(n.target),_=n?m?1-He(n.progress/.5):p?He((n.progress-.5)/.5):0:+m,v=[];if(n&&n.back-n.front>1)for(let y=n.front+2;y<n.back&&v.length<3;y+=2)v.push({front:s(y),back:s(y+1),spec:Di.get(xn(y))||Di.get(xn(y+1))});$e.update({batch:v,leftLeaf:f,rightLeaf:d,turnLeaf:g,turning:!!n,page:ct,firstSpread:!n&&rn(ct)===rn(1)&&(!xn(t)||Vs===1),lastSpread:!n&&rn(ct)===rn(Xt)&&(!xn(i)||Vs===Xt),ribbonHere:m,ribbonExposure:_,ribbonSide:m||p?xn(x)===h.ribbon?-1:1:x<e?-1:1,cover:Sl(1)?.userData.cover||Sl(1),binding:Mt==="spine"||Yi(),left:s(t),right:s(i),front:s(n?.front),back:s(v.length?n.front+1:n?.back),leftUnder:s(t-2),rightUnder:s(i+2),leftBack:s(t-1),rightBack:s(i+1),direction:n?.dir,turn:n?n.pos:null,turnFold:a.amount,turnUpper:a.upper,foldL:r.amount*c,foldR:o.amount*l,upperL:r.upper,upperR:o.upper,grip:n?.grip,translucency:di("translucency"),open:di("open"),curve:di("curve"),flexLeaf:di("flexLeaf"),fraction:n?yh(u(ct),u(n.target),Ge.demo&&n.back-n.front===1?Math.round(n.progress):n.progress):u(ct)}),Tt=!0}function QM(){let n=X("flat").firstElementChild;n.replaceChildren();let e=Cs(ct).filter(Xn),t=e.length===1;X("flat").classList.toggle("one",t);for(let i of e){let s=Bn.get(i)?.image;if(!s){n.appendChild(document.createElement("span"));continue}s.setAttribute("role","img"),s.setAttribute("aria-label","\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+i),s.style.width=t?"100%":"50%",s.style.height="100%",s.style.display="block",n.appendChild(s)}Ge.contents?.(n,e,wo),Tt=!0}function ac(){if(Mn()&&ne?.shot)return ZM();if(Mn()){let n=Mt==="orbit"&&(ne||zr())?{...In,...vn,cursor:B0,desk:ca||K,anchor:ca?.selected,hd:Sl,...ne?.frame,pointed:ne?0:Sh,page:xn(rn(ct))||ct-1,flex:di("flexLeaf"),hinge:.47*di("open")}:null;$e.render({yaw:si,tilt:ci,zoom:Gt,panX:oi,panY:ai,wind:Es,open:di("open"),orbit:Mt==="orbit",spine:Mt==="spine"||Yi(),bindingTravel:Mt==="orbit"&&!ne?Zn?.binding:null,view:vr,show:n}),Rl?.update();return}if(Mt==="read"){let n=X("flat").firstElementChild,e=Tl*(Cs(ct).filter(Xn).length===1?1:2),t=document.body.classList.contains("clean"),i=Math.max(120,Math.min(innerHeight-(t?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/e));n.style.width=i*e+"px",n.style.height=i+"px",n.style.transform="translate("+oi+"px,"+ai+"px) scale("+Gt+")"}}function Lh(){return xn(rn(ct)+(oa[0]==="R"?1:0))}function Ul(){let n=Lh(),e=bl(n);qs("fold",e.upper===(oa[1]==="T")?Math.round(e.amount*100):0),X("fold").disabled=!Xn(n),xc("[data-corner]","corner",oa)}function Dh(){if(!Ge)return;let n=Ge.settings.design,e=Mt==="spine"||Yi();X("rear").hidden=Mt!=="spine"||!n.media.back,X("rear").textContent=gs==="back"?"\u041B\u0438\u0446\u0435\u0432\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430":"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",X("inside").hidden=e||!Mn()||!(n.media.frontEnd&&rn(ct)===rn(1)||n.media.rearEnd&&rn(ct)===rn(Xt)),X("inside").textContent=Vs?"\u041A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430\u043C":"\u0424\u043E\u0440\u0437\u0430\u0446",X("sleeve").hidden=!e||!n.build.box,X("sleeve").textContent=$e?.extras.caseOpen?"\u041D\u0430\u0434\u0435\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440":"\u0421\u043D\u044F\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440",X("unwrap").hidden=!e||!n.media.jacket,X("unwrap").textContent=$e?.extras.unwrapped?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443",X("bookmark").hidden=!n.ribbon||!Mn();for(let[t,i]of["panelLeft","panelRight"].entries()){let s=xn(rn(ct)+t),r=Di.get(s),o=X(i);o.hidden=e||!Mn()||!r?.wing,o.dataset.page=s,o.textContent=({concertina:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",pocket:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442",poster:"\u041F\u043E\u0441\u0442\u0435\u0440",photo:"\u0424\u043E\u0442\u043E",card:"\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430"}[r?.fold]||"\u041A\u043B\u0430\u043F\u0430\u043D")+" \xB7 "+s}X("bookDetails").hidden=zr()||ne||![...X("bookDetails").children].some(t=>!t.hidden)}Dt("rear",()=>{H0(gs==="back"?"case":"back"),Vn()});Dt("inside",()=>{Vs=Vs?0:rn(ct)===rn(1)&&Ge.settings.design.media.frontEnd?1:Xt,Pn(),Dh()});Dt("sleeve",()=>{X("sleeve").textContent=$e.extras.toggleCase()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440":"\u0421\u043D\u044F\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440"});Dt("unwrap",()=>{X("unwrap").textContent=$e.extras.toggleJacket()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443"});Dt("bookmark",()=>Yn({mode:"studio",page:Ge.settings.design.ribbon,one:!1,look:Ht},!0));for(let n of["panelLeft","panelRight"])Dt(n,()=>$e.extras.wing(Di.get(+X(n).dataset.page)?.page));function Lp(){Dh();let n=Cs(ct).filter(Xn);X("number").innerHTML=n.join(" \u2013 ")+"<small>/ "+Xt+"</small>",X("prev").disabled=!Xn(Nr(-1)),X("next").disabled=!Xn(Nr(1)),X("play").disabled=X("prev").disabled&&X("next").disabled,X("scrub").min=X("goto").min=er,X("scrub").max=X("goto").max=Xt,qs("scrub",ct),X("layout").hidden=Mt!=="read",X("physical").hidden=!Mn(),X("zoom").textContent=Math.round(100*Gt)+"%",xc("[data-view]","view",wo?"one":"pair"),Xn(Lh())||(oa=Xn(xn(rn(ct)))?"LB":"RB"),Ul()}function Uh(){Ft=null,gp=0,wR(),Lp(),Mt==="read"?QM():Mn()&&(Pn(),Sl(1)||Rs(1).then(()=>Pn()).catch(()=>$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443"))),Tt=!0,Pp(),Vn(bh)}function _r(n){bh=n,gp=0,X("play").innerHTML=Rh(n?"pause":"play"),X("play").title=n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437",X("play").setAttribute("aria-label",X("play").title)}function Nl(){for(let[n,e]of[["topView",tr],["rotateView",Gs]])X(n).classList.toggle("on",e),X(n).setAttribute("aria-pressed",e)}function Nh(){if(ms()){Ap();return}if(Zn=null,Gs=!1,Nl(),Mt==="spine"){H0(gs,!1);return}if(Mt==="orbit"){ua(aa);return}oi=ai=0,Gt=1;let n=xl[Ht]||xl[1];ci=tr?0:n.tilt,si=tr?0:n.yaw,X("zoom").textContent="100%",_o=!0,Tt=!0}function eb(){if(Mt!=="studio"||on||Ft)return;let n={yaw:si,tilt:ci,panX:oi,panY:ai,zoom:Gt};if(tr=!tr,Nh(),!matchMedia("(prefers-reduced-motion: reduce)").matches){let e=si-n.yaw;n.yaw=si-Math.atan2(Math.sin(e),Math.cos(e)),Zn={ms:0,duration:460,from:n,to:{yaw:si,tilt:ci,panX:oi,panY:ai,zoom:Gt}}}Vn()}function Dp(){Fh("studio",!1,gs==="top")}function Up(){Zn&&((Mt==="studio"||Mt==="orbit"||Mt==="spine"&&gs==="top")&&((Mt==="spine"||Yi())&&(vr={...Zn.to}),{yaw:si,tilt:ci,panX:oi,panY:ai,zoom:Gt}=Zn.to,X("zoom").textContent=Math.round(Gt*100)+"%",Zn=null,ac()),Zn=null)}function To(n,e=innerWidth/2,t=innerHeight/2){if(ms()){BM(vn.zoom*n/Gt,e,t);return}if(Zn){let r=n/Gt;Up(),n=Gt*r}Mt==="orbit"&&fc(!1);let i=ri(n,.55,Mt==="orbit"||Mt==="spine"?12:6),s=i/Gt;oi=oi*s+(e-innerWidth/2)*(1-s),ai=ai*s+(t-innerHeight/2)*(1-s),i<=1&&(oi=0,ai=0),Gt=i,X("zoom").textContent=Math.round(100*Gt)+"%",Tt=!0}function la(n,e=!0){Ht=(n+8)%8;let i=xl[Ht]||{name:sM[Ht-4]};X("lit").textContent=i.name,xc("[data-set]","set",Ht),X("rigs").classList.toggle("on",Ht>=4),document.body.classList.toggle("galleryLight",Ht===4),Si("[data-light]").forEach(s=>{s.classList.toggle("here",+s.dataset.light===Ht),s.setAttribute("aria-pressed",+s.dataset.light===Ht),s.setAttribute("aria-label",s.title)}),$e?.light(Ht,di("exposure")),e&&Nh(),Tt=!0}function tb(n,e=!1){let t=rn(ct),i=rn(n),s=Math.min(t,i),r=Math.max(t,i),o=i>t?1:-1;return $n.play("lift",o*.53),{front:s+1,back:r,left:s,right:r+1,dir:o,pos:o===1?0:1,progress:0,start:0,finish:1,target:n,ms:0,duration:790+Ge.settings.design.inertia*6,grip:.18,held:e}}function nb(n,e){n.progress<.43&&e>=.43&&$n.play("brush",-n.dir*.21),n.progress=e,n.pos=n.dir>0?e:1-e,Pn()}var ib=n=>Cs(n).every(e=>!Xn(e)||!!Bn.get(e)?.map);function X0(n){n.pending=!1,!(on||!Xn(n.target)||!ib(n.target)||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(Ft||(Ft=tb(n.target,!0),Ft.grip=n.hit.v),Ft.held&&nb(Ft,av(n.distance,n.span)))}async function Cl(n,e=!0,t=!1){if(!Xn(n)||Ft||on||zr())return;n=Math.max(er,n),Yi()&&ua("spread");let i=rn(ct),s=rn(n),r=++Hs;on=!0,ra++;try{let o=new Set([xn(s),xn(s+1),...Cs(ct)]);if(e&&Math.abs(s-i)<=8)for(let a=Math.min(i,s)+1;a<=Math.max(i,s);a++)o.add(xn(a));for(let a of[s,s+1])if(bl(xn(a)).amount||Di.has(xn(a)))for(let c of[1,2])o.add(xn(a+(a===s?-c:c)));for(let a of o)if(await Rs(a),r!==Hs)return;e&&Mn()&&Math.abs(s-i)<=8&&s!==i&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(Ft=tb(n),t&&(Ft.duration=168),Pn()):(ct=n,Uh())}catch(o){r===Hs&&(console.error(o),$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+n),_r(!1),Lp())}finally{r===Hs&&(on=!1,Ft||Pp())}}function xr(n,e=!0){if(!ps){if(K.active){Ur(K.index+n);return}if(ft.goal==="closed"){So();return}if(ms()){O0(n);return}if(!ft.finale){if(Mt==="spine"){Dp();return}if(Yi()){ua("spread",!0),Vn();return}if(e&&_r(!1),Xn(Nr(n))){let t=Nr(n);if(Mn())for(let i=1;i<Ge.settings.design.fanCount;i++){let s=Zp(Sn,t,n);if(!Xn(s)||s<er||s===t)break;t=s}Cl(t)}else e||_r(!1)}}}function Fh(n,e=!1,t=!1){F0(),n==="orbit"&&!e&&(aa="spread"),qi=null,Xs.clear(),Bs=null,Zn=null,!$e&&(n==="studio"||n==="orbit"||n==="spine")&&(n="read"),Ft&&(!Ft.held&&Ft.finish!==0&&(ct=Ft.target),Ft=null),on&&(Hs++,on=!1),Mt=n,tr=n==="studio"&&t,Gs=!1,wi.style.cursor="",document.body.dataset.mode=n,Si("#modes a").forEach(i=>i.classList.toggle("on",i.dataset.mode===n)),X("stage").hidden=!Mn(),X("flat").hidden=n!=="read",n==="spine"?(_r(!1),Ys("tweak"),Mo("\u0412\u044B\u0431\u0435\u0440\u0438 \xAB\u041A\u043E\u0440\u0435\u0448\u043E\u043A\xBB \u0438\u043B\u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u043D\u0438\u0433\u0443 \u043C\u044B\u0448\u044C\u044E")):Mo(n==="orbit"?"\u0420\u0430\u0437\u043B\u0451\u0442 \xB7 X     /     \u0424\u0438\u043D\u0430\u043B \xB7 C     /     \u0421\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \xB7 H":n==="read"?"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \xB7 \u0442\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D \xB7 \u0442\u044F\u043D\u0438 \u0443\u0433\u043E\u043B\u043E\u043A \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438"),la(Ht),Uh()}function Ch(n){ta=null;let e=Lh();Xn(e)&&(n>0?wh.set(e,{amount:ri(n,0,1),upper:oa[1]==="T"}):wh.delete(e),Ul(),Pn())}function FM(n){ps=n,X("freeze").hidden=!n}var P0=0;function U0(n){if(ds){P0=n,requestAnimationFrame(U0);return}let e=n-P0,t=Math.min(66,e);if(P0=n,!Oi&&!ps&&X("thumbs").hidden&&!document.hidden){if(Mn()&&!ne?.paused&&$e?.step(t)&&(Tt=!0),ne){if(!ne.loading&&!ne.paused){let i=ne.t+Math.min(500,e)/1e3;i>=ne.duration&&!ne.editing&&ne.custom&&Ge.settings.design.repeat?uc(i%ne.duration,!1):uc(i,!0)}}else Mt==="orbit"&&vR(ft.active&&ft.goal!=="out"?Math.min(120,e):t);if(Mn()&&!ne){if(yl&&!Ft&&!on&&!zr()){let i=Math.sign(yl);Xn(Nr(i))?(yl-=i,Cl(Nr(i),!0,!0)):yl=0}if(ta){let i=ta;if(i.p!==Lh()||Ft)ta=null;else{i.ms+=t;let s=Math.min(1,i.ms/580);Ch(yh(i.from,i.to,1-(1-s)**3)),s<1&&(ta=i)}}if(Es[0]+Es[1]>1e-4){Es[2]+=t*.011;for(let i=0;i<2;i++)Es[i]*=Math.exp(-t/141);Es[0]+Es[1]<=1e-4&&Es.fill(0),Tt=!0}if(Ft&&!yr){let i=Ft.dir>0?1:0;Es[i]=Math.max(Es[i],(.018+.042*di("flexLeaf"))*Math.sin(Math.PI*Ft.progress)**2)}}if(qi?.pending&&X0(qi),Zn){let i=Zn;i.ms+=t;let s=ri(i.ms/(i.duration||660),0,1),r=s*s*(3-2*s),o=i.binding?Jx(i.from,i.to,s):Mt==="spine"||Yi()?vr:{};if(i.binding)i.binding=o,vr={...o,top:0};else for(let a of Object.keys(i.to))o[a]=yh(i.from[a],i.to[a],r);({yaw:si,tilt:ci,panX:oi,panY:ai,zoom:Gt}=o),X("zoom").textContent=Math.round(100*Gt)+"%",Tt=!0,s===1&&(i.release&&$n.play("sweep",-.18),Zn=null)}if(Ft){let i=Ft;if(!i.held){i.ms+=t;let s=ri(i.ms/i.duration,0,1);if(s>=1){i.finish&&(ct=i.target);let r=i.dir*(i.finish?-1:1);yr||(Es[r>0?1:0]=(i.duration<200?.084:.046)*(.45+.65*di("flexLeaf"))),$n.play("land",r*.51,i.duration<200?.7:1),Uh()}else nb(i,yh(i.start,i.finish,.5-.5*Math.cos(s*Math.PI)))}}else bh&&!on&&(gp+=t)>=gc("interval")*1e3&&(gp=0,xr(1,!1));if(Mt==="orbit"&&_o&&xh&&!Ft?.held){let i=(xh.ms+=t)*22e-5;si=xh.yaw+.37*Math.sin(i)+.5*i,ci=xh.tilt+i,Tt=!0}}if(Tt&&!Oi&&X("thumbs").hidden){Tt=!1;try{$e?.adapt(e,n,Mt==="orbit"&&ms()),ac()}catch(i){console.error(i),Mn()&&q0()}}requestAnimationFrame(U0)}function q0(){$e=null,_h=!0,Si("#modes [data-mode=studio],#modes [data-mode=orbit],#modes [data-mode=spine],#fpTable").forEach(n=>n.setAttribute("aria-disabled","true")),Fh("read"),$i("\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041A\u043D\u0438\u0433\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u0447\u0442\u0435\u043D\u0438\u044F.",6e3)}var cc={tweak:"gear",handpanel:"gesture",help:"info"},Fr=matchMedia("(max-width:860px), (max-height:590px) and (orientation:landscape), (pointer:coarse) and (max-width:1180px)");function Np(n){X("helpHands").setAttribute("aria-pressed",String(n)),X("helpBook").setAttribute("aria-pressed",String(!n)),X("bookGuide").hidden=n,X("handGuide").hidden=Fr.matches&&!n,X("panels").scrollTop=0}function Fp(){let n=Fr.matches&&document.body.classList.contains("camera-live"),e=X("gesture"),t=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0443\u043A\u0430\u043C\u0438";e.title=t,e.setAttribute("aria-label",t);let i=!X("help").hidden||!X("tweak").hidden;e.setAttribute("aria-expanded",String(!n&&!X("handpanel").hidden&&!(Fr.matches&&i))),X("info").setAttribute("aria-expanded",String(!X("help").hidden)),X("handpanel").classList.toggle("suspended",i)}function sb(){let n=Fr.matches,e=X("cam"),t=X("video");document.body.classList.toggle("compact-hands",n);let i=X(n?"gesture":"handpanel");if(e.parentNode!==i){let s=n?null:X("handstatus");i.moveBefore?i.moveBefore(e,s):i.insertBefore(e,s),t.srcObject&&t.paused&&t.play().catch(()=>{})}n?X("help").append(X("handGuide")):X("handpanel").insertBefore(X("handGuide"),X("startcam")),Fp(),Np(n&&!X("handpanel").hidden)}Fr.addEventListener("change",sb);sb();Dt("helpBook",()=>Np(!1));Dt("helpHands",()=>Np(!0));function Ys(n){let e=X(n);e.hidden||(e.hidden=!0,cc[n]&&X(cc[n]).classList.remove("on"),n==="handpanel"&&(ea=null,Lr.stop()),Fp())}function Y0(n,e=X(n).hidden){if(Object.keys(cc).forEach(t=>{t!==n&&t!=="handpanel"&&Ys(t)}),!e){Ys(n);return}X(n).hidden=!1,cc[n]&&X(cc[n]).classList.add("on"),n==="help"&&Np(Fr.matches&&!X("handpanel").hidden),Fp(),X("panels").scrollTop=n==="handpanel"?X("panels").scrollHeight:0}Si(".close").forEach(n=>n.onclick=()=>Ys(n.closest("section").id));Dt("gesture",()=>{let n=Fr.matches&&!Lr.active&&X("handpanel").classList.contains("suspended");Y0("handpanel",n||X("handpanel").hidden)});Dt("gear",()=>Y0("tweak"));Dt("info",()=>Y0("help"));Si("[data-closeup]").forEach(n=>n.onclick=()=>{H0(n.dataset.closeup),Vn()});Dt("openbook",Dp);Si("[data-flight]").forEach(n=>n.onclick=()=>{on||Ft||(_r(!1),ua(n.dataset.flight,!0),Vn())});Dt("circle",()=>{Up(),fc(!_o)});Dt("topView",eb);Dt("rotateView",()=>{Mt==="orbit"&&fc(!1),Gs=!Gs,Nl(),wi.style.cursor=Gs?"grab":"",Mo(Gs?"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \xB7 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u043B\u0438\u0441\u0442\u0430\u043D\u0438\u044F":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D")});Si("#modes a").forEach(n=>n.onclick=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();let t=n.dataset.mode;if(t==="plan"){zh();return}if(t===Mt&&!Oi){K.active?Rp():zr()&&So();return}if(K.active){Yn({mode:t,page:ia(),one:wo,look:Ht,focus:gs});return}!$e&&["studio","orbit","spine"].includes(t)||on||Oi?Yn({mode:t,page:ct,one:wo,look:Ht,focus:gs}):Fh(t,!1,Mt==="spine"&&gs==="top")});Si("[data-light]").forEach(n=>n.onclick=()=>{Dl(!1),la(+n.dataset.light,Mt!=="spine"&&Mt!=="orbit"),Vn()});Si("[data-corner]").forEach(n=>{n.title={LT:"\u0421\u043B\u0435\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",LB:"\u0421\u043B\u0435\u0432\u0430 \u0441\u043D\u0438\u0437\u0443",RT:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",RB:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u043D\u0438\u0437\u0443"}[n.dataset.corner],n.onclick=()=>{oa=n.dataset.corner,Ul()}});Si("[data-view]").forEach(n=>n.onclick=()=>{wo=n.dataset.view==="one",Nh(),Uh()});for(let n of["open","curve","flexLeaf","translucency","exposure","fold","interval"])qs(n),X(n).oninput=()=>{qs(n),n==="fold"?Ch(di(n)):n==="exposure"?la(Ht,!1):n==="interval"?X("seconds").textContent=gc(n)+" \u0441":Pn()};Dt("unfold",()=>{ta=null,wh.delete(xn(rn(ct))),wh.delete(xn(rn(ct)+1)),Ul(),Pn()});Dt("reset",()=>{for(let[n,e]of Object.entries(Cr))qs(n,n==="curve"&&Ge.settings.bindingType==="open"?0:e);la(Wr(Ge.settings).look),Pn()});Dt("zoom",()=>{Nh()});Dt("plus",()=>To(Gt*1.24));Dt("minus",()=>To(Gt/1.24));Dt("prev",()=>xr(-1));Dt("next",()=>xr(1));Dt("play",()=>{ps&&Lr.resume(),_r(!bh),bh&&!Xn(Nr(1))&&Cl(1,!1)});function Ao(){document.body.classList.toggle("clean"),Tt=!0}Dt("hide",Ao);Dt("restore",Ao);Dt("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():Ao()}catch{Ao()}});X("scrub").oninput=()=>{qs("scrub"),X("number").textContent=gc("scrub")+" / "+Xt};X("scrub").onchange=()=>{if(_r(!1),Ft||on){Lp();return}Cl(gc("scrub"),!1)};var Oi=!1,pp=0,_l=!1,bp=null,Z0=!1;function zp(){return Ui.active()?{mode:"plan",page:Ui.page,individual:Ui.individual}:{mode:Mt,page:ia(),look:Ht,one:wo,angle:ne?"show":Zi||(K.active?K.lit?"glass":K.layout:ft.goal==="out"?ft.target:aa),focus:gs,top:tr}}function $0(n){return Qh(n,Xt,Sn,Wr(Ge.settings).look)}function TR(){let n=ia();for(let e of Si("#modes a")){let t=e.dataset.mode,i=t==="plan"?{mode:t,page:n}:{mode:t,page:n,top:tr||Mt==="spine"&&gs==="top",look:Ht,one:wo,focus:gs};e.href=$0(i),Mt===t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")}for(let e of Si(".share"))e.hidden=Ge.preview}function wp(){let n=zp(),e=Xr(n.page,Xt,Sn),t=["plan","spine"].includes(n.mode)?"":" \xB7 "+(xp()?n.page:e.join("\u2013"));if(document.title=Ge.title+" \xB7 "+sv[n.mode]+t,Ge.preview&&window.parent!==window){let i=n.mode==="spine"||Yi()?[1]:xp()?[n.page]:e;try{sessionStorage.setItem("sdvig-spread:"+new URLSearchParams(location.search).get("preview"),String(i[0]||n.page))}catch{}let s=n.mode==="orbit"?n.angle==="glass"?"table":n.angle:"book";window.parent.postMessage({type:"sdvig-position",pages:i,view:s},location.origin)}return Tp(n.mode==="plan"?0:e[0]),TR(),$0(n)}function Vn(n=!1){if(!_l||Oi)return;let e=wp();e!==location.hash&&(n||Ge.preview||window.parent!==window?history.replaceState({sdvig:!0},"",e):history.pushState({sdvig:!0},"",e))}function rb(){Ui.hide(),Z0=!1}function ob(){if(Ui.active()){if(Z0){history.back();return}rb(),bp?(bp=null,Vn(!0)):Yn({mode:"read",page:Ui.page,one:!1,look:Wr(Ge.settings).look},!0)}}function zh(n=!1,e=!1,t=ia(),i=!1,s=!0){Ui.active()||(bp=e?null:zp()),J0(),Ft&&(Ft=null,Pn()),_r(!1),on&&(Hs++,on=!1),Object.keys(cc).forEach(Ys),document.body.classList.contains("clean")&&Ao(),Ui.show({sourceLayer:xa,total:Xt,pdf:Mh,settings:Ge.settings,split:Sn,firstPage:er,page:Math.max(t,er),individual:i,center:s},n),e||(Z0=!Ge.preview&&window.parent===window,Vn())}var Ui=uv({fit:_p,close:ob,changed:()=>Vn(!0),open:n=>Yn(n)});Dt("gallerybtn",()=>zh());Dt("number",()=>zh(!0));async function AR(){if(Ge.preview)return;let n=new URL(location.href);n.search="",Ge.demo?Ge.standalone||n.searchParams.set("demo",Ge.demo):n.searchParams.set("id",Ge.id),Hr(Ge.settings)||n.searchParams.set("thread","0"),n.hash=$0(zp());try{await navigator.clipboard.writeText(n.href),$i("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",1750)}catch{X("address").value=n.href,X("linkSheet").showModal(),X("address").select()}}Si(".share").forEach(n=>n.onclick=AR);Dt("closeLink",()=>X("linkSheet").close());var L0,_h=!1;async function kp(){$e||_h||(L0||(L0=(async()=>{try{$e=rM(X("stage"),await pR(),()=>{Tt=!0},Ex(Tl),Xt,Ge.artwork,$i,Tc(Xt,Sn)),$e.finish(_i[Ge.settings.paper],Ge.settings);for(let[n,e]of Bn)e.image&&!e.map&&(!e.print||e.proofs)&&jM(e,n);X("stage").firstElementChild.addEventListener("webglcontextlost",n=>{n.preventDefault(),_h=!0,q0()})}catch(n){console.warn(n),$e=null,_h=!0}})()),await L0)}async function Yn(n,e=!1,t=!1){let i=er>1&&(n.page||1)<er;i&&(n={...n,page:er}),F0();let s=++pp,r=n.mode==="plan"?0:n.page||1;if(Oi=!0,_r(!1),Hs++,ra++,on=!1,Ft=null,Zn=null,qi=null,Xs.clear(),Bs=null,X("linkSheet").open&&X("linkSheet").close(),Ys("tweak"),Ys("help"),n.mode==="plan"){_l||(Ht=Wr(Ge.settings).look),zh(!1,t,n.page,n.individual,n.page>1),_l=!0,Oi=!1,X("loading").hidden=!0,!t||i?Vn(e||i):wp();return}let o=["spine","studio","orbit"].includes(n.mode);o&&!$e&&!_h&&!Ui.active()&&(X("loading").hidden=!1),on=!0;try{let a=[];o&&a.push(kp().then(()=>$e?.ready(n.look??Ht)));let c=Xr(r,Xt,Sn),l=o&&c.some(u=>Di.has(u))?sa({source:r,target:r}):c;for(let u of l)a.push(Rs(u));if(o&&a.push(Rs(1)),await Promise.all(a),s!==pp)return;rb(),bp=null,ct=r,n.one!==void 0&&(wo=n.one),n.focus&&(gs=n.focus),n.mode==="orbit"&&(aa=hi.includes(n.angle)||$x(n.angle)?"spread":n.angle||"spread"),Ht=n.look??Ht,on=!1,o&&!$e?q0():(Fh(n.mode,!0,n.top),W0(),n.mode==="orbit"&&(hi.includes(n.angle)||Kl(n.angle))&&kr(n.angle),n.mode==="orbit"&&n.angle==="show"&&Ip())}catch(a){if(s!==pp)return;if(on=!1,console.error(a),!_l||!$e&&Mn()&&!Ui.active()){hb("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E.");return}$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{s===pp&&(_l=!0,Oi=!1,on=!1,X("loading").hidden=!0,X("error").hidden&&(!t||i&&location.hash?Vn(e||i):wp()))}}function ab(){if(!Ge)return;let n=Wr(Ge.settings);return Yn(location.hash?rv(location.hash,Xt,!1,n.look):n,!0,!0)}window.addEventListener("hashchange",ab);function Sp(n){let e=document.activeElement===X("startcam");X("cam").hidden=!n,X("startcam").textContent=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443",document.body.classList.toggle("camera-live",n),Fp(),n&&Fr.matches&&e&&X("gesture").focus({preventScroll:!0})}var Lr=window.SdvigHands.create({video:X("video"),canvas:X("pose"),landmarks(n,e,t){if($e?.hands(n)&&(Tt=!0),n.length!==1||ne||!vh()||!Mn()||ps)return Os&&Th(),K.active&&(K.hover=0),!!ne;if(ft.active&&ft.goal!=="out")return!0;let i=n[0],s=jh(i,t),r=s.x*innerWidth,o=s.y*innerHeight;if(K.active){if(Os)return s.pinch>.57?(Os.closed&&Pr(),Th(),!0):(!K.close&&s.size>Os.size*1.36&&Pr(Os.p),K.close||WM(Os,r,o),!0);if(K.hover=Cp()&&!K.close?Eo($e.leafAt(r,o)?.page||0):0,s.pinch<.3){if(K.close)return Os={p:K.close,size:s.size,closed:!0},!0;let a=GM(r,o);return a&&(Os={...a,size:s.size}),!0}return!1}if(!Ft&&!zr()&&!Yi()&&Mt!=="spine"&&!yr){let a=$e.hit((1-i[8].x)*innerWidth,i[8].y*innerHeight);a&&(Es[a.side>0?1:0]=.085*a.u)}return!1},next:()=>LM(1),prev:()=>LM(-1),spread:n=>{vh()&&(n?kr():Ep(!1,!0))},finish:()=>{vh()&&ft.goal!=="closed"&&k0()},zoom:n=>{vh()&&!ps&&!ft.finale&&To(Gt*n)},paused:FM,status:(n,e)=>{X("handstatus").textContent=n||"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430",X("handstatus").dataset.state=e,(e==="off"||e==="error")&&(Sp(!1),FM(!1)),(e==="ready"||e==="tracking")&&Lr.active&&X("cam").hidden&&Sp(!0)}}),ea=null;Dt("startcam",async()=>{if(ea||Lr.active){ea=null,Lr.stop();return}let n=ea={};X("startcam").textContent="\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C";try{let e=await Lr.start();ea===n&&e&&X("cam").hidden&&Sp(!0)}catch(e){if(ea!==n)return;console.error(e),Sp(!1),X("handstatus").dataset.state="error",X("handstatus").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."}finally{ea===n&&(ea=null)}});Dt("freeze",()=>Lr.resume());Dt("stopmini",()=>Ys("handpanel"));Dt("rehearse",async()=>{Fr.matches&&Ys("help"),Mt!=="orbit"&&await Yn({mode:"orbit",page:ct,look:Ht}),Mt==="orbit"&&!document.body.classList.contains("clean")&&Ao()});var wi=X("touch"),Xs=new Map,ER=lv(),qi=null,Bs=null,Ml=0;function cb(){let[n,e]=Array.from(Xs.values());return{d:Math.hypot(n.x-e.x,n.y-e.y),x:(n.x+e.x)/2,y:(n.y+e.y)/2}}function J0(){Il(),(K.held||K.scrubbing||K.preview!=null)&&Th(),Ft?.held&&(Ft=null,Pn()),qi=null,Bs=null,Xs.clear(),wi.style.cursor=""}function CR(n,e,t){let i=e-n.x,s=t-n.y;return n.hit?um(i,s,n.hit.axis):{across:i,down:s}}wi.oncontextmenu=n=>n.preventDefault();wi.onpointerdown=n=>{if(ne)return;if(ft.finale){ft.goal==="closed"&&So();return}if(ps||on||Oi||Ft&&!Ft.held)return;let e=n.clientX,t=n.clientY;if(Up(),wi.setPointerCapture(n.pointerId),Xs.set(n.pointerId,{x:e,y:t}),Xs.size===2){(K.held||K.scrubbing||K.preview!=null)&&Th(),Ft?.held&&(Ft=null,Pn()),Bs=cb(),qi=null,Ml=0;return}if(Xs.size!==1)return;let i=Mt==="spine"&&gs==="top"||Yi(),s=Mn()&&!ms()&&(Mt!=="spine"||i)?$e.hit(e,t,i,n.pointerType==="touch"?14:7):null,r=K.active&&!!K.close&&vn.zoom>1.015,o=n.button===2||n.shiftKey||n.button===1||r,a=Mn()&&(n.altKey||Gs),c="orbit";o||!Mn()?c="pan":!a&&s?c=i?Yi()?"orbit":"cover":"paper":!a&&Gt>=1.55&&Mt!=="orbit"&&(c="pan"),Mt==="orbit"&&fc(!1);let l=performance.now();qi={id:n.pointerId,x:e,y:t,lastX:e,lastY:t,pan:o,detail:r,sample:l,distance:0,speed:0,threshold:n.pointerType==="touch"?7:4,type:c,hit:s,moved:!1},K.browsing&&!o&&Cp()?qi.leaf=XM(e,t,K.close||$e.leafAt(e,t)?.page):K.active&&!o?qi.leaf=GM(e,t):ms()&&!o&&In.expanded===1&&ft.goal==="out"&&(qi.print=$e.leafAt(e,t)?.facing,Il()),(c==="paper"||c==="cover")&&_r(!1)};function lb(n){if(ps||ne)return;let e=n.clientX,t=n.clientY;if(!Xs.has(n.pointerId)){if(Cp()&&!K.close&&!Os){K.hover=Eo($e.leafAt(e,t)?.page||0),wi.style.cursor=K.hover?"pointer":"grab",Tt=!0;return}if(!K.active&&ms()&&In.expanded===1&&ft.goal==="out"&&n.pointerType!=="touch"){yo={x:e,y:t,ms:yo?.ms??42};return}if(Mn()&&!Ft&&n.pointerType==="mouse"){let c=Mt==="spine"&&gs==="top"||Yi(),l=!zr()&&!Gs&&!n.altKey&&(Mt!=="spine"||c)?$e.hit(e,t,c):null;wi.style.cursor=n.shiftKey?"move":l?!c&&jl(l)?l.side*(l.v-.5)>0?"nesw-resize":"nwse-resize":c||l.u>.75?"pointer":"ew-resize":"grab"}return}if(Xs.set(n.pointerId,{x:e,y:t}),Xs.size===2&&Bs){let c=cb();To(Gt*c.d/Math.max(1,Bs.d),c.x,c.y),ms()?(vn.panX+=c.x-Bs.x,vn.panY+=c.y-Bs.y):(oi+=c.x-Bs.x,ai+=c.y-Bs.y),Bs=c,Tt=!0;return}let i=qi;if(!i||n.pointerId!==i.id)return;let s=e-i.x,r=t-i.y;if(!i.moved&&Math.hypot(s,r)<i.threshold)return;let{across:o,down:a}=CR(i,e,t);if(!i.moved){if(Ml=0,i.print&&ft.goal==="out"&&!K.active&&!n.altKey){let c=ft.target==="wave"&&In.weights[2]===1,l=ft.target==="tunnel"&&In.weights[1]===1,u=l||innerWidth/innerHeight<.88;(c||l)&&(u?Math.abs(r)>=Math.abs(s):Math.abs(s)>=Math.abs(r))&&(i.seeking={start:c?In.clock:In.travel,vertical:u,span:c?9.52:Math.PI/.236})}i.type==="paper"?(i.type=ov(i.hit,s,r),i.type==="fold"?($n.play("fold",i.hit.side*.7),oa=(i.hit.side<0?"L":"R")+(i.hit.v>.5?"T":"B"),Ul(),i.start=di("fold")):i.type==="flip"&&(i.dir=o<0?1:-1,i.span=Math.max(100,Math.min(i.hit.axis.span,innerWidth*1.2)),i.target=Nr(i.dir),Xn(i.target)&&!ib(i.target)&&Promise.all(Cs(i.target).filter(Xn).map(Rs)).then(()=>{qi===i&&!on&&X0(i)}).catch(()=>{}))):i.type==="orbit"&&tr&&(tr=!1,Nl(),Vn(!0))}if(i.moved=!0,ms()){if(i.seeking){let c=i.seeking;ft.seek(c.start+c.span*(c.vertical?-r/innerHeight:s/innerWidth)),In=ft.tick(0),wi.style.cursor="grabbing"}else i.leaf?WM(i.leaf,e,t):i.pan||K.active?(Ws=null,vn.panX+=e-i.lastX,vn.panY+=t-i.lastY):(vn.ry+=(e-i.lastX)*.004,vn.rx+=(t-i.lastY)*.004);Tt=!0}else if(i.type==="riffle")i.steps=Math.min(9,Math.floor(Math.abs(a)/21)),yr||(Es[i.hit.side>0?1:0]=.135);else if(i.type==="fold"){let c=-i.hit.side*o+(i.hit.v>.5?1:-1)*a;Ch(i.start+c/Math.max(58,i.hit.axis.span*.245))}else if(i.type==="flip"){let c=performance.now(),l=-o*i.dir;if(l!==i.distance){let u=Math.max(8,c-i.sample);i.speed=(l-i.distance)/u,i.sample=c,i.distance=l}i.pending=!0,wi.style.cursor="grabbing"}else if(i.type==="pan")(!i.hit||i.pan||Gt>1.01)&&(oi+=e-i.lastX,ai+=t-i.lastY,Tt=!0);else if(i.type==="orbit"){if(!yr){let c=Math.min(.09,.0027*Math.hypot(e-i.lastX,t-i.lastY));Es[e>i.lastX?0:1]=c}_o=!1,si-=(e-i.lastX)*.007,ci=Mt==="orbit"?ci+(t-i.lastY)*.006:ri(ci+(t-i.lastY)*.006,0,1.374),Tt=!0}i.lastX=e,i.lastY=t}wi.onpointermove=lb;wi.onpointerleave=()=>{Il(),!K.held&&K.hover&&(K.hover=0,wi.style.cursor="",Tt=!0)};function ub(n,e=!1){if(!Xs.has(n.pointerId))return;let t=qi;if(!e&&t&&t.id===n.pointerId&&(n.clientX!==t.lastX||n.clientY!==t.lastY)&&lb(n),Xs.delete(n.pointerId),Xs.size<2&&(Bs=null),!t||n.pointerId!==t.id)return;if(qi=null,wi.style.cursor="",t.seeking){e&&(ft.seek(t.seeking.start),In=ft.tick(0),Tt=!0);return}if(K.active){if(t.detail&&!t.moved&&!e){Ih(dc);return}if(t.leaf?.browse){_R(t,n,e);return}if(e&&t.leaf){let a=K.leaf(t.leaf.p);a.dx=t.leaf.ox,a.dy=t.leaf.oy}t.leaf&&Th(),!t.moved&&!e&&!t.pan&&(K.close||t.leaf)&&Pr(t.leaf?.p);return}if(t.print&&!e&&!t.moved&&ms()){MR(t.print);return}if(t.type==="riffle"){!e&&t.steps&&(yl=t.steps*t.hit.side,$n.play("brush",t.hit.side*.53));return}if(t.type==="fold"){let a=di("fold"),c=e?t.start:a<.34?0:a*.82;yr?Ch(c):ta={p:Lh(),from:a,to:c,ms:0};return}let i=n.clientX-t.x,s=n.clientY-t.y,r=Math.abs(i)>36&&Math.abs(i)>Math.abs(s)*1.3;if(t.type==="flip"){let a=performance.now()-t.sample<100?t.speed:0,c=!e&&!ps&&Xn(t.target)&&cv(t.distance,t.span,a);if(!e&&t.pending&&!ps&&X0(t),Ft?.held){let l=Ft;if(e||ps||!c&&l.progress===0){Ft=null,Pn();return}l.held=!1,l.start=l.progress,l.finish=c?1:0,l.duration=135+Math.abs(l.finish-l.progress)*(c?465:370)}else c&&xr(t.dir);return}if(e||ps)return;if(t.type==="cover"&&(!t.moved||r)){Dp();return}if(t.type==="paper"){if(jl(t.hit)){$n.play("fold",t.hit.side*.65),oa=(t.hit.side<0?"L":"R")+(t.hit.v>.5?"T":"B"),Ul(),Ch(di("fold")>.4?0:.77);return}if(t.hit.u>.75){xr(t.hit.side);return}}if(!Mn()&&Gt<=1&&r){oi=ai=0,Tt=!0,xr(i<0?1:-1);return}if(t.moved)return;let o=performance.now();if(Ml&&o-Ml<340){Ml=0,ms()?vn.zoom>1.01?Ap():BM(2.1,n.clientX,n.clientY):Gt>1.01?To(1):To(2.05,n.clientX,n.clientY);return}Ml=o,!Mn()&&Gt<=1&&(t.x<innerWidth*.18||t.x>innerWidth*.82)&&xr(t.x<innerWidth/2?-1:1)}wi.onpointerup=n=>ub(n);wi.onpointercancel=wi.onlostpointercapture=n=>ub(n,!0);window.addEventListener("blur",J0);var ph=0,zM=0;wi.addEventListener("wheel",n=>{if(n.preventDefault(),ne||ps||qi||Bs||Oi||ft.finale)return;let e=n.deltaMode===1?16:n.deltaMode===2?innerHeight:1;if(K.active&&K.close&&vn.zoom>1.015&&!n.ctrlKey&&!n.metaKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)){Ws=null,vn.panX-=n.deltaX*e,vn.panY-=n.deltaY*e,Tt=!0;return}if(K.browsing&&!K.close&&!n.ctrlKey&&!n.metaKey){let t=performance.now(),i=(Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY)*e;(t-zM>180||i*ph<0)&&(ph=0),zM=t,ph+=ri(i,-104,104);let s=Math.trunc(ph/64);s&&(ph-=64*s,Ur(K.index+s));return}if(!n.ctrlKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)*1.25){let t=ER(n.deltaX*e,performance.now());t&&xr(t);return}Ft||To(Gt*Math.exp(ri(-n.deltaY*e*(n.ctrlKey?.009:.0015),-.4,.4)),n.clientX,n.clientY)},{passive:!1});window.addEventListener("resize",()=>{$e?.resize(),Tt=!0});window.addEventListener("keydown",n=>{if(X("linkSheet").open||Oi||!_l)return;if(ne){[" ","Escape","ArrowLeft","ArrowRight"].includes(n.key)&&n.preventDefault(),n.key==="Escape"?El():n.key===" "?X("pause40").click():n.key==="ArrowRight"?yp(1):n.key==="ArrowLeft"&&yp(-1);return}if(n.key==="Escape"){X("thumbs").hidden?Fr.matches&&!X("help").hidden?Ys("help"):X("lightMenu").hidden?K.close?Pr():ft.goal==="closed"||ms()?So():document.body.classList.contains("clean")?Ao():Object.keys(cc).forEach(Ys):Dl(!1):ob();return}let e=n.key.toLowerCase(),t=K.active&&["f","\u0430","enter"," "].includes(e),i=K.browsing&&(n.target===X("browseScrub")&&(t||["arrowleft","arrowright","pageup","pagedown","home","end"].includes(e))||n.target===X("shapeAmount")&&t);if(!(n.key===" "&&n.target?.tagName==="BUTTON"&&!zr()||!i&&["INPUT","TEXTAREA","SELECT"].includes(n.target?.tagName)||n.target?.isContentEditable||!X("thumbs").hidden||n.ctrlKey||n.metaKey||n.altKey)){if(t){if(n.preventDefault(),n.repeat)return;e==="enter"?Rp():e===" "?Pr():HM();return}if(Mn()&&(n.code==="KeyC"||e==="c"||e==="\u0441"||n.code==="KeyX"||e==="x"||e==="\u0447")){n.preventDefault(),n.repeat||(n.code==="KeyC"||e==="c"||e==="\u0441"?k0():xR());return}if(ft.finale){ft.goal==="closed"&&!n.repeat&&So();return}if(["arrowleft","arrowright","pageup","pagedown"," ","home","end"].includes(e)&&n.preventDefault(),Mt==="spine"&&(e===" "||e==="enter")){Dp();return}e==="arrowright"||e==="pagedown"?xr(1):e==="arrowleft"||e==="pageup"?xr(-1):e==="home"?K.active?Ur(1):Cl(1,!1):e==="end"?K.active?Ur(K.count):Cl(Xt,!1):e===" "?X(ms()?"motion":"play").click():e==="0"?(tr=!1,Nh(),Mt==="studio"&&Vn(!0)):e==="t"||e==="\u0435"?eb():e==="="||e==="+"?To(Gt*1.23):e==="-"?To(Gt/1.23):e==="h"||e==="\u0440"?Ao():e==="g"||e==="\u043F"?zh():/^[1-8]$/.test(e)&&Mn()&&(la(+e-1,!1),Vn())}});function hb(n){Tp(0),X("loading").hidden=!0,X("error").querySelector("p").textContent=n,X("error").hidden=!1,X("retry").onclick=()=>location.reload()}function fb(){let{title:n,author:e,settings:t}=Ge;X("bookTitle").textContent=X("edition").textContent=n,X("brand").title=[n,e].filter(Boolean).join(" \xB7 "),X("byline").textContent=e,X("byline").hidden=!e,X("stockName").textContent=_i[t.paper].label+" \xB7 "+t.design.weight+" \u0433/\u043C\xB2";let i=kx(t.design.scenes)||40,s=lM(i,!0),r=X("play40");r.title="\u041F\u043E\u043A\u0430\u0437 \xB7 "+s,r.setAttribute("aria-label",r.title),r.lastChild?.nodeType===3&&(r.lastChild.nodeValue="\u041F\u043E\u043A\u0430\u0437 "+s),X("linkHint").hidden=Ge.preview,X("loading").firstElementChild.textContent=n}var kM=0,vl=new Map;async function RR(n){let e=++kM;if(!n?.token||ds||!Ge?.preview)return;let t=()=>e!==kM||ds||ne&&!ne.paused||!!ne?.editing,i=Ge.settings.design;if(!i.scenes.length||(await kp(),!$e||t()))return;let s=lh(i.scenes,Rc(ar(Xt,!1,Sn))),r=JSON.stringify({...Ge.settings,design:{...i,scenes:null}});for(let o=0;o<i.scenes.length;o++){if(t())return;let a=s.evaluate(s.times[o]+i.scenes[o].seconds*.5),c=r+JSON.stringify([s.times[o],i.scenes[o-1],i.scenes[o]]);try{if(!vl.has(c)){if(gr(a.s)&&!await Ph())continue;let l=sa(a),u=l.filter(f=>!Bn.has(f));if(await Promise.all([$e.ready(a.s.light),...l.map(Rs)]),t()||!$e)return;let h=ct;try{$e.light(a.s.light,1.05),$e.output(352,198),Ah(a),V0(a,s.times[o]+a.s.seconds*.5,null),vl.set(c,$e.canvas.toDataURL("image/webp",.84)),vl.size>64&&vl.delete(vl.keys().next().value)}finally{ct=h,$e.output(),ne?.shot?($e.light(ne.shot.s.light,1.05),Ah(ne.shot),ZM()):($e.light(Ht,di("exposure")),Pn(),Mn()&&ac());let f=new Set([1,...Xr(ct,Xt,Sn),...ne?.shot?sa(ne.shot):[]]);if(!on&&!Ft)for(let d of u)!f.has(d)&&Math.abs(d-ct)>4&&hc(d);Tt=!0}await new Promise(f=>requestAnimationFrame(f))}if(t())return;parent.postMessage({type:"sdvig-thumb",token:n.token,index:o,url:vl.get(c)},location.origin)}catch(l){console.warn("\u041F\u0440\u0435\u0432\u044C\u044E \u0441\u0446\u0435\u043D\u044B",l)}}}var mh=0,Rl,gh;function db(n){if(!(!Ge.preview||!$e)){if(n?.action==="snapshot"){let e=Math.round(innerWidth*(n.vertical?1:.5)),t=Math.round(innerHeight*(n.vertical?.5:1)),i=Math.min(2,devicePixelRatio||1);document.body.classList.add("studio-clean");try{$e.output(Math.round(e*i),Math.round(t*i)),ac(),parent.postMessage({type:"sdvig-reference",url:$e.canvas.toDataURL("image/webp",.94)},location.origin)}finally{$e.output(),document.body.classList.remove("studio-clean"),Tt=!0}return}["lights","select",""].includes(n)&&(Rl??(Rl=Mx(()=>$e,()=>Ge.settings,(e,t)=>{t?($e.lamps(e),Tt=!0):parent.postMessage({type:"sdvig-adjust",data:e},location.origin)})),Rl.show(n))}}async function IR(n){let e=performance.now();try{for(;Oi||on||Zi||ne?.loading;){if(performance.now()-e>3e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.");await new Promise(t=>setTimeout(t,30))}if(!Mn()||!$e)throw Error("\u041E\u0442\u043A\u0440\u043E\u0439 3D-\u0432\u0438\u0434 \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.");if(ds)throw Error("\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430.");await $e.ready(ne?.shot?.s.light??Ht),db(n)}catch(t){$i(t.message||"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442."),parent.postMessage({type:"sdvig-reference",url:null},location.origin)}}async function PR(n){let e=[];try{if(await kp(),$e&&await Ph()){let t=ss;t?.proofs&&(t.analysis??(t.analysis=aM(t.proofs,()=>t===ss)),e=await t.analysis)}}catch{}parent.postMessage({type:"sdvig-analysis",token:n,metrics:e},location.origin)}async function LR(n){if(n.source!==window.parent||n.origin!==location.origin)return;if(gh&&n.data?.cmd!=="cancel-export"&&await gh,n.data?.type==="sdvig-guides"&&n.data.data?.action==="snapshot"&&Ge?.preview)return gh=IR(n.data.data).finally(()=>{gh=null}),gh;if(n.data?.type==="sdvig-guides"&&Ge?.preview)return db(n.data.data);if(n.data?.type==="sdvig-analyse"&&Ge?.preview)return PR(n.data.data?.token);if(n.data?.type==="sdvig-thumbnails"&&Ge?.preview)return RR(n.data.data);if(n.data?.type==="sdvig-clean"&&Ge?.preview){document.body.classList.toggle("studio-clean",!!n.data.value),Tt=!0;return}if(n.data?.type==="sdvig-move"&&Ge?.preview)return $M(n.data.data);if(n.data?.type!=="sdvig-preview")return;if(ds&&n.data.cmd==="cancel-export"){ds.userCancel=!0,ds.cancel=!0;return}if(ds&&n.data.cmd!=="export"){if(!n.data.cmd&&n.data.destination==null){let g=Cc({...Ge.settings,...n.data.settings},Sn,Xt);if(JSON.stringify(g)===JSON.stringify(Ge.settings))return}ds.cancel=!0,ds.userCancel=!1}let{title:e,author:t,settings:i,destination:s}=n.data;Rl?.active&&(s!=null||n.data.cmd&&n.data.cmd!=="guides")&&Rl.show("");let r=Ge.settings;typeof e=="string"&&(Ge.title=e.trim()||"\u0411\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F"),typeof t=="string"&&(Ge.author=t.trim());let o=Ge.settings=Cc({...r,...i},Sn,Xt);fb();let a=o.design;ne&&JSON.stringify(a)!==JSON.stringify(r.design)&&n.data.cmd!=="pause"&&(ne.editing&&a.scenes[ne.editing.index]?(ne.custom=lh(a.scenes,Rc(ar(Xt,!1,Sn))),ne.duration=ne.custom.duration,!ne.loading&&ne.shot&&(ne.shot=ne.custom.evaluate(ne.t))):mc());let c=JSON.stringify(a.leaves)!==JSON.stringify(r.design.leaves);if(c){let g=Di;Di=u0(a,Sn,Xt);for(let[x,m]of Bn)m.map&&(g.has(x)||Di.has(x))&&Mp(m,x)}a.forces.paper&&a.forces.settle&&(!r.design.forces.paper||!r.design.forces.settle)&&ft.active&&!K.active&&!ne&&(ft.relaunch(),In=ft.tick(0),Dr());let l=["weight","wear","ribbon","ribbonColor","finish","strength","media","lamps","key","rim","skin","fiber","diffusion","scatter","placed","inertia","fanCount","threadVisible","forces","path","stage","build"].some(g=>JSON.stringify(a[g])!==JSON.stringify(r.design[g]));(c||l||["paper","binding","bindingType","thread"].some(g=>o[g]!==r[g]))&&($e?.finish(_i[o.paper],o),Mn()&&$e&&Pn()),Dh(),o.light!==r.light&&la(Wr(o).look,!1);let h=s===-3?!["studio","spine"].includes(Mt)||Ui.active()||on||Ft:Number.isInteger(s)&&s>=-2&&s<=Xt&&(s<=0||!["studio","read"].includes(Mt)||Oi||Ui.active()||on||Ft||!Cs(ct).includes(s)),f=o.vellum.join()!==r.vellum.join(),d=(a.diffusion!==r.design.diffusion||o.translucency!==r.translucency||o.vellumInk!==r.vellumInk)&&o.vellum.length;if(f||d){ss&&(ss=null,$e?.unmount());for(let[g,x]of Bn)f&&(o.vellum.includes(g)||r.vellum.includes(g))?g===1||Cs(ct).includes(g)?SR(g):hc(g):d&&x.film&&x.proofs&&(Ac(x.print,x.proofs,o,x.image,x.film),x.map&&(Mp(x,g),x.map.needsUpdate=!0,x.map.userData.raw.needsUpdate=!0,x.map.userData.raw.userData.transmission=o.translucency/100))}if(h)return mh++,Yn(s===-2?{mode:"studio",page:ct===1&&Xt>1?2:ct,one:!1,look:Ht}:s>0?{mode:Mt==="read"?"read":"studio",page:s,one:!1,look:Ht}:{mode:"spine",page:ct,look:Ht,focus:s===-1?"head":"seam"},!0);if(f||d){if(Ui.active()||zr()||Oi||on||Ft){if(o.view===r.view&&o.start===r.start)return Yn(zp(),!0)}else if(f){let g=++mh,x=[...new Set([...Xr(ct,Xt,Sn),1])];try{await Promise.all(x.map(Rs))}catch{$i("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u0430\u043B\u044C\u043A\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435.");return}if(g!==mh)return;Mt==="read"?QM():Pn(),W0(),Pp()}else Mn()&&Pn();Tt=!0}if(!n.data.cmd&&(o.start!==r.start||o.view!==r.view)){let g=++mh;if(await Yn(Wr(o),!0),g!==mh)return;o.light!==Ge.settings.light&&la(Wr(Ge.settings).look,!1)}if(n.data.cmd){await DR(n.data.cmd,n.data.data);return}Oi||wp()}async function DR(n,e){if(n==="export")return bR(e);if(n==="grab"){if(!ne?.custom||!ne.shot||ne.loading||!Ge.preview)return;ne.paused=!0,bo();let{s:i,index:s}=ne.shot,r=ri((ne.t-ne.custom.times[s])/i.seconds,0,1);parent.postMessage({type:"sdvig-moment",index:s,at:r},location.origin);return}if(n==="scrub"){if(!Number.isInteger(e?.index)||!Ge.settings.design.scenes[e.index])return;(!ne?.custom||ne.editing||ne.shot?.index!==e.index)&&await NM("cue",e.index),ne?.custom&&(ne.paused=!0,Eh(ne.custom.times[e.index]+ri(e.at,0,.999999)*Ge.settings.design.scenes[e.index].seconds));return}if(n==="drop"){(!ft.active||ne||K.active)&&await Yn({mode:"orbit",page:ct,look:Ht,angle:"wave"},!0),ft.relaunch(),In=ft.tick(0),Dr(),Tt=!0;return}if(n==="layout"){if(e!=="book"&&!hi.includes(e)&&!Kl(e))return;if(Rl?.show(""),ne&&mc(),Mt!=="orbit"||Ui.active()||on||Oi||Ft)return Yn({mode:"orbit",page:ct,look:Ht,angle:e==="book"?"spread":e},!0);if(e==="book"){So(),Vn(!0);return}return kr(e)}if(n==="macro"){if(ne&&El(),e==="thread")return Yn({mode:"spine",page:ct,look:Ht,focus:"macro"},!0);await Yn({mode:"studio",page:ct===1&&Xt>1?2:ct,look:Ht,one:!1},!0),$e&&(tr=!0,ci=.25,si=0,Gt=8,oi=-1.05*innerHeight*Gt/5.4,ai=0,Tt=!0,X("zoom").textContent="800%");return}if(n==="rig")return $M(e);if(n==="play"||n==="from"||n==="cue"||n==="stop"||n==="pause")return NM(n,e);if(ne&&El(),n==="capture"){if(Mt!=="studio"){$i("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442\u043A\u0440\u043E\u0439 \u0440\u0430\u043A\u0443\u0440\u0441 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u0430");return}window.parent.postMessage({type:"sdvig-camera",index:e,camera:{yaw:si,tilt:ci,zoom:Gt,x:oi/innerWidth,y:ai/innerHeight}},location.origin);return}if(n==="frame"||n==="wing"){(Mt!=="studio"||!Cs(ct).includes(e)||n==="frame")&&await Yn({mode:"studio",page:e,one:!1,look:Ht},!0),n==="wing"&&$e?.extras.wing(Di.get(e)?.page);return}if(n==="edge"){await Yn({mode:"spine",page:ct,look:Ht,focus:"case"},!0),Zn=null,si=1.28,ci=1.22,Gt=1.13,Tt=!0;return}if(n==="endpaper"){await Yn({mode:"studio",page:e,one:!1,look:Ht},!0),Vs=e,Pn(),Dh();return}if(n==="jacket"&&Mt==="spine"){X("unwrap").click();return}await Yn({mode:"spine",page:ct,look:Ht,focus:n==="back"?"back":n==="spine"?"seam":"case"},!0),n==="jacket"&&X("unwrap").click()}function UR(){if(Ge.preview||!Hr(Ge.settings))return;X("stitchChoice").hidden=!1;function n(e){Ge.settings.design.threadVisible=e,xc("[data-sewing]","sewing",+e),$e&&($e.finish(_i[Ge.settings.paper],Ge.settings),Mn()&&Pn()),Tt=!0}n(new URLSearchParams(location.search).get("thread")!=="0");for(let e of Si("[data-sewing]"))e.onclick=()=>n(e.dataset.sewing==="1")}async function NR(){try{Ge=await Vx(new URLSearchParams(location.search)),Ge.settings.bindingType==="open"&&qs("curve",0),{total:Xt,source:Mh,split:Sn,firstPage:er=1}=Ge,UR(),document.body.classList.toggle("editing",!!Ge.preview);let n=!Ge.preview&&_x(new URLSearchParams(location.search));if(n&&(document.body.dataset.player=n.skin,n.accent)){let e=new N(...new at(n.accent).toArray()).dot(new N(.2126,.7152,.0722));document.body.style.setProperty("--player-accent",n.accent),document.body.style.setProperty("--player-ink",e>.179?"#101012":"#fff")}if(Di=u0(Ge.settings.design,Sn,Xt),Ge.trim=await Hx(Ge),Tl=Ge.trim.w/Ge.trim.h,document.documentElement.style.setProperty("--trim",String(Tl)),X("pageSize").textContent=Ax(Ge.trim),Tp=Gx(Ge),fb(),await ab(),(Ge.hideMenu||n?.hideMenu)&&document.body.classList.add("clean"),!X("error").hidden)return;requestAnimationFrame(U0),Ge.preview&&window.parent!==window&&(window.addEventListener("message",LR),addEventListener("keydown",e=>{((e.metaKey||e.ctrlKey)&&["KeyK","KeyZ"].includes(e.code)||e.code==="Escape")&&(e.code!=="Escape"&&e.preventDefault(),parent.postMessage({type:"sdvig-shortcut",code:e.code,shift:e.shiftKey},location.origin))},!0),window.parent.postMessage({type:"sdvig-ready",trim:Ge.trim},location.origin))}catch(n){console.warn(n),hb(n.name==="PublicationError"?n.message:"\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.")}}NR();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
