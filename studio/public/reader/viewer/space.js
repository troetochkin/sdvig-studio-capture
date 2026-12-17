"use strict";(()=>{var Tb=Object.defineProperty;var Ab=(n,e,t)=>e in n?Tb(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Mx=(n,e,t)=>Ab(n,typeof e!="symbol"?e+"":e,t);function Rc(n,e=!1){let t=Array.isArray(e?.slots)?e.slots.length:n;return!Number.isFinite(t)||t<1?1:Math.max(1,Math.ceil(t/2))}var Xl=n=>Math.max(1,n)/63;function Yp(n,e){let t=Math.round(n*Math.max(0,Math.min(1,e)));return{left:t,right:n-t}}function bx(n,e){let t=n.filter(c=>c.mat==="\u0421\u0440\u0435\u0437");if(!t.length||t.length===e)return n;let i=t.map(c=>{let l=c.p.filter((u,h)=>h%3===2);return[Math.min(...l),Math.max(...l)]}),s=Math.min(...i.map(c=>c[0])),o=(Math.max(...i.map(c=>c[1]))-s)/e,a=Array.from({length:e},(c,l)=>{let u=Math.min(t.length-1,Math.floor((l+.5)*t.length/e)),h=t[u],[f,d]=i[u],g=Math.max(1e-8,d-f);return{...h,p:h.p.map((x,m)=>m%3===2?s+l*o+(x-f)/g*o*(l===e-1?1:.977):x)}});return[...n.filter(c=>c.mat!=="\u0421\u0440\u0435\u0437"),...a]}var rr={gravity:"\u0413\u0440\u0430\u0432\u0438\u0442\u0430\u0446\u0438\u044F",explode:"\u0412\u0437\u0440\u044B\u0432-\u0441\u0445\u0435\u043C\u0430",gallery:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F",layers:"\u0421\u043B\u043E\u0438",custom:"\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F",accordion:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",sphere:"\u0421\u0444\u0435\u0440\u0430",cascade:"\u041A\u0430\u0441\u043A\u0430\u0434",vortex:"\u0412\u0438\u0445\u0440\u044C",dna:"\u0414\u041D\u041A",mobius:"\u041B\u0435\u043D\u0442\u0430 \u041C\u0451\u0431\u0438\u0443\u0441\u0430",petals:"\u0426\u0432\u0435\u0442\u043E\u043A",solar:"\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",rain:"\u0414\u043E\u0436\u0434\u044C",flock:"\u0420\u043E\u0439",domino:"\u0414\u043E\u043C\u0438\u043D\u043E",rooms:"\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",stairs:"\u0411\u0435\u0441\u043A\u043E\u043D\u0435\u0447\u043D\u0430\u044F \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430",cube:"\u041A\u0443\u0431",drain:"\u0412\u043E\u0434\u043E\u0432\u043E\u0440\u043E\u0442",float:"\u041D\u0435\u0432\u0435\u0441\u043E\u043C\u043E\u0441\u0442\u044C",burst:"\u0412\u0437\u0440\u044B\u0432 \u0438\u0437 \u043A\u043E\u0440\u0435\u0448\u043A\u0430",fabric:"\u0422\u043A\u0430\u043D\u044C",path:"\u0422\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u044F"},Eb={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",cloth:"\u0422\u043A\u0430\u043D\u044C",vinyl:"\u0412\u0438\u043D\u0438\u043B",metal:"\u041C\u0435\u0442\u0430\u043B\u043B",plastic:"\u041F\u043B\u0430\u0441\u0442\u0438\u043A",board:"\u0424\u0430\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u043A\u0430\u0440\u0442\u043E\u043D"},Cb=[0,0,1,1],Qt=(n,e,t,i)=>Number.isFinite(n)?+Math.min(t,Math.max(e,n)).toFixed(4):i,Zp=n=>Qt(n,0,1,0);function ya(n={},e=!0){let t=Cb.map((s,r)=>Qt(n?.curve?.[r],0,1,s)),i=new Map;if(Array.isArray(n?.points))for(let s of n.points.slice(0,16)){if(!Number.isFinite(s?.at)||!Number.isFinite(s.v))continue;let r=Zp(s.at);i.set(r,{at:r,v:Qt(s.v,0,e?1:2,1)})}return{curve:t,points:[...i.values()].sort((s,r)=>s.at-r.at)}}function Rb(n){return{camera:ya(n?.camera),book:ya(n?.book),light:ya(n?.light,!1),sound:ya(n?.sound,!1),stock:ya(n?.stock),binding:ya(n?.binding),set:ya(n?.set)}}function Ib(n,[e,t,i,s]){if(n<=0||n>=1||e===t&&i===s)return n;let r=(c,l,u)=>c*(3*(1-c)*((1-c)*l+c*u)+c*c),o=0,a=1;for(let c=0;c<17;c++){let l=(o+a)*.5;r(l,e,i)<n?o=l:a=l}return r((o+a)*.5,t,s)}function Tr(n,e,t=!0){if(!n)return t?e:1;let i={at:0,v:t?0:1},s={at:1,v:1};for(let r of n.points)if(r.at<=e)i=r;else{s=r;break}return i.at===e||s.at<=i.at?i.v:i.v+(s.v-i.v)*Ib((e-i.at)/(s.at-i.at),n.curve)}function ql(n={}){return{x:Qt(n?.x,-8,8,-3),y:Qt(n?.y,-8,8,2),z:Qt(n?.z,.5,8,5),gain:Qt(n?.gain,0,2,1)}}function $p(n={}){return{page:Qt(Math.round(n.page),1,600,1),x:Qt(n.x,-10,10,0),y:Qt(n.y,-7,7,0),z:Qt(n.z,-14,12,0),scale:Qt(n.scale,.15,3,1),angle:Qt(n.angle,-180,180,0),tilt:Qt(n.tilt,-85,85,0)}}function Pb(n={}){return{paper:n?.paper===!0,collisions:n?.collisions!==!1,sag:Qt(n?.sag,0,100,60),shadows:Qt(n?.shadows,0,100,68),settle:n?.settle===!0,drop:Qt(n?.drop,1,18,4),gravity:Qt(n?.gravity,-100,100,0),wind:Qt(n?.wind,0,100,0),heading:Qt(n?.heading,-180,180,0),noise:Qt(n?.noise,0,100,0),tether:Qt(n?.tether,0,100,0),x:Qt(n?.x,-100,100,0),y:Qt(n?.y,-100,100,0),z:Qt(n?.z,-12,12,0),spring:Qt(n?.spring,0,100,0),lag:Qt(n?.lag,-100,100,0),spin:Qt(n?.spin,-180,180,0),axis:["x","y","z"].includes(n?.axis)?n.axis:"y",depth:Qt(n?.depth,0,200,100),manual:n?.manual===!0,progress:Qt(n?.progress,0,100,100)}}function Lb(n){if(!Array.isArray(n))return[];let e=[];for(let t of n.slice(0,320)){if(!Array.isArray(t)||!Number.isFinite(t[0])||!Number.isFinite(t[1]))continue;let i=Zp(t[0]),s=Zp(t[1]),r=e.at(-1);(!r||Math.hypot(i-r[0],s-r[1])>.001)&&e.push([i,s])}return e}function wx(n,e){let t=new Map;if(Array.isArray(n.placed))for(let i of n.placed.slice(0,300))Number.isInteger(i?.page)&&i.page<=e&&i.page>0&&t.set(i.page,$p(i));return{forces:Pb(n.forces),path:Lb(n.path),threadVisible:n.threadVisible!==!1,skin:typeof n.skin=="string"&&Object.hasOwn(Eb,n.skin)?n.skin:"paper",lamps:n.lamps===!0,key:ql(n.key),rim:ql(n.rim??{x:2,y:4,z:2}),placed:[...t.values()],scatter:Qt(n.scatter,0,100,50),inertia:Qt(n.inertia,0,100,48),fanCount:Qt(Math.round(n.fanCount),1,4,1),diffusion:Qt(n.diffusion,0,100,45),fiber:Qt(n.fiber,0,100,40)}}function Jp(n){return{tracks:Rb(n.tracks),dof:Qt(n.dof,0,100,0),blur:Qt(n.blur,0,100,0),lock:n.lock===!0,fx:Qt(n.fx,0,100,50),fy:Qt(n.fy,0,100,50)}}var qR={wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",ring:"\u041E\u0440\u0431\u0438\u0442\u0430",table:"3D-\u0441\u0442\u043E\u043B",...rr};var Db={glass:"\u0421\u0442\u0435\u043A\u043B\u043E",ink:"\u0413\u0440\u0430\u0444\u0438\u0442",light:"\u0421\u0432\u0435\u0442\u043B\u0430\u044F"},Ub=n=>typeof n=="string"&&/^#[a-f\d]{6}$/i.test(n)?n.slice(1):"",Nb=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function Sx(n){if(n.get("embed")!=="1")return null;let e=n.get("skin"),t=Ub("#"+n.get("accent"));return{skin:Nb(Db,e)?e:"glass",hideMenu:n.get("menu")==="0",accent:t?"#"+t:""}}var Yh=n=>Math.min(.95,Math.max(.05,n)),ko=(n,e={},t="")=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))i.setAttribute(s,r);return i.textContent=t,i};function Tx(n,e,t){let i=ko("div",{class:"authorGuides"}),s=ko("div",{class:"guideBar"}),r=ko("div",{class:"guideBox"}),o=ko("div",{class:"guideMarks"}),a="",c=new Set,l=null,u=!0,h=[],f=0;i.append(o,r,s),r.hidden=!0,i.hidden=!0,document.body.appendChild(i);let d=S=>({x:S.clientX/innerWidth,y:S.clientY/innerHeight}),g=S=>(S*100).toFixed(3)+"%",x=(S,E,w)=>{S.style.left=g(E),S.style.top=g(w)};function m(S,E,w,b=!1){let C=ko("button",{type:"button"},S);w!=null&&C.setAttribute("aria-pressed",String(w)),C.onclick=E,C.disabled=b,s.appendChild(C)}function p(){s.replaceChildren(),a==="lights"&&s.appendChild(ko("span",{},"\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0441\u0432\u0435\u0442\u0430")),a==="select"&&(s.appendChild(ko("span",{},c.size?"\u0412\u044B\u0431\u0440\u0430\u043D\u043E \xB7 "+c.size:"\u041E\u0431\u0432\u0435\u0434\u0438 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B")),m("\u041F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",()=>y("y"),null,c.size<2),m("\u041F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",()=>y("x"),null,c.size<2),m("\u0421\u0435\u0442\u043A\u0430",()=>{u=!u,p()},u),m("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C",()=>{let S=e().design.placed.filter(E=>!c.has(E.page));t({placed:S}),c.clear(),p()},null,!c.size)),m("\u0413\u043E\u0442\u043E\u0432\u043E",()=>_(""))}function _(S){a=S,c.clear(),l=null,i.hidden=!a,r.hidden=!0,p(),M(),document.body.classList.toggle("editing-guides",!!S)}function v(S){let E=new Map(e().design.placed.map(w=>[w.page,w]));for(let w of h)if(c.has(w.page)){let b=$p(S(w.p));E.set(b.page,b)}t({placed:[...E.values()].slice(0,300)})}function y(S){let E=h.filter(b=>c.has(b.page));if(!E.length)return;let w=E.reduce((b,C)=>b+C.p[S],0)/E.length;v(b=>({...b,[S]:u?Math.round(w*4)/4:w}))}function M(){if(!a||!n()||l)return;o.replaceChildren();let S=(E,w,b,C,I)=>{let U=ko("button",{"data-id":C,"aria-pressed":String(I),"aria-label":b},b);x(U,E,w),o.appendChild(U)};if(a==="lights")for(let E of["key","rim"]){let{x:w,y:b}=n().lampPoint(E);S(Yh(w),Yh(b),E==="key"?"\u0420\u0438\u0441\u0443\u044E\u0449\u0438\u0439":"\u041A\u043E\u043D\u0442\u0440\u043E\u0432\u043E\u0439",E,E==="key")}else{h=n().anchors();for(let E of h)E.x>=0&&E.x<=1&&E.y>=0&&E.y<=1&&S(E.x,E.y,String(E.page),E.page,c.has(E.page))}}function T(){!a||f||(f=requestAnimationFrame(()=>{f=0,M()}))}return i.onpointerdown=S=>{if(s.contains(S.target))return;let E=d(S),w=S.target.closest("button"),b=w?.dataset.id;if(!(a==="lights"&&!b))if(S.preventDefault(),i.setPointerCapture(S.pointerId),a==="lights")l={kind:"light",id:b,el:w,pos:E};else if(b){let C=Number(b);S.shiftKey&&c.has(C)?c.delete(C):(!S.shiftKey&&!c.has(C)&&c.clear(),c.add(C)),l={kind:"move",pos:E},p()}else S.shiftKey||c.clear(),l={kind:"rect",pos:E,add:new Set(c)},r.hidden=!1,x(r,E.x,E.y),r.style.width=r.style.height="0"},i.onpointermove=S=>{if(!l||!i.hasPointerCapture(S.pointerId))return;let{kind:E,pos:w}=l,b=d(S);if(E==="light"){x(l.el,Yh(b.x),Yh(b.y));let C=n().planePoint(b.x,b.y,.16);C&&t({[l.id]:ql({...e().design[l.id],x:C.x,y:C.y}),lamps:!0},!0)}else if(E==="move")for(let C of o.children)c.has(+C.dataset.id)&&(C.style.translate=(b.x-w.x)*innerWidth+"px "+(b.y-w.y)*innerHeight+"px");else{let C=Math.min(b.x,w.x),I=Math.min(b.y,w.y),U=Math.abs(b.x-w.x),k=Math.abs(b.y-w.y);x(r,C,I),r.style.width=g(U),r.style.height=g(k),c=new Set(l.add);for(let z of h)z.x>=C&&z.x<=C+U&&z.y>=I&&z.y<=I+k&&c.add(z.page);for(let z of o.children)z.setAttribute("aria-pressed",String(c.has(+z.dataset.id)));p()}},i.onpointerup=S=>{if(!l)return;let{kind:E,pos:w}=l,b=d(S);if(E==="move"&&Math.hypot(w.x-b.x,w.y-b.y)>.002&&v(C=>{let I=n().planePoint(w.x,w.y,C.z,!0),U=n().planePoint(b.x,b.y,C.z,!0);if(!I||!U)return C;let k=z=>{let O=C[z]+U[z]-I[z];return u?Math.round(O*4)/4:O};return{...C,x:k("x"),y:k("y")}}),E==="light"){let C=n().planePoint(b.x,b.y,.16);C&&t({[l.id]:ql({...e().design[l.id],x:C.x,y:C.y}),lamps:!0})}l=null,r.hidden=!0,p(),T()},i.onpointercancel=()=>{l=null,r.hidden=!0,T()},{show:_,update:T,get active(){return a}}}function Ax(n){if(!n.length)throw Error("\u041F\u0443\u0441\u0442\u043E\u0439 PDF");if(n.every(s=>!s))return{format:"single",total:n.length};if(n.every(Boolean))return{format:"spread",total:n.length*2};if(!n[0]&&n.slice(1).every(Boolean))return{format:"mixed",total:n.length*2-1};let e=[],t=[null],i=[];for(let[s,r]of n.entries()){let o=t.length,a=r?[o,o+1]:[o],c=e.length;e.push(r?o:0,a.at(-1)),i.push(a);for(let l of a)t.push({ix:s,pair:r,right:l!==o,slot:c})}return{format:"rows",rows:i,layers:t,slots:e,total:t.length-1}}function _a(n,e){return n?.layers?n.layers[e]:n==="mixed"?{ix:Math.floor(e/2),pair:e>1,right:e%2===1&&e>1}:{ix:n?Math.floor((e-1)/2):e-1,pair:!!n,right:!!n&&e%2===0}}function Oo(n,e){return n?.layers?n.layers[e].slot:n===!0?e-(e-1)%2:e-e%2}function Ar(n,e){return n?.slots?n.slots[e]||0:e}function Kp(n,e,t){let i=Oo(n,e);return n?.rows?n.rows[i/2+t]?.[0]||0:t>0?i+2:i<=1?0:Math.max(1,i-2)}function jp(n,e,t){if(!Number.isInteger(e)||e<1||e>t)return[];let i=Oo(n,e),s=Ar(n,i)!==e,r=Ar(n,i+(s?2:-1));return(s?[e,r]:[r,e]).filter(o=>o>0&&o<=t)}function Ex(n,e,t){return[...new Set(e.flatMap(i=>jp(n,i,t)))].sort((i,s)=>i-s)}function Fb(n,e,t,i){let s=Oo(n,e),r=Ar(n,s)!==e,o=s+Number(r),a=r?1:-1,c=u=>{let h=Ar(n,o+u*a);return h>0&&h<=t?h:0},l=c(2);return{reverse:c(1),below:l,deep:l&&i.includes(l)?c(4):0}}function Yl(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}async function zb(n,e,{split:t,source:i,fit:s}){let{ix:r,pair:o,right:a}=_a(t,n),{canvas:c}=await i.render(r,Math.max(120,e*(o?2:1)));try{return s(c,o,a,e)}finally{c.width=c.height=1}}async function Zl(n,e,t,i,s){let{split:r,total:o}=t,a=Fb(r,n,o,i.vellum),c={nextIsFilm:i.vellum.includes(a.below)};for(let[l,u]of Object.entries(a)){if(!u)continue;let h=Math.min(l==="deep"?228:l==="reverse"?510:765,Math.max(52,Math.round(e*.48))),f=s?s[u-1]:await zb(u,h,t),d=Yl(h,Math.min(1800,Math.max(1,Math.round(h*f.height/f.width)))),g=d.getContext("2d");l==="reverse"&&(g.translate(h,0),g.scale(-1,1)),g.imageSmoothingQuality="high",g.drawImage(f,0,0,h,d.height),s||(f.width=f.height=1),c[l]=d}return c}function kb(n,e){let t=e==="white",i=e==="opaque";for(let s=0;s<n.length;s+=4){let r=255-Math.min(n[s],n[s+1],n[s+2]);if(r<=3){n[s+3]=0;continue}let o=r/255;if(t)n[s]=255,n[s+1]=254,n[s+2]=249,n[s+3]=243*o;else if(i)n[s+3]=255*Math.min(1,o*3.8);else{let a=1-(n[s]*.2126+n[s+1]*.7152+n[s+2]*.0722)/255;n[s+3]=o*(168+80*a);for(let c=0;c<3;c++)n[s+c]=255-(255-n[s+c])/o}}return n}function Qp(n,e){let t=Yl(n.width,n.height),i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,t.width,t.height);return kb(s.data,e),i.putImageData(s,0,0),t}function Ic(n,e,t,i=Yl(n.width,n.height),s=null){let{width:r,height:o}=n,a=i.getContext("2d"),c=t.translucency/100,l=t.vellumInk;(!e.ink||e.mode!==l)&&(e.ink=Qp(n,l),e.verso=e.reverse&&Qp(e.reverse,l),e.mode=l);let u=s||Yl(r,o),h=u.getContext("2d");h.save(),h.clearRect(0,0,r,o),h.fillStyle="#f7f8f6",h.globalAlpha=1-c,h.fillRect(0,0,r,o),e.verso&&(h.globalAlpha=c*(l==="white"?.74:.53),h.drawImage(e.verso,0,0,r,o)),h.globalAlpha=1,h.drawImage(e.ink,0,0),h.restore(),a.save(),a.fillStyle="#faf9f7",a.fillRect(0,0,r,o),a.imageSmoothingQuality="high";let f=d=>{let g=(t.design?.diffusion??45)/100;if(!g)return d;let x=Yl(Math.max(32,Math.round(d.width/(1+g**2*11))),Math.max(32,Math.round(d.height/(1+g**2*11))));return x.getContext("2d").drawImage(d,0,0,x.width,x.height),x};return e.deep&&(a.drawImage(e.deep,0,0,r,o),a.globalAlpha=1-c*.84,a.fillStyle="#f9faf8",a.fillRect(0,0,r,o),a.globalAlpha=1),e.below&&(e.nextIsFilm?((!e.nextInk||e.nextMode!==l)&&(e.nextInk=Qp(e.below,l),e.nextMode=l),a.drawImage(e.nextInk,0,0,r,o)):a.drawImage(f(e.below),0,0,r,o)),a.drawImage(u,0,0),a.restore(),s||(u.width=u.height=1),i}async function Cx(n,e,t,i){if(!i.vellum.includes(n))return e;let s=await Zl(n,e.width,t,i),r=Ic(e,s,i);return e.width=e.height=1,r}var Gr=.7070707070707071;function $l(n){return n&&[n.w,n.h].every(e=>Number.isFinite(e)&&e>0&&e<1e5)&&n.w/n.h>=.02&&n.w/n.h<=50}function Rx(n,e){let t=new Map;n.forEach(({width:s,height:r},o)=>{let a=s*25.4/72/(e[o]?2:1),c=r*25.4/72;if(!$l({w:a,h:c}))return;let l=[Math.round(a),Math.round(c)].join(","),u=t.get(l)||{w:+a.toFixed(3),h:+c.toFixed(3),count:0};u.count+=e[o]?2:1,t.set(l,u)});let[i]=[...t.values()].sort((s,r)=>r.count-s.count);return i?{w:i.w,h:i.h,mixed:[...t.values()].some(s=>Math.abs(s.w-i.w)>.8||Math.abs(s.h-i.h)>.8)}:null}function Ix(n){if(!$l(n))return"\u0424\u043E\u0440\u043C\u0430\u0442 PDF";if(n.estimated)return"\u041F\u0440\u043E\u043F\u043E\u0440\u0446\u0438\u0438 "+(n.w/n.h).toFixed(2).replace(".",",")+" \xD7 1";let e=i=>String(Math.abs(i-Math.round(i))<.14?Math.round(i):Math.round(i*10)/10).replace(".",","),t=[[210,297,"\u04104"],[148,210,"\u04105"],[297,420,"\u04103"],[105,148,"\u04106"]].find(([i,s])=>Math.abs(i-Math.min(n.w,n.h))<.45&&Math.abs(s-Math.max(n.w,n.h))<.45);return(t?t[2]+" \xB7 ":"")+e(n.w)+" \xD7 "+e(n.h)+" \u043C\u043C"}function Zh(n,e){let t=Math.max(1,Math.min(n,Math.floor((n>800?2600:n*2.7)*e),Math.round(n*Math.sqrt(e/Gr))));return{w:t,h:Math.max(1,Math.round(t/e))}}function Px(n){let e=n/Gr;return{x:Math.min(e,1),y:Math.min(1,1/e)}}var Pc=Object.freeze({version:"c4e4b05e3f84",title:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D \u043A\u0430\u043A \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0435\u0439",author:"\u041C\u0430\u0440\u0438\u043D\u0430 \u0423\u0441\u0442\u0438\u043D\u043E\u0432\u0441\u043A\u0430\u044F",total:127,width:1600,height:2240,columns:4,thumbWidth:300,thumbHeight:420,trim:{w:282.222,h:395.111},contentsPage:4,spread:116,flight:100});function Ob(){let{version:n,total:e,columns:t,thumbWidth:i,thumbHeight:s}=Pc,r=t*t,o=new Map;function a(u){let h=new Image;return h.decoding="async",h.src="demo/"+n+"/"+u+".webp",h.decode().then(()=>h)}function c(u){if(o.has(u))return o.get(u);let h=a("sheet-"+u).catch(f=>{throw o.get(u)===h&&o.delete(u),f});return o.set(u,h),o.size>2&&o.delete(o.keys().next().value),h}function l(u){if(!Number.isInteger(u)||u<0||u>=e)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430")}return{count:e,async size(u){return l(u),{width:Pc.width,height:Pc.height}},async render(u,h){l(u);let f=h<=640,d=await(f?c(Math.floor(u/r)):a(String(u+1).padStart(3,"0"))),g=document.createElement("canvas"),x=g.width=f?i:d.naturalWidth,m=g.height=f?s:d.naturalHeight,p=f?u%t*x:0,_=f?Math.floor(u%r/t)*m:0;return g.getContext("2d",{alpha:!1}).drawImage(d,p,_,x,m,0,0,x,m),{canvas:g}},releaseThumbs(){o.clear()},close(){o.clear()}}}function em(n){let{version:e,total:t,title:i,author:s,trim:r,flight:o}=Pc;return{preview:!1,id:null,contents:Vb,demo:"sdvig",versionId:e,title:i,author:s,firstPage:2,settings:n({view:"orbit",start:o,paper:"silk",bindingType:"open",light:"studio",translucency:15},!1,t),source:Ob(),total:t,split:!1,trim:{...r},sheets:Array(t).fill(!1),estimated:!1}}var Bb=[[5,"\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435. \u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u044F",134,96],[7,"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430",134,136],[9,"\u0427\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438",134,176],[11,"\u041A\u0430\u043A \u0441\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0444\u043E\u0440\u043C\u044B",134,216],[13,"\u0420\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0433\u043E \u0434\u0438\u0437\u0430\u0439\u043D\u0430 \u0438 \u0435\u0433\u043E \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u044F\u0437\u044B\u043A\u0430",254,278],[15,"\u0414\u043E \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430. \u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C",254,318],[23,"\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430",254,358],[32,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B",254,398],[43,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435",254,438],[51,"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435",254,478],[61,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u0433\u043B\u0430\u0432\u0435",254,518,57],[62,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0432 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u043A\u0435",366,576],[63,"\u041F\u0440\u0430\u0432\u0438\u043B\u0430, \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435 \u0438 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F",366,616],[69,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0431\u0443\u043A\u0432",366,656],[79,"\u041C\u043E\u0434\u0443\u043B\u0438 \u0438 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u0442\u0435\u043A\u0441\u0442\u0430",366,696],[91,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u0443\u0447\u0430\u0441\u0442\u0438\u0435 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F",366,736],[101,"\u041D\u0435\u0439\u0440\u043E\u0441\u0435\u0442\u0438 \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u0437\u043D\u0430\u043A\u043E\u0432",366,776],[112,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0433\u043B\u0430\u0432\u0435",110,816,72],[113,"\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B",110,889],[116,"\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0442\u043E\u0433",110,929],[119,"\u0421\u043F\u0438\u0441\u043E\u043A \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0445 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432",110,969],[123,"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439",110,1009]];function Vb(n,e,t){let i=e.indexOf(Pc.contentsPage);if(i<0)return;let s=document.createElement("nav");s.className="demo-toc",s.setAttribute("aria-label","\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u043A\u043D\u0438\u0433\u0438");for(let[r,o,a,c,l=40]of Bb){let u=document.createElement("a"),h=r-r%2;u.href=t?"#reading/"+r:"#reading/"+h+"-"+(h+1),u.title=o+" \xB7 "+r,u.setAttribute("aria-label",u.title),u.draggable=!1,u.style.left=100*(i+a/800)/e.length+"%",u.style.top=100*c/1120+"%",u.style.width=100*(755-a)/(800*e.length)+"%",u.style.height=100*l/1120+"%",s.append(u)}n.append(s)}var nm={open:["\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u043A\u0440\u044B\u0448\u043A\u0438"],staples:["\u0421\u043A\u043E\u0431\u044B","\u0414\u0432\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0441\u043A\u043E\u0431\u044B \u043F\u043E \u0441\u0433\u0438\u0431\u0443"],singer:["\u0417\u0438\u043D\u0433\u0435\u0440","\u0427\u0430\u0441\u0442\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u0447\u043A\u0430 \u043F\u043E \u043A\u043E\u0440\u0435\u0448\u043A\u0443"],knot:["\u0421\u0442\u0435\u0436\u043E\u043A \u0438 \u0443\u0437\u0435\u043B\u043E\u043A","\u0425\u043B\u043E\u043F\u043A\u043E\u0432\u044B\u0439 \u0448\u043D\u0443\u0440 \u0441 \u0434\u0432\u0443\u043C\u044F \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u043C\u0438 \u043A\u043E\u043D\u0446\u0430\u043C\u0438"],glue:["\u041A\u043B\u0435\u0435\u0432\u043E\u0439 \xB7 \u041A\u0411\u0421","\u041F\u0440\u044F\u043C\u043E\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0441 \u0431\u0438\u0433\u043E\u0432\u043A\u043E\u0439 \u0443 \u043E\u0431\u043B\u043E\u0436\u043A\u0438"],otabind:["\u041E\u0442\u0430\u0431\u0438\u043D\u0434","\u041A\u043E\u0440\u0435\u0448\u043E\u043A \u043E\u0431\u043B\u043E\u0436\u043A\u0438 \u043E\u0442\u0441\u0442\u0430\u0451\u0442 \u043E\u0442 \u0431\u043B\u043E\u043A\u0430"],case5:["\u0422\u0432\u0451\u0440\u0434\u044B\u0439 \u2116 5","\u0422\u043A\u0430\u043D\u0435\u0432\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u0438 \u0442\u0440\u0438 \u043B\u0435\u043D\u0442\u044B \u043B\u044F\u0441\u0441\u0435"],case8:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 8","\u041E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0430 \u043D\u0430 \u043A\u043E\u0440\u0435\u0448\u043A\u0435 \u0438 \u0434\u0432\u0435 \u0436\u0451\u0441\u0442\u043A\u0438\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u043A\u0438"],case9:["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \u2116 9","\u041B\u044C\u043D\u044F\u043D\u0430\u044F \u043E\u043A\u0430\u043D\u0442\u043E\u0432\u043A\u0430 \u0431\u043B\u043E\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0430\u043A\u043B\u0430\u0434\u043D\u044B\u043C\u0438 \u043A\u0440\u044B\u0448\u043A\u0430\u043C\u0438"],flap:["\u0422\u0440\u0438 \u0441\u0433\u0438\u0431\u0430","\u0421\u0448\u0438\u0442\u044B\u0435 \u0442\u0435\u0442\u0440\u0430\u0434\u0438 \u0438 \u043E\u0431\u043B\u043E\u0436\u043A\u0430 \u0441 \u0437\u0430\u0433\u043D\u0443\u0442\u044B\u043C \u043A\u043B\u0430\u043F\u0430\u043D\u043E\u043C"],swiss:["\u0428\u0432\u0435\u0439\u0446\u0430\u0440\u0441\u043A\u0438\u0439","\u0411\u043B\u043E\u043A \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D \u043D\u0430 \u0437\u0430\u0434\u043D\u0435\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u043E\u0431\u043B\u043E\u0436\u043A\u0438. \u041F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E"],coptic:["\u041A\u043E\u043F\u0442\u0441\u043A\u0438\u0439","\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u0441\u0433\u0438\u0431\u044B \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u0446\u0435\u043F\u043E\u0447\u043A\u0430\u043C\u0438 \u0438\u0437 \u043D\u0438\u0442\u0435\u0439"],japanese:["\u042F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \xB7 \u0451\u0446\u0443\u043C\u044D-\u0442\u043E\u0434\u0437\u0438","\u0427\u0435\u0442\u044B\u0440\u0435 \u043F\u0440\u043E\u043A\u043E\u043B\u0430 \u0432\u0434\u043E\u043B\u044C \u043A\u0440\u0430\u044F. \u0428\u043D\u0443\u0440 \u043E\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \u0438 \u0443\u0433\u043B\u044B"],wire:["\u0414\u0432\u043E\u0439\u043D\u0430\u044F \u043F\u0440\u0443\u0436\u0438\u043D\u0430 \xB7 Wire-O","\u041F\u0430\u0440\u043D\u044B\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0435\u0442\u043B\u0438 \u0438 \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0430\u044F \u043F\u0435\u0440\u0444\u043E\u0440\u0430\u0446\u0438\u044F"],coil:["\u0421\u043F\u0438\u0440\u0430\u043B\u044C","\u041D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043D\u0430\u044F \u0441\u043F\u0438\u0440\u0430\u043B\u044C \u0438 \u043A\u0440\u0443\u0433\u043B\u044B\u0435 \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F"],screws:["\u0412\u0438\u043D\u0442\u044B","\u0422\u0440\u0438 \u043B\u0430\u0442\u0443\u043D\u043D\u044B\u0435 \u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u043D\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0439 \u043F\u043B\u0430\u043D\u043A\u0435 \u0443 \u043A\u0440\u0430\u044F"]},Hb=new Set(["open","singer","knot","flap","japanese","coptic"]),Gb=n=>Hb.has(n),Wr=n=>!!n&&Gb(n.bindingType)&&n.design?.threadVisible!==!1;var Wb={process:"\u0426\u0432\u0435\u0442",white:"\u0411\u0435\u043B\u0438\u043B\u0430",opaque:"\u0426\u0432\u0435\u0442 + \u0431\u0435\u043B\u0438\u043B\u0430"},tm={bindingType:"glue",thread:"#cd240b",vellum:[],translucency:74,vellumInk:"process"};function Lx(n,e){return{bindingType:typeof n.bindingType=="string"&&Object.hasOwn(nm,n.bindingType)?n.bindingType:tm.bindingType,thread:typeof n.thread=="string"&&/^#[a-f0-9]{6}$/i.test(n.thread)?n.thread:tm.thread,vellum:[...new Set((Array.isArray(n.vellum)?n.vellum:[]).filter(t=>Number.isInteger(t)&&t>=1&&t<=e))].sort((t,i)=>t-i),vellumInk:typeof n.vellumInk=="string"&&Object.hasOwn(Wb,n.vellumInk)?n.vellumInk:"process",translucency:Number.isFinite(n.translucency)?Math.round(Math.max(15,Math.min(95,n.translucency))):tm.translucency}}function im(n,e,t=Rc(e)){let i=["staples","singer","knot"].includes(n),s=Xl(t),r=["otabind","swiss","coptic","wire","coil"].includes(n),o=["japanese","screws"].includes(n),a=i?.286:{glue:.768,flap:.68,case5:1.28,case8:1.13,case9:.92,otabind:1.06,coil:.91,wire:1.08}[n]||1,c=a*(i?.1:["open","case5","case8","case9","screws"].includes(n)?.3:.15),l=c+(a-c)*s;return{leaves:t,cover:c,depth:l,pile:(i?.28:r?.78:n==="glue"?.87:1)*s,ridge:r?.19:i?.35:o?1.67:n==="glue"?1.66:1,open:o?.31:n==="glue"?.165:r?0:i?.08:n==="case5"?.09:.03,flexibility:r?1.07:o?.67:i?1.18:1,soft:i,pinned:o,flat:r}}var Xb={smooth:"\u041F\u043B\u0430\u0432\u043D\u043E",linear:"\u041B\u0438\u043D\u0435\u0439\u043D\u043E",arc:"\u041F\u043E \u043E\u0440\u0431\u0438\u0442\u0435",in:"\u0421 \u0440\u0430\u0437\u0433\u043E\u043D\u043E\u043C",out:"\u0421 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435\u043C",hold:"\u0421\u0442\u0443\u043F\u0435\u043D\u044C"},qb=20,Jl=(n,e,t,i=0)=>Number.isFinite(n)?Number(Math.min(t,Math.max(e,n)).toFixed(5)):i,rm=(n,e)=>n.map((t,i)=>t+e[i]),Ma=(n,e)=>n.map((t,i)=>t-e[i]),Xr=(n,e)=>n.map(t=>t*e),Kl=n=>Xr(n,1/(Math.hypot(...n)||1)),sm=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Yb=(n,e)=>n.reduce((t,i,s)=>t+i*e[s],0),Dx=(n,e)=>e.map((t,i)=>Jl(n?.[i],-68,68,t));function jl(n={}){let e=Dx(n.t,[0,0,0]),t=Dx(n.p,[0,0,8]);return Math.hypot(...Ma(t,e))<.09&&(t[2]=e[2]+(e[2]>0?-.1:.1)),{at:Jl(n.at,0,1),p:t,t:e,r:Jl(n.r,-1080,1080),f:Jl(n.f,9,450,45),aspect:Jl(n.aspect,.2,6,1.42),curve:typeof n.curve=="string"&&Object.hasOwn(Xb,n.curve)?n.curve:"smooth"}}function Nx(n){let e=new Map;if(Array.isArray(n))for(let t of n.slice(0,qb)){if(!t||!Array.isArray(t.p)||!Array.isArray(t.t)||!Number.isFinite(t.at))continue;let i=jl(t);e.set(i.at,i)}return Array.from(e.values()).sort((t,i)=>t.at-i.at)}function Ux(n,e,t,i,s){if(!(i>0&&s>0))return 0;let r=(e-n)/i,o=(t-e)/s;return r*o<=0?0:3*(i+s)/((2*s+i)/r+(2*i+s)/o)}function Zb(n,e,t){let i=Math.hypot(...n),s=Math.hypot(...e),r=Kl(n),o=Kl(e),a=Math.min(1,Math.max(-1,Yb(r,o))),c=Math.acos(a),l=Ma(o,Xr(r,a));return Math.hypot(...l)<1e-7&&(l=sm(r,Math.abs(r[1])<.9?[0,1,0]:[1,0,0])),Xr(rm(Xr(r,Math.cos(t*c)),Xr(Kl(l),Math.sin(t*c))),i+(s-i)*t)}function Fx(n,e){if(!n?.length)return null;let t=n.findIndex(x=>x.at>e);if(t<=0)return{...n[t===0?0:n.length-1],at:e};let i=n[t-1],s=n[t],r=n[t-2]||i,o=n[t+1]||s,a=s.at-i.at,c=(e-i.at)/a;if(i.curve==="hold")return{...i,at:e};let l=c*c*(3-2*c),u=i.curve==="linear"?c:i.curve==="in"?c*c:i.curve==="out"?1-(1-c)**2:l,h=(x,m,p,_)=>{let v=m+(p-m)*u;if(i.curve!=="smooth")return v;let y=r.curve==="smooth"?Ux(x,m,p,i.at-r.at,a):0,M=s.curve==="smooth"?Ux(m,p,_,a,o.at-s.at):0;return v+a*(y*c*(c-1)**2+M*c*c*(c-1))},f=x=>i[x].map((m,p)=>h(r[x][p],m,s[x][p],o[x][p])),d=f("t"),g=f("p");return(i.curve==="arc"||Math.hypot(...Ma(g,d))<.08)&&(g=rm(d,Zb(Ma(i.p,i.t),Ma(s.p,s.t),u))),{at:e,t:d,p:g,r:h(r.r,i.r,s.r,o.r),f:h(r.f,i.f,s.f,o.f),aspect:h(r.aspect,i.aspect,s.aspect,o.aspect),curve:i.curve}}function zx(n,e,t){return n.f*Math.tan(e*Math.PI/360)/12*Math.min(1,t/(n.aspect||t))}function om(n){let e=Kl(Ma(n.t,n.p)),t=Kl(sm(e,Math.abs(e[1])>.999999?[0,0,1]:[0,1,0])),i=sm(t,e),s=n.r*Math.PI/180;return{direction:e,right:rm(Xr(t,Math.cos(s)),Xr(i,Math.sin(s))),up:Ma(Xr(i,Math.cos(s)),Xr(t,Math.sin(s)))}}var Mi={silk:{label:"\u0421\u0430\u0442\u0438\u043D",color:16776956,shimmer:1,roughness:0,tooth:1,bulk:1},matte:{label:"\u041C\u0430\u0442\u043E\u0432\u0430\u044F",color:16251126,shimmer:.17,roughness:.235,tooth:1.75,bulk:1.06},warm:{label:"\u041A\u0440\u0435\u043C\u043E\u0432\u0430\u044F",color:16772819,shimmer:.48,roughness:.108,tooth:1.3,bulk:1.18},coated:{label:"\u041C\u0435\u043B\u043E\u0432\u0430\u043D\u043D\u0430\u044F",color:16580095,shimmer:1.18,roughness:-.052,tooth:.67,bulk:.87},offset:{label:"\u041E\u0444\u0441\u0435\u0442\u043D\u0430\u044F",color:16184814,shimmer:.09,roughness:.28,tooth:2.24,bulk:1.25},cotton:{label:"\u0425\u043B\u043E\u043F\u043E\u043A",color:16775660,shimmer:.18,roughness:.245,tooth:3.6,bulk:1.48},kraft:{label:"\u041A\u0440\u0430\u0444\u0442",color:13411448,shimmer:.095,roughness:.29,tooth:3.3,bulk:1.31},gloss:{label:"\u0413\u043B\u044F\u043D\u0435\u0446",color:16777215,shimmer:1.82,roughness:-.205,tooth:.38,bulk:.83},linen:{label:"\u041B\u0451\u043D",color:15985624,shimmer:.45,roughness:.165,tooth:2.9,bulk:1.42}},$h={plain:"\u0411\u0435\u0437 \u043E\u0442\u0434\u0435\u043B\u043A\u0438",gold:"\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",silver:"\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",copper:"\u041C\u0435\u0434\u043D\u0430\u044F \u0444\u043E\u043B\u044C\u0433\u0430",relief:"\u041A\u043E\u043D\u0433\u0440\u0435\u0432",stamp:"\u0421\u043B\u0435\u043F\u043E\u0435 \u0442\u0438\u0441\u043D\u0435\u043D\u0438\u0435",varnish:"\u0412\u044B\u0431\u043E\u0440\u043E\u0447\u043D\u044B\u0439 \u043B\u0430\u043A"},Jh={stock:"\u041F\u043E \u0441\u0432\u0435\u0442\u0443",white:"\u0411\u0435\u043B\u0430\u044F \u0446\u0438\u043A\u043B\u043E\u0440\u0430\u043C\u0430",glass:"\u0421\u0442\u0435\u043A\u043B\u043E",steel:"\u0428\u043B\u0438\u0444\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043C\u0435\u0442\u0430\u043B\u043B",linen:"\u0422\u043A\u0430\u043D\u044C",stone:"\u0411\u0435\u0442\u043E\u043D",wood:"\u0414\u0435\u0440\u0435\u0432\u043E",mirror:"\u0417\u0435\u0440\u043A\u0430\u043B\u043E",none:"\u0411\u0435\u0437 \u0441\u0442\u043E\u043B\u0430"},lm={stock:"\u041F\u043E \u0441\u0446\u0435\u043D\u0435",color:"\u0426\u0432\u0435\u0442",gradient:"\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442",photo:"\u0421\u0432\u043E\u0451 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435"},$b={none:"\u0411\u0435\u0437 \u043F\u043E\u0434\u0438\u0443\u043C\u0430",disc:"\u041A\u0440\u0443\u0433\u043B\u044B\u0439 \u043F\u043E\u0434\u0438\u0443\u043C",block:"\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0431\u043B\u043E\u043A",plate:"\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u0430\u044F \u0432\u0438\u0442\u0440\u0438\u043D\u0430"},Jb={paper:"\u0411\u0443\u043C\u0430\u0433\u0430",ink:"\u041A\u0440\u0430\u0441\u043A\u0430",foil:"\u041C\u0435\u0442\u0430\u043B\u043B\u0438\u043A",fade:"\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442",photo:"\u041F\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043E\u0431\u0440\u0435\u0437\u0435"},Kb={svg:"\u041A\u043E\u043D\u0442\u0443\u0440 SVG",none:"\u0411\u0435\u0437 \u0432\u044B\u0441\u0435\u0447\u043A\u0438",circle:"\u041A\u0440\u0443\u0433",window:"\u041E\u043A\u043D\u043E",oval:"\u041E\u0432\u0430\u043B",slot:"\u041F\u0440\u043E\u0440\u0435\u0437\u044C"},kx={cover:"\u041E\u0431\u043B\u043E\u0436\u043A\u0430",spine:"\u041A\u043E\u0440\u0435\u0448\u043E\u043A",end:"\u0421 \u0442\u043E\u0440\u0446\u0430",back:"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",open:"\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u0438\u0435",spread:"\u0420\u0430\u0437\u0432\u043E\u0440\u043E\u0442",over:"\u0421\u0432\u0435\u0440\u0445\u0443",turn:"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",wave:"\u0412\u043E\u043B\u043D\u0430",archive:"\u0410\u0440\u0445\u0438\u0432",tunnel:"\u0422\u043E\u043D\u043D\u0435\u043B\u044C",fan:"\u0412\u0435\u0435\u0440",ring:"\u041E\u0440\u0431\u0438\u0442\u0430",table:"3D-\u0441\u0442\u043E\u043B",...rr,close:"\u0417\u0430\u043A\u0440\u044B\u0442\u0438\u0435"},jb={still:"\u0421\u0442\u0430\u0442\u0438\u043A\u0430",in:"\u041D\u0430\u0435\u0437\u0434",out:"\u041E\u0442\u044A\u0435\u0437\u0434",arc:"\u041E\u0431\u043B\u0451\u0442",slide:"\u0421\u043A\u043E\u043B\u044C\u0436\u0435\u043D\u0438\u0435",swing:"\u041F\u043E \u0434\u0443\u0433\u0435",orbit:"\u041E\u0431\u043B\u0451\u0442 360\xB0"},Qb={fade:"\u0427\u0435\u0440\u0435\u0437 \u0447\u0451\u0440\u043D\u044B\u0439",cut:"\u0421\u043A\u043B\u0435\u0439\u043A\u0430",glide:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",morph:"\u0418\u0437 \u0440\u0430\u0437\u043B\u0451\u0442\u0430 \u0432 \u0440\u0430\u0437\u043B\u0451\u0442"};var ew=["front","back","spine","jacket","mask","music","backdrop","edge","frontEnd","rearEnd","sticker","caseArt"],_i=(n,e,t,i)=>Number.isFinite(n)?Math.max(e,Math.min(n,t)):i,an=(n,e,t,i)=>Math.round(_i(n,e,t,i)),Gi=(n,e,t)=>typeof e=="string"&&Object.hasOwn(n,e)?e:t,am=n=>typeof n=="string"&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(n)?n:"",or=(n,e)=>typeof n=="string"&&/^#[a-f0-9]{6}$/i.test(n)?n:e,cm=(n,e)=>Array.isArray(n)?n.filter(t=>t&&typeof t=="object").slice(0,e):[];function tw(n={}){return{ground:Gi(Jh,n?.ground,"stock"),sky:Gi(lm,n?.sky,"stock"),color:or(n?.color,"#f1ede5"),second:or(n?.second,"#837d76"),reflection:an(n?.reflection,0,100,65),window:Gi({none:1,panes:1,blinds:1},n?.window,"none"),drift:an(n?.drift,0,100,30),mount:Gi($b,n?.mount,"none"),standColor:or(n?.standColor,"#f3efe6"),height:an(n?.height,5,120,42),copies:an(n?.copies,1,7,1),stack:an(n?.stack,1,12,1),float:an(n?.float,0,100,0)}}function nw(n={}){return{corner:an(n?.corner,0,100,0),board:an(n?.board,0,100,0),edge:Gi(Jb,n?.edge,"paper"),ink:or(n?.ink,"#be482a"),tail:or(n?.tail,"#4033c4"),elastic:n?.elastic===!0,clip:n?.clip===!0,seal:n?.seal===!0,plastic:n?.plastic===!0,box:n?.box===!0,accent:or(n?.accent,"#dd442c"),boxColor:or(n?.boxColor,"#21334c"),slide:an(n?.slide,0,100,0)}}var iw=[24,35,50,85,100];function Ox(n={},e=600){let t=n.camera,{tracks:i,...s}=Jp(n);return{...s,keys:Nx(n.keys),move:Gi(jb,n.move,"in"),zoom:an(n.zoom,55,300,100),focal:iw.includes(n.focal)?n.focal:0,hand:an(n.hand,0,100,0),follow:n.follow===!0,focusA:an(n.focusA,0,e,0),focusB:an(n.focusB,0,e,0),camera:t&&typeof t=="object"?{yaw:_i(t.yaw,-30,30,0),tilt:_i(t.tilt,-7,7,.6),zoom:_i(t.zoom,.4,10,1),x:_i(t.x,-3,3,0),y:_i(t.y,-3,3,0)}:null}}function sw(n){return n&&typeof n=="object"?{x:_i(n.x,-4,4,0),y:_i(n.y,-4,4,0),yaw:_i(n.yaw,-40,40,0),tilt:_i(n.tilt,-9,9,0),zoom:_i(n.zoom,.1,42,1)}:null}function rw(n={},e=600){let t=n.grade||{},i=n.still,s=new Map;for(let r of cm(n.bank,3))Number.isInteger(r.slot)&&r.slot>=0&&r.slot<3&&s.set(r.slot,{slot:r.slot,...Ox(r,e)});return{...Ox(n,e),tracks:Jp(n).tracks,kind:Gi(kx,n.kind,"spread"),page:an(n.page,1,e,1),seconds:+_i(n.seconds,1,45,5).toFixed(3),light:an(n.light,0,7,5),background:or(n.background,"#000000"),join:Gi(Qb,n.join,"fade"),speed:an(n.speed,40,220,100),slot:an(n.slot,0,2,0),bank:[...s.values()],rate:an(n.rate,10,200,100),reverse:n.reverse===!0,loop:n.loop===!0,bpm:n.bpm?an(n.bpm,40,240,120):0,beat:an(n.beat,0,100,30),still:i&&typeof i=="object"?{at:_i(i.at,0,1,.5),start:_i(i.start,0,1440,0),length:_i(i.length,1,45,5),kind:Gi(kx,i.kind,""),page:an(i.page,1,e,1),clock:_i(i.clock,0,1620,0),age:_i(i.age,0,45,0),book:_i(i.book,0,1,1),pose:sw(i.pose)}:null,grade:{paper:Gi(Mi,t.paper,""),finish:Gi($h,t.finish,""),binding:or(t.binding,""),type:Gi(nm,t.type,""),ground:Gi(Jh,t.ground,""),tint:or(t.tint,""),scatter:_i(t.scatter,-1,100,-1)}}}function ow(n={},e=600){return{fold:Gi({wing:1,concertina:1,pocket:1,poster:1,photo:1,card:1},n.fold,"wing"),flex:an(n.flex,0,100,50),crease:an(n.crease,0,100,0),page:an(n.page,1,e,1),shape:Gi(Kb,n.shape,"none"),x:an(n.x,5,95,58),y:an(n.y,5,95,48),size:an(n.size,5,84,38),width:an(n.width,35,100,100),height:an(n.height,35,100,100),wing:an(n.wing,0,95,0),art:am(n.art),stencil:am(n.stencil),paper:Gi(Mi,n.paper,""),weight:n.weight?an(n.weight,60,350,140):0}}function Bx(n={},e=600){return n=n||{},{...wx(n,e),stage:tw(n.stage),build:nw(n.build),weight:an(n.weight,60,350,140),finish:Gi($h,n.finish,"plain"),strength:an(n.strength,0,100,80),wear:an(n.wear,0,100,0),ribbon:an(n.ribbon,0,e,0),ribbonColor:or(n.ribbonColor,"#da3524"),media:Object.fromEntries(ew.map(t=>[t,am(n.media?.[t])])),leaves:cm(n.leaves,48).filter(t=>t.page>=1&&t.page<=e).map(t=>ow(t,e)),repeat:n.repeat===!0,scenes:cm(n.scenes,32).map(t=>rw(t,e)),volume:an(n.volume,0,100,50),fx:n.fx!==!1}}function Vx(n,e=140,t=Mi.silk){let i=e/140,s=Math.max(.56,Math.min(1.75,i**.72*t.bulk));return{...n,depth:(n.cover??0)+(n.depth-(n.cover??0))*s,pile:n.pile*s,flexibility:n.flexibility*Math.pow(i,-.65),caliper:i*t.bulk}}function Hx(n){return n.reduce((e,t)=>e+t.seconds,0)}function Gx(n){let e=[0];for(let t of n)e.push(e.at(-1)+t.seconds);return e}function Kh(n,e,t){let i=Math.max(0,Math.min(n.length-1,e.findLastIndex(s=>s<=t)));return{index:i,scene:n[i],progress:_i((t-e[i])/n[i].seconds,0,1,0)}}var Ql=class extends Error{constructor(){super(...arguments);Mx(this,"name","PublicationError")}};var Wx={studio:1,soft:4,contrast:0},um=[...Object.keys(rr),"show","fan","ring","wave","tunnel","table","archive"],aw=["case","studio","read","orbit",...um];function cw(n={},e=1){let{paper:t,light:i,binding:s,start:r,view:o}=n;return{design:Bx(n.design,e),paper:typeof t=="string"&&Object.hasOwn(Mi,t)?t:"silk",light:Object.hasOwn(Wx,i)?i:"studio",binding:typeof s=="string"&&/^#[a-f0-9]{6}$/i.test(s)?s:"#142544",start:Math.min(e,Math.max(0,Number.isFinite(Number(r))&&r!=null&&r!==""?Math.round(Number(r)):1)),view:aw.includes(o)?o:"case",...Lx(n,e)}}function Lc(n,e,t){let i=cw(n,t);return i.vellum=Ex(e,i.vellum,t),i}function qr({view:n,start:e,light:t}){return{mode:n==="case"?"spine":um.includes(n)?"orbit":n,page:e,look:Wx[t],one:!1,focus:"case",angle:um.includes(n)?n:"spread"}}function lw({count:n,split:e}){if(!Number.isInteger(n)||n<1||n>300||!Array.isArray(e)||n!==e.length||e.some(s=>typeof s!="boolean"))throw new Ql("\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446");let t=Ax(e),i=t.format==="rows"?t:t.format==="mixed"?"mixed":t.format==="spread";return{total:t.total,split:i}}function uw(n,e,t){let i=new Map,s=new Map;function r(o,a){let c=a==="hd"?s:i;if(c.has(o))return c.get(o);let l=new Image;l.decoding="async",l.src="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(o),kind:a});let u=l.decode().then(()=>l).catch(h=>{throw c.get(o)===u&&c.delete(o),h});return c.set(o,u),c.size>(a==="hd"?2:16)&&c.delete(c.keys().next().value),u}return{count:t,async size(o){let a=await r(o+1,"mini");return{width:a.naturalWidth,height:a.naturalHeight}},async render(o,a){if(!Number.isInteger(o)||o<0||o>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let c=await r(o+1,a<=640?"mini":"hd"),l=document.createElement("canvas");return l.width=c.naturalWidth,l.height=c.naturalHeight,l.getContext("2d",{alpha:!1}).drawImage(c,0,0),{canvas:l}}}}var jh;function hw(){return window.PDFEngine?Promise.resolve(window.PDFEngine):(jh||(jh=new Promise((n,e)=>{let t=document.createElement("script");t.src="viewer/pdf_engine.js",t.onload=()=>n(window.PDFEngine),t.onerror=()=>{jh=null,e(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u043E\u0434\u0443\u043B\u044C \u0447\u0442\u0435\u043D\u0438\u044F PDF."))},document.head.appendChild(t)})),jh)}function fw(n,e,t){let i=new Map,s=!1;function r(){for(let[a,c]of i){if(!s&&i.size<=3)break;c.users===0&&(i.delete(a),c.loading.then(l=>l.close()).catch(()=>{}))}}async function o(a){let c="/api?"+new URLSearchParams({op:"asset",...n,versionId:e,index:String(a),kind:"sheet"}),[l,u]=await Promise.all([hw(),fetch(c).then(h=>{if(!h.ok)throw Error("\u042D\u0442\u043E\u0442 \u0432\u044B\u043F\u0443\u0441\u043A \u0443\u0436\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.");return h.arrayBuffer()})]);return l.open(new Uint8Array(u))}return{count:t,size(a){return this.render(a,0)},async render(a,c){if(s||!Number.isInteger(a)||a<0||a>=t)throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430");let l=Math.floor(a/6),u=i.get(l)||{loading:o(l),users:0};i.delete(l),i.set(l,u),u.users++;try{let h=await u.loading;return c?await h.render(a%6,c,{previewOnly:!0}):await h.size(a%6)}catch(h){throw i.get(l)===u&&i.delete(l),u.users===1&&u.loading.then(f=>f.close()).catch(()=>{}),h}finally{u.users--,r()}},async close(){s=!0,r()}}}function dw(n,e){let t=document.getElementById("accessGate"),i=t.querySelector("input"),s=t.querySelector("[role=alert]"),r=t.querySelector("button"),o=t.querySelector("a");o.hidden=window.parent===window;let a=new URL(location.href);return a.searchParams.delete("embed"),o.href=a.href,t.hidden=!1,i.focus(),new Promise(c=>{t.onsubmit=async l=>{if(l.preventDefault(),!r.disabled){s.textContent="",r.disabled=!0;try{let u=await fetch("/api?op=unlock",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,password:i.value})});if(!u.ok){s.textContent=(await u.json()).error||"\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B.",i.select();return}let h=await e();if(h.status===403){s.textContent="\u0420\u0430\u0437\u0440\u0435\u0448\u0438 cookies \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0441\u0430\u0439\u0442\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0443 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u043E\u043A\u043D\u0435.";return}t.hidden=!0,i.value="",t.onsubmit=null,c(h)}catch{s.textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435."}finally{r.disabled=!1}}}})}async function Xx(n){if(typeof document<"u"&&document.documentElement?.dataset?.edition==="sdvig"){let l=em(Lc);return l.standalone=!0,l.settings.view="case",l.settings.start=l.firstPage,l}let e=n.get("preview"),t=n.get("id");if(!e&&!t&&n.get("demo")==="sdvig")return em(Lc);if(!e&&!t)throw new Ql("\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043A\u043D\u0438\u0433\u0443 \u043D\u0435\u043F\u043E\u043B\u043D\u0430\u044F.");let i=e?{preview:e}:{id:t},s=()=>fetch("/api?"+new URLSearchParams({op:"manifest",...i}),{cache:"no-store"}),r=await s();if(!e&&r.status===403&&typeof document<"u"&&(r=await dw(t,s)),!r.ok)throw new Ql(r.status===401||r.status===403?"\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 \u0441\u0442\u0443\u0434\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A.":"\u041A\u043D\u0438\u0433\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0430\u0432\u0442\u043E\u0440 \u0437\u0430\u043A\u0440\u044B\u043B \u0434\u043E\u0441\u0442\u0443\u043F.");let o=await r.json(),{total:a,split:c}=lw(o);if(!e&&o.download&&typeof document<"u"){let l=document.getElementById("downloadPdf");l.href="/api?"+new URLSearchParams({op:"download",id:t,versionId:o.versionId}),l.hidden=!1}return{hideMenu:n.get("embed")==="1"&&n.get("menu")==="0",artwork:l=>"/api?"+new URLSearchParams({op:"art",...i,file:l}),preview:!!e,id:e?null:t,versionId:o.versionId,title:o.title||"\u041A\u043D\u0438\u0433\u0430",author:o.author||"",settings:Lc(o.settings,c,a),source:o.format==="sheets"?fw(i,o.versionId,o.count):uw(i,o.versionId,o.count),total:a,split:c,trim:o.trim,sheets:o.split,estimated:o.format!=="sheets"}}async function qx(n){if($l(n.trim))return n.trim;let{source:e,sheets:t}=n,i=[...new Set([0,1,Math.floor(t.length/2),t.length-1])].filter(o=>o<t.length),s=await Promise.all(i.map(o=>e.size(o).catch(()=>null))),r=Rx(s.map(o=>o||{}),i.map(o=>t[o]));return $l(r)?{...r,estimated:n.estimated}:{w:Gr,h:1,estimated:!0}}function Yx({id:n,versionId:e}){if(!n)return()=>{};let t=0,i=0,s=null,r=!1,o=!document.hidden,a=!0,c=(f,d)=>{fetch("/api?op=event",{method:"POST",keepalive:!0,headers:{"Content-Type":"application/json"},body:JSON.stringify({id:n,versionId:e,page:t,kind:f,seconds:d})}).catch(()=>{})};function l(){if(s===null)return;let f=Math.min(60,Math.floor((performance.now()-s)/1e3));f>0&&c("time",f),s=null}function u(){!t||!o||!a||s!==null||(r||(r=!0,c("open")),i!==t&&(c("visit"),i=t),s=performance.now())}function h(f){o=f,o?u():l()}return document.addEventListener("visibilitychange",()=>h(!document.hidden)),window.addEventListener("pagehide",()=>h(!1)),window.addEventListener("pageshow",()=>h(!document.hidden)),window.parent!==window&&"IntersectionObserver"in window&&(a=!1,new IntersectionObserver(([d])=>{a=d.isIntersecting,a?u():l()}).observe(document.documentElement)),setInterval(()=>{l(),u()},3e4),f=>{f!==t&&(l(),t=f,u())}}var fi=["archive","tunnel","wave",...Object.keys(rr)],pw=2350,mw=2380,ar=n=>Math.min(1,Math.max(0,n)),Ai=n=>Math.atan2(Math.sin(n),Math.cos(n)),Zx=(n,e)=>Math.max(3.99/e,5.68/n);function Qh(n,e,t){let i=n<=860&&(e>590||e>=n);return Math.max(.4,Math.min(.82,1-((i?251:156)+(t?52:0))/e))}function Ge(n){let e=ar(n);return e*e*(3-2*e)}function $x(n,e){let t=1-Ge(e/.26),i=Math.min(1.08,n),s=i*Math.pow(n/i,t);return{zoom:s,pan:t*s/n}}function Jx(n=!1){let e=0,t=0,i="wave",s=0,r=0,o=0,a=0,c="book",l=!n,u=1,h=fi.map(x=>+(x===i)),f=h,d=!1,g=1760;return{get target(){return i},get goal(){return c},get moving(){return l},get active(){return c==="out"||o>0},get finale(){return c==="closed"||a>0},get running(){return d?!1:c==="closed"?a<1:c==="out"?a>0||o<1||u<1||l:o>0||a>0},pause(){l=!l,d=!l&&c==="out"},relaunch(){t=e=0,l=!0,d=!1},show(x,m=null){fi.indexOf(x)!==-1&&(d=!1,(x!==i||c!=="out")&&(t=e+t*(1-Ge(u)),e=0),x!==i&&(f=h.slice(),u=o>0&&!n?0:1,i=x,u===1&&(h=fi.map(_=>+(_===x)))),c!=="out"&&(l=!n),c="out",m&&(s=m.clock,e=m.age??0,t=0,r=x==="tunnel"?m.travel:0,l=m.moving),n&&(o=1,a=0))},seek(x){c!=="out"||o<1||u<1||!Number.isFinite(x)||(i==="wave"&&(s=x),i==="tunnel"&&(r=x))},gather(x=!1,m=!1){d=!1,g=m?1150:1760,c=x?"closed":"book",n&&(o=0,a=x?1:0)},reset(){t=e=o=a=s=r=0,c="book",u=1,d=!1,h=fi.map(x=>+(x===i))},tick(x){if(d&&(x=0),c!=="closed"&&a>0?a=ar(a-x/1380):c!=="out"&&o>0?o=ar(o-x/g):c==="closed"?a=ar(a+x/mw):c==="out"&&(o=ar(o+x/pw)),u<1){u=ar(u+x/1450);let m=Ge(u);h=f.map((p,_)=>p+(+(fi[_]===i)-p)*m)}return l&&o>0&&(s+=x/1e3,e+=x/1e3,r+=x/1e3*Ge((h[1]-.7)/.3)*Ge((o-.7)/.3)),(!o||!h[1]&&i!=="tunnel")&&(r=0),!o&&c!=="out"&&(s=0,u=1,h=fi.map(m=>+(m===i))),{expanded:o,clock:s,age:e+t*(1-Ge(u)),travel:r,weights:h,shut:Ge(a/.52),dark:Ge((a-.67)/.33)}}}}function Kx(n,e,t){let i=Math.min(n.length,Math.max(1,Math.round(Math.sqrt(n.length*e/t*3.55/4.58)))),s=Math.ceil(n.length/i),r=Math.min(15.96*e*.935/(4.58*i+.5),15.96*t/(3.55*s+.5)),o=[];for(let a=0;a<n.length;a++){let c=Math.floor(a/i),l=a%i,u=Math.min(i,n.length-c*i),h=(l+(c%2?i-u:0)-(i-1)/2)*4.58;for(let[f,d]of n[a].entries()){let g=n[a].length>1?f*2-1:d===1&&n.length>1?1:0;o.push({p:d,x:(h+g*1.012)*r,y:((s-1)/2-c)*3.55*r,row:c,scale:r})}}return o}var hm=["table","glass","fan","ring"],ef=n=>n==="fan"||n==="ring",eu=n=>hm.includes(n),jx=(n,e,t=!1)=>t?((Math.round(n)-1)%e+e)%e+1:Math.max(1,Math.min(e,Math.round(n))),fm=(n,e)=>n-e*Math.round(n/e);function Dc(n){let e=[];return n.forEach((t,i)=>{let s=t[0],r=t.at(-1),o=t.join("\u2013");t.forEach((a,c)=>e[a]={first:s,last:r,label:o,number:i+1,side:t.length===1?0:c===0?-1:1})}),{rows:n,pages:e}}var Qx=n=>eu(n)||n==="show";function ev(n,e,t){let i=ar(t),s=n.seam*.38,r=1-e.seam*.38,o=Ge((i-s)/(r-s)),a=n.seam>0?1-Ge(i/Math.max(.001,s)):Ge((i-r)/Math.max(.001,1-r)),c=n.seam>0?n.seam*a:e.seam*a,l={zoom:1.03,yaw:-.61,tilt:.67,panX:0,panY:0},u={shut:n.shut+(e.shut-n.shut)*o,seam:c};for(let h in l){let f=n.seam?l[h]:n[h],d=e.seam?l[h]:e[h],g=h==="yaw"||h==="tilt",x=f+(g?Ai(d-f):d-f)*o,m=(n.seam?n:e)[h]-x;u[h]=x+(g?Ai(m):m)*a}return i===0?{...n}:i===1?{...e}:u}function tv(n,e,t){if(n<1||n>e)return 0;let i=Oo(t,n),s=Ar(t,Ar(t,i)===n?i-1:i+2);return s>=1&&s<=e?s:0}function nv(n=!1){let e=[],t=new Map;function i(o){return t.has(o)||t.set(o,{x:0,y:0,dx:0,dy:0,order:0,lift:0,turn:0,back:!1,focus:0}),t.get(o)}let s={level:0,glass:0,selected:0,hover:0,held:0,close:0,active:!1,lit:!1,layout:"table",count:0,fan:0,ring:0,fanAt:0,ringAt:0,spread:.68,pitch:.6,aperture:.68,incline:.6,scrubbing:0,preview:null,sequence:null,folded:!1,crease:0,seek:null},r={...s,marks:t,leaf:i,get browsing(){return r.active&&ef(r.layout)},get paired(){return!!r.sequence},get index(){return r.paired?r.sequence.pages[r.selected]?.number||1:r.selected},enter(o,a,c=0,l=null){r.layout=ef(o)?o:"table",r.active=!0,r.lit=o==="glass",l&&(r.sequence=l),r.count=r.paired?r.sequence.rows.length:c,(r.paired||!r.selected)&&r.select(a),r.fan||(r.fanAt=r.index),r.ring||(r.ringAt=r.index)},select(o){if(!o)return;r.paired&&(o=r.sequence.pages[o].first),r.selected=o;let a=e.indexOf(o);if(a!==e.length-1||a<0){a>=0&&e.splice(a,1),e.push(o);for(let c=Math.max(0,a<0?e.length-1:a);c<e.length;c++)i(e[c]).order=c+1}r.close&&(r.close=o)},flip(){if(!r.selected)return;if(r.paired){r.sequence.pages[r.selected].side&&(r.folded=!r.folded);return}let o=i(r.selected);o.back=!o.back},clear(){r.close=r.held=r.hover=0,r.folded=!1;for(let o of t.values())o.dx=o.dy=0,o.back=!1},leave(){r.active=!1,r.lit=!1,r.preview=null,r.scrubbing=r.held=r.hover=r.close=0},reset(){t.clear(),e.length=0,Object.assign(r,s)},step(o){let a=!1,c=(h,f,d,g,x=1/0)=>{let m=d-h[f];if(m===0)return;let p=n?1:1-Math.exp(-o/g),_=n?m:Math.max(-x,Math.min(x,m*p));h[f]=Math.abs(m)<6e-4?d:h[f]+_,a=!0};if(c(r,"level",+r.active,r.active?135:210),c(r,"glass",+r.lit,120),c(r,"fan",+(r.active&&r.layout==="fan"),153),c(r,"ring",+(r.active&&r.layout==="ring"),153),c(r,"crease",+r.folded,142),r.seek&&(r.seek.phase+=Math.min(o,50)/440,r.seek.phase>=1&&(r.seek=null),a=!0),r.fan||r.ring){let h=r.scrubbing||r.sequence?.pages[r.selected]?.number||r.selected,f=r.sequence?.rows.length||r.count,d=Math.min(1,o/26),g=f?fm(h-r.ringAt,f):h-r.ringAt,x=r.layout==="ring"?g:h-r.fanAt;r.browsing&&!n&&Math.abs(x)>6?(r.seek={phase:0},r.fanAt=h,r.ringAt+=g,a=!0):(r.fan?c(r,"fanAt",h,r.scrubbing?36:116,d*1.14):r.fanAt=h,r.ring?c(r,"ringAt",r.ringAt+g,r.scrubbing?36:122,d*.88):r.ringAt+=g),c(r,"spread",r.aperture,90),c(r,"pitch",r.incline,90)}r.hover&&i(r.hover);let l=r.close||(r.preview!=null?r.selected:0),u=l&&[...t].some(([h,f])=>h!==l&&f.focus>.012);for(let[h,f]of t){c(f,"x",f.dx,h===r.held?23:110),c(f,"y",f.dy,h===r.held?23:110),c(f,"turn",+f.back,174);let d=r.browsing&&h===r.selected&&r.preview!=null,g=u?0:d?r.preview:+(r.close===h);c(f,"focus",g,d?32:l!==h&&l?49:108),c(f,"lift",h===r.held?1:h===(r.held||r.hover)&&!r.close?.68:h===r.selected?.19:0,96)}return a}};return r}var iv=[0,5,10,15,22,28,34,40];function sv(n,e,t=null){t&&(e=t.pages[e].first),n=ar(n/40)*40;let i=(l,u)=>Ge((n-l)/(u-l)),s=i(20.3,22.9)*(1-i(26.9,29.4)),r=i(26.9,29.4),o=i(27.5,29.5),a=i(30,32),c={sequence:t,paired:!!t,level:o,glass:i(28,30)*(1-i(34,35.7)),selected:e,marks:new Map([[e,{x:0,y:0,order:2,turn:0,lift:a,focus:a}]]),hover:0};return{t:n,weights:[r,s,Math.max(0,1-s-r)],clock:n,expanded:i(15,18.55)*(1-i(34,36.98)),travel:Math.max(0,Math.min(n,26.9)-21.7)*1.47,shut:1-i(11.25,14.55)+i(37,39.02),dark:1-i(.14,2.25)+i(39.15,40),macro:1-i(4.55,9.95),shadow:i(9.7,10.7)*(1-i(12,13.85)),rx:.18*Math.sin(n*.63)*(1-i(20.3,21.98)),ry:.32*Math.sin((n-16)*.49)*(1-i(20.3,21.98)),panX:0,panY:0,zoom:1,desk:c,anchor:n>=34?e:0}}function tf(n,e=4/3){let t=(i,s)=>Math.hypot((n[i].x-n[s].x)*e,n[i].y-n[s].y);return{x:1-(n[8].x+n[4].x)*.5,y:(n[8].y+n[4].y)*.5,size:t(0,9),pinch:t(4,8)/Math.max(.02,t(5,17))}}var ov=["case","seam","reverse",...hm,"show",...fi],av={read:"reading",studio:"studio",spine:"binding",orbit:"flight",plan:"flatplan"},cv={read:"\u0427\u0442\u0435\u043D\u0438\u0435",studio:"\u0421\u0442\u0443\u0434\u0438\u044F",spine:"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442",orbit:"\u041F\u043E\u043B\u0451\u0442",plan:"\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"},rv={read:"read",page:"read",spread:"read",spine:"spine",orbit:"orbit",gallery:"plan",plan:"plan",...Object.fromEntries(Object.entries(av).map(([n,e])=>[e,n]))};function Yr(n,e,t=!1){if(n===0)return e?[1]:[];if(t?.rows)return t.rows[t.layers[n]?.slot/2]||[];let i=t===!0?n-(n-1)%2:n-n%2;return[i,i+1].filter(s=>s>=1&&s<=e)}function cr(n,e=!1,t=!1){let i=[];for(let s=1;s<=n;){let r=e?[s]:Yr(s,n,t);i.push(r),s=r[r.length-1]+1}return i}function nf({mode:n,page:e=1,one:t=!1,look:i=1,focus:s="case",individual:r=!1,top:o=!1,angle:a="spread"},c=600,l=!1,u=1){let h="#"+av[n];if(n==="plan")return h+(e>1?"/"+e:"")+(r?"?view=pages":"");let f=i>=0&&i<8&&i!==u?"?light="+(i+1):"";if(n==="spine")return h+"/"+s+f+(f?"&":"?")+"page="+e;if(n==="orbit"&&ov.includes(a))return h+"/"+e+f+(f?"&":"?")+"view="+a;if(n==="read"){if(e===0)return h+"/0";if(t)return h+"/"+e;let g=Yr(e,c,l);return g.length===1?e===1?h:h+"/spread/"+e:h+"/"+g.join("-")}let d=n==="studio"&&o?(f?"&":"?")+"view=top":"";return h+"/"+e+f+d}function lv(n,e=600,t=!1,i=1){let[s,r=""]=n.replace(/^#\/?/,"").toLowerCase().split("?"),[o,a,c]=s.split("/"),l=Object.hasOwn(rv,o)?rv[o]:"studio",u=new URLSearchParams(r),h=c||a||u.get("page")||"",f=(v,y,M)=>/^\d+$/.test(v)?Math.min(y,Math.max(1,Number(v))):Math.min(M,y);if(o==="frames"){let v=f(a,7,2)-1,y=v===4?"seam":"case";return{mode:v<4?"studio":v===6?"orbit":"spine",angle:v===6?"reverse":"spread",top:!1,page:1,one:!1,look:v,focus:y,individual:!1}}let d=["read","studio","orbit"].includes(l)&&/^0(?:[-–]1)?$/.test(h)?0:f(h.split(/[-–]/)[0],e,1),g=o==="spread"||a==="spread"||/^[0-9]+[-–][0-9]+$/.test(h)||u.get("view")==="spread",x=d===0?!1:l==="read"?!g&&(!!h||o==="page"||t):t,m=f(u.get("light"),8,i+1)-1,p=["case","seam","macro","top","head","back"].includes(a)?a:"case",_=l==="orbit"&&ov.includes(u.get("view"))?u.get("view"):"spread";return{mode:l,angle:_,top:l==="studio"&&u.get("view")==="top",page:l==="spine"?u.get("page")==="0"?0:f(u.get("page")||"",e,1):d,one:x,look:m,focus:p,individual:u.get("view")==="pages"}}function dm(n,e,t){let{x:i,y:s}=t;return{across:i*n+s*e,down:i*e-s*n}}var tu=n=>!!n&&n.u>.8&&(n.v>.86||n.v<.14);function uv(n,e,t){let{across:i,down:s}=dm(e,t,n.axis);return tu(n)&&-i*n.side>0&&s*(n.v>.5?1:-1)>Math.abs(i)*.52?"fold":n.u>.875&&!tu(n)&&Math.abs(s)>Math.abs(i)*1.75?"riffle":Math.abs(i)>=Math.abs(s)*.72?"flip":"pan"}function hv(n,e){let t=Math.min(.998,Math.max(0,n/Math.max(1,e)));return Math.acos(1-2*t)/Math.PI}function fv(n,e,t){let i=Math.max(28,Math.min(82,e*.15));return n>=i||n>=Math.max(14,i*.36)&&t>.33}function dv(){let n=-1/0,e=0,t=!1;return(i,s)=>(s-n>185&&(e=0,t=!1),n=s,t||(e*i<0&&(e=0),e+=i,Math.abs(e)<32)?0:(t=!0,Math.sign(e)))}var Qn=n=>document.getElementById(n),ba=(n,e,t="")=>{let i=document.createElement(n);return i.className=e,i.textContent=t,i};function pv({fit:n,open:e,changed:t,close:i}){let s=Qn("thumbs"),r=Qn("gallery"),o=Qn("goto"),a=0,c,l,u=!1,h=0,f=1,d,g=()=>!s.hidden;function x(S,E,w){let b=ba("a",w);return b.href=nf(S,l.total,l.split),b.setAttribute("aria-label",E),b.title=E,b.onclick=C=>{C.ctrlKey||C.metaKey||C.shiftKey||C.altKey||(C.preventDefault(),f=S.page,t(f,u),e(S))},b}function m(){let S=innerWidth<610,E=innerWidth-2*parseFloat(getComputedStyle(s).paddingLeft),w=S?u?4:2:Math.max(2,Math.floor((E+14)/(u?121:195))),b=Math.max(u?2:1,Math.min(u?20:12,Math.floor(E/(u?72:112)))),C=Math.min(b,Math.max(u?2:1,w-h*(u?2:1)));r.style.setProperty("--cols",C),Qn("fpMinus").disabled=h<=-2||C>=b,Qn("fpPlus").disabled=C<=(u?2:1)}function p(S,E=!0){f=Math.max(l.firstPage,Math.min(l.total,Math.round(S)||1)),o.value=f;for(let b of r.querySelectorAll(".current"))b.classList.remove("current");let w=Qn("leaf-"+f)?.closest(".fp-tile");if(w&&(w.classList.add("current"),E)){let b=w.getBoundingClientRect(),C=Qn("fpHead").getBoundingClientRect().height;s.scrollTop+=b.top-(s.clientHeight+C-b.height)/2}}function _(){let S=ba("img","");return S.src="icon.svg",S.alt="",S.loading="lazy",S.decoding="async",S}function v(){for(let S of r.querySelectorAll("canvas"))S.width=S.height=1}function y(S){c?.disconnect();let E=++a,{total:w,pdf:b,split:C}=l,I=cr(w,u,C).filter(ie=>ie[0]>=l.firstPage),U=new Set,k=new Set,z=new Set,O=new Map,Q=innerWidth<=760?2:4,Z=Math.min(innerWidth<=760?232:304,Math.floor(Math.sqrt(18e6/w)));async function fe(){for(;E===a&&z.size<Q&&U.size;){let ie=U.values().next().value;if(U.delete(ie),!ie.isConnected||!k.has(ie)||z.has(ie))continue;let de=Number(ie.dataset.p),{ix:ee,pair:ae,right:H}=l.sourceLayer(C,de);z.add(ie);let F;try{let V=O.get(ee)||{users:0,ready:b.render(ee,ae?620:440)};V.users++,O.set(ee,V);let $;try{if({canvas:$}=await V.ready,E!==a||!k.has(ie))continue;F=n($,ae,H,Z)}finally{--V.users===0&&(O.delete(ee),$&&($.width=$.height=1))}let ce=await Cx(de,F,{source:b,fit:n,split:C,total:w},l.settings);E===a&&k.has(ie)?ie.replaceChildren(ce):ce.width=ce.height=1}catch{F&&(F.width=F.height=1),E===a&&k.has(ie)&&(ie.firstElementChild.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+de)}finally{z.delete(ie)}}}c=new IntersectionObserver(ie=>{if(E===a){for(let{target:de,isIntersecting:ee}of ie)if(ee)k.add(de),!z.has(de)&&!de.querySelector("canvas")&&U.add(de);else{k.delete(de),U.delete(de);let ae=de.querySelector("canvas");ae&&(ae.width=ae.height=1,de.replaceChildren(_()))}for(let de=z.size;de<Q&&U.size;de++)fe()}},{root:s,rootMargin:"240px"}),v(),r.replaceChildren(),r.classList.toggle("leaves",u),Qn("overview").textContent="\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D",Qn("fpCount").textContent=w-l.firstPage+1+" \u0441\u0442\u0440.";for(let ie of[Qn("fpPages"),Qn("fpPairs")]){let de=u===(ie.id==="fpPages");ie.classList.toggle("on",de),ie.setAttribute("aria-pressed",de)}let be=document.createDocumentFragment();for(let ie of I){let de=ie[0],ee=ie.length===1,ae=de===1||!!C?.rows,H=ba("article","fp-tile"),F=x({mode:"read",page:de,one:u},ee?"\u0427\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+de:"\u0427\u0438\u0442\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 "+ie.join("\u2013"),"fp-image"),V=ba("div","fp-line");!u&&ee&&ae&&F.append(ba("span","fp-empty"));for(let ce of ie){let ge=ba("span","fp-leaf");ge.id="leaf-"+ce,ge.dataset.p=ce,ge.append(_()),F.append(ge),c.observe(ge);let Ue=x({mode:"read",page:ce,one:!0},"\u0422\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+ce,"fp-page");Ue.textContent=ce,V.append(Ue)}!u&&ee&&!ae&&F.append(ba("span","fp-empty"));let $=x({mode:"studio",page:de},"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 3D \xB7 "+ie.join("\u2013"),"fp-3d");$.textContent="3D",V.insertBefore($,V.children[1]||null),ee&&!u&&ae&&V.prepend($),H.append(F,V),be.append(H)}r.append(be),m(),s.scrollTop=0,p(f,S)}function M(S){p(S),t(f,u)}function T(S){S!==u&&(u=S,h=0,y(!0),t(f,u))}return Qn("fpPairs").onclick=()=>T(!1),Qn("fpPages").onclick=()=>T(!0),Qn("fpMinus").onclick=()=>{h--,m(),p(f)},Qn("fpPlus").onclick=()=>{h++,m(),p(f)},Qn("jump").onclick=()=>e({mode:"read",page:Math.min(l.total,Math.max(l.firstPage,Math.round(+o.value)||1)),one:!0}),o.onkeydown=S=>{S.key==="Enter"&&(S.preventDefault(),Qn("jump").click())},o.oninput=()=>{if(+o.value>0&&+o.value<=l.total){let S=o.value;M(+S),o.value=S}},Qn("closethumbs").onclick=i,window.addEventListener("resize",()=>{g()&&m()}),{active:g,show(S,E=!1){g()||(d=document.activeElement),l=S,f=S.page,u=S.individual,h=0,o.min=S.firstPage,o.max=S.total,s.hidden=!1,Qn("hud").inert=!0,Qn("scene").inert=!0,y(S.center),E?(o.focus(),o.select()):Qn("closethumbs").focus({preventScroll:!0})},hide(){g()&&(a++,c?.disconnect(),c=null,v(),s.hidden=!0,r.replaceChildren(),Qn("hud").inert=!1,Qn("scene").inert=!1,d?.isConnected&&d.focus?.({preventScroll:!0}))},get page(){return f},get individual(){return u}}}var Zv=0,jm=1,$v=2;var Gu=1,Jv=2,Cr=3,ys=0,di=1,hn=2,uo=0,Ra=1,Qm=2,eg=3,tg=4,Kv=5,Yo=100,jv=101,Qv=102,e1=103,t1=104,n1=200,i1=201,s1=202,r1=203,Rf=204,If=205,o1=206,a1=207,c1=208,l1=209,u1=210,h1=211,f1=212,d1=213,p1=214,jf=0,Qf=1,ed=2,Ia=3,td=4,nd=5,id=6,sd=7,ng=0,m1=1,g1=2,ho=0,x1=1,v1=2,y1=3,_1=4,M1=5,b1=6,w1=7;var ig=300,Ha=301,Ga=302,rd=303,od=304,Wu=306,dr=1e3,Er=1001,Zo=1002,es=1003,ad=1004;var Wa=1005;var Wi=1006,al=1007;var js=1008;var mr=1009,sg=1010,rg=1011,cl=1012,cd=1013,jo=1014,gr=1015,Qo=1016,ld=1017,ud=1018,ll=1020,og=35902,ag=35899,cg=1021,lg=1022,ns=1023,$c=1026,ul=1027,hd=1028,fd=1029,ug=1030,dd=1031;var pd=1033,Xu=33776,qu=33777,Yu=33778,Zu=33779,md=35840,gd=35841,xd=35842,vd=35843,yd=36196,_d=37492,Md=37496,bd=37808,wd=37809,Sd=37810,Td=37811,Ad=37812,Ed=37813,Cd=37814,Rd=37815,Id=37816,Pd=37817,Ld=37818,Dd=37819,Ud=37820,Nd=37821,Fd=36492,zd=36494,kd=36495,Od=36283,Bd=36284,Vd=36285,Hd=36286;var Pa=2300,Jc=2301,Cf=2302,Bm=2400,Vm=2401,Hm=2402,S1=2500;var T1=3200,A1=3201;var hg=0,E1=1,Fs="",Un="srgb",La="srgb-linear",pu="linear",Rn="srgb";var Ea=7680;var Gm=519,C1=512,R1=513,I1=514,fg=515,P1=516,L1=517,D1=518,U1=519,Wm=35044,Xa=35048;var dg="300 es",fr=2e3,mu=2001;var eo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ki=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mv=1234567,uu=Math.PI/180,Kc=180/Math.PI;function ea(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ki[n&255]+Ki[n>>8&255]+Ki[n>>16&255]+Ki[n>>24&255]+"-"+Ki[e&255]+Ki[e>>8&255]+"-"+Ki[e>>16&15|64]+Ki[e>>24&255]+"-"+Ki[t&63|128]+Ki[t>>8&255]+"-"+Ki[t>>16&255]+Ki[t>>24&255]+Ki[i&255]+Ki[i>>8&255]+Ki[i>>16&255]+Ki[i>>24&255]).toLowerCase()}function en(n,e,t){return Math.max(e,Math.min(t,n))}function pg(n,e){return(n%e+e)%e}function gw(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function xw(n,e,t){return n!==e?(t-n)/(e-n):0}function hu(n,e,t){return(1-t)*n+t*e}function vw(n,e,t,i){return hu(n,e,1-Math.exp(-t*i))}function yw(n,e=1){return e-Math.abs(pg(n,e*2)-e)}function _w(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Mw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bw(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ww(n,e){return n+Math.random()*(e-n)}function Sw(n){return n*(.5-Math.random())}function Tw(n){n!==void 0&&(mv=n);let e=mv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Aw(n){return n*uu}function Ew(n){return n*Kc}function Cw(n){return(n&n-1)===0&&n!==0}function Rw(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Iw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pw(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yc(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qa={DEG2RAD:uu,RAD2DEG:Kc,generateUUID:ea,clamp:en,euclideanModulo:pg,mapLinear:gw,inverseLerp:xw,lerp:hu,damp:vw,pingpong:yw,smoothstep:_w,smootherstep:Mw,randInt:bw,randFloat:ww,randFloatSpread:Sw,seededRandom:Tw,degToRad:Aw,radToDeg:Ew,isPowerOfTwo:Cw,ceilPowerOfTwo:Rw,floorPowerOfTwo:Iw,setQuaternionFromProperEuler:Pw,normalize:cs,denormalize:Yc},qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(en(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),T=Math.atan2(M,p*_);m=Math.sin(m*T)/M,a=Math.sin(a*T)/M}let y=a*_;if(c=c*m+f*y,l=l*m+d*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(en(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pm.copy(this).projectOnVector(e),this.sub(pm)}reflect(e){return this.sub(pm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pm=new N,gv=new kn,Xt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],_=s[1],v=s[4],y=s[7],M=s[2],T=s[5],S=s[8];return r[0]=o*x+a*_+c*M,r[3]=o*m+a*v+c*T,r[6]=o*p+a*y+c*S,r[1]=l*x+u*_+h*M,r[4]=l*m+u*v+h*T,r[7]=l*p+u*y+h*S,r[2]=f*x+d*_+g*M,r[5]=f*m+d*v+g*T,r[8]=f*p+d*y+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mm.makeScale(e,t)),this}rotate(e){return this.premultiply(mm.makeRotation(-e)),this}translate(e,t){return this.premultiply(mm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mm=new Xt;function mg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function gu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function N1(){let n=gu("canvas");return n.style.display="block",n}var xv={};function jc(n){n in xv||(xv[n]=!0,console.warn(n))}function F1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var vv=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yv=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lw(){let n={enabled:!0,workingColorSpace:La,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rn&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rn&&(s.r=Zc(s.r),s.g=Zc(s.g),s.b=Zc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fs?pu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return jc("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return jc("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[La]:{primaries:e,whitePoint:i,transfer:pu,toXYZ:vv,fromXYZ:yv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:i,transfer:Rn,toXYZ:vv,fromXYZ:yv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}var gn=Lw();function Qr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Uc,Qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Uc===void 0&&(Uc=gu("canvas")),Uc.width=e.width,Uc.height=e.height;let s=Uc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Uc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gu("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qr(t[i]/255)*255):t[i]=Qr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dw=0,$o=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dw++}),this.uuid=ea(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gm(s[o].image)):r.push(gm(s[o]))}else r=gm(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Uw=0,xm=new N,On=class n extends eo{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Er,s=Er,r=Wi,o=js,a=ns,c=mr,l=n.DEFAULT_ANISOTROPY,u=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uw++}),this.uuid=ea(),this.name="",this.source=new $o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xm).x}get height(){return this.source.getSize(xm).y}get depth(){return this.source.getSize(xm).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ig)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dr:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case Zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dr:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case Zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=ig;On.DEFAULT_ANISOTROPY=1;var Zt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,M=(p+1)/2,T=(u+f)/4,S=(h+x)/4,E=(g+m)/4;return v>y&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=S/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=E/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=S/r,s=E/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this.w=en(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this.w=en(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(en(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pf=class extends eo{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new On(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $o(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_s=class extends Pf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xu=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=es,this.minFilter=es,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lf=class extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=es,this.minFilter=es,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,lr):lr.fromBufferAttribute(r,o),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sf.copy(i.boundingBox)),sf.applyMatrix4(e.matrixWorld),this.union(sf)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nu),rf.subVectors(this.max,nu),Nc.subVectors(e.a,nu),Fc.subVectors(e.b,nu),zc.subVectors(e.c,nu),Bo.subVectors(Fc,Nc),Vo.subVectors(zc,Fc),wa.subVectors(Nc,zc);let t=[0,-Bo.z,Bo.y,0,-Vo.z,Vo.y,0,-wa.z,wa.y,Bo.z,0,-Bo.x,Vo.z,0,-Vo.x,wa.z,0,-wa.x,-Bo.y,Bo.x,0,-Vo.y,Vo.x,0,-wa.y,wa.x,0];return!vm(t,Nc,Fc,zc,rf)||(t=[1,0,0,0,1,0,0,0,1],!vm(t,Nc,Fc,zc,rf))?!1:(of.crossVectors(Bo,Vo),t=[of.x,of.y,of.z],vm(t,Nc,Fc,zc,rf))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zr=[new N,new N,new N,new N,new N,new N,new N,new N],lr=new N,sf=new Ms,Nc=new N,Fc=new N,zc=new N,Bo=new N,Vo=new N,wa=new N,nu=new N,rf=new N,of=new N,Sa=new N;function vm(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Sa.fromArray(n,r);let a=s.x*Math.abs(Sa.x)+s.y*Math.abs(Sa.y)+s.z*Math.abs(Sa.z),c=e.dot(Sa),l=t.dot(Sa),u=i.dot(Sa);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Nw=new Ms,iu=new N,ym=new N,pr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Nw.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;iu.subVectors(e,this.center);let t=iu.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(iu,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ym.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(iu.copy(e.center).add(ym)),this.expandByPoint(iu.copy(e.center).sub(ym))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$r=new N,_m=new N,af=new N,Ho=new N,Mm=new N,cf=new N,bm=new N,Jo=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($r.copy(this.origin).addScaledVector(this.direction,t),$r.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_m.copy(e).add(t).multiplyScalar(.5),af.copy(t).sub(e).normalize(),Ho.copy(this.origin).sub(_m);let r=e.distanceTo(t)*.5,o=-this.direction.dot(af),a=Ho.dot(this.direction),c=-Ho.dot(af),l=Ho.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(_m).addScaledVector(af,f),d}intersectSphere(e,t){$r.subVectors(e.center,this.origin);let i=$r.dot(this.direction),s=$r.dot($r)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$r)!==null}intersectTriangle(e,t,i,s,r){Mm.subVectors(t,e),cf.subVectors(i,e),bm.crossVectors(Mm,cf);let o=this.direction.dot(bm),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ho.subVectors(this.origin,e);let c=a*this.direction.dot(cf.crossVectors(Ho,cf));if(c<0)return null;let l=a*this.direction.dot(Mm.cross(Ho));if(l<0||c+l>o)return null;let u=-a*Ho.dot(bm);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,g,x,m)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/kc.setFromMatrixColumn(e,0).length(),r=1/kc.setFromMatrixColumn(e,1).length(),o=1/kc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fw,e,zw)}lookAt(e,t,i){let s=this.elements;return Ls.subVectors(e,t),Ls.lengthSq()===0&&(Ls.z=1),Ls.normalize(),Go.crossVectors(i,Ls),Go.lengthSq()===0&&(Math.abs(i.z)===1?Ls.x+=1e-4:Ls.z+=1e-4,Ls.normalize(),Go.crossVectors(i,Ls)),Go.normalize(),lf.crossVectors(Ls,Go),s[0]=Go.x,s[4]=lf.x,s[8]=Ls.x,s[1]=Go.y,s[5]=lf.y,s[9]=Ls.y,s[2]=Go.z,s[6]=lf.z,s[10]=Ls.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],v=i[7],y=i[11],M=i[15],T=s[0],S=s[4],E=s[8],w=s[12],b=s[1],C=s[5],I=s[9],U=s[13],k=s[2],z=s[6],O=s[10],Q=s[14],Z=s[3],fe=s[7],be=s[11],ie=s[15];return r[0]=o*T+a*b+c*k+l*Z,r[4]=o*S+a*C+c*z+l*fe,r[8]=o*E+a*I+c*O+l*be,r[12]=o*w+a*U+c*Q+l*ie,r[1]=u*T+h*b+f*k+d*Z,r[5]=u*S+h*C+f*z+d*fe,r[9]=u*E+h*I+f*O+d*be,r[13]=u*w+h*U+f*Q+d*ie,r[2]=g*T+x*b+m*k+p*Z,r[6]=g*S+x*C+m*z+p*fe,r[10]=g*E+x*I+m*O+p*be,r[14]=g*w+x*U+m*Q+p*ie,r[3]=_*T+v*b+y*k+M*Z,r[7]=_*S+v*C+y*z+M*fe,r[11]=_*E+v*I+y*O+M*be,r[15]=_*w+v*U+y*Q+M*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=h*m*l-x*f*l+x*c*d-a*m*d-h*c*p+a*f*p,v=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,y=u*x*l-g*h*l+g*a*d-o*x*d-u*a*p+o*h*p,M=g*h*c-u*x*c-g*a*f+o*x*f+u*a*m-o*h*m,T=t*_+i*v+s*y+r*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=_*S,e[1]=(x*f*r-h*m*r-x*s*d+i*m*d+h*s*p-i*f*p)*S,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*S,e[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*S,e[4]=v*S,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*S,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*S,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*S,e[8]=y*S,e[9]=(g*h*r-u*x*r-g*i*d+t*x*d+u*i*p-t*h*p)*S,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*S,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*S,e[12]=M*S,e[13]=(u*x*s-g*h*s+g*i*f-t*x*f-u*i*m+t*h*m)*S,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*S,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*S,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,_=c*l,v=c*u,y=c*h,M=i.x,T=i.y,S=i.z;return s[0]=(1-(x+p))*M,s[1]=(d+y)*M,s[2]=(g-v)*M,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+v)*S,s[9]=(m-_)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=kc.set(s[0],s[1],s[2]).length(),o=kc.set(s[4],s[5],s[6]).length(),a=kc.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ur.copy(this);let l=1/r,u=1/o,h=1/a;return ur.elements[0]*=l,ur.elements[1]*=l,ur.elements[2]*=l,ur.elements[4]*=u,ur.elements[5]*=u,ur.elements[6]*=u,ur.elements[8]*=h,ur.elements[9]*=h,ur.elements[10]*=h,t.setFromRotationMatrix(ur),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=fr,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===fr)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===mu)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=fr,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===fr)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===mu)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},kc=new N,ur=new At,Fw=new N(0,0,0),zw=new N(1,1,1),Go=new N,lf=new N,Ls=new N,_v=new At,Mv=new kn,ts=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _v.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_v,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mv.setFromEuler(this),this.setFromQuaternion(Mv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";var el=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kw=0,bv=new N,Oc=new kn,Jr=new At,uf=new N,su=new N,Ow=new N,Bw=new kn,wv=new N(1,0,0),Sv=new N(0,1,0),Tv=new N(0,0,1),Av={type:"added"},Vw={type:"removed"},Bc={type:"childadded",child:null},wm={type:"childremoved",child:null},Ei=class n extends eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kw++}),this.uuid=ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new ts,i=new kn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new Xt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oc.setFromAxisAngle(e,t),this.quaternion.multiply(Oc),this}rotateOnWorldAxis(e,t){return Oc.setFromAxisAngle(e,t),this.quaternion.premultiply(Oc),this}rotateX(e){return this.rotateOnAxis(wv,e)}rotateY(e){return this.rotateOnAxis(Sv,e)}rotateZ(e){return this.rotateOnAxis(Tv,e)}translateOnAxis(e,t){return bv.copy(e).applyQuaternion(this.quaternion),this.position.add(bv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wv,e)}translateY(e){return this.translateOnAxis(Sv,e)}translateZ(e){return this.translateOnAxis(Tv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uf.copy(e):uf.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),su.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jr.lookAt(su,uf,this.up):Jr.lookAt(uf,su,this.up),this.quaternion.setFromRotationMatrix(Jr),s&&(Jr.extractRotation(s.matrixWorld),Oc.setFromRotationMatrix(Jr),this.quaternion.premultiply(Oc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Av),Bc.child=e,this.dispatchEvent(Bc),Bc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vw),wm.child=e,this.dispatchEvent(wm),wm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Av),Bc.child=e,this.dispatchEvent(Bc),Bc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(su,e,Ow),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(su,Bw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ei.DEFAULT_UP=new N(0,1,0);Ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hr=new N,Kr=new N,Sm=new N,jr=new N,Vc=new N,Hc=new N,Ev=new N,Tm=new N,Am=new N,Em=new N,Cm=new Zt,Rm=new Zt,Im=new Zt,qo=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hr.subVectors(e,t),s.cross(hr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hr.subVectors(s,t),Kr.subVectors(i,t),Sm.subVectors(e,t);let o=hr.dot(hr),a=hr.dot(Kr),c=hr.dot(Sm),l=Kr.dot(Kr),u=Kr.dot(Sm),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,jr)===null?!1:jr.x>=0&&jr.y>=0&&jr.x+jr.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,jr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jr.x),c.addScaledVector(o,jr.y),c.addScaledVector(a,jr.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Cm.setScalar(0),Rm.setScalar(0),Im.setScalar(0),Cm.fromBufferAttribute(e,t),Rm.fromBufferAttribute(e,i),Im.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Cm,r.x),o.addScaledVector(Rm,r.y),o.addScaledVector(Im,r.z),o}static isFrontFacing(e,t,i,s){return hr.subVectors(i,t),Kr.subVectors(e,t),hr.cross(Kr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hr.subVectors(this.c,this.b),Kr.subVectors(this.a,this.b),hr.cross(Kr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Vc.subVectors(s,i),Hc.subVectors(r,i),Tm.subVectors(e,i);let c=Vc.dot(Tm),l=Hc.dot(Tm);if(c<=0&&l<=0)return t.copy(i);Am.subVectors(e,s);let u=Vc.dot(Am),h=Hc.dot(Am);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Vc,o);Em.subVectors(e,r);let d=Vc.dot(Em),g=Hc.dot(Em);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Hc,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Ev.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Ev,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Vc,o).addScaledVector(Hc,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},z1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wo={h:0,s:0,l:0},hf={h:0,s:0,l:0};function Pm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ct=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=gn.workingColorSpace){return this.r=e,this.g=t,this.b=i,gn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=gn.workingColorSpace){if(e=pg(e,1),t=en(t,0,1),i=en(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Pm(o,r,e+1/3),this.g=Pm(o,r,e),this.b=Pm(o,r,e-1/3)}return gn.colorSpaceToWorking(this,s),this}setStyle(e,t=Un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let i=z1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}copyLinearToSRGB(e){return this.r=Zc(e.r),this.g=Zc(e.g),this.b=Zc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return gn.workingToColorSpace(ji.copy(this),e),Math.round(en(ji.r*255,0,255))*65536+Math.round(en(ji.g*255,0,255))*256+Math.round(en(ji.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gn.workingColorSpace){gn.workingToColorSpace(ji.copy(this),t);let i=ji.r,s=ji.g,r=ji.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=gn.workingColorSpace){return gn.workingToColorSpace(ji.copy(this),t),e.r=ji.r,e.g=ji.g,e.b=ji.b,e}getStyle(e=Un){gn.workingToColorSpace(ji.copy(this),e);let t=ji.r,i=ji.g,s=ji.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Wo),this.setHSL(Wo.h+e,Wo.s+t,Wo.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wo),e.getHSL(hf);let i=hu(Wo.h,hf.h,t),s=hu(Wo.s,hf.s,t),r=hu(Wo.l,hf.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ji=new ct;ct.NAMES=z1;var Hw=0,to=class extends eo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hw++}),this.uuid=ea(),this.name="",this.type="Material",this.blending=Ra,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rf,this.blendDst=If,this.blendEquation=Yo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ra&&(i.blending=this.blending),this.side!==ys&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rf&&(i.blendSrc=this.blendSrc),this.blendDst!==If&&(i.blendDst=this.blendDst),this.blendEquation!==Yo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ia&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ea&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ea&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ea&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Da=class extends to{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=ng,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bi=new N,ff=new qe,Gw=0,Yt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wm,this.updateRanges=[],this.gpuType=gr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ff.fromBufferAttribute(this,t),ff.applyMatrix3(e),this.setXY(t,ff.x,ff.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bi.fromBufferAttribute(this,t),bi.applyMatrix3(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bi.fromBufferAttribute(this,t),bi.applyMatrix4(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bi.fromBufferAttribute(this,t),bi.applyNormalMatrix(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bi.fromBufferAttribute(this,t),bi.transformDirection(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yc(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cs(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yc(t,this.array)),t}setX(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yc(t,this.array)),t}setY(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yc(t,this.array)),t}setW(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),i=cs(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),i=cs(i,this.array),s=cs(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),i=cs(i,this.array),s=cs(s,this.array),r=cs(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wm&&(e.usage=this.usage),e}};var vu=class extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yu=class extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tn=class extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ww=0,Ks=new At,Lm=new Ei,Gc=new N,Ds=new Ms,ru=new Ms,Fi=new N,An=class n extends eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ww++}),this.uuid=ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mg(e)?yu:vu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ks.makeRotationFromQuaternion(e),this.applyMatrix4(Ks),this}rotateX(e){return Ks.makeRotationX(e),this.applyMatrix4(Ks),this}rotateY(e){return Ks.makeRotationY(e),this.applyMatrix4(Ks),this}rotateZ(e){return Ks.makeRotationZ(e),this.applyMatrix4(Ks),this}translate(e,t,i){return Ks.makeTranslation(e,t,i),this.applyMatrix4(Ks),this}scale(e,t,i){return Ks.makeScale(e,t,i),this.applyMatrix4(Ks),this}lookAt(e){return Lm.lookAt(e),Lm.updateMatrix(),this.applyMatrix4(Lm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gc).negate(),this.translate(Gc.x,Gc.y,Gc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ds.setFromBufferAttribute(r),this.morphTargetsRelative?(Fi.addVectors(this.boundingBox.min,Ds.min),this.boundingBox.expandByPoint(Fi),Fi.addVectors(this.boundingBox.max,Ds.max),this.boundingBox.expandByPoint(Fi)):(this.boundingBox.expandByPoint(Ds.min),this.boundingBox.expandByPoint(Ds.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Ds.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ru.setFromBufferAttribute(a),this.morphTargetsRelative?(Fi.addVectors(Ds.min,ru.min),Ds.expandByPoint(Fi),Fi.addVectors(Ds.max,ru.max),Ds.expandByPoint(Fi)):(Ds.expandByPoint(ru.min),Ds.expandByPoint(ru.max))}Ds.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Fi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Fi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Fi.fromBufferAttribute(a,l),c&&(Gc.fromBufferAttribute(e,l),Fi.add(Gc)),s=Math.max(s,i.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new N,c[E]=new N;let l=new N,u=new N,h=new N,f=new qe,d=new qe,g=new qe,x=new N,m=new N;function p(E,w,b){l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,b),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(C),a[E].add(x),a[w].add(x),a[b].add(x),c[E].add(m),c[w].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,w=_.length;E<w;++E){let b=_[E],C=b.start,I=b.count;for(let U=C,k=C+I;U<k;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new N,y=new N,M=new N,T=new N;function S(E){M.fromBufferAttribute(s,E),T.copy(M);let w=a[E];v.copy(w),v.sub(M.multiplyScalar(M.dot(w))).normalize(),y.crossVectors(T,w);let C=y.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,C)}for(let E=0,w=_.length;E<w;++E){let b=_[E],C=b.start,I=b.count;for(let U=C,k=C+I;U<k;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Yt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cv=new At,Ta=new Jo,df=new pr,Rv=new N,pf=new N,mf=new N,gf=new N,Dm=new N,xf=new N,Iv=new N,vf=new N,Vt=class extends Ei{constructor(e=new An,t=new Da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){xf.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Dm.fromBufferAttribute(h,e),o?xf.addScaledVector(Dm,u):xf.addScaledVector(Dm.sub(t),u))}t.add(xf)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),df.copy(i.boundingSphere),df.applyMatrix4(r),Ta.copy(e.ray).recast(e.near),!(df.containsPoint(Ta.origin)===!1&&(Ta.intersectSphere(df,Rv)===null||Ta.origin.distanceToSquared(Rv)>(e.far-e.near)**2))&&(Cv.copy(r).invert(),Ta.copy(e.ray).applyMatrix4(Cv),!(i.boundingBox!==null&&Ta.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ta)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,M=v;y<M;y+=3){let T=a.getX(y),S=a.getX(y+1),E=a.getX(y+2);s=yf(this,p,e,i,l,u,h,T,S,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=yf(this,o,e,i,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,M=v;y<M;y+=3){let T=y,S=y+1,E=y+2;s=yf(this,p,e,i,l,u,h,T,S,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,v=m+1,y=m+2;s=yf(this,o,e,i,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xw(n,e,t,i,s,r,o,a){let c;if(e.side===di?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ys,a),c===null)return null;vf.copy(a),vf.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(vf);return l<t.near||l>t.far?null:{distance:l,point:vf.clone(),object:n}}function yf(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,pf),n.getVertexPosition(c,mf),n.getVertexPosition(l,gf);let u=Xw(n,e,t,i,pf,mf,gf,Iv);if(u){let h=new N;qo.getBarycoord(Iv,pf,mf,gf,h),s&&(u.uv=qo.getInterpolatedAttribute(s,a,c,l,h,new qe)),r&&(u.uv1=qo.getInterpolatedAttribute(r,a,c,l,h,new qe)),o&&(u.normal=qo.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};qo.getNormal(pf,mf,gf,f.normal),u.face=f,u.barycoord=h}return u}var Ci=class n extends An{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(h,2));function g(x,m,p,_,v,y,M,T,S,E,w){let b=y/S,C=M/E,I=y/2,U=M/2,k=T/2,z=S+1,O=E+1,Q=0,Z=0,fe=new N;for(let be=0;be<O;be++){let ie=be*C-U;for(let de=0;de<z;de++){let ee=de*b-I;fe[x]=ee*_,fe[m]=ie*v,fe[p]=k,l.push(fe.x,fe.y,fe.z),fe[x]=0,fe[m]=0,fe[p]=T>0?1:-1,u.push(fe.x,fe.y,fe.z),h.push(de/S),h.push(1-be/E),Q+=1}}for(let be=0;be<E;be++)for(let ie=0;ie<S;ie++){let de=f+ie+z*be,ee=f+ie+z*(be+1),ae=f+(ie+1)+z*(be+1),H=f+(ie+1)+z*be;c.push(de,ee,H),c.push(ee,ae,H),Z+=6}a.addGroup(d,Z,w),d+=Z,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ya(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function is(n){let e={};for(let t=0;t<n.length;t++){let i=Ya(n[t]);for(let s in i)e[s]=i[s]}return e}function qw(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gn.workingColorSpace}var Gd={clone:Ya,merge:is},Yw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends to{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yw,this.fragmentShader=Zw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ya(e.uniforms),this.uniformsGroups=qw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},_u=class extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=fr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xo=new N,Pv=new qe,Lv=new qe,ni=class extends _u{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(uu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xo.x,Xo.y).multiplyScalar(-e/Xo.z),Xo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xo.x,Xo.y).multiplyScalar(-e/Xo.z)}getViewSize(e,t){return this.getViewBounds(e,Pv,Lv),t.subVectors(Lv,Pv)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wc=-90,Xc=1,Df=class extends Ei{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(Wc,Xc,e,t);s.layers=this.layers,this.add(s);let r=new ni(Wc,Xc,e,t);r.layers=this.layers,this.add(r);let o=new ni(Wc,Xc,e,t);o.layers=this.layers,this.add(o);let a=new ni(Wc,Xc,e,t);a.layers=this.layers,this.add(a);let c=new ni(Wc,Xc,e,t);c.layers=this.layers,this.add(c);let l=new ni(Wc,Xc,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===fr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mu)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Mu=class extends On{constructor(e=[],t=Ha,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Uf=class extends _s{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Mu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Ya(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:di,blending:uo});r.uniforms.tEquirect.value=t;let o=new Vt(s,r),a=t.minFilter;return t.minFilter===js&&(t.minFilter=Wi),new Df(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},_n=class extends Ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},$w={type:"move"},tl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($w)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ls=class extends Ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var no=class extends On{constructor(e=null,t=1,i=1,s,r,o,a,c,l=es,u=es,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nl=class extends Yt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qc=new At,Dv=new At,_f=[],Uv=new Ms,Jw=new At,ou=new Vt,au=new pr,bu=class extends Vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qc),Uv.copy(e.boundingBox).applyMatrix4(qc),this.boundingBox.union(Uv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qc),au.copy(e.boundingSphere).applyMatrix4(qc),this.boundingSphere.union(au)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ou.geometry=this.geometry,ou.material=this.material,ou.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),au.copy(this.boundingSphere),au.applyMatrix4(i),e.ray.intersectsSphere(au)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qc),Dv.multiplyMatrices(i,qc),ou.matrixWorld=Dv,ou.raycast(e,_f);for(let o=0,a=_f.length;o<a;o++){let c=_f[o];c.instanceId=r,c.object=this,t.push(c)}_f.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(s*this.count),s,this.count,hd,gr));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Um=new N,Kw=new N,jw=new Xt,Qi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Um.subVectors(i,t).cross(Kw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Um),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jw.getNormalMatrix(e),s=this.coplanarPoint(Um).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Aa=new pr,Qw=new qe(.5,.5),Mf=new N,il=class{constructor(e=new Qi,t=new Qi,i=new Qi,s=new Qi,r=new Qi,o=new Qi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fr,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,d-u,p-g,M-_).normalize(),s[1].setComponents(l+o,d+u,p+g,M+_).normalize(),s[2].setComponents(l+a,d+h,p+x,M+v).normalize(),s[3].setComponents(l-a,d-h,p-x,M-v).normalize(),i)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,M-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,M-y).normalize(),t===fr)s[5].setComponents(l+c,d+f,p+m,M+y).normalize();else if(t===mu)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Aa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Aa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Aa)}intersectsSprite(e){Aa.center.set(0,0,0);let t=Qw.distanceTo(e.center);return Aa.radius=.7071067811865476+t,Aa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Aa)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Mf.x=s.normal.x>0?e.max.x:e.min.x,Mf.y=s.normal.y>0?e.max.y:e.min.y,Mf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sl=class extends to{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nf=new N,Ff=new N,Nv=new At,cu=new Jo,bf=new pr,Nm=new N,Fv=new N,zf=class extends Ei{constructor(e=new An,t=new sl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Nf.fromBufferAttribute(t,s-1),Ff.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Nf.distanceTo(Ff);e.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bf.copy(i.boundingSphere),bf.applyMatrix4(s),bf.radius+=r,e.ray.intersectsSphere(bf)===!1)return;Nv.copy(s).invert(),cu.copy(e.ray).applyMatrix4(Nv);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=u.getX(x),_=u.getX(x+1),v=wf(this,e,cu,c,p,_,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=wf(this,e,cu,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=wf(this,e,cu,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=wf(this,e,cu,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wf(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Nf.fromBufferAttribute(a,s),Ff.fromBufferAttribute(a,r),t.distanceSqToSegment(Nf,Ff,Nm,Fv)>i)return;Nm.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Nm);if(!(l<e.near||l>e.far))return{distance:l,point:Fv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var zv=new N,kv=new N,wu=class extends zf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)zv.fromBufferAttribute(t,s),kv.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zv.distanceTo(kv);e.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ua=class extends On{constructor(e,t,i,s,r,o,a,c,l,u,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Us=class extends On{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Na=class extends On{constructor(e,t,i=jo,s,r,o,a=es,c=es,l,u=$c,h=1){if(u!==$c&&u!==ul)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Su=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Tu=class n extends An{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,u=new qe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new tn(o,3)),this.setAttribute("normal",new tn(a,3)),this.setAttribute("uv",new tn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fa=class n extends An{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new tn(h,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(d,2));function _(){let y=new N,M=new N,T=0,S=(t-e)/i;for(let E=0;E<=r;E++){let w=[],b=E/r,C=b*(t-e)+e;for(let I=0;I<=s;I++){let U=I/s,k=U*c+a,z=Math.sin(k),O=Math.cos(k);M.x=C*z,M.y=-b*i+m,M.z=C*O,h.push(M.x,M.y,M.z),y.set(z,S,O).normalize(),f.push(y.x,y.y,y.z),d.push(U,1-b),w.push(g++)}x.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){let b=x[w][E],C=x[w+1][E],I=x[w+1][E+1],U=x[w][E+1];(e>0||w!==0)&&(u.push(b,C,U),T+=3),(t>0||w!==r-1)&&(u.push(C,I,U),T+=3)}l.addGroup(p,T,0),p+=T}function v(y){let M=g,T=new qe,S=new N,E=0,w=y===!0?e:t,b=y===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let k=I/s*c+a,z=Math.cos(k),O=Math.sin(k);S.x=w*O,S.y=m*b,S.z=w*z,h.push(S.x,S.y,S.z),f.push(0,b,0),T.x=z*.5+.5,T.y=O*.5*b+.5,d.push(T.x,T.y),g++}for(let I=0;I<s;I++){let U=M+I,k=C+I;y===!0?u.push(k,k+1,U):u.push(k+1,k,U),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ns=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new qe:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],o=[],a=new N,c=new At;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(en(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(en(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rl=class extends Ns{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new qe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kf=class extends rl{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xg(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Sf=new N,Fm=new xg,zm=new xg,km=new xg,us=class extends Ns{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Sf.subVectors(s[0],s[1]).add(s[0]),l=Sf);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Sf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Sf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Fm.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,m),zm.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,m),km.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Fm.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),zm.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),km.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Fm.calc(c),zm.calc(c),km.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ov(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function eS(n,e){let t=1-n;return t*t*e}function tS(n,e){return 2*(1-n)*n*e}function nS(n,e){return n*n*e}function fu(n,e,t,i){return eS(n,e)+tS(n,t)+nS(n,i)}function iS(n,e){let t=1-n;return t*t*t*e}function sS(n,e){let t=1-n;return 3*t*t*n*e}function rS(n,e){return 3*(1-n)*n*n*e}function oS(n,e){return n*n*n*e}function du(n,e,t,i,s){return iS(n,e)+sS(n,t)+rS(n,i)+oS(n,s)}var Au=class extends Ns{constructor(e=new qe,t=new qe,i=new qe,s=new qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new qe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(du(e,s.x,r.x,o.x,a.x),du(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Of=class extends Ns{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(du(e,s.x,r.x,o.x,a.x),du(e,s.y,r.y,o.y,a.y),du(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eu=class extends Ns{constructor(e=new qe,t=new qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new qe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bf=class extends Ns{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cu=class extends Ns{constructor(e=new qe,t=new qe,i=new qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new qe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(fu(e,s.x,r.x,o.x),fu(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ru=class extends Ns{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(fu(e,s.x,r.x,o.x),fu(e,s.y,r.y,o.y),fu(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Iu=class extends Ns{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new qe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Ov(a,c.x,l.x,u.x,h.x),Ov(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new qe().fromArray(s))}return this}},Vf=Object.freeze({__proto__:null,ArcCurve:kf,CatmullRomCurve3:us,CubicBezierCurve:Au,CubicBezierCurve3:Of,EllipseCurve:rl,LineCurve:Eu,LineCurve3:Bf,QuadraticBezierCurve:Cu,QuadraticBezierCurve3:Ru,SplineCurve:Iu}),Hf=class extends Ns{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Vf[s.type]().fromJSON(s))}return this}},Pu=class extends Hf{constructor(e){super(),this.type="Path",this.currentPoint=new qe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Eu(this.currentPoint.clone(),new qe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Cu(this.currentPoint.clone(),new qe(e,t),new qe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Au(this.currentPoint.clone(),new qe(e,t),new qe(i,s),new qe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Iu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new rl(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ko=class extends Pu{constructor(e){super(e),this.uuid=ea(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Pu().fromJSON(s))}return this}};function aS(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=k1(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=fS(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Lu(r,o,t,a,c,l,0),o}function k1(n,e,t,i,s){let r;if(s===wS(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Bv(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Bv(o/i|0,n[o],n[o+1],r);return r&&ol(r,r.next)&&(Uu(r),r=r.next),r}function za(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ol(t,t.next)||ei(t.prev,t,t.next)===0)){if(Uu(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Lu(n,e,t,i,s,r,o){if(!n)return;!o&&r&&xS(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?lS(n,i,s,r):cS(n)){e.push(c.i,n.i,l.i),Uu(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=uS(za(n),e),Lu(n,e,t,i,s,r,2)):o===2&&hS(n,e,t,i,s,r):Lu(za(n),e,t,i,s,r,1);break}}}function cS(n){let e=n.prev,t=n,i=n.next;if(ei(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&lu(s,a,r,c,o,l,g.x,g.y)&&ei(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lS(n,e,t,i){let s=n.prev,r=n,o=n.next;if(ei(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),x=Math.max(a,c,l),m=Math.max(u,h,f),p=Xm(d,g,e,t,i),_=Xm(x,m,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&lu(a,u,c,h,l,f,v.x,v.y)&&ei(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&lu(a,u,c,h,l,f,y.x,y.y)&&ei(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&lu(a,u,c,h,l,f,v.x,v.y)&&ei(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&lu(a,u,c,h,l,f,y.x,y.y)&&ei(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function uS(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ol(i,s)&&B1(i,t,t.next,s)&&Du(i,s)&&Du(s,i)&&(e.push(i.i,t.i,s.i),Uu(t),Uu(t.next),t=n=s),t=t.next}while(t!==n);return za(t)}function hS(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_S(o,a)){let c=V1(o,a);o=za(o,o.next),c=za(c,c.next),Lu(o,e,t,i,s,r,0),Lu(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function fS(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=k1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(yS(l))}s.sort(dS);for(let r=0;r<s.length;r++)t=pS(s[r],t);return t}function dS(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function pS(n,e){let t=mS(n,e);if(!t)return e;let i=V1(t,n);return za(i,i.next),za(t,t.next)}function mS(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(ol(n,t))return t;do{if(ol(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&O1(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Du(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&gS(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function gS(n,e){return ei(n.prev,n,e.prev)<0&&ei(e.next,n,n.next)<0}function xS(n,e,t,i){let s=n;do s.z===0&&(s.z=Xm(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,vS(s)}function vS(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Xm(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function yS(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function O1(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function lu(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&O1(n,e,t,i,s,r,o,a)}function _S(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!MS(n,e)&&(Du(n,e)&&Du(e,n)&&bS(n,e)&&(ei(n.prev,n,e.prev)||ei(n,e.prev,e))||ol(n,e)&&ei(n.prev,n,n.next)>0&&ei(e.prev,e,e.next)>0)}function ei(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ol(n,e){return n.x===e.x&&n.y===e.y}function B1(n,e,t,i){let s=Af(ei(n,e,t)),r=Af(ei(n,e,i)),o=Af(ei(t,i,n)),a=Af(ei(t,i,e));return!!(s!==r&&o!==a||s===0&&Tf(n,t,e)||r===0&&Tf(n,i,e)||o===0&&Tf(t,n,i)||a===0&&Tf(t,e,i))}function Tf(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Af(n){return n>0?1:n<0?-1:0}function MS(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&B1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Du(n,e){return ei(n.prev,n,n.next)<0?ei(n,e,n.next)>=0&&ei(n,n.prev,e)>=0:ei(n,e,n.prev)<0||ei(n,n.next,e)<0}function bS(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function V1(n,e){let t=qm(n.i,n.x,n.y),i=qm(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Bv(n,e,t,i){let s=qm(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Uu(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qm(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wS(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ym=class{static triangulate(e,t,i=2){return aS(e,t,i)}},Ca=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Vv(e),Hv(i,e);let o=e.length;t.forEach(Vv);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Hv(i,t[c]);let a=Ym.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Vv(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Hv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ka=class n extends An{constructor(e=new Ko([new qe(.5,.5),new qe(-.5,.5),new qe(-.5,-.5),new qe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new tn(s,3)),this.setAttribute("uv",new tn(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:SS,v,y=!1,M,T,S,E;p&&(v=p.getSpacedPoints(u),y=!0,f=!1,M=p.computeFrenetFrames(u,!1),T=new N,S=new N,E=new N),f||(m=0,d=0,g=0,x=0);let w=a.extractPoints(l),b=w.shape,C=w.holes;if(!Ca.isClockWise(b)){b=b.reverse();for(let _e=0,we=C.length;_e<we;_e++){let ve=C[_e];Ca.isClockWise(ve)&&(C[_e]=ve.reverse())}}function U(_e){let ve=10000000000000001e-36,Me=_e[0];for(let xe=1;xe<=_e.length;xe++){let Ee=xe%_e.length,Ne=_e[Ee],xt=Ne.x-Me.x,mt=Ne.y-Me.y,P=xt*xt+mt*mt,R=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Me.x),Math.abs(Me.y)),j=ve*R*R;if(P<=j){_e.splice(Ee,1),xe--;continue}Me=Ne}}U(b),C.forEach(U);let k=C.length,z=b;for(let _e=0;_e<k;_e++){let we=C[_e];b=b.concat(we)}function O(_e,we,ve){return we||console.error("THREE.ExtrudeGeometry: vec does not exist"),_e.clone().addScaledVector(we,ve)}let Q=b.length;function Z(_e,we,ve){let Me,xe,Ee,Ne=_e.x-we.x,xt=_e.y-we.y,mt=ve.x-_e.x,P=ve.y-_e.y,R=Ne*Ne+xt*xt,j=Ne*P-xt*mt;if(Math.abs(j)>Number.EPSILON){let re=Math.sqrt(R),Ae=Math.sqrt(mt*mt+P*P),le=we.x-xt/re,st=we.y+Ne/re,Xe=ve.x-P/Ae,ht=ve.y+mt/Ae,nt=((Xe-le)*P-(ht-st)*mt)/(Ne*P-xt*mt);Me=le+Ne*nt-_e.x,xe=st+xt*nt-_e.y;let Le=Me*Me+xe*xe;if(Le<=2)return new qe(Me,xe);Ee=Math.sqrt(Le/2)}else{let re=!1;Ne>Number.EPSILON?mt>Number.EPSILON&&(re=!0):Ne<-Number.EPSILON?mt<-Number.EPSILON&&(re=!0):Math.sign(xt)===Math.sign(P)&&(re=!0),re?(Me=-xt,xe=Ne,Ee=Math.sqrt(R)):(Me=Ne,xe=xt,Ee=Math.sqrt(R/2))}return new qe(Me/Ee,xe/Ee)}let fe=[];for(let _e=0,we=z.length,ve=we-1,Me=_e+1;_e<we;_e++,ve++,Me++)ve===we&&(ve=0),Me===we&&(Me=0),fe[_e]=Z(z[_e],z[ve],z[Me]);let be=[],ie,de=fe.concat();for(let _e=0,we=k;_e<we;_e++){let ve=C[_e];ie=[];for(let Me=0,xe=ve.length,Ee=xe-1,Ne=Me+1;Me<xe;Me++,Ee++,Ne++)Ee===xe&&(Ee=0),Ne===xe&&(Ne=0),ie[Me]=Z(ve[Me],ve[Ee],ve[Ne]);be.push(ie),de=de.concat(ie)}let ee;if(m===0)ee=Ca.triangulateShape(z,C);else{let _e=[],we=[];for(let ve=0;ve<m;ve++){let Me=ve/m,xe=d*Math.cos(Me*Math.PI/2),Ee=g*Math.sin(Me*Math.PI/2)+x;for(let Ne=0,xt=z.length;Ne<xt;Ne++){let mt=O(z[Ne],fe[Ne],Ee);ce(mt.x,mt.y,-xe),Me===0&&_e.push(mt)}for(let Ne=0,xt=k;Ne<xt;Ne++){let mt=C[Ne];ie=be[Ne];let P=[];for(let R=0,j=mt.length;R<j;R++){let re=O(mt[R],ie[R],Ee);ce(re.x,re.y,-xe),Me===0&&P.push(re)}Me===0&&we.push(P)}}ee=Ca.triangulateShape(_e,we)}let ae=ee.length,H=g+x;for(let _e=0;_e<Q;_e++){let we=f?O(b[_e],de[_e],H):b[_e];y?(S.copy(M.normals[0]).multiplyScalar(we.x),T.copy(M.binormals[0]).multiplyScalar(we.y),E.copy(v[0]).add(S).add(T),ce(E.x,E.y,E.z)):ce(we.x,we.y,0)}for(let _e=1;_e<=u;_e++)for(let we=0;we<Q;we++){let ve=f?O(b[we],de[we],H):b[we];y?(S.copy(M.normals[_e]).multiplyScalar(ve.x),T.copy(M.binormals[_e]).multiplyScalar(ve.y),E.copy(v[_e]).add(S).add(T),ce(E.x,E.y,E.z)):ce(ve.x,ve.y,h/u*_e)}for(let _e=m-1;_e>=0;_e--){let we=_e/m,ve=d*Math.cos(we*Math.PI/2),Me=g*Math.sin(we*Math.PI/2)+x;for(let xe=0,Ee=z.length;xe<Ee;xe++){let Ne=O(z[xe],fe[xe],Me);ce(Ne.x,Ne.y,h+ve)}for(let xe=0,Ee=C.length;xe<Ee;xe++){let Ne=C[xe];ie=be[xe];for(let xt=0,mt=Ne.length;xt<mt;xt++){let P=O(Ne[xt],ie[xt],Me);y?ce(P.x,P.y+v[u-1].y,v[u-1].x+ve):ce(P.x,P.y,h+ve)}}}F(),V();function F(){let _e=s.length/3;if(f){let we=0,ve=Q*we;for(let Me=0;Me<ae;Me++){let xe=ee[Me];ge(xe[2]+ve,xe[1]+ve,xe[0]+ve)}we=u+m*2,ve=Q*we;for(let Me=0;Me<ae;Me++){let xe=ee[Me];ge(xe[0]+ve,xe[1]+ve,xe[2]+ve)}}else{for(let we=0;we<ae;we++){let ve=ee[we];ge(ve[2],ve[1],ve[0])}for(let we=0;we<ae;we++){let ve=ee[we];ge(ve[0]+Q*u,ve[1]+Q*u,ve[2]+Q*u)}}i.addGroup(_e,s.length/3-_e,0)}function V(){let _e=s.length/3,we=0;$(z,we),we+=z.length;for(let ve=0,Me=C.length;ve<Me;ve++){let xe=C[ve];$(xe,we),we+=xe.length}i.addGroup(_e,s.length/3-_e,1)}function $(_e,we){let ve=_e.length;for(;--ve>=0;){let Me=ve,xe=ve-1;xe<0&&(xe=_e.length-1);for(let Ee=0,Ne=u+m*2;Ee<Ne;Ee++){let xt=Q*Ee,mt=Q*(Ee+1),P=we+Me+xt,R=we+xe+xt,j=we+xe+mt,re=we+Me+mt;Ue(P,R,j,re)}}}function ce(_e,we,ve){c.push(_e),c.push(we),c.push(ve)}function ge(_e,we,ve){Qe(_e),Qe(we),Qe(ve);let Me=s.length/3,xe=_.generateTopUV(i,s,Me-3,Me-2,Me-1);L(xe[0]),L(xe[1]),L(xe[2])}function Ue(_e,we,ve,Me){Qe(_e),Qe(we),Qe(Me),Qe(we),Qe(ve),Qe(Me);let xe=s.length/3,Ee=_.generateSideWallUV(i,s,xe-6,xe-3,xe-2,xe-1);L(Ee[0]),L(Ee[1]),L(Ee[3]),L(Ee[1]),L(Ee[2]),L(Ee[3])}function Qe(_e){s.push(c[_e*3+0]),s.push(c[_e*3+1]),s.push(c[_e*3+2])}function L(_e){r.push(_e.x),r.push(_e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return TS(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vf[s.type]().fromJSON(s)),new n(i,e.options)}},SS={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new qe(r,o),new qe(a,c),new qe(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new qe(o,1-c),new qe(l,1-h),new qe(f,1-g),new qe(x,1-p)]:[new qe(a,1-c),new qe(u,1-h),new qe(d,1-g),new qe(m,1-p)]}};function TS(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bn=class n extends An{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let _=p*f-o;for(let v=0;v<l;v++){let y=v*h-r;g.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),M=_+1+l*(p+1),T=_+1+l*p;d.push(v,y,T),d.push(y,M,T)}this.setIndex(d),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Nu=class n extends An{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new N,g=new qe;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,v=_,y=_+i+1,M=_+i+2,T=_+1;a.push(v,y,T),a.push(y,M,T)}}this.setIndex(a),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(l,3)),this.setAttribute("uv",new tn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Fu=class n extends An{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new N,f=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let T=M/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(T+y,1-v),_.push(l++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let v=u[p][_+1],y=u[p][_],M=u[p+1][_],T=u[p+1][_+1];(p!==0||o>0)&&d.push(v,y,T),(p!==i-1||c<Math.PI)&&d.push(y,M,T)}this.setIndex(d),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zu=class n extends An{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new tn(a,3)),this.setAttribute("normal",new tn(c,3)),this.setAttribute("uv",new tn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var io=class n extends An{constructor(e=new Ru(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new qe,u=new N,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new tn(h,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(d,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),_(),p()}function m(v){u=e.getPointAt(v/t,u);let y=o.normals[v],M=o.binormals[v];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,E=Math.sin(S),w=-Math.cos(S);c.x=w*y.x+E*M.x,c.y=w*y.y+E*M.y,c.z=w*y.z+E*M.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let M=(s+1)*(v-1)+(y-1),T=(s+1)*v+(y-1),S=(s+1)*v+y,E=(s+1)*(v-1)+y;g.push(M,T,E),g.push(T,S,E)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)l.x=v/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Vf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var dn=class extends to{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hg,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ku=class extends dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Gf=class extends to{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wf=class extends to{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ef(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function AS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ES(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Gv(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function H1(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Oa=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xf=class extends Oa{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bm,endingEnd:Bm}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vm:r=e,a=2*t-i;break;case Hm:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Vm:o=e,c=2*i-t;break;case Hm:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+_*o[l+M]+v*o[c+M]+y*o[h+M];return r}},qf=class extends Oa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Yf=class extends Oa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bs=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ef(t,this.TimeBufferType),this.values=Ef(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ef(e.times,Array),values:Ef(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case Jc:t=this.InterpolantFactoryMethodLinear;break;case Cf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Jc;case this.InterpolantFactoryMethodSmooth:return Cf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&AS(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cf,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bs.prototype.ValueTypeName="";bs.prototype.TimeBufferType=Float32Array;bs.prototype.ValueBufferType=Float32Array;bs.prototype.DefaultInterpolation=Jc;var so=class extends bs{constructor(e,t,i){super(e,t,i)}};so.prototype.ValueTypeName="bool";so.prototype.ValueBufferType=Array;so.prototype.DefaultInterpolation=Pa;so.prototype.InterpolantFactoryMethodLinear=void 0;so.prototype.InterpolantFactoryMethodSmooth=void 0;var Ou=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}};Ou.prototype.ValueTypeName="color";var ro=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}};ro.prototype.ValueTypeName="number";var Zf=class extends Oa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},oo=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Zf(this.times,this.values,this.getValueSize(),e)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends bs{constructor(e,t,i){super(e,t,i)}};ao.prototype.ValueTypeName="string";ao.prototype.ValueBufferType=Array;ao.prototype.DefaultInterpolation=Pa;ao.prototype.InterpolantFactoryMethodLinear=void 0;ao.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}};co.prototype.ValueTypeName="vector";var Bu=class{constructor(e="",t=-1,i=[],s=S1){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ea(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(RS(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(bs.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=ES(c);c=Gv(c,1,u),l=Gv(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ro(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];H1(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let _=0;_!==f[g].morphTargets.length;++_){let v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new ro(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";i(co,d+".position",f,"pos",s),i(oo,d+".quaternion",f,"rot",s),i(co,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function CS(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ro;case"vector":case"vector2":case"vector3":case"vector4":return co;case"color":return Ou;case"quaternion":return oo;case"bool":case"boolean":return so;case"string":return ao}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function RS(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=CS(n.type);if(n.times===void 0){let t=[],i=[];H1(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var $f=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},G1=new $f,Jf=class{constructor(e){this.manager=e!==void 0?e:G1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vu=class extends Ei{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ba=class extends Vu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Om=new At,Wv=new N,Xv=new N,Zm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=mr,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Wv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wv),Xv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xv),t.updateMatrixWorld(),Om.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Om,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Om)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Va=class extends _u{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$m=class extends Zm{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends Vu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ei.DEFAULT_UP),this.updateMatrix(),this.target=new Ei,this.shadow=new $m}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Kf=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vg="\\[\\]\\.:\\/",IS=new RegExp("["+vg+"]","g"),yg="[^"+vg+"]",PS="[^"+vg.replace("\\.","")+"]",LS=/((?:WC+[\/:])*)/.source.replace("WC",yg),DS=/(WCOD+)?/.source.replace("WCOD",PS),US=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yg),NS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yg),FS=new RegExp("^"+LS+DS+US+NS+"$"),zS=["material","materials","bones","map"],Jm=class{constructor(e,t,i){let s=i||Tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(IS,"")}static parseTrackName(e){let t=FS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tn.Composite=Jm;Tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tn.prototype.GetterByBindingType=[Tn.prototype._getValue_direct,Tn.prototype._getValue_array,Tn.prototype._getValue_arrayElement,Tn.prototype._getValue_toArray];Tn.prototype.SetterByBindingTypeAndVersioning=[[Tn.prototype._setValue_direct,Tn.prototype._setValue_direct_setNeedsUpdate,Tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_array,Tn.prototype._setValue_array_setNeedsUpdate,Tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_arrayElement,Tn.prototype._setValue_arrayElement_setNeedsUpdate,Tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_fromArray,Tn.prototype._setValue_fromArray_setNeedsUpdate,Tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var II=new Float32Array(1);var qv=new At,Hu=class{constructor(e,t,i=0,s=1/0){this.ray=new Jo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new el,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qv),this}intersectObject(e,t=!0,i=[]){return Km(e,this,i,t),i.sort(Yv),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Km(e[s],this,i,t);return i.sort(Yv),i}};function Yv(n,e){return n.distance-e.distance}function Km(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Km(r[o],e,t,!0)}}function _g(n,e,t,i){let s=kS(i);switch(t){case cg:return n*e;case hd:return n*e/s.components*s.byteLength;case fd:return n*e/s.components*s.byteLength;case ug:return n*e*2/s.components*s.byteLength;case dd:return n*e*2/s.components*s.byteLength;case lg:return n*e*3/s.components*s.byteLength;case ns:return n*e*4/s.components*s.byteLength;case pd:return n*e*4/s.components*s.byteLength;case Xu:case qu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yu:case Zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gd:case vd:return Math.max(n,16)*Math.max(e,8)/4;case md:case xd:return Math.max(n,8)*Math.max(e,8)/2;case yd:case _d:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Md:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ed:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Id:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ld:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Dd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ud:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Nd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fd:case zd:case kd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Od:case Bd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Vd:case Hd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kS(n){switch(n){case mr:case sg:return{byteLength:1,components:1};case cl:case rg:case Qo:return{byteLength:2,components:1};case ld:case ud:return{byteLength:2,components:4};case jo:case cd:case gr:return{byteLength:4,components:1};case og:case ag:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dy(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function WS(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var XS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qS=`#ifdef USE_ALPHAHASH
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
#endif`,YS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$S=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,JS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,KS=`#ifdef USE_AOMAP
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
#endif`,jS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,QS=`#ifdef USE_BATCHING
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
#endif`,e2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s2=`#ifdef USE_IRIDESCENCE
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
#endif`,r2=`#ifdef USE_BUMPMAP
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
#endif`,o2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,p2=`#define PI 3.141592653589793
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
} // validated`,m2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,g2=`vec3 transformedNormal = objectNormal;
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
#endif`,x2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M2="gl_FragColor = linearToOutputTexel( gl_FragColor );",b2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w2=`#ifdef USE_ENVMAP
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
#endif`,S2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T2=`#ifdef USE_ENVMAP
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
#endif`,A2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E2=`#ifdef USE_ENVMAP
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
#endif`,C2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L2=`#ifdef USE_GRADIENTMAP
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
}`,D2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F2=`uniform bool receiveShadow;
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
#endif`,z2=`#ifdef USE_ENVMAP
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
#endif`,k2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H2=`PhysicalMaterial material;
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
#endif`,G2=`struct PhysicalMaterial {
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
}`,W2=`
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
#endif`,X2=`#if defined( RE_IndirectDiffuse )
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
#endif`,q2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eT=`#if defined( USE_POINTS_UV )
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
#endif`,tT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oT=`#ifdef USE_MORPHTARGETS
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
#endif`,aT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dT=`#ifdef USE_NORMALMAP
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
#endif`,pT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_T=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ST=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ET=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,RT=`float getShadowMask() {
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
}`,IT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PT=`#ifdef USE_SKINNING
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
#endif`,LT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DT=`#ifdef USE_SKINNING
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
#endif`,UT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kT=`#ifdef USE_TRANSMISSION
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
#endif`,OT=`#ifdef USE_TRANSMISSION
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
#endif`,BT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XT=`uniform sampler2D t2D;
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
}`,qT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YT=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ZT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$T=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JT=`#include <common>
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
}`,KT=`#if DEPTH_PACKING == 3200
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
}`,jT=`#define DISTANCE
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
}`,QT=`#define DISTANCE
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
}`,eA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nA=`uniform float scale;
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
}`,iA=`uniform vec3 diffuse;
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
}`,sA=`#include <common>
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
}`,rA=`uniform vec3 diffuse;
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
}`,oA=`#define LAMBERT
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
}`,aA=`#define LAMBERT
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
}`,cA=`#define MATCAP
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
}`,lA=`#define MATCAP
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
}`,uA=`#define NORMAL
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
}`,hA=`#define NORMAL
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
}`,fA=`#define PHONG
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
}`,dA=`#define PHONG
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
}`,pA=`#define STANDARD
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
}`,mA=`#define STANDARD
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
}`,gA=`#define TOON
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
}`,xA=`#define TOON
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
}`,vA=`uniform float size;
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
}`,yA=`uniform vec3 diffuse;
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
}`,_A=`#include <common>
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
}`,MA=`uniform vec3 color;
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
}`,bA=`uniform float rotation;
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
}`,wA=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:XS,alphahash_pars_fragment:qS,alphamap_fragment:YS,alphamap_pars_fragment:ZS,alphatest_fragment:$S,alphatest_pars_fragment:JS,aomap_fragment:KS,aomap_pars_fragment:jS,batching_pars_vertex:QS,batching_vertex:e2,begin_vertex:t2,beginnormal_vertex:n2,bsdfs:i2,iridescence_fragment:s2,bumpmap_pars_fragment:r2,clipping_planes_fragment:o2,clipping_planes_pars_fragment:a2,clipping_planes_pars_vertex:c2,clipping_planes_vertex:l2,color_fragment:u2,color_pars_fragment:h2,color_pars_vertex:f2,color_vertex:d2,common:p2,cube_uv_reflection_fragment:m2,defaultnormal_vertex:g2,displacementmap_pars_vertex:x2,displacementmap_vertex:v2,emissivemap_fragment:y2,emissivemap_pars_fragment:_2,colorspace_fragment:M2,colorspace_pars_fragment:b2,envmap_fragment:w2,envmap_common_pars_fragment:S2,envmap_pars_fragment:T2,envmap_pars_vertex:A2,envmap_physical_pars_fragment:z2,envmap_vertex:E2,fog_vertex:C2,fog_pars_vertex:R2,fog_fragment:I2,fog_pars_fragment:P2,gradientmap_pars_fragment:L2,lightmap_pars_fragment:D2,lights_lambert_fragment:U2,lights_lambert_pars_fragment:N2,lights_pars_begin:F2,lights_toon_fragment:k2,lights_toon_pars_fragment:O2,lights_phong_fragment:B2,lights_phong_pars_fragment:V2,lights_physical_fragment:H2,lights_physical_pars_fragment:G2,lights_fragment_begin:W2,lights_fragment_maps:X2,lights_fragment_end:q2,logdepthbuf_fragment:Y2,logdepthbuf_pars_fragment:Z2,logdepthbuf_pars_vertex:$2,logdepthbuf_vertex:J2,map_fragment:K2,map_pars_fragment:j2,map_particle_fragment:Q2,map_particle_pars_fragment:eT,metalnessmap_fragment:tT,metalnessmap_pars_fragment:nT,morphinstance_vertex:iT,morphcolor_vertex:sT,morphnormal_vertex:rT,morphtarget_pars_vertex:oT,morphtarget_vertex:aT,normal_fragment_begin:cT,normal_fragment_maps:lT,normal_pars_fragment:uT,normal_pars_vertex:hT,normal_vertex:fT,normalmap_pars_fragment:dT,clearcoat_normal_fragment_begin:pT,clearcoat_normal_fragment_maps:mT,clearcoat_pars_fragment:gT,iridescence_pars_fragment:xT,opaque_fragment:vT,packing:yT,premultiplied_alpha_fragment:_T,project_vertex:MT,dithering_fragment:bT,dithering_pars_fragment:wT,roughnessmap_fragment:ST,roughnessmap_pars_fragment:TT,shadowmap_pars_fragment:AT,shadowmap_pars_vertex:ET,shadowmap_vertex:CT,shadowmask_pars_fragment:RT,skinbase_vertex:IT,skinning_pars_vertex:PT,skinning_vertex:LT,skinnormal_vertex:DT,specularmap_fragment:UT,specularmap_pars_fragment:NT,tonemapping_fragment:FT,tonemapping_pars_fragment:zT,transmission_fragment:kT,transmission_pars_fragment:OT,uv_pars_fragment:BT,uv_pars_vertex:VT,uv_vertex:HT,worldpos_vertex:GT,background_vert:WT,background_frag:XT,backgroundCube_vert:qT,backgroundCube_frag:YT,cube_vert:ZT,cube_frag:$T,depth_vert:JT,depth_frag:KT,distanceRGBA_vert:jT,distanceRGBA_frag:QT,equirect_vert:eA,equirect_frag:tA,linedashed_vert:nA,linedashed_frag:iA,meshbasic_vert:sA,meshbasic_frag:rA,meshlambert_vert:oA,meshlambert_frag:aA,meshmatcap_vert:cA,meshmatcap_frag:lA,meshnormal_vert:uA,meshnormal_frag:hA,meshphong_vert:fA,meshphong_frag:dA,meshphysical_vert:pA,meshphysical_frag:mA,meshtoon_vert:gA,meshtoon_frag:xA,points_vert:vA,points_frag:yA,shadow_vert:_A,shadow_frag:MA,sprite_vert:bA,sprite_frag:wA},ut={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Rr={basic:{uniforms:is([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:is([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new ct(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:is([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:is([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:is([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new ct(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:is([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:is([ut.points,ut.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:is([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:is([ut.common,ut.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:is([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:is([ut.sprite,ut.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:is([ut.common,ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:is([ut.lights,ut.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Rr.physical={uniforms:is([Rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Wd={r:0,b:0,g:0},Za=new ts,SA=new At;function TA(n,e,t,i,s,r,o){let a=new ct(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,M=g(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Wu)?(u===void 0&&(u=new Vt(new Ci(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Ya(Rr.backgroundCube.uniforms),vertexShader:Rr.backgroundCube.vertexShader,fragmentShader:Rr.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Za.copy(y.backgroundRotation),Za.x*=-1,Za.y*=-1,Za.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Za.y*=-1,Za.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(SA.makeRotationFromEuler(Za)),u.material.toneMapped=gn.getTransfer(M.colorSpace)!==Rn,(h!==M||f!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Vt(new bn(2,2),new ti({name:"BackgroundMaterial",uniforms:Ya(Rr.background.uniforms),vertexShader:Rr.background.vertexShader,fragmentShader:Rr.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=gn.getTransfer(M.colorSpace)!==Rn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Wd,gg(n)),i.buffers.color.setClear(Wd.r,Wd.g,Wd.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:_}}function AA(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,C,I,U,k){let z=!1,O=h(U,I,C);r!==O&&(r=O,l(r.object)),z=d(b,U,I,k),z&&g(b,U,I,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(b,C,I,U),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,C,I){let U=I.wireframe===!0,k=i[b.id];k===void 0&&(k={},i[b.id]=k);let z=k[C.id];z===void 0&&(z={},k[C.id]=z);let O=z[U];return O===void 0&&(O=f(c()),z[U]=O),O}function f(b){let C=[],I=[],U=[];for(let k=0;k<t;k++)C[k]=0,I[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:U,object:b,attributes:{},index:null}}function d(b,C,I,U){let k=r.attributes,z=C.attributes,O=0,Q=I.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let be=k[Z],ie=z[Z];if(ie===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),be===void 0||be.attribute!==ie||ie&&be.data!==ie.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function g(b,C,I,U){let k={},z=C.attributes,O=0,Q=I.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let be=z[Z];be===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(be=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(be=b.instanceColor));let ie={};ie.attribute=be,be&&be.data&&(ie.data=be.data),k[Z]=ie,O++}r.attributes=k,r.attributesNum=O,r.index=U}function x(){let b=r.newAttributes;for(let C=0,I=b.length;C<I;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let I=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;I[b]=1,U[b]===0&&(n.enableVertexAttribArray(b),U[b]=1),k[b]!==C&&(n.vertexAttribDivisor(b,C),k[b]=C)}function _(){let b=r.newAttributes,C=r.enabledAttributes;for(let I=0,U=C.length;I<U;I++)C[I]!==b[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function v(b,C,I,U,k,z,O){O===!0?n.vertexAttribIPointer(b,C,I,k,z):n.vertexAttribPointer(b,C,I,U,k,z)}function y(b,C,I,U){x();let k=U.attributes,z=I.getAttributes(),O=C.defaultAttributeValues;for(let Q in z){let Z=z[Q];if(Z.location>=0){let fe=k[Q];if(fe===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor)),fe!==void 0){let be=fe.normalized,ie=fe.itemSize,de=e.get(fe);if(de===void 0)continue;let ee=de.buffer,ae=de.type,H=de.bytesPerElement,F=ae===n.INT||ae===n.UNSIGNED_INT||fe.gpuType===cd;if(fe.isInterleavedBufferAttribute){let V=fe.data,$=V.stride,ce=fe.offset;if(V.isInstancedInterleavedBuffer){for(let ge=0;ge<Z.locationSize;ge++)p(Z.location+ge,V.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ge=0;ge<Z.locationSize;ge++)m(Z.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ge=0;ge<Z.locationSize;ge++)v(Z.location+ge,ie/Z.locationSize,ae,be,$*H,(ce+ie/Z.locationSize*ge)*H,F)}else{if(fe.isInstancedBufferAttribute){for(let V=0;V<Z.locationSize;V++)p(Z.location+V,fe.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let V=0;V<Z.locationSize;V++)m(Z.location+V);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let V=0;V<Z.locationSize;V++)v(Z.location+V,ie/Z.locationSize,ae,be,ie*H,ie/Z.locationSize*V*H,F)}}else if(O!==void 0){let be=O[Q];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(Z.location,be);break;case 3:n.vertexAttrib3fv(Z.location,be);break;case 4:n.vertexAttrib4fv(Z.location,be);break;default:n.vertexAttrib1fv(Z.location,be)}}}}_()}function M(){E();for(let b in i){let C=i[b];for(let I in C){let U=C[I];for(let k in U)u(U[k].object),delete U[k];delete C[I]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let I in C){let U=C[I];for(let k in U)u(U[k].object),delete U[k];delete C[I]}delete i[b.id]}function S(b){for(let C in i){let I=i[C];if(I[b.id]===void 0)continue;let U=I[b.id];for(let k in U)u(U[k].object),delete U[k];delete I[b.id]}}function E(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function EA(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function CA(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==ns&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let E=S===Qo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==mr&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==gr&&!E)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:M,maxSamples:T}}function RA(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Qi,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:i,v=_*4,y=p.clippingState||null;c.value=y,y=u(g,f,v,d);for(let M=0;M!==v;++M)y[M]=t[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function IA(n){let e=new WeakMap;function t(o,a){return a===rd?o.mapping=Ha:a===od&&(o.mapping=Ga),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===rd||a===od)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Uf(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var fl=4,W1=[.125,.215,.35,.446,.526,.582],Ka=20,Mg=new Va,X1=new ct,bg=null,wg=0,Sg=0,Tg=!1,Ja=(1+Math.sqrt(5))/2,hl=1/Ja,q1=[new N(-Ja,hl,0),new N(Ja,hl,0),new N(-hl,0,Ja),new N(hl,0,Ja),new N(0,Ja,-hl),new N(0,Ja,hl),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],PA=new N,Yd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=PA}=r;bg=this._renderer.getRenderTarget(),wg=this._renderer.getActiveCubeFace(),Sg=this._renderer.getActiveMipmapLevel(),Tg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bg,wg,Sg),this._renderer.xr.enabled=Tg,e.scissorTest=!1,Xd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ha||e.mapping===Ga?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bg=this._renderer.getRenderTarget(),wg=this._renderer.getActiveCubeFace(),Sg=this._renderer.getActiveMipmapLevel(),Tg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Wi,minFilter:Wi,generateMipmaps:!1,type:Qo,format:ns,colorSpace:La,depthBuffer:!1},s=Y1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Y1(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LA(r)),this._blurMaterial=DA(r,e,t)}return s}_compileMaterial(e){let t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,Mg)}_sceneToCubeUV(e,t,i,s,r){let c=new ni(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(X1),h.toneMapping=ho,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Da({name:"PMREM.Background",side:di,depthWrite:!1,depthTest:!1}),m=new Vt(new Ci,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(X1),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let M=this._cubeSize;Xd(s,y*M,v>2?M:0,M,M),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ha||e.mapping===Ga;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Z1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Xd(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Mg)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=q1[(s-r-1)%q1.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Vt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ka-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Ka;m>Ka&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ka}`);let p=[],_=0;for(let S=0;S<Ka;++S){let E=S/x,w=Math.exp(-E*E/2);p.push(w),S===0?_+=w:S<m&&(_+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let y=this._sizeLods[s],M=3*y*(s>v-fl?s-v+fl:0),T=4*(this._cubeSize-y);Xd(t,M,T,3*y,2*y),c.setRenderTarget(t),c.render(h,Mg)}};function LA(n){let e=[],t=[],i=[],s=n,r=n-fl+1+W1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-fl?c=W1[o-n+fl-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,E=T>2?0:-1,w=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];_.set(w,x*g*T),v.set(f,m*g*T);let b=[T,T,T,T,T,T];y.set(b,p*g*T)}let M=new An;M.setAttribute("position",new Yt(_,x)),M.setAttribute("uv",new Yt(v,m)),M.setAttribute("faceIndex",new Yt(y,p)),e.push(M),s>fl&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Y1(n,e,t){let i=new _s(n,e,t);return i.texture.mapping=Wu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xd(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function DA(n,e,t){let i=new Float32Array(Ka),s=new N(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:Ka,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fg(),fragmentShader:`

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
		`,blending:uo,depthTest:!1,depthWrite:!1})}function Z1(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fg(),fragmentShader:`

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
		`,blending:uo,depthTest:!1,depthWrite:!1})}function $1(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:uo,depthTest:!1,depthWrite:!1})}function Fg(){return`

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
	`}function UA(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===rd||c===od,u=c===Ha||c===Ga;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Yd(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Yd(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function NA(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&jc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function FA(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let M=_[v+0],T=_[v+1],S=_[v+2];f.push(M,T,T,S,S,M)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let M=v+0,T=v+1,S=v+2;f.push(M,T,T,S,S,M)}}else return;let m=new(mg(f)?yu:vu)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function zA(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function kA(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function OA(n,e,t){let i=new WeakMap,s=new Zt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let w=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*M*4*h),S=new xu(T,y,M,h);S.type=gr,S.needsUpdate=!0;let E=v*4;for(let b=0;b<h;b++){let C=m[b],I=p[b],U=_[b],k=y*M*4*b;for(let z=0;z<C.count;z++){let O=z*E;d===!0&&(s.fromBufferAttribute(C,z),T[k+O+0]=s.x,T[k+O+1]=s.y,T[k+O+2]=s.z,T[k+O+3]=0),g===!0&&(s.fromBufferAttribute(I,z),T[k+O+4]=s.x,T[k+O+5]=s.y,T[k+O+6]=s.z,T[k+O+7]=0),x===!0&&(s.fromBufferAttribute(U,z),T[k+O+8]=s.x,T[k+O+9]=s.y,T[k+O+10]=s.z,T[k+O+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:S,size:new qe(y,M)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function BA(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var py=new On,J1=new Na(1,1),my=new xu,gy=new Lf,xy=new Mu,K1=[],j1=[],Q1=new Float32Array(16),ey=new Float32Array(9),ty=new Float32Array(4);function ml(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=K1[s];if(r===void 0&&(r=new Float32Array(s),K1[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ri(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ii(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zd(n,e){let t=j1[e];t===void 0&&(t=new Int32Array(e),j1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function VA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function HA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ri(t,e))return;n.uniform2fv(this.addr,e),Ii(t,e)}}function GA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ri(t,e))return;n.uniform3fv(this.addr,e),Ii(t,e)}}function WA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ri(t,e))return;n.uniform4fv(this.addr,e),Ii(t,e)}}function XA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ri(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ii(t,e)}else{if(Ri(t,i))return;ty.set(i),n.uniformMatrix2fv(this.addr,!1,ty),Ii(t,i)}}function qA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ri(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ii(t,e)}else{if(Ri(t,i))return;ey.set(i),n.uniformMatrix3fv(this.addr,!1,ey),Ii(t,i)}}function YA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ri(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ii(t,e)}else{if(Ri(t,i))return;Q1.set(i),n.uniformMatrix4fv(this.addr,!1,Q1),Ii(t,i)}}function ZA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $A(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ri(t,e))return;n.uniform2iv(this.addr,e),Ii(t,e)}}function JA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ri(t,e))return;n.uniform3iv(this.addr,e),Ii(t,e)}}function KA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ri(t,e))return;n.uniform4iv(this.addr,e),Ii(t,e)}}function jA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function QA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ri(t,e))return;n.uniform2uiv(this.addr,e),Ii(t,e)}}function eE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ri(t,e))return;n.uniform3uiv(this.addr,e),Ii(t,e)}}function tE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ri(t,e))return;n.uniform4uiv(this.addr,e),Ii(t,e)}}function nE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(J1.compareFunction=fg,r=J1):r=py,t.setTexture2D(e||r,s)}function iE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gy,s)}function sE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xy,s)}function rE(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||my,s)}function oE(n){switch(n){case 5126:return VA;case 35664:return HA;case 35665:return GA;case 35666:return WA;case 35674:return XA;case 35675:return qA;case 35676:return YA;case 5124:case 35670:return ZA;case 35667:case 35671:return $A;case 35668:case 35672:return JA;case 35669:case 35673:return KA;case 5125:return jA;case 36294:return QA;case 36295:return eE;case 36296:return tE;case 35678:case 36198:case 36298:case 36306:case 35682:return nE;case 35679:case 36299:case 36307:return iE;case 35680:case 36300:case 36308:case 36293:return sE;case 36289:case 36303:case 36311:case 36292:return rE}}function aE(n,e){n.uniform1fv(this.addr,e)}function cE(n,e){let t=ml(e,this.size,2);n.uniform2fv(this.addr,t)}function lE(n,e){let t=ml(e,this.size,3);n.uniform3fv(this.addr,t)}function uE(n,e){let t=ml(e,this.size,4);n.uniform4fv(this.addr,t)}function hE(n,e){let t=ml(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fE(n,e){let t=ml(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dE(n,e){let t=ml(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pE(n,e){n.uniform1iv(this.addr,e)}function mE(n,e){n.uniform2iv(this.addr,e)}function gE(n,e){n.uniform3iv(this.addr,e)}function xE(n,e){n.uniform4iv(this.addr,e)}function vE(n,e){n.uniform1uiv(this.addr,e)}function yE(n,e){n.uniform2uiv(this.addr,e)}function _E(n,e){n.uniform3uiv(this.addr,e)}function ME(n,e){n.uniform4uiv(this.addr,e)}function bE(n,e,t){let i=this.cache,s=e.length,r=Zd(t,s);Ri(i,r)||(n.uniform1iv(this.addr,r),Ii(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||py,r[o])}function wE(n,e,t){let i=this.cache,s=e.length,r=Zd(t,s);Ri(i,r)||(n.uniform1iv(this.addr,r),Ii(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gy,r[o])}function SE(n,e,t){let i=this.cache,s=e.length,r=Zd(t,s);Ri(i,r)||(n.uniform1iv(this.addr,r),Ii(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||xy,r[o])}function TE(n,e,t){let i=this.cache,s=e.length,r=Zd(t,s);Ri(i,r)||(n.uniform1iv(this.addr,r),Ii(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||my,r[o])}function AE(n){switch(n){case 5126:return aE;case 35664:return cE;case 35665:return lE;case 35666:return uE;case 35674:return hE;case 35675:return fE;case 35676:return dE;case 5124:case 35670:return pE;case 35667:case 35671:return mE;case 35668:case 35672:return gE;case 35669:case 35673:return xE;case 5125:return vE;case 36294:return yE;case 36295:return _E;case 36296:return ME;case 35678:case 36198:case 36298:case 36306:case 35682:return bE;case 35679:case 36299:case 36307:return wE;case 35680:case 36300:case 36308:case 36293:return SE;case 36289:case 36303:case 36311:case 36292:return TE}}var Eg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=oE(t.type)}},Cg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AE(t.type)}},Rg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ag=/(\w+)(\])?(\[|\.)?/g;function ny(n,e){n.seq.push(e),n.map[e.id]=e}function EE(n,e,t){let i=n.name,s=i.length;for(Ag.lastIndex=0;;){let r=Ag.exec(i),o=Ag.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ny(t,l===void 0?new Eg(a,n,e):new Cg(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Rg(a),ny(t,h)),t=h}}}var dl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);EE(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function iy(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var CE=37297,RE=0;function IE(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var sy=new Xt;function PE(n){gn._getMatrix(sy,gn.workingColorSpace,n);let e=`mat3( ${sy.elements.map(t=>t.toFixed(4))} )`;switch(gn.getTransfer(n)){case pu:return[e,"LinearTransferOETF"];case Rn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ry(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+IE(n.getShaderSource(e),a)}else return r}function LE(n,e){let t=PE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function DE(n,e){let t;switch(e){case x1:t="Linear";break;case v1:t="Reinhard";break;case y1:t="Cineon";break;case _1:t="ACESFilmic";break;case b1:t="AgX";break;case w1:t="Neutral";break;case M1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qd=new N;function UE(){gn.getLuminanceCoefficients(qd);let n=qd.x.toFixed(4),e=qd.y.toFixed(4),t=qd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($u).join(`
`)}function FE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function zE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $u(n){return n!==""}function oy(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ay(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ig(n){return n.replace(kE,BE)}var OE=new Map;function BE(n,e){let t=Jt[e];if(t===void 0){let i=OE.get(e);if(i!==void 0)t=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ig(t)}var VE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cy(n){return n.replace(VE,HE)}function HE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ly(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function GE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Jv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Cr&&(e="SHADOWMAP_TYPE_VSM"),e}function WE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ha:case Ga:e="ENVMAP_TYPE_CUBE";break;case Wu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function XE(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ga&&(e="ENVMAP_MODE_REFRACTION"),e}function qE(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ng:e="ENVMAP_BLENDING_MULTIPLY";break;case m1:e="ENVMAP_BLENDING_MIX";break;case g1:e="ENVMAP_BLENDING_ADD";break}return e}function YE(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ZE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=GE(t),l=WE(t),u=XE(t),h=qE(t),f=YE(t),d=NE(t),g=FE(r),x=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($u).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($u).join(`
`),p.length>0&&(p+=`
`)):(m=[ly(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($u).join(`
`),p=[ly(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ho?"#define TONE_MAPPING":"",t.toneMapping!==ho?Jt.tonemapping_pars_fragment:"",t.toneMapping!==ho?DE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,LE("linearToOutputTexel",t.outputColorSpace),UE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($u).join(`
`)),o=Ig(o),o=oy(o,t),o=ay(o,t),a=Ig(a),a=oy(a,t),a=ay(a,t),o=cy(o),a=cy(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===dg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+m+o,y=_+p+a,M=iy(s,s.VERTEX_SHADER,v),T=iy(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(T)||"",z=I.trim(),O=U.trim(),Q=k.trim(),Z=!0,fe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,T);else{let be=ry(s,M,"vertex"),ie=ry(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+be+`
`+ie)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||Q==="")&&(fe=!1);fe&&(C.diagnostics={runnable:Z,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(M),s.deleteShader(T),E=new dl(s,x),w=zE(s,x)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,CE)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=RE++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}var $E=0,Pg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lg(e),t.set(e,i)),i}},Lg=class{constructor(e){this.id=$E++,this.code=e,this.usedTimes=0}};function JE(n,e,t,i,s,r,o){let a=new el,c=new Pg,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,C,I,U){let k=I.fog,z=U.geometry,O=w.isMeshStandardMaterial?I.environment:null,Q=(w.isMeshStandardMaterial?t:e).get(w.envMap||O),Z=Q&&Q.mapping===Wu?Q.image.height:null,fe=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let be=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ie=be!==void 0?be.length:0,de=0;z.morphAttributes.position!==void 0&&(de=1),z.morphAttributes.normal!==void 0&&(de=2),z.morphAttributes.color!==void 0&&(de=3);let ee,ae,H,F;if(fe){let bt=Rr[fe];ee=bt.vertexShader,ae=bt.fragmentShader}else ee=w.vertexShader,ae=w.fragmentShader,c.update(w),H=c.getVertexShaderID(w),F=c.getFragmentShaderID(w);let V=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),ce=U.isInstancedMesh===!0,ge=U.isBatchedMesh===!0,Ue=!!w.map,Qe=!!w.matcap,L=!!Q,_e=!!w.aoMap,we=!!w.lightMap,ve=!!w.bumpMap,Me=!!w.normalMap,xe=!!w.displacementMap,Ee=!!w.emissiveMap,Ne=!!w.metalnessMap,xt=!!w.roughnessMap,mt=w.anisotropy>0,P=w.clearcoat>0,R=w.dispersion>0,j=w.iridescence>0,re=w.sheen>0,Ae=w.transmission>0,le=mt&&!!w.anisotropyMap,st=P&&!!w.clearcoatMap,Xe=P&&!!w.clearcoatNormalMap,ht=P&&!!w.clearcoatRoughnessMap,nt=j&&!!w.iridescenceMap,Le=j&&!!w.iridescenceThicknessMap,We=re&&!!w.sheenColorMap,ot=re&&!!w.sheenRoughnessMap,it=!!w.specularMap,Je=!!w.specularColorMap,gt=!!w.specularIntensityMap,q=Ae&&!!w.transmissionMap,Ie=Ae&&!!w.thicknessMap,Ve=!!w.gradientMap,Ye=!!w.alphaMap,He=w.alphaTest>0,ye=!!w.alphaHash,te=!!w.extensions,pe=ho;w.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(pe=n.toneMapping);let et={shaderID:fe,shaderType:w.type,shaderName:w.name,vertexShader:ee,fragmentShader:ae,defines:w.defines,customVertexShaderID:H,customFragmentShaderID:F,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ge,batchingColor:ge&&U._colorsTexture!==null,instancing:ce,instancingColor:ce&&U.instanceColor!==null,instancingMorph:ce&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:La,alphaToCoverage:!!w.alphaToCoverage,map:Ue,matcap:Qe,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:Z,aoMap:_e,lightMap:we,bumpMap:ve,normalMap:Me,displacementMap:f&&xe,emissiveMap:Ee,normalMapObjectSpace:Me&&w.normalMapType===E1,normalMapTangentSpace:Me&&w.normalMapType===hg,metalnessMap:Ne,roughnessMap:xt,anisotropy:mt,anisotropyMap:le,clearcoat:P,clearcoatMap:st,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ht,dispersion:R,iridescence:j,iridescenceMap:nt,iridescenceThicknessMap:Le,sheen:re,sheenColorMap:We,sheenRoughnessMap:ot,specularMap:it,specularColorMap:Je,specularIntensityMap:gt,transmission:Ae,transmissionMap:q,thicknessMap:Ie,gradientMap:Ve,opaque:w.transparent===!1&&w.blending===Ra&&w.alphaToCoverage===!1,alphaMap:Ye,alphaTest:He,alphaHash:ye,combine:w.combine,mapUv:Ue&&x(w.map.channel),aoMapUv:_e&&x(w.aoMap.channel),lightMapUv:we&&x(w.lightMap.channel),bumpMapUv:ve&&x(w.bumpMap.channel),normalMapUv:Me&&x(w.normalMap.channel),displacementMapUv:xe&&x(w.displacementMap.channel),emissiveMapUv:Ee&&x(w.emissiveMap.channel),metalnessMapUv:Ne&&x(w.metalnessMap.channel),roughnessMapUv:xt&&x(w.roughnessMap.channel),anisotropyMapUv:le&&x(w.anisotropyMap.channel),clearcoatMapUv:st&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ot&&x(w.sheenRoughnessMap.channel),specularMapUv:it&&x(w.specularMap.channel),specularColorMapUv:Je&&x(w.specularColorMap.channel),specularIntensityMapUv:gt&&x(w.specularIntensityMap.channel),transmissionMapUv:q&&x(w.transmissionMap.channel),thicknessMapUv:Ie&&x(w.thicknessMap.channel),alphaMapUv:Ye&&x(w.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Me||mt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Ue||Ye),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:$,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:de,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ue&&w.map.isVideoTexture===!0&&gn.getTransfer(w.map.colorSpace)===Rn,decodeVideoTextureEmissive:Ee&&w.emissiveMap.isVideoTexture===!0&&gn.getTransfer(w.emissiveMap.colorSpace)===Rn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===hn,flipSided:w.side===di,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:te&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&w.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)b.push(C),b.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(_(b,w),v(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let b=g[w.type],C;if(b){let I=Rr[b];C=Gd.clone(I.uniforms)}else C=w.uniforms;return C}function M(w,b){let C;for(let I=0,U=u.length;I<U;I++){let k=u[I];if(k.cacheKey===b){C=k,++C.usedTimes;break}}return C===void 0&&(C=new ZE(n,b,w,r),u.push(C)),C}function T(w){if(--w.usedTimes===0){let b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}function S(w){c.remove(w)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:T,releaseShaderCache:S,programs:u,dispose:E}}function KE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function jE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function uy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hy(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,g,x,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||jE),i.length>1&&i.sort(f||uy),s.length>1&&s.sort(f||uy)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function QE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new hy,n.set(i,[o])):s>=r.length?(o=new hy,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function e3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new ct};break;case"SpotLight":t={position:new N,direction:new N,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function t3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var n3=0;function i3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function s3(n){let e=new e3,t=t3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let s=new N,r=new At,o=new At;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,v=0,y=0,M=0,T=0,S=0;l.sort(i3);for(let w=0,b=l.length;w<b;w++){let C=l[w],I=C.color,U=C.intensity,k=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=I.r*U,h+=I.g*U,f+=I.b*U;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],U);S++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,Z=t.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=z,i.directionalShadowMatrix[d]=C.shadow.matrix,_++}i.directional[d]=O,d++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(I).multiplyScalar(U),O.distance=k,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[x]=O;let Q=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,Q.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[x]=Q.matrix,C.castShadow){let Z=t.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=z,y++}x++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(I).multiplyScalar(U),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=O,m++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let Q=C.shadow,Z=t.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=O,g++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(U),O.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[p]=O,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==v||E.numSpotShadows!==y||E.numSpotMaps!==M||E.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=S,E.directionalLength=d,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=v,E.numSpotShadows=y,E.numSpotMaps=M,E.numLightProbes=S,i.version=n3++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function fy(n){let e=new s3(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function r3(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new fy(n),e.set(s,[a])):r>=o.length?(a=new fy(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var o3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a3=`uniform sampler2D shadow_pass;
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
}`;function c3(n,e,t){let i=new il,s=new qe,r=new qe,o=new Zt,a=new Gf({depthPacking:A1}),c=new Wf,l={},u=t.maxTextureSize,h={[ys]:di,[di]:ys,[hn]:hn},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:o3,fragmentShader:a3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new An;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Vt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gu;let p=this.type;this.render=function(T,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(uo),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==Cr&&this.type===Cr,k=p===Cr&&this.type!==Cr;for(let z=0,O=T.length;z<O;z++){let Q=T[z],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let fe=Z.getFrameExtents();if(s.multiply(fe),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/fe.x),s.x=r.x*fe.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/fe.y),s.y=r.y*fe.y,Z.mapSize.y=r.y)),Z.map===null||U===!0||k===!0){let ie=this.type!==Cr?{minFilter:es,magFilter:es}:{};Z.map!==null&&Z.map.dispose(),Z.map=new _s(s.x,s.y,ie),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let be=Z.getViewportCount();for(let ie=0;ie<be;ie++){let de=Z.getViewport(ie);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),I.viewport(o),Z.updateMatrices(Q,ie),i=Z.getFrustum(),y(S,E,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===Cr&&_(Z,E),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,C)};function _(T,S){let E=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _s(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(S,null,E,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(S,null,E,d,x,null)}function v(T,S,E,w){let b=null,C=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)b=C;else if(b=E.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let I=b.uuid,U=S.uuid,k=l[I];k===void 0&&(k={},l[I]=k);let z=k[U];z===void 0&&(z=b.clone(),k[U]=z,S.addEventListener("dispose",M)),b=z}if(b.visible=S.visible,b.wireframe=S.wireframe,w===Cr?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:h[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=n.properties.get(b);I.light=E}return b}function y(T,S,E,w,b){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Cr)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let U=e.update(T),k=T.material;if(Array.isArray(k)){let z=U.groups;for(let O=0,Q=z.length;O<Q;O++){let Z=z[O],fe=k[Z.materialIndex];if(fe&&fe.visible){let be=v(T,fe,w,b);T.onBeforeShadow(n,T,S,E,U,be,Z),n.renderBufferDirect(E,null,U,be,T,Z),T.onAfterShadow(n,T,S,E,U,be,Z)}}}else if(k.visible){let z=v(T,k,w,b);T.onBeforeShadow(n,T,S,E,U,z,null),n.renderBufferDirect(E,null,U,z,T,null),T.onAfterShadow(n,T,S,E,U,z,null)}}let I=T.children;for(let U=0,k=I.length;U<k;U++)y(I[U],S,E,w,b)}function M(T){T.target.removeEventListener("dispose",M);for(let E in l){let w=l[E],b=T.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var l3={[jf]:Qf,[ed]:id,[td]:sd,[Ia]:nd,[Qf]:jf,[id]:ed,[sd]:td,[nd]:Ia};function u3(n,e){function t(){let q=!1,Ie=new Zt,Ve=null,Ye=new Zt(0,0,0,0);return{setMask:function(He){Ve!==He&&!q&&(n.colorMask(He,He,He,He),Ve=He)},setLocked:function(He){q=He},setClear:function(He,ye,te,pe,et){et===!0&&(He*=pe,ye*=pe,te*=pe),Ie.set(He,ye,te,pe),Ye.equals(Ie)===!1&&(n.clearColor(He,ye,te,pe),Ye.copy(Ie))},reset:function(){q=!1,Ve=null,Ye.set(-1,0,0,0)}}}function i(){let q=!1,Ie=!1,Ve=null,Ye=null,He=null;return{setReversed:function(ye){if(Ie!==ye){let te=e.get("EXT_clip_control");ye?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Ie=ye;let pe=He;He=null,this.setClear(pe)}},getReversed:function(){return Ie},setTest:function(ye){ye?V(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(ye){Ve!==ye&&!q&&(n.depthMask(ye),Ve=ye)},setFunc:function(ye){if(Ie&&(ye=l3[ye]),Ye!==ye){switch(ye){case jf:n.depthFunc(n.NEVER);break;case Qf:n.depthFunc(n.ALWAYS);break;case ed:n.depthFunc(n.LESS);break;case Ia:n.depthFunc(n.LEQUAL);break;case td:n.depthFunc(n.EQUAL);break;case nd:n.depthFunc(n.GEQUAL);break;case id:n.depthFunc(n.GREATER);break;case sd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ye=ye}},setLocked:function(ye){q=ye},setClear:function(ye){He!==ye&&(Ie&&(ye=1-ye),n.clearDepth(ye),He=ye)},reset:function(){q=!1,Ve=null,Ye=null,He=null,Ie=!1}}}function s(){let q=!1,Ie=null,Ve=null,Ye=null,He=null,ye=null,te=null,pe=null,et=null;return{setTest:function(bt){q||(bt?V(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(bt){Ie!==bt&&!q&&(n.stencilMask(bt),Ie=bt)},setFunc:function(bt,Ft,Ot){(Ve!==bt||Ye!==Ft||He!==Ot)&&(n.stencilFunc(bt,Ft,Ot),Ve=bt,Ye=Ft,He=Ot)},setOp:function(bt,Ft,Ot){(ye!==bt||te!==Ft||pe!==Ot)&&(n.stencilOp(bt,Ft,Ot),ye=bt,te=Ft,pe=Ot)},setLocked:function(bt){q=bt},setClear:function(bt){et!==bt&&(n.clearStencil(bt),et=bt)},reset:function(){q=!1,Ie=null,Ve=null,Ye=null,He=null,ye=null,te=null,pe=null,et=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,M=null,T=null,S=new ct(0,0,0),E=0,w=!1,b=null,C=null,I=null,U=null,k=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Q=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),O=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),O=Q>=2);let fe=null,be={},ie=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),ee=new Zt().fromArray(ie),ae=new Zt().fromArray(de);function H(q,Ie,Ve,Ye){let He=new Uint8Array(4),ye=n.createTexture();n.bindTexture(q,ye),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<Ve;te++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(Ie,0,n.RGBA,1,1,Ye,0,n.RGBA,n.UNSIGNED_BYTE,He):n.texImage2D(Ie+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,He);return ye}let F={};F[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(n.DEPTH_TEST),o.setFunc(Ia),ve(!1),Me(jm),V(n.CULL_FACE),_e(uo);function V(q){u[q]!==!0&&(n.enable(q),u[q]=!0)}function $(q){u[q]!==!1&&(n.disable(q),u[q]=!1)}function ce(q,Ie){return h[q]!==Ie?(n.bindFramebuffer(q,Ie),h[q]=Ie,q===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ie),q===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ie),!0):!1}function ge(q,Ie){let Ve=d,Ye=!1;if(q){Ve=f.get(Ie),Ve===void 0&&(Ve=[],f.set(Ie,Ve));let He=q.textures;if(Ve.length!==He.length||Ve[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,te=He.length;ye<te;ye++)Ve[ye]=n.COLOR_ATTACHMENT0+ye;Ve.length=He.length,Ye=!0}}else Ve[0]!==n.BACK&&(Ve[0]=n.BACK,Ye=!0);Ye&&n.drawBuffers(Ve)}function Ue(q){return g!==q?(n.useProgram(q),g=q,!0):!1}let Qe={[Yo]:n.FUNC_ADD,[jv]:n.FUNC_SUBTRACT,[Qv]:n.FUNC_REVERSE_SUBTRACT};Qe[e1]=n.MIN,Qe[t1]=n.MAX;let L={[n1]:n.ZERO,[i1]:n.ONE,[s1]:n.SRC_COLOR,[Rf]:n.SRC_ALPHA,[u1]:n.SRC_ALPHA_SATURATE,[c1]:n.DST_COLOR,[o1]:n.DST_ALPHA,[r1]:n.ONE_MINUS_SRC_COLOR,[If]:n.ONE_MINUS_SRC_ALPHA,[l1]:n.ONE_MINUS_DST_COLOR,[a1]:n.ONE_MINUS_DST_ALPHA,[h1]:n.CONSTANT_COLOR,[f1]:n.ONE_MINUS_CONSTANT_COLOR,[d1]:n.CONSTANT_ALPHA,[p1]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(q,Ie,Ve,Ye,He,ye,te,pe,et,bt){if(q===uo){x===!0&&($(n.BLEND),x=!1);return}if(x===!1&&(V(n.BLEND),x=!0),q!==Kv){if(q!==m||bt!==w){if((p!==Yo||y!==Yo)&&(n.blendEquation(n.FUNC_ADD),p=Yo,y=Yo),bt)switch(q){case Ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qm:n.blendFunc(n.ONE,n.ONE);break;case eg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case eg:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tg:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}_=null,v=null,M=null,T=null,S.set(0,0,0),E=0,m=q,w=bt}return}He=He||Ie,ye=ye||Ve,te=te||Ye,(Ie!==p||He!==y)&&(n.blendEquationSeparate(Qe[Ie],Qe[He]),p=Ie,y=He),(Ve!==_||Ye!==v||ye!==M||te!==T)&&(n.blendFuncSeparate(L[Ve],L[Ye],L[ye],L[te]),_=Ve,v=Ye,M=ye,T=te),(pe.equals(S)===!1||et!==E)&&(n.blendColor(pe.r,pe.g,pe.b,et),S.copy(pe),E=et),m=q,w=!1}function we(q,Ie){q.side===hn?$(n.CULL_FACE):V(n.CULL_FACE);let Ve=q.side===di;Ie&&(Ve=!Ve),ve(Ve),q.blending===Ra&&q.transparent===!1?_e(uo):_e(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ye=q.stencilWrite;a.setTest(Ye),Ye&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ee(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(q){b!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),b=q)}function Me(q){q!==Zv?(V(n.CULL_FACE),q!==C&&(q===jm?n.cullFace(n.BACK):q===$v?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),C=q}function xe(q){q!==I&&(O&&n.lineWidth(q),I=q)}function Ee(q,Ie,Ve){q?(V(n.POLYGON_OFFSET_FILL),(U!==Ie||k!==Ve)&&(n.polygonOffset(Ie,Ve),U=Ie,k=Ve)):$(n.POLYGON_OFFSET_FILL)}function Ne(q){q?V(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function xt(q){q===void 0&&(q=n.TEXTURE0+z-1),fe!==q&&(n.activeTexture(q),fe=q)}function mt(q,Ie,Ve){Ve===void 0&&(fe===null?Ve=n.TEXTURE0+z-1:Ve=fe);let Ye=be[Ve];Ye===void 0&&(Ye={type:void 0,texture:void 0},be[Ve]=Ye),(Ye.type!==q||Ye.texture!==Ie)&&(fe!==Ve&&(n.activeTexture(Ve),fe=Ve),n.bindTexture(q,Ie||F[q]),Ye.type=q,Ye.texture=Ie)}function P(){let q=be[fe];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function re(){try{n.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Xe(){try{n.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ht(){try{n.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function nt(){try{n.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Le(){try{n.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function We(q){ee.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),ee.copy(q))}function ot(q){ae.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),ae.copy(q))}function it(q,Ie){let Ve=l.get(Ie);Ve===void 0&&(Ve=new WeakMap,l.set(Ie,Ve));let Ye=Ve.get(q);Ye===void 0&&(Ye=n.getUniformBlockIndex(Ie,q.name),Ve.set(q,Ye))}function Je(q,Ie){let Ye=l.get(Ie).get(q);c.get(Ie)!==Ye&&(n.uniformBlockBinding(Ie,Ye,q.__bindingPointIndex),c.set(Ie,Ye))}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},fe=null,be={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,M=null,T=null,S=new ct(0,0,0),E=0,w=!1,b=null,C=null,I=null,U=null,k=null,ee.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:$,bindFramebuffer:ce,drawBuffers:ge,useProgram:Ue,setBlending:_e,setMaterial:we,setFlipSided:ve,setCullFace:Me,setLineWidth:xe,setPolygonOffset:Ee,setScissorTest:Ne,activeTexture:xt,bindTexture:mt,unbindTexture:P,compressedTexImage2D:R,compressedTexImage3D:j,texImage2D:nt,texImage3D:Le,updateUBOMapping:it,uniformBlockBinding:Je,texStorage2D:Xe,texStorage3D:ht,texSubImage2D:re,texSubImage3D:Ae,compressedTexSubImage2D:le,compressedTexSubImage3D:st,scissor:We,viewport:ot,reset:gt}}function h3(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,R){return d?new OffscreenCanvas(P,R):gu("canvas")}function x(P,R,j){let re=1,Ae=mt(P);if((Ae.width>j||Ae.height>j)&&(re=j/Math.max(Ae.width,Ae.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let le=Math.floor(re*Ae.width),st=Math.floor(re*Ae.height);h===void 0&&(h=g(le,st));let Xe=R?g(le,st):h;return Xe.width=le,Xe.height=st,Xe.getContext("2d").drawImage(P,0,0,le,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ae.width+"x"+Ae.height+") to ("+le+"x"+st+")."),Xe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ae.width+"x"+Ae.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,R,j,re,Ae=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let le=R;if(R===n.RED&&(j===n.FLOAT&&(le=n.R32F),j===n.HALF_FLOAT&&(le=n.R16F),j===n.UNSIGNED_BYTE&&(le=n.R8)),R===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.R8UI),j===n.UNSIGNED_SHORT&&(le=n.R16UI),j===n.UNSIGNED_INT&&(le=n.R32UI),j===n.BYTE&&(le=n.R8I),j===n.SHORT&&(le=n.R16I),j===n.INT&&(le=n.R32I)),R===n.RG&&(j===n.FLOAT&&(le=n.RG32F),j===n.HALF_FLOAT&&(le=n.RG16F),j===n.UNSIGNED_BYTE&&(le=n.RG8)),R===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.RG8UI),j===n.UNSIGNED_SHORT&&(le=n.RG16UI),j===n.UNSIGNED_INT&&(le=n.RG32UI),j===n.BYTE&&(le=n.RG8I),j===n.SHORT&&(le=n.RG16I),j===n.INT&&(le=n.RG32I)),R===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.RGB8UI),j===n.UNSIGNED_SHORT&&(le=n.RGB16UI),j===n.UNSIGNED_INT&&(le=n.RGB32UI),j===n.BYTE&&(le=n.RGB8I),j===n.SHORT&&(le=n.RGB16I),j===n.INT&&(le=n.RGB32I)),R===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),j===n.UNSIGNED_INT&&(le=n.RGBA32UI),j===n.BYTE&&(le=n.RGBA8I),j===n.SHORT&&(le=n.RGBA16I),j===n.INT&&(le=n.RGBA32I)),R===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),R===n.RGBA){let st=Ae?pu:gn.getTransfer(re);j===n.FLOAT&&(le=n.RGBA32F),j===n.HALF_FLOAT&&(le=n.RGBA16F),j===n.UNSIGNED_BYTE&&(le=st===Rn?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(P,R){let j;return P?R===null||R===jo||R===ll?j=n.DEPTH24_STENCIL8:R===gr?j=n.DEPTH32F_STENCIL8:R===cl&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===jo||R===ll?j=n.DEPTH_COMPONENT24:R===gr?j=n.DEPTH_COMPONENT32F:R===cl&&(j=n.DEPTH_COMPONENT16),j}function M(P,R){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==es&&P.minFilter!==Wi?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function T(P){let R=P.target;R.removeEventListener("dispose",T),E(R),R.isVideoTexture&&u.delete(R)}function S(P){let R=P.target;R.removeEventListener("dispose",S),b(R)}function E(P){let R=i.get(P);if(R.__webglInit===void 0)return;let j=P.source,re=f.get(j);if(re){let Ae=re[R.__cacheKey];Ae.usedTimes--,Ae.usedTimes===0&&w(P),Object.keys(re).length===0&&f.delete(j)}i.remove(P)}function w(P){let R=i.get(P);n.deleteTexture(R.__webglTexture);let j=P.source,re=f.get(j);delete re[R.__cacheKey],o.memory.textures--}function b(P){let R=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(R.__webglFramebuffer[re]))for(let Ae=0;Ae<R.__webglFramebuffer[re].length;Ae++)n.deleteFramebuffer(R.__webglFramebuffer[re][Ae]);else n.deleteFramebuffer(R.__webglFramebuffer[re]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[re])}else{if(Array.isArray(R.__webglFramebuffer))for(let re=0;re<R.__webglFramebuffer.length;re++)n.deleteFramebuffer(R.__webglFramebuffer[re]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let re=0;re<R.__webglColorRenderbuffer.length;re++)R.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[re]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let j=P.textures;for(let re=0,Ae=j.length;re<Ae;re++){let le=i.get(j[re]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(j[re])}i.remove(P)}let C=0;function I(){C=0}function U(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function k(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function z(P,R){let j=i.get(P);if(P.isVideoTexture&&Ne(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let re=P.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(j,P,R);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+R)}function O(P,R){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){F(j,P,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+R)}function Q(P,R){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){F(j,P,R);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+R)}function Z(P,R){let j=i.get(P);if(P.version>0&&j.__version!==P.version){V(j,P,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+R)}let fe={[dr]:n.REPEAT,[Er]:n.CLAMP_TO_EDGE,[Zo]:n.MIRRORED_REPEAT},be={[es]:n.NEAREST,[ad]:n.NEAREST_MIPMAP_NEAREST,[Wa]:n.NEAREST_MIPMAP_LINEAR,[Wi]:n.LINEAR,[al]:n.LINEAR_MIPMAP_NEAREST,[js]:n.LINEAR_MIPMAP_LINEAR},ie={[C1]:n.NEVER,[U1]:n.ALWAYS,[R1]:n.LESS,[fg]:n.LEQUAL,[I1]:n.EQUAL,[D1]:n.GEQUAL,[P1]:n.GREATER,[L1]:n.NOTEQUAL};function de(P,R){if(R.type===gr&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Wi||R.magFilter===al||R.magFilter===Wa||R.magFilter===js||R.minFilter===Wi||R.minFilter===al||R.minFilter===Wa||R.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,fe[R.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,fe[R.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,fe[R.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,be[R.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,be[R.minFilter]),R.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ie[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===es||R.minFilter!==Wa&&R.minFilter!==js||R.type===gr&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ee(P,R){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",T));let re=R.source,Ae=f.get(re);Ae===void 0&&(Ae={},f.set(re,Ae));let le=k(R);if(le!==P.__cacheKey){Ae[le]===void 0&&(Ae[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),Ae[le].usedTimes++;let st=Ae[P.__cacheKey];st!==void 0&&(Ae[P.__cacheKey].usedTimes--,st.usedTimes===0&&w(R)),P.__cacheKey=le,P.__webglTexture=Ae[le].texture}return j}function ae(P,R,j){return Math.floor(Math.floor(P/j)/R)}function H(P,R,j,re){let le=P.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,j,re,R.data);else{le.sort((Le,We)=>Le.start-We.start);let st=0;for(let Le=1;Le<le.length;Le++){let We=le[st],ot=le[Le],it=We.start+We.count,Je=ae(ot.start,R.width,4),gt=ae(We.start,R.width,4);ot.start<=it+1&&Je===gt&&ae(ot.start+ot.count-1,R.width,4)===Je?We.count=Math.max(We.count,ot.start+ot.count-We.start):(++st,le[st]=ot)}le.length=st+1;let Xe=n.getParameter(n.UNPACK_ROW_LENGTH),ht=n.getParameter(n.UNPACK_SKIP_PIXELS),nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Le=0,We=le.length;Le<We;Le++){let ot=le[Le],it=Math.floor(ot.start/4),Je=Math.ceil(ot.count/4),gt=it%R.width,q=Math.floor(it/R.width),Ie=Je,Ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,q),t.texSubImage2D(n.TEXTURE_2D,0,gt,q,Ie,Ve,j,re,R.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Xe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,nt)}}function F(P,R,j){let re=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(re=n.TEXTURE_3D);let Ae=ee(P,R),le=R.source;t.bindTexture(re,P.__webglTexture,n.TEXTURE0+j);let st=i.get(le);if(le.version!==st.__version||Ae===!0){t.activeTexture(n.TEXTURE0+j);let Xe=gn.getPrimaries(gn.workingColorSpace),ht=R.colorSpace===Fs?null:gn.getPrimaries(R.colorSpace),nt=R.colorSpace===Fs||Xe===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Le=x(R.image,!1,s.maxTextureSize);Le=xt(R,Le);let We=r.convert(R.format,R.colorSpace),ot=r.convert(R.type),it=v(R.internalFormat,We,ot,R.colorSpace,R.isVideoTexture);de(re,R);let Je,gt=R.mipmaps,q=R.isVideoTexture!==!0,Ie=st.__version===void 0||Ae===!0,Ve=le.dataReady,Ye=M(R,Le);if(R.isDepthTexture)it=y(R.format===ul,R.type),Ie&&(q?t.texStorage2D(n.TEXTURE_2D,1,it,Le.width,Le.height):t.texImage2D(n.TEXTURE_2D,0,it,Le.width,Le.height,0,We,ot,null));else if(R.isDataTexture)if(gt.length>0){q&&Ie&&t.texStorage2D(n.TEXTURE_2D,Ye,it,gt[0].width,gt[0].height);for(let He=0,ye=gt.length;He<ye;He++)Je=gt[He],q?Ve&&t.texSubImage2D(n.TEXTURE_2D,He,0,0,Je.width,Je.height,We,ot,Je.data):t.texImage2D(n.TEXTURE_2D,He,it,Je.width,Je.height,0,We,ot,Je.data);R.generateMipmaps=!1}else q?(Ie&&t.texStorage2D(n.TEXTURE_2D,Ye,it,Le.width,Le.height),Ve&&H(R,Le,We,ot)):t.texImage2D(n.TEXTURE_2D,0,it,Le.width,Le.height,0,We,ot,Le.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){q&&Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,it,gt[0].width,gt[0].height,Le.depth);for(let He=0,ye=gt.length;He<ye;He++)if(Je=gt[He],R.format!==ns)if(We!==null)if(q){if(Ve)if(R.layerUpdates.size>0){let te=_g(Je.width,Je.height,R.format,R.type);for(let pe of R.layerUpdates){let et=Je.data.subarray(pe*te/Je.data.BYTES_PER_ELEMENT,(pe+1)*te/Je.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,He,0,0,pe,Je.width,Je.height,1,We,et)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,He,0,0,0,Je.width,Je.height,Le.depth,We,Je.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,He,it,Je.width,Je.height,Le.depth,0,Je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,He,0,0,0,Je.width,Je.height,Le.depth,We,ot,Je.data):t.texImage3D(n.TEXTURE_2D_ARRAY,He,it,Je.width,Je.height,Le.depth,0,We,ot,Je.data)}else{q&&Ie&&t.texStorage2D(n.TEXTURE_2D,Ye,it,gt[0].width,gt[0].height);for(let He=0,ye=gt.length;He<ye;He++)Je=gt[He],R.format!==ns?We!==null?q?Ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,He,0,0,Je.width,Je.height,We,Je.data):t.compressedTexImage2D(n.TEXTURE_2D,He,it,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Ve&&t.texSubImage2D(n.TEXTURE_2D,He,0,0,Je.width,Je.height,We,ot,Je.data):t.texImage2D(n.TEXTURE_2D,He,it,Je.width,Je.height,0,We,ot,Je.data)}else if(R.isDataArrayTexture)if(q){if(Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,it,Le.width,Le.height,Le.depth),Ve)if(R.layerUpdates.size>0){let He=_g(Le.width,Le.height,R.format,R.type);for(let ye of R.layerUpdates){let te=Le.data.subarray(ye*He/Le.data.BYTES_PER_ELEMENT,(ye+1)*He/Le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,Le.width,Le.height,1,We,ot,te)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Le.width,Le.height,Le.depth,We,ot,Le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,it,Le.width,Le.height,Le.depth,0,We,ot,Le.data);else if(R.isData3DTexture)q?(Ie&&t.texStorage3D(n.TEXTURE_3D,Ye,it,Le.width,Le.height,Le.depth),Ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Le.width,Le.height,Le.depth,We,ot,Le.data)):t.texImage3D(n.TEXTURE_3D,0,it,Le.width,Le.height,Le.depth,0,We,ot,Le.data);else if(R.isFramebufferTexture){if(Ie)if(q)t.texStorage2D(n.TEXTURE_2D,Ye,it,Le.width,Le.height);else{let He=Le.width,ye=Le.height;for(let te=0;te<Ye;te++)t.texImage2D(n.TEXTURE_2D,te,it,He,ye,0,We,ot,null),He>>=1,ye>>=1}}else if(gt.length>0){if(q&&Ie){let He=mt(gt[0]);t.texStorage2D(n.TEXTURE_2D,Ye,it,He.width,He.height)}for(let He=0,ye=gt.length;He<ye;He++)Je=gt[He],q?Ve&&t.texSubImage2D(n.TEXTURE_2D,He,0,0,We,ot,Je):t.texImage2D(n.TEXTURE_2D,He,it,We,ot,Je);R.generateMipmaps=!1}else if(q){if(Ie){let He=mt(Le);t.texStorage2D(n.TEXTURE_2D,Ye,it,He.width,He.height)}Ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,We,ot,Le)}else t.texImage2D(n.TEXTURE_2D,0,it,We,ot,Le);m(R)&&p(re),st.__version=le.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function V(P,R,j){if(R.image.length!==6)return;let re=ee(P,R),Ae=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+j);let le=i.get(Ae);if(Ae.version!==le.__version||re===!0){t.activeTexture(n.TEXTURE0+j);let st=gn.getPrimaries(gn.workingColorSpace),Xe=R.colorSpace===Fs?null:gn.getPrimaries(R.colorSpace),ht=R.colorSpace===Fs||st===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let nt=R.isCompressedTexture||R.image[0].isCompressedTexture,Le=R.image[0]&&R.image[0].isDataTexture,We=[];for(let ye=0;ye<6;ye++)!nt&&!Le?We[ye]=x(R.image[ye],!0,s.maxCubemapSize):We[ye]=Le?R.image[ye].image:R.image[ye],We[ye]=xt(R,We[ye]);let ot=We[0],it=r.convert(R.format,R.colorSpace),Je=r.convert(R.type),gt=v(R.internalFormat,it,Je,R.colorSpace),q=R.isVideoTexture!==!0,Ie=le.__version===void 0||re===!0,Ve=Ae.dataReady,Ye=M(R,ot);de(n.TEXTURE_CUBE_MAP,R);let He;if(nt){q&&Ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,gt,ot.width,ot.height);for(let ye=0;ye<6;ye++){He=We[ye].mipmaps;for(let te=0;te<He.length;te++){let pe=He[te];R.format!==ns?it!==null?q?Ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te,0,0,pe.width,pe.height,it,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te,gt,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te,0,0,pe.width,pe.height,it,Je,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te,gt,pe.width,pe.height,0,it,Je,pe.data)}}}else{if(He=R.mipmaps,q&&Ie){He.length>0&&Ye++;let ye=mt(We[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,gt,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Le){q?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,We[ye].width,We[ye].height,it,Je,We[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,gt,We[ye].width,We[ye].height,0,it,Je,We[ye].data);for(let te=0;te<He.length;te++){let et=He[te].image[ye].image;q?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te+1,0,0,et.width,et.height,it,Je,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te+1,gt,et.width,et.height,0,it,Je,et.data)}}else{q?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,it,Je,We[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,gt,it,Je,We[ye]);for(let te=0;te<He.length;te++){let pe=He[te];q?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te+1,0,0,it,Je,pe.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,te+1,gt,it,Je,pe.image[ye])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),le.__version=Ae.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function $(P,R,j,re,Ae,le){let st=r.convert(j.format,j.colorSpace),Xe=r.convert(j.type),ht=v(j.internalFormat,st,Xe,j.colorSpace),nt=i.get(R),Le=i.get(j);if(Le.__renderTarget=R,!nt.__hasExternalTextures){let We=Math.max(1,R.width>>le),ot=Math.max(1,R.height>>le);Ae===n.TEXTURE_3D||Ae===n.TEXTURE_2D_ARRAY?t.texImage3D(Ae,le,ht,We,ot,R.depth,0,st,Xe,null):t.texImage2D(Ae,le,ht,We,ot,0,st,Xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ee(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Ae,Le.__webglTexture,0,xe(R)):(Ae===n.TEXTURE_2D||Ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,Ae,Le.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(P,R,j){if(n.bindRenderbuffer(n.RENDERBUFFER,P),R.depthBuffer){let re=R.depthTexture,Ae=re&&re.isDepthTexture?re.type:null,le=y(R.stencilBuffer,Ae),st=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xe=xe(R);Ee(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe,le,R.width,R.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,le,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,le,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,P)}else{let re=R.textures;for(let Ae=0;Ae<re.length;Ae++){let le=re[Ae],st=r.convert(le.format,le.colorSpace),Xe=r.convert(le.type),ht=v(le.internalFormat,st,Xe,le.colorSpace),nt=xe(R);j&&Ee(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,ht,R.width,R.height):Ee(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,ht,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ht,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(R.depthTexture);re.__renderTarget=R,(!re.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),z(R.depthTexture,0);let Ae=re.__webglTexture,le=xe(R);if(R.depthTexture.format===$c)Ee(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ae,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ae,0);else if(R.depthTexture.format===ul)Ee(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ae,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ae,0);else throw new Error("Unknown depthTexture format")}function Ue(P){let R=i.get(P),j=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),re){let Ae=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,re.removeEventListener("dispose",Ae)};re.addEventListener("dispose",Ae),R.__depthDisposeCallback=Ae}R.__boundDepthTexture=re}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let re=P.texture.mipmaps;re&&re.length>0?ge(R.__webglFramebuffer[0],P):ge(R.__webglFramebuffer,P)}else if(j){R.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[re]),R.__webglDepthbuffer[re]===void 0)R.__webglDepthbuffer[re]=n.createRenderbuffer(),ce(R.__webglDepthbuffer[re],P,!1);else{let Ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=R.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,le)}}else{let re=P.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ce(R.__webglDepthbuffer,P,!1);else{let Ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,le)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(P,R,j){let re=i.get(P);R!==void 0&&$(re.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Ue(P)}function L(P){let R=P.texture,j=i.get(P),re=i.get(R);P.addEventListener("dispose",S);let Ae=P.textures,le=P.isWebGLCubeRenderTarget===!0,st=Ae.length>1;if(st||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=R.version,o.memory.textures++),le){j.__webglFramebuffer=[];for(let Xe=0;Xe<6;Xe++)if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer[Xe]=[];for(let ht=0;ht<R.mipmaps.length;ht++)j.__webglFramebuffer[Xe][ht]=n.createFramebuffer()}else j.__webglFramebuffer[Xe]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer=[];for(let Xe=0;Xe<R.mipmaps.length;Xe++)j.__webglFramebuffer[Xe]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(st)for(let Xe=0,ht=Ae.length;Xe<ht;Xe++){let nt=i.get(Ae[Xe]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ee(P)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Xe=0;Xe<Ae.length;Xe++){let ht=Ae[Xe];j.__webglColorRenderbuffer[Xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[Xe]);let nt=r.convert(ht.format,ht.colorSpace),Le=r.convert(ht.type),We=v(ht.internalFormat,nt,Le,ht.colorSpace,P.isXRRenderTarget===!0),ot=xe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,We,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,j.__webglColorRenderbuffer[Xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),de(n.TEXTURE_CUBE_MAP,R);for(let Xe=0;Xe<6;Xe++)if(R.mipmaps&&R.mipmaps.length>0)for(let ht=0;ht<R.mipmaps.length;ht++)$(j.__webglFramebuffer[Xe][ht],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,ht);else $(j.__webglFramebuffer[Xe],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0);m(R)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(st){for(let Xe=0,ht=Ae.length;Xe<ht;Xe++){let nt=Ae[Xe],Le=i.get(nt),We=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(We=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(We,Le.__webglTexture),de(We,nt),$(j.__webglFramebuffer,P,nt,n.COLOR_ATTACHMENT0+Xe,We,0),m(nt)&&p(We)}t.unbindTexture()}else{let Xe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Xe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Xe,re.__webglTexture),de(Xe,R),R.mipmaps&&R.mipmaps.length>0)for(let ht=0;ht<R.mipmaps.length;ht++)$(j.__webglFramebuffer[ht],P,R,n.COLOR_ATTACHMENT0,Xe,ht);else $(j.__webglFramebuffer,P,R,n.COLOR_ATTACHMENT0,Xe,0);m(R)&&p(Xe),t.unbindTexture()}P.depthBuffer&&Ue(P)}function _e(P){let R=P.textures;for(let j=0,re=R.length;j<re;j++){let Ae=R[j];if(m(Ae)){let le=_(P),st=i.get(Ae).__webglTexture;t.bindTexture(le,st),p(le),t.unbindTexture()}}}let we=[],ve=[];function Me(P){if(P.samples>0){if(Ee(P)===!1){let R=P.textures,j=P.width,re=P.height,Ae=n.COLOR_BUFFER_BIT,le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=i.get(P),Xe=R.length>1;if(Xe)for(let nt=0;nt<R.length;nt++)t.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);let ht=P.texture.mipmaps;ht&&ht.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let nt=0;nt<R.length;nt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Ae|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Ae|=n.STENCIL_BUFFER_BIT)),Xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,st.__webglColorRenderbuffer[nt]);let Le=i.get(R[nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Le,0)}n.blitFramebuffer(0,0,j,re,0,0,j,re,Ae,n.NEAREST),c===!0&&(we.length=0,ve.length=0,we.push(n.COLOR_ATTACHMENT0+nt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(we.push(le),ve.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ve)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Xe)for(let nt=0;nt<R.length;nt++){t.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,st.__webglColorRenderbuffer[nt]);let Le=i.get(R[nt]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let R=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function xe(P){return Math.min(s.maxSamples,P.samples)}function Ee(P){let R=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ne(P){let R=o.render.frame;u.get(P)!==R&&(u.set(P,R),P.update())}function xt(P,R){let j=P.colorSpace,re=P.format,Ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==La&&j!==Fs&&(gn.getTransfer(j)===Rn?(re!==ns||Ae!==mr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),R}function mt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=O,this.setTexture3D=Q,this.setTextureCube=Z,this.rebindTextures=Qe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Ee}function f3(n,e){function t(i,s=Fs){let r,o=gn.getTransfer(s);if(i===mr)return n.UNSIGNED_BYTE;if(i===ld)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ud)return n.UNSIGNED_SHORT_5_5_5_1;if(i===og)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ag)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sg)return n.BYTE;if(i===rg)return n.SHORT;if(i===cl)return n.UNSIGNED_SHORT;if(i===cd)return n.INT;if(i===jo)return n.UNSIGNED_INT;if(i===gr)return n.FLOAT;if(i===Qo)return n.HALF_FLOAT;if(i===cg)return n.ALPHA;if(i===lg)return n.RGB;if(i===ns)return n.RGBA;if(i===$c)return n.DEPTH_COMPONENT;if(i===ul)return n.DEPTH_STENCIL;if(i===hd)return n.RED;if(i===fd)return n.RED_INTEGER;if(i===ug)return n.RG;if(i===dd)return n.RG_INTEGER;if(i===pd)return n.RGBA_INTEGER;if(i===Xu||i===qu||i===Yu||i===Zu)if(o===Rn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===md||i===gd||i===xd||i===vd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===md)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yd||i===_d||i===Md)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yd||i===_d)return o===Rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Md)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bd||i===wd||i===Sd||i===Td||i===Ad||i===Ed||i===Cd||i===Rd||i===Id||i===Pd||i===Ld||i===Dd||i===Ud||i===Nd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Td)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ad)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ed)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Id)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ld)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ud)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nd)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fd||i===zd||i===kd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fd)return o===Rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Od||i===Bd||i===Vd||i===Hd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Od)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ll?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var d3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p3=`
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

}`,Dg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Su(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ti({vertexShader:d3,fragmentShader:p3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ug=class extends eo{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Dg,p={},_=t.getContextAttributes(),v=null,y=null,M=[],T=[],S=new qe,E=null,w=new ni;w.viewport=new Zt;let b=new ni;b.viewport=new Zt;let C=[w,b],I=new Kf,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let V=M[F];return V===void 0&&(V=new tl,M[F]=V),V.getTargetRaySpace()},this.getControllerGrip=function(F){let V=M[F];return V===void 0&&(V=new tl,M[F]=V),V.getGripSpace()},this.getHand=function(F){let V=M[F];return V===void 0&&(V=new tl,M[F]=V),V.getHandSpace()};function z(F){let V=T.indexOf(F.inputSource);if(V===-1)return;let $=M[V];$!==void 0&&($.update(F.inputSource,F.frame,l||o),$.dispatchEvent({type:F.type,data:F.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Q);for(let F=0;F<M.length;F++){let V=T[F];V!==null&&(T[F]=null,M[F].disconnect(V))}U=null,k=null,m.reset();for(let F in p)delete p[F];e.setRenderTarget(v),d=null,f=null,h=null,s=null,y=null,H.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ce=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=_.stencil?ul:$c,ce=_.stencil?ll:jo);let Ue={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new _s(f.textureWidth,f.textureHeight,{format:ns,type:mr,depthTexture:new Na(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new _s(d.framebufferWidth,d.framebufferHeight,{format:ns,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),H.setContext(s),H.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(F){for(let V=0;V<F.removed.length;V++){let $=F.removed[V],ce=T.indexOf($);ce>=0&&(T[ce]=null,M[ce].disconnect($))}for(let V=0;V<F.added.length;V++){let $=F.added[V],ce=T.indexOf($);if(ce===-1){for(let Ue=0;Ue<M.length;Ue++)if(Ue>=T.length){T.push($),ce=Ue;break}else if(T[Ue]===null){T[Ue]=$,ce=Ue;break}if(ce===-1)break}let ge=M[ce];ge&&ge.connect($)}}let Z=new N,fe=new N;function be(F,V,$){Z.setFromMatrixPosition(V.matrixWorld),fe.setFromMatrixPosition($.matrixWorld);let ce=Z.distanceTo(fe),ge=V.projectionMatrix.elements,Ue=$.projectionMatrix.elements,Qe=ge[14]/(ge[10]-1),L=ge[14]/(ge[10]+1),_e=(ge[9]+1)/ge[5],we=(ge[9]-1)/ge[5],ve=(ge[8]-1)/ge[0],Me=(Ue[8]+1)/Ue[0],xe=Qe*ve,Ee=Qe*Me,Ne=ce/(-ve+Me),xt=Ne*-ve;if(V.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(xt),F.translateZ(Ne),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ge[10]===-1)F.projectionMatrix.copy(V.projectionMatrix),F.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let mt=Qe+Ne,P=L+Ne,R=xe-xt,j=Ee+(ce-xt),re=_e*L/P*mt,Ae=we*L/P*mt;F.projectionMatrix.makePerspective(R,j,re,Ae,mt,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ie(F,V){V===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(V.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let V=F.near,$=F.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&($=m.depthFar)),I.near=b.near=w.near=V,I.far=b.far=w.far=$,(U!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,k=I.far),I.layers.mask=F.layers.mask|6,w.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;let ce=F.parent,ge=I.cameras;ie(I,ce);for(let Ue=0;Ue<ge.length;Ue++)ie(ge[Ue],ce);ge.length===2?be(I,w,b):I.projectionMatrix.copy(w.projectionMatrix),de(F,I,ce)};function de(F,V,$){$===null?F.matrix.copy(V.matrixWorld):(F.matrix.copy($.matrixWorld),F.matrix.invert(),F.matrix.multiply(V.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(V.projectionMatrix),F.projectionMatrixInverse.copy(V.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Kc*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(F){return p[F]};let ee=null;function ae(F,V){if(u=V.getViewerPose(l||o),g=V,u!==null){let $=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ce=!1;$.length!==I.cameras.length&&(I.cameras.length=0,ce=!0);for(let L=0;L<$.length;L++){let _e=$[L],we=null;if(d!==null)we=d.getViewport(_e);else{let Me=h.getViewSubImage(f,_e);we=Me.viewport,L===0&&(e.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(y))}let ve=C[L];ve===void 0&&(ve=new ni,ve.layers.enable(L),ve.viewport=new Zt,C[L]=ve),ve.matrix.fromArray(_e.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(_e.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(we.x,we.y,we.width,we.height),L===0&&(I.matrix.copy(ve.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ce===!0&&I.cameras.push(ve)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let L=h.getDepthInformation($[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<$.length;L++){let _e=$[L].camera;if(_e){let we=p[_e];we||(we=new Su,p[_e]=we);let ve=h.getCameraImage(_e);we.sourceTexture=ve}}}}for(let $=0;$<M.length;$++){let ce=T[$],ge=M[$];ce!==null&&ge!==void 0&&ge.update(ce,V,l||o)}ee&&ee(F,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),g=null}let H=new dy;H.setAnimationLoop(ae),this.setAnimationLoop=function(F){ee=F},this.dispose=function(){}}},$a=new ts,m3=new At;function g3(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,gg(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===di&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===di&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,$a.copy(y),$a.x*=-1,$a.y*=-1,$a.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($a.y*=-1,$a.z*=-1),m.envMapRotation.value.setFromMatrix4(m3.makeRotationFromEuler($a)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===di&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function x3(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(g(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",m));let M=v.program;i.updateUBOMapping(_,M);let T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function u(_){let v=h();_.__bindingPointIndex=v;let y=n.createBuffer(),M=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,S=y.length;T<S;T++){let E=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,b=E.length;w<b;w++){let C=E[w];if(d(C,T,w,M)===!0){let I=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],k=0;for(let z=0;z<U.length;z++){let O=U[z],Q=x(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,I+k,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,M){let T=_.value,S=v+"_"+y;if(M[S]===void 0)return typeof T=="number"||typeof T=="boolean"?M[S]=T:M[S]=T.clone(),!0;{let E=M[S];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return M[S]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(_){let v=_.uniforms,y=0,M=16;for(let S=0,E=v.length;S<E;S++){let w=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,C=w.length;b<C;b++){let I=w[b],U=Array.isArray(I.value)?I.value:[I.value];for(let k=0,z=U.length;k<z;k++){let O=U[k],Q=x(O),Z=y%M,fe=Z%Q.boundary,be=Z+fe;y+=fe,be!==0&&M-be<Q.storage&&(y+=M-be),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=Q.storage}}}let T=y%M;return T>0&&(y+=M-T),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var pl=class{constructor(e={}){let{canvas:t=N1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ho,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Un;let T=0,S=0,E=null,w=-1,b=null,C=new Zt,I=new Zt,U=null,k=new ct(0),z=0,O=t.width,Q=t.height,Z=1,fe=null,be=null,ie=new Zt(0,0,O,Q),de=new Zt(0,0,O,Q),ee=!1,ae=new il,H=!1,F=!1,V=new At,$=new N,ce=new Zt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function Qe(){return E===null?Z:1}let L=i;function _e(A,D){return t.getContext(A,D)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",He,!1),L===null){let D="webgl2";if(L=_e(D,A),L===null)throw _e(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let we,ve,Me,xe,Ee,Ne,xt,mt,P,R,j,re,Ae,le,st,Xe,ht,nt,Le,We,ot,it,Je,gt;function q(){we=new NA(L),we.init(),it=new f3(L,we),ve=new CA(L,we,e,it),Me=new u3(L,we),ve.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),xe=new kA(L),Ee=new KE,Ne=new h3(L,we,Me,Ee,ve,it,xe),xt=new IA(y),mt=new UA(y),P=new WS(L),Je=new AA(L,P),R=new FA(L,P,xe,Je),j=new BA(L,R,P,xe),Le=new OA(L,ve,Ne),Xe=new RA(Ee),re=new JE(y,xt,mt,we,ve,Je,Xe),Ae=new g3(y,Ee),le=new QE,st=new r3(we),nt=new TA(y,xt,mt,Me,j,d,c),ht=new c3(y,j,ve),gt=new x3(L,xe,ve,Me),We=new EA(L,we,xe),ot=new zA(L,we,xe),xe.programs=re.programs,y.capabilities=ve,y.extensions=we,y.properties=Ee,y.renderLists=le,y.shadowMap=ht,y.state=Me,y.info=xe}q();let Ie=new Ug(y,L);this.xr=Ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=we.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=we.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(O,Q,!1))},this.getSize=function(A){return A.set(O,Q)},this.setSize=function(A,D,B=!0){if(Ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,Q=D,t.width=Math.floor(A*Z),t.height=Math.floor(D*Z),B===!0&&(t.style.width=A+"px",t.style.height=D+"px"),this.setViewport(0,0,A,D)},this.getDrawingBufferSize=function(A){return A.set(O*Z,Q*Z).floor()},this.setDrawingBufferSize=function(A,D,B){O=A,Q=D,Z=B,t.width=Math.floor(A*B),t.height=Math.floor(D*B),this.setViewport(0,0,A,D)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(ie)},this.setViewport=function(A,D,B,J){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,D,B,J),Me.viewport(C.copy(ie).multiplyScalar(Z).round())},this.getScissor=function(A){return A.copy(de)},this.setScissor=function(A,D,B,J){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,D,B,J),Me.scissor(I.copy(de).multiplyScalar(Z).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(A){Me.setScissorTest(ee=A)},this.setOpaqueSort=function(A){fe=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(A=!0,D=!0,B=!0){let J=0;if(A){let W=!1;if(E!==null){let he=E.texture.format;W=he===pd||he===dd||he===fd}if(W){let he=E.texture.type,Re=he===mr||he===jo||he===cl||he===ll||he===ld||he===ud,Te=nt.getClearColor(),Se=nt.getClearAlpha(),Ce=Te.r,je=Te.g,Be=Te.b;Re?(g[0]=Ce,g[1]=je,g[2]=Be,g[3]=Se,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ce,x[1]=je,x[2]=Be,x[3]=Se,L.clearBufferiv(L.COLOR,0,x))}else J|=L.COLOR_BUFFER_BIT}D&&(J|=L.DEPTH_BUFFER_BIT),B&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",He,!1),nt.dispose(),le.dispose(),st.dispose(),Ee.dispose(),xt.dispose(),mt.dispose(),j.dispose(),Je.dispose(),gt.dispose(),re.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Ot),Ie.removeEventListener("sessionend",It),Ct.stop()};function Ve(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=xe.autoReset,D=ht.enabled,B=ht.autoUpdate,J=ht.needsUpdate,W=ht.type;q(),xe.autoReset=A,ht.enabled=D,ht.autoUpdate=B,ht.needsUpdate=J,ht.type=W}function He(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ye(A){let D=A.target;D.removeEventListener("dispose",ye),te(D)}function te(A){pe(A),Ee.remove(A)}function pe(A){let D=Ee.get(A).programs;D!==void 0&&(D.forEach(function(B){re.releaseProgram(B)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,D,B,J,W,he){D===null&&(D=ge);let Re=W.isMesh&&W.matrixWorld.determinant()<0,Te=Ze(A,D,B,J,W);Me.setMaterial(J,Re);let Se=B.index,Ce=1;if(J.wireframe===!0){if(Se=R.getWireframeAttribute(B),Se===void 0)return;Ce=2}let je=B.drawRange,Be=B.attributes.position,ze=je.start*Ce,wt=(je.start+je.count)*Ce;he!==null&&(ze=Math.max(ze,he.start*Ce),wt=Math.min(wt,(he.start+he.count)*Ce)),Se!==null?(ze=Math.max(ze,0),wt=Math.min(wt,Se.count)):Be!=null&&(ze=Math.max(ze,0),wt=Math.min(wt,Be.count));let kt=wt-ze;if(kt<0||kt===1/0)return;Je.setup(W,J,Te,B,Se);let Pt,Lt=We;if(Se!==null&&(Pt=P.get(Se),Lt=ot,Lt.setIndex(Pt)),W.isMesh)J.wireframe===!0?(Me.setLineWidth(J.wireframeLinewidth*Qe()),Lt.setMode(L.LINES)):Lt.setMode(L.TRIANGLES);else if(W.isLine){let dt=J.linewidth;dt===void 0&&(dt=1),Me.setLineWidth(dt*Qe()),W.isLineSegments?Lt.setMode(L.LINES):W.isLineLoop?Lt.setMode(L.LINE_LOOP):Lt.setMode(L.LINE_STRIP)}else W.isPoints?Lt.setMode(L.POINTS):W.isSprite&&Lt.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)jc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Lt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))Lt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let dt=W._multiDrawStarts,Nt=W._multiDrawCounts,St=W._multiDrawCount,fn=Se?P.get(Se).bytesPerElement:1,Ln=Ee.get(J).currentProgram.getUniforms();for(let Nn=0;Nn<St;Nn++)Ln.setValue(L,"_gl_DrawID",Nn),Lt.render(dt[Nn]/fn,Nt[Nn])}else if(W.isInstancedMesh)Lt.renderInstances(ze,kt,W.count);else if(B.isInstancedBufferGeometry){let dt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Nt=Math.min(B.instanceCount,dt);Lt.renderInstances(ze,kt,Nt)}else Lt.render(ze,kt)};function et(A,D,B){A.transparent===!0&&A.side===hn&&A.forceSinglePass===!1?(A.side=di,A.needsUpdate=!0,Pe(A,D,B),A.side=ys,A.needsUpdate=!0,Pe(A,D,B),A.side=hn):Pe(A,D,B)}this.compile=function(A,D,B=null){B===null&&(B=A),p=st.get(B),p.init(D),v.push(p),B.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),A!==B&&A.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let J=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let he=W.material;if(he)if(Array.isArray(he))for(let Re=0;Re<he.length;Re++){let Te=he[Re];et(Te,B,W),J.add(Te)}else et(he,B,W),J.add(he)}),p=v.pop(),J},this.compileAsync=function(A,D,B=null){let J=this.compile(A,D,B);return new Promise(W=>{function he(){if(J.forEach(function(Re){Ee.get(Re).currentProgram.isReady()&&J.delete(Re)}),J.size===0){W(A);return}setTimeout(he,10)}we.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let bt=null;function Ft(A){bt&&bt(A)}function Ot(){Ct.stop()}function It(){Ct.start()}let Ct=new dy;Ct.setAnimationLoop(Ft),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(A){bt=A,Ie.setAnimationLoop(A),A===null?Ct.stop():Ct.start()},Ie.addEventListener("sessionstart",Ot),Ie.addEventListener("sessionend",It),this.render=function(A,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(D),D=Ie.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,D,E),p=st.get(A,v.length),p.init(D),v.push(p),V.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),ae.setFromProjectionMatrix(V,fr,D.reversedDepth),F=this.localClippingEnabled,H=Xe.init(this.clippingPlanes,F),m=le.get(A,_.length),m.init(),_.push(m),Ie.enabled===!0&&Ie.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&En(he,D,-1/0,y.sortObjects)}En(A,D,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(fe,be),Ue=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Ue&&nt.addToRenderList(m,A),this.info.render.frame++,H===!0&&Xe.beginShadows();let B=p.state.shadowsArray;ht.render(B,A,D),H===!0&&Xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,W=m.transmissive;if(p.setupLights(),D.isArrayCamera){let he=D.cameras;if(W.length>0)for(let Re=0,Te=he.length;Re<Te;Re++){let Se=he[Re];se(J,W,A,Se)}Ue&&nt.render(A);for(let Re=0,Te=he.length;Re<Te;Re++){let Se=he[Re];Y(m,A,Se,Se.viewport)}}else W.length>0&&se(J,W,A,D),Ue&&nt.render(A),Y(m,A,D);E!==null&&S===0&&(Ne.updateMultisampleRenderTarget(E),Ne.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(y,A,D),Je.resetDefaultState(),w=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],H===!0&&Xe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function En(A,D,B,J){if(A.visible===!1)return;if(A.layers.test(D.layers)){if(A.isGroup)B=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(D);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ae.intersectsSprite(A)){J&&ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(V);let Re=j.update(A),Te=A.material;Te.visible&&m.push(A,Re,Te,B,ce.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ae.intersectsObject(A))){let Re=j.update(A),Te=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ce.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ce.copy(Re.boundingSphere.center)),ce.applyMatrix4(A.matrixWorld).applyMatrix4(V)),Array.isArray(Te)){let Se=Re.groups;for(let Ce=0,je=Se.length;Ce<je;Ce++){let Be=Se[Ce],ze=Te[Be.materialIndex];ze&&ze.visible&&m.push(A,Re,ze,B,ce.z,Be)}}else Te.visible&&m.push(A,Re,Te,B,ce.z,null)}}let he=A.children;for(let Re=0,Te=he.length;Re<Te;Re++)En(he[Re],D,B,J)}function Y(A,D,B,J){let W=A.opaque,he=A.transmissive,Re=A.transparent;p.setupLightsView(B),H===!0&&Xe.setGlobalState(y.clippingPlanes,B),J&&Me.viewport(C.copy(J)),W.length>0&&ue(W,D,B),he.length>0&&ue(he,D,B),Re.length>0&&ue(Re,D,B),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function se(A,D,B,J){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new _s(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?Qo:mr,minFilter:js,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gn.workingColorSpace}));let he=p.state.transmissionRenderTarget[J.id],Re=J.viewport||C;he.setSize(Re.z*y.transmissionResolutionScale,Re.w*y.transmissionResolutionScale);let Te=y.getRenderTarget(),Se=y.getActiveCubeFace(),Ce=y.getActiveMipmapLevel();y.setRenderTarget(he),y.getClearColor(k),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),Ue&&nt.render(B);let je=y.toneMapping;y.toneMapping=ho;let Be=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),H===!0&&Xe.setGlobalState(y.clippingPlanes,J),ue(A,B,J),Ne.updateMultisampleRenderTarget(he),Ne.updateRenderTargetMipmap(he),we.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let wt=0,kt=D.length;wt<kt;wt++){let Pt=D[wt],Lt=Pt.object,dt=Pt.geometry,Nt=Pt.material,St=Pt.group;if(Nt.side===hn&&Lt.layers.test(J.layers)){let fn=Nt.side;Nt.side=di,Nt.needsUpdate=!0,ke(Lt,B,J,dt,Nt,St),Nt.side=fn,Nt.needsUpdate=!0,ze=!0}}ze===!0&&(Ne.updateMultisampleRenderTarget(he),Ne.updateRenderTargetMipmap(he))}y.setRenderTarget(Te,Se,Ce),y.setClearColor(k,z),Be!==void 0&&(J.viewport=Be),y.toneMapping=je}function ue(A,D,B){let J=D.isScene===!0?D.overrideMaterial:null;for(let W=0,he=A.length;W<he;W++){let Re=A[W],Te=Re.object,Se=Re.geometry,Ce=Re.group,je=Re.material;je.allowOverride===!0&&J!==null&&(je=J),Te.layers.test(B.layers)&&ke(Te,D,B,Se,je,Ce)}}function ke(A,D,B,J,W,he){A.onBeforeRender(y,D,B,J,W,he),A.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(y,D,B,J,A,he),W.transparent===!0&&W.side===hn&&W.forceSinglePass===!1?(W.side=di,W.needsUpdate=!0,y.renderBufferDirect(B,D,J,W,A,he),W.side=ys,W.needsUpdate=!0,y.renderBufferDirect(B,D,J,W,A,he),W.side=hn):y.renderBufferDirect(B,D,J,W,A,he),A.onAfterRender(y,D,B,J,W,he)}function Pe(A,D,B){D.isScene!==!0&&(D=ge);let J=Ee.get(A),W=p.state.lights,he=p.state.shadowsArray,Re=W.state.version,Te=re.getParameters(A,W.state,he,D,B),Se=re.getProgramCacheKey(Te),Ce=J.programs;J.environment=A.isMeshStandardMaterial?D.environment:null,J.fog=D.fog,J.envMap=(A.isMeshStandardMaterial?mt:xt).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?D.environmentRotation:A.envMapRotation,Ce===void 0&&(A.addEventListener("dispose",ye),Ce=new Map,J.programs=Ce);let je=Ce.get(Se);if(je!==void 0){if(J.currentProgram===je&&J.lightsStateVersion===Re)return Ke(A,Te),je}else Te.uniforms=re.getUniforms(A),A.onBeforeCompile(Te,y),je=re.acquireProgram(Te,Se),Ce.set(Se,je),J.uniforms=Te.uniforms;let Be=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=Xe.uniform),Ke(A,Te),J.needsLights=Fe(A),J.lightsStateVersion=Re,J.needsLights&&(Be.ambientLightColor.value=W.state.ambient,Be.lightProbe.value=W.state.probe,Be.directionalLights.value=W.state.directional,Be.directionalLightShadows.value=W.state.directionalShadow,Be.spotLights.value=W.state.spot,Be.spotLightShadows.value=W.state.spotShadow,Be.rectAreaLights.value=W.state.rectArea,Be.ltc_1.value=W.state.rectAreaLTC1,Be.ltc_2.value=W.state.rectAreaLTC2,Be.pointLights.value=W.state.point,Be.pointLightShadows.value=W.state.pointShadow,Be.hemisphereLights.value=W.state.hemi,Be.directionalShadowMap.value=W.state.directionalShadowMap,Be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Be.spotShadowMap.value=W.state.spotShadowMap,Be.spotLightMatrix.value=W.state.spotLightMatrix,Be.spotLightMap.value=W.state.spotLightMap,Be.pointShadowMap.value=W.state.pointShadowMap,Be.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=je,J.uniformsList=null,je}function at(A){if(A.uniformsList===null){let D=A.currentProgram.getUniforms();A.uniformsList=dl.seqWithValue(D.seq,A.uniforms)}return A.uniformsList}function Ke(A,D){let B=Ee.get(A);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function Ze(A,D,B,J,W){D.isScene!==!0&&(D=ge),Ne.resetTextureUnits();let he=D.fog,Re=J.isMeshStandardMaterial?D.environment:null,Te=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:La,Se=(J.isMeshStandardMaterial?mt:xt).get(J.envMap||Re),Ce=J.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,je=!!B.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!B.morphAttributes.position,ze=!!B.morphAttributes.normal,wt=!!B.morphAttributes.color,kt=ho;J.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(kt=y.toneMapping);let Pt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Lt=Pt!==void 0?Pt.length:0,dt=Ee.get(J),Nt=p.state.lights;if(H===!0&&(F===!0||A!==b)){let Gn=A===b&&J.id===w;Xe.setState(J,A,Gn)}let St=!1;J.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==Nt.state.version||dt.outputColorSpace!==Te||W.isBatchedMesh&&dt.batching===!1||!W.isBatchedMesh&&dt.batching===!0||W.isBatchedMesh&&dt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&dt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&dt.instancing===!1||!W.isInstancedMesh&&dt.instancing===!0||W.isSkinnedMesh&&dt.skinning===!1||!W.isSkinnedMesh&&dt.skinning===!0||W.isInstancedMesh&&dt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&dt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&dt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&dt.instancingMorph===!1&&W.morphTexture!==null||dt.envMap!==Se||J.fog===!0&&dt.fog!==he||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==Xe.numPlanes||dt.numIntersection!==Xe.numIntersection)||dt.vertexAlphas!==Ce||dt.vertexTangents!==je||dt.morphTargets!==Be||dt.morphNormals!==ze||dt.morphColors!==wt||dt.toneMapping!==kt||dt.morphTargetsCount!==Lt)&&(St=!0):(St=!0,dt.__version=J.version);let fn=dt.currentProgram;St===!0&&(fn=Pe(J,D,W));let Ln=!1,Nn=!1,vs=!1,cn=fn.getUniforms(),ln=dt.uniforms;if(Me.useProgram(fn.program)&&(Ln=!0,Nn=!0,vs=!0),J.id!==w&&(w=J.id,Nn=!0),Ln||b!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),cn.setValue(L,"projectionMatrix",A.projectionMatrix),cn.setValue(L,"viewMatrix",A.matrixWorldInverse);let Kn=cn.map.cameraPosition;Kn!==void 0&&Kn.setValue(L,$.setFromMatrixPosition(A.matrixWorld)),ve.logarithmicDepthBuffer&&cn.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&cn.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Nn=!0,vs=!0)}if(W.isSkinnedMesh){cn.setOptional(L,W,"bindMatrix"),cn.setOptional(L,W,"bindMatrixInverse");let Gn=W.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),cn.setValue(L,"boneTexture",Gn.boneTexture,Ne))}W.isBatchedMesh&&(cn.setOptional(L,W,"batchingTexture"),cn.setValue(L,"batchingTexture",W._matricesTexture,Ne),cn.setOptional(L,W,"batchingIdTexture"),cn.setValue(L,"batchingIdTexture",W._indirectTexture,Ne),cn.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&cn.setValue(L,"batchingColorTexture",W._colorsTexture,Ne));let Hn=B.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&Le.update(W,B,fn),(Nn||dt.receiveShadow!==W.receiveShadow)&&(dt.receiveShadow=W.receiveShadow,cn.setValue(L,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ln.envMap.value=Se,ln.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&D.environment!==null&&(ln.envMapIntensity.value=D.environmentIntensity),Nn&&(cn.setValue(L,"toneMappingExposure",y.toneMappingExposure),dt.needsLights&&rt(ln,vs),he&&J.fog===!0&&Ae.refreshFogUniforms(ln,he),Ae.refreshMaterialUniforms(ln,J,Z,Q,p.state.transmissionRenderTarget[A.id]),dl.upload(L,at(dt),ln,Ne)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(dl.upload(L,at(dt),ln,Ne),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&cn.setValue(L,"center",W.center),cn.setValue(L,"modelViewMatrix",W.modelViewMatrix),cn.setValue(L,"normalMatrix",W.normalMatrix),cn.setValue(L,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Gn=J.uniformsGroups;for(let Kn=0,ir=Gn.length;Kn<ir;Kn++){let mi=Gn[Kn];gt.update(mi,fn),gt.bind(mi,fn)}}return fn}function rt(A,D){A.ambientLightColor.needsUpdate=D,A.lightProbe.needsUpdate=D,A.directionalLights.needsUpdate=D,A.directionalLightShadows.needsUpdate=D,A.pointLights.needsUpdate=D,A.pointLightShadows.needsUpdate=D,A.spotLights.needsUpdate=D,A.spotLightShadows.needsUpdate=D,A.rectAreaLights.needsUpdate=D,A.hemisphereLights.needsUpdate=D}function Fe(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,D,B){let J=Ee.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ee.get(A.texture).__webglTexture=D,Ee.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:B,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,D){let B=Ee.get(A);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0};let G=L.createFramebuffer();this.setRenderTarget=function(A,D=0,B=0){E=A,T=D,S=B;let J=!0,W=null,he=!1,Re=!1;if(A){let Se=Ee.get(A);if(Se.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(Se.__webglFramebuffer===void 0)Ne.setupRenderTarget(A);else if(Se.__hasExternalTextures)Ne.rebindTextures(A,Ee.get(A.texture).__webglTexture,Ee.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Be=A.depthTexture;if(Se.__boundDepthTexture!==Be){if(Be!==null&&Ee.has(Be)&&(A.width!==Be.image.width||A.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(A)}}let Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Re=!0);let je=Ee.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(je[D])?W=je[D][B]:W=je[D],he=!0):A.samples>0&&Ne.useMultisampledRTT(A)===!1?W=Ee.get(A).__webglMultisampledFramebuffer:Array.isArray(je)?W=je[B]:W=je,C.copy(A.viewport),I.copy(A.scissor),U=A.scissorTest}else C.copy(ie).multiplyScalar(Z).floor(),I.copy(de).multiplyScalar(Z).floor(),U=ee;if(B!==0&&(W=G),Me.bindFramebuffer(L.FRAMEBUFFER,W)&&J&&Me.drawBuffers(A,W),Me.viewport(C),Me.scissor(I),Me.setScissorTest(U),he){let Se=Ee.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,Se.__webglTexture,B)}else if(Re){let Se=D;for(let Ce=0;Ce<A.textures.length;Ce++){let je=Ee.get(A.textures[Ce]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ce,je.__webglTexture,B,Se)}}else if(A!==null&&B!==0){let Se=Ee.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,B)}w=-1},this.readRenderTargetPixels=function(A,D,B,J,W,he,Re,Te=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re]),Se){Me.bindFramebuffer(L.FRAMEBUFFER,Se);try{let Ce=A.textures[Te],je=Ce.format,Be=Ce.type;if(!ve.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=A.width-J&&B>=0&&B<=A.height-W&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Te),L.readPixels(D,B,J,W,it.convert(je),it.convert(Be),he))}finally{let Ce=E!==null?Ee.get(E).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(A,D,B,J,W,he,Re,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re]),Se)if(D>=0&&D<=A.width-J&&B>=0&&B<=A.height-W){Me.bindFramebuffer(L.FRAMEBUFFER,Se);let Ce=A.textures[Te],je=Ce.format,Be=Ce.type;if(!ve.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Te),L.readPixels(D,B,J,W,it.convert(je),it.convert(Be),0);let wt=E!==null?Ee.get(E).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,wt);let kt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await F1(L,kt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.deleteBuffer(ze),L.deleteSync(kt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,D=null,B=0){let J=Math.pow(2,-B),W=Math.floor(A.image.width*J),he=Math.floor(A.image.height*J),Re=D!==null?D.x:0,Te=D!==null?D.y:0;Ne.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,B,0,0,Re,Te,W,he),Me.unbindTexture()};let oe=L.createFramebuffer(),me=L.createFramebuffer();this.copyTextureToTexture=function(A,D,B=null,J=null,W=0,he=null){he===null&&(W!==0?(jc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=W,W=0):he=0);let Re,Te,Se,Ce,je,Be,ze,wt,kt,Pt=A.isCompressedTexture?A.mipmaps[he]:A.image;if(B!==null)Re=B.max.x-B.min.x,Te=B.max.y-B.min.y,Se=B.isBox3?B.max.z-B.min.z:1,Ce=B.min.x,je=B.min.y,Be=B.isBox3?B.min.z:0;else{let Hn=Math.pow(2,-W);Re=Math.floor(Pt.width*Hn),Te=Math.floor(Pt.height*Hn),A.isDataArrayTexture?Se=Pt.depth:A.isData3DTexture?Se=Math.floor(Pt.depth*Hn):Se=1,Ce=0,je=0,Be=0}J!==null?(ze=J.x,wt=J.y,kt=J.z):(ze=0,wt=0,kt=0);let Lt=it.convert(D.format),dt=it.convert(D.type),Nt;D.isData3DTexture?(Ne.setTexture3D(D,0),Nt=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ne.setTexture2DArray(D,0),Nt=L.TEXTURE_2D_ARRAY):(Ne.setTexture2D(D,0),Nt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let St=L.getParameter(L.UNPACK_ROW_LENGTH),fn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ln=L.getParameter(L.UNPACK_SKIP_PIXELS),Nn=L.getParameter(L.UNPACK_SKIP_ROWS),vs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ce),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Be);let cn=A.isDataArrayTexture||A.isData3DTexture,ln=D.isDataArrayTexture||D.isData3DTexture;if(A.isDepthTexture){let Hn=Ee.get(A),Gn=Ee.get(D),Kn=Ee.get(Hn.__renderTarget),ir=Ee.get(Gn.__renderTarget);Me.bindFramebuffer(L.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,ir.__webglFramebuffer);for(let mi=0;mi<Se;mi++)cn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(A).__webglTexture,W,Be+mi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(D).__webglTexture,he,kt+mi)),L.blitFramebuffer(Ce,je,Re,Te,ze,wt,Re,Te,L.DEPTH_BUFFER_BIT,L.NEAREST);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Ee.has(A)){let Hn=Ee.get(A),Gn=Ee.get(D);Me.bindFramebuffer(L.READ_FRAMEBUFFER,oe),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,me);for(let Kn=0;Kn<Se;Kn++)cn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Hn.__webglTexture,W,Be+Kn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Hn.__webglTexture,W),ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gn.__webglTexture,he,kt+Kn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Gn.__webglTexture,he),W!==0?L.blitFramebuffer(Ce,je,Re,Te,ze,wt,Re,Te,L.COLOR_BUFFER_BIT,L.NEAREST):ln?L.copyTexSubImage3D(Nt,he,ze,wt,kt+Kn,Ce,je,Re,Te):L.copyTexSubImage2D(Nt,he,ze,wt,Ce,je,Re,Te);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ln?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Nt,he,ze,wt,kt,Re,Te,Se,Lt,dt,Pt.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(Nt,he,ze,wt,kt,Re,Te,Se,Lt,Pt.data):L.texSubImage3D(Nt,he,ze,wt,kt,Re,Te,Se,Lt,dt,Pt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,he,ze,wt,Re,Te,Lt,dt,Pt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,he,ze,wt,Pt.width,Pt.height,Lt,Pt.data):L.texSubImage2D(L.TEXTURE_2D,he,ze,wt,Re,Te,Lt,dt,Pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,St),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ln),L.pixelStorei(L.UNPACK_SKIP_ROWS,Nn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,vs),he===0&&D.generateMipmaps&&L.generateMipmap(Nt),Me.unbindTexture()},this.initRenderTarget=function(A){Ee.get(A).__webglFramebuffer===void 0&&Ne.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ne.setTextureCube(A,0):A.isData3DTexture?Ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ne.setTexture2DArray(A,0):Ne.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){T=0,S=0,E=null,Me.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gn._getDrawingBufferColorSpace(e),t.unpackColorSpace=gn._getUnpackColorSpace()}};var vy={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},fo=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Bg(e)}),this.register(function(e){return new Vg(e)}),this.register(function(e){return new Xg(e)}),this.register(function(e){return new qg(e)}),this.register(function(e){return new Yg(e)}),this.register(function(e){return new Zg(e)}),this.register(function(e){return new Hg(e)}),this.register(function(e){return new Gg(e)}),this.register(function(e){return new Wg(e)}),this.register(function(e){return new $g(e)}),this.register(function(e){return new Jg(e)}),this.register(function(e){return new Kg(e)}),this.register(function(e){return new jg(e)}),this.register(function(e){return new Qg(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,s){let r=new Og,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,s,r,t)})}},sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},zg="KHR_mesh_quantization",zs={};zs[es]=sn.NEAREST;zs[ad]=sn.NEAREST_MIPMAP_NEAREST;zs[Wa]=sn.NEAREST_MIPMAP_LINEAR;zs[Wi]=sn.LINEAR;zs[al]=sn.LINEAR_MIPMAP_NEAREST;zs[js]=sn.LINEAR_MIPMAP_LINEAR;zs[Er]=sn.CLAMP_TO_EDGE;zs[dr]=sn.REPEAT;zs[Zo]=sn.MIRRORED_REPEAT;var yy={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},v3=new ct,_y=12,y3=1179937895,_3=2,My=8,M3=1313821514,b3=5130562;function Ju(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function w3(n){return new TextEncoder().encode(n).buffer}function S3(n){return Ju(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function T3(n,e,t){let i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<n.itemSize;r++){let o;n.itemSize>4?o=n.array[s*n.itemSize+r]:(r===0?o=n.getX(s):r===1?o=n.getY(s):r===2?o=n.getZ(s):r===3&&(o=n.getW(s)),n.normalized===!0&&(o=qa.normalize(o,n.array))),i.min[r]=Math.min(i.min[r],o),i.max[r]=Math.max(i.max[r],o)}return i}function wy(n){return Math.ceil(n/4)*4}function kg(n,e=0){let t=wy(n.byteLength);if(t!==n.byteLength){let i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let s=n.byteLength;s<t;s++)i[s]=e;return i.buffer}return n}function by(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function A3(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}var Og=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;i=s.options;let a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(a),h=Object.keys(c);if(u.length>0&&(o.extensionsUsed=u),h.length>0&&(o.extensionsRequired=h),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),i.binary===!0){let f=new FileReader;f.readAsArrayBuffer(l),f.onloadend=function(){let d=kg(f.result),g=new DataView(new ArrayBuffer(My));g.setUint32(0,d.byteLength,!0),g.setUint32(4,b3,!0);let x=kg(w3(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(My));m.setUint32(0,x.byteLength,!0),m.setUint32(4,M3,!0);let p=new ArrayBuffer(_y),_=new DataView(p);_.setUint32(0,y3,!0),_.setUint32(4,_3,!0);let v=_y+m.byteLength+x.byteLength+g.byteLength+d.byteLength;_.setUint32(8,v,!0);let y=new Blob([p,m,x,g,d],{type:"application/octet-stream"}),M=new FileReader;M.readAsArrayBuffer(y),M.onloadend=function(){t(M.result)}}}else if(o.buffers&&o.buffers.length>0){let f=new FileReader;f.readAsDataURL(l),f.onloadend=function(){let d=f.result;o.buffers[0].uri=d,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let i=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let i=new N;for(let s=0,r=e.count;s<r;s++)if(Math.abs(i.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),s=new N;for(let r=0,o=i.count;r<o;r++)s.fromBufferAttribute(i,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(s.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(d){return d.colorSpace===Un?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof Ua&&(e=await this.decompressTextureAsync(e)),t instanceof Ua&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=by();c.width=o,c.height=a;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);let u=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);let d=i(e),g=l.getImageData(0,0,o,a).data;for(let x=2;x<g.length;x+=4)u.data[x]=d(g[x]/256)*256}if(r){l.drawImage(r,0,0,o,a);let d=i(t),g=l.getImageData(0,0,o,a).data;for(let x=1;x<g.length;x+=4)u.data[x]=d(g[x]/256)*256}l.putImageData(u,0,0);let f=(e||t).clone();return f.source=new $o(c),f.colorSpace=Fs,f.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case sn.BYTE:case sn.UNSIGNED_BYTE:a=1;break;case sn.SHORT:case sn.UNSIGNED_SHORT:a=2;break;default:a=4}let c=e.itemSize*a;r===sn.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=wy(s*c),u=new DataView(new ArrayBuffer(l)),h=0;for(let g=i;g<i+s;g++){for(let x=0;x<e.itemSize;x++){let m;e.itemSize>4?m=e.array[g*e.itemSize+x]:(x===0?m=e.getX(g):x===1?m=e.getY(g):x===2?m=e.getZ(g):x===3&&(m=e.getW(g)),e.normalized===!0&&(m=qa.normalize(m,e.array))),t===sn.FLOAT?u.setFloat32(h,m,!0):t===sn.INT?u.setInt32(h,m,!0):t===sn.UNSIGNED_INT?u.setUint32(h,m,!0):t===sn.SHORT?u.setInt16(h,m,!0):t===sn.UNSIGNED_SHORT?u.setUint16(h,m,!0):t===sn.BYTE?u.setInt8(h,m):t===sn.UNSIGNED_BYTE&&u.setUint8(h,m),h+=a}h%c!==0&&(h+=c-h%c)}let f={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(f.target=r),r===sn.ARRAY_BUFFER&&(f.byteStride=c),this.byteOffset+=l,o.bufferViews.push(f),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=kg(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(i.bufferViews.push(a)-1)}})}processAccessor(e,t,i,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=sn.FLOAT;else if(e.array.constructor===Int32Array)a=sn.INT;else if(e.array.constructor===Uint32Array)a=sn.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=sn.SHORT;else if(e.array.constructor===Uint16Array)a=sn.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=sn.BYTE;else if(e.array.constructor===Uint8Array)a=sn.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let c=T3(e,i,s),l;t!==void 0&&(l=e===t.index?sn.ELEMENT_ARRAY_BUFFER:sn.ARRAY_BUFFER);let u=this.processBufferView(e,a,i,s,l),h={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[e.itemSize]};return e.normalized===!0&&(h.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(h)-1}processImage(e,t,i,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(e)||o.images.set(e,{});let u=o.images.get(e),h=s+":flipY/"+i.toString();if(u[h]!==void 0)return u[h];a.images||(a.images=[]);let f={mimeType:s},d=by();d.width=Math.min(e.width,c.maxTextureSize),d.height=Math.min(e.height,c.maxTextureSize);let g=d.getContext("2d",{willReadFrequently:!0});if(i===!0&&(g.translate(0,d.height),g.scale(1,-1)),e.data!==void 0){t!==ns&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let m=new Uint8ClampedArray(e.height*e.width*4);for(let p=0;p<m.length;p+=4)m[p+0]=e.data[p+0],m[p+1]=e.data[p+1],m[p+2]=e.data[p+2],m[p+3]=e.data[p+3];g.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(A3(d,s).then(m=>r.processBufferViewImage(m)).then(m=>{f.bufferView=m})):f.uri=Qc.getDataURL(d,s);let x=a.images.push(f)-1;return u[h]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:zs[e.magFilter],minFilter:zs[e.minFilter],wrapS:zs[e.wrapS],wrapT:zs[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let i=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof Ua&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,a)});let c=r.textures.push(a)-1;return s.textures.set(e,c),c}async processMaterialAsync(e){let t=this.cache,i=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);let s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(Ju(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(c,a),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let l={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(l,e.emissiveMap),s.emissiveTexture=l}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===hn&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});let o=i.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,i=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let y=0,M=e.material.length;y<M;y++)s.push(e.material[y].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=sn.LINES:e.isLineLoop?a=sn.LINE_LOOP:e.isLine?a=sn.LINE_STRIP:e.isPoints?a=sn.POINTS:a=e.material.wireframe?sn.LINES:sn.TRIANGLES;let c={},l={},u=[],h=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=o.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let g=null;for(let y in o.attributes){if(y.slice(0,5)==="morph")continue;let M=o.attributes[y];if(y=f[y]||y.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(y)||(y="_"+y),t.attributes.has(this.getUID(M))){l[y]=t.attributes.get(this.getUID(M));continue}g=null;let S=M.array;y==="JOINTS_0"&&!(S instanceof Uint16Array)&&!(S instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new Yt(new Uint16Array(S),M.itemSize,M.normalized)):(S instanceof Uint32Array||S instanceof Int32Array)&&!y.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${y}" converted to type FLOAT.`),g=fo.Utils.toFloat32BufferAttribute(M));let E=this.processAccessor(g||M,o);E!==null&&(y.startsWith("_")||this.detectMeshQuantization(y,M),l[y]=E,t.attributes.set(this.getUID(M),E))}if(d!==void 0&&o.setAttribute("normal",d),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let y=[],M=[],T={};if(e.morphTargetDictionary!==void 0)for(let S in e.morphTargetDictionary)T[e.morphTargetDictionary[S]]=S;for(let S=0;S<e.morphTargetInfluences.length;++S){let E={},w=!1;for(let b in o.morphAttributes){if(b!=="position"&&b!=="normal"){w||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),w=!0);continue}let C=o.morphAttributes[b][S],I=b.toUpperCase(),U=o.attributes[b];if(t.attributes.has(this.getUID(C,!0))){E[I]=t.attributes.get(this.getUID(C,!0));continue}let k=C.clone();if(!o.morphTargetsRelative)for(let z=0,O=C.count;z<O;z++)for(let Q=0;Q<C.itemSize;Q++)Q===0&&k.setX(z,C.getX(z)-U.getX(z)),Q===1&&k.setY(z,C.getY(z)-U.getY(z)),Q===2&&k.setZ(z,C.getZ(z)-U.getZ(z)),Q===3&&k.setW(z,C.getW(z)-U.getW(z));E[I]=this.processAccessor(k,o),t.attributes.set(this.getUID(U,!0),E[I])}h.push(E),y.push(e.morphTargetInfluences[S]),e.morphTargetDictionary!==void 0&&M.push(T[S])}c.weights=y,M.length>0&&(c.extras={},c.extras.targetNames=M)}let x=Array.isArray(e.material);if(x&&o.groups.length===0)return null;let m=!1;if(x&&o.index===null){let y=[];for(let M=0,T=o.attributes.position.count;M<T;M++)y[M]=M;o.setIndex(y),m=!0}let p=x?e.material:[e.material],_=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let y=0,M=_.length;y<M;y++){let T={mode:a,attributes:l};if(this.serializeUserData(o,T),h.length>0&&(T.targets=h),o.index!==null){let E=this.getUID(o.index);(_[y].start!==void 0||_[y].count!==void 0)&&(E+=":"+_[y].start+":"+_[y].count),t.attributes.has(E)?T.indices=t.attributes.get(E):(T.indices=this.processAccessor(o.index,o,_[y].start,_[y].count),t.attributes.set(E,T.indices)),T.indices===null&&delete T.indices}let S=await this.processMaterialAsync(p[_[y].materialIndex]);S!==null&&(T.material=S),u.push(T)}m===!0&&o.setIndex(null),c.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(y){y.writeMesh&&y.writeMesh(e,c)});let v=i.meshes.push(c)-1;return t.meshes.set(r,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[zg])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let s=e.split("_",1)[0];vy[s]&&vy[s].includes(i)&&(this.extensionsUsed[zg]=!0,this.extensionsRequired[zg]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,s={type:i?"orthographic":"perspective"};return i?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:qa.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let i=this.json,s=this.nodeMap;i.animations||(i.animations=[]),e=fo.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let l=0;l<r.length;++l){let u=r[l],h=Tn.parseTrackName(u.name),f=Tn.findNode(t,h.nodeName),d=yy[h.propertyName];if(h.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(h.objectIndex):f=void 0),!f||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let g=1,x=u.values.length/u.times.length;d===yy.morphTargetInfluences&&(x/=f.morphTargetInfluences.length);let m;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",x/=3):u.getInterpolation()===Pa?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new Yt(u.times,g)),output:this.processAccessor(new Yt(u.values,x)),interpolation:m}),o.push({sampler:a.length-1,target:{node:s.get(f),path:d}})}let c={name:e.name||"clip_"+i.animations.length,samplers:a,channels:o};return this.serializeUserData(e,c),i.animations.push(c),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,s=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],c=new Float32Array(r.bones.length*16),l=new At;for(let h=0;h<r.bones.length;++h)a.push(i.get(r.bones[h])),l.copy(r.boneInverses[h]),l.multiply(e.bindMatrix).toArray(c,h*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Yt(c,16)),joints:a,skeleton:i.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(i.trs){let a=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();Ju(a,[0,0,0,1])||(r.rotation=a),Ju(c,[0,0,0])||(r.translation=c),Ju(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),S3(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(s.set(e,o),e.children.length>0){let a=[];for(let c=0,l=e.children.length;c<l;c++){let u=e.children[c];if(u.visible||i.onlyVisible===!1){let h=await this.processNodeAsync(u);h!==null&&a.push(h)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let c=e.children[o];if(c.visible||i.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new ls;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let i=[];for(let s=0;s<e.length;s++)e[s]instanceof ls?await this.processSceneAsync(e[s]):i.push(e[s]);i.length>0&&await this.processObjectsAsync(i);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}},Bg=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let i=this.writer,s=i.json,r=i.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},Vg=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Hg=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Gg=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Wg=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Xg=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},qg=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Yg=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Zg=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(v3)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},$g=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Jg=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Kg=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},jg=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(e.bumpMap){let o={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Qg=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new At,l=new N,u=new kn,h=new N;for(let d=0;d<s.count;d++)s.getMatrixAt(d,c),c.decompose(l,u,h),l.toArray(r,d*3),u.toArray(o,d*4),h.toArray(a,d*3);let f={TRANSLATION:i.processAccessor(new Yt(r,3)),ROTATION:i.processAccessor(new Yt(o,4)),SCALE:i.processAccessor(new Yt(a,3))};s.instanceColor&&(f._COLOR_0=i.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:f},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};fo.Utils={insertKeyframe:function(n,e){let i=n.getValueSize(),s=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),o=n.createInterpolant(new n.ValueBufferType(i)),a;if(n.times.length===0){s[0]=e;for(let c=0;c<i;c++)r[c]=0;a=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;s[0]=e,s.set(n.times,1),r.set(o.evaluate(e),0),r.set(n.values,i),a=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;s[s.length-1]=e,s.set(n.times,0),r.set(n.values,0),r.set(o.evaluate(e),n.values.length),a=s.length-1}else for(let c=0;c<n.times.length;c++){if(Math.abs(n.times[c]-e)<.001)return c;if(n.times[c]<e&&n.times[c+1]>e){s.set(n.times.slice(0,c+1),0),s[c+1]=e,s.set(n.times.slice(c+1),c+2),r.set(n.values.slice(0,(c+1)*i),0),r.set(o.evaluate(e),(c+1)*i),r.set(n.values.slice((c+1)*i),(c+2)*i),a=c+1;break}}return n.times=s,n.values=r,a},mergeMorphTargetTracks:function(n,e){let t=[],i={},s=n.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=Tn.parseTrackName(o.name),c=Tn.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Jc)}let l=c.morphTargetInfluences.length,u=c.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let h;if(i[c.uuid]===void 0){h=o.clone();let d=new h.ValueBufferType(l*h.times.length);for(let g=0;g<h.times.length;g++)d[g*l+u]=h.values[g];h.name=(a.nodeName||"")+".morphTargetInfluences",h.values=d,i[c.uuid]=h,t.push(h);continue}let f=o.createInterpolant(new o.ValueBufferType(1));h=i[c.uuid];for(let d=0;d<h.times.length;d++)h.values[d*l+u]=f.evaluate(h.times[d]);for(let d=0;d<o.times.length;d++){let g=this.insertKeyframe(h,o.times[d]);h.values[g*l+u]=o.values[d]}}return n.tracks=t,n},toFloat32BufferAttribute:function(n){let e=new Yt(new Float32Array(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return e.array.set(n.array),e;for(let t=0,i=n.count;t<i;t++)for(let s=0;s<n.itemSize;s++)e.setComponent(t,s,n.getComponent(t,s));return e}};var qi=Uint8Array,ks=Uint16Array,r0=Int32Array,o0=new qi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),a0=new qi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Sy=new qi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Iy=function(n,e){for(var t=new ks(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new r0(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},Py=Iy(o0,2),E3=Py.b,t0=Py.r;E3[28]=258,t0[258]=28;var Ly=Iy(a0,0),wL=Ly.b,Ty=Ly.r,n0=new ks(32768);for(wn=0;wn<32768;++wn)po=(wn&43690)>>1|(wn&21845)<<1,po=(po&52428)>>2|(po&13107)<<2,po=(po&61680)>>4|(po&3855)<<4,n0[wn]=((po&65280)>>8|(po&255)<<8)>>1;var po,wn,Qu=(function(n,e,t){for(var i=n.length,s=0,r=new ks(e);s<i;++s)n[s]&&++r[n[s]-1];var o=new ks(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new ks(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],u=e-n[s],h=o[n[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[n0[h]>>c]=l}else for(a=new ks(i),s=0;s<i;++s)n[s]&&(a[s]=n0[o[n[s]-1]++]>>15-n[s]);return a}),ja=new qi(288);for(wn=0;wn<144;++wn)ja[wn]=8;var wn;for(wn=144;wn<256;++wn)ja[wn]=9;var wn;for(wn=256;wn<280;++wn)ja[wn]=7;var wn;for(wn=280;wn<288;++wn)ja[wn]=8;var wn,$d=new qi(32);for(wn=0;wn<32;++wn)$d[wn]=5;var wn,C3=Qu(ja,9,0);var R3=Qu($d,5,0);var Dy=function(n){return(n+7)/8|0},Uy=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new qi(n.subarray(e,t))};var I3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Jd=function(n,e,t){var i=new Error(e||I3[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Jd),!t)throw i;return i};var mo=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Ku=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},e0=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var s=t.length,r=t.slice();if(!s)return{t:Fy,l:0};if(s==1){var o=new qi(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(M,T){return M.f-T.f}),t.push({s:-1,f:25001});var a=t[0],c=t[1],l=0,u=1,h=2;for(t[0]={s:-1,f:a.f+c.f,l:a,r:c};u!=s-1;)a=t[t[l].f<t[h].f?l++:h++],c=t[l!=u&&t[l].f<t[h].f?l++:h++],t[u++]={s:-1,f:a.f+c.f,l:a,r:c};for(var f=r[0].s,i=1;i<s;++i)r[i].s>f&&(f=r[i].s);var d=new ks(f+1),g=i0(t[u-1],d,0);if(g>e){var i=0,x=0,m=g-e,p=1<<m;for(r.sort(function(T,S){return d[S.s]-d[T.s]||T.f-S.f});i<s;++i){var _=r[i].s;if(d[_]>e)x+=p-(1<<g-d[_]),d[_]=e;else break}for(x>>=m;x>0;){var v=r[i].s;d[v]<e?x-=1<<e-d[v]++-1:++i}for(;i>=0&&x;--i){var y=r[i].s;d[y]==e&&(--d[y],++x)}g=e}return{t:new qi(d),l:g}},i0=function(n,e,t){return n.s==-1?Math.max(i0(n.l,e,t+1),i0(n.r,e,t+1)):e[n.s]=t},Ay=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new ks(++e),i=0,s=n[0],r=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==s&&a!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=n[a]}return{c:t.subarray(0,i),n:e}},ju=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},Ny=function(n,e,t){var i=t.length,s=Dy(e+2);n[s]=i&255,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=t[r];return(s+4+i)*8},Ey=function(n,e,t,i,s,r,o,a,c,l,u){mo(e,u++,t),++s[256];for(var h=e0(s,15),f=h.t,d=h.l,g=e0(r,15),x=g.t,m=g.l,p=Ay(f),_=p.c,v=p.n,y=Ay(x),M=y.c,T=y.n,S=new ks(19),E=0;E<_.length;++E)++S[_[E]&31];for(var E=0;E<M.length;++E)++S[M[E]&31];for(var w=e0(S,7),b=w.t,C=w.l,I=19;I>4&&!b[Sy[I-1]];--I);var U=l+5<<3,k=ju(s,ja)+ju(r,$d)+o,z=ju(s,f)+ju(r,x)+o+14+3*I+ju(S,b)+2*S[16]+3*S[17]+7*S[18];if(c>=0&&U<=k&&U<=z)return Ny(e,u,n.subarray(c,c+l));var O,Q,Z,fe;if(mo(e,u,1+(z<k)),u+=2,z<k){O=Qu(f,d,0),Q=f,Z=Qu(x,m,0),fe=x;var be=Qu(b,C,0);mo(e,u,v-257),mo(e,u+5,T-1),mo(e,u+10,I-4),u+=14;for(var E=0;E<I;++E)mo(e,u+3*E,b[Sy[E]]);u+=3*I;for(var ie=[_,M],de=0;de<2;++de)for(var ee=ie[de],E=0;E<ee.length;++E){var ae=ee[E]&31;mo(e,u,be[ae]),u+=b[ae],ae>15&&(mo(e,u,ee[E]>>5&127),u+=ee[E]>>12)}}else O=C3,Q=ja,Z=R3,fe=$d;for(var E=0;E<a;++E){var H=i[E];if(H>255){var ae=H>>18&31;Ku(e,u,O[ae+257]),u+=Q[ae+257],ae>7&&(mo(e,u,H>>23&31),u+=o0[ae]);var F=H&31;Ku(e,u,Z[F]),u+=fe[F],F>3&&(Ku(e,u,H>>5&8191),u+=a0[F])}else Ku(e,u,O[H]),u+=Q[H]}return Ku(e,u,O[256]),u+Q[256]},P3=new r0([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Fy=new qi(0),L3=function(n,e,t,i,s,r){var o=r.z||n.length,a=new qi(i+o+5*(1+Math.ceil(o/7e3))+s),c=a.subarray(i,a.length-s),l=r.l,u=(r.r||0)&7;if(e){u&&(c[0]=r.r>>3);for(var h=P3[e-1],f=h>>13,d=h&8191,g=(1<<t)-1,x=r.p||new ks(32768),m=r.h||new ks(g+1),p=Math.ceil(t/3),_=2*p,v=function(_e){return(n[_e]^n[_e+1]<<p^n[_e+2]<<_)&g},y=new r0(25e3),M=new ks(288),T=new ks(32),S=0,E=0,w=r.i||0,b=0,C=r.w||0,I=0;w+2<o;++w){var U=v(w),k=w&32767,z=m[U];if(x[k]=z,m[U]=k,C<=w){var O=o-w;if((S>7e3||b>24576)&&(O>423||!l)){u=Ey(n,c,0,y,M,T,E,b,I,w-I,u),b=S=E=0,I=w;for(var Q=0;Q<286;++Q)M[Q]=0;for(var Q=0;Q<30;++Q)T[Q]=0}var Z=2,fe=0,be=d,ie=k-z&32767;if(O>2&&U==v(w-ie))for(var de=Math.min(f,O)-1,ee=Math.min(32767,w),ae=Math.min(258,O);ie<=ee&&--be&&k!=z;){if(n[w+Z]==n[w+Z-ie]){for(var H=0;H<ae&&n[w+H]==n[w+H-ie];++H);if(H>Z){if(Z=H,fe=ie,H>de)break;for(var F=Math.min(ie,H-2),V=0,Q=0;Q<F;++Q){var $=w-ie+Q&32767,ce=x[$],ge=$-ce&32767;ge>V&&(V=ge,z=$)}}}k=z,z=x[k],ie+=k-z&32767}if(fe){y[b++]=268435456|t0[Z]<<18|Ty[fe];var Ue=t0[Z]&31,Qe=Ty[fe]&31;E+=o0[Ue]+a0[Qe],++M[257+Ue],++T[Qe],C=w+Z,++S}else y[b++]=n[w],++M[n[w]]}}for(w=Math.max(w,C);w<o;++w)y[b++]=n[w],++M[n[w]];u=Ey(n,c,l,y,M,T,E,b,I,w-I,u),l||(r.r=u&7|c[u/8|0]<<3,u-=7,r.h=m,r.p=x,r.i=w,r.w=C)}else{for(var w=r.w||0;w<o+l;w+=65535){var L=w+65535;L>=o&&(c[u/8|0]=l,L=o),u=Ny(c,u+1,n.subarray(w,L))}r.i=o}return Uy(a,0,i+Dy(u)+s)},D3=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),U3=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=D3[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var N3=function(n,e,t,i,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),o=new qi(r.length+n.length);o.set(r),o.set(n,r.length),n=o,s.w=r.length}return L3(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,s)},zy=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Xi=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};function F3(n,e){return N3(n,e||{},0,0)}var ky=function(n,e,t,i){for(var s in n){var r=n[s],o=e+s,a=i;Array.isArray(r)&&(a=zy(i,r[1]),r=r[0]),r instanceof qi?t[o]=[r,a]:(t[o+="/"]=[new qi(0),a],ky(r,o,t,i))}},Cy=typeof TextEncoder<"u"&&new TextEncoder,z3=typeof TextDecoder<"u"&&new TextDecoder,k3=0;try{z3.decode(Fy,{stream:!0}),k3=1}catch{}function eh(n,e){if(e){for(var t=new qi(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(Cy)return Cy.encode(n);for(var s=n.length,r=new qi(n.length+(n.length>>1)),o=0,a=function(u){r[o++]=u},i=0;i<s;++i){if(o+5>r.length){var c=new qi(o+8+(s-i<<1));c.set(r),r=c}var l=n.charCodeAt(i);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|n.charCodeAt(++i)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return Uy(r,0,o)}var s0=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&Jd(9),e+=i+4}return e},Ry=function(n,e,t,i,s,r,o,a){var c=i.length,l=t.extra,u=a&&a.length,h=s0(l);Xi(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(r<0&&8),n[e++]=s&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&Jd(10),Xi(n,e,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,r!=-1&&(Xi(n,e,t.crc),Xi(n,e+4,r<0?-r-2:r),Xi(n,e+8,t.size)),Xi(n,e+12,c),Xi(n,e+14,h),e+=16,o!=null&&(Xi(n,e,u),Xi(n,e+6,t.attrs),Xi(n,e+10,o),e+=14),n.set(i,e),e+=c,h)for(var g in l){var x=l[g],m=x.length;Xi(n,e,+g),Xi(n,e+2,m),n.set(x,e+4),e+=4+m}return u&&(n.set(a,e),e+=u),e},O3=function(n,e,t,i,s){Xi(n,e,101010256),Xi(n,e+8,t),Xi(n,e+10,t),Xi(n,e+12,i),Xi(n,e+16,s)};function Oy(n,e){e||(e={});var t={},i=[];ky(n,"",t,e);var s=0,r=0;for(var o in t){var a=t[o],c=a[0],l=a[1],u=l.level==0?0:8,h=eh(o),f=h.length,d=l.comment,g=d&&eh(d),x=g&&g.length,m=s0(l.extra);f>65535&&Jd(11);var p=u?F3(c,l):c,_=p.length,v=U3();v.p(c),i.push(zy(l,{size:c.length,crc:v.d(),c:p,f:h,m:g,u:f!=o.length||g&&d.length!=x,o:s,compression:u})),s+=30+f+m+_,r+=76+2*(f+m)+(x||0)+_}for(var y=new qi(r+22),M=s,T=r-s,S=0;S<i.length;++S){var h=i[S];Ry(y,h.o,h,h.f,h.u,h.c.length);var E=30+h.f.length+s0(h.extra);y.set(h.c,h.o+E),Ry(y,s,h,h.f,h.u,h.c.length,h.o,h.m),s+=16+E+(h.m?h.m.length:0)}return O3(y,s,i.length,T,M),y}var hs=class{constructor(e,t="",i=[],s=[]){this.name=e,this.type=t,this.metadata=i,this.properties=s,this.children=[]}addMetadata(e,t){this.metadata.push({key:e,value:t})}addProperty(e,t=[]){this.properties.push({property:e,metadata:t})}addChild(e){this.children.push(e)}toString(e=0){let t="	".repeat(e),i=this.metadata.map(u=>{let h=u.key,f=u.value;if(Array.isArray(f)){let d=[];return d.push(`${h} = {`),f.forEach(g=>{d.push(`${t}		${g}`)}),d.push(`${t}	}`),d.join(`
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
${t}}`}},jd=class{constructor(){this.textureUtils=null}setTextureUtils(e){this.textureUtils=e}parse(e,t,i,s){this.parseAsync(e,s).then(t).catch(i)}async parseAsync(e,t={}){t=Object.assign({ar:{anchoring:{type:"plane"},planeAnchoring:{alignment:"horizontal"}},includeAnchoringProperties:!0,onlyVisible:!0,quickLookCompatible:!1,maxTextureSize:1024},t);let i=new Set,s={},r="model.usda";s[r]=null;let o=new hs("Root","Xform"),a=new hs("Scenes","Scope");a.addMetadata("kind",'"sceneLibrary"'),o.addChild(a);let c="Scene",l=new hs(c,"Xform");l.addMetadata("customData",["bool preliminary_collidesWithEnvironment = 0",`string sceneName = "${c}"`]),l.addMetadata("sceneName",`"${c}"`),t.includeAnchoringProperties&&(l.addProperty(`token preliminary:anchoring:type = "${t.ar.anchoring.type}"`),l.addProperty(`token preliminary:planeAnchoring:alignment = "${t.ar.planeAnchoring.alignment}"`)),a.addChild(l);let u,h={},f={};Wy(e,l,h,i,s,t);let d=Y3(h,f,t.quickLookCompatible);u=Gy()+`
`+o.toString()+`

`+d.toString(),s[r]=eh(u),u=null;for(let x in f){let m=f[x];if(m.isCompressedTexture===!0){if(this.textureUtils===null)throw new Error("THREE.USDZExporter: setTextureUtils() must be called to process compressed textures.");m=await this.textureUtils.decompress(m)}let p=B3(m.image,m.flipY,t.maxTextureSize),_=await new Promise(v=>p.toBlob(v,"image/png",1));s[`textures/Texture_${x}.png`]=new Uint8Array(await _.arrayBuffer())}let g=0;for(let x in s){let m=s[x],p=34+x.length;g+=p;let _=g&63;if(_!==4){let v=64-_,y=new Uint8Array(v);s[x]=[m,{extra:{12345:y}}]}g=m.length}return Oy(s,{level:0})}};function Hy(n,e){let t=n.name;return t=t.replace(/[^A-Za-z0-9_]/g,""),/^[0-9]/.test(t)&&(t="_"+t),t===""&&(n.isCamera?t="Camera":t="Object"),e.has(t)&&(t=t+"_"+n.id),e.add(t),t}function B3(n,e,t){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){let i=t/Math.max(n.width,n.height),s=document.createElement("canvas");s.width=n.width*Math.min(1,i),s.height=n.height*Math.min(1,i);let r=s.getContext("2d");return e===!0&&(r.translate(0,s.height),r.scale(1,-1)),r.drawImage(n,0,0,s.width,s.height),s}else throw new Error("THREE.USDZExporter: No valid image data found. Unable to process texture.")}var ws=7;function Gy(){return`#usda 1.0
(
	customLayerData = {
		string creator = "Three.js USDZExporter"
	}
	defaultPrim = "Root"
	metersPerUnit = 1
	upAxis = "Y"
)
`}function Wy(n,e,t,i,s,r){for(let o=0,a=n.children.length;o<a;o++){let c=n.children[o];if(c.visible===!1&&r.onlyVisible===!0)continue;let l;if(c.isMesh){let u=c.geometry,h=c.material;if(h.isMeshStandardMaterial){let f="geometries/Geometry_"+u.id+".usda";if(!(f in s)){let d=H3(u);s[f]=eh(Gy()+`
`+d.toString())}h.uuid in t||(t[h.uuid]=h),l=V3(c,u,t[h.uuid],i)}else console.warn("THREE.USDZExporter: Unsupported material type (USDZ only supports MeshStandardMaterial)",c)}else c.isCamera?l=J3(c,i):l=Xy(c,i);l&&(e.addChild(l),Wy(c,l,t,i,s,r))}}function Xy(n,e){let t=Hy(n,e),i=qy(n.matrix);n.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n);let s=new hs(t,"Xform");return s.addProperty(`matrix4d xformOp:transform = ${i}`),s.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]'),s}function V3(n,e,t,i){let s=Xy(n,i);return s.addMetadata("prepend references",`@./geometries/Geometry_${e.id}.usda@</Geometry>`),s.addMetadata("prepend apiSchemas",'["MaterialBindingAPI"]'),s.addProperty(`rel material:binding = </Materials/Material_${t.id}>`),s}function qy(n){let e=n.elements;return`( ${Kd(e,0)}, ${Kd(e,4)}, ${Kd(e,8)}, ${Kd(e,12)} )`}function Kd(n,e){return`(${n[e+0]}, ${n[e+1]}, ${n[e+2]}, ${n[e+3]})`}function H3(n){let e=new hs("Geometry"),t=G3(n);return e.addChild(t),e}function G3(n){let e="Geometry",t=n.attributes,i=t.position.count,s=new hs(e,"Mesh");s.addProperty(`int[] faceVertexCounts = [${W3(n)}]`),s.addProperty(`int[] faceVertexIndices = [${X3(n)}]`),s.addProperty(`normal3f[] normals = [${c0(t.normal,i)}]`,['interpolation = "vertex"']),s.addProperty(`point3f[] points = [${c0(t.position,i)}]`);for(let o=0;o<4;o++){let a=o>0?o:"",c=t["uv"+a];c!==void 0&&s.addProperty(`texCoord2f[] primvars:st${a} = [${q3(c)}]`,['interpolation = "vertex"'])}let r=t.color;return r!==void 0&&s.addProperty(`color3f[] primvars:displayColor = [${c0(r,i)}]`,['interpolation = "vertex"']),s.addProperty('uniform token subdivisionScheme = "none"'),s}function W3(n){let e=n.index!==null?n.index.count:n.attributes.position.count;return Array(e/3).fill(3).join(", ")}function X3(n){let e=n.index,t=[];if(e!==null)for(let i=0;i<e.count;i++)t.push(e.getX(i));else{let i=n.attributes.position.count;for(let s=0;s<i;s++)t.push(s)}return t.join(", ")}function c0(n,e){if(n===void 0)return console.warn("USDZExporter: Normals missing."),Array(e).fill("(0, 0, 0)").join(", ");let t=[];for(let i=0;i<n.count;i++){let s=n.getX(i),r=n.getY(i),o=n.getZ(i);t.push(`(${s.toPrecision(ws)}, ${r.toPrecision(ws)}, ${o.toPrecision(ws)})`)}return t.join(", ")}function q3(n){let e=[];for(let t=0;t<n.count;t++){let i=n.getX(t),s=n.getY(t);e.push(`(${i.toPrecision(ws)}, ${1-s.toPrecision(ws)})`)}return e.join(", ")}function Y3(n,e,t=!1){let i=new hs("Materials");for(let s in n){let r=n[s];i.addChild(Z3(r,e,t))}return i}function Z3(n,e,t=!1){let i=new hs(`Material_${n.id}`,"Material");function s(o,a,c){let l=o.source.id+"_"+o.flipY;e[l]=o;let u=o.channel>0?"st"+o.channel:"st",h={1e3:"repeat",1001:"clamp",1002:"mirror"},f=o.repeat.clone(),d=o.offset.clone(),g=o.rotation,x=Math.sin(g),m=Math.cos(g);d.y=1-d.y-f.y,t?(d.x=d.x/f.x,d.y=d.y/f.y,d.x+=x/f.x,d.y+=m-1):(d.x+=x*f.x,d.y+=(1-m)*f.y);let p=new hs(`PrimvarReader_${a}`,"Shader");p.addProperty('uniform token info:id = "UsdPrimvarReader_float2"'),p.addProperty("float2 inputs:fallback = (0.0, 0.0)"),p.addProperty(`token inputs:varname = "${u}"`),p.addProperty("float2 outputs:result");let _=new hs(`Transform2d_${a}`,"Shader");_.addProperty('uniform token info:id = "UsdTransform2d"'),_.addProperty(`token inputs:in.connect = </Materials/Material_${n.id}/PrimvarReader_${a}.outputs:result>`),_.addProperty(`float inputs:rotation = ${(g*(180/Math.PI)).toFixed(ws)}`),_.addProperty(`float2 inputs:scale = ${Vy(f)}`),_.addProperty(`float2 inputs:translation = ${Vy(d)}`),_.addProperty("float2 outputs:result");let v=new hs(`Texture_${o.id}_${a}`,"Shader");return v.addProperty('uniform token info:id = "UsdUVTexture"'),v.addProperty(`asset inputs:file = @textures/Texture_${l}.png@`),v.addProperty(`float2 inputs:st.connect = </Materials/Material_${n.id}/Transform2d_${a}.outputs:result>`),c!==void 0&&v.addProperty(`float4 inputs:scale = ${$3(c)}`),v.addProperty(`token inputs:sourceColorSpace = "${o.colorSpace===Fs?"raw":"sRGB"}"`),v.addProperty(`token inputs:wrapS = "${h[o.wrapS]}"`),v.addProperty(`token inputs:wrapT = "${h[o.wrapT]}"`),v.addProperty("float outputs:r"),v.addProperty("float outputs:g"),v.addProperty("float outputs:b"),v.addProperty("float3 outputs:rgb"),(n.transparent||n.alphaTest>0)&&v.addProperty("float outputs:a"),[p,_,v]}n.side===hn&&console.warn("THREE.USDZExporter: USDZ does not support double sided materials",n);let r=new hs("PreviewSurface","Shader");if(r.addProperty('uniform token info:id = "UsdPreviewSurface"'),n.map!==null?(r.addProperty(`color3f inputs:diffuseColor.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:rgb>`),n.transparent?r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`):n.alphaTest>0&&(r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`),r.addProperty(`float inputs:opacityThreshold = ${n.alphaTest}`)),s(n.map,"diffuse",n.color).forEach(a=>i.addChild(a))):r.addProperty(`color3f inputs:diffuseColor = ${By(n.color)}`),n.emissiveMap!==null){r.addProperty(`color3f inputs:emissiveColor.connect = </Materials/Material_${n.id}/Texture_${n.emissiveMap.id}_emissive.outputs:rgb>`);let o=new ct(n.emissive.r*n.emissiveIntensity,n.emissive.g*n.emissiveIntensity,n.emissive.b*n.emissiveIntensity);s(n.emissiveMap,"emissive",o).forEach(c=>i.addChild(c))}else n.emissive.getHex()>0&&r.addProperty(`color3f inputs:emissiveColor = ${By(n.emissive)}`);if(n.normalMap!==null&&(r.addProperty(`normal3f inputs:normal.connect = </Materials/Material_${n.id}/Texture_${n.normalMap.id}_normal.outputs:rgb>`),s(n.normalMap,"normal").forEach(a=>i.addChild(a))),n.aoMap!==null){r.addProperty(`float inputs:occlusion.connect = </Materials/Material_${n.id}/Texture_${n.aoMap.id}_occlusion.outputs:r>`);let o=new ct(n.aoMapIntensity,n.aoMapIntensity,n.aoMapIntensity);s(n.aoMap,"occlusion",o).forEach(c=>i.addChild(c))}if(n.roughnessMap!==null){r.addProperty(`float inputs:roughness.connect = </Materials/Material_${n.id}/Texture_${n.roughnessMap.id}_roughness.outputs:g>`);let o=new ct(n.roughness,n.roughness,n.roughness);s(n.roughnessMap,"roughness",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:roughness = ${n.roughness}`);if(n.metalnessMap!==null){r.addProperty(`float inputs:metallic.connect = </Materials/Material_${n.id}/Texture_${n.metalnessMap.id}_metallic.outputs:b>`);let o=new ct(n.metalness,n.metalness,n.metalness);s(n.metalnessMap,"metallic",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:metallic = ${n.metalness}`);if(n.alphaMap!==null?(r.addProperty(`float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.alphaMap.id}_opacity.outputs:r>`),r.addProperty("float inputs:opacityThreshold = 0.0001"),s(n.alphaMap,"opacity").forEach(a=>i.addChild(a))):r.addProperty(`float inputs:opacity = ${n.opacity}`),n.isMeshPhysicalMaterial){if(n.clearcoatMap!==null){r.addProperty(`float inputs:clearcoat.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatMap.id}_clearcoat.outputs:r>`);let o=new ct(n.clearcoat,n.clearcoat,n.clearcoat);s(n.clearcoatMap,"clearcoat",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:clearcoat = ${n.clearcoat}`);if(n.clearcoatRoughnessMap!==null){r.addProperty(`float inputs:clearcoatRoughness.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatRoughnessMap.id}_clearcoatRoughness.outputs:g>`);let o=new ct(n.clearcoatRoughness,n.clearcoatRoughness,n.clearcoatRoughness);s(n.clearcoatRoughnessMap,"clearcoatRoughness",o).forEach(c=>i.addChild(c))}else r.addProperty(`float inputs:clearcoatRoughness = ${n.clearcoatRoughness}`);r.addProperty(`float inputs:ior = ${n.ior}`)}return r.addProperty("int inputs:useSpecularWorkflow = 0"),r.addProperty("token outputs:surface"),i.addChild(r),i.addProperty(`token outputs:surface.connect = </Materials/Material_${n.id}/PreviewSurface.outputs:surface>`),i}function By(n){return`(${n.r}, ${n.g}, ${n.b})`}function $3(n){return`(${n.r}, ${n.g}, ${n.b}, 1.0)`}function Vy(n){return`(${n.x}, ${n.y})`}function J3(n,e){let t=Hy(n,e),i=qy(n.matrix);n.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n);let s=new hs(t,"Camera");s.addProperty(`matrix4d xformOp:transform = ${i}`),s.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]');let r=n.isOrthographicCamera?"orthographic":"perspective";s.addProperty(`token projection = "${r}"`);let o=`(${n.near.toPrecision(ws)}, ${n.far.toPrecision(ws)})`;s.addProperty(`float2 clippingRange = ${o}`);let a;n.isOrthographicCamera?a=((Math.abs(n.left)+Math.abs(n.right))*10).toPrecision(ws):a=n.getFilmWidth().toPrecision(ws),s.addProperty(`float horizontalAperture = ${a}`);let c;if(n.isOrthographicCamera?c=((Math.abs(n.top)+Math.abs(n.bottom))*10).toPrecision(ws):c=n.getFilmHeight().toPrecision(ws),s.addProperty(`float verticalAperture = ${c}`),n.isPerspectiveCamera){let l=n.getFocalLength().toPrecision(ws);s.addProperty(`float focalLength = ${l}`);let u=n.focus.toPrecision(ws);s.addProperty(`float focusDistance = ${u}`)}return s}function th(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new An,l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Yy(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=Yy(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Yy(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Yt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var go=Object.freeze({width:210,height:297,caliper:.175}),Zy=go.width/go.height,$y=2.8,Qa=$y*Zy,xn=2/Zy,l0=go.caliper*$y/go.height,ta=go.caliper*2/go.width,Ir=Object.freeze({curve:12,open:0,flexLeaf:37,translucency:12,exposure:100});function Jy(n,e,t){let i=new Float64Array(n+1),s=new Float64Array(n+1),r=o=>t[3*o];return(o,a,c,l)=>{for(let u=0;u<=e;u++){let h=u*(n+1),f=r(h),d=a[h];s[0]=d;for(let x=1;x<=n;x++){let m=r(h+x)-r(h+x-1);s[x]=a[h+x];let p=s[x]-s[x-1]+m*l;i[x]=i[x-1]+Math.sqrt(m*m*c*c+p*p)}let g=Qa/i[n];o[h]=f;for(let x=1,m=1;x<=n;x++){let p=x*i[n]/n;for(;m<n&&i[m]<p;)m++;let _=(p-i[m-1])/(i[m]-i[m-1]);o[h+x]=f+g*(r(h+m-1)*(1-_)+r(h+m)*_-f),a[h+x]=d+g*(s[m-1]*(1-_)+s[m]*_-d)}}}}function K3(n,e,t){if(!t||!t.w)return 0;let i=(.5+.5*n*t.w)**2;return t.x*i+(e>0?t.y:t.z)*i*i*(e/(xn*.5))**4}function ec(n,e,t,i,s=!1){let r=i.curl.value,o=i.twist.value;for(let a=0;a<n.count;a++){let c=n.getX(a),l=n.getY(a),u=n.getZ(a)+K3(c,l,i.flexure?.value),h=r+o*l;t&&t.setXY(a,(s?-.5:.5)*c+.5,l/xn+.5),Math.abs(h)<1e-4?e.setXYZ(a,c,l,u):e.setXYZ(a,Math.sin(h*c)/h,l,u+2*Math.sin(h*c*.5)**2/h)}}function tc(n,e){if(!e||e.x<=.001)return!1;let{x:t,y:i}=e;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s);n.setZ(s,n.getZ(s)+t*(.72*Math.sin(r*.68+o*.28-i*1.27)+.32*Math.sin(o*.94-r*.16+i*.8)))}return!0}var Ky=new WeakMap;function j3(n,e){if(!n?.userData.cut||!n.image?.getContext)return!0;let t=n.image,{width:i,height:s}=t,r=Ky.get(t);if(!r){let c=t.getContext("2d").getImageData(0,0,i,s).data;r=new Uint8Array(i*s);for(let l=0;l<r.length;l++)r[l]=c[l*4+3];Ky.set(t,r)}let o=Math.min(i-1,Math.max(0,Math.floor(i*e.x))),a=Math.min(s-1,Math.max(0,Math.floor(s*(1-e.y))));return r[a*i+o]>=118}function jy(n,e,t){let i=n.clone(),{position:s,uv:r}=i.attributes,o=new Vt(i,e[0]?.material);i.deleteAttribute("normal");let a=i.boundingSphere=new pr,c=[],l=xn/2;function u(h){let f=null;for(let d=0;d<e.length;d++){let g=e[d];if(!g.visible)continue;let{matrixWorld:x,scale:m,material:p}=g,_=p.uniforms,v=_.cloth.value,y=p.transparent?g.renderOrder:0;if(f&&y<f.order)continue;let M=_.flexure?.value,T=(M?Math.abs(M.x)+Math.max(Math.abs(M.y),Math.abs(M.z)):0)+(Math.abs(_.curl.value)+l*Math.abs(_.twist.value))*.5;if(a.center.setFromMatrixPosition(x),a.radius=Math.hypot(m.x,l*m.y,(T+.002)*m.z)+1.04*v.x,!!h.ray.intersectsSphere(a)&&!(f&&y===f.order&&a.center.distanceTo(h.ray.origin)>f.distance+a.radius)){ec(g.geometry.attributes.position,s,t[d].userData.cut?r:null,_),s.applyMatrix4(x),tc(s,v),c.length=0,o.raycast(h,c);for(let S of c)f&&y===f.order&&f.distance<=S.distance||j3(t[d],S.uv)&&(f={object:g,distance:S.distance,order:y,back:S.faceIndex*3>=n.groups[5].start})}}return f}return{pick:u,dispose:()=>i.dispose()}}function Q3(n){let e=n.map(({pts:i,r:s})=>{let r=new us(i.map(o=>new N(...o)),!1,"catmullrom",.5);return new io(r,Math.max(7,Math.ceil(r.getLength()/.012)),s,6,!1)}),t=th(e);for(let i of e)i.dispose();return t.deleteAttribute("uv"),t}function eC(n,[e,t],i=!1){let s=p=>Math.max(1,Math.floor(p/(i?24:64)));function r(p){let _=[];for(let v=0;v<p;v+=v<5||v>p-7?1:s(p))_.push(v);return _.push(p),_}let o=r(e),a=r(t),c=a.flatMap(p=>o.map(_=>p*(e+1)+_)),l=new An;i&&(l.sourceIndices=c);for(let p of["position","normal","uv","color"]){let _=n.attributes[p];if(!_)continue;let v=new Yt(new Float32Array(c.length*_.itemSize),_.itemSize);c.forEach((y,M)=>v.copyAt(M,_,y)),l.setAttribute(p,v)}let u=n.index.array,h=p=>[p%(e+1),Math.floor(p/(e+1))],[f,d,g]=[u[0],u[1],u[2]].map(h),x=(d[0]-f[0])*(g[1]-f[1])<(d[1]-f[1])*(g[0]-f[0]),m=[];for(let p=0;p<a.length-1;p++)for(let _=0;_<o.length-1;_++){let v=p*o.length+_,y=v+o.length;x?m.push(v,y,v+1,y,y+1,v+1):m.push(v,v+1,y,y,v+1,y+1)}return l.setIndex(m),l}function Qy(n){n.index||n.setIndex(Array.from({length:n.attributes.position.count},(t,i)=>i));let e=n.index.array;for(let t=0;t<e.length;t+=3){let i=e[t];e[t]=e[t+1],e[t+1]=i}return n.computeVertexNormals(),n}function tC(n){let e=n.attributes.normal,t=new N;for(let i=0;i<e.count;i++)t.fromBufferAttribute(e,i),t.lengthSq()<1e-8?t.set(0,0,1):t.normalize(),e.setXYZ(i,t.x,t.y,t.z)}function nC(n,e){if(!e?.userData.cut&&!n?.userData.cut)return n;let t=document.createElement("canvas"),i=n?.image||e.image;t.width=i.width,t.height=i.height;let s=t.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,t.width,t.height),n?.image&&s.drawImage(i,0,0),e.userData.cut&&(s.globalCompositeOperation="destination-in",s.translate(t.width,0),s.scale(-1,1),s.drawImage(e.image,0,0,t.width,t.height));let r=new Us(t);return r.colorSpace=Un,r.userData.poseOnly=!0,r}function Qd(n,e,t=!1,i=!1,s=n.geometry){let r=n.material;if(!s.attributes.position||r.visible===!1)return;let o=r.uniforms?.ink,a=n.name==="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442";if(r.isShaderMaterial&&!o&&!a||n.name==="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"||!s.drawRange.count)return;let{grid:c,yarns:l}=n.userData,u=l?.length?Q3(l):c?eC(s,c,i):s.clone(),{position:h,uv:f}=u.attributes;if(!c&&!l&&s.index&&Number.isFinite(s.drawRange.count)){let{start:v,count:y}=s.drawRange;if(!y)return;u.setIndex(Array.from(s.index.array.slice(v,v+y))),u.setDrawRange(0,1/0)}if(u.clearGroups(),o){let v=r.uniforms,y=s.groups[5];if(y&&u.index){let M=u.index.array;u.setIndex(Array.from(t?M.slice(y.start,y.start+y.count):M.slice(0,y.start)))}ec(h,h,f,v,t),u.computeVertexNormals()}r.side===di&&Qy(u),u.attributes.normal||u.computeVertexNormals();let d=r.uniforms,g=t?nC(d.joinSide.value?d.otherHalf.value:d.hasBack.value?d.verso.value:null,o.value):o?.value??r.map,x=r.color?.clone()||d?.paperTint?.value?.clone()||new ct(a?e.thread:16777215),m=["\u0421\u0440\u0435\u0437","\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432","\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439"].includes(n.name);m&&e.design.build.edge!=="paper"&&x.set(e.design.build.ink);let p=new dn({color:x,side:r.side===hn&&!l?hn:ys,roughness:r.roughness??.79,metalness:m&&e.design.build.edge==="foil"?.68:r.metalness??0,transparent:r.transparent,opacity:r.opacity,alphaTest:o?.value?.userData.cut?.46:r.alphaTest||0,vertexColors:!!(r.vertexColors&&u.attributes.color)});f&&g?.image&&!g.isDataTexture&&g.image.width>1&&g.image.height>1&&(p.map=g);let _=new Vt(u,p);return _.name=n.name+(t?" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442":""),i||u.applyMatrix4(n.matrixWorld),!i&&o&&tc(h,d.cloth?.value)&&u.computeVertexNormals(),tC(u),_}function e_(n,e,t){let i=new _n;i.name="Sdvig";for(let a of n)a?.visible&&(a.updateWorldMatrix(!0,!0),a.traverseVisible(c=>{if(!c.isMesh||c.isInstancedMesh||!c.geometry)return;let l=Qd(c,e);l&&i.add(l),l&&c.material.uniforms?.ink&&i.add(Qd(c,e,!0))}));if(!i.children.length)throw Error("\u0414\u043B\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430 \u0432\u044B\u0431\u0435\u0440\u0438 \u043A\u043D\u0438\u0433\u0443 \u0438\u043B\u0438 \u0440\u0430\u0437\u043B\u0451\u0442.");let s=t/1e3;i.rotation.x=-Math.PI*.5,i.scale.setScalar(s),i.updateMatrixWorld(!0);let r=new Ms().setFromObject(i,!0),o=r.getCenter(new N);return i.position.set(-o.x,-r.min.y,-o.z),i.updateMatrixWorld(!0),i}function t_(n){for(let e of n.children)e.material.map?.userData.poseOnly&&e.material.map.dispose(),e.geometry.dispose(),e.material.dispose();n.removeFromParent(),n.clear()}async function n_(n,e){let t=new ls;t.add(n),t.updateMatrixWorld(!0);try{if(e==="usdz"){for(let o of n.children){if(o.material.side!==hn)continue;let a=o.geometry,c=Qy(a.clone());a.index||a.setIndex(Array.from({length:a.attributes.position.count},(l,u)=>u)),o.geometry=th([a,c]),o.material.side=ys,a.dispose(),c.dispose()}let r=await new jd().parseAsync(t,{quickLookCompatible:!0,maxTextureSize:1536});return new Blob([r],{type:"model/vnd.usdz+zip"})}let i=await new fo().parseAsync(t,{binary:!0,maxTextureSize:2048});return new Blob([i],{type:"model/gltf-binary"})}finally{t_(n)}}var nh;function u0(){nh?.()}function i_(n,e){u0();let t=document.createElement("button");t.textContent="\u041D\u0430\u0439\u0442\u0438 \u0441\u0442\u043E\u043B \u0432 AR";let i=document.createElement("button");i.textContent="\u041E\u0442\u043C\u0435\u043D\u0430";let s=document.createElement("div");s.className="guideBar",s.style.zIndex="101",s.append(t,i),document.body.appendChild(s);let r=!1,o=()=>{r||(r=!0,nh===o&&(nh=null),window.removeEventListener("pagehide",o),s.remove(),t_(n))};nh=o,window.addEventListener("pagehide",o,{once:!0}),i.onclick=o,t.onclick=async()=>{if(r||t.disabled)return;t.disabled=i.disabled=!0,t.textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 AR\u2026";let a,c,l,u,h=!1,f=()=>{h||(h=!0,l?.cancel(),c?.setAnimationLoop(null),u?.material.dispose(),u?.geometry.dispose(),c?.dispose(),o())};try{if(!navigator.xr)throw Error();if(a=await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["hit-test"],optionalFeatures:["local-floor"]}),a.addEventListener("end",f,{once:!0}),r){await a.end();return}if(nh=null,s.remove(),c=new pl({antialias:!0,alpha:!0}),c.xr.enabled=!0,c.xr.setReferenceSpaceType("local"),await c.xr.setSession(a),h)return;let d=await a.requestReferenceSpace("viewer");if(h)return;if(l=await a.requestHitTestSource({space:d}),h){l.cancel();return}let g=new ls,x=new ni(60,1,.01,25),m=new _n;m.add(n),m.visible=!1,m.matrixAutoUpdate=!1,u=new Vt(new Nu(.055,.067,46).rotateX(-Math.PI/2),new Da({color:16733490,side:hn})),u.visible=!1,u.matrixAutoUpdate=!1;let p=new lo(16776180,2.1);p.position.set(1,2,-1),g.add(m,u,p,new Ba(16777215,10460059,1.8)),a.addEventListener("select",()=>{u.visible&&(m.matrix.copy(u.matrix),m.matrixWorldNeedsUpdate=!0,m.visible=!0)}),c.setAnimationLoop((_,v)=>{if(!v)return;let y=v.getHitTestResults(l)[0]?.getPose(c.xr.getReferenceSpace());u.visible=!!y,y&&(u.matrix.fromArray(y.transform.matrix),u.matrixWorldNeedsUpdate=!0),c.render(g,x)})}catch{if(h)return;a&&await a.end().catch(()=>{}),f(),e("AR \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041D\u0430 iPhone \u0438\u043B\u0438 iPad \u043E\u0442\u043A\u0440\u043E\u0439 \u0444\u0430\u0439\u043B USDZ.")}}}var r_=(n,e,t)=>n+(e-n)*t,s_=(n,e,t)=>"#"+new ct(n).lerp(new ct(e),t).getHexString();function o_(n,e,t){if(!e)return n;let i=n.design,s=i.stage,r=e.binding?s_(n.binding,e.binding,e.cover):n.binding,o=e.type&&e.cover>=.5?e.type:n.bindingType,a=e.ground&&e.environment>=.5?e.ground:s.ground,c=s.sky==="stock"?t??0:s.color,l={...s,ground:a,sky:e.tint?"color":s.sky,color:e.tint?s_(c,e.tint,e.environment):s.color},u=e.scatter>=0?r_(i.scatter,e.scatter,e.environment):i.scatter;return{...n,binding:r,bindingType:o,design:{...i,stage:l,scatter:Math.min(100,u+e.beat*17)}}}function a_(n,e,t){let{foil:i,paperTint:s,stock:r,paperMaterials:o,trimMaterials:a,clothMaterials:c}=t,l=n.design,u=Mi[n.paper],h=Mi[e?.paper]||u,f=e?.material||0,d=(m,p)=>r_(m,p,f);r.value.set(d(u.shimmer,h.shimmer),d(u.roughness,h.roughness),d(u.tooth,h.tooth)),s.value.setHex(u.color).lerp(new ct(h.color),f);for(let m of o)m.map?.userData.leaf?.paper||(m.color.copy(s.value),m.userData.sheetStock.value.copy(r.value),m.bumpScale=16e-5*r.value.z);for(let m of a)m.color.copy(s.value).multiplyScalar(.978);for(let m of c)m.color.set(n.binding);let g=e?.finish&&e.finish!==l.finish,x=g&&f>=.5?e.finish:l.finish;i.value.x=Object.keys($h).indexOf(x),i.value.y=l.strength/100*(g?Math.abs(1-2*f):1)}function c_(n,e,t,i){let s=i.optics;if(!s||i.manual)return e;let{lensTime:r=0,sceneTime:o=0}=i,a=t?.group.visible&&s.focusA?t.locate(s.focusA):null;if(a){let c=t.locate(s.focusB||s.focusA);c&&a.lerp(c,Ge((r-.12)/.76)),s.follow&&(n.position.add(a.clone().sub(e)),n.clearViewOffset(),n.lookAt(a)),e=a}if(s.focal&&!i.rig){let c=s.focal/54.12,l=s.follow&&a?e:i.target,u=n.position.clone().sub(l).multiplyScalar(c);n.position.copy(l).add(u),n.zoom*=c}if(s.move==="orbit"&&!i.rig){let c=2*Math.PI*r,l=new N(0,0,1),u=n.position.clone().sub(e);t?.group.visible?(l.set(0,1,0),n.up.set(0,1,0)):Math.hypot(u.x,u.y)<.13*u.length()&&(u.applyAxisAngle(new N(1,0,0),.63),n.up.set(0,0,1)),n.position.copy(u.applyAxisAngle(l,c)).add(e),n.up.applyAxisAngle(l,c),n.lookAt(e)}if(s.hand){let c=(l,u)=>s.hand*13e-5*(Math.sin(l*o)+.38*Math.sin(u*o+1.6));n.rotateX(c(2.84,8.95)),n.rotateY(c(1.87,10.42)),n.rotateZ(c(1.24,6.15)*.63)}return e}function iC(n,e,t,i){n.computeBoundingBox();let{min:s,max:r}=n.boundingBox,o=e<0?-s.x:r.x,a=Math.max(r.y,-s.y),c=Object.entries(n.attributes),l=c.reduce((m,[,p])=>m+p.itemSize,0),u=Array.from({length:n.attributes.position.count},(m,p)=>c.flatMap(([,_])=>Array.from({length:_.itemSize},(v,y)=>_.getComponent(p,y)))),h=[-1,1].map(m=>Array.from({length:14},(p,_)=>{let v=_*Math.PI/26,y=Math.cos(v)*e,M=Math.sin(v)*m,T=e*(o-t)+y*t,S=m*(a-t)+M*t;return{x:T,y:S,nx:y,ny:M,d:y*T+M*S}})),f=n.index?.array||u.map((m,p)=>p),d=[];for(let m=0;m<f.length;m+=3){let p=[u[f[m]],u[f[m+1]],u[f[m+2]]];for(let _ of h)for(let{nx:v,ny:y,d:M}of _){if(!p.length)break;let T=E=>v*E[0]+y*E[1]-M;if(p.every(E=>T(E)<1e-7))continue;let S=[];for(let E=0;E<p.length;E++){let w=p[E],b=p[(E+1)%p.length],C=T(w),I=T(b);C<=0&&S.push(w),C>0!=I>0&&S.push(w.map((U,k)=>U+(b[k]-U)*C/(C-I)))}p=S}for(let _=1;_<p.length-1;_++)d.push(p[0],p[_],p[_+1])}if((i||r.z-s.z<.05)&&r.z-s.z>1e-4){let m=(p,_)=>c.flatMap(([v,y])=>v==="position"?[p.x,p.y,_]:v==="normal"?[p.nx,p.ny,0]:v==="uv"?[p.x,p.y]:Array(y.itemSize).fill(.92));for(let p of h)for(let _=1;_<p.length;_++){let v=p[_-1],y=p[_];d.push(m(v,s.z),m(y,s.z),m(v,r.z),m(v,r.z),m(y,s.z),m(y,r.z))}}if(!d.length||d[0].length!==l)return n;let g=new An,x=0;for(let[m,p]of c){let _=new Float32Array(d.length*p.itemSize);for(let v=0;v<d.length;v++)for(let y=0;y<p.itemSize;y++)_[v*p.itemSize+y]=d[v][x+y];g.setAttribute(m,new Yt(_,p.itemSize)),x+=p.itemSize}return g.normalizeNormals(),g}function l_(n,e){let t=[...n.children,...e.children].filter(i=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C","\u0421\u0440\u0435\u0437"].includes(i.name)).map(i=>({o:i,source:i.geometry,r:0}));return i=>{for(let s of t){let{o:r,source:o}=s,a=r.name==="\u0421\u0440\u0435\u0437",c=(a?i.corner:i.board)*.0032;c!==s.r&&(r.geometry!==o&&r.geometry.dispose(),r.geometry=c?iC(o,r.userData.board||1,c,a):o,s.r=c)}}}function ep(n,e,t){if(!t||n>=t||e>=t)return 0;let i=t-n,s=t-e;return 1-Math.max(i,s)/Math.hypot(i,s)}function tp(n,e,t,i){let s=n.clone(),r=s.attributes.position,o=i/2;for(let a=0;a<r.count;a++){let c=Math.sin(r.getX(a)*Math.PI/2),l=o*Math.sin(r.getY(a)*Math.PI/i),u=1-e*c,h=o-Math.abs(l),f=ep(u,h,t);r.setXY(a,c-e*(t-u)*f,l-Math.sign(l)*(t-h)*f)}return s.computeBoundingBox(),s.computeBoundingSphere(),s}var ih=class n extends Vt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ni;let i=this,s=t.color!==void 0?new ct(t.color):new ct(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Qi,h=new N,f=new N,d=new N,g=new At,x=new N(0,0,-1),m=new Zt,p=new N,_=new N,v=new Zt,y=new At,M=this.camera,T=new _s(r,o,{samples:l,type:Qo}),S=new ti({name:c.name!==void 0?c.name:"unspecified",uniforms:Gd.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=T.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=y,this.material=S,this.onBeforeRender=function(E,w,b){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),g.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),_.subVectors(f,x),_.reflect(h).negate(),_.add(f),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(h),M.lookAt(_),M.far=b.far,M.updateMatrixWorld(),M.projectionMatrix.copy(b.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),y.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(M.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let I=M.projectionMatrix;v.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(v)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-a,I.elements[14]=m.w,i.visible=!1;let U=E.getRenderTarget(),k=E.xr.enabled,z=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(T),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(w,M),E.xr.enabled=k,E.shadowMap.autoUpdate=z,E.setRenderTarget(U);let O=b.viewport;O!==void 0&&E.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}};ih.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var sh=new N;function Qs(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;sh.copy(e),sh[i]=0,sh.normalize();let l=.5*o/(o+a),u=1-sh.angleTo(n)/c;return Math.sign(sh[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Pr=class n extends Ci{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new N,l=new N,u=new N(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new N,m=.5/o;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[_+0]=Qs(x,l,"z","y",r,i),d[_+1]=1-Qs(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-Qs(x,l,"z","y",r,i),d[_+1]=1-Qs(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-Qs(x,l,"x","z",r,e),d[_+1]=Qs(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-Qs(x,l,"x","z",r,e),d[_+1]=1-Qs(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-Qs(x,l,"x","y",r,e),d[_+1]=1-Qs(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=Qs(x,l,"x","y",r,e),d[_+1]=1-Qs(x,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var u_=`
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
`,h_=u_+`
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
`,f_=`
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
`,d_=`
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
`;function p_(){return{skyInfo:{value:new Zt(0,1,1,1)},skyTop:{value:new ct},skyFoot:{value:new ct},skyPhoto:{value:null},roomLight:{value:new Zt},edgeA:{value:new ct},edgeB:{value:new ct},edgeArt:{value:null},edgeStyle:{value:0}}}function sC(n){let e=new ih(new bn(90,90),{clipBias:.001,textureWidth:1024,textureHeight:1024,multisample:0});return e.material.transparent=!0,e.material.depthWrite=!1,e.material.uniforms.intensity={value:0},e.material.fragmentShader=`uniform float intensity;
`+e.material.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0","base.rgb, intensity"),e.renderOrder=-2,e.name="\u0417\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C",n.add(e),e}function rC(n){let e=new dn({roughness:.65}),t=new dn({roughness:.8}),i=new dn({roughness:.63}),s=new dn({roughness:.79}),r=[[new Pr(2.066,2.875,.179,2,.014),e,0,0,.0895],[new Pr(1.991,2.81,.131,2,.009),t,.043,0,.09],[new bn(2.026,2.853),i,.008,0,.1805],[new bn(.171,2.827),s,-1.035,0,.0895]],o=new Ei,a=r.map(([c,l,u,h,f],d)=>{let g=new bu(c,l,84);g.name="\u0422\u0438\u0440\u0430\u0436 \xB7 "+["\u041A\u0440\u044B\u0448\u043A\u0438","\u041E\u0431\u0440\u0435\u0437","\u041F\u0435\u0447\u0430\u0442\u044C","\u041A\u043E\u0440\u0435\u0448\u043E\u043A"][d],g.frustumCulled=!1,g.castShadow=d===0,g.receiveShadow=!0,n.add(g);let x=new At().compose(new N(u,h,f),new kn().setFromEuler(new ts(0,d===3?-Math.PI/2:0,0)),new N(1,1,1));return{mesh:g,local:x}});return(c,l,u,h,f,d,g,x)=>{let m=0;e.color.set(c.binding),t.color.set(l.build.edge==="paper"?"#f4f0e5":l.build.ink);for(let[p,_]of[[i,h],[s,f("spine")]])p.color.set(_?16777215:c.binding),p.map!==_&&(p.map=_||null,p.needsUpdate=!0);for(let p=0;p<l.stage.copies;p++){let _=Math.ceil(p/2),v=p%2?-1:1,y=p?l.stage.stack:l.stage.stack-1;for(let M=0;M<y;M++){let T=p?v*(x+1.28+2.35*(_-1))*u.x:0,S=p?(.64*_-.28)*u.y:0;o.position.set(T,S,g+d*M),o.rotation.set(0,0,.046*Math.sin(M*2.3+p)+(p?v*-.12:0)),o.scale.set(u.x,u.y,d/.184),o.updateMatrix();for(let{mesh:E,local:w}of a)E.setMatrixAt(m,new At().multiplyMatrices(o.matrix,w));m++}}for(let{mesh:p}of a)p.visible=!!m,p.count=m,p.instanceMatrix.needsUpdate=!0}}function m_(n,e,t,i,s){let r=new Vt(new bn(2,2),new ti({depthWrite:!1,depthTest:!1,uniforms:i,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:u_+`varying vec2 v;void main(){gl_FragColor=vec4(skyAt(v),1.);
#include <colorspace_fragment>
}`}));r.name="\u0417\u0430\u0434\u043D\u0438\u043A",r.frustumCulled=!1,r.renderOrder=-20,n.add(r);let o=new _n;o.name="\u042D\u043A\u0441\u043F\u043E\u0437\u0438\u0446\u0438\u044F",n.add(o);let a=new _n;o.add(a);let c=rC(a),l=new dn({roughness:.64}),u=new Vt(new Fa(1,1,1,96),l),h=new Vt(new Pr(2,2,1,3,.036),l);u.name="\u041F\u043E\u0434\u0438\u0443\u043C",h.name="\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0431\u043B\u043E\u043A",u.rotation.x=Math.PI/2;for(let m of[u,h])m.castShadow=!0,m.receiveShadow=!0,o.add(m);let f,d=0,g="",x;return{step(m,p){return!p?.float&&!(p?.drift&&p.window!=="none")?!1:(d+=Math.min(100,m)*.001,!0)},prepare(m,p,_,v,y,M,T,S,E){let w=m.design,b=w.stage,C=w.build,I=p("backdrop"),U=I?.image,k=E??d,{width:z,height:O}=s.domElement,Q=b.sky==="photo"&&!I?"color":b.sky,Z=Object.keys(Jh).indexOf(b.ground),fe=Q!=="stock"||Z>0||b.mount!=="none"||b.copies>1||b.stack>1||!!b.float||b.window!=="none";r.visible=!S&&(Q!=="stock"||b.ground==="white"),i.skyTop.value.set(Q==="stock"?"#ffffff":b.color),i.skyFoot.value.set(b.second),i.skyPhoto.value=I||null,i.skyInfo.value.set(Object.keys(lm).indexOf(Q),U?z*U.height/O/U.width:1,z,O);let be=b.float*.011,ie=v*(b.stack-1),de=b.mount==="none"?0:b.height*.01,ee=be*(1+.166*Math.sin(k*1.41)),ae=ie+de;i.roomLight.value.set(["none","panes","blinds"].indexOf(b.window),k*b.drift*.013,Z,Math.min(1,ae*4+ee*3)),i.edgeA.value.set(C.ink),i.edgeB.value.set(C.tail),i.edgeArt.value=p("edge")||null,i.edgeStyle.value=C.edge==="photo"&&!p("edge")?1:["paper","ink","foil","fade","photo"].indexOf(C.edge);let H=y?1.06:2.08,F=(H+Math.ceil((b.copies-1)/2)*2.35)*t.x,V=[y,b.copies,b.stack,v,m.binding,C.ink,C.edge,w.media.spine,!!p("spine")].join("|");(g!==V||_!==x)&&(c(m,w,t,_,p,v,-ie,H),g=V,x=_,s.shadowMap.needsUpdate=!0),e.position.z=-.004-ae,o.visible=!M,h.visible=b.mount==="block"||b.mount==="plate",u.visible=b.mount==="disc",h.scale.set(F+.49,t.y*1.88,de);let $=Math.hypot(F,t.y*1.62)+.27;u.scale.set($,de,$),h.position.z=u.position.z=-ie-de*.5-.003,l.color.set(b.standColor),l.transparent!==(b.mount==="plate")&&(l.transparent=b.mount==="plate",l.opacity=l.transparent?.43:1,l.roughness=l.transparent?.09:.56,l.needsUpdate=!0);let ce=!S&&!M&&b.ground!=="none"&&(!T||fe),ge=ce&&["glass","steel","mirror"].includes(b.ground)&&b.reflection>0;return ge&&!f&&(f=sC(n)),f&&(f.visible=ge,f.position.z=e.position.z+.002,f.material.uniforms.intensity.value=b.reflection*.01*(b.ground==="mirror"?1:b.ground==="glass"?.52:.29)),{visible:ce,custom:fe,lifted:ee,shift:ae,at:k,pitch:be*.073*Math.cos(k*1.23),yaw:be*.08*Math.sin(k*.92),scale:b.copies>1?Math.max(1,F/H*.92):1+Math.min(.6,(ae+be)*.215)}},orient(m){f&&(f.visible=f.visible&&m)}}}function g_(n){let e=new ls,t=new Va(-1,1,1,-1,0,1),i,s=-1,r=-1,o={rgb:{value:null},zMap:{value:null},plane:{value:1},aperture:{value:0},shutter:{value:0},nearFar:{value:new qe},px:{value:new qe},invertPV:{value:new At},oldPV:{value:new At}},a=new ti({depthTest:!1,depthWrite:!1,uniforms:o,vertexShader:`varying vec2 st;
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
 }`});e.add(new Vt(new bn(2,2),a));let c=new At;return(l,u,h,f)=>{let d=f.optics;if(!d?.dof&&!d?.blur){i&&(i.dispose(),i=null,o.rgb.value=o.zMap.value=null),s=-1,n.render(l,u);return}let{width:g,height:x}=n.domElement;(!i||i.width!==g||i.height!==x)&&(i?.dispose(),s=-1,i=new _s(g,x,{depthTexture:new Na(g,x)}),o.rgb.value=i.texture,o.zMap.value=i.depthTexture,o.px.value.set(x/g,1)),n.setRenderTarget(i);try{n.render(l,u)}finally{n.setRenderTarget(null)}let m=Math.abs(f.time-r);c.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),o.invertPV.value.copy(c).invert(),o.nearFar.value.set(u.near,u.far),o.plane.value=Math.max(.01,-h.clone().applyMatrix4(u.matrixWorldInverse).z),o.aperture.value=d.dof/100,o.shutter.value=f.index===s&&m>0&&m<.24?d.blur/100*Math.min(2,1/(24*m)):0,n.render(e,t),o.oldPV.value.copy(c),s=f.index,r=f.time}}var{min:ic,max:xo,sin:Ss,cos:np,exp:h0,abs:x_,sqrt:gl,PI:nc}=Math;function oC(n,e,t,i){if(e<=0||n<=0||i<=0)return 0;let s=gl(2*n/e);if(i<s)return .5*e*i*i;let r=i-s,o=e*s*t;for(let a=0;a<20&&o>.005;a++){let c=2*o/e;if(r<c)return n-r*(o-.5*e*r);o*=t,r-=c}return n}function v_(n,e,t,i){let s=.035+.257*t*(1-i)+.285*e*i,r=x_(n)/100;return[s*(1-r)+.76*r*(n<0?1-e:e),.68-.45*r]}function y_(n,e,t,i){if(!n||!(n.wind||n.gravity||n.noise||n.tether||n.spin||n.spring||n.depth!==100))return null;let s=15.96*e*.41,r=15.96*t*.43,o=n.heading*nc/180,a=np(o)*n.wind/100,c=Ss(o)*n.wind/100,l=n.spring/100,u=n.noise/100,h=n.spin*nc/180,f=n.depth/100,d=s*n.x/100,g=r*n.y/100,x=n.tether/100,m=x_(n.gravity)*.063,p=Math.sign(n.gravity),_={dx:0,dy:0,dz:0,angle:0,curl:0};return(v,y,M,T,S=1)=>{let E=1/gl(S),w=xo(0,i-.18*(S-1)*(1-h0(-i*2))),b=y*2.39996,C=w*1.63+b,I=E*(.68+.21*Ss(C)+.09*Ss(C*2.27))*(1-h0(-2*T)),U=l*h0(-2.41*T)*Ss(T*nc*3.6)*Ss(T*nc),k=v.x*(1+U)+a*s*.61*I+u*s*.12*(Ss(w*1.56+b)+.36*np(w*3.35+y)),z=v.y*(1+U)+c*r*.68*I+u*r*.16*(np(w*1.79+b)+.31*Ss(w*4.12-y)),O=v.z*f+u*2*Ss(w*2.1+y*1.1)+(f-1)*3.2*Ss(b),Q=z-p*oC(xo(0,r*.84+p*z),m*gl(S),.08+.78*l,xo(0,w-M*.45)),Z=x*(1+.08*l*Ss(3*w+b))*(.91+.09*T),fe=n.paper&&n.collisions?xo(0,Z-.48):0,be=1-Z+fe*fe/(fe+.25);return _.dx=T*(k*be+d*Z-v.x),_.dy=T*(Q*be+g*Z-v.y),_.dz=T*(ic(30,O*be+n.z*Z+.008*M*x)-v.z),_.angle=T*h*w,_.curl=T*((.16*u+.001*n.wind)*np(3.41*w+b)+l*.14*Ss(C))*ic(1.2,.72+.63*l),_}}function __(n,e){if(!e?.manual||!n||n.anchor||n.desk?.level||n.shut)return n;let t=e.progress/100,i=e.paper&&e.settle,s=ic(n.expanded,i?t*2:t),r=s*2.35;return{...n,expanded:s,age:i?xo(0,2*t-1)*e.drop:r,clock:r,travel:r}}function M_(n,e=1){let t=ic(2.5,xo(.42,n/140));return{mass:t,flex:ic(1.95,xo(.22,(t*e)**-1.42))}}function b_(n,e,t,i){let s=.23+.17*i+.08/gl(t),r=ic(1,.79+.09*i+.076/gl(t)),o=ic(1,xo(0,(n/e-s)/(r-s))),a=Ge(o/.8),c=xo(0,(o-.73)/.27),l=.125*Ss(c*nc)*(1-c)/gl(t);return{slide:a,hop:l,rest:Ge(o),impact:Ss(o*nc)*Ss(o*nc)}}var xl=`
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
`;function f0(n,e=!1){let t=xl.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),i=xl.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",t);if(t<0||i<0)return xl;let s=n?10:14,r=n?16:28;return xl.slice(0,t)+`#if defined( SHADOWMAP_TYPE_PCF )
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
 `+xl.slice(i)}var w_=`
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
`;function S_(n){let e=document.createElement("canvas");e.width=2048,e.height=160;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,e.width,e.height),t.lineCap=t.lineJoin="round";for(let[s,r]of[[7,.055],[4,.09],[2.5,.16],[1.45,.23]])for(let o of n.threadpaths.closed)t.beginPath(),t.strokeStyle="rgba(0,0,0,"+r+")",t.lineWidth=s*o.r*1024,o.pts.forEach(([,a,c],l)=>t[l?"lineTo":"moveTo"]((a+1.4)/2.8*e.width,(1-c/.18)*e.height)),t.stroke();let i=new Us(e);return i.anisotropy=4,i}var T_=`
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
`,A_=`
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
`,E_=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float grain=texture2D(surfaceTex,vBumpMapUv).r-.53;
 roughnessFactor=clamp(.81-.295*inkDepth+grain*.27,.43,.94);
`,C_=`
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
`,R_=`
 vec2 sideUV=vec2(worldSheet.x+worldSheet.y,worldSheet.z);
 float lint=texture2D(surfaceTex,sideUV*1.4).r-.52;
 outgoingLight*=1.+.47*lint;
`;function I_(n,e,t){let i=new _n;i.name="\u041F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u043D\u043E\u0441\u0442\u0438",n.add(i);let s=new _n,r=new _n;i.add(s,r);let o=new dn({roughness:.82}),a=new dn({color:14276817,metalness:.38,roughness:.23}),c=new dn({roughness:.73,side:hn});function l(I,U,k,z,O,Q,Z){let fe=new Vt(k,z);return fe.name=U,fe.castShadow=fe.receiveShadow=!0,fe.position.set(O,Q,Z),I.add(fe),fe}function u(I,U,k,z,O,Q,Z,fe,be){return l(I,U,new Pr(k,z,O,2,Math.min(.01,O*.41,k*.41,z*.41)),Q,Z,fe,be)}for(let I of[-1,1])u(s,"\u0420\u0435\u0437\u0438\u043D\u043A\u0430",.097,2.911,.013,o,.706,0,.09+I*.124),u(s,"\u0420\u0435\u0437\u0438\u043D\u043A\u0430",.096,.013,.253,o,.706,I*1.451,.09);let h=new us([[-.054,-.31,.014],[-.054,-.035,.014],[-.046,.012,.014],[.017,.035,.01],[.055,.006,.003],[.055,-.29,.002],[.038,-.32,.006],[0,-.331,.009],[-.02,-.31,.014],[-.02,-.045,.019],[-.004,-.027,.023],[.021,-.043,.023],[.021,-.237,.023]].map(I=>new N(...I))),f=l(i,"\u0421\u043A\u0440\u0435\u043F\u043A\u0430",new io(h,124,.009,9,!1),a,-.45,1.428,.202);f.rotation.z=.14;let d=new dn({roughness:.43,alphaTest:.32}),g=l(i,"\u041D\u0430\u043A\u043B\u0435\u0439\u043A\u0430",new Tu(.253,72),d,-.514,-.86,.203);g.rotation.z=-.194;let x=l(i,"\u041F\u0435\u0447\u0430\u0442\u044C \u043D\u0430 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0435",new bn(.58,.58),new dn({roughness:.43,alphaTest:.24}),-.514,-.86,.203);x.rotation.z=-.194;let m=new ku({color:15333887,roughness:.19,transparent:!0,opacity:.22,clearcoat:1,depthWrite:!1,side:hn});m.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 glint=reflect(-normalize(vViewPosition),normal);
   float strip=pow(max(0.,cos(glint.x*3.1+glint.y*1.88+1.2)),17.);
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.1);
   outgoingLight+=strip*.48+rim*.36;
   diffuseColor.a=min(.77,.057+rim*.53+strip*.22);
   #include <opaque_fragment>
  `)};let p=u(i,"\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F \u043E\u0431\u043B\u043E\u0436\u043A\u0430",2.128,2.901,.225,m,-.012,0,.09);p.castShadow=!1,p.renderOrder=10;let _=new Ko;_.moveTo(-1.1,-1.49),_.lineTo(1.09,-1.49),_.lineTo(1.09,-.294),_.bezierCurveTo(.8,-.25,.8,.25,1.09,.294),_.lineTo(1.09,1.49),_.lineTo(-1.1,1.49),_.closePath();let v=new ka(_,{depth:.021,bevelSegments:2,steps:1,bevelSize:.003,bevelThickness:.004}),y=v.attributes.uv;for(let I=0;I<y.count;I++)y.setXY(I,y.getX(I)/2.19+.5,y.getY(I)/2.98+.5);let M=l(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043B\u0438\u0446\u043E",v,c.clone(),0,0,.26);l(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",v,c,0,0,-.085);for(let I of[-1,1])u(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u0442\u043E\u0440\u0435\u0446",2.2,.027,.342,c,-.006,I*1.482,.099);u(r,"\u0424\u0443\u0442\u043B\u044F\u0440 \xB7 \u043A\u043E\u0440\u0435\u0448\u043E\u043A",.029,2.963,.342,c,-1.095,0,.098);let T=f.clone();e.add(T),T.name="\u0421\u043A\u0440\u0435\u043F\u043A\u0430 \xB7 \u043B\u0438\u0441\u0442",T.userData.board=1;let S=(I,U,k)=>{I.material.color.set(U?16777215:k),I.material.map!==U&&(I.material.map=U||null,I.material.needsUpdate=!0)},E=0,w=0,b;function C(){r.position.set(-2.44*E,.14*E,.115*Math.sin(Math.PI*E)),r.rotation.z=.052*E}return{assign(I){let U=I.build;s.visible=U.elastic,o.color.set(U.accent),f.visible=T.visible=U.clip,p.visible=U.plastic;let k=t(I.media.sticker);if(g.visible=U.seal&&!k,x.visible=U.seal&&!!k,d.color.set(U.accent),S(x,k,U.accent),k){let O=k.image.width/k.image.height;x.scale.set(Math.min(1,O),Math.min(1,1/O),1)}let z=I.media.jacket?.203:.18;g.position.z=x.position.z=z+.003,f.position.z=z,r.visible=U.box,c.color.set(U.boxColor),S(M,t(I.media.caseArt),U.boxColor),b!==U.slide&&(b=U.slide,w=E=b/100),C()},update(I){if(!T.visible)return;let U=I.geometry.attributes.position,k=U.count-1;T.position.set(U.getX(k)-.31,U.getY(k)+.012,U.getZ(k)+.006)},get open(){return w>.5},get extension(){return r.visible?E:0},toggle(){return w=w>.5?0:1,w},step(I){return E===w?!1:(E=Math.abs(E-w)<.002?w:w+(E-w)*Math.exp(-I*.006),C(),!0)}}}function d0(n,e,t){let i=new Map;for(let s of n.leaves)for(let r of jp(e,s.page,t))i.set(r,s);return i}function ip(n,e,t,i){if(!e||e.shape==="none"&&e.width===100&&e.height===100)return n;let{width:s,height:r}=n,o=document.createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d"),c=Math.min(e.width,e.height),l=s*c/e.width,u=r*c/e.height;if((l<s||u<r)&&(a.fillStyle="#fff",a.fillRect(0,0,s,r)),a.drawImage(n,t?s-l:0,(r-u)*.5,l,u),e.shape==="none")return o;let h=s*(t?1-e.x/100:e.x/100),f=r*e.y/100,d=s*e.width/100,g=r*e.height/100,x=Math.max(1,Math.min(d,g)*e.size/200),m=x*s/d,p=x*r/g;if(e.shape==="svg"){if(i){let v=Math.max(i.width,i.height),y=m*2*i.width/v,M=p*2*i.height/v;a.save(),a.translate(h,f),t&&a.scale(-1,1),a.globalCompositeOperation="destination-out",a.drawImage(i,-y/2,-M/2,y,M),a.restore()}return o}let _=(v,y)=>{a.beginPath();let M=m+v,T=p+v;if(e.shape==="circle"||e.shape==="oval")a.ellipse(h,f,M,e.shape==="circle"?T:T*1.48,0,0,Math.PI*2);else{let S=e.shape==="slot"?T*.22:T;a.roundRect(h-M,f-S,M*2,S*2,Math.min(S,M*.06))}a.globalCompositeOperation=y?"destination-out":"source-over",a.fillStyle=y?"black":"rgba(57,41,20,.32)",a.fill()};return _(Math.max(1,s*.0018),!1),_(0,!0),o}function P_(n,e,t,i,s){let r=new _n;e.add(r);let o=new Map,a=new Map,c,l,u=Promise.resolve(),h=0,f=0,d=new no(new Uint8Array([255,255,255,255]),1,1);d.needsUpdate=!0;function g(H,F,V){let $=new Vt(F,new dn({roughness:.72,side:hn,...V}));return $.castShadow=$.receiveShadow=!0,$.visible=!1,H.add($),$}function x(H,F,V,$,ce,ge,Ue=0){let Qe=g(H,new bn(F,V),{});return Qe.position.set($,ce,ge),Qe.rotation.y=Ue,Qe}let m=x(r,1.976,2.844,.031,0,-.0017,Math.PI),p=n.children.find(H=>H.name==="\u0424\u043E\u0440\u0437\u0430\u0446"&&H.userData.board===1),_=x(p||n,1.898,2.838,1.061,0,-.002,Math.PI),v=x(r,.163,2.835,-1.03,0,.088,-Math.PI/2),y=new _n;r.add(y);let M=x(y,2.113,2.886,-.013,0,.195),T=x(y,2.113,2.886,-.013,0,-.014,Math.PI),S=g(y,new Ci(.012,2.886,.216),{color:15131095});S.position.set(-1.073,0,.091);let E=g(y,new Ci(.26,2.878,.005),{color:16051938});E.position.set(.916,0,.182);let w=g(y,new Ci(.012,2.882,.021),{color:16051938});w.position.set(1.043,0,.187);let b=g(n,new bn(1,1,6,80),{roughness:.41}),C=g(r,new bn(1,1,6,28),{roughness:.41}),I=[-1,1].map(H=>({side:H,sheet:n.children.find(F=>F.name===(H<0?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430")),obj:g(n,new bn(1,1,40,36),{}),amount:0,goal:0}));function U(H,F){H.visible=!!F,H.material.map!==F&&(H.material.map=F||null,H.material.needsUpdate=!0)}let k={side:1,sheet:n.children.find(H=>H.name==="\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435"),obj:g(n,new bn(1,1,40,36),{}),amount:0,goal:0};for(let H of I)H.obj.userData.board=H.side;let z=H=>o.get(H)?.texture,O=I_(r,n,z);function Q(){O.assign(c.design);let H=c.design.media;U(m,z(H.back)),U(_,z(H.back)),U(v,z(H.spine));let F=!!z(H.jacket);U(M,z(H.jacket)),U(T,z(H.back)||z(H.jacket)),y.visible=F&&h<.997,S.visible=E.visible=w.visible=F,v.position.x={case5:-1.049,case8:-1.045,case9:-1.01,otabind:-1.089,swiss:-1.053,open:-1.012}[c.bindingType]||-1.026,v.scale.x=c.bindingType==="case9"?.74:1,t()}function Z(H){if(o.has(H))return o.get(H).promise;let F={};o.set(H,F);let V=new Image;return V.src=i(H),F.promise=V.decode().then(()=>{if(o.get(H)!==F)return;let $=Math.min(1,2304/Math.max(V.naturalWidth,V.naturalHeight)),ce=document.createElement("canvas");ce.width=Math.max(1,Math.round(V.naturalWidth*$)),ce.height=Math.max(1,Math.round(V.naturalHeight*$));let ge=ce.getContext("2d");H!==c.design.media.sticker&&!c.design.leaves.some(Qe=>Qe.stencil===H)&&(ge.fillStyle="#fff",ge.fillRect(0,0,ce.width,ce.height)),ge.drawImage(V,0,0,ce.width,ce.height);let Ue=F.texture=new Us(ce);Ue.colorSpace=Un,Ue.anisotropy=4,Q()}).catch(()=>{o.get(H)===F&&s("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F.")}),F.promise}function fe(H){let F=H.design;c?.design.media.jacket!==F.media.jacket&&(f=h=0),c=H;let V=new Set(Object.keys(F.media).filter($=>$!=="music").map($=>F.media[$]).filter(Boolean));for(let $ of F.leaves)$.wing&&$.art&&V.add($.art),$.stencil&&V.add($.stencil);for(let[$,ce]of o)V.has($)||(ce.texture?.dispose(),o.delete($));u=Promise.all([...V].map(Z)),b.material.color.set(F.ribbonColor),C.material.color.copy(b.material.color),Q()}function be(H){let F=H.sheet.geometry.attributes,V=1;for(;V<F.uv.count&&F.uv.getY(V)===F.uv.getY(0);)V++;return{pos:F.position,w:V,h:F.uv.count/V-1}}function ie(H,F){let{side:V,obj:$}=H,ce=H.leaf,ge=H===k;if($.visible=!!ce?.wing&&(!ge||F.turning),!$.visible)return;U($,z(ce.art)||d),$.material.color.set(ce.art?16777215:16118505);let Ue=$.geometry.attributes.position,Qe=$.geometry.attributes.uv,{pos:L,w:_e,h:we}=be(H),ve=(1-H.amount)*Math.PI,Me=ce.wing*.0196*ce.width/100;for(let xe=0;xe<Ue.count;xe++){let Ee=Qe.getY(xe)*we,Ne=Math.floor(Ee),xt=Ee-Ne,mt=(Ne+1)*_e-1,P=Math.min(L.count-1,mt+_e),R=V===1?Qe.getX(xe):1-Qe.getX(xe),j=L.getX(mt)*(1-xt)+L.getX(P)*xt,re=L.getZ(mt)*(1-xt)+L.getZ(P)*xt,Ae=L.getY(mt)*(1-xt)+L.getY(P)*xt,le=Math.atan2(L.getZ(mt)-L.getZ(mt-1),V*(L.getX(mt)-L.getX(mt-1))),st=ve+le,Xe=.006+.017*Math.sin(R*Math.PI)*Math.sin(ve),ht=Me*R,nt=j+V*(ht*Math.cos(st)-Xe*Math.sin(le)),Le=re+ht*Math.sin(st)+Xe*Math.cos(le);if(ce.fold==="poster"){let We=Me*.72;nt=j,Le=re+.011;for(let ot=0;ot<4;ot++){let it=Math.min(1,Math.max(0,4*R-ot))*We,Je=Math.max(0,Math.min(1,H.amount*1.48-.16*ot)),gt=le+(ot%2===0?Math.PI-.016:.014)*(1-Je);nt+=V*it*Math.cos(gt),Le+=it*Math.sin(gt)}}else if(ce.fold==="photo"||ce.fold==="card"){let We=H.amount,ot=Math.sin(Math.PI*We),it=Me*(ce.fold==="photo"?.8:.91),Je=it*(ce.fold==="photo"?1.14:.614),gt=V*(.14+.52*We+.24*ot),q=(Qe.getX(xe)-.5)*it,Ie=(Qe.getY(xe)-.5)*Je;nt=V*(.84+We*1.57)+q*Math.cos(gt)-Ie*Math.sin(gt),Ae=.33-1.64*We+q*Math.sin(gt)+Ie*Math.cos(gt),Le=(.046+Math.max(.16,re))*(1-We)+.021+ot*(.49+q*.17+Ie*.21)}else if(ce.fold==="concertina"){let We=Me/1.6,ot=(1-H.amount)*Math.PI*.975+.025;nt=j,Le=re+.007;for(let it=0;it<3;it++){let Je=Math.min(1,Math.max(0,3*R-it))*We,gt=le+(it%2===0?ot:.015);nt+=V*Je*Math.cos(gt),Le+=Je*Math.sin(gt)}}else if(ce.fold==="pocket"){let We=Math.abs(R-.5)*2,ot=Math.max(0,(Ee/we-.58)/.42),it=(.58+.29*We)*Math.min(1,Ee/we/.58),Je=ot*(.36-.29*We);Ae=L.getY(0)+(L.getY(we*_e)-L.getY(0))*(it+Je*(1-2*H.amount)),nt=j-V*ht*Math.cos(le),Le=re-V*(j-nt)*Math.sin(le)+.035+.05*Math.sin(R*Math.PI)+Je*.9*Math.sin(H.amount*Math.PI)+.02*ot}else if(H.amount<.5){let We=(_e-1)*R*ce.wing/100,ot=mt-Math.floor(We),it=We%1,Je=Math.min(L.count-1,ot+_e),gt=Ve=>(Ve(ot)*(1-it)+Ve(ot-1)*it)*(1-xt)+(Ve(Je)*(1-it)+Ve(Je-1)*it)*xt,q=(1-2*H.amount)**3,Ie=Math.atan2(L.getZ(ot)-L.getZ(ot-1),V*(L.getX(ot)-L.getX(ot-1)));nt+=(gt(Ve=>L.getX(Ve))-V*Xe*Math.sin(Ie)-nt)*q,Le+=(gt(Ve=>L.getZ(Ve))+Xe*Math.cos(Ie)-Le)*q}Ue.setXYZ(xe,nt,Ae,Le)}Ue.needsUpdate=!0,$.geometry.computeVertexNormals(),$.geometry.boundingSphere=null}function de(H,F,V){let $=H.geometry.attributes.position,ce=H.geometry.attributes.uv,ge=c.design.ribbon,Ue=V.ribbonHere;if(H.visible=!!ge,!H.visible)return;let Qe=V.ribbonSide??(ge<V.page?-1:1);H.userData.board=Qe;let{pos:L,w:_e,h:we}=be(I[Qe===1?1:0]);for(let ve=0;ve<$.count;ve++){let Me=ce.getX(ve)-.5,xe=1-ce.getY(ve),Ne=1-(.11+.89*(F?0:V.ribbonExposure??(Ue?1:0)))*(1-xe),xt=1.392-Ne*3.1+(xe>.98?Me*.04:0),mt=.145+.326*Ne+.066*Math.sin(5.1*Ne),P=Math.round(Math.max(0,Math.min(1,.5+xt/2.8))*we)*_e+Math.round(mt/1.98*(_e-1)),R=xt<-1.4?Math.max(.007,.04-(Math.abs(xt)-1.4)*.13):Ue||V.ribbonExposure>0?L.getZ(P)+.011:.041;$.setXYZ(ve,(F?-.956+mt:Qe*mt)+Me*.063,xt,(F?.105:R)+.002*Math.cos(Me*6)+.012*Math.sin(21*Ne)*Math.max(0,Ne-.9)*4)}$.needsUpdate=!0,H.geometry.computeVertexNormals(),H.geometry.boundingSphere=null}function ee(H){l=H,O.update(I[1].sheet);for(let F of I){let V=F.side<0?H.leftLeaf:H.rightLeaf,$=V?.page;F.leaf?.page!==$&&(F.amount=a.get($)??0),F.leaf=V,F.goal=a.get($)??0,ie(F,H)}k.leaf=H.turnLeaf,k.amount=a.get(k.leaf?.page)??0,ie(k,H),de(b,!1,H),de(C,!0,H)}function ae(H){let F=O.step(H),V=($,ce)=>$===ce||(F=!0,Math.abs($-ce)<.002)?ce:$+(ce-$)*(1-Math.exp(-H*.007));if(h=V(h,f),y.position.set(2.46*h,0,.22*Math.sin(Math.PI*h)),y.rotation.z=.09*Math.sin(Math.PI*h),y.visible=!!M.material.map&&h<.997,l)for(let $ of I)$.amount!==$.goal&&($.amount=V($.amount,$.goal),ie($,l));return F}return{finish:fe,update:ee,step:ae,get ready(){return u},file:z,art:H=>z(c?.design.media[H]),get front(){return z(c.design.media.front)},get mask(){return z(c.design.media.mask)},get caseOpen(){return O.open},get caseExtension(){return O.extension},toggleCase(){let H=O.toggle();return t(),H},get center(){return I.reduce((H,F)=>H+F.side*F.amount*(F.leaf?.wing||0)*.0098*(F.leaf?.fold==="poster"?2.88:F.leaf?.fold==="concertina"?1.87:["card","photo"].includes(F.leaf?.fold)?.53:1),0)},get extension(){return Math.max(0,...[...I,k].map(H=>H.amount*(H.leaf?.wing||0)/100*(H.leaf?.fold==="poster"?3.26:H.leaf?.fold==="concertina"?1.9:1)))},get unwrapped(){return!!f},toggleJacket(){return f=1-f,t(),f},wing(H){let F=I.find(V=>V.leaf?.page===H);F&&(F.goal=1-F.goal,a.set(H,F.goal),t())}}}var{PI:rh,cos:aC,sin:cC}=Math;function L_(n,{add:e,box:t,tube:i,trim:s}){let r=(o,a,c,l,u,h,f)=>{let d=new Fa(h,h,f,32);d.rotateX(rh/2),d.translate(c,l,u),e(o,a,d)};if(n==="wire"||n==="coil"){let o=n==="coil",a=Math.max(5,Math.min(40,Math.round((o?26:19)*Math.sqrt(s.y/s.x)))),c=2.67/a,l=o?"enamel":"wire";for(let u of[!0,!1]){let h=u?"shut":"open",f=u?-.993:0,d=u?.088:.126,g=u?.119:.139,x=u?.132:.119,m=(_,v)=>[f+g*aC(_),v,d+x*cC(_)],p=(_,v,y,M=0,T=34)=>Array.from({length:T+1},(S,E)=>m(_+(v-_)*E/T,y+M*E/T));for(let _=0;_<a;_++){let v=-1.335+(_+.5)*c,y=o?[0]:[-.021,.021];for(let T of y){let S=v+T,E=u?.73:.19,w=o?p(E-rh,E+rh,S-c/2,c):p(E,E+rh*1.89,S);if(i(h,l,w,o?.0095:.0068,44),!o&&T<0){let b=E+rh*1.89;i(h,l,[m(b,S),m(b+.06,S+.012),m(b+.06,S+.03),m(b,S+.042)],.0068,12)}}let M=u?[-.903]:[-.134,.134];for(let T of M){let S=u?.175:.161;o?r(h,"hole",T,v,S,.017,.002):t(h,"hole",T,v,S,.034,.073,.0019,9e-4)}}}}else if(n==="screws"){t("shut","linen",-.918,0,.18,.171,2.85,.012,.004),t("shut","linen",-.918,0,.006,.171,2.85,.012,.004),t("shut","score",-.821,0,.177,.008,2.843,.006);for(let o of[-1.184,0,1.184])for(let a of[!0,!1]){let c=a?"shut":"open",l=a?.184:.161,u=a?-.919:0;r(c,"brass",u,o,l/2,.021,l),r(c,"hole",u,o,l+.001,.05,.004),r(c,"brass",u,o,l+.004,.046,.006),r(c,"gold",u,o,l+.009,.039,.005),r(c,"brass",u,o,l+.013,.033,.005);let h=new Ci(.046,.005,.002);h.rotateZ(o*.78+.23),h.translate(u,o,l+.016),e(c,"hole",h)}}else if(n==="japanese"){for(let a of[-1.284,-.428,.428,1.284])r("shut","hole",-.859,a,.176,.017,.002),i("shut","thread",[[-.859,a,.159],[-.859-.01,a,.187],[-.989,a,.185],[-1.011,a,.169],[-1.013,a,.01],[-.99,a,-.003],[-.859,a,-.004],[-.859,a,.018]],.0095,64),i("open","thread",[[-.131,a,.146],[-.122,a,.17],[0,a,.169],[.122,a,.17],[.131,a,.146]],.008,28);for(let a of[-.006,.187])i("shut","thread",[[-.859,-1.286,a],[-.859,-.428,a],[-.859,.428,a],[-.859,1.286,a]],.009,35);for(let a of[-.128,.128])i("open","thread",[[a,-1.284,.166],[a,0,.168],[a,1.284,.166]],.008);for(let a of[-1,1])i("shut","thread",[[-.859,a*1.284,.175],[-.859,a*1.303,.187],[-.859,a*1.425,.186],[-.859,a*1.442,.159],[-.859,a*1.442,.024],[-.859,a*1.425,-.005],[-.859,a*1.284,-.006]],.009,50)}else if(n==="coptic")for(let o of[-1.25,-.84,-.34,.34,.84,1.25]){for(let a=0;a<8;a++){let c=.032+a*.01435;for(let l of[-1,1])i("shut",l===1?"thread":"ply",[[-.991,o,c],[-1.002,o+l*.019,c+.003],[-1.006,o+l*.02,c+.01],[-1.002,o,c+.017]],.0048,16),i("open","thread",[new N((a-4)*.027,o,.028).toArray(),[(a-3.5)*.027,o+l*.016,.013],[(a-3)*.027,o,.026]],.004,10)}for(let a of[-1,1]){let c=.087+a*.088;i("shut","thread",[[-.915,o,c-a*.016],[-.919,o,c+a*.007],[-.962,o,c+a*.004],[-1.005,o,c-a*.024],[-1.001,o,c-a*.036]],.0062,26)}}}function D_(n,e,t,i={x:1,y:1}){let s="",r=[],o=[],a=[...n.children,...e.children],c=a.filter(f=>f.name==="\u041F\u0435\u0447\u0430\u0442\u044C").map(f=>[f.geometry.attributes.uv,f.geometry.attributes.uv.array.slice()]),l=["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438","\u041F\u0440\u043E\u043A\u043E\u043B\u044B"];function u(){for(let f of r)f.removeFromParent(),f.geometry.dispose(),f.material.dispose();r=[],o=[]}function h(f){u();let d=f==="open",g=["case5","case9","case8"].includes(f);for(let ee of a)l.includes(ee.name)&&(ee.visible=d),["\u041D\u0438\u0442\u044C","\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438"].includes(ee.name)&&o.push([ee.material,"thread",1]),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(ee.name)&&ee.parent===e&&(ee.visible=d||["otabind","swiss","coptic","japanese","screws","wire","coil"].includes(f)),["\u0421\u0433\u0438\u0431\u044B","\u041A\u0440\u0430\u0439"].includes(ee.name)&&ee.parent===n&&(ee.visible=!["knot","staples","singer","wire","coil"].includes(f));let x={case5:.219,case8:.062,case9:.024,otabind:.086,screws:.153,japanese:.153,wire:.105,coil:.104,coptic:.065,swiss:.112}[f]??.022,m=d?0:(x+.001)/1.979;for(let[ee,ae]of c){for(let H=0;H<ee.count;H++)ee.setXY(H,(ae[2*H]-m)/(1-m),.5+(ae[2*H+1]-.5)/(1-m));ee.needsUpdate=!0}if(d)return;let p=new Map;function _(ee,ae,H){if(H.index){let V=H.toNonIndexed();H.dispose(),H=V}let F=ee+"/"+ae;p.has(F)||p.set(F,{where:ee,kind:ae,list:[]}),p.get(F).list.push(H)}function v(ee,ae,H,F,V,$,ce,ge,Ue=.0018){let Qe=new Pr($,ce,ge,3,Math.min($/2,ce/2,ge/2,Ue));Qe.translate(H,F,V),_(ee,ae,Qe)}function y(ee,ae,H,F,V,$,ce,ge,Ue){v("shut",ae,H,F,V,$,ce,ge,Ue),v(ee?"front":"back",ae,(ee?-1:1)*(H+1.0695),F,ee?.1746-V:V,$,ce,ge,Ue)}function M(ee,ae,H,F,V=28){let $=new us(H.map(([ce,ge,Ue])=>new N(ce,ge,Ue)));_(ee,ae,new io($,V,F,12,!1))}let T=["singer","staples","knot"].includes(f),S=f==="otabind",E=f==="flap",w=f==="wire",b=f==="coil",C=w||b,I=f==="screws",U=f==="japanese",k=f==="coptic",z=f==="swiss",O=g&&f!=="case8"||z?"linen":"paper",Q=g?2.858:2.847,Z=S?-1.078:z?-1.045:f==="case5"?-1.037:f==="case8"?-1.024:f==="case9"?-.999:T?-1.018:-1.002,fe=f==="case8"?.039:g?.018:.009,be=f==="case9"?"ivory":O;function ie(ee,ae,H){let F=new Ko(ee.map(([$,ce])=>new qe($,ce))),V=new ka(F,{steps:1,depth:H,bevelEnabled:!1});V.rotateX(Math.PI/2),V.translate(0,H/2,0),_("shut",ae,V)}if(T||S||f==="case5"||z){let ae=[],H=T?.037:z?.005:S?.045:.032,F=T?.087:S?.084:.086;for(let $=0;$<=36;$++){let ce=$/36*Math.PI;ae.push([Z-fe*.5+H*(1-Math.sin(ce)),.0875-F*Math.cos(ce)])}let V=ae.map(([$,ce])=>[$+fe*.73,.0875+(ce-.0875)*(1-fe*4)]);ie([[-.941,.0875-F],...ae,[-.941,.0875+F],[-.941,V.at(-1)[1]],...V.reverse(),[-.941,V.at(-1)[1]]],O,Q)}else!C&&!I&&!k&&!U&&v("shut",O,Z,0,.0875,fe,f==="case9"?2.805:Q,f==="case9"?.126:.171,.008);!C&&!I&&!k&&!U&&v("open",O,z?.04:0,0,.008,S?.36:z?.39:.24,Q,.013,.005);for(let ee of[!0,!1]){let ae=ee?.164:.011,H=f==="case8"?-.959:-.948;!T&&!S&&!z&&!C&&!I&&!k&&!U&&f!=="case5"&&v("shut",O,(Z+H)/2,0,f==="case9"?ee?.147:.028:ae,H-Z+.008,Q,f==="case9"?.006:.019,.005);let F=ee?.1757:4e-4;if(x>.001&&(y(ee,be,-.962+x/2,0,F,x,Q,.0036,.0014),!T&&!C&&y(ee,"score",-.963+x,0,F,.0036,Q-.004,.0039,.0015)),f==="glue"||S){let V=S?[-.917,-.879]:[-.9];for(let $ of V)y(ee,"score",$,0,F,.0036,Q-.004,.0028,.001),y(ee,"ivory",$+.0029,0,F,.0013,Q-.004,.0022,5e-4)}if(f==="case9"||f==="case8"||f==="case5"){let V=f==="case8"?"lining":f==="case5"?"linen":"ivory";for(let $ of[-1,1])y(ee,V,.031,$*1.426,ae,1.987,.009,.023,.003),f==="case8"&&y(ee,"paper",.031,$*1.43,F,1.99,.016,.009,.003);y(ee,V,1.021,0,ae,.009,2.851,.023,.003),f==="case8"&&(y(ee,"paper",-.951,0,ae,.02,2.861,.033,.005),v("shut","score",-.978,0,ae,.011,2.845,.023,.004)),f==="case9"&&y(ee,"ivory",-.964,0,ae,.017,2.855,.029,.003)}}if(z&&(v("shut","linen",-.98,0,.059,.046,2.798,.068,.008),v("open","linen",.066,0,.029,.104,2.8,.018),v("open","linen",-.17,0,.033,.118,2.844,.004),v("open","score",-.227,0,.034,.004,2.842,.004)),(C||I||U||k)&&L_(f,{add:_,box:v,tube:M,trim:i}),S){for(let ee=0;ee<8;ee++){let ae=.038+ee*.01435;M("shut","ivory",[[-.986,-1.401,ae-.006],[-.999,-1.401,ae],[-.986,-1.401,ae+.006]],.00145,12),M("shut","ivory",[[-.986,1.401,ae-.006],[-.999,1.401,ae],[-.986,1.401,ae+.006]],.00145,12)}for(let ee of[-1,1])v("open","ivory",ee*.129,0,.016,.034,2.808,.009)}if(f==="case5"){for(let ee of[-1,1]){v("shut","ivory",-.991,ee*1.405,.088,.018,.012,.114);for(let ae=0;ae<16;ae++){let H=.034+ae*.0071;M("shut",ae%2?"gold":"linen",[[-.99,ee*1.397,H],[-.997,ee*1.413,H+.002],[-.984,ee*1.407,H+.003]],.0033,10)}}for(let ee=0;ee<3;ee++){let ae=["ruby","gold","blue"][ee],H=.055+ee*.032,F=(V,$,ce,ge)=>{let Ue=new bn(.056,.22,6,24),Qe=Ue.attributes.position;for(let L=0;L<Qe.count;L++){let _e=Qe.getX(L),we=Qe.getY(L)/.22+.5;Qe.setXYZ(L,$+_e+(.018+ee*.059)*we*we,ce+(.222+ee*.033)*we+_e*.36*we,ge+.021*Math.sin(we*5+ee*.6)+.002*Math.cos(_e*115))}Ue.computeVertexNormals(),_(V,ae,Ue)};F("shut",-.915,1.377,H),F("open",.118+ee*.039,1.373,.047+ee*.008)}}if(E){for(let ee of[-1,1])M("shut","ivory",[[.275,ee*1.424,.033],[.91,ee*1.424,.033],[1.028,ee*1.424,.029],[1.026,ee*1.424,.009],[.956,ee*1.424,.006]],.0028,46);y(!0,"paper",1.022,0,.158,.016,2.844,.033,.005),y(!0,"paper",.692,0,.144,.664,2.839,.005),y(!0,"score",.36,0,.144,.004,2.839,.005),y(!1,"paper",1.022,0,.018,.012,2.844,.034,.005),y(!1,"paper",.658,0,.0305,.728,2.839,.005),y(!1,"score",.294,0,.0305,.004,2.839,.005);for(let ee of[-1,1])y(!1,"ivory",.65,ee*1.421,.026,.732,.004,.004);for(let ee=0;ee<8;ee++)v("shut","thread",-.985,1.401,.037+ee*.01435,.019,.004,.003)}if(T){let ee=f==="staples",ae=f==="knot",H=ee?"wire":"thread";for(let F of[!0,!1]){let V=F?"shut":"open",$=(ge,Ue=0,Qe=0)=>F?[Z-fe/2-Ue,ge,.088+Qe]:[Qe,ge,.057+Ue],ce=ge=>{let Ue=new Fu(ae?.013:.0062,12,8);Ue.scale(...F?[.34,1,1]:[1,1,.34]),Ue.translate(...$(ge,8e-4)),_(V,"hole",Ue)};if(ee)for(let ge of[-.68,.68]){let Ue=ge-.077,Qe=ge+.077;if(ce(Ue),ce(Qe),F)M(V,H,[$(Ue,-.01),$(Ue,.003),$(Ue+.009,.005),$(Qe-.009,.005),$(Qe,.003),$(Qe,-.01)],.0037,36);else for(let L of[-1,1])M(V,H,[$(ge+L*.077,-.009),$(ge+L*.077,.004),$(ge+L*.064,.006),$(ge+L*.022,.003)],.0034,18)}else if(ae){let ge=(Ue,Qe)=>{let L=new us(Ue.map(ve=>new N(...$(...ve)))),_e=Math.max(24,Math.ceil(L.getLength()*222)),we=L.computeFrenetFrames(_e,!1);for(let ve=0;ve<3;ve++){let Me=[];for(let xe=0;xe<=_e;xe++){let Ee=xe*.89+ve*2*Math.PI/3;Me.push(L.getPointAt(xe/_e).addScaledVector(we.normals[xe],Qe*.49*Math.cos(Ee)).addScaledVector(we.binormals[xe],Qe*.49*Math.sin(Ee)).toArray())}M(V,ve===1?"ply":"thread",Me,Qe*.59,_e)}};for(let Ue of[-1.12,0,1.12])ce(Ue);for(let Ue of[-1,1])ge([[0,-.004],[Ue*.022,.01],[Ue*.53,.009],[Ue*1.102,.009],[Ue*1.12,-.004]],.0083),F&&(ge([[Ue*.005,.008],[Ue*.019,.021,.009],[Ue*.013,.043,.013],[-Ue*.013,.041,.002],[-Ue*.017,.026,-.003],[0,.018,.011]],.009),Ue<0?ge([[0,.024,.007],[-.038,.052,.02],[-.119,.081,.017],[-.206,.139,.009],[-.286,.161,.001]],.0082):ge([[0,.028,.012],[.035,.051,.035],[.099,.052,.085],[.143,.047,.13],[.198,.071,.15]],.0082))}else{for(let ge=0;ge<43;ge++){let Ue=-1.333+ge*.062,Qe=8e-4*Math.sin(ge*12.23);ce(Ue),M(V,H,[$(Ue,-.003,Qe),$(Ue+.006,.003,Qe),$(Ue+.031,.004,Qe),$(Ue+.056,.003,Qe),$(Ue+.062,-.003,Qe)],.003,16)}ce(1.333),F&&M(V,H,[$(1.333),$(1.384,.008),$(1.421,.012,.008),$(1.457,.028,.018)],.0024)}}}let de={brass:13408597,wire:14278625,hole:2496533,ivory:15656403,lining:2378159,ruby:11735090,blue:2243974,gold:15707431};for(let{where:ee,kind:ae,list:H}of p.values()){let F=th(H);H.forEach(Qe=>Qe.dispose());let V=ae==="wire"||ae==="brass",$=ae==="linen",ce=new dn({color:de[ae]??16777215,side:hn,roughness:V?.23:$?.86:["ruby","blue","gold"].includes(ae)?.34:.66,metalness:V?.57:0});Object.hasOwn(de,ae)||o.push([ce,["thread","ply"].includes(ae)?"thread":"binding",ae==="score"?.39:ae==="ply"?.7:1]);let ge=new Vt(F,ce);ee==="shut"&&T&&["thread","ply","wire","hole"].includes(ae)&&(ge.userData.atFold=!0),ge.name=$?"\u0422\u043A\u0430\u043D\u044C":"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 "+ae,ae==="enamel"&&(ce.roughness=.24,ce.metalness=.14),(ae==="thread"||ae==="ply"||ae==="wire")&&(ce.roughness=V?.18:.82),ge.castShadow=!0,ge.receiveShadow=!0,(ee==="shut"?e:ee==="open"?n:n.children.find(Qe=>Qe.userData.board===(ee==="front"?-1:1)&&Qe.name==="\u0424\u043E\u0440\u0437\u0430\u0446")).add(ge),r.push(ge),t(ge)}}return(f,d=1)=>{s!==f.bindingType&&(h(f.bindingType),s=f.bindingType);let g=Wr(f);for(let x of a)l.includes(x.name)&&(x.visible=g&&s==="open");for(let x of r)["\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 thread","\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442 \xB7 ply"].includes(x.name)&&(x.visible=g);for(let x of r)x.userData.atFold&&(x.scale.z=1/d,x.position.z=.088*(1-1/d));for(let[x,m,p]of o)x.color.set(f[m]).multiplyScalar(p)}}function U_(n){let e=n.bindings.filter(o=>!["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),t=n.closed.filter(o=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),i=t.find(o=>o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"),s=Math.min(...i.p.filter((o,a)=>a%3===0)),r=i.p[2]+7e-4;for(let o of t){let a=o.p[2]>.1,c=a?-1:1,l=o.p.map((u,h)=>h%3===0?c*(u-s+.111):h%3===2&&a?r-u:u);e.push({...o,p:l,side:c,print:o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"?o.p:null})}return e}function N_(n,e=!1){let i=e?2:4,s=n.N,r=n.M,o=s*2,a=r*i,c=n.right.p,l=new Float32Array((o+1)*(r+1)*3);function u(d,g,x,m,p,_){let v=d[g],y=d[g+x],M=m===0?2*v-y:d[g-x],T=m+2>p?2*y-v:d[g+x*2];return v+.5*_*(y-M+_*(2*M-5*v+4*y-T+_*(3*(v-y)+T-M)))}let h={p:new Float32Array((o+1)*(a+1)*3),i:[]},f={p:new Float32Array(h.p.length),i:[]};for(let[d,g]of[[h,c],[f,n.left.p]]){for(let x=0;x<=r;x++)for(let m=0;m<=o;m++){let p=Math.min(s-1,Math.floor(m/2));for(let _=0;_<3;_++)l[(x*(o+1)+m)*3+_]=u(g,(x*(s+1)+p)*3+_,3,p,s,m/2-p)}for(let x=0;x<=a;x++){let m=Math.min(r-1,Math.floor(x/i));for(let p=0;p<=o;p++){let _=x*(o+1)+p;for(let v=0;v<3;v++)d.p[3*_+v]=u(l,(m*(o+1)+p)*3+v,(o+1)*3,m,r,x/i-m);if(p<o&&x<a){let v=_+o+1;d===h?d.i.push(_,_+1,v+1,_,v+1,v):d.i.push(_,v+1,_+1,_,v,v+1)}}}}return{N:o,M:a,right:h,left:f,split:n.split,rx:2,ry:i}}var{PI:ii,sin:nn,cos:Pi,exp:Os,max:rc,min:vo,sqrt:z_}=Math,er=n=>rc(0,vo(1,+n||0)),sp=16776956;function lC(n,e,t){let i=new Uint8Array(4*n*e),s=51519526,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++)for(let c=0;c<n;c++){let l=(c+a*n)*4,u=t(c,a,r);i[l]=i[l+1]=i[l+2]=vo(255,rc(0,u)),i[l+3]=255}let o=new no(i,n,e,ns);return o.wrapS=o.wrapT=dr,o.generateMipmaps=!0,o.magFilter=Wi,o.minFilter=js,o.anisotropy=4,o.needsUpdate=!0,o}function na(n,e){let t=n.material,i=!!e?.userData.cut;!!t.alphaTest!==i&&(t.alphaTest=i?.012:0,t.needsUpdate=!0);let s=t.userData.paper&&e?.userData.transmission||0;t.userData.vellum&&(t.userData.vellum.value=s),t.transparent!==!!s&&(t.transparent=!!s,t.depthWrite=!s,t.needsUpdate=!0,n.renderOrder=s?8:0),n.material.userData.printLink=e||null,(e||null)!==t.map&&(!!e!=!!t.map&&(t.needsUpdate=!0),t.map=e||null)}function oh(n,e){let t=new An;return t.setAttribute("position",new tn(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function vl(n,e,t,i){let s=n.attributes.position.array,r=n.attributes.normal.array;for(let o=0;o<t;o++)for(let a=0;a<e;a++){let c=(o*e+a)*3,l=a?c-3:c,u=a===e-1?c:c+3,h=o?c-3*e:c,f=o===t-1?c:c+3*e,d=s[u]-s[l],g=s[u+1]-s[l+1],x=s[u+2]-s[l+2],m=s[f]-s[h],p=s[f+1]-s[h+1],_=s[f+2]-s[h+2],v=g*_-x*p,y=x*m-d*_,M=d*p-g*m,T=i/z_(rc(1e-22,v*v+y*y+M*M));r[c]=v*T,r[c+1]=y*T,r[c+2]=M*T}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0,n.boundingSphere=null}function sc(n,e,t,i,s=!0){let r=new Vt(t,i);return r.name=e,r.castShadow=s,r.receiveShadow=!0,n.add(r),r}var uC={\u041F\u043E\u043B\u043E\u0442\u043D\u043E:1320260,\u0424\u043E\u0440\u0437\u0430\u0446:15328208,\u0424\u0430\u043B\u044C\u0446:4798771,\u041A\u0430\u0440\u0442\u043E\u043D:11639936,\u0421\u0440\u0435\u0437:15262934,\u0421\u0433\u0438\u0431\u044B:15920092,\u041A\u0440\u0430\u0439:14011070,\u041F\u0440\u043E\u043A\u043E\u043B\u044B:4988948,\u041D\u0438\u0442\u044C:13444107,\u041F\u0435\u0447\u0430\u0442\u044C:16381422};function k_(n,e,t){let i=new Map,s=[];function r(u,h){let f=h+"-"+u;return i.has(f)||i.set(f,{key:u,side:h,p:[],i:[]}),i.get(f)}for(let u of e==="bindings"?U_(n):n[e]){let h=u.side||0,f=r(u.mat,h),d=f.p.length/3;u.print&&(f.print=u.print);for(let g of u.p)f.p.push(g);for(let g of u.i)f.i.push(g+d)}let o=r("\u041D\u0438\u0442\u044C",0),a=[],c=[];o.shading=[];for(let u of n.threadpaths[e]){let h=new us(u.pts.map(_=>new N(..._)),!1,"catmullrom",.5),f=h.getLength(),d=3,g=Math.max(10,Math.ceil(f/(e==="closed"?.00182:.00245))),x=h.computeFrenetFrames(g,!1),m=h.getSpacedPoints(g),p=e==="closed"?12:9;if(e==="closed"){f<.1&&c.push(m[0],m[g]);for(let _=2;_<g-1;_+=5){let v=m[_],y=nn(v.y*1317+v.z*728)*ii,M=x.normals[_],T=x.binormals[_],S=x.tangents[_],E=M.clone().multiplyScalar(Pi(y)).addScaledVector(T,nn(y)),w=v.clone().addScaledVector(E,u.r*.88),b=w.clone().addScaledVector(E,u.r*(.64+.31*nn(v.y*2574))),C=b.clone().lerp(w,.34).addScaledVector(S,.0013);b.addScaledVector(S,.0031+.0017*Pi(y)),a.push(...w.toArray(),...C.toArray(),...C.toArray(),...b.toArray())}}for(let _=0;_<d;_++){let v=o.p.length/3;for(let y=0;y<=g;y++){let M=y*f/g,T=M*ii*2/.0164+2*ii*_/d+.082*nn(M*136),S=u.r*(1+.036*nn(M*184)+.017*nn(M*563)),E=.962+.045*Pi(4.1*_+.7)+.026*nn(M*97+_),w=.47*S,b=.58*S,C=m[y],I=x.normals[y],U=x.binormals[y];for(let k=0;k<p;k++){let z=k*2*ii/p+T,O=w*Pi(T)+b*Pi(z),Q=w*nn(T)+b*nn(z);o.p.push(C.x+O*I.x+Q*U.x,C.y+O*I.y+Q*U.y,C.z+O*I.z+Q*U.z);let fe=(.76+.24*Pi(z-T))*E;if(o.shading.push(fe,fe*(1+.07*nn(_*2)),fe),y){let be=v+y*p+k,ie=v+y*p+(k+1)%p;o.i.push(be-p,ie-p,be,ie-p,ie,be)}}}}}if(a.length){let u=new An;u.setAttribute("position",new tn(a,3));let h=new wu(u,new sl({color:12530459,transparent:!0,opacity:.27,depthWrite:!1}));h.name="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438",t.add(h)}let l;for(let{side:u,key:h,p:f,i:d,shading:g,print:x}of i.values()){let m=new dn({color:uC[h]||sp,roughness:h==="\u041D\u0438\u0442\u044C"?.73:.87,side:hn});if(h==="\u0421\u0433\u0438\u0431\u044B"&&c.length)for(let v=0;v<f.length;v+=3){if(f[v]>-.99)continue;let y=16;for(let M of c){let T=(f[v+1]-M.y)*102,S=(f[v+2]-M.z)*131;y=vo(y,T*T+S*S)}f[v]+=.00106*Os(-y)*vo(1,(-.99-f[v])*170)}let p=oh(f,d);if(g&&(p.setAttribute("color",new tn(g,3)),m.vertexColors=!0),h==="\u041F\u0435\u0447\u0430\u0442\u044C"){let v=[],y=x||f;for(let M=0;M<y.length;M+=3)v.push((y[M]-.031)/1.979+.5,y[M+1]/2.846+.5);p.setAttribute("uv",new tn(v,2))}if(h==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"){let v=[];for(let y=0;y<f.length;y+=3)v.push((u||1)*f[y]*2.85+f[y+2],f[y+1]*2.85+f[y+2]);p.setAttribute("uv",new tn(v,2))}let _=sc(t,h,p,m,!0);_.userData.board=u,h==="\u041D\u0438\u0442\u044C"&&(_.userData.yarns=n.threadpaths[e]),h==="\u041F\u0435\u0447\u0430\u0442\u044C"&&(l=_),u&&s.push({obj:_,side:u})}return{boards:s,title:l}}function O_(n,e=63){let t=new _n;t.name="\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A";let{title:i}=k_({...n,closed:bx(n.closed,e)},"closed",t);return{group:t,cover:s=>s&&na(i,s),hit:s=>s.intersectObject(i,!1)[0]}}function B_(n,e=!1,t=63){let i=new _n;i.name="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0411\u043B\u043E\u043A";let{N:s,M:r,left:o,right:a,split:c,rx:l,ry:u}=N_(n,e),h=(r+1)*(s+1),{boards:f,title:d}=k_(n,"bindings",i),g=[-1,1].map(Y=>{let ue=new bn(1,1,12,1),ke=sc(i,"\u0428\u0430\u0440\u043D\u0438\u0440",ue,new dn({color:13220516,side:hn,roughness:.9}));return ke.userData.board=Y,()=>{let Pe=ue.attributes.position;for(let at=0;at<=12;at++){let Ke=at/12,Ze=xe.layFlat?.004*(1-Ke)+(.017*ae+.004*H)*Ke:.084*(1-Ke)+(.119*ae+.004*H)*Ke,rt=.046*(1-Ke)+(x+xt(Y)+.119*H-.004*ae)*Ke+.003*nn(Ke*ii);Pe.setXYZ(at,Y*Ze,1.398,rt),Pe.setXYZ(at+12+1,Y*Ze,-1.398,rt)}Pe.needsUpdate=!0,ue.computeVertexNormals(),ue.boundingSphere=null}}),x=n.base,m=n.pulp;function p(Y){return new dn({color:sp,roughness:.84,side:Y,shadowSide:hn,vertexColors:!0})}function _(Y,se,ue){let ke=Y<0?o:a,Pe=oh(ke.p,ke.i);Pe.attributes.position.setUsage(Xa);let at=new Float32Array(2*h),Ke=new Float32Array(2*h),Ze=new Float32Array(3*h);for(let G=0;G<h;G++){let oe=G%(s+1)/s,me=Math.floor(G/(s+1))/r;at[2*G]=Y<0?1-oe:oe,Ke[2*G]=1-at[2*G],at[2*G+1]=Ke[2*G+1]=me;let A=1-.32*Os(-60*oe)-.045*Os(-15*oe)-.018*Math.pow(oe,15);Ze[3*G]=Ze[3*G+1]=Ze[3*G+2]=A}Pe.setAttribute("color",new Yt(Ze,3)),Pe.setAttribute("uv",new Yt(at,2));let rt=sc(i,se,Pe,p(ys));rt.userData.grid=[s,r];let Fe={s:Y,geo:Pe,face:rt};if(rt.material.userData.paper=!0,rt.userData.board=Y,ue){let G=new An;G.setIndex(Pe.getIndex());for(let oe of["position","normal","color"])G.setAttribute(oe,Pe.attributes[oe]);G.setAttribute("uv",new Yt(Ke,2)),Fe.verso=sc(i,se+" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",G,p(di),!1),Fe.verso.userData.board=Y,Fe.verso.userData.grid=[s,r],rt.material.userData.back={value:null},Fe.verso.material.userData.back={value:null},Fe.verso.material.userData.paper=!0}return Fe}let v=_(-1,"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),y=_(1,"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),M=_(-1,"\u041B\u0435\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),T=_(1,"\u041F\u0440\u0430\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),S=_(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",!0),E=Array.from({length:3},(Y,se)=>_(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435 "+(se+2),!0));function w(Y,se,ue){na(Y.face,se),na(Y.verso,ue),Y.face.material.userData.back.value=ue||null,Y.verso.material.userData.back.value=se||null}let b;function C(Y){b||(b=new no(new Uint8Array([249,250,247,90]),1,1),b.colorSpace=Un);let se=Y.userData.transmission;return b.userData.transmission!==se&&(b.userData.transmission=se,b.image.data[3]=Math.round(255*(1-se)),b.needsUpdate=!0),b}let I=[v.face,y.face,v.verso,y.verso],U=[];for(let Y=0;Y<s;Y++)U.push(Y);for(let Y=0;Y<r;Y++)U.push(Y*(s+1)+s);for(let Y=s;Y>=0;Y--)U.push(r*(s+1)+Y);let k=U.length,z=U.filter(Y=>Y%(s+1)%l===0&&Math.floor(Y/(s+1))%u===0),O=z.length,Q=t*3,Z=lC(256,512,(Y,se,ue)=>{let ke=se>>3;return[187,215,237,245,249,241,231,199][se%8]+8*(ue()-.5)+5*nn(ke*2.455)+2*Pi(.5*Y+ke)});function fe(Y){let se=new Float32Array(3*O*(Q+1)),ue=new Float32Array(2*O*(Q+1)),ke=[],Pe=new Float32Array(se.length);for(let Ze=0;Ze<=Q;Ze++)for(let rt=0;rt<O;rt++){let Fe=Ze*O+rt;ue[2*Fe]=rt/(O-1)*7,ue[2*Fe+1]=Ze/(3*(t+1));let G=Math.floor(Ze/3),oe=[.64,1,.94][Ze%3]*(.977+.023*Pi(1.32*G))*(G%8===0&&Ze%3===0?.81:1);Pe[3*Fe]=oe,Pe[3*Fe+1]=oe*.996,Pe[3*Fe+2]=oe*.984,Ze<Q&&rt<O-1&&(Y>0?ke.push(Fe,Fe+1,Fe+1+O,Fe,Fe+1+O,Fe+O):ke.push(Fe,Fe+1+O,Fe+1,Fe,Fe+O,Fe+1+O))}let at=oh(se,ke);at.setAttribute("uv",new Yt(ue,2)),at.setAttribute("color",new Yt(Pe,3));let Ke=new dn({map:Z,color:16776696,roughness:.8,vertexColors:!0,side:hn});return sc(i,"\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",at,Ke).userData.board=Y,{g:at,s:Y}}let be=[fe(-1),fe(1)];function ie(Y){let se=[],ue=new Float32Array(k*6);for(let Ze=1;Ze<k;Ze++){let rt=Ze*2;se.push(rt-2,rt-1,rt,rt,rt-1,rt+1)}let ke=oh(ue,se),Pe=new dn({color:sp,roughness:.78,side:hn}),at=sc(i,"\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",ke,Pe,!1);at.userData.board=Y.s,at.userData.moving=Y===S||E.includes(Y);let Ke=Y.verso.geometry;Ke.setAttribute("position",Y.geo.attributes.position.clone().setUsage(Xa)),Y.rim=at,Y.thicken=()=>{let Ze=Y.geo.attributes.position.array,rt=Y.geo.attributes.normal.array,Fe=Ke.attributes.position.array,G=ke.attributes.position.array;for(let oe=0;oe<Ze.length;oe++)Fe[oe]=Ze[oe]-l0*(Y.gauge||xe.caliper||1)*rt[oe];for(let oe=0;oe<k;oe++){let me=3*U[oe];for(let A=0;A<3;A++)G[oe*6+A]=Ze[me+A],G[oe*6+3+A]=Fe[me+A]}ke.attributes.position.needsUpdate=Ke.attributes.position.needsUpdate=!0,ke.computeVertexNormals(),ke.boundingSphere=Ke.boundingSphere=null}}[v,y,S,...E].forEach(ie);let de,ee,ae,H,F,V=new Float32Array(h),$=new Float32Array(h),ce=new Float32Array(h),ge=new Float32Array(h),Ue=Jy(s,r,a.p),Qe=new Float32Array(h),L=new Float32Array(h),_e=be.flatMap(({s:Y})=>[0,.47].map(se=>{let ue=Y<0?o:a,ke=oh(ue.p,ue.i),Pe=new dn({color:se?sp:16382196,roughness:.82,side:hn}),at=sc(i,"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",ke,Pe);return at.userData.grid=[s,r],at.userData.board=Y,at.userData.wind=se?.69:.36,{g:ke,s:Y,lift:se,slip:at}}));function we(Y,se){if(!xe.corner)return;let ue=Qa*(se?.width||100)/100,ke=2.8*(se?.height||100)/100,Pe=xe.corner*.0032,at=Math.max(0,Math.floor(s*(1-Pe/ue)));for(let Ke=0;Ke<=r;Ke++){let Ze=Math.min(Ke,r-Ke)*ke/r;if(!(Ze>=Pe))for(let rt=s;rt>=at;rt--){let Fe=(s-rt)*ue/s,G=ep(Fe,Ze,Pe);if(!G)continue;let oe=(Ke*(s+1)+rt)*3,me=rt-(Pe-Fe)*G*s/ue,A=Math.floor(me),D=me-A,B=(Ke*(s+1)+A)*3;for(let J=0;J<3;J++)Y[oe+J]=Y[B+J]*(1-D)+Y[B+J+3]*D;Y[oe+1]+=(Ke<r*.5?1:-1)*(Pe-Ze)*G}}}function ve({g:Y,s:se,lift:ue,slip:ke}){let Pe=se>0?V:$,at=se>0?Qe:L,Ke=se<0?de:1-de,Ze=Yp(t,de);if(ke.visible=(se<0?Ze.left:Ze.right)>1&&F>0,!ke.visible)return;let rt=Y.attributes.position.array;for(let Fe=0;Fe<h;Fe++){let G=Fe%(s+1)/s,oe=(se>0?ce:ge)[Fe],me=a.p[Fe*3+1],A=at[Fe],D=A*(ue?.11:.23),B=D*G;rt[Fe*3]=se*(oe+B)*ae,rt[Fe*3+1]=me*(1+D*.33),rt[Fe*3+2]=Pe[Fe]+H*(oe+B)-.0036-(1-ue)*A}we(rt),vl(Y,s+1,r+1,se)}function Me(Y,se,ue){let ke=se/1.4,Pe=(1-ue*ke)*.5,at=2.3*ue+de*7,Ke=.014*Y**4*(.81+.19*nn(3*se+at))+(.031*Pe**5+.017*(1-Pe)**6)*Y**3+.006*ke**8*(1-Os(-4*Y)),Ze=vo(1,(ue>0?1-de:de)*18)*vo(1,F*3.9)*(1+.34*F);return Ke*Ze}let xe={pile:Xl(t),ridge:1,flexibility:1,open:0},Ee=!1,Ne=()=>x+Math.max(.004,m*xe.pile)+.004;function xt(Y){if(!xe.layFlat)return 0;let se=Y<0?de:1-de;return Ne()-x-rc(.004,m*se*xe.pile)}function mt(Y){if(!!Y.layFlat!=!!xe.layFlat)for(let se of[v,y,M,T,S,...E]){let ue=se.geo.attributes.color;for(let ke=0;ke<=s;ke++){let Pe=ke/s,at=1-.018*Math.pow(Pe,15)-(Y.layFlat?0:.32*Os(-60*Pe)+.045*Os(-15*Pe));for(let Ke=ke;Ke<h;Ke+=s+1)ue.setXYZ(Ke,at,at,at)}ue.needsUpdate=!0}xe=Y,Ee=!0}function P(){let Y=s+1;if(xe.layFlat){let se=Ne();for(let ue=0;ue<=s;ue++){let ke=ue/s,Pe=Qa*ke,at=F*.12*nn(ii*ke);for(let Ke=ue;Ke<h;Ke+=Y)ge[Ke]=ce[Ke]=Pe,$[Ke]=V[Ke]=se+at,L[Ke]=Qe[Ke]=0}return}for(let se=0;se<=s;se++){let ue=se/s,ke=(de-c)*m*(1-Os(-10*ue))*xe.pile,Pe=F*.115*nn(ii*ue)*(1.25-.65*ue),at=ae+(1-ae)*Os(-12*ue);for(let Ke=se;Ke<h;Ke+=Y){let Ze=a.p[Ke*3+1],rt=ii*de*10,G=(.65*F+.23*Math.abs(de-c))*ue*ue*Math.min(1,Xl(t))*(.012*nn(3.2*Ze+2*ue+rt)+.003*Pi(6*Ze-ue*3));Qe[Ke]=Me(ue,Ze,1),L[Ke]=Me(ue,Ze,-1);let oe=a.p[Ke*3+2]-x,me=o.p[Ke*3+2]-x,A=(xe.ridge-1)*(1-Os(-30*ue))*Os(-6*ue),D=(oe+(oe-m*(1-c))*A)*xe.pile,B=(me+(me-m*c)*A)*xe.pile,J=Math.min(.003,l0*(xe.caliper||1)*.5);V[Ke]=x+rc(J,(D-ke+Pe+G+Qe[Ke])*at),$[Ke]=x+rc(J,(B+ke+Pe-.86*G+L[Ke])*at)}}Ue(ce,V,ae,H),Ue(ge,$,ae,H)}function R({g:Y,s:se}){let ue=Y.attributes.position.array,ke=se<0?$:V,Pe=se<0?L:Qe,at=se<0?de:1-de,Ke=Yp(t,de),Ze=3*(se<0?Ke.left:Ke.right),rt=x+xt(se);if(Y.setDrawRange(0,6*(O-1)*Ze),!!Ze){for(let Fe=0;Fe<=Ze;Fe++){let G=Math.floor(Fe/3),oe=Fe%3,me=(G+[0,.19,.82][oe])/(Ze/3),A=me+.0017*nn(G*.785398)*nn(me*ii),D=(1-A)*(.004+.008*at),B=.0015*nn(G*.77)+64e-5*Pi(G*2.71)+.00125*nn(A*11)+29e-5*(G%8-3.5),J=Fe===Ze?0:oe===0?-49e-5:24e-5,W=(xe.layFlat?.014:.116)*(1-A),he=B*(1-A*A*A*A);for(let Re=0;Re<O;Re++){let Te=z[Re],Se=3*(Fe*O+Re),Ce=(se>0?ce:ge)[Te],je=a.p[Te*3+1],Be=Te%(s+1)/s,ze=A*Pe[Te]*.23,wt=W*Os(-8*Be)+Be*(D+he+J+ze);ue[Se]=se*(Ce+wt)*ae,ue[Se+1]=je*(1+ze*.33+.58*J+5e-4*(1-A)+.53*he+46e-5*nn(G*1.2+3*Ce)*(1-A));let kt=vo(.55*(ke[Te]-rt),.004*(1-Os(-4*Ce))+.014*Be**4);if(ue[Se+2]=rt+H*(Ce+wt)+A*(ke[Te]-rt-Pe[Te]-.0036*vo(1,Pe[Te]*1e3))+(A**5-A)*kt,xe.corner){let Pt=xe.corner*.0032,Lt=Qa*(1-Be),dt=1.4-Math.abs(je),Nt=ep(Lt,dt,Pt);ue[Se]-=se*ae*(Pt-Lt)*Nt,ue[Se+1]-=Math.sign(je)*(Pt-dt)*Nt,ue[Se+2]-=H*(Pt-Lt)*Nt}}}vl(Y,O,Ze+1,se)}}let j=new Float32Array(153),re=!1,Ae=0,le=1,st=.18;function Xe(Y){if(!n.elastic)return;let se=Math.acos(1-2*(re?1-Y:Y))*48/ii,ue=Math.min(47,Math.floor(se)),ke=se-ue,Pe=n.elastic[ue],at=n.elastic[ue+1],Ke=re?-1:1;for(let Ze=0;Ze<153;Ze++)j[Ze]=Ke*(Pe[Ze]+ke*(at[Ze]-Pe[Ze]))}function ht(Y,se){let ue=Y*16,ke=se*8,Pe=Math.min(15,ue|0),at=Math.min(7,ke|0),Ke=ue-Pe,Ze=ke-at,rt=at*17+Pe,Fe=j;return(Fe[rt]*(1-Ke)+Fe[rt+1]*Ke)*(1-Ze)+(Fe[rt+17]*(1-Ke)+Fe[rt+18]*Ke)*Ze}function nt({s:Y,geo:se,verso:ue,thicken:ke},Pe,at,Ke,Ze,rt){let Fe=se.attributes.position.array,G=nn(ii*Pe),oe=ii*Pe,me=Ke?1:-1;Ze&&(at*=Math.abs(Pi(oe)),Xe(Pe));let A=.66*z_(at),D=.052,B=ii*.952*Math.pow(at,.53);for(let W=0;W<=r;W++){let he=W/r,Re=0,Te=0,Se=0,Ce=(Ze?Pe>.5:Y<0)?ge:ce,je=Ce[W*(s+1)+s]+1.4;for(let Be=0;Be<=s;Be++){let ze=Be+W*(s+1),wt=ze*3,kt=Be/s,Pt=Ce[ze],Lt=a.p[wt+1],dt=0,Nt=(Pt+me*Lt-je+A)*Math.SQRT1_2;if(at>0&&Nt>0){let St=vo(B,Nt/D),fn=rc(0,Nt-D*St),Ln=(D*nn(St)+fn*Pi(St)-Nt)*Math.SQRT1_2;Pt+=Ln,Lt+=me*Ln,dt=D*(1-Pi(St))+fn*nn(St)}if(Ze){if(!Be)Re=Pt*ae*(1-2*Pe),Te=V[ze]*(1-Pe)+$[ze]*Pe+Pt*H,Se=ee;else{let Ln=kt-.5/s,Nn=(V[ze]-V[ze-1])/(ce[ze]-ce[ze-1])+H,vs=($[ze]-$[ze-1])/(ge[ze]-ge[ze-1])+H,cn=Math.atan2(Nn,ae),ln=ii-Math.atan2(vs,ae),Hn=G*((1.67*Pi(oe)+.94)*(Ln-.44)+.37*nn(ii*(1.45*Ln-.48*Pe))-.17),Gn=(st-.5)*2*(he-.5),Kn=re?1-Pe:Pe,ir=G*((.24+.49*Ln)*Gn+.086*nn(3*oe+1.4*Ln)),mi=.088*G*Ln**2*nn(12*Kn-3.5*Ln-2*Gn)*Math.exp(-3.2*(Kn-.73)**2),wr=.027*G*Ln**3*nn(4*oe+3*he+2*Ln);Se=cn*(1-Pe)+ln*Pe+le*(.87*Hn+(re?-1:1)*(.87*ir+mi)+wr+ht(Ln,he)*(.24+.76*Ln))*(1-Os(-8*Ln))*(1-.48*ee),Se=Math.max(cn,Math.min(ln,Se));let sr=Qa/s;Re+=sr*Pi(Se),Te+=sr*nn(Se)}let St=ee+(ii-2*ee)*Pe,fn=Pt-Ce[ze];Pe>.5&&(dt=-dt),Fe[wt]=Re+fn*Pi(St)-dt*nn(St),Fe[wt+1]=Lt+le*((.5-st)*.082*G*kt**1.65*(.68+.18*Pi(ii*he))+.008*nn(2*oe)*kt*kt),Fe[wt+2]=Te+fn*nn(St)+dt*Pi(St)+rt}else{if(!rt&&Y===(re?-1:1)&&Ae){let St=1-Math.abs(he-st);dt+=Ae*(.078*kt**4*St**3+.015*kt**3*St),Pt-=Ae*.0031*kt**4*St**4}Fe[wt]=Y*(Pt*ae-dt*H),Fe[wt+1]=Lt,Fe[wt+2]=(Y<0?$[ze]:V[ze])+Pt*H+dt*ae+rt}}}let J=se.userData.leaf;if(J&&(J.width!==100||J.height!==100)){let W=se.userData.copy||(se.userData.copy=new Float32Array(Fe.length));W.set(Fe);for(let he=0;he<=r;he++)for(let Re=0;Re<=s;Re++){let Te=Re*J.width/100,Se=Math.max(0,Math.min(r,r/2+(he-r/2)*J.height/100)),Ce=Math.floor(Te),je=Math.floor(Se),Be=Te-Ce,ze=Se-je,wt=(he*(s+1)+Re)*3,kt=(je*(s+1)+Ce)*3,Pt=Ce<s?kt+3:kt,Lt=je<r?kt+(s+1)*3:kt,dt=Lt+Pt-kt;for(let Nt=0;Nt<3;Nt++)Fe[wt+Nt]=((1-Be)*W[kt+Nt]+Be*W[Pt+Nt])*(1-ze)+((1-Be)*W[Lt+Nt]+Be*W[dt+Nt])*ze;Fe[wt+2]+=.002}}we(Fe,J),vl(se,s+1,r+1,Y),ue&&ke()}let Le={};function We(Y){Ye(),te&&bt(0),Y.cover&&na(d,Y.cover);let se=er(Y.fraction),ue=er(Y.open),ke=er(Y.curve),Pe=v.geo.userData.leaf!==Y.leftLeaf||y.geo.userData.leaf!==Y.rightLeaf;for(let[A,D]of[[v,Y.leftLeaf],[y,Y.rightLeaf],[S,Y.turnLeaf]])A.geo.userData.leaf=D,A.gauge=D?.weight?D.weight/140:xe.caliper;let at=Pe||Ee||de!==se||Le.open!==ue||F!==ke,Ke=er(Math.max(Y.foldL,(Y.leftLeaf?.crease||0)/100)),Ze=er(Math.max(Y.foldR,(Y.rightLeaf?.crease||0)/100)),rt=Y.turn!=null;Ee=!1,de=se,F=ke,ee=xe.layFlat?.47*ue:xe.open+(.47-xe.open)*ue,ae=Pi(ee),H=nn(ee);let Fe=re?-1:1,G=st;st=er(Y.grip??.18),re=Y.direction===-1,le=(.36+er(Y.flexLeaf??Ir.flexLeaf/100))*xe.flexibility*(Y.turnLeaf?.weight?Math.pow((xe.weight||140)/Y.turnLeaf.weight,.65):1),le*=1.6-.012*(Y.turnLeaf?.flex??50);let oe=rt?re?1-Y.turn:Y.turn:0,me=Ae;if(Ae=rt?le*(Math.min(1,oe*17)*Math.exp(-((oe-.105)**2)/.0067)+.15*Math.exp(-((oe-.29)**2)/.0012)):0,Ae<1e-4&&(Ae=0),at){for(let{obj:A,side:D}of f){A.rotation.y=-D*ee;let B=xe.layFlat?.102:0;A.position.set(D*(x*H-B*ae),0,x*(1-ae)+xt(D)-B*H)}g.forEach(A=>A()),P(),be.forEach(R),_e.forEach(ve)}for(let[A,D,B,J,W,he,Re,Te,Se,Ce]of[[v,M,Ke,!!Y.upperL,Le.l,Le.ul,Y.left,Y.leftBack,Y.leftUnder,1],[y,T,Ze,!!Y.upperR,Le.r,Le.ur,Y.right,Y.rightBack,Y.rightUnder,0]]){if(B>0&&Re?.userData.raw&&Se){let Lt=Re.userData.raw;w(A,Lt,Te?.userData.raw||C(Lt))}else w(A,Re,Te);let je=A.s===(re?-1:1)?Ae:0,Be=A.s===Fe?me:0;(at||je!==Be||je&&st!==G||B!==W||J!==he)&&nt(A,Ce,B,J,!1,0);let ze=A.geo.userData.leaf,wt=A===v&&Y.frontCover&&!Y.left;A.face.visible=A.verso.visible=A.rim.visible=!wt;let kt=!wt&&(!!(ze&&(ze.shape!=="none"||ze.width<100||ze.height<100))||B>0||!!je);D.source=Se;let Pt=D.face.visible;D.face.visible=kt,kt&&(na(D.face,Se),(at||!Pt)&&nt(D,Ce,0,!1,!1,-.00315))}if(S.rim.visible=S.face.visible=S.verso.visible=rt,rt){let A=Y.front?.userData.raw||Y.front,D=Y.back?.userData.raw||Y.back;w(S,A,D),!D&&A?.userData.transmission&&na(S.verso,C(A)),!A&&D?.userData.transmission&&na(S.face,C(D)),nt(S,er(Y.turn+(Y.batch?.length||0)*.042*nn(ii*Y.turn)),er(Y.turnFold),!!Y.turnUpper,!0,.00195)}for(let A=0;A<E.length;A++){let D=E[A],B=Y.batch?.[A];if(D.rim.visible=D.face.visible=D.verso.visible=!!B,!B)continue;D.geo.userData.leaf=B.spec,D.gauge=B.spec?.weight?B.spec.weight/140:xe.caliper,w(D,B.front,B.back);let J=Y.turn+(Y.batch.length-2*(A+1))*.042*nn(ii*Y.turn);le=(.36+er(Y.flexLeaf??.6))*xe.flexibility*(1.6-.012*(B.spec?.flex??50))*Math.pow((xe.weight||140)/(B.spec?.weight||xe.weight||140),.65),nt(D,er(J),(B.spec?.crease||0)/100,!1,!0,.00195+(2*Y.turn-1)*.0019*(A+1))}Le={open:ue,l:Ke,r:Ze,ul:!!Y.upperL,ur:!!Y.upperR}}function ot(Y){i.updateWorldMatrix(!0,!0);let se=Y.intersectObjects(I.filter(Pe=>Pe.visible),!1)[0];if(!se)return null;if(Y.ray.direction.z>0){let Pe=Y.intersectObjects(f.map(at=>at.obj),!1)[0];if(Pe&&Pe.distance<se.distance)return null}let ue=se.object===v.face||se.object===v.verso?-1:1,ke=ue<0?1-se.uv.x:se.uv.x;return(se.object===v.verso||se.object===y.verso)&&(ke=1-ke),{side:ue,u:ke,v:se.uv.y,point:se.point}}function it(Y){let se=S.geo.attributes.position.array;for(let ue=0;ue<3;ue++)for(let ke=0;ke<7;ke++){let Pe=3*(Math.round(ue*r/2)*(s+1)+Math.round(ke*s/6));Y[7*ue+ke].set(se[Pe],se[Pe+2])}}function Je(Y){let se=Math.round(r/2)*(s+1)+s;Y.set($[se]-L[se],V[se]-Qe[se])}let gt=new Map,q=[new Float32Array(3*h),new Float32Array(3*h)],Ie=new N,Ve=new At;function Ye(Y){for(let[se,{page:ue,under:ke,visible:Pe,saved:at}]of gt)Y&&Y!==se||(ue.geo.attributes.position.array.set(at),vl(ue.geo,s+1,r+1,ue.s),ue.thicken(),ke.face.visible=Pe,gt.delete(se))}function He(Y){if(!Y){Ye();return}let se=Array.isArray(Y)?Y:[Y];for(let ue of gt.keys())se.some(ke=>ke.side===ue)||Ye(ue);for(let ue of se)ye(ue)}function ye(Y){if(Y.progress<=.078||Y.progress>=.53){Ye(Y.side);return}let{side:se,reversed:ue,matrix:ke,twist:Pe,curl:at,progress:Ke}=Y,Ze=se<0?v:y,rt=se<0?M:T,Fe=Ze.geo.attributes.position.array,G=Ze.geo.attributes.uv.array,oe=q[se<0?0:1];gt.has(se)||(oe.set(Fe),gt.set(se,{page:Ze,under:rt,visible:rt.face.visible,saved:oe}),rt.face.visible||(na(rt.face,rt.source),nt(rt,0,0,!1,!1,-.0035)),rt.face.visible=!0),i.updateWorldMatrix(!0,!1),Ve.copy(i.matrixWorld).invert().multiply(ke);let me=ue?-1:1;for(let A=0;A<h;A++){let D=me*(2*G[A*2]-1),B=xn*(G[A*2+1]-.5),J=at+Pe*B,W=D*J,he=Math.abs(J)<1e-4?D:nn(W)/J,Re=Math.abs(J)<1e-4?0:2*nn(W*.5)**2/J;Ie.set(he,B,Re+me*ta/2).applyMatrix4(Ve);let Te=A%(s+1)/s,Se=.078+.055*(1-Te),Ce=Ge((Ke-Se)/(.35-Se)),je=3*A;Fe[je]=oe[je]+(Ie.x-oe[je])*Ce,Fe[je+1]=oe[je+1]+(Ie.y-oe[je+1])*Ce,Fe[je+2]=oe[je+2]+(Ie.z-oe[je+2])*Ce+.075*Te*Te*nn(ii*Ce)}vl(Ze.geo,s+1,r+1,se),Ze.thicken()}let te=0,pe=[];function et(){let Y=(se,ue,ke=0,Pe=!1,at=null)=>{let Ke=se.attributes.position.array,Ze=Pe?se.drawRange.count/(6*(O-1))+1:r+1,rt=Pe?O:s+1,Fe=Ke.slice(0,Ze*rt*3),G=new Float32Array(Fe.length),oe=.005+.095*(xe.pile/(xe.depth||1))*(ue<0?de:1-de);for(let me=0;me<Ze*rt;me++){let A=me*3,D=Pe?z[me%O]*3:A,B=Pe?Math.floor(me/rt)/(Ze-1):1,J=(oe-ke)*B,W=Qa*(D/3%(s+1))/s+.082+(Pe?.0015*nn(5.2*B*Ze)*(1-B):0);G[A]=ue*(W*ae-J*H),G[A+1]=a.p[D+1],G[A+2]=x+W*H+J*ae}pe.push({g:se,s:ue,original:Fe,target:G,width:rt,rows:Ze,page:at})};for(let{g:se,s:ue}of be)se.drawRange.count>0&&Y(se,ue,0,!0);for(let{g:se,s:ue,slip:ke,lift:Pe}of _e)ke.visible&&Y(se,ue,.0027-.001*Pe);for(let se of[v,y,M,T])se.face.visible&&Y(se.geo,se.s,se.verso?0:.0035,!1,se)}function bt(Y){if(te!==Y){te||et(),te=Y;for(let{g:se,s:ue,original:ke,target:Pe,width:at,rows:Ke,page:Ze}of pe){let rt=se.attributes.position.array;if(!Y)rt.set(ke);else for(let Fe=0;Fe<ke.length;Fe++)rt[Fe]=ke[Fe]+(Pe[Fe]-ke[Fe])*Y;vl(se,at,Ke,ue),Ze?.verso&&Ze.thicken()}Y||(pe.length=0)}}let Ft=[new At,new At],Ot=new At,It=new At,Ct=!1;function En(Y){if(Y&&Ye(),!Y&&!Ct)return;Ct=Y>0;let se=.0873,ue=er((Y-.05)/.78);bt(ue*ue*(3-2*ue)),It.makeTranslation(-.987*Y,0,.068+.0204*Y),It.multiply(Ot.makeRotationY(ii*Y*.5)),It.multiply(Ot.makeScale(1-(1-.01435/.027)*te,1,1-.42*te)),It.multiply(Ot.makeTranslation(0,0,-.068));for(let ke=0;ke<2;ke++){let Pe=Ft[ke].makeTranslation(-1.0695*Y,0,se);Pe.multiply(Ot.makeRotationY(ke?0:ii*Y)),Pe.multiply(Ot.makeTranslation(0,0,x-se)),Pe.multiply(Ot.makeRotationY((ke?1:-1)*ee*Y)),Pe.multiply(Ot.makeTranslation(0,0,-x))}for(let ke of i.children)if(ke.updateMatrix(),ke.matrixAutoUpdate=!Ct,Ct){let Pe=ke.userData.board;Pe?ke.matrix.premultiply(Ft[Pe>0?1:0]):ke.matrix.premultiply(It)}}return{group:i,update:We,hit:ot,sampleLeaf:it,sampleBlock:Je,shut:En,land:He,setProfile:mt}}var rp=[go.width/32,go.height/32],op=`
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
`,V_=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float toothUV=silkTooth(surfaceTex,vBumpMapUv,texture2D(surfaceTex,vBumpMapUv).r-.549);
 roughnessFactor=clamp(.685-.156*inkDepth+toothUV*.24+stock.y,.48,.97);
`,H_=`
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
`;var{abs:ss,min:G_,max:yl,sin:W_,cos:X_,sqrt:hC}=Math,Ts=N,q_=xn*.5,p0=new Ts,ah=new Ts,m0=new Ts,ap=new Ts,fC=new Ts(1,0,0),Y_=new Ts(0,1,0),dC=new Ts(0,0,1);function pC(n,e){return{sheet:n,index:e,center:new Ts,axes:[new Ts,new Ts,new Ts],r:[0,0,0],extent:new Ts,body:null}}function oc(n,e){let{r:t,axes:i}=n;return t[0]*ss(i[0].dot(e))+t[1]*ss(i[1].dot(e))+t[2]*ss(i[2].dot(e))}function mC(n,e){let{sheet:t,axes:i,center:s,r,extent:o}=n,{scale:a,quaternion:c}=t,l=t.material.uniforms,u=l.flexure.value,h=l.curl.value,f=ss(l.twist.value)*q_,d=Math.atan(.5*u.x*u.w*a.z/Math.max(a.x,1e-10));i[0].set(X_(d),0,W_(d)).applyQuaternion(c),i[1].copy(Y_).applyQuaternion(c),i[2].crossVectors(i[0],i[1]);let g=ta*.55+.002+.27*ss(h)+.51*f+yl(ss(u.y),ss(u.z));r[0]=a.x*X_(d)+a.z*ss(W_(d))*(g+.635*ss(u.x)),r[1]=q_*a.y,r[2]=a.z*(g+.135*ss(u.x)),s.set(0,0,a.z*(.25*h+.375*u.x)).applyQuaternion(c).add(t.position),o.set(oc(n,fC),oc(n,Y_),oc(n,dC)),n.body=e}function gC(n,e,t,i,s,r){let o=-s,a=s,c=i-r,l=i+r,u=n.center.dot(t);for(let d of n.body.slabs)if(d!==n&&d.sheet.visible){let g=d.center.dot(t)-u,x=oc(d,t);o=G_(o,g-x),a=yl(a,g+x)}for(let d of e.body.slabs)if(d!==e&&d.sheet.visible){let g=d.center.dot(t)-u,x=oc(d,t);c=G_(c,g-x),l=yl(l,g+x)}let h=a-c,f=l-o;return h<f||h===f&&n.index<e.index?h:-f}function xC(n,e,t){if(ah.subVectors(e.center,n.center),ss(ah.x)>=n.extent.x+e.extent.x||ss(ah.y)>=n.extent.y+e.extent.y||ss(ah.z)>=n.extent.z+e.extent.z)return!1;let i=1/0;for(let s=0;s<15;s++){let r;if(s<6)r=s<3?n.axes[s]:e.axes[s-3];else{m0.crossVectors(n.axes[Math.floor((s-6)/3)],e.axes[s%3]);let h=m0.lengthSq();if(h<1e-10)continue;r=m0.multiplyScalar(1/hC(h))}let o=ah.dot(r),a=oc(n,r),c=oc(e,r),l=a+c-ss(o);if(l<=1e-6)return!1;if(l>=i)continue;let u=t?gC(n,e,r,o,a,c):o<0||o===0&&e.index<n.index?-l:l;ss(u)<i&&(i=ss(u),ap.copy(r).multiplyScalar(Math.sign(u)))}return ap.multiplyScalar(i+2e-5),!0}function Z_(n,e){n.offset.addScaledVector(ap,e);for(let t of n.slabs)t.center.addScaledVector(ap,e)}function g0(n){return n.center.x-n.extent.x}function vC(n,e){return g0(n)-g0(e)||n.index-e.index}function $_(n,e){let t=n.map(pC),i=g=>g.map((x,m)=>({slabs:x.map(p=>t[p-1]),index:m,offset:new Ts,mass:1})),s=i(e),r=i(n.map((g,x)=>[x+1])),o=[];function a(g,x,m){let p=g?s:r;o.length=0;for(let _ of p){_.offset.set(0,0,0),_.mass=x[_.index];for(let v of _.slabs)v.sheet.visible&&(mC(v,_),o.push(v))}for(let _=0;_<20;_++){o.sort(vC);let v=!1;for(let y=0;y<o.length;y++){let M=o[y],T=M.body,S=M.center.x+M.extent.x;for(let E=y+1;E<o.length;E++){let w=o[E],b=w.body;if(g0(w)>S)break;if(T===b||!xC(M,w,_>=3))continue;v=!0;let C=T.mass/(T.mass+b.mass);Z_(T,C-1),Z_(b,C)}}if(!v)break}for(let _ of p)for(let v of _.slabs)v.sheet.position.addScaledVector(_.offset,m);return p}let c=new Int32Array(n.length),l=new Int32Array(n.length),u=new Float32Array(n.length),h=new Float32Array(n.length),f=new Ts;function d(g,x,m){c.fill(-1),l.fill(-1),u.fill(0),h.fill(0),f.copy(x).applyQuaternion(m);let p=g?s:r;for(let v of p)for(let y of v.slabs)y.body=v;function _(v,y,M){M>u[v]?(l[v]=c[v],h[v]=u[v],u[v]=M,c[v]=y):M>h[v]&&(h[v]=M,l[v]=y)}for(let v=0;v<n.length;v++){let y=n[v];if(y.visible)for(let M=v+1;M<n.length;M++){let T=n[M];if(!T.visible||t[v].body===t[M].body)continue;let S=yl(y.scale.x,y.scale.y)+yl(T.scale.x,T.scale.y);p0.subVectors(T.position,y.position);let E=p0.lengthSq()/(S*S);if(E>10)continue;let w=p0.dot(f)/S,b=yl(0,E-.78*w*w),C=(1-E*.1)/(1+b);_(v,M,C*(w>0?1:.48)),_(M,v,C*(w<0?1:.48))}}return{first:c,second:l}}return{resolve:a,neighbours:d}}var{sin:pt,cos:Et,PI:Li,max:Fn,min:Rt,sqrt:Di,ceil:As,round:Yi,exp:yC,abs:x0,hypot:cp}=Math,fs=2*Li,ch=n=>n-Math.floor(n),Lr=(n,e=0)=>ch(pt(63.164*n+71.19*e+1.539)*43758.5453),lh=(n,e)=>e<2?.5:n/(e-1),lp=(n,e,t)=>n+fs*(Yi((e-n)/fs)-Yi(t/fs)),v0=(n,e,t)=>e>=1?n:n*Ge(t/(1-e));function _C({count:n,w:e,h:t,t:i,gap:s},r){let o=As(n/2),a=e>t*1.1,c=(a?e:t)*(.6+.25*s),l=(a?t:e)*(.21+.08*s)*Rt(1,.72+n*.08),u=Rt(3.75,Fn(.44,o/12)),h=Rt(c/o*.65,l*.4,(a?e:t)*.11,1.3);for(let f=1;f<o&&c*f/(o-1)<h*4.94;f++){let d=Li*u*f/(o-1),g=2*l*Rt(x0(pt(d)),x0(Et(d)));h=Rt(h,cp(c*f/(o-1),g)/4.94)}return(f,d)=>{let g=lh(f>>1,o),x=g*fs*u+Li*(f%2)+i*.75,m=l*pt(x),p=l*Et(x),_=(g-.5)*c;d(r,a?_:p,a?-p:_,m,h,-.22,.7*Et(x),a?-.36:1.16,.11)}}function MC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o},a){let c=Rt(Fn(e,t)*.338,Rt(e,t)*.44)*(.76+.26*r),l=Fn(1,Yi(Di(n/8))),u=As(n/l),h=Rt(1.25,2*c*pt(Li/Fn(3,u))*.236/o.x,c*.84/(xn*l*o.y)),f=e<t,d=-.88+.12*pt(i*.4);return(g,x)=>{let m=fs*Math.floor(g/l)/u,p=m+i*.21,_=(g%l-(l-1)*.5)*h*2.83*o.y,v=.5*(m+.48*i)+.26-fs*Yi((.5*(m+.48*s)+.26)/fs),y=Et(p),M=pt(p),T=Et(d),S=pt(d),E=(c-_*Et(v))*y,w=(c-_*Et(v))*M,b=_*pt(v),C=Math.atan2(-S*M,T)+v,I=Math.asin(-S*y),U=lp(Math.atan2(T*y,-M),p+Li/2,m+s*.21+Li/2),k=w*T-b*S;x(a,f?-k:E,f?E:k,w*S+b*T,h,C,I,U+(f?Li/2:0),0)}}function J_(n,e,t){let i=0,s=e*(e+1)*.5+e*t,r=Array.from({length:e},(o,a)=>{let c=Yi(n*((a+1)*(a+2)*.5+(a+1)*t)/s),l={first:i,last:c,index:a,count:c-i};return i=c,l});return o=>r.find(a=>o<a.last)}function bC({count:n,w:e,h:t,t:i,gap:s,trim:r},o){let a=Fn(1,Yi(Di(n/4.5))),c=Rt(e,t)*(.4+.092*s),l=J_(n,a,.4);return(u,h)=>{let{first:f,index:d,count:g}=l(u),x=(d+1)/a,m=Ai(fs*(u-f)/g+d*2.39996)+.25*pt(i*.4+.54*x),p=.5+.5*Et(i*1.03+x*1.35),_=Et(7*m+.23*i),v=.085+.69*p+.18*(1-x),y=c*Rt(.68,(.25+.19*x)*1.75*(.93+.07*_)/Di(a)),M=n===1?0:c*(.2/a+.55*d/Fn(1,a-1)+.1),T=Rt(1.47,y/(4*Fn(r.x,.91*r.y)),c*(.12+x)*2.46/Fn(4,g)/r.y),S=n===1?0:M+2*T*r.x*Et(v),E=c*.67*(1-x)+2*T*r.x*pt(v);h(o,S*Et(m),S*pt(m),E,T,.4+.16*p,-v,m,0)}}function wC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o,centreWidth:a=2},c){let l=Rt(7,Fn(1,Yi(Di((n-1)/5.5)))),u=.79+.2*r,h=e>=t,f=Rt(e*.46,t*.76)*u,d=Rt(t*.46,e*.76)*u,g=Rt(f,d),x=J_(n-1,l,.5),m=cp(a*o.x,xn*.5*o.y),p=Rt(Rt(g*.225,1.22)/Fn(o.x,o.y*.84),g*(.21+.42/l)/m);return(_,v)=>{if(!_){v(c,0,0,.2,p,.22,.38*pt(i*.58),-.13,.1);return}let{first:y,index:M,count:T}=x(_-1),S=(M+1)/l,E=.21+.77*(1-S),w=fs*(_-1-y)/T+M*2.17,b=w+i*E,C=.23+.77*S,I=C*f*Et(b),U=C*d*pt(b),k=g*C*.68*(h?pt(b):Et(b)),z=1-k/36,O=.1*pt(.12*i+M*.87),Q=g*.77/l,Z=2*g*C*pt(Li/Fn(3,T)),fe=Rt(1.06,Q*.31/o.y,Z/(4.56*o.x)),be=lp(Math.atan2(d*Et(b),-f*pt(b)),b+Li/2,w+Li/2+s*E);v(c,z*(I*Et(O)-U*pt(O)),z*(I*pt(O)+U*Et(O)),k,fe*(.84+.16*S)*(.9+.15*Et(2*b+M)),-.27+.26*pt(b),.27*Et(b),be+O,.048)}}function SC({count:n,w:e,h:t,t:i,gap:s,exposure:r=1},o){let a=Rt(n,Fn(1,Yi(Di(n*e/(t*2.15))))),c=As(n/a),l=e*(.59+.24*s)/a,u=Rt(e*.134,t*.156,Di(e*t/(14*n))*.83,l/5.6,4.2/c);return(h,f)=>{let d=Math.floor(h/a),g=h%a-(Rt(a,n-d*a)-1)*.5,x=n===1?.5+.33*pt(i*.63):ch(Lr(h)+i*(.058+.062*Lr(h,1))),m=Rt(x,1-x)/.09,p=Ge(m),_=i*(1.15+Lr(h,4))+h,v=(g+(Lr(d,2)-.5)*.81)*l+pt(_)*u*.28,y=((d-(c-1)*.5)*5.56+.25*Et(_))*u;f(v0(o,r,m),v,t*(.5-x)*1.12*(1-y/36),y,u*(.01+.99*p),-.28+.84*pt(_*.86),.64*Et(_),.28*pt(_*.53),.08*pt(_*1.3))}}function TC({count:n,w:e,h:t,t:i,gap:s},r){let o=Rt(e,t)*(.12+.14*s),a=Fn(1,Yi(Di(n*.84))),c=As(n/a),l=Rt(o*(n===1?.72:.36),Di(e*t/n)*.185,3.8/c),u=(h,f)=>[.24*e*pt(h*.84)+o*.5*Et(f*7+h),.22*t*pt(h*1.3+.32)+.04*t*Et(h*3)];return(h,f)=>{let d=Math.floor(h/a),g=Rt(a,n-d*a),x=lh(d,c),m=.79*i-2.85*x,p=d*2.4+m+fs*(h%a)/g,[_,v]=u(m,x),y=u(m+.02,x),M=pt(4.2*i+x*9+Lr(h)*.6),T=g<2?0:o*(.53+.53*x)*(.93+.14*Lr(h,1)),S=g<2?l:Rt(l,o*(.53+.53*x)*.368*pt(Li/g)),E=(d-(c-1)*.5)*5.5*l+1.6*Et(.72*i);f(r,_+T*Et(p),v+T*pt(p),E,S*(.73+.33*Lr(h,3)),-.48+.19*M,.26*Et(p),Math.atan2(y[1]-v,x0(y[0]-_)+.015)*.6,.48*M)}}function AC({count:n,w:e,h:t,t:i,gap:s},r){let o=Rt(n,Fn(2,Yi(Di(n*e/t*2.35)))),a=As(n/o),c=Rt(e*.72/o,t*.45/a)*(.69+.31*s),l=Rt(c*.57,t*.134),u=(.5-.5*Et(i*.74))*(n+3)-1,h=-.32,f=.46,d=pt(h),g=Et(h),x=pt(f),m=Et(f);return(p,_)=>{let v=Math.floor(p/o),y=p%o,M=v%2?-1:1,T=Ge((u-p)/2.75)*1.17,S=(y-(Rt(o,n-v*o)-1)*.5)*c*M+M*1.414*l*pt(T),E=1.414*l*(Et(T)-.43),w=(v-(a-1)*.5)*l*4.38,b=S*g+w*d,C=w*g-S*d,I=d*M*pt(T);_(r,b,E*m-C*x,E*x+C*m,l,Math.atan2(x*Et(T)-m*I,-x*M*pt(T)-m*d*Et(T)),Math.asin(g*m),Math.atan2(g*x,-d),.01)}}function EC({count:n,w:e,h:t,t:i,gap:s},r){let o=As(Di(n*.36)),a=As(n/(o*o)),c=Rt(e/(o*5.45),t/(o*2.41+a*2.95),1.25)*(.8+.2*s),l=4.09*c,u=.59+.22*pt(i*.42);return(h,f)=>{let d=h%o,g=Math.floor(h/o)%o,x=Math.floor(h/(o*o)),m=(g+d+x)%3===1,p=(d-(o-1)*.5)*l,_=(g-(o-1)*.5)*l,v=(x-(a-1)*.5)*2.92*c,y=p*pt(u)+_*Et(u),M=u+(m?Li/2:0),T=.51;f(r,p*Et(u)-_*pt(u),v*Et(T)+y*pt(T),y*Et(T)-v*pt(T),c,Math.atan2(-Et(T)*Et(M),pt(T)),Math.asin(-Et(T)*pt(M)),Math.atan2(pt(T)*pt(M),Et(M)),0)}}function CC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o,exposure:a=1},c){let l=Rt(6,Fn(.66,n/17)),u=Rt(e*.339,t*.375)*(.73+.28*r),h=Rt(1.37,u*.345/o.x,u*l*2.04/n/o.y),f=.48,d=pt(f),g=Et(f);return(x,m)=>{let p=U=>n<5?lh(x,n):(x+.5-U*Rt(3,n*.085))/n,_=U=>{let k=p(U);return(k*l+(n<5?0:Math.floor(k)*(Yi(l)-l)))*fs+U*.49},v=n<5?p(i):ch(p(i)),y=_(i),M=_(s)+Li/2,T=y+Li/2,S=pt(T),E=Et(T),w=u*Et(y),b=(v-.5)*t*(.53+.09*r),C=n<5?1:Rt(v,1-v)*Rt(n,24),I=.01+.99*Ge(C);m(v0(c,a,C),u*pt(y),b*g-w*d,b*d+w*g,h*I,Math.atan2(d,g*E)-Li/2,Math.asin(g*S),lp(Math.atan2(d*S,E),T,M),.008)}}function RC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,trim:o},a){let c=Rt(e,t)*(.41+.16*r),l=Fn(1,Yi(Di(As(n/6)*.71))),u=As(As(n/6)/l),h=Rt(c/(4.04*l*o.x),c/(2.86*u*o.y)),f=.67+.36*i,d=-.36+.14*pt(i*.5);return(g,x)=>{let m=g%6,p=Math.floor(g/6),_=m>=4,v=m===4?1:-1,y=_?0:Ai(m*Li/2),M=f+y,T=((p%l+.5)/l-.5)*c,S=(.5-(Math.floor(p/l)+.5)/u)*c,E=_?v*c*.5:S,w=_?-v*S:c*.5,b=T*Et(M)+w*pt(M),C=-T*pt(M)+w*Et(M),I=pt(d),U=Et(d);x(a,b,E*U-C*I,E*I+C*U,h,Math.atan2(I,U*Et(M))-(_?v*Li/2:0),Math.asin(U*pt(M)),lp(Math.atan2(I*pt(M),Et(M)),-M,-(.67+.36*s+y)),0)}}function IC({count:n,w:e,h:t,t:i,ref:s=i,gap:r,exposure:o=1},a){let c=Rt(e,t)*(.275+.15*r),l=Rt(c*.31,c*.91/Di(n));return(u,h)=>{let f=v=>n===1?.58+.31*Et(v*.64):u/n-v*.104,d=v=>(f(v)*2.34-.34*Math.floor(f(v)))*fs+v*.58,g=ch(f(i)),x=d(i),m=.054+.946*Di(g),p=Rt(g,1-g)*15,_=d(s)+1.24;h(v0(a,o,p),c*m*Et(x),c*m*pt(x),-9*(1-g)**2+1.3*g,l*(.012+m*Ge(p)),-.19+.75*(1-g),.09+.52*(1-g),x+1.24-fs*Yi(_/fs),.15*(1-Ge((n-100)/120)))}}function PC({count:n,w:e,h:t,t:i,gap:s},r){let o=Fn(1,Yi(Math.cbrt(n)*1.48)),a=.52+.28*s,c=Rt(n,Fn(1,Yi(Di(n*e/(o*t))))),l=As(n/(o*c)),u=As(n/(c*l)),h=e*a/c,f=t*a/l,d=Rt(e*.145,t*.18,.24*Di(e*t/n),h/6.92,f/6.92,3.5/u),g=.24*pt(i*.4),x=Et(g),m=pt(g);return(p,_)=>{let v=Math.floor(p/(c*l)),y=Math.floor(p/c)%l,M=i*(.22+.24*Lr(p,5))+p*1.21,T=h*(p%c-(c-1)*.5+.32*pt(i*.72+v*2.4))+.54*d*Et(M),S=f*(y-(l-1)*.5+.37*Et(i*.62+v*1.75))+.54*d*pt(M*1.1),E=d*(6.85*(v-(u-1)*.5)+.46*pt(M*.74));_(r,T*x+E*m,S,E*x-T*m+1.5*pt(i*.33),d*(.76+.41*Lr(p)),pt(M*.5)*.8,Et(M*.77)*.95,(Lr(p,1)-.5)*1.16+.63*pt(M*.4),.09*pt(M))}}function LC({count:n,w:e,h:t,t:i,gap:s},r){let o=Fn(1,Yi(Di(n*1.2))),a=As(n/o),c=.64+.35*s,l=Rt(e,t)*.4*c,u=Rt(e*.14,t*.157,Di(e*t/n)*.19,3.65/a,l*.358*pt(Li/Fn(o,2))),h=ch((i+1.6)/7.6),f=(1-yC(-h*6.4))*(1-Ge((h-.775)/.225)),d=Ge((f-.48)/.42);return(g,x)=>{let m=Math.floor(g/o),p=Rt(o,n-m*o),_=lh(m,a),v=Ai(m*2.39996+.5+fs*(g%o)/p),y=.49+.47*Di(_),M=f*c*y,T=Rt(u,l*y*.39*pt(Li/Fn(p,2))),S=u*((m-(a-1)*.5)*5.1*f+.024*(g-(n-1)*.5));x(r,e*.4*M*Et(v),t*(.41*M*pt(v)+(1-f)*.135*(_-.5)),S,T*(.32+.68*f*f),d*Et(g)*1.34,d*pt(g*.71)*1.01,f*v,.16*d*(1-f))}}function DC({count:n,w:e,h:t,gap:i,trim:s},r){let o=Rt(n,Fn(1,Yi(Di(n*e/t*.71*s.y/s.x)))),a=As(n/o),c=Rt(e/(o*4*s.x),t/(a*xn*s.y))*(.69+.235*i);return(l,u)=>{let h=Math.floor(l/o),f=l%o,d=h%2?o-1-f:f;u(r,4*s.x*c*(d-(o-1)*.5),xn*s.y*c*((a-1)*.5-h),0,c,0,0,0,0)}}var UC=[[.04,.68],[.14,.36],[.23,.26],[.32,.29],[.48,.68],[.58,.78],[.71,.7],[.93,.19]];function NC(n,e,t){let s=(n?.length>1?n:UC).map(([c,l])=>[(c-.5)*e,(.5-l)*t]),r=[0];for(let c=1;c<s.length;c++)r.push(r[c-1]+cp(s[c][0]-s[c-1][0],s[c][1]-s[c-1][1]));let o=r.at(-1);return{at:c=>{let l=Fn(0,Rt(1,c))*o,u=0,h=s.length-1;for(;h>u+1;){let d=u+h>>1;r[d]<l?u=d:h=d}let f=(l-r[u])/Fn(1e-6,r[h]-r[u]);return[s[u][0]+f*(s[h][0]-s[u][0]),s[u][1]+f*(s[h][1]-s[u][1])]},length:o}}function FC({count:n,w:e,h:t,t:i,gap:s,path:r,trim:o},a){let c=.59+.29*s,{at:l,length:u}=NC(r,e*c,t*c),h=Fn(1,n-1),f=Rt(.065,.75/h),d=Fn(.7,o.x,o.y*.82),g=Rt(1.34,e*.14,t*.16,Fn(.048,u*(.59-.23*s)/(h*d))),x=Rt(.85*g,9/h),m=x/(.85*g);return(p,_)=>{let v=lh(p,n),[y,M]=l(v),T=l(v-f),S=l(v+f),E=S[0]-T[0],w=S[1]-T[1];cp(E,w)<1e-5&&(E=y-T[0],w=M-T[1]);let b=Math.atan2(w,E),C=x*h*(v-.5+.017*pt(i*.94+v*8))+.3*pt(i*.71),I=1-C/36;_(a,y*I,M*I,C,g*I,.069*m*pt(i+v*9),.076*m,b,.018*m)}}var K_={dna:_C,mobius:MC,petals:bC,solar:wC,rain:SC,flock:TC,domino:AC,rooms:EC,stairs:CC,cube:RC,drain:IC,float:PC,burst:LC,fabric:DC,path:FC};var{sin:Es,cos:yo,PI:_0,min:wi,max:_l,sqrt:ac}=Math,y0=2*_0,j_=Object.fromEntries(fi.map((n,e)=>[n,e]));function zC({count:n,w:e,h:t,t:i,gap:s,trim:r},o){let a=t>e,c=a?t:e,l=a?e:t,u=a?1.39:.13,h=-.57+.09*Es(i*.71),f=wi(l*.198,c*.32),d=4*f*r.x,g=wi(c*.89,d*n*.93)*(.63+.36*s),x=n*(.5+.39*Es(i*.4)),m=_l(1.25,g/d*.38),p=T=>Math.tanh((T-x)/m),_=p(0),v=1/(p(n)-_),y=wi(.43,(.994*d/g-1/n)/_l(1e-5,v/m-1/n)),M=T=>g*((1-y)*T/n+y*(p(T)-_)*v-.5);return(T,S)=>{let E=M(T),w=M(T+1),b=Math.acos(wi(.996,(w-E)/d)),C=(E+w)*.5,I=d*(.23-.5*Es(b)),U=-I*Es(h);S(o,C*yo(u)-U*Es(u),C*Es(u)+U*yo(u),I*yo(h),f,h,0,u,b)}}function kC({count:n,w:e,h:t,spin:i,gap:s},r){let o=wi(e,t)*(.31+.145*s)*wi(1,ac(n/7)),a=wi(wi(e,t)*wi(.159,.321/ac(n))*(1.09-.18*s),o*.814/ac(n)),c=-.28;return(l,u)=>{let h=Math.asin(1-2*(l+.5)/n),f=Ai(h*ac(_0*1.41*n))+i,d=o*yo(h)*Es(f),g=o*Es(h);u(r,d*yo(c)-g*Es(c),d*Es(c)+g*yo(c),o*yo(h)*yo(f),a,-h,f,c,-.09)}}function OC({count:n,w:e,h:t,t:i,gap:s},r){let o=wi(n,_l(1,Math.round(ac(n*e/t*.37)))),a=Math.ceil(n/o),c=wi(e*.64,o*t*.62)*(.68+.32*s),l=t*(.55+.24*s)*wi(1,(a-1)*.52,.72+a*.04),u=wi(c/o*.206,t/a*.37,1.58)*(1.08-.18*s);return(h,f)=>{let d=Math.floor(h/o),g=wi(o,n-d*o),x=a===1?0:d/(a-1)-.5,m=(h%o-(g-1)*.5)*(d%2?-1:1),p=Es(i*1.17-x*6.4-m*.51),_=x*13+.46*p,v=1-_/36,y=m*c/o+x*e*.25,M=-x*l+u*(.5*p-.2*m);f(r,y*v,M*v,_,u*v,-.8+.22*p,.12,-.12,.08)}}function BC({count:n,w:e,h:t,spin:i,gap:s,trim:r},o){let a=wi(5,_l(1,ac(n)*.36)),c=wi(e*wi(.395,.272+.013*n),t*.68)*(.67+.33*s),l=t*(.49+.18*s),u=wi(1.34,t/a*.19,e*.15,c*.65/ac(n));return(h,f)=>{let d=n===1?.5:h/(n-1),g=Ai(y0*a*d)+i,x=c*(.175+.825*d),m=x*yo(g),p=x*Es(g)+c*.12*Es(d*5+i),_=(d-.55)*l-m*.225,v=x*Es(_0*wi(.5,a/_l(1,n-1)))*.444/r.x;f(o,p,_,m,wi(u*(.28+.72*d),v),-.34,g,.26,.1)}}var Q_={accordion:zC,sphere:kC,cascade:OC,vortex:BC,...K_},VC=Object.keys(Q_);function eM(){let n={};return(e,t,i,s,r,o)=>{let a=[],c=e.desk?.sequence?.rows[0]?.length||1,l=0,u=0;for(let x of VC){let m=e.weights[j_[x]]||0;if(!m){n[x]=null;continue}let p=x==="vortex"?-.53:.21,_=e.clock*p;e.branchTime!=null?n[x]=e.branchTime:(n[x]==null||m===1&&e.expanded===1)&&(n[x]=e.clock);let v=n[x],y=_-Math.round(v*p/y0)*y0,M=m*e.expanded;a.push(Q_[x]({count:t,w:15.96*i*.9,h:15.96*s*.94,t:e.clock,ref:v,exposure:M,spin:y,trim:r,gap:o,centreWidth:c,path:e.options?.design.path},m)),l+=m,u=_l(u,m)}let h=x=>e.weights[j_[x]]||0,f=h("fabric"),d=h("accordion"),g=f+d+h("path")+h("cube")+h("rooms")+h("domino")+h("mobius")+h("petals")+h("burst")+h("drain");return{active:a,total:l,strongest:u,rigid:g,cloth:f,pleat:d,band:h("mobius"),steps:h("stairs"),cascade:h("cascade"),vortex:h("vortex")}}}var uh=`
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
`,tM=`
 float band=abs(coord.x+.32*coord.y-beam);
 float slit=exp(-band*band*19.);
 float spill=exp(-band*band*1.35);
 float lightSum=dot(rig,vec4(1.));
`,nM=`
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
`,iM=`
 vec3 galleryFloor=regular*ao*vec3(.805,.829,.865)*brightness;
 vec3 scanFloor=ao*vec3(.052,.074,.10)*(.12+slit+.3*spill);
 vec3 darkroom=ao*vec3(.25,.002,.006)*exp(-length(coord-vec2(1.,.98))*.58);
 outgoingLight=outgoingLight*(1.-lightSum)+galleryFloor*rig.x+scanFloor*rig.z+darkroom*rig.w;
`;function HC(n,e){let t=.24*Math.sin(n*1.8),i=1.13-(n-9.7)*.285;return[[0,.4],[-.23,.25],[-.39,.12],[-.5,-.02],[-.57,-.16],[-.22,-.08],[-.25,-.32],[-.28,-.48],[-.29,-.61],[-.065,-.14],[-.06,-.41],[-.06,-.59],[-.05,-.74],[.105,-.12],[.13,-.37],[.15,-.54],[.17,-.66],[.248,-.055],[.31,-.23],[.35,-.34],[.39,-.45]].map(([r,o],a)=>{let c=r+.027*Math.sin(a*.45+n*3),l=o+.04*Math.cos(a*.23+n*3);return{x:1-i-.55*(c*Math.cos(t)-l*Math.sin(t))/e,y:.61+.55*(l*Math.cos(t)+c*Math.sin(t))}})}function sM(){let n=document.createElement("canvas"),e=document.createElement("canvas"),t=n.getContext("2d"),i=e.getContext("2d"),s=new Us(n);s.generateMipmaps=!1,s.minFilter=Wi;let r={value:new Zt(0,0,0,0)},o={value:0},a={value:new qe},c={value:s},l={value:0},u=new Zt(0,0,0,0),h={value:new qe},f=0,d=[],g=!1,x=!1;function m(_){_.getDrawingBufferSize(a.value);let v=Math.max(112,Math.round(270*innerWidth/innerHeight));(n.width!==v||n.height!==270)&&s.dispose(),n.width=e.width=v,n.height=e.height=270,s.needsUpdate=!0,p(d)}function p(_){let v=n.width,y=n.height;t.fillStyle="black",t.fillRect(0,0,v,y);for(let M of _){if(M?.length!==21)continue;let T=Math.max(.4,Math.min(1.65,tf(M,v/y).size*4.8)),S=b=>(1-M[b].x)*v,E=b=>M[b].y*y;i.clearRect(0,0,v,y),i.fillStyle=i.strokeStyle="white",i.lineCap=i.lineJoin="round";let w=(b,C,I=!1)=>{i.lineWidth=C*T,i.beginPath();for(let U of b)i.lineTo(S(U),E(U));I&&(i.closePath(),i.fill()),i.stroke()};w([0,1,2,5,9,13,17],21,!0);for(let b of[1,5,9,13,17])w([b,b+1,b+2],b===1?15:12),w([b+2,b+3],b===17?8:10);i.lineWidth=35*T,i.beginPath(),i.moveTo(S(0),E(0)),i.lineTo(S(0)+(S(0)-S(9))*4,E(0)+(E(0)-E(9))*4),i.stroke(),t.filter="blur("+(3.6+Math.max(0,1.55-T)*5.5)+"px)",t.drawImage(e,0,0),t.filter="none"}s.needsUpdate=!0}return{uniforms:{rig:r,beam:o,bufferSize:a,palmMask:c,handAmount:l,seamLight:h},resize:m,hands(_){return!d.length&&!_.length?!1:(d=_,d.length&&p(d),l.value=d.length?1:0,!0)},light(_){u.set(+(_===4),+(_===5),+(_===6),+(_===7)),x||(r.value.copy(u),x=!0)},step(_){let v=r.value.clone().sub(u).length();return v>0&&r.value.lerp(u,v<5e-4?1:1-Math.exp(-_/163)),f+=_/1e3,o.value=2.86*Math.sin(f*.74),v>0||r.value.z>0},demo(_,v){Number.isFinite(v)&&(r.value.copy(u),o.value=2.86*Math.sin(v*.74));let y=Math.min(1,(_?.t||0)/7.6);h.value.set(_?.macro||0,-1.12+1.88*y*y*(3-2*y)),!d.length&&_?.shadow?(p([HC(_.t,innerWidth/innerHeight)]),l.value=_.shadow,g=!0):g&&(g=!1,p(d),l.value=d.length?1:0)}}}var up=(n,e,t,i,s)=>Math.min(e*(.918-.065*i)/xn,n*(s?.88:.84)/(t?4:2));function rM(n,e,t,i,s,r,o){let a=t*up(e/t,o?.96:Qh(e,t,!0),i,s,r),c=Math.max(0,n.zoom-1)*a,l=c*(i?2:1),u=c*xn/2;n.panX=Math.min(l,Math.max(-l,n.panX)),n.panY=Math.min(u,Math.max(-u,n.panY))}function oM(n){let e=Array.from({length:n},()=>({})),t=Array.from({length:n},()=>({})),i=new Array(n).fill(null);return(s,r,o,a,c)=>{let l=c.number-1,u=e[l];if(c.side>0)return u;let h=s.seek,f=t[l];if(i[l]!==h&&(h&&Object.assign(f,u),i[l]=h),M0(u,s,l+1,r,o,a,c),h&&f.scale){let d=Ge(h.phase);for(let g in u)u[g]=f[g]+(u[g]-f[g])*d}return u}}function M0(n,e,t,i,s,r,o=null){let a=15.96*s*.91,c=15.96*r,l=e.fan,u=e.ring,h=Ge(u/(l+u||1)),f=e.spread,d=e.pitch,g=t-e.fanAt,x=Math.abs(g),m=1-Math.exp(-x*(.19+.23*f)),p=Math.sign(g)*(.74*m+.26*x/Math.max(1,i-1)),_=Math.min(c*(o?.68:.74),a*(o?.491:.78)),v=(a*.5-_*(o?.53:.38))*(.58+.42*f),y=p*v,M=_*(.096-(.19+.16*f)*p*p),T=6.4-(o?8.2:5.3)*m-.075*x+.018*Math.tanh(g*3),S=1-Ge(x),E=_*(1-.32*Math.abs(p)),w=i/2,b=fm(t-e.ringAt,i),I=1.48*(Math.tanh(.276*b)/Math.tanh(.276*w))+(Math.PI-1.48)*b/w,U=Math.sin(I),k=Math.cos(I),z=(1-k)/2,O=Math.min(c*(o?.51:.56),a*(o?.47:.735))*(1-.66*Math.tanh(Math.abs(b)*.19)),Q=U*a*(.37+.03*d),Z=c*(-.14+z*(.26+.26*d)),fe=6.4-z*21-(o?3.5*Math.tanh(Math.abs(b)*.55):0)+U*(1-z)**3,be=1-Ge((Math.abs(b)-.2)/2.8),ie=(F,V)=>F+(V-F)*h,de=ie(Math.exp(-x*1.1),be),ee=e.marks.get(o?.first||t)?.lift||0,ae=Math.max(0,ee-.19);n.z=ie(T,fe)+ae*1.45;let H=1-n.z/36;return n.x=ie(y,Q)*H,n.y=(ie(M,Z)+ae*c*.073)*H,n.scale=ie(E,O)/xn*H,n.fold=ie(S,1-Ge(Math.abs(b))),n.paper=ie(S,1-z),n.rx=ie(.055*S,(.04+z*(.09+.38*d))*(1-z)),n.ry=ie(-p*(.65+.37*f)*S,.5*I-.77*U),n.rz=ie(-p*(.49+.54*f),-.14*U),n.curl=.047+.124*(1-de),n.focus=de,n.shade=ie(.51+.49*Math.exp(-x*.34),.39+.34*(1-z)+.27*be)+ae*.27,n}var{sin:rn,cos:ki,PI:Wn,max:ds,min:si,abs:ia}=Math,Kt=(n,e,t)=>n+(e-n)*t,Oi=N,GC=`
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
   float t=at.y/${xn/2};
   float e2=edge*edge;
   float tip=(at.y>0.?f.y:f.z);
   float lift=tip*t*t*t*t;
   return vec3(e2*(f.x+e2*lift),edge*f.w*(f.x+2.*e2*lift),${8/xn}*e2*e2*tip*t*t*t);
 }
 float shelter(vec3 at,vec3 axis,mat4 other,vec2 bend,vec4 sheetFlex,vec3 ray){
   vec3 q=(other*vec4(at,1.)).xyz;
   vec2 bounds=vec2(1.,${xn/2});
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
   paperUV=position.xy/vec2(2.,${xn})+.5;face=normal.z;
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
 }`,WC=`
 ${uh}
 ${op}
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
   vec2 surface=paperUV*vec2(${rp.join(",")});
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
 }`;function XC(n,e,t){let s=ds(24,n*6),r=Array.from({length:ds(2,n)},()=>new Oi),o=new us(r,!1,"catmullrom",.42),a=new An,c=[],l=new Yt(new Float32Array((s+1)*9*3),3).setUsage(Xa),u=new Yt(new Float32Array(l.array.length),3).setUsage(Xa),h=new Yt(new Float32Array(l.array.length),3),f=[],d=[];for(let M=0;M<9;M++)f.push(ki(2*Wn*M/9)),d.push(rn(2*Wn*M/9));for(let M=0;M<=s;M++)for(let T=0;T<9;T++){let S=M*9+T,E=M*9+(T+1)%9,w=.9+.1*ki(T*6*Wn/9+M*.89);h.setXYZ(S,w,w,w),M&&c.push(S-9,E-9,S,E-9,E,S)}a.setAttribute("position",l),a.setAttribute("color",h),a.setAttribute("normal",u),a.setIndex(c);let g=new Vt(a,new ti({side:hn,vertexColors:!0,uniforms:{lightDir:e,mist:t,dye:{value:new ct}},vertexShader:`varying vec3 yarn,axis; varying float depth;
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
   }`}));g.name="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442",g.frustumCulled=!1;let x=new Oi,m=new Oi,p=new Oi,_=new Oi,v=new Oi;function y(M,T=n){if(g.visible=M>1e-4&&T>1,!!g.visible){o.points.length!==T&&(o.points=r.slice(0,T)),o.getPoint(0,x),_.set(0,0,1);for(let S=0;S<=s;S++){o.getPoint(si(1,(S+1)/s),m),S<s&&p.subVectors(m,x).normalize(),Math.abs(p.dot(_))>.99&&_.set(0,1,0),v.crossVectors(p,_).normalize(),_.crossVectors(v,p);for(let E=0;E<9;E++){let w=f[E],b=d[E],C=w*_.x+b*v.x,I=w*_.y+b*v.y,U=w*_.z+b*v.z;u.setXYZ(S*9+E,C,I,U),l.setXYZ(S*9+E,x.x+M*C,x.y+M*I,x.z+M*U)}x.copy(m)}l.needsUpdate=u.needsUpdate=!0}}return{mesh:g,points:r,update:y}}function aM(n,e,{trim:t={x:1,y:1},uniforms:i={},fibres:s=null,reverse:r=[],leafAt:o=()=>null,transmission:a={value:Ir.translucency/100}}={}){let c=new _n;c.name="\u0420\u0430\u0437\u043B\u0451\u0442";let l=new Ci(2,xn,ta,32,16,1),u=new bn(4,4.8);function h(){return new ti({transparent:!0,depthWrite:!1,uniforms:{penumbra:{value:0},opacity:{value:0},width:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;
   uniform float opacity,width,penumbra;
   void main(){
    vec2 q=abs(v-.5)*vec2(4.,4.8)-vec2(width,${xn/2-.006});
    float d=length(max(q,0.))+min(0.,max(q.x,q.y));
    float radius=max(penumbra,fwidth(d));
    float contact=1.-smoothstep(-.52*radius,.58*radius,d);
    float ambient=1.-smoothstep(-radius,1.6*radius,d);
    gl_FragColor=vec4(0.,0.,0.,opacity*mix(ambient,contact,.52));
   }`})}let f={value:new qe},d={value:0},g={value:0},x={value:0},m={value:new Oi},p={value:new ct},_={value:1},v={value:0},y=e.map(te=>{let pe=new On(te);return pe.colorSpace=Un,pe.anisotropy=4,pe.needsUpdate=!0,pe}),M=n.flat().map(te=>{let pe=y[te-1],et=y[r[te]-1],bt=new ti({vertexShader:GC,fragmentShader:WC,uniforms:{flexure:{value:new Zt(0,0,0,0)},neighbourA:{value:new Zt(0,0,0,0)},neighbourB:{value:new Zt(0,0,0,0)},beforeLeaf:{value:new At},afterLeaf:{value:new At},bendPair:{value:new Zt},proximity:{value:new qe},...i,cloth:f,onTable:d,glass:g,transmission:a,browseLight:x,printScale:{value:pe.repeat.y},verso:{value:et||pe},otherHalf:{value:pe},hasBack:{value:+!!et},fibres:{value:s},picked:{value:0},ink:{value:pe},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},opacity:{value:1},joinSide:{value:0},lightDir:m,tint:p,gain:_,mist:v}}),Ft=new Vt(l,bt);return Ft.name="\u041B\u0438\u0441\u0442 "+te,Ft.userData.page=te,c.add(Ft),Ft}),T=new Set(n.filter(te=>te.length>1).map(te=>te[0])),S=0,E=[];function w(te,pe){if(S!==te){for(let et of E)et.dispose();S=te,E=S?[-1,1].map(et=>tp(l,et,S*.0032,xn)):[]}for(let et of M){let bt=et.userData.page,Ft=y[bt-1],Ot=T.has(bt),It=o(bt);et.geometry=S?E[Ot?0:1]:l;let Ct=It?.shape==="svg"&&It.stencil?pe(It.stencil)?.image:null,En=Ft.userData;if(!It&&!En.leaf||En.leaf===It&&En.stencil===Ct)continue;let Y=e[bt-1];Ft.image!==Y&&(Ft.image.width=Ft.image.height=1),Ft.image=ip(Y,It,Ot,Ct),Ft.needsUpdate=!0,En.leaf=It,En.stencil=Ct,En.cut=!!It&&It.shape!=="none",!!et.material.defines.DIE_CUT!==En.cut&&(En.cut?et.material.defines.DIE_CUT=1:delete et.material.defines.DIE_CUT,et.material.needsUpdate=!0);let se=et.material.uniforms;i.paperTint&&(se.paperTint=It?.paper?{value:new ct(Mi[It.paper].color)}:i.paperTint),et.material.uniformsNeedUpdate=!0}}let b=M.map(()=>{let te=new Vt(u,h());return te.visible=!1,c.add(te),te}),C=M.length,I=XC(C,m,v);c.add(I.mesh);let U=$_(M,n),k=new Float32Array(C),z=new Float32Array(C),O=new kn,Q=new kn,Z=new Oi,fe=new Oi,be=new kn,ie=new ts(0,0,0,"ZYX"),de=new ts(0,0,0,"YXZ"),ee=new kn,ae=new kn,H=new Oi(0,0,1),F=M.map(()=>new At),V=new ct,$={},ce=new kn,ge=new Oi,Ue=new kn,Qe=new kn,L=oM(n.length),_e=new Oi,we=new Oi(1,0,0),ve=new Oi(0,1,0),Me=new kn;function xe(te,pe,et,bt,Ft,Ot,It){pe.multiply(Me.setFromAxisAngle(ve,-et*bt));let Ct=ia(Ot)<1e-4?1:rn(Ot)/Ot,En=ia(Ot)<1e-4?0:(1-ki(Ot))/Ot;te.add(_e.set(et*(Ct+It),0,-En).applyQuaternion(pe).multiplyScalar(Ft))}let Ee,Ne,xt,mt,P,R=new Float32Array(C).fill(NaN),j=new Float32Array(C),re=Array.from({length:C},(te,pe)=>pe),Ae=n.map(te=>te[0]-1);function le(te){let pe=te.marks,et=P?Ae:re,bt=P?Ne:Ee;et.sort((Ft,Ot)=>(pe.get(Ft+1)?.order||0)-(pe.get(Ot+1)?.order||0)||Ft-Ot);for(let Ft=0;Ft<et.length;Ft++){let Ot=et[Ft],It=bt[Ot],Ct=pe.get(Ot+1),En=0;if(Ct?.order)for(let Y=0;Y<Ft;Y++){let se=et[Y],ue=pe.get(se+1),ke=P?It.span+bt[se].span+.02:2.02,Pe=ia((It.x-bt[se].x)/It.scale+Ct.x-(ue?.x||0));if(Pe>=ke)continue;let at=ia((It.y-bt[se].y)/It.scale+Ct.y-(ue?.y||0));if(at>=xn+.02)continue;let Ke=Ge(si(ke-Pe,xn+.02-at)/.08);En=ds(En,Ke*(j[se]+.035+.19*(ue?.lift||0)))}j[Ot]=En+.56*(Ct?.lift||0)+1.2*rn(Wn*Ge(Ct?.turn||0))}}let st=new _n;c.add(st);let Xe=new Ci(2.07*t.x,2.93*t.y,.084),ht=new dn({roughness:.65}),nt=new dn({roughness:.86}),Le=new zu(.24,.016,8,56);for(let te of[-1,1]){let pe=new Vt(Xe,ht);pe.position.set(te*3.42,te*3.75,te*2.7),pe.rotation.set(-.88,-.14,-.24),pe.scale.setScalar(1.46),st.add(pe)}let We=Array.from({length:Math.ceil(n.length/5)},()=>{let te=new Vt(Le,nt);return te.name="\u0421\u0442\u0435\u0436\u043E\u043A \u0442\u0435\u0442\u0440\u0430\u0434\u0438",te.visible=!1,c.add(te),te}),ot=new Map,it=eM();function Je(te,pe,et,bt,Ft){let Ot=null,{expanded:It,clock:Ct,travel:En=0,weights:[Y,se,ue],page:ke,rx:Pe,ry:at,flex:Ke=Ir.flexLeaf/100}=te,Ze=Ge(It),[rt=0,Fe=0,G=0,oe=0,me=0]=te.weights.slice(3),A=te.options,D=A?.design,B=Wr(A);B&&I.mesh.material.uniforms.dye.value.set(A.thread);let J=.45+.011*(D?.scatter??50),W=si(1,pe*1.22,et*1.38);st.visible=Fe*Ze>.001,st.visible&&(ht.color.set(A?.binding||"#142544"),B&&nt.color.set(A.thread),st.scale.setScalar(Fe*Ze*W*J));let he=te.desk,Re=(he?.level||0)*Y;P=he?.sequence;let Te=P?n.length:C,Se=it(te,Te,pe,et,t,(D?.scatter??50)/100);f.value.set(Se.cloth*Ze,Ct);let Ce=D?.forces,je=y_(Ce,pe,et,Ct),ze=!!Ce?.paper&&!te.anchor&&Re<.999?Ge((It-.22)/.68)*(1-Re):0;if(ze)for(let vt=0;vt<C;vt++){let De=y[vt].userData.leaf,yn=M_(De?.weight||D.weight||140,Mi[De?.paper||A.paper]?.bulk);if(z[vt]=yn.flex,P){let lt=P.pages[vt+1],Dn=lt.number-1;lt.side<=0?k[Dn]=yn.mass:k[Dn]=(k[Dn]+yn.mass)*.5}else k[vt]=yn.mass}let wt=te.age??ds(0,Ct-(te.branchTime||0)),kt=Se.pleat+Se.cloth+Se.band,Pt=Se.rigid+oe+Fe+ue+Se.steps,Lt=1-kt-(Se.rigid-kt)*.975-.9*Se.steps-.55*Se.cascade-oe*(1-si(1,1.02*J/Te))-Fe*(1-si(1,1.12*J/Te))-ue*(1-si(1,3.2/Te)),dt=Pt>.99999&&ds(Se.strongest,ue,oe,Fe)>.99999&&It===1,Nt=ze&&Ce.settle?wt/Ce.drop:0,St=Ge((Nt-.4)/.6)*ze,fn=ze&&Ce.collisions?Ge((Nt-.1)/.215)*ze:0,Ln=Ge((Te-30)/135);fn&&Se.cloth&&(f.value.x*=1-fn),St&&(st.scale.multiplyScalar(1-St),st.visible=st.visible&&St<.999,f.value.x*=1-St);let Nn=rt+Fe+G+oe+me+Se.total,vs=!!P;for(let vt of We)vt.visible=!1;let cn=Ge((he?.fan||0)+(he?.ring||0));x.value=cn*Re*Ze,ze&&(x.value=ds(x.value,ze)),d.value=Re*Ze*(1-cn),g.value=(he?.glass||0)*d.value,(pe!==xt||et!==mt)&&(xt=pe,mt=et,Ee=Kx(n,pe,et),Ne=n.flatMap(vt=>{let De=Ee[vt[0]-1],yn=Ee[vt.at(-1)-1],lt={...De,x:(De.x+yn.x)*.5,span:vt.length};return vt.map(()=>lt)})),m.value.fromArray(bt.loc).normalize(),p.value.set(bt.key).lerp(V.set(bt.edge),.11),_.value=Ft,v.value=.91*se,c.rotation.set(Pe*Ze,at*Ze,0,"YXZ");let ln=ze&&Ce.collisions?Pt*ze:0;if(c.position.set(0,0,0),je&&ln>0){let vt=je(c.position,0,.5,ln*(1-St),D.weight/140);c.position.set(vt.dx,vt.dy,vt.dz),vt.angle&&c.rotateOnAxis(Ce.axis==="z"?H:Ce.axis==="y"?ve:we,vt.angle)}let Hn=pe<.88,Gn=Hn?si(et*.695,pe*.88):si(1.28,et*1.32,pe*.536),Kn=Ge((Te-32)/100),ir=(P?1.02:1.27)*(1-Kn*(Hn?.18:.07)),mi=si(1,pe/.95),wr=Ge((si(se,It)-.45)/.55),sr=Ge((Te-1)/14),Do=ds(0,Te-(P?16:28))*.5*(1-ki(En*.236))*wr,Hi=1-(1-se)**2,bc=4*se*(1-se),wc=1-.19*rn(Wn*It)**2,Vh=he?.held||he?.hover,Sc=(P?Ne:Ee)[Vh-1],Tc=he?.marks.get(Vh),Uo=0;if(Re>0){le(he);for(let vt of he.marks.values())Uo=ds(Uo,Ge(vt.focus))}for(let vt=0;vt<C;vt++){let De=M[vt],yn=vt+1,lt=De.material.uniforms,Dn=P?.pages[yn],Dt=Dn?Ne[vt]:Ee[vt],ui=Dn?.first||yn,un=Dn?.side||0,Bt=(Dn?.number||yn)-1,os=Bt/ds(1,Te-1),No=he?.marks.get(ui),Hp=he?.selected===ui,Cn=Ge(No?.focus||0),Gp=No?.lift||0,Wp=un&&Hp&&he.crease||0;lt.joinSide.value=un;let tx=Dt.x+(No?.x||0)*Dt.scale,nx=Dt.y+(No?.y||0)*Dt.scale,Bl=Sc&&!he.close?Math.exp(-((Sc.x+(Tc?.x||0)*Dt.scale-tx)**2+(Sc.y+(Tc?.y||0)*Dt.scale-nx)**2)/(Dt.scale**2*9)):0,Fo=r[yn],xi=b[vt],Xp=Hp||Cn||It<.68&&(yn===ke||yn===ke+1);lt.ink.value=Xp&&te.hd?.(yn)||y[vt],lt.otherHalf.value=Xp&&un&&te.hd?.(yn-un)||y[vt-un],lt.verso.value=Xp&&Fo&&te.hd?.(Fo)||y[Fo-1]||y[vt],lt.focal.value=d.value*Cn,lt.defocus.value=Re*Ze*Uo*(1-Cn)*Ge((It-.58)/.42),lt.picked.value=te.pointed===ui?1:Hp&&te.t==null?d.value*(1-Cn)*Ge((It-.7)/.3):0,lt.opacity.value=1,De.material.polygonOffset=!1,lt.proximity.value.set(0,0),lt.flexure.value.set(0,0,0,0),De.material.transparent=g.value>.001,De.material.depthWrite=!De.material.transparent;let Ec=te.anchor===ui,pa=ia(ui-ke)/C,Hh=te.anchor&&!Ec,[ix,sx]=Hh?[.32+.27*pa,.635-.25*pa]:v_(Ce?.lag||0,os,pa,Se.vortex),Vl=ze?k[Bt]:1,vb=ze*(Math.sqrt(Vl)-1)*.52,$t=Ge((It-ix)/sx-vb*rn(Wn*Ge((It-ix)/sx))*.32);De.visible=$t>2e-4;let Gh=!!(!Dn&&No?.back&&Fo),Hl=Ec?un||((Gh?Fo:yn)===ke?-1:1):ui<=ke?-1:1,ma=un?ui<ke?-1:1:Hl,Wh=un?0:Hl,Vr=rn(Wn*$t),ga=os*Wn*2.35-Ct*.66-.91,Gl=ki(ga),rx=.35*rn(Ct*.71+Dt.x*.22+Dt.row*.63),qp=Bt*.604+En*.19,ox=(1-wr)*(1-Ge((Bt-Do)/18)),ax=Kt(si(3,Te*.48),4.72,sr)+.38*rn(Bt*.158+Ct*.55)+ox*3.1,yb=Kt(13-Bt*2,36-(12.4+(Bt-Do)*(P?1.19:.765))*mi,sr),cx=qp-Wn/2;if(te.t!=null){let yt=te.branchTime!=null||te.t<26.9?0:7.643999999999999;R[vt]=Math.round((Bt*.604+yt*.19-Wn/2)/(2*Wn))}else(se===0||se===1&&$t===1||Number.isNaN(R[vt]))&&(R[vt]=Math.round(cx/(2*Wn)));let lx=Hn?17.1:20.1,ux=(os-.5)*lx+.55*rn(ga),hx=3.1*rn(ga)+.41*rn(2*ga+.34),_b=4.05*Gl*Gn*wc,Mb=(Hn?-hx:ux)*Gn*wc,bb=(Hn?ux:hx)*Gn*wc,wb=Dt.x,Sb=Dt.y+rx*.21;Z.set((wb*Y+Mb*ue)*(1-se)+ax*ki(qp)*mi*Hi,(Sb*Y+bb*ue)*(1-se)+ax*rn(qp)*mi*Hi,(rx-Dt.x**2*.008)*Y+(yb-16*ox)*se+_b*ue);let fx=(Y*Dt.scale+se*mi*(P?1.035:1.29)+ue*Gn*wc*ir)*(1-.44*bc),dx=.07*rn(Ct+Dt.row)*Y-.46*se,px=-Dt.x*.015*Y+.2*se,mx=.012*rn(Ct+Dt.x*.21)*Y,gx=0;if(Nn){let yt=(_t,Yn,vi,hi,jn,Sr=0,zn=0,yi=0,Hr=0)=>{Z.x+=_t*Yn,Z.y+=_t*vi,Z.z+=_t*hi,fx+=_t*jn,dx+=Sr*_t,px+=zn*_t,mx+=yi*_t,gx+=_t*Hr};for(let _t of Se.active)_t(Bt,yt);if(rt){let _t=Dt.scale,Yn=si(J,1.74*_t),vi=Dt.x*1.03+rn(Ct*.72+Bt*3.8)*.72*Yn,hi=Dt.y+ki(Ct*.81+Bt*1.19)*.64*Yn,jn=(Math.round(2*Dt.x/(4.58*_t))&2)+(Dt.row&1),Sr=Te<3?1.6*rn(Bt*.45+Ct*.46):_t*((jn-1.5)*2.8+.32*rn(Bt*.45+Ct*.46)),zn=ot.get(ui);if(te.t!=null?zn=null:!zn&&te.cursor&&(zn={x:0,y:0,dx:0,dy:0,t:Ct},ot.set(ui,zn)),zn){let yi=si(.05,ds(0,Ct-zn.t));zn.t=Ct;let Hr=vi-(te.cursor?.x??0)*pe,zo=hi-(te.cursor?.y??0),va=te.cursor?J*65/(1+Hr*Hr+zo*zo)**1.62:0;for(let as of["x","y"])zn["d"+as]=(zn["d"+as]+yi*(va*(as==="x"?Hr:zo)-zn[as]*14))*Math.exp(-yi*3.8),zn[as]+=zn["d"+as]*yi}yt(rt,vi+(zn?.x||0),hi+(zn?.y||0),Sr,_t*.87,.3*ki(Bt+Ct),.29*rn(Ct+Bt*.86),.14*ki(Ct*.62+Bt)+(zn?.x||0)*.13)}let jt=W*J;if(Fe){let _t=Math.floor(Bt/5),Yn=(_t*1.3+Bt*.27)/ds(1,Math.floor((Te-1)/5)*1.3+(Te-1)*.27)-.5;yt(Fe,Yn*4.85*jt,Yn*7.5*jt,Yn*5.7*jt,W*1.42,-.92,.1,-.28)}if(oe){let _t=os-.5;yt(oe,_t*9*jt,_t*5*jt,_t*14*jt,1.72*W,-.42,-.65,.08)}if(G){let _t=pe<et*1.14,Yn=Math.floor(Bt/3),vi=Math.ceil(Te/3),hi=si(3,Te-Yn*3),jn=Bt%3-(hi-1)/2,zn=18+((vi-1)*(.5-.5*ki(Ct*si(.18,5/ds(1,vi-1))))-Yn)*7.9,yi=(_t?3.2:4.48)*(.91+.21*J),Hr=7.98*(_t?et:pe),zo=7.98*(_t?pe:et),va=si(1.14,zo/(_t?4.6:3.26),Hr/((hi-1)*yi+(_t?3.08:4.24))),as=jn*yi*va,Wl=Ge((zn-18)/13)*(zo*.64+va*2.7)*(Yn%2?-1:1);yt(G,_t?Wl:as,_t?as:Wl,zn,va,_t?.32*jn:0,_t?0:-.42*jn)}if(me){let _t=te.placements?.get(ui);_t?yt(me,_t.x*si(1,pe),_t.y,_t.z,_t.scale,0,_t.tilt*Wn/180,_t.angle*Wn/180):yt(me,Dt.x,Dt.y,-.35+rn(Bt*.47)*.3,Dt.scale*.94)}}if(be.setFromEuler(ie.set(dx*$t,px*$t,(mx+(cx-2*Wn*R[vt])*se)*$t)),ue){let yt=lx/(2.35*Wn)+.55*Gl,jt=3.1*Gl+.82*ki(2*ga+.34),_t=-4.05*rn(ga);ee.setFromEuler(de.set(Math.atan2(jt,Math.hypot(yt,_t))*ue*$t,Math.atan2(-yt,-_t)*ue*$t,(.54*Gl+.19*rn(ga+.73))*ue*$t)),Hn&&ee.premultiply(ae.setFromAxisAngle(H,Wn/2*ue*$t)),be.premultiply(ee)}let Xh=rn(Bt*.145+4.4*$t);De.position.set(Kt(Wh,Z.x,$t)+Vr*(ma*(Hn?.31:.92)+.24*Xh),Z.y*$t+Vr*.69*rn(Bt*.112+$t*2),Kt(.084+.025*(1-pa),Z.z,$t)+Vr*(.93+.49*Xh)),De.scale.setScalar(Kt(.984,fx,$t)*(1-(Hn?.21:.07)*Vr)),De.quaternion.setFromEuler(ie.set(0,-Wh*(te.hinge||0)*(1-$t),0)).multiply(be),Vr&&De.rotateY(Vr*(-ma*.62+.17*Xh));let Js=Kt(te.hinge||0,.04*Y+.11*se+.07*ue*(1-Kn)+gx,$t)+Vr*.15*Ke;lt.curl.value=(.13*Y+.33*se+.21*ue+.082*rn(Bt*.17+1.45*Ct))*$t+Vr*ma*.56*Ke,un&&(lt.curl.value*=.45),lt.curl.value*=1-.88*Nn,lt.twist.value=0,lt.twist.value=(.057+.035*ue)*rn(Ct*1.18+Bt*.122)*$t+Vr*.13*Xh*Ke,ue&&P&&!un&&(lt.curl.value*=1-.55*ue,lt.twist.value*=1-ue),lt.shade.value=Kt(.59,1,$t)*(.97-.21*ue*(1-Gl)-.035*ki(Bt*.84)),te.pointed===ui&&(lt.shade.value+=.22);let Ps=Re*$t,xa=0,xx=(te.anchor?Ge((It-.94)/.06):Ge((Ps-.84)/.16))*(1-cn);if(xi.visible=xx>.001&&Cn<.56,De.renderOrder=Ps>.8?2+(No?.order||0)+(Cn>.05?1e6:0):0,Ps>0){let yt=Gp*.56+Bl*.047,jt=Ge(No?.turn||0),_t=rn(jt*Wn),Yn=.012+Dt.scale*(j[ui-1]+.047*Bl),vi=11.4*Cn;Z.set(Kt(tx,0,Cn),Kt(nx,0,Cn),Yn+vi),De.position.lerp(Z,Ps);let hi=Kt(Dt.scale,15.96*up(pe,et,un,Wp,!1)*(1-vi/36),Cn);if(Js=Kt(Js,.018+.04*Cn+.48*Wp,Ps),De.scale.setScalar(Kt(De.scale.x,hi,Ps)),xa=Wn*jt*Ge(Ps),be.setFromEuler(ie.set((-.12*yt-.023*Bl)*(1-Cn),.08*Gp*(1-Cn),.016*rn(Bt*3.1)*(Gp+Bl)*(1-Cn))),De.quaternion.slerp(be,Ps),lt.curl.value=Kt(lt.curl.value,(.013+.006*ki(Bt*7)+yt*.24+_t*.34)*(1-.68*Cn),Ps),lt.twist.value=Kt(lt.twist.value,(.009+.028*Bl)*rn(vt*.28)*(1-Cn),Ps),xi.visible){let jn=si(1,Yn/Dt.scale+Cn*4),Sr=xi.material.uniforms;Sr.width.value=ds(.07,ia(ki(Wn*jt))),Sr.penumbra.value=.067+.54*jn,Sr.opacity.value=(.39-.23*jn)*xx*(1-Ge(Cn/.56))*(1-.65*_t),xi.scale.set(Dt.scale,Dt.scale,1),xi.position.set(De.position.x+Dt.scale*(.029+.22*jn),De.position.y-Dt.scale*(.041+.31*jn),-.04),xi.renderOrder=1}if(Hh){let jn=rn(Wn*$t);De.position.set(Kt(Wh,Z.x,$t)+ma*jn*((un?2.1:1.17)+.46*pa),Z.y*$t+jn*(.28*rn(Dt.row*1.17)+.29*ma),Kt(.078+.042*(1-pa),si(Z.z,1.65),$t)+jn*(.55+.48*pa)),De.scale.setScalar(Kt(.984,Dt.scale,$t)),De.quaternion.setFromEuler(ie.set(0,-Wh*(te.hinge||0),0)).slerp(be,$t),xa=Wn*jt*$t,De.rotateY(-ma*jn*.62),xi.visible&&(xi.position.x=De.position.x+Dt.scale*.03,xi.position.y=De.position.y-Dt.scale*.04),lt.curl.value=Kt(.04,lt.curl.value,$t)+jn*.28*ma*Ke,lt.twist.value*=$t}}if(cn>0&&Ps>0){let yt=Dn?L(he,Te,pe,et,Dn):M0($,he,Bt+1,Te,pe,et),jt=cn*(Hh?Ge(($t-.33)/.67):Ps),_t=Dn?0:Math.sin(Ge(No?.turn||0)*Wn);Dn&&(xa*=1-jt),ge.set(yt.x*(1-Cn),yt.y*(1-Cn),Kt(yt.z+_t*3.25,11.4,Cn));let Yn=15.96*up(pe,et,un,Wp,!0)*(1-11.4/36),vi=Kt(yt.scale,Yn,Cn),hi=Kt((un?.048:yt.curl)*yt.paper+.16*_t,.011,Cn);ce.setFromEuler(ie.set(yt.rx*(1-Cn),yt.ry*(1-Cn),yt.rz*(1-Cn))),Js=Kt(Js,.06*yt.paper+.48*he.crease*yt.fold,jt),De.position.lerp(ge,jt),De.scale.setScalar(Kt(De.scale.x,vi,jt)),jt===1?De.quaternion.copy(ce):(Ue.copy(be).invert().multiply(ce),De.quaternion.multiply(Qe.identity().slerp(Ue,jt))),cn>.5&&(De.renderOrder=Cn>.05?1e6:2),lt.curl.value=Kt(lt.curl.value,hi,jt),lt.twist.value=Kt(lt.twist.value,.03*rn(yn*.48)*(1-Cn)*yt.paper,jt),lt.shade.value=Kt(lt.shade.value,Kt(yt.shade,1,Cn),jt)}let vx=Se.rigid+oe+Fe+ue*Kn*.88;if(vx){let yt=1-vx*$t;lt.twist.value*=yt,lt.curl.value*=yt}if(Se.cloth){let yt=Se.cloth*$t;!un&&Te>1&&De.translateX((Bt===0?1:-1)*De.scale.x*t.x*yt)}if(je&&!Ec&&!Hh&&$t>0&&ln<1){let yt=je(De.position,Bt,os,$t*(1-Ps*.96)*(1-ln),Vl);De.position.x+=yt.dx,De.position.y+=yt.dy,De.position.z+=yt.dz,yt.angle&&(Ce.axis==="x"?De.rotateX(yt.angle):Ce.axis==="z"?De.rotateZ(yt.angle):De.rotateY(yt.angle)),lt.curl.value+=yt.curl,Js+=yt.curl*.45}let Cc=0;if(ze&&$t>0){let yt=ze*$t,jt=Ce.collisions?ds(0,Lt):1,_t=Ct*2.35+Bt*2.39996-.29*Vl,Yn=jt*(.026+Ce.wind*76e-5+Ce.noise*55e-5)*yt/Math.sqrt(Vl);if(De.rotateX(Yn*rn(_t)),De.rotateZ(.43*Yn*ki(_t*.83)),Ce.settle){let zn=b_(wt,Ce.drop,Vl,os),yi=yt*zn.slide;Cc=yt*zn.rest;let Hr=Dt.scale*(.022+zn.hop+1.25*zn.impact);if(De.position.lerp(Z.set(Dt.x,Dt.y,Hr),yi),Se.pleat&&fn){let as=fn*(1-yi)*Se.pleat*Dt.scale,Wl=Te>110?10:Te>40?7:4;De.position.z+=as*(Bt*3%Wl-(Wl-1)*.5)*2.32}let zo=Kt(De.scale.x,si(De.scale.x,Dt.scale*(.73-.17*Ln-.15*Se.pleat)),fn),va=Kt(yi,Ge((yi-.78)/.22),fn);if(De.scale.setScalar(Kt(zo,Dt.scale,va)),De.quaternion.slerp(Q,yi),Js=Kt(Js,.004,yi),lt.curl.value=Kt(lt.curl.value,.008+zn.hop*.24,yi),lt.twist.value*=1-yi,lt.shade.value=Kt(lt.shade.value,1,yi),yi>.6){let as=xi.material.uniforms;xi.visible=!0,as.width.value=1,as.opacity.value=Ge((yi-.6)/.4)*(.16+.22*Cc),as.penumbra.value=.07+.53*(1-Cc),xi.position.set(De.position.x+.028*Dt.scale,De.position.y-.035*Dt.scale,-.04),xi.scale.set(Dt.scale,Dt.scale,1)}}let vi=un||(Bt===0?1:-1),hi=jt*z[vt]*yt*(1-Cc)*Ce.sag*.01,Sr=-.174*(1-2*(De.quaternion.x**2+De.quaternion.y**2))+.048*rn(_t)+(.04+Ce.wind*.0013)*rn(_t*1.6);lt.flexure.value.set(hi*Sr,hi*(.092+.101*ki(_t+vi)),hi*(.063-.124*rn(_t*.81-vi)),vi)}if(Ec){let yt=Ge((1-It)/.29),jt=Ge((It-.145)/.47),_t=te.hinge||0,Yn=Gh?Wn:0,vi=Kt(.984,un?si(1.38,pe*2.15):si(1.86,pe*3.1),jt);Z.set(0,0,.14+_t+4.9*jt),un?(be.setFromEuler(ie.set(-.12*jt,0,0)),Js=Kt(Js,_t+.13*jt,yt)):(Z.x=Hl*(1-.59*jt),be.setFromEuler(ie.set(-.12*jt,-Hl*(_t+.13*jt),0))),De.position.lerp(Z,yt),De.scale.setScalar(Kt(De.scale.x,vi,yt)),De.quaternion.slerp(be,yt),xa=Kt(xa,Yn,yt),De.renderOrder=1000001,lt.curl.value=Kt(lt.curl.value,.086*jt,yt),lt.twist.value*=1-yt,lt.shade.value=Kt(lt.shade.value,1,yt),De.visible=It>.136,Gh&&Fo!==yn&&(lt.verso.value=te.hd?.(Fo)||y[Fo-1])}xa&&De.rotateY(xa);let qh=y[vt].userData.leaf,yx=t.x*(qh?qh.width*.01:1),_x=t.y*(qh?qh.height*.01:1);if(De.scale.x*=yx,De.scale.y*=_x,De.scale.z*=t.x,Se.pleat&&!un&&Te>1&&!Ec){let yt=Bt===0?1:-1;De.rotateY(-yt*Js*Se.pleat*(1-Cc)),De.translateX(yt*De.scale.x*Se.pleat*$t*(1-Cc))}if(xi.visible&&(xi.scale.x*=yx,xi.scale.y*=_x),B&&vs&&un<=0){let yt=-xn/2+.009,jt=un?0:Bt===0?-1:1,_t=lt.curl.value+lt.twist.value*yt,Yn=ia(_t)<1e-4?jt:rn(_t*jt)/_t,vi=ia(_t)<1e-4?0:(1-ki(_t*jt))/_t;if(fe.set(Yn,yt,vi).multiply(De.scale).applyQuaternion(De.quaternion).add(De.position),Fe*Ze>.001&&Bt%5===0){let hi=We[Bt/5],jn=De.scale.y*Fe*Ze;hi.visible=!0,hi.quaternion.copy(De.quaternion),hi.rotateX(Wn/2),hi.scale.set(jn*.64,jn*.33,jn),hi.position.set(0,.24*De.scale.y,0).applyQuaternion(De.quaternion).add(fe)}I.points[Bt].set(0,-.55+1.1*os,.108).lerp(fe,Ze)}if(un&&(lt.twist.value=0,xe(De.position,De.quaternion,un,Js,De.scale.x,lt.curl.value,6e-4*(1-Se.rigid*$t)),xi.visible&&(xi.position.x+=_e.x,xi.position.y+=_e.y,xi.material.uniforms.width.value=ki(Js))),Ec&&It<.53&&It>.078){De.updateWorldMatrix(!0,!1);let yt={sheet:De,side:Hl,reversed:Gh,progress:It,matrix:De.matrixWorld,curl:lt.curl.value,twist:lt.twist.value};Ot=Ot?[Ot,yt]:yt}}let Ol=Ce?.settle&&wt>Ce.drop*.26;if(ze&&Ce.collisions&&St<.999&&(!dt||Ol)){let vt=U.resolve(P,k,ze);if(B&&vs)for(let{index:De,offset:yn}of vt)I.points[De].addScaledVector(yn,ze*Ze),De%5===0&&We[De/5]?.visible&&We[De/5].position.addScaledVector(yn,ze)}let Ac=(.36*ue+.44*se+.57*x.value+.46*Se.total)*Ge((It-.44)/.43),$s=ze?Kt(Ac,Ce.shadows*.0061,ze):Ac;if($s>.001){let vt=ze?U.neighbours(P,m.value,O.copy(c.quaternion).invert()):null;for(let De=0;De<C;De++)M[De].updateMatrix(),F[De].copy(M[De].matrix).invert();for(let De=0;De<C;De++){let yn=M[De],lt=yn.material.uniforms;if(!yn.visible)continue;let Dn=P?.pages[De+1],Dt=Dn?.side>0?-1:0,ui=Te>2?Ge(he?.ring||0)*x.value:0,un=vt?vt.first[De]:Dn?(n[Dn.number-2]||(ui?n.at(-1):null))?.at(Dt)-1:De-1,Bt=vt?vt.second[De]:Dn?(n[Dn.number]||(ui?n[0]:null))?.at(Dt)-1:De+1;if(M[un]?.visible){let os=M[un].material.uniforms;lt.beforeLeaf.value.multiplyMatrices(F[un],yn.matrix),lt.bendPair.value.x=os.curl.value,lt.bendPair.value.y=os.twist.value,lt.neighbourA.value.copy(os.flexure.value),lt.proximity.value.x=$s*(!vt&&Dn?.number===1?ui:1)}if(M[Bt]?.visible){let os=M[Bt].material.uniforms;lt.afterLeaf.value.multiplyMatrices(F[Bt],yn.matrix),lt.bendPair.value.z=os.curl.value,lt.bendPair.value.w=os.twist.value,lt.neighbourB.value.copy(os.flexure.value),lt.proximity.value.y=$s*(!vt&&Dn?.number===Te?ui:1)}}}let mn=Ge((ds(Y,se,ue,Fe,oe,Se.strongest)-.81)/.19),gi=.019*ue+.015*se+.017*Y+.023*Fe+.014*oe+.016*Se.total*W;return I.update(+B*gi*(1-St)*Ge((It-.8)/.18)*(1-Re)*mn,vs?Te:0),Ot}let gt=new Oi;function q(te){te.getWorldDirection(gt).applyQuaternion(be.copy(c.quaternion).invert());for(let pe of M)pe.visible&&!pe.material.transparent&&!pe.renderOrder&&(pe.renderOrder=gt.dot(pe.position))}let Ie=jy(l,M,y);function Ve(te){if(!Ee)return null;let pe=Ie.pick(te);if(!pe)return null;let et=pe.object.userData.page,bt=P?et-P.pages[et].side:r[et]||et,Ft=pe.back?bt:et;return{page:et,facing:Ft,scale:Ee[0].scale,center:pe.object.getWorldPosition(new Oi)}}function Ye(){for(let te of y)te.dispose(),te.image?.tagName==="CANVAS"&&(te.image.width=te.image.height=1);for(let te of e)te?.tagName==="CANVAS"&&(te.width=te.height=1);for(let te of E)te.dispose();for(let te of M)te.material.dispose();Ie.dispose(),u.dispose();for(let te of b)te.material.dispose();Xe.dispose(),ht.dispose(),nt.dispose(),Le.dispose(),ot.clear(),l.dispose(),I.mesh.geometry.dispose(),I.mesh.material.dispose(),c.removeFromParent()}function He(te){let pe=M[te-1];if(!pe?.visible)return null;let et=pe.getWorldPosition(new Oi),bt=P?.pages[te];if(bt?.side){let Ft=M[te-bt.side-1];Ft?.visible&&et.lerp(Ft.getWorldPosition(new Oi),.5)}return et}function ye(te,pe){if(!P||!Ne)return[];let et=Math.min(1,te.aspect);return n.map(bt=>{let Ft=bt[0],Ot=Ne[Ft-1],It=pe.get(Ft)||{page:Ft,x:Ot.x/et,y:Ot.y,z:-.35+rn((P.pages[Ft].number-1)*.47)*.3,angle:0,tilt:0,scale:Ot.scale*.94},Ct=He(Ft);if(!Ct)return null;let En=Ct.project(te);return{page:Ft,x:(En.x+1)*.5,y:(1-En.y)*.5,p:It}}).filter(Boolean)}return{group:c,update:Je,pick:Ve,locate:He,anchors:ye,finish:w,dispose:Ye,frontToBack:q,prints:n.map(te=>te.map(pe=>M[pe-1]))}}var cM=["\u0413\u0430\u043B\u0435\u0440\u0435\u044F","\u0411\u0435\u0437\u0434\u043D\u0430","\u0421\u043A\u0430\u043D\u0435\u0440","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"],Ml=[{name:"\u041B\u0443\u0447",base:4473930,key:16772824,loc:[-3.9,1.39,3.91],power:2.12,sky:14412799,fill:1.06,edge:9156095,rim:.8,bg:1053725,yaw:.37,tilt:.63},{name:"\u041B\u0451\u043D",base:12889229,key:16773086,loc:[-3.4,2.13,3.1],power:1.76,sky:16775935,fill:1.32,edge:14806015,rim:.84,bg:7561547,yaw:-.255,tilt:.757},{name:"\u041A\u043E\u0431\u0430\u043B\u044C\u0442",base:1653661,key:14149631,loc:[2.3,-2.48,3.82],power:2.32,sky:10533887,fill:1.03,edge:4684799,rim:1.56,bg:396850,yaw:.23,tilt:.77},{name:"\u041A\u0438\u043D\u043E\u0432\u0430\u0440\u044C",base:13839897,key:16768974,loc:[-3.46,1.18,2.55],power:2.18,sky:16770009,fill:1.05,edge:16728348,rim:1.34,bg:4460037,yaw:-.18,tilt:.46}];function lM(n,e,t=()=>{},i={x:1,y:1},s=125,r,o,a=Rc(s)){let c=new pl({antialias:!0,powerPreference:"high-performance",alpha:!0});c.shadowMap.enabled=!0,c.shadowMap.type=Gu,c.outputColorSpace=Un;let l=g_(c),u=new ls,h=new ni(25,1,.24,120),f=sM(),d={value:new N},g=new Vt(new bn(460,460),new ti({depthWrite:!1,uniforms:{...f.uniforms,lit:{value:0},visibleGlass:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${uh}
   uniform float lit,visibleGlass;
   void main(){
    vec2 p=gl_FragCoord.xy/bufferSize-.5;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float glow=1.-.44*dot(p,p);
    vec3 surface=mix(vec3(.006,.006,.0065),vec3(.86,.884,.896),lit);
    gl_FragColor=vec4((surface*glow+grain*(.0012+.019*lit))*visibleGlass*handShade(-.05),1.);
    #include <colorspace_fragment>
   }`}));g.position.z=-.42,g.visible=!1,g.renderOrder=-2,u.add(g);let x=B_(e,innerWidth<700,a),m=new _n,p=new _n;m.scale.set(i.x,i.y,i.x),p.scale.copy(m.scale),m.add(x.group),u.add(m,p);let _=new Ba(16777215,11575956,1);_.position.set(0,0,10);let v=new lo,y=new lo;v.castShadow=!0,v.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048),Object.assign(v.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20}),v.shadow.camera.updateProjectionMatrix(),v.shadow.bias=-43e-6,v.shadow.normalBias=.00175;let M=f0(innerWidth<760),T=f0(innerWidth<760,!0),S={value:0},E={value:S_(e)},w={value:Array.from({length:21},()=>new qe)},b={value:new qe(.14,.14)},C={value:0},I={value:0},U={value:Ir.translucency/100},k={value:0},z={value:0};c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!0,y.position.set(1.3,3.9,1.58);let O=new lo(16774889,0);O.position.set(-1.8,1.1,-3.8),u.add(_,v,y,O);let Q=document.createElement("canvas");Q.width=Q.height=512;let Z=Q.getContext("2d");Z.fillStyle="#eee",Z.fillRect(0,0,512,512);let fe=445,be=()=>(fe=Math.imul(fe,1664525)+1013904223>>>0)/4294967296;for(let G of[8,28,100,512]){let oe=document.createElement("canvas");oe.width=oe.height=G;let me=oe.getContext("2d"),A=me.createImageData(G,G);for(let D=0;D<G*G;D++){let B=255*be();A.data.set([B,B,B,255],4*D)}me.putImageData(A,0,0),Z.globalAlpha=G===512?.145:.058,Z.drawImage(oe,0,0,512,512)}let ie=new Us(Q);ie.wrapS=ie.wrapT=Zo,ie.repeat.set(54,54),ie.anisotropy=4;let de=new Vt(new bn(110,110),new dn({roughness:.92,map:ie,bumpMap:ie,bumpScale:.0035}));de.position.z=-.003,de.receiveShadow=!0,u.add(de);let ee=p_(),ae=m_(u,de,i,ee,c),H=new ct,F=O_(e,a),V=l_(x.group,F.group),$=F.group.getObjectByName("\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438");F.group.visible=!1,p.add(F.group);let ce=[],ge={value:new N(1,1,1)},Ue={value:0},Qe={value:0},L={value:new qe},_e={value:1},we={value:null},ve={value:null},Me={value:new ct},xe={value:0},Ee=Array.from({length:4},()=>[]);for(let G of["surface","flux"])for(let oe=0;oe<4;oe++){let me=new Image,A=new On(me);me.src=e.maps[G][oe],A.colorSpace=Un,A.anisotropy=4,Ee[oe].push(me.decode().then(()=>{A.needsUpdate=!0,t()}).catch(()=>{})),ce[oe]||(ce[oe]={}),ce[oe][G]=A}let Ne={},xt={value:0},mt=[];for(let G of["linen","pulp"]){let oe=new Image,me=new On(oe);me.wrapS=me.wrapT=dr,me.anisotropy=6,oe.src=e.surface3[G],mt.push(oe.decode().then(()=>{me.needsUpdate=!0,t()}).catch(()=>{})),Ne[G]=me}let P=new On(Ne.pulp.image),R=new On(Ne.linen.image),j=new On(Ne.pulp.image);for(let G of[P,j,R])G.wrapS=G.wrapT=dr,G.anisotropy=6,mt.push(G.image.decode().then(()=>{G.needsUpdate=!0,t()}).catch(()=>{}));j.repeat.set(4.18,5.852),P.repeat.set(...rp);let re={value:new N(1,0,1)},Ae={value:new ct(16776956)},le={value:new Zt},st={value:null},Xe={value:new N(i.x,i.y,i.x)},ht={value:new N(.4,.45,0)},nt=[],Le=[],We=[],ot=[],it=(G,oe=!1)=>{let me=G.material,A=!!me.userData.paper,D=!!me.userData.back,B=G.name==="\u041D\u0438\u0442\u044C",J=G.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"||G.name==="\u0422\u043A\u0430\u043D\u044C",W=G.name==="\u0422\u0438\u0442\u0443\u043B \u2022 \u043E\u0431\u043B\u043E\u0436\u043A\u0430"||G.name==="\u041F\u0435\u0447\u0430\u0442\u044C",he=G.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")||G.userData.moving===!0,Re=G.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",Te=G.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",Se=G.name==="\u0421\u0433\u0438\u0431\u044B"||G.name==="\u041A\u0440\u0430\u0439",Ce=A&&!he;B&&(me.roughness=.89),A&&(me.userData.sheetStock={value:re.value.clone()},We.push(me),me.roughness=.685,me.bumpMap=P,me.bumpScale=16e-5),(Re||Te||G.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&ot.push(me),W&&(nt.push(me),me.bumpMap=j,me.bumpScale=.032),J&&(G.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"&&Le.push(me),me.bumpMap=R,me.bumpScale=.024,me.roughness=.81);let je=oe?"ground":B?"cotton":J?"case":A?D?he?"turn":"leaf":"under":W?"cover":Se?"fold":Re?"edges":Te?"slip":"board";me.customProgramCacheKey=()=>G.name==="\u0421\u0440\u0435\u0437"?"book-trim":G.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?he?"turnEdge":"pageEdge":je,D&&(me.userData.show={value:0},me.userData.vellum={value:0},me.userData.turning=he),me.onBeforeCompile=Be=>{Object.assign(Be.uniforms,ee,f.uniforms,{stock:me.userData.sheetStock||re,foil:le,plateMap:st,air:d,objectScale:Xe,closingAngle:C,layFlat:I,flatTurn:z,windWeight:{value:Te?G.userData.wind:1}}),(oe||Ce)&&(Be.fragmentShader=Be.fragmentShader.replace("#include <shadowmap_pars_fragment>",Ce?T:M)),Object.assign(Be.uniforms,{pileHeight:b,textureControls:ht,stitches:S,stitchMap:E,paperTrace:w,opacityPaper:U,turnPhase:k,floorTex:we,lightTex:ve,surfaceTex:{value:oe||J?Ne.linen:Ne.pulp},flax:xt,flatRef:ge,layerRise:Ue,caseMode:Qe,raySlope:L,brightness:_e,outerColor:Me,turnLight:xe}),D&&(Be.uniforms.veil=me.userData.vellum,Be.uniforms.reversePrint=me.userData.back,Be.uniforms.reverseAmount=me.userData.show),Be.vertexShader=`uniform vec3 objectScale;varying vec3 worldSheet;varying vec3 bookPoint;varying float paperSpan;
`+Be.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldSheet=(modelMatrix*vec4(transformed,1.)).xyz/objectScale;bookPoint=transformed;paperSpan=abs(position.x);`),!he&&(A||Te||G.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&(Be.vertexShader=`uniform vec3 air;uniform float windWeight;
`+Be.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float freeTip=smoothstep(.22,1.97,abs(position.x));
     float push=position.x<0.?air.x:air.y;
     float flutter=.66+.34*sin(air.z+position.y*3.+windWeight*2.7);
     transformed.z+=push*freeTip*freeTip*windWeight*flutter;
    `)),Be.fragmentShader=["uniform float layFlat;uniform vec3 textureControls;uniform float stitches;uniform vec4 foil;uniform sampler2D plateMap;",T_,uh,h_,A?op:"",Ce?w_:"",D?"uniform sampler2D reversePrint; uniform float reverseAmount;uniform float veil;":""].join(`
`)+`
`+Be.fragmentShader,(A||W)&&(Be.fragmentShader=Be.fragmentShader.replace("#include <roughnessmap_fragment>",A?V_:E_)),D&&(Be.fragmentShader=Be.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","#ifdef USE_MAP","vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y),1.65).rgb;","float versoDensity=1.-dot(verso,vec3(.2126,.7152,.0722));","float formation=texture2D(surfaceTex,vMapUv*vec2(2.4,3.35)).r-.5;","if(veil>0.){float grazing=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),3.);diffuseColor.a+=min(1.-diffuseColor.a,(.045+.24*textureControls.y)*grazing+.025*formation+.09*textureControls.y);}","diffuseColor.rgb*=mix(vec3(1.),vec3(.08)+.92*verso,reverseAmount*(.76+.24*versoDensity)*(1.-formation*.64));","#endif"].join(`
`))),Be.fragmentShader=Be.fragmentShader.replace("#include <opaque_fragment>",["vec2 coord=worldSheet.xy;","vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));","float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;",...oe?[A_]:["vec2 projection=coord-(worldSheet.z-.123)*raySlope;","vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;","incoming=mix(incoming,vec3(.85),.053)*daylight(projection);","outgoingLight=regular*incoming*brightness;",...A||W?[A?H_:C_,he?`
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
      `:""]:[],...!J&&!B&&!A&&!W?[R_]:[],...Re?[`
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
     `]:[]],tM,oe?iM:nM,...Ce||Te?[`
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
    `]:[],...Re||Te||G.name==="\u0421\u0440\u0435\u0437"||G.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?[d_]:[],"outgoingLight*=gobo(worldSheet);",oe?"if(roomLight.z<.5&&skyInfo.x<.5){outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);}else{"+f_+"outgoingLight*=gobo(worldSheet)*handShade(worldSheet.z);}":A?"outgoingLight=shoulder(outgoingLight*.89)/.922*handShade(worldSheet.z);":"outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);","#include <opaque_fragment>"].join(`
`))}};it(de,!0);for(let G of[x.group,F.group])G.traverse(oe=>{oe.isMesh&&it(oe)});let Je=D_(x.group,F.group,it,i),gt=!0,q="open",Ie=im("open",s,a),Ve=null,Ye=null,He=new Map,ye=P_(x.group,F.group,()=>{pe?.finish(Ye.design.build.corner,ye.file),st.value=ye.mask||null,le.value.w=ye.mask?1:0,Ve&&Fe.update(Ve),c.shadowMap.needsUpdate=!0,t()},r,o),te=new Hu,pe=null,et=Ml[1],bt=0,Ft=!1;n.appendChild(c.domElement);let Ot=new N,It=!1,Ct,En=1,Y=!1,se=0,ue=!1,ke=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4,Pe=1,at=0,Ke=0,Ze=0;function rt(G=1){let oe=Ye?.design,me=et,{x:A,y:D,z:B}=oe?.lamps?oe.key:{x:me.loc[0],y:me.loc[1],z:me.loc[2]};v.position.set(A,D,B),oe?.lamps?y.position.set(oe.rim.x,oe.rim.y,oe.rim.z):y.position.set(1.3,3.9,1.58),v.intensity=me.power*(oe?.lamps?oe.key.gain:1),y.intensity=me.rim*(oe?.lamps?oe.rim.gain:1),L.value.set(A/B,D/B),_e.value=En*G}let Fe={eye(){return Ct},lamps(G){Ye={...Ye,design:{...Ye.design,...G}},rt(),c.shadowMap.needsUpdate=!0},anchors(){return pe?.group.visible?pe.anchors(h,He):[]},lampPoint(G){let oe=Ye.design[G],me=new N(oe.x*.24,oe.y*.24,.16).project(h);return{x:(1+me.x)*.5,y:(1-me.y)*.5}},planePoint(G,oe,me,A=!1){te.setFromCamera(new qe(G*2-1,1-oe*2),h);let D=new Qi(new N(0,0,1),-me);A&&pe&&D.applyMatrix4(pe.group.matrixWorld);let B=te.ray.intersectPlane(D,new N);return B?(A&&pe?(pe.group.worldToLocal(B),B.x/=Math.min(1,h.aspect)):(B.x/=.24,B.y/=.24),B):null},canvas:c.domElement,capture(G=297){let oe=[m,p,pe?.group].filter(me=>me?.visible);for(let me of oe)me.updateWorldMatrix(!0,!0);return h.updateMatrixWorld(!0),{roots:oe,camera:h,focusPoint:Ot,cover:F.group.visible||bt>.5,settings:Ye,mmPerUnit:G/(2.8*i.y),prints:pe?.group.visible?pe.prints:null}},model(G=297){return e_([m,p,pe?.group],Ye,G/(2.8*i.y))},adapt(G,oe,me=!1){if(Y)return;if(!me){Ke=at=0,Pe!==1&&(Pe=1,Fe.resize());return}if(G<=0||G>200||oe-Ze<1200||(at+=G,Ke++,Ke<36))return;let A=at/Ke,D=A>34?Math.max(ke?.625:.75,Pe-.125):A<19?Math.min(1,Pe+.125):Pe;D!==Pe&&(Pe=D,Ze=oe,Fe.resize(),t()),Ke=at=0},output(G,oe,me=!1){if(ue=!!G&&me,Y=!!G,!G){Fe.resize();return}c.setPixelRatio(1),c.setSize(G,oe,!1),f.resize(c),h.aspect=G/oe,h.updateProjectionMatrix()},finish(G,oe){let me=oe.binding;q=oe.bindingType,gt=q==="open"&&Wr(oe),S.value=+gt,Ye=oe;let A=oe.design;He=new Map(A.placed.map(B=>[B.page,B]));let D=["paper","cloth","vinyl","metal","plastic","board"].indexOf(A.skin);ht.value.set(A.fiber/100,A.diffusion/100,D);for(let B of nt)B.bumpMap=D===1?R:j,B.bumpScale=[.032,.04,.004,.006,.003,.075][D],B.metalness=D===3?.34:0;rt(),Ie=Vx(im(q,s,a),A.weight,G),Ie.weight=A.weight,Ie.corner=A.build.corner,V(A.build),le.value.set(["plain","gold","silver","copper","relief","stamp","varnish"].indexOf(A.finish),A.strength/100,A.wear/100,0),p.scale.z=i.x*Ie.depth,p.position.z=se=i.x*(q==="wire"||q==="coil"?.046:q==="japanese"?.012:0),Ie.layFlat=q==="open",I.value=Ie.layFlat?1:0,x.setProfile(Ie),Je(oe,Ie.depth),c.shadowMap.needsUpdate=!0,re.value.set(G.shimmer,G.roughness,G.tooth),Ae.value.setHex(G.color);for(let B of Le)B.color.set(me);for(let B of We)B.color.copy(Ae.value),B.bumpScale=16e-5*G.tooth;for(let B of ot)B.color.copy(Ae.value).multiplyScalar(.978);ye.finish(oe),t()},extras:ye,ready:G=>Promise.all([ye.ready,...mt,...Ee[G]||Ee[1]]),mount(G,oe,me,A){pe?.dispose(),pe=aM(G,oe,{trim:i,reverse:me,leafAt:A,uniforms:{...f.uniforms,stock:re,paperTint:Ae},fibres:Ne.pulp,transmission:U}),pe.finish(Ye.design.build.corner,ye.file),pe.group.visible=!1,u.add(pe.group)},hands:f.hands,step:G=>{let oe=ye.step(G),me=ae.step(G,Ye?.design.stage);return(oe||me&&Ye?.design.stage.float)&&(c.shadowMap.needsUpdate=!0),f.step(G)||oe||me},leafAt(G,oe){te.setFromCamera(new qe(2*G/innerWidth-1,1-2*oe/innerHeight),h);let me=pe?.pick(te);if(!me)return null;let A=me.center.project(h);return{page:me.page,facing:me.facing,scale:me.scale,x:(1+A.x)*innerWidth/2,y:(1-A.y)*innerHeight/2}},unmount(){pe?.dispose(),pe=null},maxAnisotropy:c.capabilities.getMaxAnisotropy(),resize(){Y||(c.setPixelRatio(Pe*Math.min(devicePixelRatio||1,2,Math.sqrt(6e6/innerWidth/innerHeight))),c.setSize(innerWidth,innerHeight,!1),f.resize(c),h.aspect=innerWidth/innerHeight,h.updateProjectionMatrix())},update(G){Ve=G,ye.front&&(G={...G,cover:ye.front}),(ye.art("frontEnd")||ye.art("rearEnd"))&&(G={...G},G.firstSpread&&ye.art("frontEnd")&&(G.left=ye.art("frontEnd")),G.lastSpread&&ye.art("rearEnd")&&(G.right=ye.art("rearEnd"))),x.update(G),ye.update(G),x.sampleBlock(b.value),F.cover(G.cover),Ue.value=G.binding?0:G.open,c.shadowMap.needsUpdate=!0,U.value=G.translucency??Ir.translucency/100,k.value=G.turn==null?0:1,z.value=+(Ie.layFlat&&G.turn!=null&&!G.open&&!G.curve&&!G.foldL&&!G.foldR&&!G.turnFold&&!G.batch?.length&&!G.leftLeaf&&!G.rightLeaf&&!G.turnLeaf&&!Ye.design.ribbon&&!Ye.design.stage.float),k.value&&x.sampleLeaf(w.value),xe.value=G.turn==null?0:Math.sin(Math.PI*G.turn);for(let me of x.group.children){let A=me.material?.userData;if(A?.sheetStock){A.turning&&(me.receiveShadow=!z.value);let D=me.material.map?.userData.leaf,B=Mi[D?.paper]||Mi[Ye.paper];A.sheetStock.value.set(B.shimmer,B.roughness,B.tooth),me.material.color.setHex(B.color),me.material.bumpScale=16e-5*B.tooth}A?.show&&(A.show.value=A.back.value&&!A.vellum.value&&!me.material.map?.userData.raw?U.value*(A.turning?.062+.245*xe.value:.06):0)}},light(G,oe){f.light(G),G>=4&&(G=1);let me=Ml[G];et=me,En=oe,_e.value=oe,xt.value=G===1?1:0;let A=de.material;A.bumpMap=G===1?Ne.linen:ie,G===1&&A.bumpMap.repeat.set(124.3,124.3),A.bumpScale=G===1?.09:.047,A.needsUpdate=!0,we.value=ce[G].surface,ve.value=ce[G].flux,L.value.set(me.loc[0]/me.loc[2],me.loc[1]/me.loc[2]),Me.value.set(me.bg),v.shadow.radius=[1.42,3.55,2.65,2.94][G],c.shadowMap.needsUpdate=!0,_.color.set(me.sky),_.groundColor.set(me.base).lerp(new ct(14931660),.45),_.intensity=me.fill,v.color.set(me.key),v.position.set(...me.loc),v.intensity=me.power,y.color.set(me.edge),y.intensity=me.rim;let D=new ct(me.key).multiplyScalar(me.power*v.position.z/v.position.length());D.add(new ct(me.sky).multiplyScalar(me.fill)),D.add(new ct(me.edge).multiplyScalar(me.rim*y.position.z/y.position.length())),ge.value.set(D.r/Math.PI,D.g/Math.PI,D.b/Math.PI),de.material.color.set(16777215),u.background=new ct(me.bg),rt()},hit(G,oe,me=!1,A=0){let D=(Se,Ce)=>(te.setFromCamera(new qe(2*Se/innerWidth-1,1-2*Ce/innerHeight),h),me?F.hit(te):x.hit(te)),B=D(G,oe);if(!B&&A&&(B=D(G+A,oe)||D(G-A,oe)||D(G,oe+A)||D(G,oe-A)),!B)return null;let J=new N(-1.97*i.x,B.point.y,B.point.z).project(h),W=new N(1.97*i.x,B.point.y,B.point.z).project(h),he=(W.x-J.x)*innerWidth*.5,Re=(J.y-W.y)*innerHeight*.5,Te=Math.hypot(he,Re);return{...B,axis:Te>1?{x:he/Te,y:Re/Te,span:Te}:{x:1,y:0,span:innerWidth}}},render(G){let{orbit:oe,open:me,view:A}=G,D=__(G.show,Ye?.design.forces),B=o_(Ye,G.grade,G.background);if(q!==B.bindingType){let mn=Ye;Fe.finish(Mi[mn.paper],B),Ye=mn,Ve&&Fe.update(Ve)}(G.grade||It)&&(a_(B,G.grade,{foil:le,paperTint:Ae,stock:re,paperMaterials:We,trimMaterials:ot,clothMaterials:Le}),Je(B,Ie.depth),It=!!G.grade),f.demo(D,G.sceneTime),rt(G.lightGain??1),d.value.set(...G.wind||[0,0,0]);let J=D?.macro||0,{yaw:W,tilt:he,zoom:Re,panX:Te,panY:Se}=G,Ce=D?.expanded||0,je=Ge(Ce),Be=G.bindingTravel,ze=Be?.shut??D?.shut??0;C.value=ze,ze>0&&d.value.multiplyScalar(1-Ge(ze*3));let wt=!Be&&G.spine||ze>=.999,kt=1-Ge((Ce-.115)/.45),Pt=!wt&&kt>.044;(x.group.visible!==Pt||bt!==ze||kt!==x.group.scale.x)&&(c.shadowMap.needsUpdate=!0),x.shut(ze),bt=ze,m.scale.z=i.x*(1+(Ie.depth-1)*Ge((ze-.67)/.33)),x.group.scale.setScalar(kt),x.group.position.z=-5*(1-kt),O.intensity=oe?2.38:0,u.background=ue?null:H.set(G.background??(oe?0:Me.value));let Lt=ae.prepare(B,ye.art,ye.front||Ve?.cover,i.x*Ie.depth*.184,wt,Ce>.08,oe,ue,G.sceneTime??G.time);m.position.z=Lt.lifted,p.position.z=se+Lt.lifted,m.rotation.set(Lt.pitch,Lt.yaw,0),p.rotation.copy(m.rotation),ue&&c.setClearColor(0,0),x.group.visible=Pt,F.group.visible=!!wt,Qe.value=wt?1:0;let dt=G.photo||document.body.classList.contains("clean")||document.body.classList.contains("studio-clean")||D?.t!=null||!!G.background,Nt=dt?.93:Qh(innerWidth,innerHeight,oe),St=(D?.desk?.level||0)*Ge(Ce)*D?.weights[0]*(1-Ge((D?.desk?.fan||0)+(D?.desk?.ring||0)))||0;g.visible=!ue&&St>.005,g.material.uniforms.lit.value=D?.desk?.glass||0,g.material.uniforms.visibleGlass.value=St;let fn=null;if(pe&&(pe.group.visible=Ce>0,Ce&&(fn=pe.update({...D,options:B,placements:He},h.aspect,dt?.96:Nt,Ye?.design.lamps?{...et,loc:v.position.toArray()}:et,_e.value*(Ye?.design.lamps?.35+.5*Ye.design.key.gain+.15*Ye.design.rim.gain:1)))),x.land(Pt?fn:null),Ft&&(c.shadowMap.needsUpdate=!0),Ft=!!fn&&Pt,fn&&Pt)for(let mn of Array.isArray(fn)?fn:[fn]){let gi=mn.sheet,vt=gi.material;vt.uniforms.opacity.value=Ge((Ce-.35)/.09),Ce<.44&&(gi.visible=Ce>.35,vt.transparent=!0,vt.depthWrite=!1,vt.polygonOffset=!0,vt.polygonOffsetFactor=-2,vt.polygonOffsetUnits=-4),c.shadowMap.needsUpdate=!0}let Ln=Be?ze:+!!G.spine,Nn=Be?.seam??(G.spine?A.seam:0),vs=Be?0:G.spine?A.top:0,cn=Math.max((2.29+.76*vs)/Nt,(3.98-1.62*vs)/h.aspect),ln=qa.lerp,Hn=ln(oe?Math.max(3.52/Nt,3.93/h.aspect):cn,Math.max(.76/Nt,1.34/h.aspect),Nn),Gn=oe?Zx(h.aspect,Nt):Math.max(3.71/Nt,(h.aspect<1?5.22:4.69)/h.aspect),Kn=ln(Gn,Hn,Ln),ir=ln(Kn,Math.max(3.56/Nt,3.93/h.aspect),Be?0:ze)/(2*Math.tan(h.fov*Math.PI/360));if(!Be&&(je||ze)){if(Ce>0){let gi=$x(Re,Ce);Re=gi.zoom,Te*=gi.pan,Se*=gi.pan}let mn=(gi,vt)=>gi+Ai(vt-gi)*(je||ze);W=mn(W,ze?-.61:0),he=mn(he,ze?.67:0),Re=ln(Re,ze?1.05:D.zoom,je||ze),Te=ln(Te,ze?0:D.panX,je||ze),Se=ln(Se,ze?0:D.panY,je||ze)}if(J>0){let mn=Ge(D.t/7);W=ln(W,-1.29+.29*mn,J),he=ln(he,1.351-.125*mn,J)}if(ze>0){let mn=Math.sin(Math.PI*ze);Re*=1-.23*mn,Se+=innerHeight*.085*mn*Math.min(1,h.aspect)}D?.anchor&&(he=Ai(he)*(1-Ge((Ce-.065)/.31)),W=Ai(W)*(1-Ge((Ce-.08)/.41)));let mi=Math.sin(W),wr=Math.cos(W),sr=Math.cos(he),Do=Math.sin(he),Hi=new N(0,-.061,.12+.47*me),bc=A.head||0,wc=q==="knot"||q==="screws"?0:q==="staples"?-.68:q==="japanese"?-.428:-.535;Hi.lerp(new N(-.039-.923*Nn+.158*bc,-.048*(1-Nn)+wc*(Nn-bc)+1.342*bc,.087),Ln),Be||Hi.lerp(new N(-.061,-.048,.087),ze).multiplyScalar(1-je),J>0&&Hi.lerp(new N(-.992,-.82+1.09*Ge(D.t/7.9),.087),J);let Vh=.81+.18*Ge((D?.t||0)/7.9),Sc=wt?p.scale:m.scale;Xe.value.copy(Sc),Hi.multiply(Sc),wt&&(Hi.z+=se,Hi.x-=ye.caseExtension*1.15*i.x,q==="knot"&&(Hi.z+=.041*i.x*(Nn-bc)));let Tc=ir;if(Math.min(i.x,i.y)<.99){let mn=ln(2.12,1.08,Ln)*i.x,gi=1.46*i.y,vt=0;for(let lt of[-mn,mn])for(let Dn of[-gi,gi])for(let Dt of[-.11*i.x,.12*i.x]){let ui=Math.abs(lt*wr+Dn*mi),un=Math.abs((-lt*mi+Dn*wr)*sr+Do*Dt);vt=Math.max(vt,(mi*lt-wr*Dn)*Do+sr*Dt+Math.max(ui/(h.aspect*.89),un/Math.min(.86,Nt))/Math.tan(h.fov*Math.PI/360))}let De=Math.max(2.55,vt),yn=Ge((1-Math.min(i.x,i.y))/.38);Tc=ln(ir,ln(De,ir*Math.max(.47,i.x),Nn),yn)}wt||(Hi.x+=ye.center*i.x*(1-je)),Hi.z+=(Lt.lifted*.72-Lt.shift*.39)*(1-je)*(1-Nn),Tc*=ln(Lt.scale*(wt?1+.7*ye.caseExtension:1),1,Nn);let Uo=ln(ln(Tc,36,je),Math.max(Vh,.49/h.aspect)*Math.max(.47,i.x),J);$&&($.visible=gt&&Uo/Re<2.8),h.up.set(-mi*sr,wr*sr,Do),h.position.set(mi*Do*Uo,-wr*Do*Uo,sr*Uo).add(Hi),h.lookAt(Hi),h.zoom=Re/(1+ye.extension*.52*(1-Ln)*(1-je));let Ol=Y?c.domElement.width:innerWidth,Ac=Y?c.domElement.height:innerHeight;if(h.setViewOffset(Ol,Ac,-Te*Ol/innerWidth,-Se*Ac/innerHeight-(oe&&!dt?18:0),Ol,Ac),G.rig){let mn=G.rig;h.clearViewOffset(),h.position.fromArray(mn.p),h.up.fromArray(om(mn).up),h.lookAt(...mn.t),h.near=.035,h.zoom=zx(mn,h.fov,h.aspect),Ct=mn}else if(h.near=.24,G.measure){let mn=h.position.toArray(),gi=Hi.toArray(),vt=new N(1,0,0).applyQuaternion(h.quaternion),De=om({p:mn,t:gi,r:0}),yn=Math.atan2(vt.dot(new N(...De.up)),vt.dot(new N(...De.right)))*180/Math.PI;Ct=jl({p:mn,t:gi,r:yn,aspect:h.aspect,f:12*h.zoom/Math.tan(h.fov*Math.PI/360)})}let $s=G.rig?new N(...G.rig.t):Hi;if(G.optics?.lock){let{fx:mn,fy:gi}=G.optics;if($s=new N((mn/100-.5)*(wt?2:4)*i.x,(.5-gi/100)*2.8*i.y,(wt?.18:.12)*i.x),!wt&&!Ce){let vt=x.group.getObjectByName(mn<50?"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430"),{uv:De,position:yn}=vt.geometry.attributes,lt=1/0,Dn=0,Dt=mn<50?mn/50:mn/50-1,ui=1-gi/100;for(let un=0;un<De.count;un++){let Bt=(De.getX(un)-Dt)**2+(De.getY(un)-ui)**2;Bt<lt&&(lt=Bt,Dn=un)}$s.fromBufferAttribute(yn,Dn),vt.localToWorld($s)}h.clearViewOffset(),h.lookAt($s)}$s=c_(h,$s,pe,{...G,target:Hi}),pe&&Ce>0&&Ce<1&&!D.anchor&&!St&&pe.frontToBack(h),Ot.copy($s),h.updateProjectionMatrix(),de.visible=Lt.visible&&h.position.z>de.position.z,ae.orient(de.visible),G.sampleOnly||l(u,h,$s,G)}};return Fe.resize(),Fe}function uM(){let n,e,t,i=!1,s={lift:[.26,1350,4200,.12],brush:[.16,3500,1800,.058],fold:[.18,5800,2400,.12],seam:[.49,940,380,.16],land:[.23,1660,550,.2],sweep:[.84,350,3800,.18],shut:[.46,540,125,.31]};function r(o,a=0,c=1){if(!i||!s[o]||n.state!=="running")return;let[l,u,h,f]=s[o],d=n.currentTime,g=n.createGain(),x=n.createStereoPanner(),m=n.createBiquadFilter(),p=n.createBufferSource();m.type="bandpass",m.Q.value=o==="seam"?2.9:.82,m.frequency.setValueAtTime(u,d),m.frequency.exponentialRampToValueAtTime(h,d+l),x.pan.value=Math.max(-.95,Math.min(.95,a));let _=o==="sweep"?.26:o==="lift"?.073:.015;if(g.gain.setValueAtTime(1e-4,d),g.gain.linearRampToValueAtTime(f*c,d+_),g.gain.exponentialRampToValueAtTime(1e-4,d+l),p.buffer=e,p.connect(m).connect(g).connect(x).connect(t),p.start(d,Math.random()*.73,l),o==="shut"||o==="land"){let v=n.createOscillator(),y=n.createGain();v.frequency.setValueAtTime(o==="shut"?123:272,d),v.frequency.exponentialRampToValueAtTime(65,d+.123),y.gain.setValueAtTime((o==="shut"?.14:.022)*c,d),y.gain.exponentialRampToValueAtTime(1e-4,d+.22),v.connect(y).connect(x),v.start(d),v.stop(d+.23)}}return{play:r,get active(){return i},async toggle(){if(!n){n=new AudioContext,t=n.createGain(),t.connect(n.destination),e=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let o=e.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=(Math.random()*2-1)*(.78+.18*Math.sin(a*.0019)+.04*Math.sin(a*.072))}await n.resume(),i=!i,t.gain.setTargetAtTime(+i,n.currentTime,.008),i&&r("lift",-.37)}}}function qC(n,e){let t=0,i=0,s=0,r=0,o=new Float32Array(e),a=n.length/4;for(let h=0;h<a;h++){let f=n[4*h]/255,d=n[4*h+1]/255,g=n[4*h+2]/255,x=n[4*h+3]/255,m=1-x+x*(.2126*f+.7152*d+.0722*g);t+=m,i+=m*m,s+=x*(Math.max(f,d,g)-Math.min(f,d,g));let p=h%e;p&&Math.abs(m-o[p-1])>.13&&r++,h>=e&&Math.abs(m-o[p])>.13&&r++,o[p]=m}let c=Math.min(1,2.4*Math.sqrt(Math.max(0,i/a-(t/a)**2))),l=s/a,u=Math.min(1,r/a*2);return{contrast:c,chroma:l,edges:u,blank:c<=.045&&u<=.025&&l<=.16}}async function hM(n,e){let t=document.createElement("canvas"),i=[];t.width=48,t.height=60;let s=t.getContext("2d",{willReadFrequently:!0});if(!s)return[];for(let r of n){if(!e())return[];s.clearRect(0,0,48,60),s.drawImage(r,0,0,48,60),i.push(qC(s.getImageData(0,0,48,60).data,48)),i.length%20===0&&await new Promise(o=>setTimeout(o,0))}return i}function YC(n,e=Gr,t=!1){let i=(t?42e5:116e5)/n,s=1,r=Math.min(300,Math.floor(Math.sqrt(1125e4/n)));for(;s<r;){let o=Math.ceil((s+r)/2),{w:a,h:c}=Zh(o,e);a*c>i?r=o-1:s=o}return s}function hp(n){n&&typeof n=="object"&&"width"in n&&(n.width=n.height=1)}var ZC=()=>new Promise(n=>setTimeout(n,0));async function fM({total:n,source:e,split:t,fit:i,settings:s,current:r,progress:o,ratio:a=Gr}){let c=cr(n,!1,t),l=new Array(n),u=globalThis.innerWidth<=760||globalThis.navigator?.deviceMemory<=4,h=YC(n,a,u),f=0,d=0,g=performance.now(),x,m=()=>!x&&r();async function p(){performance.now()-g>20&&(g=performance.now(),await ZC())}async function _(){for(;m()&&d<c.length;){let y=c[d++],M=new Map;for(let T of y){let S=_a(t,T);M.has(S.ix)||M.set(S.ix,[]),M.get(S.ix).push({...S,p:T})}await Promise.all([...M].map(async([T,S])=>{let E;try{if({canvas:E}=await e.render(T,S[0].pair?h*2:h),!m())return;for(let{p:w,pair:b,right:C}of S)l[w-1]=i(E,b,C,h)}catch(w){x=w}finally{hp(E)}})),m()&&o(++f,c.length),await p()}}let v=!1;try{if(await Promise.all(Array.from({length:Math.min(u?2:4,c.length)},_)),x)throw x;if(!m())return;if(s?.vellum?.length){let y=l.slice();try{for(let M of s.vellum){if(!m())return;let T=await Zl(M,h,{split:t,total:n},s,y);try{l[M-1]=Ic(y[M-1],T,s)}finally{Object.values(T).forEach(hp)}await p()}}finally{for(let M of s.vellum)l[M-1]!==y[M-1]&&hp(y[M-1])}}return m()?(v=!0,{rows:c,images:l}):void 0}finally{e.releaseThumbs?.(),v||l.forEach(hp)}}function dM(n,e=!1){let t=Math.max(0,Math.round(n*100)),i=r=>String(r).padStart(2,"0"),s=t%100?","+i(t%100).replace(/0$/,""):"";return e&&t<6e3?Math.floor(t/100)+s+" \u0441":i(Math.floor(t/6e3))+":"+i(Math.floor(t/100)%60)+s}var fp=["1280x720","720x1280","720x720","1920x1080","1080x1920","1080x1080","3840x2160","2160x3840","2160x2160"];var pM=[12,24,25,30,60],b0=[{ratio:"16:9",width:512,height:288},{ratio:"9:16",width:288,height:512},{ratio:"1:1",width:384,height:384}];function mM(n){let[e,t]=n.split("x").map(Number);return e===t?"1:1":e>t?"16:9":"9:16"}function dp(n,e,t=!1){return Math.max(1,Math.ceil(n*e*(t?2:1)-1e-7))}function gM(n){return"Sdvig_"+String(n+1).padStart(6,"0")+".png"}function w0(n,e,t=.5,i=1){let s=n[e],r=n[e+1]-s;if(!Number.isFinite(r)||r<=0)throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u043C\u043E\u043D\u0442\u0430\u0436\u0430.");let o=a=>s+r*Math.max(0,Math.min(.999999,a));return i===1?[o(t)]:Array.from({length:i},(a,c)=>o(c/(i-1)))}var hh=n=>["fan","ring","table","archive"].includes(n),xr=n=>!!n&&(hh(n.kind)||fi.includes(n.kind)),$C=n=>["cover","spine","end","back"].includes(n),JC={cover:[-.59,.68,1.04],back:[Math.PI,Math.PI-.24,.93],spine:[-1.11,1.29,1.26],end:[-2.68,1.13,1.48],spread:[-.23,.62,1.07],over:[0,.01,1.05],open:[-.51,.63,.94],close:[-.51,.63,.94],turn:[-.14,.54,1]},sa=(n,e,t)=>n+(e-n)*t;function xM(n,e){let[t,i,s]=JC[n.kind]||[0,0,1],r=n.camera||{yaw:t,tilt:i,zoom:s,x:0,y:0},o=Ge(e),a=o-.5,c=n.move==="in"?1+.19*o:n.move==="out"?1+.19*(1-o):1;return{yaw:r.yaw+(n.move==="arc"?a*1.05:n.move==="swing"?.34*Math.sin(e*Math.PI):0),tilt:r.tilt+(n.move==="arc"?.1*Math.sin(e*Math.PI):0),zoom:r.zoom*n.zoom/100*c,x:r.x+(n.move==="slide"?a*.23:0),y:r.y}}function vM(n,e,t){let i=n.still?.at??t,s=n.loop?.5-.5*Math.cos(i*2*Math.PI):i,r=(n.rate??100)/100,o=s*Math.min(1,r),a=ar(n.reverse?1-o:o),c=Tr(n.tracks?.book,a),l=Tr(n.tracks?.camera,a),u=n.still?.length??n.seconds,h=n.still?.start??e,f=h+c*u*Math.max(r,1),d=(h+s*u)*(n.bpm||0)/60,g=n.bpm?n.beat/100*Math.exp(-8*(d-Math.floor(d))):0;return{phase:a,progress:s,book:c,camera:l,seconds:u,clock:f,beat:g,age:a*u}}function KC(n,e,t,i){let{index:s,scene:r,progress:o}=Kh(e,t,i),{phase:a,progress:c,book:l,camera:u,clock:h,beat:f,seconds:d}=vM(r,t[s],o),g=Tr(r.tracks?.light,a,!1)*(1+f*.19),x=Tr(r.tracks?.sound,o,!1),m=e[s-1],p=r.still?{kind:r.still.kind,page:r.still.page}:m,_=e[s+1],v=r.kind,y=Math.min(.68,r.seconds*.24),M=xM(r,u),T=r.join==="morph"&&xr(p)&&xr(r),S=T?Ge(c/.67):Ge(c*d/Math.min(d*.42,1.45)),E=r.still||(m&&(T||r.join==="glide")?vM(m,t[s-1],1):null),w=r.still?r.still.pose:E?xM(m,E.camera):null;if((r.join==="glide"||T)&&w){let ie=w;for(let de of Object.keys(M)){let ee=M[de]-ie[de];M[de]=ie[de]+(de==="yaw"||de==="tilt"?Ai(ee):ee)*S}}M.zoom*=1+f*.036;let b=r.join==="fade"&&!r.loop&&!r.still?Ge(o*r.seconds/y):1,C=_?.join==="fade"&&!_.still&&!r.loop&&!r.still?Ge((1-o)*r.seconds/y):1,I={seam:+(v==="end"||v==="spine"),head:+(v==="end"),top:+(v==="back")},U=v==="open"?1-Ge((l-.11)/.78):v==="close"?Ge((l-.11)/.78):0,k=null,z=n.pages[r.page],O=z.first,Q=O,Z=null;if(v==="turn"&&n.rows.length>1){let ie=p?n.pages[p.page].number>z.number:!1,de=z.number===1?-1:z.number===n.rows.length?1:ie?-1:1;Q=n.rows[z.number-1-de][0];let ee=Math.min(.97,2.4/(r.speed/100)/d);Z=Ge((l-.5)/ee+.5)}if(xr(r)){let ie=T?p.kind:v,de=V=>sa(+(ie===V),+(v===V),S),ee=n.pages[T?p.page:r.page].number,ae={sequence:n,paired:!0,level:sa(+hh(ie),+hh(v),S),glass:0,fan:de("fan"),ring:de("ring"),spread:.59,crease:.08,pitch:.23,fanAt:sa(ee,z.number,S),ringAt:sa(ee,z.number,S),marks:new Map,hover:0,selected:O},H=fi.map(V=>sa(+(V===(hh(ie)?"archive":ie)),+(V===(hh(v)?"archive":v)),S)),F=T?sa(E?.age??0,a*d,Ge(c/.4)):a*d;k={t:h,age:F,branchTime:r.still?.start??t[s],clock:T?sa(E?.clock??h,h,S):h,expanded:1,weights:H,travel:(T?sa(E?.book??l,l,S):l)*7.8,zoom:M.zoom,panX:0,panY:0,rx:M.tilt,ry:M.yaw,desk:ae,pointed:0,page:O,anchor:0}}let fe=Fx(r.keys,u),be={...r.grade,material:Tr(r.tracks?.stock,a),cover:Tr(r.tracks?.binding,a),environment:Tr(r.tracks?.set,a),beat:f};return{index:s,s:r,lightGain:g,volume:x,rig:fe,pose:M,view:I,phase:a,lensTime:u,clock:h,grade:be,closed:$C(v),binding:v==="open"||v==="close"?{shut:U,seam:0}:null,frame:k,opacity:Math.min(b,C),target:O,source:Q,turn:Z}}function fh(n,e){let t=Gx(n);return{times:t,duration:t.at(-1),evaluate:i=>KC(e,n,t,i)}}var dh=(n,e,t)=>t&&n>e?Math.max(0,2*e-n):n;function jC(n,e,t,i,s=!1){let o=Math.max(1,Math.min(48e3,Math.round((n.duration*(s?2:1)-t)*48e3))),a=new AudioBuffer({sampleRate:48e3,length:o,numberOfChannels:2}),c=i&&[i.getChannelData(0),i.getChannelData(i.numberOfChannels-1)],l=[a.getChannelData(0),a.getChannelData(1)],u=t+312,h=0;for(let f=0;f<o;f+=240){let d=dh(t+f/48e3,n.duration,s),{scene:g,index:x,progress:m}=Kh(e.scenes,n.times,d),p=Tr(g.tracks.sound,m,!1),_=g.kind==="turn",v=xr(g);for(let y=f;y<Math.min(o,f+240);y++){let M=dh(t+y/48e3,n.duration,s),T=M-n.times[x]-(_?.5*g.seconds-.1:0),S=e.fx&&T>=0?Math.exp(-T*(v?6:15))*Math.min(1,T*42):0;u=Math.imul(u,1664525)+1013904223>>>0;let E=u/2147483648-1;h+=.44*(E-h);let w=S*((E-h)*(_?.16:.07)+(g.kind==="close"?.12*Math.sin(T*410):0)),b=c?Math.floor(M*i.sampleRate)%i.length:0;for(let C=0;C<2;C++)l[C][y]=Math.min(1,Math.max(-1,p*(w+(c?c[C][b]*e.volume/100:0))))}}return a}async function yM(n,{size:e,sound:t,format:i="mp4",loop:s=!1},r,o,a,c,l,u,h){let{Output:f,Mp4OutputFormat:d,WebMOutputFormat:g,BufferTarget:x,CanvasSource:m,AudioBufferSource:p,canEncodeVideo:_,canEncodeAudio:v}=n;if(!fp.includes(e))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0432\u0438\u0434\u0435\u043E.");let[y,M]=e.split("x").map(Number),T=24,S=y*M>3e6?3e7:85e5,E=i==="webm",w=o.duration*(s?2:1),b=E?"vp9":"avc",C=E?"opus":"aac";if(!window.VideoEncoder||!await _(b,{width:y,height:M,bitrate:S}))throw Error("\u041A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 "+(E?"VP9":"H.264")+" \u0432 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C \u0440\u0430\u0437\u043C\u0435\u0440\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 Chrome.");if(S*w*(E?2:1)/8>6e8)throw Error("\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0440\u043E\u043B\u0438\u043A \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043B\u0438\u043D\u043D\u044B\u0439. \u0421\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 HD.");let I=t&&(a.media.music||a.fx);if(I&&(!window.AudioEncoder||!await v(C,{numberOfChannels:2,sampleRate:48e3,bitrate:128e3})))throw Error("\u0412 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043D\u0435\u0442 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0449\u0438\u043A\u0430 "+C.toUpperCase()+". \u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u0443\u0439 \u0431\u0435\u0437 \u0437\u0432\u0443\u043A\u0430 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.");let U;if(I&&a.media.music){let fe=await fetch(c(a.media.music));if(!fe.ok)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443.");U=await new OfflineAudioContext(2,1,48e3).decodeAudioData(await fe.arrayBuffer())}h();let k=document.createElement("canvas");k.width=y,k.height=M;let z=k.getContext("2d",{alpha:E}),O=new f({format:E?new g:new d,target:new x}),Q=new m(k,{codec:b,bitrate:S,alpha:E?"keep":"discard",keyFrameInterval:2}),Z=I?new p({codec:C,bitrate:128e3}):null;O.addVideoTrack(Q,{frameRate:T}),Z&&O.addAudioTrack(Z),await O.start();try{let fe=dp(w,T);for(let be=0;be<fe;be++)h(),Z&&be%T===0&&await Z.add(jC(o,a,be/T,U,s)),await l(dh(be/T,o.duration,s),y,M,ie=>{z.globalAlpha=1,E?z.clearRect(0,0,y,M):(z.fillStyle="#000",z.fillRect(0,0,y,M)),z.globalAlpha=ie,z.drawImage(r,0,0,y,M)}),await Q.add(be/T,1/T),be%4===0&&(u({progress:Math.floor(be*100/fe)}),await new Promise(ie=>setTimeout(ie,0)));return h(),await O.finalize(),new Blob([O.target.buffer],{type:E?"video/webm":"video/mp4"})}catch(fe){try{await O.cancel()}catch{}throw fe}finally{k.width=k.height=1}}var QC=["1920x1080","2048x2048","2160x3840","3840x2160","4096x4096"],_M=[["cover",!0,0,.01,.98,0,1],["three-quarter",!0,-.59,.66,.85],["back",!0,Math.PI,Math.PI-.17,.97,0,1],["spine",!0,-1.23,1.08,1.06],["edge",!0,1.32,1.24,1.03],["binding",!0,-1.04,1.26,1.16,1],["head",!0,-2.68,1.13,1.55,1,0,1],["spread",!1,0,0,1.05],["left",!1,-.52,.68,1.01],["right",!1,.57,.86,1.01]],pp=n=>new Promise((e,t)=>n.toBlob(i=>{i?.size?e(i):t(Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C PNG. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0435\u043D\u044C\u0448\u0435\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435."))},"image/png"));async function MM({size:n,format:e,alpha:t},i,s,r,o,a,c){if(!QC.includes(n))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438.");let[l,u]=n.split("x").map(Number);if(i.output(l,u,!!t),e==="png")return r(),pp(i.canvas);let h={};for(let[f,[d,g,x,m,p,_=0,v=0,y=0]]of _M.entries()){a(),i.render({open:s,spine:g,yaw:x,tilt:m,zoom:p,panX:0,panY:0,orbit:!1,photo:!0,view:{seam:_,top:v,head:y}});let M=await pp(i.canvas);h[String(f+1).padStart(2,"0")+"-"+d+".png"]=new Uint8Array(await M.arrayBuffer()),o({progress:Math.round((f+1)*99/_M.length)})}return a(),new Blob([c(h,{level:0})],{type:"application/zip"})}function eR(n,e=384*1024*1024){let t=[],i,s,r,o,a=0,c=0;function l(){if(i){if(i.end(),o)throw o;t.push({first:a,last:c,blob:new Blob(r,{type:"application/zip"})}),i=r=null}}function u(h,f){i&&s+f.length>e&&l(),i||(s=0,r=[],a=h+1,i=new n.Zip((g,x)=>{if(g){o=g;return}s+=x.byteLength,r.push(x.length>65536?new Blob([x]):x)})),c=h+1;let d=new n.ZipPassThrough(gM(h));if(i.add(d),d.push(f,!0),o)throw o}return{add:u,finish(){return l(),t}}}async function bM(n,e,t,i,s,r,o){let{fps:a=24,alpha:c,loop:l,size:u,scene:h=-1}=n;if(!pM.includes(a)||!fp.includes(u))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0447\u0430\u0441\u0442\u043E\u0442\u0443 \u0438 \u0440\u0430\u0437\u043C\u0435\u0440 PNG.");if(!Number.isInteger(h)||h<-1||h>=t.times.length-1)throw Error("\u0421\u0446\u0435\u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442.");let[f,d]=u.split("x").map(Number),g=h<0?0:t.times[h],x=h<0?t.duration:t.times[h+1]-g,m=dp(x,a,l),p=document.createElement("canvas");p.width=f,p.height=d;let _=p.getContext("2d",{alpha:c}),v=eR(o);try{for(let y=0;y<m;y++){r();let M=Math.min(x-1e-6,dh(y/a,x,l));await i(g+M,f,d,S=>{_.globalAlpha=1,c?_.clearRect(0,0,f,d):(_.fillStyle="#000",_.fillRect(0,0,f,d)),_.globalAlpha=S,_.drawImage(e,0,0,f,d)});let T=await pp(p);r(),v.add(y,new Uint8Array(await T.arrayBuffer())),s({progress:Math.floor((y+1)*99/m),step:"PNG \xB7 "+(y+1)+" / "+m})}return r(),v.finish()}finally{p.width=p.height=1}}var gp=5,C0=2,mp=gp+1,E0=new bn(2,xn,gp,C0),AM=E0.attributes.position,ph=new Yt(new Float64Array(AM.array.length),3),EM=[],R0=[];for(let n=0;n<E0.index.count;n+=3)EM.push(Array.from(E0.index.array.subarray(n,n+3)));for(let n=0;n<gp;n++)for(let e of[0,C0*mp])R0.push([e+n,e+n+1]);for(let n=0;n<C0*mp;n+=mp)for(let e of[0,gp])R0.push([e+n,e+n+mp]);function tR(n,e){let t=n.material.uniforms;ec(AM,ph,null,t),ph.applyMatrix4(n.matrixWorld),tc(ph,t.cloth.value);let i=Array.from({length:ph.count},(u,h)=>new N().fromBufferAttribute(ph,h)),s=new Ms().setFromPoints(i),r=new N(0,0,1).transformDirection(n.matrixWorld),o=i.map(u=>r.dot(u)),a=Math.min(...o),c=Math.max(...o);return{points:i,bounds:s,separate:u=>u.points.every(h=>r.dot(h)>c+1e-6)||u.points.every(h=>r.dot(h)<a-1e-6),spread:e,page:n.userData.page}}var S0=new Jo,nR=new N,T0=new Qi;function wM(n,e){for(let[t,i]of R0){let s=n.points[t],r=n.points[i];S0.origin.copy(s),S0.direction.subVectors(r,s).normalize();for(let[o,a,c]of EM){let l=e.points[o],u=e.points[a],h=e.points[c];T0.setFromCoplanarPoints(l,u,h);let f=T0.distanceToPoint(s),d=T0.distanceToPoint(r);if(!(f*d>=0||Math.min(Math.abs(f),Math.abs(d))<1e-6)&&S0.intersectTriangle(l,u,h,!1,nR))return!0}}return!1}function iR(n){return n.flatMap((e,t)=>e.filter(i=>i.visible).map(i=>tR(i,t)))}function sR(n,e=24){let t=[];n.sort((i,s)=>i.bounds.min.x-s.bounds.min.x);for(let i=0;i<n.length;i++){let s=n[i];for(let r=i+1;r<n.length;r++){let o=n[r];if(o.bounds.min.x>s.bounds.max.x)break;if(!(s.spread===o.spread||!s.bounds.intersectsBox(o.bounds)||s.separate(o)||o.separate(s))&&(wM(s,o)||wM(o,s))&&(t.push(s.page<o.page?[s.page,o.page]:[o.page,s.page]),t.length>=e))return t}}return t}function SM(n,e){let t=63,i=0;for(let s of n){let r=rR.set(s.x,s.y,s.z,1).applyMatrix4(e),o=r.w*1.001,a=(r.x<-o?1:0)|(r.x>o?2:0)|(r.y<-o?4:0)|(r.y>o?8:0)|(r.z<-r.w?16:0)|(r.z>r.w?32:0);if(t&=a,i|=a,i&&!t)return"crop"}return t?"out":i?"crop":null}var rR=new Zt,mh=new N,A0=new At,TM=new At;function*oR(n){let{position:e}=n.geometry.attributes;if(n.userData.grid){let[t,i]=n.userData.grid;for(let s=0;s<=t;s++)yield mh.fromBufferAttribute(e,s),yield mh.fromBufferAttribute(e,i*(t+1)+s);for(let s=1;s<i;s++)yield mh.fromBufferAttribute(e,s*(t+1)),yield mh.fromBufferAttribute(e,s*(t+1)+t)}else{let t=Math.max(1,Math.floor(e.count/2e3));for(let i=0;i<e.count;i+=t)yield mh.fromBufferAttribute(e,i)}}function CM({camera:n,prints:e,roots:t,cover:i}){let s=new Set,r=new Set,o=(c,l)=>{c==="crop"?s.add(l):c==="out"&&r.add(l)};n.updateMatrixWorld(!0),A0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let a=[];if(e){let c=iR(e);for(let l of c)o(SM(l.points,A0),l.page);a=sR(c)}else for(let c of t)c?.visible&&c.traverseVisible(l=>{if(!l.isMesh||!l.geometry?.attributes.position||!l.material?.visible||l.material.side===di||l.name==="\u041F\u0435\u0447\u0430\u0442\u044C"&&!i)return;let u=l.material.map?.userData?.page;!u&&!l.userData.grid&&!l.userData.cover||!u&&l.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439"||(TM.multiplyMatrices(A0,l.matrixWorld),o(SM(oR(l),TM),u||"\u0431\u043B\u043E\u043A"))});return{crop:[...s],out:[...r].filter(c=>!s.has(c)),collisions:a}}function aR(n,e){let t=document.createElement("canvas");t.width=n.width,t.height=n.height;let i=t.getContext("2d",{alpha:!1});i.globalAlpha=e,i.drawImage(n,0,0);let s=t.toDataURL("image/webp",.94);return t.width=t.height=1,s}async function I0(n,e,t,i,s,r){let{index:o=0,at:a=.5,samples:c=1,size:l,format:u,scene:h=-1}=n,f=u==="inspect",d=t?t.times.length-1:0,g=f?b0:b0.filter(T=>T.ratio===mM(l));if(!g.length||!Number.isFinite(a)||!Number.isInteger(o)||o<0||o>=Math.max(1,d))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438.");let x=t?f&&[1,5,11].includes(c)?c:3:1,m=h<0?0:h,p=t?w0(t.times,o,a)[0]:0,_=[];if(f&&_.push({index:o,t:p,preview:!0}),x>1)for(let T=m;T<(h<0?d:h+1);T++)for(let S of w0(t.times,T,a,x))(!f||Math.abs(S-p)>1e-6)&&_.push({index:T,t:S,preview:!1});let v=[],y=[],M=0;for(let{index:T,t:S,preview:E}of _){r();for(let{ratio:w,width:b,height:C}of g){let I={index:T,t:S,at:t?(S-t.times[T])/(t.times[T+1]-t.times[T]):0,ratio:w};await i(S,b,C,U=>{E&&y.push({...I,url:aR(e.canvas,U)});let k=CM(e.capture());(k.crop.length||k.out.length||k.collisions.length)&&v.push({...I,...k})},!E)}M++,s({progress:Math.floor(M*99/_.length),step:"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \xB7 "+M+" / "+_.length}),M%2===0&&await new Promise(w=>setTimeout(w,0))}return{frames:y,issues:v,samples:M*g.length}}var cc=new N,_o=new kn,P0=new N,cR=new At,RM=()=>new Promise(n=>setTimeout(n,0)),lR=new N(1,1,1);function IM(n){let e=[],t=[],i=[],s=[],r=new kn;function o(c,l,u,h){e.push(c),t.push(l.x,l.y,l.z);let f=r.dot(u)<0?-1:1;r.set(f*u.x,f*u.y,f*u.z,f*u.w),i.push(r.x,r.y,r.z,r.w),s.push(h.x,h.y,h.z)}function a(c,l=!1){n.position.fromArray(t),n.quaternion.fromArray(i),n.scale.fromArray(s);for(let[u,h,f]of[["position",t,3],["quaternion",i,4],["scale",s,3]]){if(!h.some((x,m)=>Math.abs(x-h[m%f])>1e-6)&&!(l&&u==="position"))continue;let g=f===4?oo:co;c.push(new g(n.uuid+"."+u,e,h))}}return{node:n,sample:o,addTracks:a}}function uR(n,e,t){let i=n.geometry,s=i.attributes.position,r=[],o=[],a=[],c=[],l=e.material.uniforms?.ink,u=i.sourceIndices,h=-1;function f(g){let x=e.geometry.attributes.position;if(!l&&h===x.version)return;h=x.version;let m=s.clone();if(l){let v=e.material.uniforms;ec(t.attributes.position,m,null,v),v.cloth.value.x>.001&&(m.applyMatrix4(e.matrixWorld),tc(m,v.cloth.value),m.applyMatrix4(cR.copy(e.matrixWorld).invert()))}else if(u)u.forEach((v,y)=>m.copyAt(y,x,v));else if(x.count===m.count)m.copyArray(x.array);else return;let p=(v,y)=>v.array.some((M,T)=>Math.abs(M-y.array[T])>1e-5);if(r.push(g),!p(m,s)){o.push(-1);return}if(c.length&&!p(m,c.at(-1))){o.push(c.length-1);return}let _=new An;_.setIndex(i.index),_.setAttribute("position",m),_.computeVertexNormals(),o.push(c.length),c.push(m),a.push(_.attributes.normal),_.dispose()}function d(g){if(!c.length)return;i.morphAttributes.position=c,i.morphAttributes.normal=a,n.updateMorphTargets();let x=o.flatMap(m=>c.map((p,_)=>+(_===m)));g.push(new ro(n.uuid+".morphTargetInfluences",r,x))}return{record:f,finish:d}}function hR(n,e,t){let i=n.material.uniforms?.ink,s=new _n;s.name=n.name||"\u0414\u0435\u0442\u0430\u043B\u044C";let r=IM(s),o=[];for(let a of i?[!1,!0]:[!1]){let c=Qd(n,e,a,!0,t);if(!c)return;s.add(c),(i||n.userData.grid||n.name==="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442"||n.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"||n.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432")&&o.push(uR(c,n,t))}return{node:s,keys:r,bends:o,object:n,active:!1}}function fR(n,e,t,i,s){let{object:r,keys:o,bends:a}=n;r.matrixWorld.decompose(cc,_o,P0),_o.normalize();let c=Math.max(0,e-s*.001);if(t){if(!n.active&&e>0&&(n.seen||o.sample(0,cc,_o,L0),o.sample(c,cc,_o,L0)),o.sample(e,cc,_o,P0),i||!n.active)for(let l of a)l.record(e);n.seen=!0}else n.active&&(o.sample(c,cc,_o,P0),o.sample(e,cc,_o,L0));n.active=t}var L0=new N;function dR(n,e,t,i,s,r){let o=cc.subVectors(e.position,t),a=o.length()/e.zoom;o.multiplyScalar(1/e.zoom).add(t);let c=e.view;if(c?.enabled){let l=a*2*Math.tan(e.fov*Math.PI/360);o.add(new N(c.offsetX/c.fullWidth*l*e.aspect,-c.offsetY/c.fullHeight*l,0).applyQuaternion(e.quaternion))}o.applyQuaternion(s).multiplyScalar(i),_o.multiplyQuaternions(s,e.quaternion).normalize(),n.sample(r,o,_o,lR)}async function PM({scene:n=0,ratio:e="16:9"},t,i,s,r,o,a){if(!Number.isInteger(n)||n<0||n>=i.times.length-1)throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0446\u0435\u043D\u0443 \u0434\u043B\u044F 3D-\u043C\u043E\u0434\u0435\u043B\u0438.");let[c,l]=e==="9:16"?[216,384]:e==="1:1"?[288,288]:[384,216],u=i.times[n],h=i.times[n+1]-u,f="Sdvig \xB7 "+(n+1),d=new ls,g=new _n,x=new ni(25,c/l,.001,100);g.name=f,g.rotation.x=-Math.PI*.5,x.name="StudioCamera",d.add(g,x);let m=IM(x),p=[],_=new Map,v=Math.ceil(h*16),y=new Ci(2,xn,ta,12,8,1),M=new Map,T=1536;try{for(let w=0;w<=v;w++){o();let b=h*w/v;await s(u+Math.min(b,h-1e-5),c,l,()=>{let{roots:C,mmPerUnit:I,camera:U,focusPoint:k,settings:z,prints:O}=t.capture(a);O&&(T=768);let Q=I*.001;g.scale.setScalar(Q),dR(m,U,k,Q,g.quaternion,b);let Z=new Set,fe=O?8:16,be=w===0||Math.floor(w*fe/v)!==Math.floor((w-1)*fe/v);for(let ie of C)ie.traverseVisible(de=>{if(!de.isMesh||de.isInstancedMesh||!de.geometry||!de.material.visible||de.name==="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438")return;let ee=de.material.uniforms?.ink;if(de.material.isShaderMaterial&&!ee&&de.name!=="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442")return;let ae=de.uuid+"-"+(de.material.map?.uuid||""),H=_.get(ae);if(!H){let F;if(ee){let V=de.material.uniforms.joinSide.value||1,$=z.design.build.corner*.0032;M.has(V)||M.set(V,$?tp(y,V,$,xn):y),F=M.get(V)}if(H=hR(de,z,F),!H)return;_.set(ae,H),g.add(H.node)}Z.add(H)});for(let ie of _.values())fR(ie,b,Z.has(ie),be,h/v)},!0),w%3===0&&(r({progress:Math.floor(78*w/v),step:"\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \xB7 "+(w+1)+" / "+(v+1)}),await RM())}if(o(),!_.size)throw Error("\u0421\u0446\u0435\u043D\u0430 \u043D\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0435\u0439.");m.addTracks(p,!0);for(let{keys:w,bends:b}of _.values()){w.addTracks(p);for(let C of b)C.finish(p)}d.updateMatrixWorld(!0),r({progress:82,step:"\u0423\u043F\u0430\u043A\u043E\u0432\u043A\u0430 GLB"}),await RM(),o();let S=new Bu(f,h,p),E=await new fo().parseAsync(d,{binary:!0,animations:[S],maxTextureSize:T});if(o(),!E.byteLength)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u043F\u0430\u043A\u043E\u0432\u0430\u0442\u044C GLB.");return new Blob([E],{type:"model/gltf-binary"})}finally{g.traverse(S=>{S.isMesh&&(S.material.map?.userData.poseOnly&&S.material.map.dispose(),S.geometry.dispose(),S.material.dispose())});for(let S of new Set([y,...M.values()]))S.dispose();d.clear()}}var gh=(...n)=>Uint8Array.of(...n),D0=n=>[n&255,n>>>8&255],LM=n=>new TextEncoder().encode(n);function pR(n){let e=n.length/4,t=new Uint32Array(32768),i=new Uint8Array(32768),s=[new Uint32Array(32768),new Uint32Array(32768),new Uint32Array(32768)],r=new Uint16Array(e),o=[];for(let h=0;h<e;h++){let f=4*h,d=n[f]>>3<<10|n[f+1]>>3<<5|n[f+2]>>3;t[d]++||o.push(d);for(let g=0;g<3;g++)s[g][d]+=n[f+g];r[h]=d}let a=h=>{let f=0,d=[31,31,31],g=[0,0,0];for(let p of h){f+=t[p];for(let _=0;_<3;_++){let v=p>>_*5&31;v<d[_]&&(d[_]=v),v>g[_]&&(g[_]=v)}}let x=g.map((p,_)=>(p-d[_])*[.8,1.1,1][_]),m=Math.max(...x);return{values:h,count:f,shift:x.indexOf(m)*5,score:m*Math.sqrt(f)}},c=[a(o)];for(;c.length<256;){let h=0;for(let _=1;_<c.length;_++)c[_].score>c[h].score&&(h=_);let{values:f,count:d,shift:g,score:x}=c[h];if(!x)break;f.sort((_,v)=>(_>>g&31)-(v>>g&31));let m=0,p=0;for(;p<f.length-1&&m<d*.5;)m+=t[f[p++]];c[h]=a(f.slice(0,p)),c.push(a(f.slice(p)))}let l=new Uint8Array(768);for(let h=0;h<c.length;h++){let{values:f,count:d}=c[h];for(let g of f)i[g]=h;for(let g=0;g<3;g++)l[h*3+g]=Math.round(f.reduce((x,m)=>x+s[g][m],0)/d)}let u=new Uint8Array(e);for(let h=0;h<e;h++)u[h]=i[r[h]];return{palette:l,pixels:u}}function mR(n){let e=[],t=9,i=0,s=0,r=258,o=h=>{for(i|=h<<s,s+=t;s>=8;)e.push(i&255),i>>>=8,s-=8};o(256);let a=new Map,c=n[0];for(let h=1;h<n.length;h++){let f=n[h],d=c<<8|f,g=a.get(d);if(g!==void 0){c=g;continue}o(c),r<4096?(a.set(d,r++),r>1<<t&&t<12&&t++):(o(256),a.clear(),r=258,t=9),c=f}o(c),r===1<<t&&t<12&&t++,o(257),s&&e.push(i&255);let l=new Uint8Array(e.length+Math.ceil(e.length/255)+1),u=0;for(let h=0;h<e.length;h+=255){let f=Math.min(255,e.length-h);l[u++]=f,l.set(e.slice(h,h+f),u),u+=f}return l}function gR(n,e){let t=[...D0(n),...D0(e)],i=[LM("GIF89a"),gh(...t,112,0,0,33,255,11),LM("NETSCAPE2.0"),gh(3,1,0,0,0)],s=0;return{add(r,o){let{palette:a,pixels:c}=pR(r),l=mR(c);if(i.push(gh(33,249,4,4,...D0(o),0,0,44,0,0,0,0,...t,135),a,gh(8),l),s+=l.byteLength+800,s>235e6)throw Error("GIF \u0431\u043E\u043B\u044C\u0448\u0435 235 \u041C\u0411. \u0423\u043C\u0435\u043D\u044C\u0448\u0438 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0441\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437.")},finish(){return new Blob([...i,gh(59)],{type:"image/gif"})}}}async function DM({size:n,loop:e},t,i,s,r,o){if(!["480x270","640x360","360x640","480x480"].includes(n))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440 GIF.");let[a,c]=n.split("x").map(Number),l=12,u=document.createElement("canvas");u.width=a,u.height=c;let h=u.getContext("2d",{alpha:!1,willReadFrequently:!0}),f=i.duration*(e?2:1),d=Math.ceil(f*l);if(d>1440)throw Error("\u0414\u043B\u044F GIF \u0441\u043E\u043A\u0440\u0430\u0442\u0438 \u043F\u043E\u043A\u0430\u0437 \u0434\u043E \u0434\u0432\u0443\u0445 \u043C\u0438\u043D\u0443\u0442 \u0441 \u0443\u0447\u0451\u0442\u043E\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u0430.");let g=gR(a,c);try{for(let x=0;x<d;x++){o();let m=x/l;await s(m>i.duration?f-m:m,a,c,p=>{h.globalAlpha=1,h.fillStyle="#000",h.fillRect(0,0,a,c),h.globalAlpha=p,h.drawImage(t,0,0,a,c)}),g.add(h.getImageData(0,0,a,c).data,Math.round((x+1)*100/l)-Math.round(x*100/l)),x%3===0&&(r({progress:Math.floor(x*100/d)}),await new Promise(p=>setTimeout(p,0)))}return o(),g.finish()}finally{u.width=u.height=1}}var Cl=Gr,Ui=new Map,Hs=0,X=n=>document.getElementById(n),Ti=n=>Array.from(document.querySelectorAll(n)),Ut=(n,e)=>X(n).onclick=e,xR={sun:"M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",crease:"M2 5l10 4 10-4v12l-10 4-10-4ZM12 3v2m0 4v2m0 3v2m0 3v2",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8c2 2 2 6 0 8M19 5a10 10 0 0 1 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",scatter:"M5 8 2 5l4-3 4 5ZM15 9l2-6 5 2-2 6ZM3 15l6-3 3 6-6 3ZM14 15l6-1 1 7-6 1Z",archive:"M2 4h5v7H2ZM10 4h4v7h-4ZM17 4h5v7h-5ZM2 14h5v6H2ZM10 14h4v6h-4ZM17 14h5v6h-5Z",tunnel:"M22 12a10 10 0 1 1-10-10 8 8 0 1 1-8 8 6 6 0 1 1 6 6 4 4 0 1 1 4-4",wave:"M2 9c6-14 14 14 20 0M2 14c6-14 14 14 20 0M2 19c6-14 14 14 20 0",fan:"M10 3h7v17h-7zM10 18 5 5l-3 2 6 13M17 7l4 2-3 11",overhead:"M3 4h18v16H3ZM12 4v16M6 8h3m6 0h3M6 11h3m6 0h3",link:"M10 13a5 5 0 0 0 7 .1l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 11a5 5 0 0 0-7-.1L3.9 14A5 5 0 0 0 11 21.1l1.8-1.8",page:"M5 3h10l4 4v14H5ZM14 3v5h5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",spine:"M6 3h12l2 2v14l-2 2H6l-2-2V5l2-2ZM9 3v18M3 7h3m-3 5h3m-3 5h3",box:"M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 10L2.5 7M12 12l9.5-5M12 12v10M7 4.6l9.5 5",read:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",orbit:"M18 9a7 7 0 1 0 1 6M3 12c-5 6 1 9 11 4s11-12 4-10M17 6l3-2m-3 2 3 2",camera:"M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0",upload:"M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 15V3m-5 5 5-5 5 5",hand:"M8 12V5a1.6 1.6 0 1 1 3.2 0v6-8a1.6 1.6 0 1 1 3.2 0v8-6a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7c0 8-10 10-14.3 4.5L2.4 14a1.8 1.8 0 1 1 2.8-2.3L8 14Z",help:"M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",left:"M21 12H3m8-8-8 8 8 8",right:"M3 12h18m-8-8 8 8-8 8",play:"M6 4v16l14-8Z",pause:"M8 5v14m8-14v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",x:"M5 5l14 14M19 5 5 19",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",eye:"M2 12c5-10 15-10 20 0-5 10-15 10-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};function Lh(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+xR[n]+'"/></svg>'}Ti("[data-i]").forEach(n=>{n.insertAdjacentHTML("afterbegin",Lh(n.dataset.i)),n.title&&n.setAttribute("aria-label",n.title)});var vp=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=t,document.head.append(i)});async function vR(){let n=await fetch("viewer/book.bin");if(!n.ok)throw new Error("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043A\u043D\u0438\u0433\u0438");let e=await n.blob();if(new Uint8Array(await e.slice(0,1).arrayBuffer())[0]===123)return JSON.parse(await e.text());if("DecompressionStream"in window)try{return await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json()}catch{console.info("gzip fallback")}return await vp("viewer/zip.js"),JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await e.arrayBuffer()))))}var Oe,$n=1,Ep=()=>{},oi=(n,e,t)=>Math.min(t,Math.max(e,n)),bh=(n,e,t)=>n+(e-n)*t,yR=()=>innerWidth<680&&innerHeight>innerWidth,$e=null,Mt="studio",Ht=1,Sh=null,Sn=!1,qt=1,tt=1,tr=yR(),Wt=1,ai=0,ci=0,ri=.31,li=.54,Tt=!0,ms=!1,Th=!1,yp=0,zt=null,Eo="RB",bo=!0,Gs=0,on=!1,UM,NM,Ah=new Map,Bn=new Map,Al=n=>Ah.get(n)||{amount:0,upper:!1},Mn=()=>Mt==="studio"||Mt==="orbit"||Mt==="spine",Rl=()=>Mt==="read"&&tr,Gt=n=>Oo(Sn,n),pn=n=>Ar(Sn,n),qn=n=>n>=1&&n<=qt,Rs=n=>qn(n)?Rl()?[n]:[pn(Gt(n)),pn(Gt(n)+1)]:[],Co=!1,Cp=()=>$n===1&&pn(Gt(1))===0,yr=()=>$n===1&&!Rl()&&Mt!=="spine"&&!Bi()&&(Co&&tt===1||Cp()&&Gt(tt)===Gt(1)),k0=()=>$n===1&&!yr()&&Gt(tt)===Gt(1),_R=()=>yr()?[1]:Rs(tt).filter(qn),O0={back:{yaw:Math.PI,tilt:Math.PI-.21,seam:0,top:1,zoom:.96},head:{head:1,yaw:-2.68,tilt:1.13,seam:1,top:0,zoom:1.55},case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}},nr=!1,Ws=!1,ua="spread",_h=null,Bi=()=>Mt==="orbit"&&(ua==="case"||ua==="seam");function gc(n){bo=!!n,_h=n?{yaw:ri,tilt:li,ms:0}:null,X("circle").classList.toggle("on",bo),X("circle").setAttribute("aria-pressed",String(bo)),X("circle").title=bo?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442"}function da(n,e=!1){let t=Bi(),i=Zn?.binding||{shut:+t,seam:t?_r.seam:0,panX:ai,panY:ci,yaw:ri,tilt:li,zoom:Wt};ua=n,gc(!1),Zn=null,Ws=!1,kl();let s={spread:{yaw:-.32,tilt:.62,zoom:1.08},reverse:{yaw:-2.97,tilt:2.82,zoom:1.06},case:{yaw:-.61,tilt:.67,zoom:1.03,seam:0,top:0},seam:{...O0.seam,zoom:1.76}}[n],r={...s,panX:0,panY:0};if(Mc("[data-flight]","flight",n),e&&!Mr&&i.shut!==+Bi()){let o={...r,shut:+Bi(),seam:s.seam||0};Zn={ms:0,duration:1080+580*(i.seam+o.seam),from:i,to:o,binding:i}}else e&&!Mr?Zn={ms:0,duration:660,from:{..._r,panX:ai,panY:ci,yaw:r.yaw-Ai(r.yaw-ri),tilt:r.tilt-Ai(r.tilt-li),zoom:Wt},to:r}:(Bi()&&(_r={...s}),{yaw:ri,tilt:li,panX:ai,panY:ci,zoom:Wt}=r,X("zoom").textContent=Math.round(100*Wt)+"%");Tt=!0}var Mr=matchMedia("(prefers-reduced-motion: reduce)").matches,ft=Jx(Mr),K=nv(Mr),Jn=uM(),ne=null,Bs=null,oa=null,wl=0,ha=null,Cs=[0,0,0],xc={rx:0,ry:0,panX:0,panY:0,zoom:1},vn={...xc},aa=null,Xs=null,lc=0;function Dh(n){Xs={from:{...vn},to:n,ms:0},GM(Mr?380:0)}function GM(n){if(!Xs)return;let{from:e,to:t}=Xs,i=Ge((Xs.ms+=n)/380);for(let s in vn)vn[s]=bh(e[s],t[s],i);i===1&&(Xs=null),X("zoom").textContent=Math.round(100*vn.zoom)+"%",Tt=!0}var In=ft.tick(0),rs=null,$i=null,Il=null,Eh=0,Mo=null;function Dl(){Eh&&(Tt=!0),Mo=null,Eh=0}var gs=()=>!!$i||ft.active,Or=()=>gs()||ft.finale;function Rp(){Xs=null,Object.assign(vn,xc),X("zoom").textContent="100%",Tt=!0}function MR(){if(!K.active||!K.close||Xs)return;let n=K.sequence.pages[K.close].side;rM(vn,innerWidth,innerHeight,n,n?K.crease:0,K.browsing,document.body.classList.contains("clean"))}function WM(n,e=innerWidth/2,t=innerHeight/2){Xs=null;let i=oi(n,.42,7),s=i/vn.zoom;vn.panX=vn.panX*s+(e-innerWidth/2)*(1-s),vn.panY=vn.panY*s+(t-innerHeight/2)*(1-s),vn.zoom=i,X("zoom").textContent=Math.round(100*i)+"%",Tt=!0}function Nr(){let n=gs(),e=ft.goal==="closed";document.body.classList.toggle("performing",n),document.body.classList.toggle("ending",e),X("formations").hidden=!n,X("showplay").hidden=!n||K.active||!!ha,Ul(),X("motion").disabled=!!$i||ft.goal!=="out",$i?X("motion").textContent=(rs?.count||0)+" / "+(rs?.length||cr(qt,!1,Sn).length):X("motion").innerHTML=Lh(ft.moving?"pause":"play")+(ft.moving?"\u041F\u0430\u0443\u0437\u0430":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C");let t=$i||(K.active?K.layout:ft.target),i=t==="glass"?"table":t;X("spatial").value=_p.matches||Object.hasOwn(rr,i)?i:"",Mc("[data-form]","form",i),n||(X("zoom").textContent=Math.round(100*Wt)+"%"),X("stage").style.opacity=In.dark?String(1-In.dark):"",Tt=!0}function B0(n=!1){Il=null,Dl(),ne&&yc(),aa=Xs=null,vc(),K.reset(),Bs=null,wl=0,oa=null,ha=null,Fl(!1),$i=null,ft.reset(),In=ft.tick(0),n&&(rs=null,$e?.unmount()),Nr()}function Uh(){if(rs)return rs.ready;let n=rs={count:0,length:cr(qt,!1,Sn).length};return n.ready=fM({total:qt,source:Sh,split:Sn,fit:bp,ratio:Cl,settings:Oe.settings,current:()=>rs===n,progress:(e,t)=>{n.count=e,$i&&(X("motion").textContent=e+" / "+t),ne?.loading&&(X("time40").textContent=e+" / "+t)}}).then(e=>!e||rs!==n?!1:(n.sequence=Dc(e.rows),Oe.preview&&(n.proofs=e.images),$e.mount(e.rows,e.images,Array.from({length:qt+1},(t,i)=>tv(i,qt,Sn)),t=>Ui.get(t)),!0)).catch(e=>(rs===n&&(rs=null,console.warn("\u0420\u0430\u0437\u043B\u0451\u0442",e)),!1)),n.ready}function V0(n=!1){return!$e||!Mn()||on||zt||Ni.active()?!1:(ms&&Ur.resume(),br(!1),ex(),Zs("tweak"),Zs("help"),Mt!=="orbit"&&Oh("orbit"),zp(),gc(!1),Bi()&&da("spread",n),wo(""),Ws=!1,kl(),!0)}async function Br(n=ft.target,e=null){if(ne||K.active&&n===K.layout||!K.active&&!$i&&ft.goal==="out"&&n===ft.target||(vc(),!V0(!0)))return;Il=null,Dl();let t=So();K.leave(),Bs=null,ha=aa=null,$i=n,ft.active?Dh(e?.view||xc):Rp(),Nr();let i=await Uh();$i!==n||Mt!=="orbit"||($i=null,i?(K.sequence=rs.sequence,eu(n)?(K.enter(n,t,qt),Nl(K.selected),wo(ef(n)?"\u0422\u044F\u043D\u0438 \u0432\u0431\u043E\u043A \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 \u0432\u0432\u0435\u0440\u0445 \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \xB7 F \u2014 \u0441\u0433\u0438\u0431":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u043B\u044E\u0431\u0443\u044E \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \xB7 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F \u2014 \u0441\u0433\u0438\u0431"),ft.show("archive")):(ft.show(n,e),wo((n==="wave"?"\u0422\u044F\u043D\u0438 \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u043B\u043D\u044B":n==="tunnel"?"\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445 \u0438\u043B\u0438 \u0432\u043D\u0438\u0437":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u0444\u043E\u043D \u0434\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F")+" \xB7 \u043A\u043B\u0438\u043A \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442")),Zn?.binding?Zn.release=!0:Jn.play("sweep",-.18)):Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u0440\u0430\u0437\u043B\u0451\u0442."),In=ft.tick(0),Nr(),Vn(!0))}function Ro(n=!1,e=!1){ne||!Or()&&!n||(vc(),V0()&&(Dl(),Il=null,K.active&&(K.selected===Lo(tt)&&(ha={...K,marks:new Map([...K.marks].map(([t,i])=>[t,{...i}]))}),K.leave(),Bs=null,aa=null),(vn.zoom!==1||vn.panX||vn.panY||Xs)&&Dh({...xc,rx:vn.rx,ry:vn.ry}),$i=null,ft.gather(n,e),ft.active||(ha=null,K.reset()),Jn.play(ft.active?"sweep":"seam",.24),In=ft.tick(0),Nr(),Vn(!0)))}function Ip(n=!1,e=!1){K.active||K.selected&&ft.goal==="out"&&!$i?Lp(n,e):Ro(n,e)}function H0(){Ip(ft.goal!=="closed")}function bR(){$i||ft.goal==="out"?Ip():Br()}function G0(n){let e=fi.indexOf($i||ft.target);Br(fi[(e+n+fi.length)%fi.length])}function wR(n){if(GM(n),MR(),Zn?.binding)return;if(Mo&&ft.goal==="out"&&!K.active&&!Zi&&In.expanded===1&&(Mo.ms+=n,Mo.ms>=42)){Mo.ms=0;let s=Lo($e.leafAt(Mo.x,Mo.y)?.page||0);Eh!==s&&(Eh=s,Tt=!0),Si.style.cursor=s?"pointer":"grab"}if(K.step(n)&&(Tt=!0),Zi?.seeking||K.active&&In.expanded===1&&In.weights[0]===1||!ft.running)return;let e=ft.active,t=ft.finale,i=In.shut;In=ft.tick(n),!ft.active&&e&&(ha=null,K.reset()),i<.96&&In.shut>=.96&&Jn.play("shut"),X("stage").style.opacity=In.dark?String(1-In.dark):"",(e!==ft.active||t!==ft.finale)&&Nr(),Tt=!0}function FM(n){if(Mh()){if(ft.goal==="closed"){Ro();return}vr(n)}}function Mh(){return!ne&&!Vi&&X("thumbs").hidden&&!X("linkSheet").open&&!document.hidden}Ut("scatter",()=>Br());Ut("gather",()=>Ip());Ut("backForm",()=>G0(-1));Ut("nextForm",()=>G0(1));Ut("curtain",H0);Ut("motion",()=>{ms&&Ur.resume(),ft.pause(),Nr()});var W0;addEventListener("pointermove",n=>{W0={x:(n.clientX/innerWidth-.5)*15.96,y:(.5-n.clientY/innerHeight)*15.96}});document.addEventListener("pointerleave",()=>W0=null);var _p=matchMedia("(max-width: 620px)");function XM(){let n=X("spatial");if(n.length=1,X("formations").classList.toggle("compact",_p.matches),_p.matches)for(let e of Ti("[data-form]"))n.add(new Option(e.textContent.trim(),e.dataset.form));for(let[e,t]of Object.entries(rr))n.add(new Option(t,e))}XM();_p.addEventListener("change",()=>{XM(),Nr()});X("spatial").onchange=n=>Br(n.target.value);Ti("[data-form]").forEach(n=>n.onclick=()=>Br(n.dataset.form));var Lo=n=>K.sequence?.pages[n]?.first??n,So=()=>K.selected&&(K.active||ft.goal==="out"&&!ne)?K.selected:tt,Pp=()=>K.active&&In.expanded===1&&In.weights[0]===1&&K.level>.96;function vc(){lc&&lc===Gs&&(Gs++,on=!1),lc=0}function Ul(){let n=K.active,e=K.selected;if(document.body.classList.toggle("atDesk",n),document.body.classList.toggle("browsing",K.browsing),document.body.classList.toggle("glassDesk",n&&K.lit),X("shapeTune").hidden=X("browseScrub").hidden=!K.browsing,X("deskbar").hidden=!n,!n)return;let{number:t,label:i,side:s}=K.sequence.pages[e];if(K.browsing){let a=K.layout==="ring";X("shapeTune").querySelector("span").textContent=a?"\u041D\u0430\u043A\u043B\u043E\u043D":"\u0420\u0430\u0437\u043C\u0430\u0445",Ys("shapeAmount",Math.round((a?K.incline:K.aperture)*100)),X("browseScrub").max=K.count,Ys("browseScrub",t),X("browseScrub").disabled=K.count===1,X("browseScrub").setAttribute("aria-valuetext",i+" \xB7 "+t+" \u0438\u0437 "+K.count)}X("tidy").title=K.browsing?"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u043A\u0443\u0440\u0441 \u0438 \u0441\u0433\u0438\u0431":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0430",X("lightBox").classList.toggle("on",K.lit),X("lightBox").setAttribute("aria-pressed",String(K.lit)),X("examine").textContent=(K.close?"\u2212 ":"+ ")+i,X("examine").title=(K.close?"\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C ":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C ")+(s?"\u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 ":"\u043B\u0438\u0441\u0442 ")+i,X("leafPrev").disabled=K.count<2||t<=1&&K.layout!=="ring",X("leafNext").disabled=K.count<2||t>=K.count&&K.layout!=="ring";let r=X("turnLeaf"),o=!!s&&K.folded;r.disabled=!s,r.title=s?o?"\u0420\u0430\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u0421\u043E\u0433\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u043B\u0438\u0441\u0442 \u0431\u0435\u0437 \u0441\u0433\u0438\u0431\u0430",r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o)),X("toSpread").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043A\u043D\u0438\u0433\u0435 \xB7 "+i;for(let a of["turnLeaf","leafPrev","leafNext","examine","toSpread","tidy"])X(a).setAttribute("aria-label",X(a).title);Tt=!0}var zM;function Nl(n){!qn(n)||!K.active||(n=Lo(n),n!==K.selected&&vc(),K.select(n),Ul(),Vn(!0),clearTimeout(zM),K.browsing?zM=setTimeout(()=>{K.active&&K.selected===n&&!on&&kM(n)},85):kM(n))}function kM(n){let e=i=>K.sequence.rows[K.sequence.pages[i].number-1],t=new Set([1,...e(n),...Rs(tt),...Rs(zr(1)),...Rs(zr(-1))]);for(let[i,s]of K.marks)if(s.focus>.012)for(let r of e(i))t.add(r);for(let i of Bn.keys())t.has(i)||mc(i);Promise.all(e(n).map(i=>Is(i))).then(()=>{Tt=!0}).catch(()=>{K.active&&K.selected===n&&Ji("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430")})}function Dr(n=K.selected){if(!K.active)return;wo(""),n=Lo(n),vc();let e=K.close===n;if(e&&Il){let t=Il;Br(t.key,t);return}!e&&n!==K.selected&&Nl(n),K.close||(aa={...vn}),K.close=e?0:n,K.held=K.hover=0,Dh(e&&aa?aa:xc),e&&(aa=null),Ul(),Jn.play(e?"land":"lift")}function qM(){!K.active||!K.sequence.pages[K.selected].side||(vc(),K.flip(),Ul(),Vn(!0),Jn.play("fold",.22))}async function Lp(n=!1,e=!1){if(!K.selected||on||ft.goal!=="out")return;if(So()<$n)return Xn({mode:"spine",page:$n,focus:"case",look:Ht});let t=So(),i=lc=++Gs;on=!0,la++;try{let s=new Set(Rs(t).filter(qn)),r=Gt(t);for(let o of[r,r+1])if(Al(pn(o)).amount)for(let a of[1,2])s.add(pn(o+(o===r?-a:a)));if(await Promise.all([...s].map(Is)),i!==Gs||So()!==t||ft.goal!=="out")return;(t!==tt||Math.cos(li)<0)&&da("spread"),tt=t,lc=0,on=!1,zh(),Ro(n,e)}catch{i===Gs&&Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{lc===i&&(lc=0),i===Gs&&(on=!1)}}function YM(n,e){if(!Pp()||K.close||on||Xs)return null;let t=$e.leafAt(n,e);if(!t)return null;if(K.browsing)return $M(n,e,t.page);Nl(t.page);let i=Lo(t.page),s=K.leaf(i);return K.held=i,Jn.play("lift",n/innerWidth*2-1),{x:n,y:e,p:i,ox:s.x,oy:s.y,scale:t.scale*innerHeight*vn.zoom/15.96,cx:t.x,cy:t.y}}function ZM(n,e,t){if(n.browse){SR(n,e,t);return}let i=K.leaf(n.p),s=oi(e-n.x,12-n.cx,innerWidth-12-n.cx),r=oi(t-n.y,12-n.cy,innerHeight-12-n.cy);i.dx=n.ox+s/n.scale,i.dy=n.oy-r/n.scale,Tt=!0}function Ch(){K.held&&Jn.play("land",0,.52),Bs=null,K.preview=null,K.held=K.scrubbing=0,Tt=!0}function $M(n,e,t=0){return K.hover=0,t=Lo(t),{browse:!0,x:n,y:e,p:t||K.selected,hit:t,origin:K.index,pitch:oi(innerWidth*.064,31,96),axis:"",time:performance.now(),last:n,speed:0}}function SR(n,e,t){let i=e-n.x,s=t-n.y;if(!n.axis&&Math.hypot(i,s)>6&&(n.axis=Math.abs(i)>=Math.abs(s)?"x":"y"),n.axis==="x"){let r=n.origin-i/n.pitch,o=K.count;K.scrubbing=K.layout==="ring"?((r-1)%o+o)%o+1:oi(r,1,o),Fr(r);let a=performance.now();n.speed=(n.last-e)/Math.max(12,a-n.time),n.time=a,n.last=e,Si.style.cursor="grabbing",Tt=!0}else if(n.axis==="y"){!K.close&&n.hit&&K.selected!==n.hit&&Nl(n.hit);let r=oi(innerHeight*.155,72,148);K.preview=oi((K.close?1:0)-s/r,0,1),K.held=s<-8&&!K.close?K.selected:0,Tt=!0}}function TR(n,e,t){let i=n.leaf;if(K.preview=null,K.scrubbing=K.hover=K.held=0,t){Fr(i.origin);return}if(!n.moved)K.close||i.hit===K.selected?Dr():i.hit&&Nl(i.hit);else if(i.axis==="x"){let s=performance.now()-i.time<85?i.speed:0,r=Math.abs(s)>.48?oi(s*76/i.pitch,-3,3):0;Fr(i.origin-(e.clientX-i.x)/i.pitch+r)}else if(i.axis==="y"){let s=e.clientY-i.y;(K.close?s>32:s<-32)&&Dr()}Tt=!0}async function AR(n){if(!qn(n)||K.active||ft.goal!=="out"||ne)return;let e={key:ft.target,clock:In.clock,age:In.age,travel:In.travel,moving:ft.moving,view:{...vn}};K.select(n),await Br("fan"),K.active&&K.layout==="fan"&&K.selected===Lo(n)&&!K.close&&(Il=e,Dr(n))}function Fr(n){if(!K.active)return;let e=jx(n,K.count,K.layout==="ring");e!==K.index&&Nl(K.sequence.rows[e-1][0])}Ut("leafNext",()=>Fr(K.index+1));Ut("leafPrev",()=>Fr(K.index-1));X("browseScrub").oninput=()=>Fr(_c("browseScrub"));X("shapeAmount").oninput=()=>{let n=pi("shapeAmount");K.layout==="ring"?K.incline=n:K.aperture=n,Ys("shapeAmount"),Tt=!0};Ut("lightBox",()=>{K.lit=!K.lit,Ul(),Vn(!0)});Ut("examine",()=>Dr());Ut("turnLeaf",qM);Ut("toSpread",()=>Lp());Ut("tidy",()=>{vc(),aa=null,Dh(xc),K.browsing?(K.close=K.hover=K.held=0,K.folded=!1,K.layout==="ring"?K.incline=.6:K.aperture=.68):K.clear(),Ul(),Vn(!0)});Ut("fpTable",()=>Xn({mode:"orbit",page:Ni.page,angle:"table",look:Ht}));function Fl(n){X("lightMenu").hidden=!n,X("rigs").setAttribute("aria-expanded",String(n))}Ut("rigs",()=>Fl(X("lightMenu").hidden));Ti("[data-set]").forEach(n=>n.onclick=()=>{fa(+n.dataset.set,!1),Fl(!1),Vn()});window.addEventListener("pointerdown",n=>{n.target.closest?.("#lights")||Fl(!1)});function JM(){for(let n of Ti(".sound"))n.innerHTML=Lh(Jn.active?"sound":"mute"),n.setAttribute("aria-pressed",String(Jn.active)),n.title=(Jn.active?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C")+(n.closest("#direct")?" \u0437\u0432\u0443\u043A \u043F\u043E\u043A\u0430\u0437\u0430":" \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438"),n.setAttribute("aria-label",n.title),n.onclick=async()=>{try{await Jn.toggle(),JM(),dc(!0)}catch{Ji("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A.")}}}JM();var ps;async function ER(n={}){if(!Oe.preview)return;let e=_=>parent.postMessage({type:"sdvig-export",job:n.job,..._},location.origin);if(ps){e({error:"\u0420\u0435\u043D\u0434\u0435\u0440 \u0443\u0436\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F."});return}u0();let t=ps={cancel:!1},i=Oe.settings.design,{format:s="mp4"}=n,r=s==="inspect",o=["mp4","webm","gif","sequence"].includes(s),a=o||s==="animated"||r&&!!i.scenes.length,c,l=!1,u=0,h=!1,f=Hs,d=tt,g=new Set(Bn.keys()),x=document.body.inert;document.body.inert=!0,document.body.classList.add("rendering");function m(){if(t.cancel||c&&ne!==c)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(!$e)throw Error("3D-\u0441\u0446\u0435\u043D\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430.")}async function p(){let _=performance.now();for(;Vi||on||c?.loading||$i;){if(t.cancel)throw Error("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.");if(performance.now()-_>6e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0446\u0435\u043D\u0443 \u0437\u0430 \u043C\u0438\u043D\u0443\u0442\u0443.");await new Promise(v=>setTimeout(v,30))}}try{if(e({progress:0,step:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430"}),await p(),!a&&(!Mn()||!$e||Ni.active()||zt)&&await Xn({mode:"studio",page:tt,look:Ht},!0),await Vp(),m(),c=ne,c&&(h=!c.paused,c.paused=!0,dc(!1)),await p(),m(),d=tt,f=Hs,!a){if(await $e.ready(c?.shot?.s.light??Ht),m(),["glb","usdz","ar"].includes(s)){hc();let I=$e.model(Oe.trim?.h||297);if(s==="ar"){i_(I,Ji),e({done:!0});return}let U=await n_(I,s);m(),e({blob:U,format:s});return}if(r){let U=await I0(n,$e,null,async(k,z,O,Q)=>{m(),l=!0,$e.output(z,O),hc(),Q(c?.shot?.opacity??1)},e,m);m(),e({report:U,done:!0});return}if(!["png","zip"].includes(s))throw Error("\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u0444\u0430\u0439\u043B\u0430.");if(s==="zip"){window.fflate||await vp("viewer/zip.js");let I=tt===1&&qt>1?2:tt;await Promise.all(ca({source:I,target:I}).map(Is)),m(),u=tt,tt=I,Pn(null)}l=!0;let C=await MM(n,$e,pi("open"),hc,e,m,window.fflate?.zipSync);m(),e({blob:C,format:s});return}if(!i.scenes.length)throw Error("\u0414\u043E\u0431\u0430\u0432\u044C \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0441\u0446\u0435\u043D\u0443.");if(["mp4","webm"].includes(s)&&!window.SdvigCodec&&await vp("viewer/encoder.js"),s==="sequence"&&!window.fflate&&await vp("viewer/zip.js"),i.scenes.some(xr)&&!await Uh())throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u043B\u0438\u0441\u0442\u044B \u0434\u043B\u044F \u0440\u0430\u0437\u043B\u0451\u0442\u0430.");m(),++la;let _=fh(i.scenes,Dc(cr(qt,!1,Sn))),v=-1,y=0,M=0,T=0,S=C=>e({...C,progress:T+Math.floor(C.progress*(100-T)/100)}),E=s==="webm"||s==="sequence"&&n.alpha;async function w(C,I,U,k,z=!1){m();let O=_.evaluate(C);if(v!==O.index){let Q=ca(O);for(let Z of Bn.keys())!g.has(Z)&&!Q.includes(Z)&&mc(Z);$e.light(O.s.light,1.05),await Promise.all([$e.ready(O.s.light),...Q.map(Is)]),m(),v=O.index}(y!==I||M!==U)&&($e.output(I,U,E),l=!0,y=I,M=U);try{z||$e.step(1e3/(s==="gif"?12:n.fps||24)),Rh(O),X0(O,C,null,z),k(O.opacity,O)}finally{tt=d,Hs=f}}if(r||o&&n.check){let C=await I0(n,$e,_,w,I=>e({...I,progress:r?I.progress:Math.floor(I.progress*.1)}),m);if(m(),r){e({report:C,done:!0});return}T=10,e({report:C,progress:T,step:"\u0420\u0435\u043D\u0434\u0435\u0440"})}if(s==="sequence"){let C=await bM(n,$e.canvas,_,w,S,m,window.fflate);m(),e({parts:C,format:s});return}let b=s==="animated"?await PM(n,$e,_,w,S,m,Oe.trim?.h||297):s==="gif"?await DM(n,$e.canvas,_,w,S,m):await yM(window.SdvigCodec,n,$e.canvas,_,i,Oe.artwork,w,S,m);m(),e({blob:b,format:s})}catch(_){e({error:t.cancel?"\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D.":_.message||"\u041E\u0448\u0438\u0431\u043A\u0430 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430."})}finally{if(document.body.classList.remove("rendering"),document.body.inert=x,l&&$e?.output(),ps=null,$e){if((u||a)&&(!t.cancel||t.userCancel)){tt=u||d,Hs=f,$e.light(ne?.shot?.s.light??Ht,ne?.shot?1.05:pi("exposure")),ne?.shot?Rh(ne.shot):Pn();for(let _ of Bn.keys())!g.has(_)&&!Rs(tt).includes(_)&&_!==1&&mc(_)}h&&ne===c&&(c.paused=!1,dc(!0))}Tt=!0}}function KM(){if(ps||!Oe?.preview)return;let n=ne?.shot?.index||0,e=ne?.shot&&ne.paused&&!ne.loading&&!ne.editing?oi((ne.t-ne.custom.times[n])/ne.shot.s.seconds,0,1):null;window.parent.postMessage({type:"sdvig-take",live:{playing:!!ne,paused:!!ne?.paused,ended:!!ne&&ne.t>=ne.duration,index:n,at:e}},location.origin)}function dc(n=!1){let e=ne;if(!e?.custom)return;let t=Oe.settings.design,i=e.music;if(i){if(i.volume=Math.min(1,t.volume/100*(e.shot?.volume??1)),!Jn.active||e.paused||e.loading||document.hidden){i.pause();return}n&&i.duration>0&&(i.currentTime=e.t%i.duration),i.paused&&i.play().catch(()=>{ne===e&&Jn.active&&!e.paused&&Ji("\u0427\u0442\u043E\u0431\u044B \u0443\u0441\u043B\u044B\u0448\u0430\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443, \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u0437\u0432\u0443\u043A\u0430.")})}}document.addEventListener("visibilitychange",()=>dc(!0));async function OM(n,e=0){if(n==="stop"){ne&&Pl();return}if(n==="pause"){ne&&X("pause40").click();return}ne&&yc(),(Mt!=="orbit"||!$e||Ni.active())&&await Xn({mode:"orbit",page:tt,look:Ht,angle:"spread"},!0),$e&&await Dp(e,n==="cue")}function ca(n){let e=new Set([1,...Yr(n.source,qt,Sn),...Yr(n.target,qt,Sn)]);for(let t of[...e]){if(!Ui.get(t))continue;let s=Gt(t),r=pn(s)===t,o=pn(s+(r?-2:3));qn(o)&&e.add(o)}return[...e]}function Rh({source:n,target:e,turn:t}){if(t!=null){let i=Math.min(Gt(n),Gt(e)),s=Math.max(Gt(n),Gt(e)),r=e>n?1:-1;t<=0?(tt=n,Pn()):t>=1?(tt=e,Pn()):(tt=n,Pn({front:i+1,back:s,left:i,right:s+1,dir:r,pos:r===1?t:1-t,progress:t,target:e,grip:.18}))}else tt=e,Pn(null)}function Ih(n,e=!1){let t=ne;if(t.editing){let u=t.custom.times[t.editing.index+1]-1e-5;n>=u&&(t.paused=!0,n=u)}let i=t.custom.evaluate(n),s=t.shot?.index!==i.index,r=t.t;t.t=n;let o=s?ca(i):[];if(s&&o.some(u=>!Bn.get(u)?.map)){let u=++t.request;t.loading=!0,To(),Promise.all(o.map(Is)).then(()=>{ne!==t||u!==t.request||(t.loading=!1,Ih(n,!1),To())}).catch(()=>{ne===t&&(Pl(),Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430."))});return}let{s:a,target:c,turn:l}=i;if(t.shot=i,t.music&&(t.music.volume=Math.min(1,i.volume*Oe.settings.design.volume/100)),s){$e.light(a.light,1.05),tt=c;let u=t.custom.times[i.index+1],h=new Set([...o,...ca({source:t.before.page,target:t.before.page})]),f=u<t.duration?ca(t.custom.evaluate(u)):[];for(let d of f)h.add(d);for(let d of Bn.keys())h.has(d)||mc(d);for(let d of f)Is(d).catch(()=>{});e&&Oe.settings.design.fx&&Jn.play(xr(a)?"sweep":i.closed?"seam":"brush",.22,.7*i.volume),Pn(),Ep(c)}l!=null&&(Rh(i),e&&Oe.settings.design.fx&&r<t.custom.times[i.index]+a.seconds*.5&&n>=t.custom.times[i.index]+a.seconds*.5&&Jn.play("lift",Math.sign(c-i.source)*.48,i.volume)),X("stage").style.opacity=t.editing?"1":String(i.opacity),n>=t.duration&&(t.paused=!0),s||!e||t.paused||Math.floor(r)!==Math.floor(n)?To():Ys("clock40",n),(!e||s)&&dc(!0),t.music&&Oe.preview&&!ps&&!t.editing&&(!e||t.paused||s||Math.floor(n*24)!==Math.floor(r*24))&&parent.postMessage({type:"sdvig-clock",time:n},location.origin),Tt=!0}function X0(n,e,t,i=!1){let{pose:s,frame:r,view:o,closed:a,binding:c,s:l,rig:u,index:h}=n;$e.render({sampleOnly:i,optics:l,grade:n.grade,lensTime:n.lensTime,sceneTime:n.clock,manual:!!t?.manual,lightGain:n.lightGain,time:e,index:h,rig:t?.manual??u,measure:!!t,background:l.background,yaw:s.yaw,tilt:s.tilt,panX:s.x*innerWidth,panY:s.y*innerHeight,zoom:s.zoom,wind:[0,0,0],open:pi("open"),orbit:!0,spine:a,bindingTravel:c,view:o,show:r?{...r,hd:uc,panX:s.x*innerWidth,panY:s.y*innerHeight,flex:pi("flexLeaf")}:null})}function jM(){let n=ne.editing,{index:e,s:t}=ne.shot;if(X0(ne.shot,ne.t,n),n&&(!n.reply||!ne.paused||n.report)){let i=(ne.t-ne.custom.times[e])/t.seconds;window.parent.postMessage({type:"sdvig-rig",index:e,at:i,pose:$e.eye(),paused:ne.paused},location.origin),n.reply=!0,n.report=!1}}async function QM(n){if(!Oe.preview||!Number.isInteger(n?.index)||!Oe.settings.design.scenes[n.index])return;if(n.action==="start"){ne&&yc(),(Mt!=="orbit"||!$e||Ni.active())&&await Xn({mode:"orbit",page:tt,look:Ht,angle:"spread"},!0),$e&&await Dp(n.index,!0,{index:n.index,at:n.at||0});return}let e=ne?.editing;if(!e||e.index!==n.index||ne.loading)return;if(n.action==="hand"){ne.paused||(ne.paused=!0,To()),e.manual=jl(n.pose),Tt=!0;return}e.manual=null,e.report=!0;let{times:t}=ne.custom,i=t[e.index],s=t[e.index+1];n.action==="play"?(ne.t>=s-1e-4&&Ih(i),ne.paused=!ne.paused,To(),Tt=!0):(ne.paused=!0,Ih(i+oi(n.at,0,1)*(s-i)))}function To(){X("clock40").max=ne.duration,ne.editing&&(ne.editing.report=!0,X("direct").hidden=!0),KM(),dc(),X("pause40").innerHTML=Lh(ne.paused?"play":"pause"),X("pause40").title=ne.t===ne.duration?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437":ne.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",X("pause40").setAttribute("aria-label",X("pause40").title),X("direct").classList.toggle("retain",ne.paused||ne.loading);let n=e=>ne.duration<60?String(Math.floor(e)).padStart(2,"0"):Math.floor(e/60)+":"+String(Math.floor(e)%60).padStart(2,"0");X("time40").textContent=(ne.loading?"\u2026":n(ne.t))+" / "+n(ne.duration),Ys("clock40",ne.t)}var F0;function eb(){ne&&(X("direct").classList.add("awake"),clearTimeout(F0),F0=setTimeout(()=>X("direct").classList.remove("awake"),1500))}window.addEventListener("pointermove",eb);window.addEventListener("pointerdown",eb);function yc(){clearTimeout(F0),X("direct").classList.remove("awake");let n=ne.before;ne.music&&(ne.music.pause(),ne.music.removeAttribute("src"),ne.music.load()),ne.custom&&(tt=n.page,Pn(),Up()),ne=null,Np(),KM(),X("direct").hidden=!0,document.body.classList.remove("screening"),n&&Mt==="orbit"&&(da(n.angleKey),{yaw:ri,tilt:li,zoom:Wt,panX:ai,panY:ci,view:_r,rotateMode:Ws}=n,gc(n.flight),kl(),X("zoom").textContent=Math.round(100*Wt)+"%"),X("stage").style.opacity="",$e?.light(Ht,pi("exposure")),Tt=!0}async function Dp(n=0,e=!1,t=null){Number.isInteger(n)||(n=0);let i={page:tt,angleKey:ua,yaw:ri,tilt:li,zoom:Wt,panX:ai,panY:ci,view:{..._r},flight:bo,rotateMode:Ws};if(ne||!V0())return;document.body.classList.contains("clean")&&Po(),B0(),da("spread"),Rp();let s=Oe.settings.design,r=s.scenes.length?fh(s.scenes,Dc(cr(qt,!1,Sn))):null;++la;let o=ne={editing:t,t:0,paused:e,loading:!0,before:i,custom:r,duration:r?.duration||40,request:0};if(r&&s.media.music){let c=o.music=new Audio(Oe.artwork(s.media.music));c.loop=!0,c.onloadedmetadata=()=>{ne===o&&dc(!0)}}document.body.classList.add("screening"),X("direct").hidden=!1,To(),X("stage").style.opacity="0",Vn(!0);let a=r&&!(t?xr(s.scenes[n]):s.scenes.some(xr))||await Uh();if(ne===o){if(!a){yc(),Vn(!0),Ji("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430.");return}if(o.loading=!1,r){let c=r.times[n]||0;pc(c+r.evaluate(c).s.seconds*(t?t.at:e?.5:0));return}$e.light(5,1.08),pc(0),Jn.play("seam",-.5)}}function pc(n,e=!1){if(!ne)return;if(ne.custom)return Ih(oi(n,0,ne.duration),e);let t=ne.t,i=ne.t=oi(n,0,40);if(e)for(let[s,r,o]of[[.42,"brush",-.5],[4.9,"seam",-.3],[10.5,"lift",.36],[12.1,"seam",-.53],[14.5,"land",-.6],[15,"sweep",-.65],[15.6,"sweep",.65],[20.7,"sweep",.48],[22.6,"brush",-.7],[23.6,"lift",.6],[24.1,"brush",-.53],[25.3,"lift",.46],[27.5,"sweep",.3],[29.42,"land",0],[30.4,"lift",-.37],[34.3,"sweep",-.47],[35.3,"sweep",.63],[36.7,"land",0],[37.4,"seam",-.7],[38.94,"shut",0]])t<s&&i>=s&&Jn.play(r,o);ne.frame=sv(i,tt,rs.sequence),X("stage").style.opacity=String(1-ne.frame.dark),i===40&&(ne.paused=!0),!e||i===40||Math.floor(t)!==Math.floor(i)?To():Ys("clock40",i),Tt=!0}function Mp(n){if(!ne||ne.loading)return;let e=ne.custom?.times||iv;pc(n<0?e.filter(t=>t<ne.t-.2).at(-1)||0:e.find(t=>t>ne.t+.01)??ne.duration)}function Pl(){ne&&(yc(),Nr(),Vn(!0),X("play40").focus())}Ut("play40",Dp);Ut("exit40",Pl);Ut("pause40",()=>{!ne||ne.loading||(ne.t>=ne.duration&&pc(0),ne.paused=!ne.paused,To())});Ut("prevCue",()=>Mp(-1));Ut("nextCue",()=>Mp(1));X("clock40").oninput=()=>{ne&&!ne.loading&&pc(_c("clock40"))};var _r={...O0.case},xs="case",Zn=null;function q0(n,e=!0){xs=n,Fh();let t={head:0,...O0[n]};if(n==="seam"&&["knot","singer","staples"].includes(Oe.settings.bindingType)&&(t.zoom=Oe.settings.bindingType==="knot"?1.68:1.55,t.tilt=1.36,t.yaw=-1.24),Mc("[data-closeup]","closeup",n),e&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let i=Math.atan2(Math.sin(t.yaw-ri),Math.cos(t.yaw-ri));Zn={ms:0,from:{head:0,..._r,yaw:t.yaw-i,tilt:li,panX:ai,panY:ci,zoom:Wt},to:{...t,panX:0,panY:0,zoom:t.zoom||1}}}else Zn=null,_r={...t},ri=t.yaw,li=t.tilt,Wt=t.zoom||1,ai=ci=0,X("zoom").textContent=Math.round(Wt*100)+"%";Tt=!0}var zr=n=>{let e=Co&&tt===1&&!Rl()&&$n===1&&n>0?1:Rl()?tt+n:Kp(Sn,tt,n);return e>=$n?e:0},_c=n=>Number(X(n).value),pi=n=>_c(n)/100;function Ji(n,e=3100){clearTimeout(UM),X("notice").textContent=n,X("notice").hidden=!1,UM=setTimeout(()=>X("notice").hidden=!0,e)}function wo(n){clearTimeout(NM),X("caption").textContent=n,NM=setTimeout(()=>X("caption").textContent="",6200)}function Ys(n,e){let t=X(n);e!=null&&(t.value=e);let i=Number(t.getAttribute("min")||0),s=Number(t.getAttribute("max")||100);t.style.setProperty("--pct",100*(Number(t.value)-i)/Math.max(s-i,1)+"%");let r=t.previousElementSibling?.querySelector("output");r&&(r.textContent=t.value+"%")}function Mc(n,e,t){Ti(n).forEach(i=>{let s=i.dataset[e]===String(t);i.classList.toggle("on",s),i.setAttribute("aria-pressed",s)})}function tb(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function bp(n,e,t,i=1400){let{w:s,h:r}=Zh(i,Cl),o=tb(s,r),a=o.getContext("2d"),c=n.width/(e?2:1),l=n.height,u=Math.min(s/c,o.height/l);a.fillStyle="white",a.fillRect(0,0,s,o.height),a.imageSmoothingQuality="high";let h=e?t?0:s-c*u:(s-c*u)/2;return a.drawImage(n,e&&t?c:0,0,c,l,h,(o.height-l*u)/2,c*u,l*u),o}function wp(n,e){let t=Ui.get(e),i=Gt(e),s=pn(i)===e,r=t?.shape==="svg"&&t.stencil?$e?.extras.file(t.stencil)?.image:null;t?.shape==="svg"&&t.stencil&&!r&&Promise.resolve().then(()=>$e?.extras.ready).then(()=>{Bn.get(e)===n&&Ui.get(e)?.stencil===t.stencil&&$e?.extras.file(t.stencil)&&(wp(n,e),Mn()&&Pn(),Tt=!0)});let o=(a,c)=>{a.userData.leaf=t,a.userData.cut=!!t&&t.shape!=="none";let l=a.image;a.image=ip(c,t,s,r),l!==c&&l!==a.image&&l!==n.print&&(l.width=l.height=1),a.needsUpdate=!0};o(n.map,n.image),n.film&&o(n.map.userData.raw,n.film)}function nb(n,e){let t=s=>{let r=new On(s);return r.userData.page=e,r.colorSpace=Un,r.anisotropy=Math.min(16,$e.maxAnisotropy),r.needsUpdate=!0,r},i=n.map=t(n.image);if(n.print){let s=i.userData.raw=t(n.film);s.userData.transmission=Oe.settings.translucency/100}e===1&&(i.userData.cover=t(n.print||n.image)),wp(n,e)}function Is(n){if(!qn(n))return Promise.resolve();if(Bn.has(n))return Bn.get(n).load;let e={};return Bn.set(n,e),e.load=(async()=>{let{ix:t,pair:i,right:s}=_a(Sn,n),r=navigator.deviceMemory<=4||innerWidth<=760&&qt>50,{canvas:o}=await Sh.render(t,r?i?2048:1440:i?3024:2048);try{if(Bn.get(n)!==e)return;e.image=Oe.demo&&!i&&(!r||o.width<=1200)?o:bp(o,i,s,r?Oe.demo?1200:960:1400)}finally{e.image!==o&&(o.width=o.height=1)}let a=Oe.settings;if(a.vellum.includes(n)){if(e.print=e.image,e.proofs=await Zl(n,e.print.width,{source:Sh,fit:bp,total:qt,split:Sn},a),Bn.get(n)!==e)return;e.film=tb(e.print.width,e.print.height),e.image=Ic(e.print,e.proofs,Oe.settings,void 0,e.film)}return $e&&!e.map&&nb(e,n),e})().catch(t=>{throw Bn.get(n)===e&&Bn.delete(n),t}),e.load}function mc(n){let e=Bn.get(n);Bn.delete(n),e&&Y0(e)}function Y0(n){for(let e of Object.values(n.proofs||{}))e instanceof HTMLCanvasElement&&(e.width=e.height=1);for(let e of[n.map,n.map?.userData.raw,n.map?.userData.cover])e?.image instanceof HTMLCanvasElement&&!e.image.isConnected&&(e.image.width=e.image.height=1);n.map?.userData.raw?.dispose(),n.map?.userData.cover?.dispose(),n?.film&&(n.film.width=n.film.height=1),n?.map?.dispose(),n?.print&&!n.print.isConnected&&(n.print.width=n.print.height=1),n.image&&!n.image.isConnected&&(n.image.width=n.image.height=1)}function CR(){Z0();let n=Sn?.rows?tt:Gt(tt);for(let e of Bn.keys())e!==1&&(e<n-3||e>n+4)&&mc(e)}var la=0;async function Up(){let n=Gt(tt),e=++la;for(let t of[n+2,n+3,n-1,n-2].map(pn)){if(e!==la||on||zt)return;try{await Is(t),e===la&&!zt&&Mn()&&Pn()}catch{}}}var El=new Map;function RR(n){let e=Bn.get(n);Bn.delete(n),e?.map&&(El.has(n)&&Y0(El.get(n)),El.set(n,e))}function Z0(){for(let n of El.values())Y0(n);El.clear()}function uc(n){return Bn.get(n)?.map||El.get(n)?.map||null}function Pn(n=zt){if(!$e)return;n?.held&&n.progress===0&&(n=null),(n||ne||Hs&&Gt(tt)!==Gt(Hs))&&(Hs=0);let e=Gt(tt),t=!n&&Co&&tt===1&&!ne,i=n?n.left:e,s=n?n.right:e+1,r=$n===1&&(t||Cp()&&i===Gt(1)),o=T=>uc(pn(T)),a=Al(t?0:pn(i)),c=Al(t?1:pn(s)),l=Al(pn(n&&(n.pos<.5?n.front:n.back))),u=n?Ge((1-n.pos)/.28):1,h=n?Ge(n.pos/.28):1,f=T=>oi((Gt(T)-(Sn===!0?1:0))/(Sn?.slots?.length||2*Math.ceil(qt/2)),0,1),d=Oe.settings.design,g=t?null:Ui.get(pn(i)),x=Ui.get(t?1:pn(s)),m=n&&(Ui.get(pn(n.front))||Ui.get(pn(n.back))),p=d.ribbon?Gt(d.ribbon):-10,_=p===e,v=n&&p===Gt(n.target),y=n?_?1-Ge(n.progress/.5):v?Ge((n.progress-.5)/.5):0:+_,M=[];if(n&&n.back-n.front>1)for(let T=n.front+2;T<n.back&&M.length<3;T+=2)M.push({front:o(T),back:o(T+1),spec:Ui.get(pn(T))||Ui.get(pn(T+1))});$e.update({batch:M,leftLeaf:g,rightLeaf:x,turnLeaf:m,turning:!!n,page:tt,frontCover:r,firstSpread:r||!n&&Gt(tt)===Gt(1)&&(!pn(i)||Hs===1),lastSpread:!t&&!n&&Gt(tt)===Gt(qt)&&(!pn(s)||Hs===qt),ribbonHere:_,ribbonExposure:y,ribbonSide:_||v?pn(p)===d.ribbon?-1:1:p<e?-1:1,cover:uc(1)?.userData.cover||uc(1),binding:Mt==="spine"||Bi(),left:t?null:o(i),right:t?uc(1):o(s),front:o(n?.front),back:o(M.length?n.front+1:n?.back),leftUnder:o(i-2),rightUnder:o(s+2),leftBack:o(i-1),rightBack:o(s+1),direction:n?.dir,turn:n?n.pos:null,turnFold:l.amount,turnUpper:l.upper,foldL:a.amount*u,foldR:c.amount*h,upperL:a.upper,upperR:c.upper,grip:n?.grip,translucency:pi("translucency"),open:pi("open"),curve:pi("curve"),flexLeaf:pi("flexLeaf"),fraction:t?0:n?bh(f(tt),f(n.target),Oe.demo&&n.back-n.front===1?Math.round(n.progress):n.progress):f(tt)}),Tt=!0}function ib(){let n=X("flat").firstElementChild;n.replaceChildren();let e=yr(),t=_R(),i=!e&&t.length===1;if(X("flat").classList.toggle("one",i),e){let s=document.createElement("span");s.setAttribute("role","img"),s.setAttribute("aria-label","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u044F\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430 \u043E\u0431\u043B\u043E\u0436\u043A\u0438, \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 0"),s.style.background="#e9e3d0";let r=Oe.settings.design.media.frontEnd,o=r&&Oe.artwork?.(r);o&&(s.style.backgroundImage="url("+JSON.stringify(o)+")",s.style.backgroundSize="100% 100%"),n.appendChild(s)}for(let s of t){let r=Bn.get(s)?.image;if(!r){n.appendChild(document.createElement("span"));continue}r.setAttribute("role","img"),r.setAttribute("aria-label","\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+s),r.style.width=i?"100%":"50%",r.style.height="100%",r.style.display="block",n.appendChild(r)}Oe.contents?.(n,t,tr),Tt=!0}function hc(){if(Mn()&&ne?.shot)return jM();if(Mn()){let n=Mt==="orbit"&&(ne||Or())?{...In,...vn,cursor:W0,desk:ha||K,anchor:ha?.selected,hd:uc,...ne?.frame,pointed:ne?0:Eh,page:pn(Gt(tt))||tt-1,flex:pi("flexLeaf"),hinge:.47*pi("open")}:null;$e.render({yaw:ri,tilt:li,zoom:Wt,panX:ai,panY:ci,wind:Cs,open:pi("open"),orbit:Mt==="orbit",spine:Mt==="spine"||Bi(),bindingTravel:Mt==="orbit"&&!ne?Zn?.binding:null,view:_r,show:n}),Ll?.update();return}if(Mt==="read"){let n=X("flat").firstElementChild,e=Cl*(!yr()&&Rs(tt).filter(qn).length===1?1:2),t=document.body.classList.contains("clean"),i=Math.max(120,Math.min(innerHeight-(t?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/e));n.style.width=i*e+"px",n.style.height=i+"px",n.style.transform="translate("+ai+"px,"+ci+"px) scale("+Wt+")"}}function Nh(){return yr()?Eo[0]==="R"?1:0:pn(Gt(tt)+(Eo[0]==="R"?1:0))}function zl(){let n=Nh(),e=Al(n);Ys("fold",e.upper===(Eo[1]==="T")?Math.round(e.amount*100):0),X("fold").disabled=!qn(n),Mc("[data-corner]","corner",Eo)}function Fh(){if(!Oe)return;let n=Oe.settings.design,e=Mt==="spine"||Bi();X("rear").hidden=Mt!=="spine"||!n.media.back,X("rear").textContent=xs==="back"?"\u041B\u0438\u0446\u0435\u0432\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430":"\u0417\u0430\u0434\u043D\u044F\u044F \u043A\u0440\u044B\u0448\u043A\u0430",X("inside").hidden=e||!Mn()||!(n.media.frontEnd&&Gt(tt)===Gt(1)||n.media.rearEnd&&Gt(tt)===Gt(qt)),X("inside").textContent=Hs?"\u041A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430\u043C":"\u0424\u043E\u0440\u0437\u0430\u0446",X("sleeve").hidden=!e||!n.build.box,X("sleeve").textContent=$e?.extras.caseOpen?"\u041D\u0430\u0434\u0435\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440":"\u0421\u043D\u044F\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440",X("unwrap").hidden=!e||!n.media.jacket,X("unwrap").textContent=$e?.extras.unwrapped?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443",X("bookmark").hidden=!n.ribbon||!Mn();for(let[t,i]of["panelLeft","panelRight"].entries()){let s=pn(Gt(tt)+t),r=Ui.get(s),o=X(i);o.hidden=e||!Mn()||!r?.wing,o.dataset.page=s,o.textContent=({concertina:"\u0413\u0430\u0440\u043C\u043E\u0448\u043A\u0430",pocket:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442",poster:"\u041F\u043E\u0441\u0442\u0435\u0440",photo:"\u0424\u043E\u0442\u043E",card:"\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430"}[r?.fold]||"\u041A\u043B\u0430\u043F\u0430\u043D")+" \xB7 "+s}X("bookDetails").hidden=Or()||ne||![...X("bookDetails").children].some(t=>!t.hidden)}Ut("rear",()=>{q0(xs==="back"?"case":"back"),Vn()});Ut("inside",()=>{Hs=Hs?0:Gt(tt)===Gt(1)&&Oe.settings.design.media.frontEnd?1:qt,Pn(),Fh()});Ut("sleeve",()=>{X("sleeve").textContent=$e.extras.toggleCase()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440":"\u0421\u043D\u044F\u0442\u044C \u0444\u0443\u0442\u043B\u044F\u0440"});Ut("unwrap",()=>{X("unwrap").textContent=$e.extras.toggleJacket()?"\u041D\u0430\u0434\u0435\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443":"\u0421\u043D\u044F\u0442\u044C \u0441\u0443\u043F\u0435\u0440\u043E\u0431\u043B\u043E\u0436\u043A\u0443"});Ut("bookmark",()=>Xn({mode:"studio",page:Oe.settings.design.ribbon,one:!1,look:Ht},!0));for(let n of["panelLeft","panelRight"])Ut(n,()=>$e.extras.wing(Ui.get(+X(n).dataset.page)?.page));function Np(){Fh();let n=yr()?[0,1]:Rs(tt).filter(qn);X("number").innerHTML=n.join(" \u2013 ")+"<small>/ "+qt+"</small>",X("prev").disabled=yr()||!k0()&&!qn(zr(-1)),X("next").disabled=!qn(zr(1)),X("play").disabled=X("prev").disabled&&X("next").disabled,X("scrub").min=$n===1?0:$n,X("goto").min=$n,X("scrub").max=X("goto").max=qt,Ys("scrub",yr()?0:tt),X("layout").hidden=Mt!=="read",X("physical").hidden=!Mn(),X("zoom").textContent=Math.round(100*Wt)+"%",Mc("[data-view]","view",tr?"one":"pair"),qn(Nh())||(Eo=qn(pn(Gt(tt)))?"LB":"RB"),zl()}function zh(){zt=null,yp=0,CR(),Np(),Mt==="read"?ib():Mn()&&(Pn(),uc(1)||Is(1).then(()=>Pn()).catch(()=>Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443"))),Tt=!0,Up(),Vn(Th)}function br(n){Th=n,yp=0,X("play").innerHTML=Lh(n?"pause":"play"),X("play").title=n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437",X("play").setAttribute("aria-label",X("play").title)}function kl(){for(let[n,e]of[["topView",nr],["rotateView",Ws]])X(n).classList.toggle("on",e),X(n).setAttribute("aria-pressed",e)}function kh(){if(gs()){Rp();return}if(Zn=null,Ws=!1,kl(),Mt==="spine"){q0(xs,!1);return}if(Mt==="orbit"){da(ua);return}ai=ci=0,Wt=1;let n=Ml[Ht]||Ml[1];li=nr?0:n.tilt,ri=nr?0:n.yaw,X("zoom").textContent="100%",bo=!0,Tt=!0}function sb(){if(Mt!=="studio"||on||zt)return;let n={yaw:ri,tilt:li,panX:ai,panY:ci,zoom:Wt};if(nr=!nr,kh(),!matchMedia("(prefers-reduced-motion: reduce)").matches){let e=ri-n.yaw;n.yaw=ri-Math.atan2(Math.sin(e),Math.cos(e)),Zn={ms:0,duration:460,from:n,to:{yaw:ri,tilt:li,panX:ai,panY:ci,zoom:Wt}}}Vn()}function Fp(){Oh("studio",!1,xs==="top"),Oe.settings.start===0&&$n===1&&Ao(0,!1)}function zp(){Zn&&((Mt==="studio"||Mt==="orbit"||Mt==="spine"&&xs==="top")&&((Mt==="spine"||Bi())&&(_r={...Zn.to}),{yaw:ri,tilt:li,panX:ai,panY:ci,zoom:Wt}=Zn.to,X("zoom").textContent=Math.round(Wt*100)+"%",Zn=null,hc()),Zn=null)}function Io(n,e=innerWidth/2,t=innerHeight/2){if(gs()){WM(vn.zoom*n/Wt,e,t);return}if(Zn){let r=n/Wt;zp(),n=Wt*r}Mt==="orbit"&&gc(!1);let i=oi(n,.55,Mt==="orbit"||Mt==="spine"?12:6),s=i/Wt;ai=ai*s+(e-innerWidth/2)*(1-s),ci=ci*s+(t-innerHeight/2)*(1-s),i<=1&&(ai=0,ci=0),Wt=i,X("zoom").textContent=Math.round(100*Wt)+"%",Tt=!0}function fa(n,e=!0){Ht=(n+8)%8;let i=Ml[Ht]||{name:cM[Ht-4]};X("lit").textContent=i.name,Mc("[data-set]","set",Ht),X("rigs").classList.toggle("on",Ht>=4),document.body.classList.toggle("galleryLight",Ht===4),Ti("[data-light]").forEach(s=>{s.classList.toggle("here",+s.dataset.light===Ht),s.setAttribute("aria-pressed",+s.dataset.light===Ht),s.setAttribute("aria-label",s.title)}),$e?.light(Ht,pi("exposure")),e&&kh(),Tt=!0}function rb(n,e=!1){let t=Gt(tt),i=Gt(n),s=Math.min(t,i),r=Math.max(t,i),o=i>t?1:-1;return Jn.play("lift",o*.53),{front:s+1,back:r,left:s,right:r+1,dir:o,pos:o===1?0:1,progress:0,start:0,finish:1,target:n,ms:0,duration:790+Oe.settings.design.inertia*6,grip:.18,held:e}}function ob(n,e){n.progress<.43&&e>=.43&&Jn.play("brush",-n.dir*.21),n.progress=e,n.pos=n.dir>0?e:1-e,Pn()}var ab=n=>Rs(n).every(e=>!qn(e)||!!Bn.get(e)?.map);function $0(n){n.pending=!1,!(Co||on||!qn(n.target)||!ab(n.target)||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(zt||(zt=rb(n.target,!0),zt.grip=n.hit.v),zt.held&&ob(zt,hv(n.distance,n.span)))}async function Ao(n,e=!0,t=!1){let i=n===0&&$n===1;if(!i&&!qn(n)||zt||on||Or())return;if(i&&Mt==="spine")return Xn({mode:"studio",page:0,one:!1,look:Ht});i&&(n=1,tr=!1);let s=i&&!Cp();(s||Co)&&(e=!1),Co=s,n=Math.max($n,n),Bi()&&da("spread");let r=Gt(tt),o=Gt(n),a=++Gs;on=!0,la++;try{let c=new Set([pn(o),pn(o+1),...Rs(tt)]);if(e&&Math.abs(o-r)<=8)for(let l=Math.min(r,o)+1;l<=Math.max(r,o);l++)c.add(pn(l));for(let l of[o,o+1])if(Al(pn(l)).amount||Ui.has(pn(l)))for(let u of[1,2])c.add(pn(l+(l===o?-u:u)));for(let l of c)if(await Is(l),a!==Gs)return;e&&Mn()&&Math.abs(o-r)<=8&&o!==r&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(zt=rb(n),t&&(zt.duration=168),Pn()):(tt=n,zh())}catch(c){a===Gs&&(console.error(c),Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+n),br(!1),Np())}finally{a===Gs&&(on=!1,zt||Up())}}function vr(n,e=!0){if(!ms){if(K.active){Fr(K.index+n);return}if(ft.goal==="closed"){Ro();return}if(gs()){G0(n);return}if(!ft.finale){if(Mt==="spine"){Fp();return}if(Bi()){da("spread",!0),Vn();return}if(e&&br(!1),n<0&&k0()){Ao(0,!1);return}if(!(n<0&&yr())){if(Co&&tt===1&&n>0){Ao(1,!1);return}if(qn(zr(n))){let t=zr(n);if(Mn())for(let i=1;i<Oe.settings.design.fanCount;i++){let s=Kp(Sn,t,n);if(!qn(s)||s<$n||s===t)break;t=s}Ao(t)}else e||br(!1)}}}}function Oh(n,e=!1,t=!1){B0(),n==="orbit"&&!e&&(ua="spread"),Zi=null,qs.clear(),Vs=null,Zn=null,!$e&&(n==="studio"||n==="orbit"||n==="spine")&&(n="read"),zt&&(!zt.held&&zt.finish!==0&&(tt=zt.target),zt=null),on&&(Gs++,on=!1),Mt=n,nr=n==="studio"&&t,Ws=!1,Si.style.cursor="",document.body.dataset.mode=n,Ti("#modes a").forEach(i=>i.classList.toggle("on",i.dataset.mode===n)),X("stage").hidden=!Mn(),X("flat").hidden=n!=="read",n==="spine"?(br(!1),Zs("tweak"),wo("\u0412\u044B\u0431\u0435\u0440\u0438 \xAB\u041A\u043E\u0440\u0435\u0448\u043E\u043A\xBB \u0438\u043B\u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u043D\u0438\u0433\u0443 \u043C\u044B\u0448\u044C\u044E")):wo(n==="orbit"?"\u0420\u0430\u0437\u043B\u0451\u0442 \xB7 X     /     \u0424\u0438\u043D\u0430\u043B \xB7 C     /     \u0421\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \xB7 H":n==="read"?"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \xB7 \u0442\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D \xB7 \u0442\u044F\u043D\u0438 \u0443\u0433\u043E\u043B\u043E\u043A \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438"),fa(Ht),zh()}function Ph(n){oa=null;let e=Nh();qn(e)&&(n>0?Ah.set(e,{amount:oi(n,0,1),upper:Eo[1]==="T"}):Ah.delete(e),zl(),Pn())}function BM(n){ms=n,X("freeze").hidden=!n}var U0=0;function z0(n){if(ps){U0=n,requestAnimationFrame(z0);return}let e=n-U0,t=Math.min(66,e);if(U0=n,!Vi&&!ms&&X("thumbs").hidden&&!document.hidden){if(Mn()&&!ne?.paused&&$e?.step(t)&&(Tt=!0),ne){if(!ne.loading&&!ne.paused){let i=ne.t+Math.min(500,e)/1e3;i>=ne.duration&&!ne.editing&&ne.custom&&Oe.settings.design.repeat?pc(i%ne.duration,!1):pc(i,!0)}}else Mt==="orbit"&&wR(ft.active&&ft.goal!=="out"?Math.min(120,e):t);if(Mn()&&!ne){if(wl&&!zt&&!on&&!Or()){let i=Math.sign(wl);qn(zr(i))?(wl-=i,Ao(zr(i),!0,!0)):wl=0}if(oa){let i=oa;if(i.p!==Nh()||zt)oa=null;else{i.ms+=t;let s=Math.min(1,i.ms/580);Ph(bh(i.from,i.to,1-(1-s)**3)),s<1&&(oa=i)}}if(Cs[0]+Cs[1]>1e-4){Cs[2]+=t*.011;for(let i=0;i<2;i++)Cs[i]*=Math.exp(-t/141);Cs[0]+Cs[1]<=1e-4&&Cs.fill(0),Tt=!0}if(zt&&!Mr){let i=zt.dir>0?1:0;Cs[i]=Math.max(Cs[i],(.018+.042*pi("flexLeaf"))*Math.sin(Math.PI*zt.progress)**2)}}if(Zi?.pending&&$0(Zi),Zn){let i=Zn;i.ms+=t;let s=oi(i.ms/(i.duration||660),0,1),r=s*s*(3-2*s),o=i.binding?ev(i.from,i.to,s):Mt==="spine"||Bi()?_r:{};if(i.binding)i.binding=o,_r={...o,top:0};else for(let a of Object.keys(i.to))o[a]=bh(i.from[a],i.to[a],r);({yaw:ri,tilt:li,panX:ai,panY:ci,zoom:Wt}=o),X("zoom").textContent=Math.round(100*Wt)+"%",Tt=!0,s===1&&(i.release&&Jn.play("sweep",-.18),Zn=null)}if(zt){let i=zt;if(!i.held){i.ms+=t;let s=oi(i.ms/i.duration,0,1);if(s>=1){i.finish&&(tt=i.target);let r=i.dir*(i.finish?-1:1);Mr||(Cs[r>0?1:0]=(i.duration<200?.084:.046)*(.45+.65*pi("flexLeaf"))),Jn.play("land",r*.51,i.duration<200?.7:1),zh()}else ob(i,bh(i.start,i.finish,.5-.5*Math.cos(s*Math.PI)))}}else Th&&!on&&(yp+=t)>=_c("interval")*1e3&&(yp=0,vr(1,!1));if(Mt==="orbit"&&bo&&_h&&!zt?.held){let i=(_h.ms+=t)*22e-5;ri=_h.yaw+.37*Math.sin(i)+.5*i,li=_h.tilt+i,Tt=!0}}if(Tt&&!Vi&&X("thumbs").hidden){Tt=!1;try{$e?.adapt(e,n,Mt==="orbit"&&gs()),hc()}catch(i){console.error(i),Mn()&&J0()}}requestAnimationFrame(z0)}function J0(){$e=null,wh=!0,Ti("#modes [data-mode=studio],#modes [data-mode=orbit],#modes [data-mode=spine],#fpTable").forEach(n=>n.setAttribute("aria-disabled","true")),Oh("read"),Ji("\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041A\u043D\u0438\u0433\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u0447\u0442\u0435\u043D\u0438\u044F.",6e3)}var fc={tweak:"gear",handpanel:"gesture",help:"info"},kr=matchMedia("(max-width:860px), (max-height:590px) and (orientation:landscape), (pointer:coarse) and (max-width:1180px)");function kp(n){X("helpHands").setAttribute("aria-pressed",String(n)),X("helpBook").setAttribute("aria-pressed",String(!n)),X("bookGuide").hidden=n,X("handGuide").hidden=kr.matches&&!n,X("panels").scrollTop=0}function Op(){let n=kr.matches&&document.body.classList.contains("camera-live"),e=X("gesture"),t=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0443\u043A\u0430\u043C\u0438";e.title=t,e.setAttribute("aria-label",t);let i=!X("help").hidden||!X("tweak").hidden;e.setAttribute("aria-expanded",String(!n&&!X("handpanel").hidden&&!(kr.matches&&i))),X("info").setAttribute("aria-expanded",String(!X("help").hidden)),X("handpanel").classList.toggle("suspended",i)}function cb(){let n=kr.matches,e=X("cam"),t=X("video");document.body.classList.toggle("compact-hands",n);let i=X(n?"gesture":"handpanel");if(e.parentNode!==i){let s=n?null:X("handstatus");i.moveBefore?i.moveBefore(e,s):i.insertBefore(e,s),t.srcObject&&t.paused&&t.play().catch(()=>{})}n?X("help").append(X("handGuide")):X("handpanel").insertBefore(X("handGuide"),X("startcam")),Op(),kp(n&&!X("handpanel").hidden)}kr.addEventListener("change",cb);cb();Ut("helpBook",()=>kp(!1));Ut("helpHands",()=>kp(!0));function Zs(n){let e=X(n);e.hidden||(e.hidden=!0,fc[n]&&X(fc[n]).classList.remove("on"),n==="handpanel"&&(ra=null,Ur.stop()),Op())}function K0(n,e=X(n).hidden){if(Object.keys(fc).forEach(t=>{t!==n&&t!=="handpanel"&&Zs(t)}),!e){Zs(n);return}X(n).hidden=!1,fc[n]&&X(fc[n]).classList.add("on"),n==="help"&&kp(kr.matches&&!X("handpanel").hidden),Op(),X("panels").scrollTop=n==="handpanel"?X("panels").scrollHeight:0}Ti(".close").forEach(n=>n.onclick=()=>Zs(n.closest("section").id));Ut("gesture",()=>{let n=kr.matches&&!Ur.active&&X("handpanel").classList.contains("suspended");K0("handpanel",n||X("handpanel").hidden)});Ut("gear",()=>K0("tweak"));Ut("info",()=>K0("help"));Ti("[data-closeup]").forEach(n=>n.onclick=()=>{q0(n.dataset.closeup),Vn()});Ut("openbook",Fp);Ti("[data-flight]").forEach(n=>n.onclick=()=>{on||zt||(br(!1),da(n.dataset.flight,!0),Vn())});Ut("circle",()=>{zp(),gc(!bo)});Ut("topView",sb);Ut("rotateView",()=>{Mt==="orbit"&&gc(!1),Ws=!Ws,kl(),Si.style.cursor=Ws?"grab":"",wo(Ws?"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \xB7 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u043B\u0438\u0441\u0442\u0430\u043D\u0438\u044F":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D")});Ti("#modes a").forEach(n=>n.onclick=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();let t=n.dataset.mode;if(t==="plan"){Bh();return}if(t===Mt&&!Vi){K.active?Lp():Or()&&Ro();return}if(K.active){Xn({mode:t,page:So(),one:tr,look:Ht,focus:xs});return}!$e&&["studio","orbit","spine"].includes(t)||on||Vi?Xn({mode:t,page:tt,one:tr,look:Ht,focus:xs}):Oh(t,!1,Mt==="spine"&&xs==="top")});Ti("[data-light]").forEach(n=>n.onclick=()=>{Fl(!1),fa(+n.dataset.light,Mt!=="spine"&&Mt!=="orbit"),Vn()});Ti("[data-corner]").forEach(n=>{n.title={LT:"\u0421\u043B\u0435\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",LB:"\u0421\u043B\u0435\u0432\u0430 \u0441\u043D\u0438\u0437\u0443",RT:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",RB:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u043D\u0438\u0437\u0443"}[n.dataset.corner],n.onclick=()=>{Eo=n.dataset.corner,zl()}});Ti("[data-view]").forEach(n=>n.onclick=()=>{tr=n.dataset.view==="one",tr&&(Co=!1),kh(),zh()});for(let n of["open","curve","flexLeaf","translucency","exposure","fold","interval"])Ys(n),X(n).oninput=()=>{Ys(n),n==="fold"?Ph(pi(n)):n==="exposure"?fa(Ht,!1):n==="interval"?X("seconds").textContent=_c(n)+" \u0441":Pn()};Ut("unfold",()=>{oa=null,Ah.delete(pn(Gt(tt))),Ah.delete(pn(Gt(tt)+1)),zl(),Pn()});Ut("reset",()=>{for(let[n,e]of Object.entries(Ir))Ys(n,n==="curve"&&Oe.settings.bindingType==="open"?0:e);fa(qr(Oe.settings).look),Pn()});Ut("zoom",()=>{kh()});Ut("plus",()=>Io(Wt*1.24));Ut("minus",()=>Io(Wt/1.24));Ut("prev",()=>vr(-1));Ut("next",()=>vr(1));Ut("play",()=>{ms&&Ur.resume(),br(!Th),Th&&!qn(zr(1))&&Ao(1,!1)});function Po(){document.body.classList.toggle("clean"),Tt=!0}Ut("hide",Po);Ut("restore",Po);Ut("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():Po()}catch{Po()}});X("scrub").oninput=()=>{Ys("scrub"),X("number").textContent=_c("scrub")+" / "+qt};X("scrub").onchange=()=>{if(br(!1),zt||on){Np();return}Ao(_c("scrub"),!1)};var Vi=!1,xp=0,Sl=!1,Sp=null,j0=!1;function Bp(){return Ni.active()?{mode:"plan",page:Ni.page,individual:Ni.individual}:{mode:Mt,page:yr()&&So()===tt?0:So(),look:Ht,one:tr,angle:ne?"show":$i||(K.active?K.lit?"glass":K.layout:ft.goal==="out"?ft.target:ua),focus:xs,top:nr}}function Q0(n){return nf(n,qt,Sn,qr(Oe.settings).look)}function IR(){let n=yr()?0:So();for(let e of Ti("#modes a")){let t=e.dataset.mode,i=t==="plan"?{mode:t,page:n}:{mode:t,page:n,top:nr||Mt==="spine"&&xs==="top",look:Ht,one:tr,focus:xs};e.href=Q0(i),Mt===t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")}for(let e of Ti(".share"))e.hidden=Oe.preview}function Tp(){let n=Bp(),e=Yr(n.page,qt,Sn),t=["plan","spine"].includes(n.mode)?"":" \xB7 "+(n.page===0?"0\u20131":Rl()?n.page:e.join("\u2013"));if(document.title=Oe.title+" \xB7 "+cv[n.mode]+t,Oe.preview&&window.parent!==window){let i=n.mode==="spine"||Bi()?[1]:Rl()?[n.page]:e;try{sessionStorage.setItem("sdvig-spread:"+new URLSearchParams(location.search).get("preview"),String(i[0]||n.page))}catch{}let s=n.mode==="orbit"?n.angle==="glass"?"table":n.angle:"book";window.parent.postMessage({type:"sdvig-position",pages:i,view:s},location.origin)}return Ep(n.mode==="plan"?0:e[0]),IR(),Q0(n)}function Vn(n=!1){if(!Sl||Vi)return;let e=Tp();e!==location.hash&&(n||Oe.preview||window.parent!==window?history.replaceState({sdvig:!0},"",e):history.pushState({sdvig:!0},"",e))}function lb(){Ni.hide(),j0=!1}function ub(){if(Ni.active()){if(j0){history.back();return}lb(),Sp?(Sp=null,Vn(!0)):Xn({mode:"read",page:Ni.page,one:!1,look:qr(Oe.settings).look},!0)}}function Bh(n=!1,e=!1,t=So(),i=!1,s=!0){Ni.active()||(Sp=e?null:Bp()),ex(),zt&&(zt=null,Pn()),br(!1),on&&(Gs++,on=!1),Object.keys(fc).forEach(Zs),document.body.classList.contains("clean")&&Po(),Ni.show({sourceLayer:_a,total:qt,pdf:Sh,settings:Oe.settings,split:Sn,firstPage:$n,page:Math.max(t,$n),individual:i,center:s},n),e||(j0=!Oe.preview&&window.parent===window,Vn())}var Ni=pv({fit:bp,close:ub,changed:()=>Vn(!0),open:n=>Xn(n)});Ut("gallerybtn",()=>Bh());Ut("number",()=>Bh(!0));async function PR(){if(Oe.preview)return;let n=new URL(location.href);n.search="",Oe.demo?Oe.standalone||n.searchParams.set("demo",Oe.demo):n.searchParams.set("id",Oe.id),Wr(Oe.settings)||n.searchParams.set("thread","0"),n.hash=Q0(Bp());try{await navigator.clipboard.writeText(n.href),Ji("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",1750)}catch{X("address").value=n.href,X("linkSheet").showModal(),X("address").select()}}Ti(".share").forEach(n=>n.onclick=PR);Ut("closeLink",()=>X("linkSheet").close());var N0,wh=!1;async function Vp(){$e||wh||(N0||(N0=(async()=>{try{$e=lM(X("stage"),await vR(),()=>{Tt=!0},Px(Cl),qt,Oe.artwork,Ji,Rc(qt,Sn)),$e.finish(Mi[Oe.settings.paper],Oe.settings);for(let[n,e]of Bn)e.image&&!e.map&&(!e.print||e.proofs)&&nb(e,n);X("stage").firstElementChild.addEventListener("webglcontextlost",n=>{n.preventDefault(),wh=!0,J0()})}catch(n){console.warn(n),$e=null,wh=!0}})()),await N0)}async function Xn(n,e=!1,t=!1){let i=$n>1&&(n.page??1)<$n;i&&(n={...n,page:$n}),B0();let s=++xp,r=n.page===0&&$n===1&&["read","studio","orbit","spine"].includes(n.mode),o=n.mode==="plan"?0:n.page||1;if(Vi=!0,br(!1),Gs++,la++,on=!1,zt=null,Zn=null,Zi=null,qs.clear(),Vs=null,X("linkSheet").open&&X("linkSheet").close(),Zs("tweak"),Zs("help"),n.mode==="plan"){Sl||(Ht=qr(Oe.settings).look),Bh(!1,t,n.page,n.individual,n.page>1),Sl=!0,Vi=!1,X("loading").hidden=!0,!t||i?Vn(e||i):Tp();return}let a=["spine","studio","orbit"].includes(n.mode);a&&!$e&&!wh&&!Ni.active()&&(X("loading").hidden=!1),on=!0;try{let c=[];a&&c.push(Vp().then(()=>$e?.ready(n.look??Ht)));let l=Yr(o,qt,Sn),u=a&&l.some(h=>Ui.has(h))?ca({source:o,target:o}):l;for(let h of u)c.push(Is(h));if(a&&c.push(Is(1)),await Promise.all(c),s!==xp)return;lb(),Sp=null,tt=o,Co=r&&!Cp(),r?tr=!1:n.one!==void 0&&(tr=n.one),n.focus&&(xs=n.focus),n.mode==="orbit"&&(ua=fi.includes(n.angle)||Qx(n.angle)?"spread":n.angle||"spread"),Ht=n.look??Ht,on=!1,a&&!$e?J0():(Oh(n.mode,!0,n.top),Z0(),n.mode==="orbit"&&(fi.includes(n.angle)||eu(n.angle))&&Br(n.angle),n.mode==="orbit"&&n.angle==="show"&&Dp())}catch(c){if(s!==xp)return;if(on=!1,console.error(c),!Sl||!$e&&Mn()&&!Ni.active()){mb("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E.");return}Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{s===xp&&(Sl=!0,Vi=!1,on=!1,X("loading").hidden=!0,X("error").hidden&&(!t||i&&location.hash?Vn(e||i):Tp()))}}function hb(){if(!Oe)return;let n=qr(Oe.settings);return Xn(location.hash?lv(location.hash,qt,!1,n.look):n,!0,!0)}window.addEventListener("hashchange",hb);function Ap(n){let e=document.activeElement===X("startcam");X("cam").hidden=!n,X("startcam").textContent=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443",document.body.classList.toggle("camera-live",n),Op(),n&&kr.matches&&e&&X("gesture").focus({preventScroll:!0})}var Ur=window.SdvigHands.create({video:X("video"),canvas:X("pose"),landmarks(n,e,t){if($e?.hands(n)&&(Tt=!0),n.length!==1||ne||!Mh()||!Mn()||ms)return Bs&&Ch(),K.active&&(K.hover=0),!!ne;if(ft.active&&ft.goal!=="out")return!0;let i=n[0],s=tf(i,t),r=s.x*innerWidth,o=s.y*innerHeight;if(K.active){if(Bs)return s.pinch>.57?(Bs.closed&&Dr(),Ch(),!0):(!K.close&&s.size>Bs.size*1.36&&Dr(Bs.p),K.close||ZM(Bs,r,o),!0);if(K.hover=Pp()&&!K.close?Lo($e.leafAt(r,o)?.page||0):0,s.pinch<.3){if(K.close)return Bs={p:K.close,size:s.size,closed:!0},!0;let a=YM(r,o);return a&&(Bs={...a,size:s.size}),!0}return!1}if(!zt&&!Or()&&!Bi()&&Mt!=="spine"&&!Mr){let a=$e.hit((1-i[8].x)*innerWidth,i[8].y*innerHeight);a&&(Cs[a.side>0?1:0]=.085*a.u)}return!1},next:()=>FM(1),prev:()=>FM(-1),spread:n=>{Mh()&&(n?Br():Ip(!1,!0))},finish:()=>{Mh()&&ft.goal!=="closed"&&H0()},zoom:n=>{Mh()&&!ms&&!ft.finale&&Io(Wt*n)},paused:BM,status:(n,e)=>{X("handstatus").textContent=n||"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430",X("handstatus").dataset.state=e,(e==="off"||e==="error")&&(Ap(!1),BM(!1)),(e==="ready"||e==="tracking")&&Ur.active&&X("cam").hidden&&Ap(!0)}}),ra=null;Ut("startcam",async()=>{if(ra||Ur.active){ra=null,Ur.stop();return}let n=ra={};X("startcam").textContent="\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C";try{let e=await Ur.start();ra===n&&e&&X("cam").hidden&&Ap(!0)}catch(e){if(ra!==n)return;console.error(e),Ap(!1),X("handstatus").dataset.state="error",X("handstatus").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."}finally{ra===n&&(ra=null)}});Ut("freeze",()=>Ur.resume());Ut("stopmini",()=>Zs("handpanel"));Ut("rehearse",async()=>{kr.matches&&Zs("help"),Mt!=="orbit"&&await Xn({mode:"orbit",page:tt,look:Ht}),Mt==="orbit"&&!document.body.classList.contains("clean")&&Po()});var Si=X("touch"),qs=new Map,LR=dv(),Zi=null,Vs=null,Tl=0;function fb(){let[n,e]=Array.from(qs.values());return{d:Math.hypot(n.x-e.x,n.y-e.y),x:(n.x+e.x)/2,y:(n.y+e.y)/2}}function ex(){Dl(),(K.held||K.scrubbing||K.preview!=null)&&Ch(),zt?.held&&(zt=null,Pn()),Zi=null,Vs=null,qs.clear(),Si.style.cursor=""}function DR(n,e,t){let i=e-n.x,s=t-n.y;return n.hit?dm(i,s,n.hit.axis):{across:i,down:s}}Si.oncontextmenu=n=>n.preventDefault();Si.onpointerdown=n=>{if(ne)return;if(ft.finale){ft.goal==="closed"&&Ro();return}if(ms||on||Vi||zt&&!zt.held)return;let e=n.clientX,t=n.clientY;if(zp(),Si.setPointerCapture(n.pointerId),qs.set(n.pointerId,{x:e,y:t}),qs.size===2){(K.held||K.scrubbing||K.preview!=null)&&Ch(),zt?.held&&(zt=null,Pn()),Vs=fb(),Zi=null,Tl=0;return}if(qs.size!==1)return;let i=Mt==="spine"&&xs==="top"||Bi(),s=Mn()&&!gs()&&(Mt!=="spine"||i)?$e.hit(e,t,i,n.pointerType==="touch"?14:7):null,r=K.active&&!!K.close&&vn.zoom>1.015,o=n.button===2||n.shiftKey||n.button===1||r,a=Mn()&&(n.altKey||Ws),c="orbit";o||!Mn()?c="pan":!a&&s?c=i?Bi()?"orbit":"cover":"paper":!a&&Wt>=1.55&&Mt!=="orbit"&&(c="pan"),Mt==="orbit"&&gc(!1);let l=performance.now();Zi={id:n.pointerId,x:e,y:t,lastX:e,lastY:t,pan:o,detail:r,sample:l,distance:0,speed:0,threshold:n.pointerType==="touch"?7:4,type:c,hit:s,moved:!1},K.browsing&&!o&&Pp()?Zi.leaf=$M(e,t,K.close||$e.leafAt(e,t)?.page):K.active&&!o?Zi.leaf=YM(e,t):gs()&&!o&&In.expanded===1&&ft.goal==="out"&&(Zi.print=$e.leafAt(e,t)?.facing,Dl()),(c==="paper"||c==="cover")&&br(!1)};function db(n){if(ms||ne)return;let e=n.clientX,t=n.clientY;if(!qs.has(n.pointerId)){if(Pp()&&!K.close&&!Bs){K.hover=Lo($e.leafAt(e,t)?.page||0),Si.style.cursor=K.hover?"pointer":"grab",Tt=!0;return}if(!K.active&&gs()&&In.expanded===1&&ft.goal==="out"&&n.pointerType!=="touch"){Mo={x:e,y:t,ms:Mo?.ms??42};return}if(Mn()&&!zt&&n.pointerType==="mouse"){let c=Mt==="spine"&&xs==="top"||Bi(),l=!Or()&&!Ws&&!n.altKey&&(Mt!=="spine"||c)?$e.hit(e,t,c):null;Si.style.cursor=n.shiftKey?"move":l?!c&&tu(l)?l.side*(l.v-.5)>0?"nesw-resize":"nwse-resize":c||l.u>.75?"pointer":"ew-resize":"grab"}return}if(qs.set(n.pointerId,{x:e,y:t}),qs.size===2&&Vs){let c=fb();Io(Wt*c.d/Math.max(1,Vs.d),c.x,c.y),gs()?(vn.panX+=c.x-Vs.x,vn.panY+=c.y-Vs.y):(ai+=c.x-Vs.x,ci+=c.y-Vs.y),Vs=c,Tt=!0;return}let i=Zi;if(!i||n.pointerId!==i.id)return;let s=e-i.x,r=t-i.y;if(!i.moved&&Math.hypot(s,r)<i.threshold)return;let{across:o,down:a}=DR(i,e,t);if(!i.moved){if(Tl=0,i.print&&ft.goal==="out"&&!K.active&&!n.altKey){let c=ft.target==="wave"&&In.weights[2]===1,l=ft.target==="tunnel"&&In.weights[1]===1,u=l||innerWidth/innerHeight<.88;(c||l)&&(u?Math.abs(r)>=Math.abs(s):Math.abs(s)>=Math.abs(r))&&(i.seeking={start:c?In.clock:In.travel,vertical:u,span:c?9.52:Math.PI/.236})}i.type==="paper"?(i.type=uv(i.hit,s,r),i.type==="fold"?(Jn.play("fold",i.hit.side*.7),Eo=(i.hit.side<0?"L":"R")+(i.hit.v>.5?"T":"B"),zl(),i.start=pi("fold")):i.type==="flip"&&(i.dir=o<0?1:-1,i.span=Math.max(100,Math.min(i.hit.axis.span,innerWidth*1.2)),i.target=zr(i.dir),qn(i.target)&&!ab(i.target)&&Promise.all(Rs(i.target).filter(qn).map(Is)).then(()=>{Zi===i&&!on&&$0(i)}).catch(()=>{}))):i.type==="orbit"&&nr&&(nr=!1,kl(),Vn(!0))}if(i.moved=!0,gs()){if(i.seeking){let c=i.seeking;ft.seek(c.start+c.span*(c.vertical?-r/innerHeight:s/innerWidth)),In=ft.tick(0),Si.style.cursor="grabbing"}else i.leaf?ZM(i.leaf,e,t):i.pan||K.active?(Xs=null,vn.panX+=e-i.lastX,vn.panY+=t-i.lastY):(vn.ry+=(e-i.lastX)*.004,vn.rx+=(t-i.lastY)*.004);Tt=!0}else if(i.type==="riffle")i.steps=Math.min(9,Math.floor(Math.abs(a)/21)),Mr||(Cs[i.hit.side>0?1:0]=.135);else if(i.type==="fold"){let c=-i.hit.side*o+(i.hit.v>.5?1:-1)*a;Ph(i.start+c/Math.max(58,i.hit.axis.span*.245))}else if(i.type==="flip"){let c=performance.now(),l=-o*i.dir;if(l!==i.distance){let u=Math.max(8,c-i.sample);i.speed=(l-i.distance)/u,i.sample=c,i.distance=l}i.pending=!0,Si.style.cursor="grabbing"}else if(i.type==="pan")(!i.hit||i.pan||Wt>1.01)&&(ai+=e-i.lastX,ci+=t-i.lastY,Tt=!0);else if(i.type==="orbit"){if(!Mr){let c=Math.min(.09,.0027*Math.hypot(e-i.lastX,t-i.lastY));Cs[e>i.lastX?0:1]=c}bo=!1,ri-=(e-i.lastX)*.007,li=Mt==="orbit"?li+(t-i.lastY)*.006:oi(li+(t-i.lastY)*.006,0,1.374),Tt=!0}i.lastX=e,i.lastY=t}Si.onpointermove=db;Si.onpointerleave=()=>{Dl(),!K.held&&K.hover&&(K.hover=0,Si.style.cursor="",Tt=!0)};function pb(n,e=!1){if(!qs.has(n.pointerId))return;let t=Zi;if(!e&&t&&t.id===n.pointerId&&(n.clientX!==t.lastX||n.clientY!==t.lastY)&&db(n),qs.delete(n.pointerId),qs.size<2&&(Vs=null),!t||n.pointerId!==t.id)return;if(Zi=null,Si.style.cursor="",t.seeking){e&&(ft.seek(t.seeking.start),In=ft.tick(0),Tt=!0);return}if(K.active){if(t.detail&&!t.moved&&!e){Dh(xc);return}if(t.leaf?.browse){TR(t,n,e);return}if(e&&t.leaf){let a=K.leaf(t.leaf.p);a.dx=t.leaf.ox,a.dy=t.leaf.oy}t.leaf&&Ch(),!t.moved&&!e&&!t.pan&&(K.close||t.leaf)&&Dr(t.leaf?.p);return}if(t.print&&!e&&!t.moved&&gs()){AR(t.print);return}if(t.type==="riffle"){!e&&t.steps&&(wl=t.steps*t.hit.side,Jn.play("brush",t.hit.side*.53));return}if(t.type==="fold"){let a=pi("fold"),c=e?t.start:a<.34?0:a*.82;Mr?Ph(c):oa={p:Nh(),from:a,to:c,ms:0};return}let i=n.clientX-t.x,s=n.clientY-t.y,r=Math.abs(i)>36&&Math.abs(i)>Math.abs(s)*1.3;if(t.type==="flip"){let a=performance.now()-t.sample<100?t.speed:0,c=!e&&!ms&&(qn(t.target)||t.dir<0&&k0())&&fv(t.distance,t.span,a);if(!e&&t.pending&&!ms&&$0(t),zt?.held){let l=zt;if(e||ms||!c&&l.progress===0){zt=null,Pn();return}l.held=!1,l.start=l.progress,l.finish=c?1:0,l.duration=135+Math.abs(l.finish-l.progress)*(c?465:370)}else c&&vr(t.dir);return}if(e||ms)return;if(t.type==="cover"&&(!t.moved||r)){Fp();return}if(t.type==="paper"){if(tu(t.hit)){Jn.play("fold",t.hit.side*.65),Eo=(t.hit.side<0?"L":"R")+(t.hit.v>.5?"T":"B"),zl(),Ph(pi("fold")>.4?0:.77);return}if(t.hit.u>.75){vr(t.hit.side);return}}if(!Mn()&&Wt<=1&&r){ai=ci=0,Tt=!0,vr(i<0?1:-1);return}if(t.moved)return;let o=performance.now();if(Tl&&o-Tl<340){Tl=0,gs()?vn.zoom>1.01?Rp():WM(2.1,n.clientX,n.clientY):Wt>1.01?Io(1):Io(2.05,n.clientX,n.clientY);return}Tl=o,!Mn()&&Wt<=1&&(t.x<innerWidth*.18||t.x>innerWidth*.82)&&vr(t.x<innerWidth/2?-1:1)}Si.onpointerup=n=>pb(n);Si.onpointercancel=Si.onlostpointercapture=n=>pb(n,!0);window.addEventListener("blur",ex);var xh=0,VM=0;Si.addEventListener("wheel",n=>{if(n.preventDefault(),ne||ms||Zi||Vs||Vi||ft.finale)return;let e=n.deltaMode===1?16:n.deltaMode===2?innerHeight:1;if(K.active&&K.close&&vn.zoom>1.015&&!n.ctrlKey&&!n.metaKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)){Xs=null,vn.panX-=n.deltaX*e,vn.panY-=n.deltaY*e,Tt=!0;return}if(K.browsing&&!K.close&&!n.ctrlKey&&!n.metaKey){let t=performance.now(),i=(Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY)*e;(t-VM>180||i*xh<0)&&(xh=0),VM=t,xh+=oi(i,-104,104);let s=Math.trunc(xh/64);s&&(xh-=64*s,Fr(K.index+s));return}if(!n.ctrlKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)*1.25){let t=LR(n.deltaX*e,performance.now());t&&vr(t);return}zt||Io(Wt*Math.exp(oi(-n.deltaY*e*(n.ctrlKey?.009:.0015),-.4,.4)),n.clientX,n.clientY)},{passive:!1});window.addEventListener("resize",()=>{$e?.resize(),Tt=!0});window.addEventListener("keydown",n=>{if(X("linkSheet").open||Vi||!Sl)return;if(ne){[" ","Escape","ArrowLeft","ArrowRight"].includes(n.key)&&n.preventDefault(),n.key==="Escape"?Pl():n.key===" "?X("pause40").click():n.key==="ArrowRight"?Mp(1):n.key==="ArrowLeft"&&Mp(-1);return}if(n.key==="Escape"){X("thumbs").hidden?kr.matches&&!X("help").hidden?Zs("help"):X("lightMenu").hidden?K.close?Dr():ft.goal==="closed"||gs()?Ro():document.body.classList.contains("clean")?Po():Object.keys(fc).forEach(Zs):Fl(!1):ub();return}let e=n.key.toLowerCase(),t=K.active&&["f","\u0430","enter"," "].includes(e),i=K.browsing&&(n.target===X("browseScrub")&&(t||["arrowleft","arrowright","pageup","pagedown","home","end"].includes(e))||n.target===X("shapeAmount")&&t);if(!(n.key===" "&&n.target?.tagName==="BUTTON"&&!Or()||!i&&["INPUT","TEXTAREA","SELECT"].includes(n.target?.tagName)||n.target?.isContentEditable||!X("thumbs").hidden||n.ctrlKey||n.metaKey||n.altKey)){if(t){if(n.preventDefault(),n.repeat)return;e==="enter"?Lp():e===" "?Dr():qM();return}if(Mn()&&(n.code==="KeyC"||e==="c"||e==="\u0441"||n.code==="KeyX"||e==="x"||e==="\u0447")){n.preventDefault(),n.repeat||(n.code==="KeyC"||e==="c"||e==="\u0441"?H0():bR());return}if(ft.finale){ft.goal==="closed"&&!n.repeat&&Ro();return}if(["arrowleft","arrowright","pageup","pagedown"," ","home","end"].includes(e)&&n.preventDefault(),Mt==="spine"&&(e===" "||e==="enter")){Fp();return}e==="arrowright"||e==="pagedown"?vr(1):e==="arrowleft"||e==="pageup"?vr(-1):e==="home"?K.active?Fr(1):Ao($n===1?0:$n,!1):e==="end"?K.active?Fr(K.count):Ao(qt,!1):e===" "?X(gs()?"motion":"play").click():e==="0"?(nr=!1,kh(),Mt==="studio"&&Vn(!0)):e==="t"||e==="\u0435"?sb():e==="="||e==="+"?Io(Wt*1.23):e==="-"?Io(Wt/1.23):e==="h"||e==="\u0440"?Po():e==="g"||e==="\u043F"?Bh():/^[1-8]$/.test(e)&&Mn()&&(fa(+e-1,!1),Vn())}});function mb(n){Ep(0),X("loading").hidden=!0,X("error").querySelector("p").textContent=n,X("error").hidden=!1,X("retry").onclick=()=>location.reload()}function gb(){let{title:n,author:e,settings:t}=Oe;X("bookTitle").textContent=X("edition").textContent=n,X("brand").title=[n,e].filter(Boolean).join(" \xB7 "),X("byline").textContent=e,X("byline").hidden=!e,X("stockName").textContent=Mi[t.paper].label+" \xB7 "+t.design.weight+" \u0433/\u043C\xB2";let i=Hx(t.design.scenes)||40,s=dM(i,!0),r=X("play40");r.title="\u041F\u043E\u043A\u0430\u0437 \xB7 "+s,r.setAttribute("aria-label",r.title),r.lastChild?.nodeType===3&&(r.lastChild.nodeValue="\u041F\u043E\u043A\u0430\u0437 "+s),X("linkHint").hidden=Oe.preview,X("loading").firstElementChild.textContent=n}var HM=0,bl=new Map;async function UR(n){let e=++HM;if(!n?.token||ps||!Oe?.preview)return;let t=()=>e!==HM||ps||ne&&!ne.paused||!!ne?.editing,i=Oe.settings.design;if(!i.scenes.length||(await Vp(),!$e||t()))return;let s=fh(i.scenes,Dc(cr(qt,!1,Sn))),r=JSON.stringify({...Oe.settings,design:{...i,scenes:null}});for(let o=0;o<i.scenes.length;o++){if(t())return;let a=s.evaluate(s.times[o]+i.scenes[o].seconds*.5),c=r+JSON.stringify([s.times[o],i.scenes[o-1],i.scenes[o]]);try{if(!bl.has(c)){if(xr(a.s)&&!await Uh())continue;let l=ca(a),u=l.filter(f=>!Bn.has(f));if(await Promise.all([$e.ready(a.s.light),...l.map(Is)]),t()||!$e)return;let h=tt;try{$e.light(a.s.light,1.05),$e.output(352,198),Rh(a),X0(a,s.times[o]+a.s.seconds*.5,null),bl.set(c,$e.canvas.toDataURL("image/webp",.84)),bl.size>64&&bl.delete(bl.keys().next().value)}finally{tt=h,$e.output(),ne?.shot?($e.light(ne.shot.s.light,1.05),Rh(ne.shot),jM()):($e.light(Ht,pi("exposure")),Pn(),Mn()&&hc());let f=new Set([1,...Yr(tt,qt,Sn),...ne?.shot?ca(ne.shot):[]]);if(!on&&!zt)for(let d of u)!f.has(d)&&Math.abs(d-tt)>4&&mc(d);Tt=!0}await new Promise(f=>requestAnimationFrame(f))}if(t())return;parent.postMessage({type:"sdvig-thumb",token:n.token,index:o,url:bl.get(c)},location.origin)}catch(l){console.warn("\u041F\u0440\u0435\u0432\u044C\u044E \u0441\u0446\u0435\u043D\u044B",l)}}}var vh=0,Ll,yh;function xb(n){if(!(!Oe.preview||!$e)){if(n?.action==="snapshot"){let e=Math.round(innerWidth*(n.vertical?1:.5)),t=Math.round(innerHeight*(n.vertical?.5:1)),i=Math.min(2,devicePixelRatio||1);document.body.classList.add("studio-clean");try{$e.output(Math.round(e*i),Math.round(t*i)),hc(),parent.postMessage({type:"sdvig-reference",url:$e.canvas.toDataURL("image/webp",.94)},location.origin)}finally{$e.output(),document.body.classList.remove("studio-clean"),Tt=!0}return}["lights","select",""].includes(n)&&(Ll??(Ll=Tx(()=>$e,()=>Oe.settings,(e,t)=>{t?($e.lamps(e),Tt=!0):parent.postMessage({type:"sdvig-adjust",data:e},location.origin)})),Ll.show(n))}}async function NR(n){let e=performance.now();try{for(;Vi||on||$i||ne?.loading;){if(performance.now()-e>3e4)throw Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.");await new Promise(t=>setTimeout(t,30))}if(!Mn()||!$e)throw Error("\u041E\u0442\u043A\u0440\u043E\u0439 3D-\u0432\u0438\u0434 \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.");if(ps)throw Error("\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430.");await $e.ready(ne?.shot?.s.light??Ht),xb(n)}catch(t){Ji(t.message||"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442."),parent.postMessage({type:"sdvig-reference",url:null},location.origin)}}async function FR(n){let e=[];try{if(await Vp(),$e&&await Uh()){let t=rs;t?.proofs&&(t.analysis??(t.analysis=hM(t.proofs,()=>t===rs)),e=await t.analysis)}}catch{}parent.postMessage({type:"sdvig-analysis",token:n,metrics:e},location.origin)}async function zR(n){if(n.source!==window.parent||n.origin!==location.origin)return;if(yh&&n.data?.cmd!=="cancel-export"&&await yh,n.data?.type==="sdvig-guides"&&n.data.data?.action==="snapshot"&&Oe?.preview)return yh=NR(n.data.data).finally(()=>{yh=null}),yh;if(n.data?.type==="sdvig-guides"&&Oe?.preview)return xb(n.data.data);if(n.data?.type==="sdvig-analyse"&&Oe?.preview)return FR(n.data.data?.token);if(n.data?.type==="sdvig-thumbnails"&&Oe?.preview)return UR(n.data.data);if(n.data?.type==="sdvig-clean"&&Oe?.preview){document.body.classList.toggle("studio-clean",!!n.data.value),Tt=!0;return}if(n.data?.type==="sdvig-move"&&Oe?.preview)return QM(n.data.data);if(n.data?.type!=="sdvig-preview")return;if(ps&&n.data.cmd==="cancel-export"){ps.userCancel=!0,ps.cancel=!0;return}if(ps&&n.data.cmd!=="export"){if(!n.data.cmd&&n.data.destination==null){let g=Lc({...Oe.settings,...n.data.settings},Sn,qt);if(JSON.stringify(g)===JSON.stringify(Oe.settings))return}ps.cancel=!0,ps.userCancel=!1}let{title:e,author:t,settings:i,destination:s}=n.data;Ll?.active&&(s!=null||n.data.cmd&&n.data.cmd!=="guides")&&Ll.show("");let r=Oe.settings;typeof e=="string"&&(Oe.title=e.trim()||"\u0411\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F"),typeof t=="string"&&(Oe.author=t.trim());let o=Oe.settings=Lc({...r,...i},Sn,qt);gb();let a=o.design;ne&&JSON.stringify(a)!==JSON.stringify(r.design)&&n.data.cmd!=="pause"&&(ne.editing&&a.scenes[ne.editing.index]?(ne.custom=fh(a.scenes,Dc(cr(qt,!1,Sn))),ne.duration=ne.custom.duration,!ne.loading&&ne.shot&&(ne.shot=ne.custom.evaluate(ne.t))):yc());let c=JSON.stringify(a.leaves)!==JSON.stringify(r.design.leaves);if(c){let g=Ui;Ui=d0(a,Sn,qt);for(let[x,m]of Bn)m.map&&(g.has(x)||Ui.has(x))&&wp(m,x)}a.forces.paper&&a.forces.settle&&(!r.design.forces.paper||!r.design.forces.settle)&&ft.active&&!K.active&&!ne&&(ft.relaunch(),In=ft.tick(0),Nr());let l=["weight","wear","ribbon","ribbonColor","finish","strength","media","lamps","key","rim","skin","fiber","diffusion","scatter","placed","inertia","fanCount","threadVisible","forces","path","stage","build"].some(g=>JSON.stringify(a[g])!==JSON.stringify(r.design[g]));(c||l||["paper","binding","bindingType","thread"].some(g=>o[g]!==r[g]))&&($e?.finish(Mi[o.paper],o),Mn()&&$e&&Pn()),Fh(),o.light!==r.light&&fa(qr(o).look,!1);let h=s===-3?!["studio","spine"].includes(Mt)||Ni.active()||on||zt:Number.isInteger(s)&&s>=-2&&s<=qt&&(s<=0||!["studio","read"].includes(Mt)||Vi||Ni.active()||on||zt||!Rs(tt).includes(s)),f=o.vellum.join()!==r.vellum.join(),d=(a.diffusion!==r.design.diffusion||o.translucency!==r.translucency||o.vellumInk!==r.vellumInk)&&o.vellum.length;if(f||d){rs&&(rs=null,$e?.unmount());for(let[g,x]of Bn)f&&(o.vellum.includes(g)||r.vellum.includes(g))?g===1||Rs(tt).includes(g)?RR(g):mc(g):d&&x.film&&x.proofs&&(Ic(x.print,x.proofs,o,x.image,x.film),x.map&&(wp(x,g),x.map.needsUpdate=!0,x.map.userData.raw.needsUpdate=!0,x.map.userData.raw.userData.transmission=o.translucency/100))}if(h)return vh++,Xn(s===-2?{mode:"studio",page:tt===1&&qt>1?2:tt,one:!1,look:Ht}:s>0?{mode:Mt==="read"?"read":"studio",page:s,one:!1,look:Ht}:{mode:"spine",page:tt,look:Ht,focus:s===-1?"head":"seam"},!0);if(f||d){if(Ni.active()||Or()||Vi||on||zt){if(o.view===r.view&&o.start===r.start)return Xn(Bp(),!0)}else if(f){let g=++vh,x=[...new Set([...Yr(tt,qt,Sn),1])];try{await Promise.all(x.map(Is))}catch{Ji("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u0430\u043B\u044C\u043A\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435.");return}if(g!==vh)return;Mt==="read"?ib():Pn(),Z0(),Up()}else Mn()&&Pn();Tt=!0}if(!n.data.cmd&&(o.start!==r.start||o.view!==r.view)){let g=++vh;if(await Xn(qr(o),!0),g!==vh)return;o.light!==Oe.settings.light&&fa(qr(Oe.settings).look,!1)}if(n.data.cmd){await kR(n.data.cmd,n.data.data);return}Vi||Tp()}async function kR(n,e){if(n==="export")return ER(e);if(n==="grab"){if(!ne?.custom||!ne.shot||ne.loading||!Oe.preview)return;ne.paused=!0,To();let{s:i,index:s}=ne.shot,r=oi((ne.t-ne.custom.times[s])/i.seconds,0,1);parent.postMessage({type:"sdvig-moment",index:s,at:r},location.origin);return}if(n==="scrub"){if(!Number.isInteger(e?.index)||!Oe.settings.design.scenes[e.index])return;(!ne?.custom||ne.editing||ne.shot?.index!==e.index)&&await OM("cue",e.index),ne?.custom&&(ne.paused=!0,Ih(ne.custom.times[e.index]+oi(e.at,0,.999999)*Oe.settings.design.scenes[e.index].seconds));return}if(n==="drop"){(!ft.active||ne||K.active)&&await Xn({mode:"orbit",page:tt,look:Ht,angle:"wave"},!0),ft.relaunch(),In=ft.tick(0),Nr(),Tt=!0;return}if(n==="layout"){if(e!=="book"&&!fi.includes(e)&&!eu(e))return;if(Ll?.show(""),ne&&yc(),Mt!=="orbit"||Ni.active()||on||Vi||zt)return Xn({mode:"orbit",page:tt,look:Ht,angle:e==="book"?"spread":e},!0);if(e==="book"){Ro(),Vn(!0);return}return Br(e)}if(n==="macro"){if(ne&&Pl(),e==="thread")return Xn({mode:"spine",page:tt,look:Ht,focus:"macro"},!0);await Xn({mode:"studio",page:tt===1&&qt>1?2:tt,look:Ht,one:!1},!0),$e&&(nr=!0,li=.25,ri=0,Wt=8,ai=-1.05*innerHeight*Wt/5.4,ci=0,Tt=!0,X("zoom").textContent="800%");return}if(n==="rig")return QM(e);if(n==="play"||n==="from"||n==="cue"||n==="stop"||n==="pause")return OM(n,e);if(ne&&Pl(),n==="capture"){if(Mt!=="studio"){Ji("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442\u043A\u0440\u043E\u0439 \u0440\u0430\u043A\u0443\u0440\u0441 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u0430");return}window.parent.postMessage({type:"sdvig-camera",index:e,camera:{yaw:ri,tilt:li,zoom:Wt,x:ai/innerWidth,y:ci/innerHeight}},location.origin);return}if(n==="frame"||n==="wing"){(Mt!=="studio"||!Rs(tt).includes(e)||n==="frame")&&await Xn({mode:"studio",page:e,one:!1,look:Ht},!0),n==="wing"&&$e?.extras.wing(Ui.get(e)?.page);return}if(n==="edge"){await Xn({mode:"spine",page:tt,look:Ht,focus:"case"},!0),Zn=null,ri=1.28,li=1.22,Wt=1.13,Tt=!0;return}if(n==="endpaper"){await Xn({mode:"studio",page:e,one:!1,look:Ht},!0),Hs=e,Pn(),Fh();return}if(n==="jacket"&&Mt==="spine"){X("unwrap").click();return}await Xn({mode:"spine",page:tt,look:Ht,focus:n==="back"?"back":n==="spine"?"seam":"case"},!0),n==="jacket"&&X("unwrap").click()}function OR(){if(Oe.preview||!Wr(Oe.settings))return;X("stitchChoice").hidden=!1;function n(e){Oe.settings.design.threadVisible=e,Mc("[data-sewing]","sewing",+e),$e&&($e.finish(Mi[Oe.settings.paper],Oe.settings),Mn()&&Pn()),Tt=!0}n(new URLSearchParams(location.search).get("thread")!=="0");for(let e of Ti("[data-sewing]"))e.onclick=()=>n(e.dataset.sewing==="1")}async function BR(){try{Oe=await Xx(new URLSearchParams(location.search)),Oe.settings.bindingType==="open"&&Ys("curve",0),{total:qt,source:Sh,split:Sn,firstPage:$n=1}=Oe,OR(),document.body.classList.toggle("editing",!!Oe.preview);let n=!Oe.preview&&Sx(new URLSearchParams(location.search));if(n&&(document.body.dataset.player=n.skin,n.accent)){let e=new N(...new ct(n.accent).toArray()).dot(new N(.2126,.7152,.0722));document.body.style.setProperty("--player-accent",n.accent),document.body.style.setProperty("--player-ink",e>.179?"#101012":"#fff")}if(Ui=d0(Oe.settings.design,Sn,qt),Oe.trim=await qx(Oe),Cl=Oe.trim.w/Oe.trim.h,document.documentElement.style.setProperty("--trim",String(Cl)),X("pageSize").textContent=Ix(Oe.trim),Ep=Yx(Oe),gb(),await hb(),(Oe.hideMenu||n?.hideMenu)&&document.body.classList.add("clean"),!X("error").hidden)return;requestAnimationFrame(z0),Oe.preview&&window.parent!==window&&(window.addEventListener("message",zR),addEventListener("keydown",e=>{((e.metaKey||e.ctrlKey)&&["KeyK","KeyZ"].includes(e.code)||e.code==="Escape")&&(e.code!=="Escape"&&e.preventDefault(),parent.postMessage({type:"sdvig-shortcut",code:e.code,shift:e.shiftKey},location.origin))},!0),window.parent.postMessage({type:"sdvig-ready",trim:Oe.trim},location.origin))}catch(n){console.warn(n),mb(n.name==="PublicationError"?n.message:"\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.")}}BR();})();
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
