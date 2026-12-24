window.__gtOfficePhotos=window.__gtOfficePhotos||[
 {src:"/_blob/3c63505231de19c1e7b5e3c4422d6309",alt:"The team by the fireplace in the GT lounge, Beirut at night through the window"},
 {src:"/_blob/7f1dc6e0abd4ac2afdcdbef987788242",alt:"Workspace (photo coming soon)"},
 {src:"/_blob/727b11aa0c5cb79faa94c0631732f16d",alt:"Kitchen (photo coming soon)"},
 {src:"/_blob/cbe766460e5ac58cb1693d99307f43cc",alt:"Meeting room (photo coming soon)"}];
window.__gtOfficeGallery=function(){
 if(!document.getElementById("gt-office-css")){var st=document.createElement("style");st.id="gt-office-css";st.textContent=
 ".gt-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:12px}"+
 ".gt-gallery button{display:block;padding:0;border:0;border-radius:8px;overflow:hidden;cursor:zoom-in;background:#001D3F;aspect-ratio:4/3}"+
 ".gt-gallery img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .3s ease}"+
 ".gt-gallery button:hover img{transform:scale(1.04)}.gt-gallery button:focus-visible{outline:2px solid #62A7E1;outline-offset:2px}"+
 ".gt-lightbox{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:32px;background:rgba(0,16,31,.86);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);cursor:zoom-out}"+
 ".gt-lightbox img{max-width:min(1200px,100%);max-height:calc(100vh - 64px);object-fit:contain;border-radius:8px;box-shadow:0 30px 80px rgba(0,0,0,.5)}"+
 ".gt-lightbox button{position:absolute;top:20px;right:20px;height:40px;padding:0 16px;border-radius:8px;border:1px solid rgba(219,235,255,.3);background:transparent;color:#fff;font:600 14px Geist,system-ui,sans-serif;cursor:pointer}";
 document.head.appendChild(st);}
 var g=document.createElement("div");g.className="gt-gallery";
 window.__gtOfficePhotos.forEach(function(p){var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","View larger: "+p.alt);
  var i=document.createElement("img");i.src=p.src;i.alt=p.alt;i.loading="lazy";b.append(i);
  b.onclick=function(){var o=document.createElement("div");o.className="gt-lightbox";o.setAttribute("role","dialog");o.setAttribute("aria-label",p.alt);
   var big=document.createElement("img");big.src=p.src;big.alt=p.alt;var c=document.createElement("button");c.type="button";c.textContent="Close";
   var close=function(){o.remove();document.removeEventListener("keydown",k);b.focus()};var k=function(e){if(e.key==="Escape")close()};
   o.onclick=close;document.addEventListener("keydown",k);o.append(big,c);document.body.append(o);c.focus()};
  g.append(b)});
 return g};
(()=>{var il="180",$i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ed=0,mh=1,Ad=2;var gh=1,sl=2,_i=3,ni=0,hn=1,Ln=2,ri=0,us=1,es=2,_h=3,yh=4,rl=5,hi=100,Rd=101,Cd=102,Id=103,Pd=104,ol=200,vr=201,Ld=202,Dd=203,Da=204,Na=205,Nd=206,Ud=207,Fd=208,Od=209,Bd=210,kd=211,zd=212,Hd=213,Vd=214,al=0,ll=1,cl=2,ds=3,hl=4,ul=5,dl=6,fl=7,pl=0,Gd=1,Wd=2,Oi=0,ml=1,gl=2,_l=3,Mr=4,yl=5,xl=6,vl=7,eh="attached",Xd="detached",xh=300,Ts=301,ws=302,Ml=303,bl=304,Wo=306,Bn=1e3,li=1001,nr=1002,ln=1003,Sl=1004;var Es=1005;var bn=1006,br=1007;var oi=1008;var ai=1009,vh=1010,Mh=1011,Sr=1012,Tl=1013,ts=1014,Yn=1015,Dn=1016,wl=1017,El=1018,Tr=1020,bh=35902,Sh=35899,Th=1021,wh=1022,Hn=1023,ir=1026,wr=1027,Al=1028,Rl=1029,Eh=1030,Cl=1031;var Il=1033,Xo=33776,qo=33777,Yo=33778,Zo=33779,Pl=35840,Ll=35841,Dl=35842,Nl=35843,Ul=36196,Fl=37492,Ol=37496,Bl=37808,kl=37809,zl=37810,Hl=37811,Vl=37812,Gl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,Kl=37819,jl=37820,Jl=37821,$l=36492,Ql=36494,ec=36495,tc=36283,nc=36284,ic=36285,sc=36286;var fs=2300,ps=2301,La=2302,th=2400,nh=2401,ih=2402,qd=2500;var Ah=0,Ko=1,Er=2,Yd=3200,Zd=3201;var rc=0,Kd=1,Bi="",Ct="srgb",cn="srgb-linear",io="linear",Tt="srgb";var cs=7680;var sh=519,jd=512,Jd=513,$d=514,Rh=515,Qd=516,ef=517,tf=518,nf=519,Ua=35044;var Ch="300 es",ti=2e3,so=2001;var ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fu=1234567,Qr=Math.PI/180,ms=180/Math.PI;function Wn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[s&255]+dn[s>>8&255]+dn[s>>16&255]+dn[s>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function lt(s,e,t){return Math.max(e,Math.min(t,s))}function Ih(s,e){return(s%e+e)%e}function fp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function pp(s,e,t){return s!==e?(t-s)/(e-s):0}function eo(s,e,t){return(1-t)*s+t*e}function mp(s,e,t,n){return eo(s,e,1-Math.exp(-t*n))}function gp(s,e=1){return e-Math.abs(Ih(s,e*2)-e)}function _p(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function yp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function xp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function vp(s,e){return s+Math.random()*(e-s)}function Mp(s){return s*(.5-Math.random())}function bp(s){s!==void 0&&(Fu=s);let e=Fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sp(s){return s*Qr}function Tp(s){return s*ms}function wp(s){return(s&s-1)===0&&s!==0}function Ep(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ap(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Rp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ei(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ki={DEG2RAD:Qr,RAD2DEG:ms,generateUUID:Wn,clamp:lt,euclideanModulo:Ih,mapLinear:fp,inverseLerp:pp,lerp:eo,damp:mp,pingpong:gp,smoothstep:_p,smootherstep:yp,randInt:xp,randFloat:vp,randFloatSpread:Mp,seededRandom:bp,degToRad:Sp,radToDeg:Tp,isPowerOfTwo:wp,ceilPowerOfTwo:Ep,floorPowerOfTwo:Ap,setQuaternionFromProperEuler:Rp,normalize:Rt,denormalize:ei},ie=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*_,S=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let C=Math.sqrt(x),E=Math.atan2(C,p*S);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let y=a*S;if(l=l*m+f*y,c=c*m+d*y,u=u*m+g*y,h=h*m+_*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new A,Ou=new Sn,ht=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=i[0],m=i[3],p=i[6],S=i[1],x=i[4],y=i[7],C=i[2],E=i[5],I=i[8];return r[0]=o*_+a*S+l*C,r[3]=o*m+a*x+l*E,r[6]=o*p+a*y+l*I,r[1]=c*_+u*S+h*C,r[4]=c*m+u*x+h*E,r[7]=c*p+u*y+h*I,r[2]=f*_+d*S+g*C,r[5]=f*m+d*x+g*E,r[8]=f*p+d*y+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Tc.makeScale(e,t)),this}rotate(e){return this.premultiply(Tc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tc=new ht;function Ph(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sf(){let s=sr("canvas");return s.style.display="block",s}var Bu={};function rr(s){s in Bu||(Bu[s]=!0,console.warn(s))}function rf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ku=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cp(){let s={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(i.r=tr(i.r),i.g=tr(i.g),i.b=tr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bi?io:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[cn]:{primaries:e,whitePoint:n,transfer:io,toXYZ:ku,fromXYZ:zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:ku,fromXYZ:zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),s}var gt=Cp();function Ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function tr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Os,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Os===void 0&&(Os=sr("canvas")),Os.width=e.width,Os.height=e.height;let i=Os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ip=0,or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(wc(i[o].image)):r.push(wc(i[o]))}else r=wc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function wc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pp=0,Ec=new A,$t=class s extends ui{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=li,i=li,r=bn,o=oi,a=Hn,l=ai,c=s.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Wn(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bn:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bn:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=xh;$t.DEFAULT_ANISOTROPY=1;var St=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(d+1)/2,C=(p+1)/2,E=(u+f)/4,I=(h+_)/4,L=(g+m)/4;return x>y&&x>C?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=E/n,r=I/n):y>C?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=L/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=I/r,i=L/r),this.set(n,i,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-_)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new $t(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new or(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ro=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),ia.subVectors(this.max,Hr),Bs.subVectors(e.a,Hr),ks.subVectors(e.b,Hr),zs.subVectors(e.c,Hr),Hi.subVectors(ks,Bs),Vi.subVectors(zs,ks),rs.subVectors(Bs,zs);let t=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-rs.z,rs.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,rs.z,0,-rs.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-rs.y,rs.x,0];return!Ac(t,Bs,ks,zs,ia)||(t=[1,0,0,0,1,0,0,0,1],!Ac(t,Bs,ks,zs,ia))?!1:(sa.crossVectors(Hi,Vi),t=[sa.x,sa.y,sa.z],Ac(t,Bs,ks,zs,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new A,new A,new A,new A,new A,new A,new A,new A],Jn=new A,na=new Tn,Bs=new A,ks=new A,zs=new A,Hi=new A,Vi=new A,rs=new A,Hr=new A,ia=new A,sa=new A,os=new A;function Ac(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){os.fromArray(s,r);let a=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),u=n.dot(os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Lp=new Tn,Vr=new A,Rc=new A,Rn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(Rc)),this.expandByPoint(Vr.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ti=new A,Cc=new A,ra=new A,Gi=new A,Ic=new A,oa=new A,Pc=new A,di=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Cc.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(Cc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ra),a=Gi.dot(this.direction),l=-Gi.dot(ra),c=Gi.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Cc).addScaledVector(ra,f),d}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),i=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,i,r){Ic.subVectors(t,e),oa.subVectors(n,e),Pc.crossVectors(Ic,oa);let o=this.direction.dot(Pc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,e);let l=a*this.direction.dot(oa.crossVectors(Gi,oa));if(l<0)return null;let c=a*this.direction.dot(Ic.cross(Gi));if(c<0||l+c>o)return null;let u=-a*Gi.dot(Pc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,f,d,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,d,g,_,m)}set(e,t,n,i,r,o,a,l,c,u,h,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dp,e,Np)}lookAt(e,t,n){let i=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Wi.crossVectors(n,Fn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Wi.crossVectors(n,Fn)),Wi.normalize(),aa.crossVectors(Fn,Wi),i[0]=Wi.x,i[4]=aa.x,i[8]=Fn.x,i[1]=Wi.y,i[5]=aa.y,i[9]=Fn.y,i[2]=Wi.z,i[6]=aa.z,i[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],x=n[7],y=n[11],C=n[15],E=i[0],I=i[4],L=i[8],v=i[12],M=i[1],P=i[5],F=i[9],O=i[13],B=i[2],N=i[6],G=i[10],J=i[14],q=i[3],se=i[7],_e=i[11],ce=i[15];return r[0]=o*E+a*M+l*B+c*q,r[4]=o*I+a*P+l*N+c*se,r[8]=o*L+a*F+l*G+c*_e,r[12]=o*v+a*O+l*J+c*ce,r[1]=u*E+h*M+f*B+d*q,r[5]=u*I+h*P+f*N+d*se,r[9]=u*L+h*F+f*G+d*_e,r[13]=u*v+h*O+f*J+d*ce,r[2]=g*E+_*M+m*B+p*q,r[6]=g*I+_*P+m*N+p*se,r[10]=g*L+_*F+m*G+p*_e,r[14]=g*v+_*O+m*J+p*ce,r[3]=S*E+x*M+y*B+C*q,r[7]=S*I+x*P+y*N+C*se,r[11]=S*L+x*F+y*G+C*_e,r[15]=S*v+x*O+y*J+C*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*d-n*l*d)+_*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=h*m*c-_*f*c+_*l*d-a*m*d-h*l*p+a*f*p,x=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,y=u*_*c-g*h*c+g*a*d-o*_*d-u*a*p+o*h*p,C=g*h*l-u*_*l-g*a*f+o*_*f+u*a*m-o*h*m,E=t*S+n*x+i*y+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=S*I,e[1]=(_*f*r-h*m*r-_*i*d+n*m*d+h*i*p-n*f*p)*I,e[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*I,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*d-n*l*d)*I,e[4]=x*I,e[5]=(u*m*r-g*f*r+g*i*d-t*m*d-u*i*p+t*f*p)*I,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*I,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*d+t*l*d)*I,e[8]=y*I,e[9]=(g*h*r-u*_*r-g*n*d+t*_*d+u*n*p-t*h*p)*I,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*I,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*I,e[12]=C*I,e[13]=(u*_*i-g*h*i+g*n*f-t*_*f-u*n*m+t*h*m)*I,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*m-t*a*m)*I,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,_=o*u,m=o*h,p=a*h,S=l*c,x=l*u,y=l*h,C=n.x,E=n.y,I=n.z;return i[0]=(1-(_+p))*C,i[1]=(d+y)*C,i[2]=(g-x)*C,i[3]=0,i[4]=(d-y)*E,i[5]=(1-(f+p))*E,i[6]=(m+S)*E,i[7]=0,i[8]=(g+x)*I,i[9]=(m-S)*I,i[10]=(1-(f+_))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Hs.set(i[0],i[1],i[2]).length(),o=Hs.set(i[4],i[5],i[6]).length(),a=Hs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],$n.copy(this);let c=1/r,u=1/o,h=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,t.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ti,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===ti)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===so)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ti,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===ti)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===so)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new A,$n=new ot,Dp=new A(0,0,0),Np=new A(1,1,1),Wi=new A,aa=new A,Fn=new A,Hu=new ot,Vu=new Sn,Xn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Up=0,Gu=new A,Vs=new Sn,wi=new ot,la=new A,Gr=new A,Fp=new A,Op=new Sn,Wu=new A(1,0,0),Xu=new A(0,1,0),qu=new A(0,0,1),Yu={type:"added"},Bp={type:"removed"},Gs={type:"childadded",child:null},Lc={type:"childremoved",child:null},Nt=class s extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new A,t=new Xn,n=new Sn,i=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new ht}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Wu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(qu,e)}translateOnAxis(e,t){return Gu.copy(e).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Gr,la,this.up):wi.lookAt(la,Gr,this.up),this.quaternion.setFromRotationMatrix(wi),i&&(wi.extractRotation(i.matrixWorld),Vs.setFromRotationMatrix(wi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bp),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Nt.DEFAULT_UP=new A(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new A,Ei=new A,Dc=new A,Ai=new A,Ws=new A,Xs=new A,Zu=new A,Nc=new A,Uc=new A,Fc=new A,Oc=new St,Bc=new St,kc=new St,Ci=class s{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qn.subVectors(e,t),i.cross(Qn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Qn.subVectors(i,t),Ei.subVectors(n,t),Dc.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Ei),l=Qn.dot(Dc),c=Ei.dot(Ei),u=Ei.dot(Dc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Oc.setScalar(0),Bc.setScalar(0),kc.setScalar(0),Oc.fromBufferAttribute(e,t),Bc.fromBufferAttribute(e,n),kc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Oc,r.x),o.addScaledVector(Bc,r.y),o.addScaledVector(kc,r.z),o}static isFrontFacing(e,t,n,i){return Qn.subVectors(n,t),Ei.subVectors(e,t),Qn.cross(Ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Qn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ws.subVectors(i,n),Xs.subVectors(r,n),Nc.subVectors(e,n);let l=Ws.dot(Nc),c=Xs.dot(Nc);if(l<=0&&c<=0)return t.copy(n);Uc.subVectors(e,i);let u=Ws.dot(Uc),h=Xs.dot(Uc);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ws,o);Fc.subVectors(e,r);let d=Ws.dot(Fc),g=Xs.dot(Fc);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Xs,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Zu.subVectors(r,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(Zu,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},ca={h:0,s:0,l:0};function zc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=Ih(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=zc(o,r,e+1/3),this.g=zc(o,r,e),this.b=zc(o,r,e-1/3)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return gt.workingToColorSpace(fn.copy(this),e),Math.round(lt(fn.r*255,0,255))*65536+Math.round(lt(fn.g*255,0,255))*256+Math.round(lt(fn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(fn.copy(this),t);let n=fn.r,i=fn.g,r=fn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Ct){gt.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,i=fn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(ca);let n=eo(Xi.h,ca.h,t),i=eo(Xi.s,ca.s,t),r=eo(Xi.l,ca.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new qe;qe.NAMES=of;var kp=0,pn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=us,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Na,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Na&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gt=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new A,ha=new ie,zp=0,qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ua,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ua&&(e.usage=this.usage),e}};var oo=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ao=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hp=0,Gn=new ot,Hc=new Nt,qs=new A,On=new Tn,Wr=new Tn,sn=new A,Ut=class s extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)?ao:oo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(On.min,Wr.min),On.expandByPoint(sn),sn.addVectors(On.max,Wr.max),On.expandByPoint(sn)):(On.expandByPoint(Wr.min),On.expandByPoint(Wr.max))}On.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(e,c),sn.add(qs)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new A,l[L]=new A;let c=new A,u=new A,h=new A,f=new ie,d=new ie,g=new ie,_=new A,m=new A;function p(L,v,M){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,v),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),a[L].add(_),a[v].add(_),a[M].add(_),l[L].add(m),l[v].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,v=S.length;L<v;++L){let M=S[L],P=M.start,F=M.count;for(let O=P,B=P+F;O<B;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let x=new A,y=new A,C=new A,E=new A;function I(L){C.fromBufferAttribute(i,L),E.copy(C);let v=a[L];x.copy(v),x.sub(C.multiplyScalar(C.dot(v))).normalize(),y.crossVectors(E,v);let P=y.dot(l[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,P)}for(let L=0,v=S.length;L<v;++L){let M=S[L],P=M.start,F=M.count;for(let O=P,B=P+F;O<B;O+=3)I(e.getX(O+0)),I(e.getX(O+1)),I(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,u=new A,h=new A;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new qt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ku=new ot,as=new di,ua=new Rn,ju=new A,da=new A,fa=new A,pa=new A,Vc=new A,ma=new A,Ju=new A,ga=new A,et=class extends Nt{constructor(e=new Ut,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Vc.fromBufferAttribute(h,e),o?ma.addScaledVector(Vc,u):ma.addScaledVector(Vc.sub(t),u))}t.add(ma)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(ua.containsPoint(as.origin)===!1&&(as.intersectSphere(ua,ju)===null||as.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(Ku.copy(r).invert(),as.copy(e.ray).applyMatrix4(Ku),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,C=x;y<C;y+=3){let E=a.getX(y),I=a.getX(y+1),L=a.getX(y+2);i=_a(this,p,e,n,c,u,h,E,I,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let S=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);i=_a(this,o,e,n,c,u,h,S,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,C=x;y<C;y+=3){let E=y,I=y+1,L=y+2;i=_a(this,p,e,n,c,u,h,E,I,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let S=m,x=m+1,y=m+2;i=_a(this,o,e,n,c,u,h,S,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Vp(s,e,t,n,i,r,o,a){let l;if(e.side===hn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===ni,a),l===null)return null;ga.copy(a),ga.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ga);return c<t.near||c>t.far?null:{distance:c,point:ga.clone(),object:s}}function _a(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,da),s.getVertexPosition(l,fa),s.getVertexPosition(c,pa);let u=Vp(s,e,t,n,da,fa,pa,Ju);if(u){let h=new A;Ci.getBarycoord(Ju,da,fa,pa,h),i&&(u.uv=Ci.getInterpolatedAttribute(i,a,l,c,h,new ie)),r&&(u.uv1=Ci.getInterpolatedAttribute(r,a,l,c,h,new ie)),o&&(u.normal=Ci.getInterpolatedAttribute(o,a,l,c,h,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new A,materialIndex:0};Ci.getNormal(da,fa,pa,f.normal),u.face=f,u.barycoord=h}return u}var qn=class s extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function g(_,m,p,S,x,y,C,E,I,L,v){let M=y/I,P=C/L,F=y/2,O=C/2,B=E/2,N=I+1,G=L+1,J=0,q=0,se=new A;for(let _e=0;_e<G;_e++){let ce=_e*P-O;for(let Ge=0;Ge<N;Ge++){let $e=Ge*M-F;se[_]=$e*S,se[m]=ce*x,se[p]=B,c.push(se.x,se.y,se.z),se[_]=0,se[m]=0,se[p]=E>0?1:-1,u.push(se.x,se.y,se.z),h.push(Ge/I),h.push(1-_e/L),J+=1}}for(let _e=0;_e<L;_e++)for(let ce=0;ce<I;ce++){let Ge=f+ce+N*_e,$e=f+ce+N*(_e+1),ee=f+(ce+1)+N*(_e+1),Ie=f+(ce+1)+N*_e;l.push(Ge,$e,Ie),l.push($e,ee,Ie),q+=6}a.addGroup(d,q,v),d+=q,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function As(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function gn(s){let e={};for(let t=0;t<s.length;t++){let n=As(s[t]);for(let i in n)e[i]=n[i]}return e}function Gp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Lh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var zi={clone:As,merge:gn},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=Gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},lo=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new A,$u=new ie,Qu=new ie,rn=class extends lo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,$u,Qu),t.subVectors(Qu,$u)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,Zs=1,ka=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(Ys,Zs,e,t);i.layers=this.layers,this.add(i);let r=new rn(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let o=new rn(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let a=new rn(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let l=new rn(Ys,Zs,e,t);l.layers=this.layers,this.add(l);let c=new rn(Ys,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},co=class extends $t{constructor(e=[],t=Ts,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},za=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new co(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qn(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:ri});r.uniforms.tEquirect.value=t;let o=new et(i,r),a=t.minFilter;return t.minFilter===oi&&(t.minFilter=bn),new ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},dt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Pi=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ua,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new A,Yi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cr=class extends pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ks,Xr=new A,js=new A,Js=new A,$s=new ie,qr=new ie,af=new ot,ya=new A,Yr=new A,xa=new A,ed=new ie,Gc=new ie,td=new ie,ho=class extends Nt{constructor(e=new cr){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gs(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new Yi(n,3,0,!1)),Ks.setAttribute("uv",new Yi(n,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new ie(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Js.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;va(ya.set(-.5,-.5,0),Js,o,js,i,r),va(Yr.set(.5,-.5,0),Js,o,js,i,r),va(xa.set(.5,.5,0),Js,o,js,i,r),ed.set(0,0),Gc.set(1,0),td.set(1,1);let a=e.ray.intersectTriangle(ya,Yr,xa,!1,Xr);if(a===null&&(va(Yr.set(-.5,.5,0),Js,o,js,i,r),Gc.set(0,1),a=e.ray.intersectTriangle(ya,xa,Yr,!1,Xr),a===null))return;let l=e.ray.origin.distanceTo(Xr);l<e.near||l>e.far||t.push({distance:l,point:Xr.clone(),uv:Ci.getInterpolation(Xr,ya,Yr,xa,ed,Gc,td,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function va(s,e,t,n,i,r){$s.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(qr.x=r*$s.x-i*$s.y,qr.y=i*$s.x+r*$s.y):qr.copy($s),s.copy(e),s.x+=qr.x,s.y+=qr.y,s.applyMatrix4(af)}var nd=new A,id=new St,sd=new St,Yp=new A,rd=new ot,Ma=new A,Wc=new Rn,od=new ot,Xc=new di,uo=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eh,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ma),this.boundingBox.expandByPoint(Ma)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ma),this.boundingSphere.expandByPoint(Ma)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wc.copy(this.boundingSphere),Wc.applyMatrix4(i),e.ray.intersectsSphere(Wc)!==!1&&(od.copy(i).invert(),Xc.copy(e.ray).applyMatrix4(od),!(this.boundingBox!==null&&Xc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;id.fromBufferAttribute(i.attributes.skinIndex,e),sd.fromBufferAttribute(i.attributes.skinWeight,e),nd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=sd.getComponent(r);if(o!==0){let a=id.getComponent(r);rd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Yp.copy(nd).applyMatrix4(rd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},hr=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},fo=class extends $t{constructor(e=null,t=1,n=1,i,r,o,a,l,c=ln,u=ln,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ad=new ot,Zp=new ot,po=class s{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Zp;ad.multiplyMatrices(a,t[r]),ad.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fo(t,e,e,Hn,Yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new hr),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Zi=class extends qt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new ot,ld=new ot,ba=[],cd=new Tn,Kp=new ot,Zr=new et,Kr=new Rn,_s=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),cd.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Kr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qs),ld.multiplyMatrices(n,Qs),Zr.matrixWorld=ld,Zr.raycast(e,ba);for(let o=0,a=ba.length;o<a;o++){let l=ba[o];l.instanceId=r,l.object=this,t.push(l)}ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new fo(new Float32Array(i*this.count),i,this.count,Al,Yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qc=new A,jp=new A,Jp=new ht,An=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=qc.subVectors(n,t).cross(jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(qc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jp.getNormalMatrix(e),i=this.coplanarPoint(qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new Rn,$p=new ie(.5,.5),Sa=new A,ur=class{constructor(e=new An,t=new An,n=new An,i=new An,r=new An,o=new An){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],x=r[13],y=r[14],C=r[15];if(i[0].setComponents(c-o,d-u,p-g,C-S).normalize(),i[1].setComponents(c+o,d+u,p+g,C+S).normalize(),i[2].setComponents(c+a,d+h,p+_,C+x).normalize(),i[3].setComponents(c-a,d-h,p-_,C-x).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,d-f,p-m,C-y).normalize();else if(i[4].setComponents(c-l,d-f,p-m,C-y).normalize(),t===ti)i[5].setComponents(c+l,d+f,p+m,C+y).normalize();else if(t===so)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=$p.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Sa.x=i.normal.x>0?e.max.x:e.min.x,Sa.y=i.normal.y>0?e.max.y:e.min.y,Sa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var dr=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ha=new A,Va=new A,hd=new ot,jr=new di,Ta=new Rn,Yc=new A,ud=new A,ys=class extends Nt{constructor(e=new Ut,t=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ha.fromBufferAttribute(t,i-1),Va.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ha.distanceTo(Va);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(i),Ta.radius+=r,e.ray.intersectsSphere(Ta)===!1)return;hd.copy(i).invert(),jr.copy(e.ray).applyMatrix4(hd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=u.getX(_),S=u.getX(_+1),x=wa(this,e,jr,l,p,S,_);x&&t.push(x)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(d),p=wa(this,e,jr,l,_,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=wa(this,e,jr,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=wa(this,e,jr,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wa(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Ha.fromBufferAttribute(a,i),Va.fromBufferAttribute(a,r),t.distanceSqToSegment(Ha,Va,Yc,ud)>n)return;Yc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Yc);if(!(c<e.near||c>e.far))return{distance:c,point:ud.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var dd=new A,fd=new A,mo=class extends ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)dd.fromBufferAttribute(t,i),fd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dd.distanceTo(fd);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},go=class extends ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ki=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pd=new ot,rh=new di,Ea=new Rn,Aa=new A,xs=class extends Nt{constructor(e=new Ut,t=new Ki){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(i),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;pd.copy(i).invert(),rh.copy(e.ray).applyMatrix4(pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);Aa.fromBufferAttribute(h,m),md(Aa,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Aa.fromBufferAttribute(h,g),md(Aa,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function md(s,e,t,n,i,r,o){let a=rh.distanceSqToPoint(s);if(a<t){let l=new A;rh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ji=class extends $t{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_o=class extends $t{constructor(e,t,n=ts,i,r,o,a=ln,l=ln,c,u=ir,h=1){if(u!==ir&&u!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yo=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xo=class s extends Ut{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,_=i+1,m=new A,p=new A;for(let S=0;S<=g;S++){let x=0,y=0,C=0,E=0;if(S<=n){let v=S/n,M=v*Math.PI/2;y=-u-e*Math.cos(M),C=e*Math.sin(M),E=-e*Math.cos(M),x=v*h}else if(S<=n+r){let v=(S-n)/r;y=-u+v*t,C=e,E=0,x=h+v*f}else{let v=(S-n-r)/n,M=v*Math.PI/2;y=u+e*Math.sin(M),C=e*Math.cos(M),E=e*Math.sin(M),x=h+f+v*h}let I=Math.max(0,Math.min(1,x/d)),L=0;S===0?L=.5/i:S===g&&(L=-.5/i);for(let v=0;v<=i;v++){let M=v/i,P=M*Math.PI*2,F=Math.sin(P),O=Math.cos(P);p.x=-C*O,p.y=y,p.z=C*F,a.push(p.x,p.y,p.z),m.set(-C*O,E,C*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+L,I)}if(S>0){let v=(S-1)*_;for(let M=0;M<i;M++){let P=v+M,F=v+M+1,O=S*_+M,B=S*_+M+1;o.push(P,F,O),o.push(F,B,O)}}}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var fr=class s extends Ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,_=[],m=n/2,p=0;S(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function S(){let y=new A,C=new A,E=0,I=(t-e)/n;for(let L=0;L<=r;L++){let v=[],M=L/r,P=M*(t-e)+e;for(let F=0;F<=i;F++){let O=F/i,B=O*l+a,N=Math.sin(B),G=Math.cos(B);C.x=P*N,C.y=-M*n+m,C.z=P*G,h.push(C.x,C.y,C.z),y.set(N,I,G).normalize(),f.push(y.x,y.y,y.z),d.push(O,1-M),v.push(g++)}_.push(v)}for(let L=0;L<i;L++)for(let v=0;v<r;v++){let M=_[v][L],P=_[v+1][L],F=_[v+1][L+1],O=_[v][L+1];(e>0||v!==0)&&(u.push(M,P,O),E+=3),(t>0||v!==r-1)&&(u.push(P,F,O),E+=3)}c.addGroup(p,E,0),p+=E}function x(y){let C=g,E=new ie,I=new A,L=0,v=y===!0?e:t,M=y===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let F=0;F<=i;F++){let B=F/i*l+a,N=Math.cos(B),G=Math.sin(B);I.x=v*G,I.y=m*M,I.z=v*N,h.push(I.x,I.y,I.z),f.push(0,M,0),E.x=N*.5+.5,E.y=G*.5*M+.5,d.push(E.x,E.y),g++}for(let F=0;F<i;F++){let O=C+F,B=P+F;y===!0?u.push(B,B+1,O):u.push(B+1,B,O),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vo=class s extends fr{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ie:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,i=[],r=[],o=[],a=new A,l=new ot;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(lt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pr=class extends kn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ga=class extends pr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Ra=new A,Zc=new Dh,Kc=new Dh,jc=new Dh,mr=class extends kn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Ra.subVectors(i[0],i[1]).add(i[0]),c=Ra);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Ra.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Zc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,_,m),Kc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,_,m),jc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Kc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),jc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Zc.calc(l),Kc.calc(l),jc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Qp(s,e){let t=1-s;return t*t*e}function em(s,e){return 2*(1-s)*s*e}function tm(s,e){return s*s*e}function to(s,e,t,n){return Qp(s,e)+em(s,t)+tm(s,n)}function nm(s,e){let t=1-s;return t*t*t*e}function im(s,e){let t=1-s;return 3*t*t*s*e}function sm(s,e){return 3*(1-s)*s*s*e}function rm(s,e){return s*s*s*e}function no(s,e,t,n,i){return nm(s,e)+im(s,t)+sm(s,n)+rm(s,i)}var Mo=class extends kn{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(e,i.x,r.x,o.x,a.x),no(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends kn{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(e,i.x,r.x,o.x,a.x),no(e,i.y,r.y,o.y,a.y),no(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends kn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends kn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends kn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(to(e,i.x,r.x,o.x),to(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends kn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(to(e,i.x,r.x,o.x),to(e,i.y,r.y,o.y),to(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(gd(a,l.x,c.x,u.x,h.x),gd(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ie().fromArray(i))}return this}},qa=Object.freeze({__proto__:null,ArcCurve:Ga,CatmullRomCurve3:mr,CubicBezierCurve:Mo,CubicBezierCurve3:Wa,EllipseCurve:pr,LineCurve:bo,LineCurve3:Xa,QuadraticBezierCurve:So,QuadraticBezierCurve3:To,SplineCurve:wo}),Ya=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new qa[i.type]().fromJSON(i))}return this}},Eo=class extends Ya{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bo(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new So(this.currentPoint.clone(),new ie(e,t),new ie(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Mo(this.currentPoint.clone(),new ie(e,t),new ie(n,i),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new pr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gr=class extends Eo{constructor(e){super(e),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Eo().fromJSON(i))}return this}};function om(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=lf(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=um(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<i;f+=t){let d=s[f],g=s[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Ao(r,o,t,a,l,c,0),o}function lf(s,e,t,n,i){let r;if(i===bm(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=_d(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=_d(o/n|0,s[o],s[o+1],r);return r&&_r(r,r.next)&&(Co(r),r=r.next),r}function vs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(_r(t,t.next)||Vt(t.prev,t,t.next)===0)){if(Co(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ao(s,e,t,n,i,r,o){if(!s)return;!o&&r&&gm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?lm(s,n,i,r):am(s)){e.push(l.i,s.i,c.i),Co(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=cm(vs(s),e),Ao(s,e,t,n,i,r,2)):o===2&&hm(s,e,t,n,i,r):Ao(vs(s),e,t,n,i,r,1);break}}}function am(s){let e=s.prev,t=s,n=s.next;if(Vt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&$r(i,a,r,l,o,c,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lm(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Vt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),_=Math.max(a,l,c),m=Math.max(u,h,f),p=oh(d,g,e,t,n),S=oh(_,m,e,t,n),x=s.prevZ,y=s.nextZ;for(;x&&x.z>=p&&y&&y.z<=S;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&$r(a,u,l,h,c,f,x.x,x.y)&&Vt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&$r(a,u,l,h,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&$r(a,u,l,h,c,f,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&$r(a,u,l,h,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!_r(n,i)&&hf(n,t,t.next,i)&&Ro(n,i)&&Ro(i,n)&&(e.push(n.i,t.i,i.i),Co(t),Co(t.next),t=s=i),t=t.next}while(t!==s);return vs(t)}function hm(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xm(o,a)){let l=uf(o,a);o=vs(o,o.next),l=vs(l,l.next),Ao(o,e,t,n,i,r,0),Ao(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function um(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=lf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ym(c))}i.sort(dm);for(let r=0;r<i.length;r++)t=fm(i[r],t);return t}function dm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function fm(s,e){let t=pm(s,e);if(!t)return e;let n=uf(t,s);return vs(n,n.next),vs(t,t.next)}function pm(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(_r(s,t))return t;do{if(_r(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cf(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);Ro(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&mm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function mm(s,e){return Vt(s.prev,s,e.prev)<0&&Vt(e.next,s,s.next)<0}function gm(s,e,t,n){let i=s;do i.z===0&&(i.z=oh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,_m(i)}function _m(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function oh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ym(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function cf(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function $r(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&cf(s,e,t,n,i,r,o,a)}function xm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!vm(s,e)&&(Ro(s,e)&&Ro(e,s)&&Mm(s,e)&&(Vt(s.prev,s,e.prev)||Vt(s,e.prev,e))||_r(s,e)&&Vt(s.prev,s,s.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function _r(s,e){return s.x===e.x&&s.y===e.y}function hf(s,e,t,n){let i=Ia(Vt(s,e,t)),r=Ia(Vt(s,e,n)),o=Ia(Vt(t,n,s)),a=Ia(Vt(t,n,e));return!!(i!==r&&o!==a||i===0&&Ca(s,t,e)||r===0&&Ca(s,n,e)||o===0&&Ca(t,s,n)||a===0&&Ca(t,e,n))}function Ca(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ia(s){return s>0?1:s<0?-1:0}function vm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&hf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ro(s,e){return Vt(s.prev,s,s.next)<0?Vt(s,e,s.next)>=0&&Vt(s,s.prev,e)>=0:Vt(s,e,s.prev)<0||Vt(s,s.next,e)<0}function Mm(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function uf(s,e){let t=ah(s.i,s.x,s.y),n=ah(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _d(s,e,t,n){let i=ah(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Co(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ah(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bm(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var lh=class{static triangulate(e,t,n=2){return om(e,t,n)}},hs=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];yd(e),xd(n,e);let o=e.length;t.forEach(yd);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,xd(n,t[l]);let a=lh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function yd(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function xd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Io=class s extends Ut{constructor(e=new gr([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ct(i,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Sm,x,y=!1,C,E,I,L;p&&(x=p.getSpacedPoints(u),y=!0,f=!1,C=p.computeFrenetFrames(u,!1),E=new A,I=new A,L=new A),f||(m=0,d=0,g=0,_=0);let v=a.extractPoints(c),M=v.shape,P=v.holes;if(!hs.isClockWise(M)){M=M.reverse();for(let ue=0,le=P.length;ue<le;ue++){let re=P[ue];hs.isClockWise(re)&&(P[ue]=re.reverse())}}function O(ue){let re=10000000000000001e-36,ae=ue[0];for(let Te=1;Te<=ue.length;Te++){let pe=Te%ue.length,be=ue[pe],nt=be.x-ae.x,je=be.y-ae.y,R=nt*nt+je*je,b=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(ae.x),Math.abs(ae.y)),V=re*b*b;if(R<=V){ue.splice(pe,1),Te--;continue}ae=be}}O(M),P.forEach(O);let B=P.length,N=M;for(let ue=0;ue<B;ue++){let le=P[ue];M=M.concat(le)}function G(ue,le,re){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(le,re)}let J=M.length;function q(ue,le,re){let ae,Te,pe,be=ue.x-le.x,nt=ue.y-le.y,je=re.x-ue.x,R=re.y-ue.y,b=be*be+nt*nt,V=be*R-nt*je;if(Math.abs(V)>Number.EPSILON){let j=Math.sqrt(b),oe=Math.sqrt(je*je+R*R),K=le.x-nt/j,ze=le.y+be/j,ye=re.x-R/oe,We=re.y+je/oe,we=((ye-K)*R-(We-ze)*je)/(be*R-nt*je);ae=K+be*we-ue.x,Te=ze+nt*we-ue.y;let ge=ae*ae+Te*Te;if(ge<=2)return new ie(ae,Te);pe=Math.sqrt(ge/2)}else{let j=!1;be>Number.EPSILON?je>Number.EPSILON&&(j=!0):be<-Number.EPSILON?je<-Number.EPSILON&&(j=!0):Math.sign(nt)===Math.sign(R)&&(j=!0),j?(ae=-nt,Te=be,pe=Math.sqrt(b)):(ae=be,Te=nt,pe=Math.sqrt(b/2))}return new ie(ae/pe,Te/pe)}let se=[];for(let ue=0,le=N.length,re=le-1,ae=ue+1;ue<le;ue++,re++,ae++)re===le&&(re=0),ae===le&&(ae=0),se[ue]=q(N[ue],N[re],N[ae]);let _e=[],ce,Ge=se.concat();for(let ue=0,le=B;ue<le;ue++){let re=P[ue];ce=[];for(let ae=0,Te=re.length,pe=Te-1,be=ae+1;ae<Te;ae++,pe++,be++)pe===Te&&(pe=0),be===Te&&(be=0),ce[ae]=q(re[ae],re[pe],re[be]);_e.push(ce),Ge=Ge.concat(ce)}let $e;if(m===0)$e=hs.triangulateShape(N,P);else{let ue=[],le=[];for(let re=0;re<m;re++){let ae=re/m,Te=d*Math.cos(ae*Math.PI/2),pe=g*Math.sin(ae*Math.PI/2)+_;for(let be=0,nt=N.length;be<nt;be++){let je=G(N[be],se[be],pe);Ue(je.x,je.y,-Te),ae===0&&ue.push(je)}for(let be=0,nt=B;be<nt;be++){let je=P[be];ce=_e[be];let R=[];for(let b=0,V=je.length;b<V;b++){let j=G(je[b],ce[b],pe);Ue(j.x,j.y,-Te),ae===0&&R.push(j)}ae===0&&le.push(R)}}$e=hs.triangulateShape(ue,le)}let ee=$e.length,Ie=g+_;for(let ue=0;ue<J;ue++){let le=f?G(M[ue],Ge[ue],Ie):M[ue];y?(I.copy(C.normals[0]).multiplyScalar(le.x),E.copy(C.binormals[0]).multiplyScalar(le.y),L.copy(x[0]).add(I).add(E),Ue(L.x,L.y,L.z)):Ue(le.x,le.y,0)}for(let ue=1;ue<=u;ue++)for(let le=0;le<J;le++){let re=f?G(M[le],Ge[le],Ie):M[le];y?(I.copy(C.normals[ue]).multiplyScalar(re.x),E.copy(C.binormals[ue]).multiplyScalar(re.y),L.copy(x[ue]).add(I).add(E),Ue(L.x,L.y,L.z)):Ue(re.x,re.y,h/u*ue)}for(let ue=m-1;ue>=0;ue--){let le=ue/m,re=d*Math.cos(le*Math.PI/2),ae=g*Math.sin(le*Math.PI/2)+_;for(let Te=0,pe=N.length;Te<pe;Te++){let be=G(N[Te],se[Te],ae);Ue(be.x,be.y,h+re)}for(let Te=0,pe=P.length;Te<pe;Te++){let be=P[Te];ce=_e[Te];for(let nt=0,je=be.length;nt<je;nt++){let R=G(be[nt],ce[nt],ae);y?Ue(R.x,R.y+x[u-1].y,x[u-1].x+re):Ue(R.x,R.y,h+re)}}}te(),$();function te(){let ue=i.length/3;if(f){let le=0,re=J*le;for(let ae=0;ae<ee;ae++){let Te=$e[ae];Ce(Te[2]+re,Te[1]+re,Te[0]+re)}le=u+m*2,re=J*le;for(let ae=0;ae<ee;ae++){let Te=$e[ae];Ce(Te[0]+re,Te[1]+re,Te[2]+re)}}else{for(let le=0;le<ee;le++){let re=$e[le];Ce(re[2],re[1],re[0])}for(let le=0;le<ee;le++){let re=$e[le];Ce(re[0]+J*u,re[1]+J*u,re[2]+J*u)}}n.addGroup(ue,i.length/3-ue,0)}function $(){let ue=i.length/3,le=0;Ae(N,le),le+=N.length;for(let re=0,ae=P.length;re<ae;re++){let Te=P[re];Ae(Te,le),le+=Te.length}n.addGroup(ue,i.length/3-ue,1)}function Ae(ue,le){let re=ue.length;for(;--re>=0;){let ae=re,Te=re-1;Te<0&&(Te=ue.length-1);for(let pe=0,be=u+m*2;pe<be;pe++){let nt=J*pe,je=J*(pe+1),R=le+ae+nt,b=le+Te+nt,V=le+Te+je,j=le+ae+je;st(R,b,V,j)}}}function Ue(ue,le,re){l.push(ue),l.push(le),l.push(re)}function Ce(ue,le,re){bt(ue),bt(le),bt(re);let ae=i.length/3,Te=S.generateTopUV(n,i,ae-3,ae-2,ae-1);D(Te[0]),D(Te[1]),D(Te[2])}function st(ue,le,re,ae){bt(ue),bt(le),bt(ae),bt(le),bt(re),bt(ae);let Te=i.length/3,pe=S.generateSideWallUV(n,i,Te-6,Te-3,Te-2,Te-1);D(pe[0]),D(pe[1]),D(pe[3]),D(pe[1]),D(pe[2]),D(pe[3])}function bt(ue){i.push(l[ue*3+0]),i.push(l[ue*3+1]),i.push(l[ue*3+2])}function D(ue){r.push(ue.x),r.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Tm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new qa[i.type]().fromJSON(i)),new s(n,e.options)}},Sm={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new ie(r,o),new ie(a,l),new ie(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],g=e[i*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-h),new ie(f,1-g),new ie(_,1-p)]:[new ie(a,1-l),new ie(u,1-h),new ie(d,1-g),new ie(m,1-p)]}};function Tm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Po=class s extends Ut{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=lt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new A,f=new ie,d=new A,g=new A,_=new A,m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let S=0;S<=t;S++){let x=n+S*u*i,y=Math.sin(x),C=Math.cos(x);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*y,h.y=e[E].y,h.z=e[E].x*C,o.push(h.x,h.y,h.z),f.x=S/t,f.y=E/(e.length-1),a.push(f.x,f.y);let I=l[3*E+0]*y,L=l[3*E+1],v=l[3*E+0]*C;c.push(I,L,v)}}for(let S=0;S<t;S++)for(let x=0;x<e.length-1;x++){let y=x+S*e.length,C=y,E=y+e.length,I=y+e.length+1,L=y+1;r.push(C,E,L),r.push(I,L,E)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Ms=class s extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let S=p*f-o;for(let x=0;x<c;x++){let y=x*h-r;g.push(y,-S,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let x=S+c*p,y=S+c*(p+1),C=S+1+c*(p+1),E=S+1+c*p;d.push(x,y,E),d.push(y,C,E)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Lo=class s extends Ut{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/i,d=new A,g=new ie;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let S=p+m,x=S,y=S+n+1,C=S+n+2,E=S+1;a.push(x,y,E),a.push(y,C,E)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ji=class s extends Ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new A,f=new A,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let S=[],x=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let E=C/t;h.x=-e*Math.cos(i+E*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(i+E*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(E+y,1-x),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let x=u[p][S+1],y=u[p][S],C=u[p+1][S],E=u[p+1][S+1];(p!==0||o>0)&&d.push(x,y,E),(p!==n-1||l<Math.PI)&&d.push(y,C,E)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class s extends Ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new A,h=new A,f=new A;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let _=g/i*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let _=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,S=(i+1)*d+g;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Do=class s extends Ut{constructor(e=new To(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new ie,u=new A,h=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),S(),p()}function m(x){u=e.getPointAt(x/t,u);let y=o.normals[x],C=o.binormals[x];for(let E=0;E<=i;E++){let I=E/i*Math.PI*2,L=Math.sin(I),v=-Math.cos(I);l.x=v*y.x+L*C.x,l.y=v*y.y+L*C.y,l.z=v*y.z+L*C.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=i;y++){let C=(i+1)*(x-1)+(y-1),E=(i+1)*x+(y-1),I=(i+1)*x+y,L=(i+1)*(x-1)+y;g.push(C,E,L),g.push(E,I,L)}}function S(){for(let x=0;x<=t;x++)for(let y=0;y<=i;y++)c.x=x/t,c.y=y/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new qa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var No=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mn=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends mn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Uo=class extends pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Za=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ka=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Em(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function vd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function df(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Li=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ja=class extends Li{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case nh:r=e,a=2*t-n;break;case ih:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:o=e,l=2*n-t;break;case ih:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,S=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+S*o[c+C]+x*o[l+C]+y*o[h+C];return r}},Ja=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},$a=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pa(t,this.TimeBufferType),this.values=Pa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pa(e.times,Array),values:Pa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ja(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case ps:t=this.InterpolantFactoryMethodLinear;break;case La:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return ps;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&wm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===La,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=ps;var Di=class extends Pn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=fs;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};Fo.prototype.ValueTypeName="color";var fi=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};fi.prototype.ValueTypeName="number";var Qa=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},pi=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}};pi.prototype.ValueTypeName="quaternion";pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Pn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=fs;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};mi.prototype.ValueTypeName="vector";var Oo=class{constructor(e="",t=-1,n=[],i=qd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Rm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Em(l);l=vd(l,1,u),c=vd(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new fi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,_){if(d.length!==0){let m=[],p=[];df(d,m,p,g),m.length!==0&&_.push(new h(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let m=[],p=[];for(let S=0;S!==f[g].morphTargets.length;++S){let x=f[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new fi(".morphTargetInfluence["+_+"]",m,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(mi,d+".position",f,"pos",i),n(pi,d+".quaternion",f,"rot",i),n(mi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Am(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fi;case"vector":case"vector2":case"vector3":case"vector4":return mi;case"color":return Fo;case"quaternion":return pi;case"bool":case"boolean":return Di;case"string":return Ni}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Rm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Am(s.type);if(s.times===void 0){let t=[],n=[];df(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ci={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},el=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},oc=new el,gi=class{constructor(e){this.manager=e!==void 0?e:oc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},ch=class extends Error{constructor(e,t){super(e),this.response=t}},yr=class extends gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ci.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:i});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ri[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,m=new ReadableStream({start(p){S();function S(){h.read().then(({done:x,value:y})=>{if(x)p.close();else{_+=y.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let E=0,I=u.length;E<I;E++){let L=u[E];L.onProgress&&L.onProgress(C)}p.enqueue(y),S()}},x=>{p.error(x)})}}});return new Response(m)}else throw new ch(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ci.add(`file:${e}`,c);let u=Ri[e];delete Ri[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Ri[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ri[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var er=new WeakMap,tl=class extends gi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ci.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=er.get(o);h===void 0&&(h=[],er.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=sr("img");function l(){u(),t&&t(this);let h=er.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}er.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),ci.remove(`image:${e}`);let f=er.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ui=class extends gi{constructor(e){super(e)}load(e,t,n,i){let r=new $t,o=new tl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},bs=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ss=class extends bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jc=new ot,Md=new A,bd=new A,Bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Md.setFromMatrixPosition(e.matrixWorld),t.position.copy(Md),bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bd),t.updateMatrixWorld(),Jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hh=class extends Bo{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ms*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ko=class extends bs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sd=new ot,Jr=new A,$c=new A,uh=class extends Bo{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jr),$c.copy(n.position),$c.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($c),n.updateMatrixWorld(),i.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Sd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sd,n.coordinateSystem,n.reversedDepth)}},ii=class extends bs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zn=class extends lo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dh=class extends Bo{constructor(){super(new zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},si=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new dh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Qc=new WeakMap,zo=class extends gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ci.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Qc.has(o)===!0)i&&i(Qc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ci.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Qc.set(l,c),ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nl=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ho=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Nh="\\[\\]\\.:\\/",Cm=new RegExp("["+Nh+"]","g"),Uh="[^"+Nh+"]",Im="[^"+Nh.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",Uh),Lm=/(WCOD+)?/.source.replace("WCOD",Im),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),Um=new RegExp("^"+Pm+Lm+Dm+Nm+"$"),Fm=["material","materials","bones","map"],fh=class{constructor(e,t,n){let i=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(e){let t=Um.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=fh;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jx=new Float32Array(1);var Td=new ot,Vo=class{constructor(e,t,n=0,i=1/0){this.ray=new di(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Td.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Td),this}intersectObject(e,t=!0,n=[]){return ph(e,this,n,t),n.sort(wd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ph(e[i],this,n,t);return n.sort(wd),n}};function wd(s,e){return s.distance-e.distance}function ph(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)ph(r[o],e,t,!0)}}var xr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Go=class extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Fh(s,e,t,n){let i=Om(n);switch(t){case Th:return s*e;case Al:return s*e/i.components*i.byteLength;case Rl:return s*e/i.components*i.byteLength;case Eh:return s*e*2/i.components*i.byteLength;case Cl:return s*e*2/i.components*i.byteLength;case wh:return s*e*3/i.components*i.byteLength;case Hn:return s*e*4/i.components*i.byteLength;case Il:return s*e*4/i.components*i.byteLength;case Xo:case qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yo:case Zo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ll:case Nl:return Math.max(s,16)*Math.max(e,8)/4;case Pl:case Dl:return Math.max(s,8)*Math.max(e,8)/2;case Ul:case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ol:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case $l:case Ql:case ec:return Math.ceil(s/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ic:case sc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Om(s){switch(s){case ai:case vh:return{byteLength:1,components:1};case Sr:case Mh:case Dn:return{byteLength:2,components:1};case wl:case El:return{byteLength:2,components:4};case ts:case Tl:case Yn:return{byteLength:4,components:1};case bh:case Sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);function Ff(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Bm(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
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
#endif`,Zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Og=`struct PhysicalMaterial {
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
}`,Bg=`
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,Kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,t0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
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
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S0=`float getShadowMask() {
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
}`,q0=`#define DISTANCE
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
}`,Y0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,Q0=`uniform vec3 diffuse;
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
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
}`,o_=`#define PHONG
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
}`,a_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,h_=`#define TOON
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
}`,u_=`#define TOON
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
}`,d_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,__=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:km,alphahash_pars_fragment:zm,alphamap_fragment:Hm,alphamap_pars_fragment:Vm,alphatest_fragment:Gm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:qm,batching_pars_vertex:Ym,batching_vertex:Zm,begin_vertex:Km,beginnormal_vertex:jm,bsdfs:Jm,iridescence_fragment:$m,bumpmap_pars_fragment:Qm,clipping_planes_fragment:eg,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:og,color_vertex:ag,common:lg,cube_uv_reflection_fragment:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:ug,displacementmap_vertex:dg,emissivemap_fragment:fg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:_g,envmap_common_pars_fragment:yg,envmap_pars_fragment:xg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Pg,envmap_vertex:Mg,fog_vertex:bg,fog_pars_vertex:Sg,fog_fragment:Tg,fog_pars_fragment:wg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Ig,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Ug,lights_physical_fragment:Fg,lights_physical_pars_fragment:Og,lights_fragment_begin:Bg,lights_fragment_maps:kg,lights_fragment_end:zg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:Zg,metalnessmap_fragment:Kg,metalnessmap_pars_fragment:jg,morphinstance_vertex:Jg,morphcolor_vertex:$g,morphnormal_vertex:Qg,morphtarget_pars_vertex:e0,morphtarget_vertex:t0,normal_fragment_begin:n0,normal_fragment_maps:i0,normal_pars_fragment:s0,normal_pars_vertex:r0,normal_vertex:o0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:u0,opaque_fragment:d0,packing:f0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:_0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:x0,shadowmap_pars_fragment:v0,shadowmap_pars_vertex:M0,shadowmap_vertex:b0,shadowmask_pars_fragment:S0,skinbase_vertex:T0,skinning_pars_vertex:w0,skinning_vertex:E0,skinnormal_vertex:A0,specularmap_fragment:R0,specularmap_pars_fragment:C0,tonemapping_fragment:I0,tonemapping_pars_fragment:P0,transmission_fragment:L0,transmission_pars_fragment:D0,uv_pars_fragment:N0,uv_pars_vertex:U0,uv_vertex:F0,worldpos_vertex:O0,background_vert:B0,background_frag:k0,backgroundCube_vert:z0,backgroundCube_frag:H0,cube_vert:V0,cube_frag:G0,depth_vert:W0,depth_frag:X0,distanceRGBA_vert:q0,distanceRGBA_frag:Y0,equirect_vert:Z0,equirect_frag:K0,linedashed_vert:j0,linedashed_frag:J0,meshbasic_vert:$0,meshbasic_frag:Q0,meshlambert_vert:e_,meshlambert_frag:t_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:o_,meshphong_frag:a_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:h_,meshtoon_frag:u_,points_vert:d_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:__},De={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},yi={basic:{uniforms:gn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:gn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new qe(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:gn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:gn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:gn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new qe(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:gn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:gn([De.points,De.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:gn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:gn([De.common,De.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:gn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:gn([De.sprite,De.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:gn([De.common,De.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:gn([De.lights,De.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};yi.physical={uniforms:gn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var ac={r:0,b:0,g:0},Rs=new Xn,y_=new ot;function x_(s,e,t,n,i,r,o){let a=new qe(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function _(x){let y=!1,C=g(x);C===null?p(a,l):C&&C.isColor&&(p(C,1),y=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,y){let C=g(y);C&&(C.isCubeTexture||C.mapping===Wo)?(u===void 0&&(u=new et(new qn(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:As(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Rs.copy(y.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(y_.makeRotationFromEuler(Rs)),u.material.toneMapped=gt.getTransfer(C.colorSpace)!==Tt,(h!==C||f!==C.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=C,f=C.version,d=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new et(new Ms(2,2),new Kt({name:"BackgroundMaterial",uniforms:As(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=gt.getTransfer(C.colorSpace)!==Tt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||f!==C.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=C,f=C.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(ac,Lh(s)),n.buffers.color.setClear(ac.r,ac.g,ac.b,y,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m,dispose:S}}function v_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(M,P,F,O,B){let N=!1,G=h(O,F,P);r!==G&&(r=G,c(r.object)),N=d(M,O,F,B),N&&g(M,O,F,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(M,P,F,O),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function u(M){return s.deleteVertexArray(M)}function h(M,P,F){let O=F.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let N=B[P.id];N===void 0&&(N={},B[P.id]=N);let G=N[O];return G===void 0&&(G=f(l()),N[O]=G),G}function f(M){let P=[],F=[],O=[];for(let B=0;B<t;B++)P[B]=0,F[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:O,object:M,attributes:{},index:null}}function d(M,P,F,O){let B=r.attributes,N=P.attributes,G=0,J=F.getAttributes();for(let q in J)if(J[q].location>=0){let _e=B[q],ce=N[q];if(ce===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),_e===void 0||_e.attribute!==ce||ce&&_e.data!==ce.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function g(M,P,F,O){let B={},N=P.attributes,G=0,J=F.getAttributes();for(let q in J)if(J[q].location>=0){let _e=N[q];_e===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor));let ce={};ce.attribute=_e,_e&&_e.data&&(ce.data=_e.data),B[q]=ce,G++}r.attributes=B,r.attributesNum=G,r.index=O}function _(){let M=r.newAttributes;for(let P=0,F=M.length;P<F;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let F=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;F[M]=1,O[M]===0&&(s.enableVertexAttribArray(M),O[M]=1),B[M]!==P&&(s.vertexAttribDivisor(M,P),B[M]=P)}function S(){let M=r.newAttributes,P=r.enabledAttributes;for(let F=0,O=P.length;F<O;F++)P[F]!==M[F]&&(s.disableVertexAttribArray(F),P[F]=0)}function x(M,P,F,O,B,N,G){G===!0?s.vertexAttribIPointer(M,P,F,B,N):s.vertexAttribPointer(M,P,F,O,B,N)}function y(M,P,F,O){_();let B=O.attributes,N=F.getAttributes(),G=P.defaultAttributeValues;for(let J in N){let q=N[J];if(q.location>=0){let se=B[J];if(se===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),se!==void 0){let _e=se.normalized,ce=se.itemSize,Ge=e.get(se);if(Ge===void 0)continue;let $e=Ge.buffer,ee=Ge.type,Ie=Ge.bytesPerElement,te=ee===s.INT||ee===s.UNSIGNED_INT||se.gpuType===Tl;if(se.isInterleavedBufferAttribute){let $=se.data,Ae=$.stride,Ue=se.offset;if($.isInstancedInterleavedBuffer){for(let Ce=0;Ce<q.locationSize;Ce++)p(q.location+Ce,$.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ce=0;Ce<q.locationSize;Ce++)m(q.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let Ce=0;Ce<q.locationSize;Ce++)x(q.location+Ce,ce/q.locationSize,ee,_e,Ae*Ie,(Ue+ce/q.locationSize*Ce)*Ie,te)}else{if(se.isInstancedBufferAttribute){for(let $=0;$<q.locationSize;$++)p(q.location+$,se.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let $=0;$<q.locationSize;$++)m(q.location+$);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let $=0;$<q.locationSize;$++)x(q.location+$,ce/q.locationSize,ee,_e,ce*Ie,ce/q.locationSize*$*Ie,te)}}else if(G!==void 0){let _e=G[J];if(_e!==void 0)switch(_e.length){case 2:s.vertexAttrib2fv(q.location,_e);break;case 3:s.vertexAttrib3fv(q.location,_e);break;case 4:s.vertexAttrib4fv(q.location,_e);break;default:s.vertexAttrib1fv(q.location,_e)}}}}S()}function C(){L();for(let M in n){let P=n[M];for(let F in P){let O=P[F];for(let B in O)u(O[B].object),delete O[B];delete P[F]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let F in P){let O=P[F];for(let B in O)u(O[B].object),delete O[B];delete P[F]}delete n[M.id]}function I(M){for(let P in n){let F=n[P];if(F[M.id]===void 0)continue;let O=F[M.id];for(let B in O)u(O[B].object),delete O[B];delete F[M.id]}}function L(){v(),o=!0,r!==i&&(r=i,c(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function M_(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function b_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(I){return!(I!==Hn&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let L=I===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ai&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Yn&&!L)}function l(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:C,maxSamples:E}}function S_(s){let e=this,t=null,n=0,i=!1,r=!1,o=new An,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,x=S*4,y=p.clippingState||null;l.value=y,y=u(g,f,x,d);for(let C=0;C!==x;++C)y[C]=t[C];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==_;++x,y+=4)o.copy(h[x]).applyMatrix4(S,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function T_(s){let e=new WeakMap;function t(o,a){return a===Ml?o.mapping=Ts:a===bl&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ml||a===bl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new za(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Rr=4,ff=[.125,.215,.35,.446,.526,.582],Ps=20,Oh=new zn,pf=new qe,Bh=null,kh=0,zh=0,Hh=!1,Is=(1+Math.sqrt(5))/2,Ar=1/Is,mf=[new A(-Is,Ar,0),new A(Is,Ar,0),new A(-Ar,0,Is),new A(Ar,0,Is),new A(0,Is,-Ar),new A(0,Is,Ar),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],w_=new A,Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=w_}=r;Bh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bh,kh,zh),this._renderer.xr.enabled=Hh,e.scissorTest=!1,lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Dn,format:Hn,colorSpace:cn,depthBuffer:!1},i=gf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E_(r)),this._blurMaterial=A_(r,e,t)}return i}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,Oh)}_sceneToCubeUV(e,t,n,i,r){let l=new rn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(pf),h.toneMapping=Oi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let _=new Gt({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new et(new qn,_),p=!1,S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,p=!0):(_.color.copy(pf),p=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[x],r.y,r.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[x]));let C=this._cubeSize;lc(i,y*C,x>2?C:0,C,C),h.setRenderTarget(i),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ts||e.mapping===ws;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_f());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;lc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Oh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mf[(i-r-1)%mf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new et(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ps-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Ps;m>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ps}`);let p=[],S=0;for(let I=0;I<Ps;++I){let L=I/_,v=Math.exp(-L*L/2);p.push(v),I===0?S+=v:I<m&&(S+=2*v)}for(let I=0;I<p.length;I++)p[I]=p[I]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let y=this._sizeLods[i],C=3*y*(i>x-Rr?i-x+Rr:0),E=4*(this._cubeSize-y);lc(t,C,E,3*y,2*y),l.setRenderTarget(t),l.render(h,Oh)}};function E_(s){let e=[],t=[],n=[],i=s,r=s-Rr+1+ff.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Rr?l=ff[o-s+Rr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let E=0;E<d;E++){let I=E%3*2/3-1,L=E>2?0:-1,v=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];S.set(v,_*g*E),x.set(f,m*g*E);let M=[E,E,E,E,E,E];y.set(M,p*g*E)}let C=new Ut;C.setAttribute("position",new qt(S,_)),C.setAttribute("uv",new qt(x,m)),C.setAttribute("faceIndex",new qt(y,p)),e.push(C),i>Rr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gf(s,e,t){let n=new Zt(s,e,t);return n.texture.mapping=Wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function A_(s,e,t){let n=new Float32Array(Ps),i=new A(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function _f(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function yf(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
	`}function R_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ml||l===bl,u=l===Ts||l===ws;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ir(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Ir(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function C_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function I_(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,_=0;if(d!==null){let S=d.array;_=d.version;for(let x=0,y=S.length;x<y;x+=3){let C=S[x+0],E=S[x+1],I=S[x+2];f.push(C,E,E,I,I,C)}}else if(g!==void 0){let S=g.array;_=g.version;for(let x=0,y=S.length/3-1;x<y;x+=3){let C=x+0,E=x+1,I=x+2;f.push(C,E,E,I,I,C)}}else return;let m=new(Ph(f)?ao:oo)(f,1);m.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function P_(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*_[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function L_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function D_(s,e,t){let n=new WeakMap,i=new St;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*C*4*h),I=new ro(E,y,C,h);I.type=Yn,I.needsUpdate=!0;let L=x*4;for(let M=0;M<h;M++){let P=m[M],F=p[M],O=S[M],B=y*C*4*M;for(let N=0;N<P.count;N++){let G=N*L;d===!0&&(i.fromBufferAttribute(P,N),E[B+G+0]=i.x,E[B+G+1]=i.y,E[B+G+2]=i.z,E[B+G+3]=0),g===!0&&(i.fromBufferAttribute(F,N),E[B+G+4]=i.x,E[B+G+5]=i.y,E[B+G+6]=i.z,E[B+G+7]=0),_===!0&&(i.fromBufferAttribute(O,N),E[B+G+8]=i.x,E[B+G+9]=i.y,E[B+G+10]=i.z,E[B+G+11]=O.itemSize===4?i.w:1)}}f={count:h,texture:I,size:new ie(y,C)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function N_(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Of=new $t,xf=new _o(1,1),Bf=new ro,kf=new Ba,zf=new co,vf=[],Mf=[],bf=new Float32Array(16),Sf=new Float32Array(9),Tf=new Float32Array(4);function Pr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=vf[i];if(r===void 0&&(r=new Float32Array(i),vf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function en(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function uc(s,e){let t=Mf[e];t===void 0&&(t=new Int32Array(e),Mf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function U_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function F_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2fv(this.addr,e),en(t,e)}}function O_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;s.uniform3fv(this.addr,e),en(t,e)}}function B_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4fv(this.addr,e),en(t,e)}}function k_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Tf.set(n),s.uniformMatrix2fv(this.addr,!1,Tf),en(t,n)}}function z_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Sf.set(n),s.uniformMatrix3fv(this.addr,!1,Sf),en(t,n)}}function H_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;bf.set(n),s.uniformMatrix4fv(this.addr,!1,bf),en(t,n)}}function V_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function G_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2iv(this.addr,e),en(t,e)}}function W_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3iv(this.addr,e),en(t,e)}}function X_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4iv(this.addr,e),en(t,e)}}function q_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Y_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2uiv(this.addr,e),en(t,e)}}function Z_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3uiv(this.addr,e),en(t,e)}}function K_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4uiv(this.addr,e),en(t,e)}}function j_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(xf.compareFunction=Rh,r=xf):r=Of,t.setTexture2D(e||r,i)}function J_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||kf,i)}function $_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||zf,i)}function Q_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Bf,i)}function ey(s){switch(s){case 5126:return U_;case 35664:return F_;case 35665:return O_;case 35666:return B_;case 35674:return k_;case 35675:return z_;case 35676:return H_;case 5124:case 35670:return V_;case 35667:case 35671:return G_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return Y_;case 36295:return Z_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Q_}}function ty(s,e){s.uniform1fv(this.addr,e)}function ny(s,e){let t=Pr(e,this.size,2);s.uniform2fv(this.addr,t)}function iy(s,e){let t=Pr(e,this.size,3);s.uniform3fv(this.addr,t)}function sy(s,e){let t=Pr(e,this.size,4);s.uniform4fv(this.addr,t)}function ry(s,e){let t=Pr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function oy(s,e){let t=Pr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ay(s,e){let t=Pr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ly(s,e){s.uniform1iv(this.addr,e)}function cy(s,e){s.uniform2iv(this.addr,e)}function hy(s,e){s.uniform3iv(this.addr,e)}function uy(s,e){s.uniform4iv(this.addr,e)}function dy(s,e){s.uniform1uiv(this.addr,e)}function fy(s,e){s.uniform2uiv(this.addr,e)}function py(s,e){s.uniform3uiv(this.addr,e)}function my(s,e){s.uniform4uiv(this.addr,e)}function gy(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Of,r[o])}function _y(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||kf,r[o])}function yy(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||zf,r[o])}function xy(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Bf,r[o])}function vy(s){switch(s){case 5126:return ty;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return oy;case 35676:return ay;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return dy;case 36294:return fy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return xy}}var Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ey(t.type)}},Wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vy(t.type)}},Xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function wf(s,e){s.seq.push(e),s.map[e.id]=e}function My(s,e,t){let n=s.name,i=n.length;for(Vh.lastIndex=0;;){let r=Vh.exec(n),o=Vh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){wf(t,c===void 0?new Gh(a,s,e):new Wh(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Xh(a),wf(t,h)),t=h}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);My(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Ef(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var by=37297,Sy=0;function Ty(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Af=new ht;function wy(s){gt._getMatrix(Af,gt.workingColorSpace,s);let e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(s)){case io:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Rf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ty(s.getShaderSource(e),a)}else return r}function Ey(s,e){let t=wy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ay(s,e){let t;switch(e){case ml:t="Linear";break;case gl:t="Reinhard";break;case _l:t="Cineon";break;case Mr:t="ACESFilmic";break;case xl:t="AgX";break;case vl:t="Neutral";break;case yl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cc=new A;function Ry(){gt.getLuminanceCoefficients(cc);let s=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function Iy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Py(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function jo(s){return s!==""}function Cf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function If(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(s){return s.replace(Ly,Ny)}var Dy=new Map;function Ny(s,e){let t=ft[e];if(t===void 0){let n=Dy.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qh(t)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(s){return s.replace(Uy,Fy)}function Fy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Lf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Oy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===sl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function By(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ts:case ws:e="ENVMAP_TYPE_CUBE";break;case Wo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ky(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ws:e="ENVMAP_MODE_REFRACTION";break}return e}function zy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case pl:e="ENVMAP_BLENDING_MULTIPLY";break;case Gd:e="ENVMAP_BLENDING_MIX";break;case Wd:e="ENVMAP_BLENDING_ADD";break}return e}function Hy(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Vy(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Oy(t),c=By(t),u=ky(t),h=zy(t),f=Hy(t),d=Cy(t),g=Iy(r),_=i.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jo).join(`
`),p.length>0&&(p+=`
`)):(m=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),p=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?ft.tonemapping_pars_fragment:"",t.toneMapping!==Oi?Ay("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Ey("linearToOutputTexel",t.outputColorSpace),Ry(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=qh(o),o=Cf(o,t),o=If(o,t),a=qh(a),a=Cf(a,t),a=If(a,t),o=Pf(o),a=Pf(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=S+m+o,y=S+p+a,C=Ef(i,i.VERTEX_SHADER,x),E=Ef(i,i.FRAGMENT_SHADER,y);i.attachShader(_,C),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function I(P){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(_)||"",O=i.getShaderInfoLog(C)||"",B=i.getShaderInfoLog(E)||"",N=F.trim(),G=O.trim(),J=B.trim(),q=!0,se=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,C,E);else{let _e=Rf(i,C,"vertex"),ce=Rf(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+_e+`
`+ce)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(G===""||J==="")&&(se=!1);se&&(P.diagnostics={runnable:q,programLog:N,vertexShader:{log:G,prefix:m},fragmentShader:{log:J,prefix:p}})}i.deleteShader(C),i.deleteShader(E),L=new Cr(i,_),v=Py(i,_)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let v;this.getAttributes=function(){return v===void 0&&I(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,by)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=E,this}var Gy=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zh(e),t.set(e,n)),n}},Zh=class{constructor(e){this.id=Gy++,this.code=e,this.usedTimes=0}};function Wy(s,e,t,n,i,r,o){let a=new ar,l=new Yh,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,M,P,F,O){let B=F.fog,N=O.geometry,G=v.isMeshStandardMaterial?F.environment:null,J=(v.isMeshStandardMaterial?t:e).get(v.envMap||G),q=J&&J.mapping===Wo?J.image.height:null,se=g[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let _e=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ce=_e!==void 0?_e.length:0,Ge=0;N.morphAttributes.position!==void 0&&(Ge=1),N.morphAttributes.normal!==void 0&&(Ge=2),N.morphAttributes.color!==void 0&&(Ge=3);let $e,ee,Ie,te;if(se){let xt=yi[se];$e=xt.vertexShader,ee=xt.fragmentShader}else $e=v.vertexShader,ee=v.fragmentShader,l.update(v),Ie=l.getVertexShaderID(v),te=l.getFragmentShaderID(v);let $=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),Ue=O.isInstancedMesh===!0,Ce=O.isBatchedMesh===!0,st=!!v.map,bt=!!v.matcap,D=!!J,ue=!!v.aoMap,le=!!v.lightMap,re=!!v.bumpMap,ae=!!v.normalMap,Te=!!v.displacementMap,pe=!!v.emissiveMap,be=!!v.metalnessMap,nt=!!v.roughnessMap,je=v.anisotropy>0,R=v.clearcoat>0,b=v.dispersion>0,V=v.iridescence>0,j=v.sheen>0,oe=v.transmission>0,K=je&&!!v.anisotropyMap,ze=R&&!!v.clearcoatMap,ye=R&&!!v.clearcoatNormalMap,We=R&&!!v.clearcoatRoughnessMap,we=V&&!!v.iridescenceMap,ge=V&&!!v.iridescenceThicknessMap,Pe=j&&!!v.sheenColorMap,tt=j&&!!v.sheenRoughnessMap,He=!!v.specularMap,ve=!!v.specularColorMap,Qe=!!v.specularIntensityMap,U=oe&&!!v.transmissionMap,me=oe&&!!v.thicknessMap,Ee=!!v.gradientMap,Le=!!v.alphaMap,fe=v.alphaTest>0,he=!!v.alphaHash,Ve=!!v.extensions,Ye=Oi;v.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ye=s.toneMapping);let pt={shaderID:se,shaderType:v.type,shaderName:v.name,vertexShader:$e,fragmentShader:ee,defines:v.defines,customVertexShaderID:Ie,customFragmentShaderID:te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&O._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&O.instanceColor!==null,instancingMorph:Ue&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:cn,alphaToCoverage:!!v.alphaToCoverage,map:st,matcap:bt,envMap:D,envMapMode:D&&J.mapping,envMapCubeUVHeight:q,aoMap:ue,lightMap:le,bumpMap:re,normalMap:ae,displacementMap:f&&Te,emissiveMap:pe,normalMapObjectSpace:ae&&v.normalMapType===Kd,normalMapTangentSpace:ae&&v.normalMapType===rc,metalnessMap:be,roughnessMap:nt,anisotropy:je,anisotropyMap:K,clearcoat:R,clearcoatMap:ze,clearcoatNormalMap:ye,clearcoatRoughnessMap:We,dispersion:b,iridescence:V,iridescenceMap:we,iridescenceThicknessMap:ge,sheen:j,sheenColorMap:Pe,sheenRoughnessMap:tt,specularMap:He,specularColorMap:ve,specularIntensityMap:Qe,transmission:oe,transmissionMap:U,thicknessMap:me,gradientMap:Ee,opaque:v.transparent===!1&&v.blending===us&&v.alphaToCoverage===!1,alphaMap:Le,alphaTest:fe,alphaHash:he,combine:v.combine,mapUv:st&&_(v.map.channel),aoMapUv:ue&&_(v.aoMap.channel),lightMapUv:le&&_(v.lightMap.channel),bumpMapUv:re&&_(v.bumpMap.channel),normalMapUv:ae&&_(v.normalMap.channel),displacementMapUv:Te&&_(v.displacementMap.channel),emissiveMapUv:pe&&_(v.emissiveMap.channel),metalnessMapUv:be&&_(v.metalnessMap.channel),roughnessMapUv:nt&&_(v.roughnessMap.channel),anisotropyMapUv:K&&_(v.anisotropyMap.channel),clearcoatMapUv:ze&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:ye&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:tt&&_(v.sheenRoughnessMap.channel),specularMapUv:He&&_(v.specularMap.channel),specularColorMapUv:ve&&_(v.specularColorMap.channel),specularIntensityMapUv:Qe&&_(v.specularIntensityMap.channel),transmissionMapUv:U&&_(v.transmissionMap.channel),thicknessMapUv:me&&_(v.thicknessMap.channel),alphaMapUv:Le&&_(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ae||je),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(st||Le),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:O.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ge,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ye,decodeVideoTexture:st&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===Tt,decodeVideoTextureEmissive:pe&&v.emissiveMap.isVideoTexture===!0&&gt.getTransfer(v.emissiveMap.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ln,flipSided:v.side===hn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ve&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&v.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function p(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)M.push(P),M.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(S(M,v),x(M,v),M.push(s.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function S(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function x(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let M=g[v.type],P;if(M){let F=yi[M];P=zi.clone(F.uniforms)}else P=v.uniforms;return P}function C(v,M){let P;for(let F=0,O=u.length;F<O;F++){let B=u[F];if(B.cacheKey===M){P=B,++P.usedTimes;break}}return P===void 0&&(P=new Vy(s,M,v,r),u.push(P)),P}function E(v){if(--v.usedTimes===0){let M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),v.destroy()}}function I(v){l.remove(v)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:E,releaseShaderCache:I,programs:u,dispose:L}}function Xy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function qy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Df(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Nf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,g,_,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,f,d,g,_,m){let p=o(h,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(h,f,d,g,_,m){let p=o(h,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||qy),n.length>1&&n.sort(f||Df),i.length>1&&i.sort(f||Df)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function Yy(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Nf,s.set(n,[o])):i>=r.length?(o=new Nf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Zy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new qe};break;case"SpotLight":t={position:new A,direction:new A,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new A,halfWidth:new A,halfHeight:new A};break}return s[e.id]=t,t}}}function Ky(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var jy=0;function Jy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $y(s){let e=new Zy,t=Ky(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let i=new A,r=new ot,o=new ot;function a(c){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,S=0,x=0,y=0,C=0,E=0,I=0;c.sort(Jy);for(let v=0,M=c.length;v<M;v++){let P=c[v],F=P.color,O=P.intensity,B=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=F.r*O,h+=F.g*O,f+=F.b*O;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],O);I++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,q=t.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=P.shadow.matrix,S++}n.directional[d]=G,d++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(F).multiplyScalar(O),G.distance=B,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[_]=G;let J=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,J.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=J.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=N,y++}_++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(F).multiplyScalar(O),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let J=P.shadow,q=t.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=G,g++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(O),G.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=G,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==S||L.numPointShadows!==x||L.numSpotShadows!==y||L.numSpotMaps!==C||L.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,L.directionalLength=d,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=S,L.numPointShadows=x,L.numSpotShadows=y,L.numSpotMaps=C,L.numLightProbes=I,n.version=jy++)}function l(c,u){let h=0,f=0,d=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let x=c[p];if(x.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Uf(s){let e=new $y(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Qy(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Uf(s),e.set(i,[a])):r>=o.length?(a=new Uf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tx=`uniform sampler2D shadow_pass;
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
}`;function nx(s,e,t){let n=new ur,i=new ie,r=new ie,o=new St,a=new Za({depthPacking:Zd}),l=new Ka,c={},u=t.maxTextureSize,h={[ni]:hn,[hn]:ni,[Ln]:Ln},f=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:ex,fragmentShader:tx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new et(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let p=this.type;this.render=function(E,I,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let v=s.getRenderTarget(),M=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ri),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=p!==_i&&this.type===_i,B=p===_i&&this.type!==_i;for(let N=0,G=E.length;N<G;N++){let J=E[N],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let se=q.getFrameExtents();if(i.multiply(se),r.copy(q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/se.x),i.x=r.x*se.x,q.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/se.y),i.y=r.y*se.y,q.mapSize.y=r.y)),q.map===null||O===!0||B===!0){let ce=this.type!==_i?{minFilter:ln,magFilter:ln}:{};q.map!==null&&q.map.dispose(),q.map=new Zt(i.x,i.y,ce),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let _e=q.getViewportCount();for(let ce=0;ce<_e;ce++){let Ge=q.getViewport(ce);o.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),F.viewport(o),q.updateMatrices(J,ce),n=q.getFrustum(),y(I,L,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===_i&&S(q,L),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(v,M,P)};function S(E,I){let L=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zt(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(I,null,L,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(I,null,L,d,_,null)}function x(E,I,L,v){let M=null,P=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?l:a,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let F=M.uuid,O=I.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let N=B[O];N===void 0&&(N=M.clone(),B[O]=N,I.addEventListener("dispose",C)),M=N}if(M.visible=I.visible,M.wireframe=I.wireframe,v===_i?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:h[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=s.properties.get(M);F.light=L}return M}function y(E,I,L,v,M){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===_i)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let O=e.update(E),B=E.material;if(Array.isArray(B)){let N=O.groups;for(let G=0,J=N.length;G<J;G++){let q=N[G],se=B[q.materialIndex];if(se&&se.visible){let _e=x(E,se,v,M);E.onBeforeShadow(s,E,I,L,O,_e,q),s.renderBufferDirect(L,null,O,_e,E,q),E.onAfterShadow(s,E,I,L,O,_e,q)}}}else if(B.visible){let N=x(E,B,v,M);E.onBeforeShadow(s,E,I,L,O,N,null),s.renderBufferDirect(L,null,O,N,E,null),E.onAfterShadow(s,E,I,L,O,N,null)}}let F=E.children;for(let O=0,B=F.length;O<B;O++)y(F[O],I,L,v,M)}function C(E){E.target.removeEventListener("dispose",C);for(let L in c){let v=c[L],M=E.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var ix={[al]:ll,[cl]:dl,[hl]:fl,[ds]:ul,[ll]:al,[dl]:cl,[fl]:hl,[ul]:ds};function sx(s,e){function t(){let U=!1,me=new St,Ee=null,Le=new St(0,0,0,0);return{setMask:function(fe){Ee!==fe&&!U&&(s.colorMask(fe,fe,fe,fe),Ee=fe)},setLocked:function(fe){U=fe},setClear:function(fe,he,Ve,Ye,pt){pt===!0&&(fe*=Ye,he*=Ye,Ve*=Ye),me.set(fe,he,Ve,Ye),Le.equals(me)===!1&&(s.clearColor(fe,he,Ve,Ye),Le.copy(me))},reset:function(){U=!1,Ee=null,Le.set(-1,0,0,0)}}}function n(){let U=!1,me=!1,Ee=null,Le=null,fe=null;return{setReversed:function(he){if(me!==he){let Ve=e.get("EXT_clip_control");he?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),me=he;let Ye=fe;fe=null,this.setClear(Ye)}},getReversed:function(){return me},setTest:function(he){he?$(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(he){Ee!==he&&!U&&(s.depthMask(he),Ee=he)},setFunc:function(he){if(me&&(he=ix[he]),Le!==he){switch(he){case al:s.depthFunc(s.NEVER);break;case ll:s.depthFunc(s.ALWAYS);break;case cl:s.depthFunc(s.LESS);break;case ds:s.depthFunc(s.LEQUAL);break;case hl:s.depthFunc(s.EQUAL);break;case ul:s.depthFunc(s.GEQUAL);break;case dl:s.depthFunc(s.GREATER);break;case fl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Le=he}},setLocked:function(he){U=he},setClear:function(he){fe!==he&&(me&&(he=1-he),s.clearDepth(he),fe=he)},reset:function(){U=!1,Ee=null,Le=null,fe=null,me=!1}}}function i(){let U=!1,me=null,Ee=null,Le=null,fe=null,he=null,Ve=null,Ye=null,pt=null;return{setTest:function(xt){U||(xt?$(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(xt){me!==xt&&!U&&(s.stencilMask(xt),me=xt)},setFunc:function(xt,k,W){(Ee!==xt||Le!==k||fe!==W)&&(s.stencilFunc(xt,k,W),Ee=xt,Le=k,fe=W)},setOp:function(xt,k,W){(he!==xt||Ve!==k||Ye!==W)&&(s.stencilOp(xt,k,W),he=xt,Ve=k,Ye=W)},setLocked:function(xt){U=xt},setClear:function(xt){pt!==xt&&(s.clearStencil(xt),pt=xt)},reset:function(){U=!1,me=null,Ee=null,Le=null,fe=null,he=null,Ve=null,Ye=null,pt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,S=null,x=null,y=null,C=null,E=null,I=new qe(0,0,0),L=0,v=!1,M=null,P=null,F=null,O=null,B=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=J>=2);let se=null,_e={},ce=s.getParameter(s.SCISSOR_BOX),Ge=s.getParameter(s.VIEWPORT),$e=new St().fromArray(ce),ee=new St().fromArray(Ge);function Ie(U,me,Ee,Le){let fe=new Uint8Array(4),he=s.createTexture();s.bindTexture(U,he),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ve=0;Ve<Ee;Ve++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(me+Ve,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return he}let te={};te[s.TEXTURE_2D]=Ie(s.TEXTURE_2D,s.TEXTURE_2D,1),te[s.TEXTURE_CUBE_MAP]=Ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[s.TEXTURE_2D_ARRAY]=Ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),te[s.TEXTURE_3D]=Ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(s.DEPTH_TEST),o.setFunc(ds),re(!1),ae(mh),$(s.CULL_FACE),ue(ri);function $(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function Ae(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function Ue(U,me){return h[U]!==me?(s.bindFramebuffer(U,me),h[U]=me,U===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=me),U===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=me),!0):!1}function Ce(U,me){let Ee=d,Le=!1;if(U){Ee=f.get(me),Ee===void 0&&(Ee=[],f.set(me,Ee));let fe=U.textures;if(Ee.length!==fe.length||Ee[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Ve=fe.length;he<Ve;he++)Ee[he]=s.COLOR_ATTACHMENT0+he;Ee.length=fe.length,Le=!0}}else Ee[0]!==s.BACK&&(Ee[0]=s.BACK,Le=!0);Le&&s.drawBuffers(Ee)}function st(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let bt={[hi]:s.FUNC_ADD,[Rd]:s.FUNC_SUBTRACT,[Cd]:s.FUNC_REVERSE_SUBTRACT};bt[Id]=s.MIN,bt[Pd]=s.MAX;let D={[ol]:s.ZERO,[vr]:s.ONE,[Ld]:s.SRC_COLOR,[Da]:s.SRC_ALPHA,[Bd]:s.SRC_ALPHA_SATURATE,[Fd]:s.DST_COLOR,[Nd]:s.DST_ALPHA,[Dd]:s.ONE_MINUS_SRC_COLOR,[Na]:s.ONE_MINUS_SRC_ALPHA,[Od]:s.ONE_MINUS_DST_COLOR,[Ud]:s.ONE_MINUS_DST_ALPHA,[kd]:s.CONSTANT_COLOR,[zd]:s.ONE_MINUS_CONSTANT_COLOR,[Hd]:s.CONSTANT_ALPHA,[Vd]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(U,me,Ee,Le,fe,he,Ve,Ye,pt,xt){if(U===ri){_===!0&&(Ae(s.BLEND),_=!1);return}if(_===!1&&($(s.BLEND),_=!0),U!==rl){if(U!==m||xt!==v){if((p!==hi||y!==hi)&&(s.blendEquation(s.FUNC_ADD),p=hi,y=hi),xt)switch(U){case us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case es:s.blendFunc(s.ONE,s.ONE);break;case _h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _h:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,x=null,C=null,E=null,I.set(0,0,0),L=0,m=U,v=xt}return}fe=fe||me,he=he||Ee,Ve=Ve||Le,(me!==p||fe!==y)&&(s.blendEquationSeparate(bt[me],bt[fe]),p=me,y=fe),(Ee!==S||Le!==x||he!==C||Ve!==E)&&(s.blendFuncSeparate(D[Ee],D[Le],D[he],D[Ve]),S=Ee,x=Le,C=he,E=Ve),(Ye.equals(I)===!1||pt!==L)&&(s.blendColor(Ye.r,Ye.g,Ye.b,pt),I.copy(Ye),L=pt),m=U,v=!1}function le(U,me){U.side===Ln?Ae(s.CULL_FACE):$(s.CULL_FACE);let Ee=U.side===hn;me&&(Ee=!Ee),re(Ee),U.blending===us&&U.transparent===!1?ue(ri):ue(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Le=U.stencilWrite;a.setTest(Le),Le&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),pe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function re(U){M!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),M=U)}function ae(U){U!==Ed?($(s.CULL_FACE),U!==P&&(U===mh?s.cullFace(s.BACK):U===Ad?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),P=U}function Te(U){U!==F&&(G&&s.lineWidth(U),F=U)}function pe(U,me,Ee){U?($(s.POLYGON_OFFSET_FILL),(O!==me||B!==Ee)&&(s.polygonOffset(me,Ee),O=me,B=Ee)):Ae(s.POLYGON_OFFSET_FILL)}function be(U){U?$(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function nt(U){U===void 0&&(U=s.TEXTURE0+N-1),se!==U&&(s.activeTexture(U),se=U)}function je(U,me,Ee){Ee===void 0&&(se===null?Ee=s.TEXTURE0+N-1:Ee=se);let Le=_e[Ee];Le===void 0&&(Le={type:void 0,texture:void 0},_e[Ee]=Le),(Le.type!==U||Le.texture!==me)&&(se!==Ee&&(s.activeTexture(Ee),se=Ee),s.bindTexture(U,me||te[U]),Le.type=U,Le.texture=me)}function R(){let U=_e[se];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function We(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(U){$e.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),$e.copy(U))}function tt(U){ee.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ee.copy(U))}function He(U,me){let Ee=c.get(me);Ee===void 0&&(Ee=new WeakMap,c.set(me,Ee));let Le=Ee.get(U);Le===void 0&&(Le=s.getUniformBlockIndex(me,U.name),Ee.set(U,Le))}function ve(U,me){let Le=c.get(me).get(U);l.get(me)!==Le&&(s.uniformBlockBinding(me,Le,U.__bindingPointIndex),l.set(me,Le))}function Qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},se=null,_e={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,S=null,x=null,y=null,C=null,E=null,I=new qe(0,0,0),L=0,v=!1,M=null,P=null,F=null,O=null,B=null,$e.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:Ae,bindFramebuffer:Ue,drawBuffers:Ce,useProgram:st,setBlending:ue,setMaterial:le,setFlipSided:re,setCullFace:ae,setLineWidth:Te,setPolygonOffset:pe,setScissorTest:be,activeTexture:nt,bindTexture:je,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:we,texImage3D:ge,updateUBOMapping:He,uniformBlockBinding:ve,texStorage2D:ye,texStorage3D:We,texSubImage2D:j,texSubImage3D:oe,compressedTexSubImage2D:K,compressedTexSubImage3D:ze,scissor:Pe,viewport:tt,reset:Qe}}function rx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return d?new OffscreenCanvas(R,b):sr("canvas")}function _(R,b,V){let j=1,oe=je(R);if((oe.width>V||oe.height>V)&&(j=V/Math.max(oe.width,oe.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor(j*oe.width),ze=Math.floor(j*oe.height);h===void 0&&(h=g(K,ze));let ye=b?g(K,ze):h;return ye.width=K,ye.height=ze,ye.getContext("2d").drawImage(R,0,0,K,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+K+"x"+ze+")."),ye}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(R,b,V,j,oe=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=b;if(b===s.RED&&(V===s.FLOAT&&(K=s.R32F),V===s.HALF_FLOAT&&(K=s.R16F),V===s.UNSIGNED_BYTE&&(K=s.R8)),b===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.R8UI),V===s.UNSIGNED_SHORT&&(K=s.R16UI),V===s.UNSIGNED_INT&&(K=s.R32UI),V===s.BYTE&&(K=s.R8I),V===s.SHORT&&(K=s.R16I),V===s.INT&&(K=s.R32I)),b===s.RG&&(V===s.FLOAT&&(K=s.RG32F),V===s.HALF_FLOAT&&(K=s.RG16F),V===s.UNSIGNED_BYTE&&(K=s.RG8)),b===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RG8UI),V===s.UNSIGNED_SHORT&&(K=s.RG16UI),V===s.UNSIGNED_INT&&(K=s.RG32UI),V===s.BYTE&&(K=s.RG8I),V===s.SHORT&&(K=s.RG16I),V===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGB8UI),V===s.UNSIGNED_SHORT&&(K=s.RGB16UI),V===s.UNSIGNED_INT&&(K=s.RGB32UI),V===s.BYTE&&(K=s.RGB8I),V===s.SHORT&&(K=s.RGB16I),V===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),V===s.UNSIGNED_INT&&(K=s.RGBA32UI),V===s.BYTE&&(K=s.RGBA8I),V===s.SHORT&&(K=s.RGBA16I),V===s.INT&&(K=s.RGBA32I)),b===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),b===s.RGBA){let ze=oe?io:gt.getTransfer(j);V===s.FLOAT&&(K=s.RGBA32F),V===s.HALF_FLOAT&&(K=s.RGBA16F),V===s.UNSIGNED_BYTE&&(K=ze===Tt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(R,b){let V;return R?b===null||b===ts||b===Tr?V=s.DEPTH24_STENCIL8:b===Yn?V=s.DEPTH32F_STENCIL8:b===Sr&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ts||b===Tr?V=s.DEPTH_COMPONENT24:b===Yn?V=s.DEPTH_COMPONENT32F:b===Sr&&(V=s.DEPTH_COMPONENT16),V}function C(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==ln&&R.minFilter!==bn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){let b=R.target;b.removeEventListener("dispose",E),L(b),b.isVideoTexture&&u.delete(b)}function I(R){let b=R.target;b.removeEventListener("dispose",I),M(b)}function L(R){let b=n.get(R);if(b.__webglInit===void 0)return;let V=R.source,j=f.get(V);if(j){let oe=j[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&v(R),Object.keys(j).length===0&&f.delete(V)}n.remove(R)}function v(R){let b=n.get(R);s.deleteTexture(b.__webglTexture);let V=R.source,j=f.get(V);delete j[b.__cacheKey],o.memory.textures--}function M(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let oe=0;oe<b.__webglFramebuffer[j].length;oe++)s.deleteFramebuffer(b.__webglFramebuffer[j][oe]);else s.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)s.deleteFramebuffer(b.__webglFramebuffer[j]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=R.textures;for(let j=0,oe=V.length;j<oe;j++){let K=n.get(V[j]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(V[j])}n.remove(R)}let P=0;function F(){P=0}function O(){let R=P;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),P+=1,R}function B(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function N(R,b){let V=n.get(R);if(R.isVideoTexture&&be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(V,R,b);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+b)}function G(R,b){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){te(V,R,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+b)}function J(R,b){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){te(V,R,b);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+b)}function q(R,b){let V=n.get(R);if(R.version>0&&V.__version!==R.version){$(V,R,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+b)}let se={[Bn]:s.REPEAT,[li]:s.CLAMP_TO_EDGE,[nr]:s.MIRRORED_REPEAT},_e={[ln]:s.NEAREST,[Sl]:s.NEAREST_MIPMAP_NEAREST,[Es]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[br]:s.LINEAR_MIPMAP_NEAREST,[oi]:s.LINEAR_MIPMAP_LINEAR},ce={[jd]:s.NEVER,[nf]:s.ALWAYS,[Jd]:s.LESS,[Rh]:s.LEQUAL,[$d]:s.EQUAL,[tf]:s.GEQUAL,[Qd]:s.GREATER,[ef]:s.NOTEQUAL};function Ge(R,b){if(b.type===Yn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===bn||b.magFilter===br||b.magFilter===Es||b.magFilter===oi||b.minFilter===bn||b.minFilter===br||b.minFilter===Es||b.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,se[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,se[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,se[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,_e[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,_e[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ln||b.minFilter!==Es&&b.minFilter!==oi||b.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $e(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));let j=b.source,oe=f.get(j);oe===void 0&&(oe={},f.set(j,oe));let K=B(b);if(K!==R.__cacheKey){oe[K]===void 0&&(oe[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),oe[K].usedTimes++;let ze=oe[R.__cacheKey];ze!==void 0&&(oe[R.__cacheKey].usedTimes--,ze.usedTimes===0&&v(b)),R.__cacheKey=K,R.__webglTexture=oe[K].texture}return V}function ee(R,b,V){return Math.floor(Math.floor(R/V)/b)}function Ie(R,b,V,j){let K=R.updateRanges;if(K.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,V,j,b.data);else{K.sort((ge,Pe)=>ge.start-Pe.start);let ze=0;for(let ge=1;ge<K.length;ge++){let Pe=K[ze],tt=K[ge],He=Pe.start+Pe.count,ve=ee(tt.start,b.width,4),Qe=ee(Pe.start,b.width,4);tt.start<=He+1&&ve===Qe&&ee(tt.start+tt.count-1,b.width,4)===ve?Pe.count=Math.max(Pe.count,tt.start+tt.count-Pe.start):(++ze,K[ze]=tt)}K.length=ze+1;let ye=s.getParameter(s.UNPACK_ROW_LENGTH),We=s.getParameter(s.UNPACK_SKIP_PIXELS),we=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let ge=0,Pe=K.length;ge<Pe;ge++){let tt=K[ge],He=Math.floor(tt.start/4),ve=Math.ceil(tt.count/4),Qe=He%b.width,U=Math.floor(He/b.width),me=ve,Ee=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),t.texSubImage2D(s.TEXTURE_2D,0,Qe,U,me,Ee,V,j,b.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ye),s.pixelStorei(s.UNPACK_SKIP_PIXELS,We),s.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function te(R,b,V){let j=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=s.TEXTURE_3D);let oe=$e(R,b),K=b.source;t.bindTexture(j,R.__webglTexture,s.TEXTURE0+V);let ze=n.get(K);if(K.version!==ze.__version||oe===!0){t.activeTexture(s.TEXTURE0+V);let ye=gt.getPrimaries(gt.workingColorSpace),We=b.colorSpace===Bi?null:gt.getPrimaries(b.colorSpace),we=b.colorSpace===Bi||ye===We?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ge=_(b.image,!1,i.maxTextureSize);ge=nt(b,ge);let Pe=r.convert(b.format,b.colorSpace),tt=r.convert(b.type),He=x(b.internalFormat,Pe,tt,b.colorSpace,b.isVideoTexture);Ge(j,b);let ve,Qe=b.mipmaps,U=b.isVideoTexture!==!0,me=ze.__version===void 0||oe===!0,Ee=K.dataReady,Le=C(b,ge);if(b.isDepthTexture)He=y(b.format===wr,b.type),me&&(U?t.texStorage2D(s.TEXTURE_2D,1,He,ge.width,ge.height):t.texImage2D(s.TEXTURE_2D,0,He,ge.width,ge.height,0,Pe,tt,null));else if(b.isDataTexture)if(Qe.length>0){U&&me&&t.texStorage2D(s.TEXTURE_2D,Le,He,Qe[0].width,Qe[0].height);for(let fe=0,he=Qe.length;fe<he;fe++)ve=Qe[fe],U?Ee&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,ve.width,ve.height,Pe,tt,ve.data):t.texImage2D(s.TEXTURE_2D,fe,He,ve.width,ve.height,0,Pe,tt,ve.data);b.generateMipmaps=!1}else U?(me&&t.texStorage2D(s.TEXTURE_2D,Le,He,ge.width,ge.height),Ee&&Ie(b,ge,Pe,tt)):t.texImage2D(s.TEXTURE_2D,0,He,ge.width,ge.height,0,Pe,tt,ge.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,He,Qe[0].width,Qe[0].height,ge.depth);for(let fe=0,he=Qe.length;fe<he;fe++)if(ve=Qe[fe],b.format!==Hn)if(Pe!==null)if(U){if(Ee)if(b.layerUpdates.size>0){let Ve=Fh(ve.width,ve.height,b.format,b.type);for(let Ye of b.layerUpdates){let pt=ve.data.subarray(Ye*Ve/ve.data.BYTES_PER_ELEMENT,(Ye+1)*Ve/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,Ye,ve.width,ve.height,1,Pe,pt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,ve.width,ve.height,ge.depth,Pe,ve.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,He,ve.width,ve.height,ge.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,ve.width,ve.height,ge.depth,Pe,tt,ve.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,He,ve.width,ve.height,ge.depth,0,Pe,tt,ve.data)}else{U&&me&&t.texStorage2D(s.TEXTURE_2D,Le,He,Qe[0].width,Qe[0].height);for(let fe=0,he=Qe.length;fe<he;fe++)ve=Qe[fe],b.format!==Hn?Pe!==null?U?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,ve.width,ve.height,Pe,ve.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,He,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?Ee&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,ve.width,ve.height,Pe,tt,ve.data):t.texImage2D(s.TEXTURE_2D,fe,He,ve.width,ve.height,0,Pe,tt,ve.data)}else if(b.isDataArrayTexture)if(U){if(me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,He,ge.width,ge.height,ge.depth),Ee)if(b.layerUpdates.size>0){let fe=Fh(ge.width,ge.height,b.format,b.type);for(let he of b.layerUpdates){let Ve=ge.data.subarray(he*fe/ge.data.BYTES_PER_ELEMENT,(he+1)*fe/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,ge.width,ge.height,1,Pe,tt,Ve)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Pe,tt,ge.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,He,ge.width,ge.height,ge.depth,0,Pe,tt,ge.data);else if(b.isData3DTexture)U?(me&&t.texStorage3D(s.TEXTURE_3D,Le,He,ge.width,ge.height,ge.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Pe,tt,ge.data)):t.texImage3D(s.TEXTURE_3D,0,He,ge.width,ge.height,ge.depth,0,Pe,tt,ge.data);else if(b.isFramebufferTexture){if(me)if(U)t.texStorage2D(s.TEXTURE_2D,Le,He,ge.width,ge.height);else{let fe=ge.width,he=ge.height;for(let Ve=0;Ve<Le;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,He,fe,he,0,Pe,tt,null),fe>>=1,he>>=1}}else if(Qe.length>0){if(U&&me){let fe=je(Qe[0]);t.texStorage2D(s.TEXTURE_2D,Le,He,fe.width,fe.height)}for(let fe=0,he=Qe.length;fe<he;fe++)ve=Qe[fe],U?Ee&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,Pe,tt,ve):t.texImage2D(s.TEXTURE_2D,fe,He,Pe,tt,ve);b.generateMipmaps=!1}else if(U){if(me){let fe=je(ge);t.texStorage2D(s.TEXTURE_2D,Le,He,fe.width,fe.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,tt,ge)}else t.texImage2D(s.TEXTURE_2D,0,He,Pe,tt,ge);m(b)&&p(j),ze.__version=K.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function $(R,b,V){if(b.image.length!==6)return;let j=$e(R,b),oe=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+V);let K=n.get(oe);if(oe.version!==K.__version||j===!0){t.activeTexture(s.TEXTURE0+V);let ze=gt.getPrimaries(gt.workingColorSpace),ye=b.colorSpace===Bi?null:gt.getPrimaries(b.colorSpace),We=b.colorSpace===Bi||ze===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let we=b.isCompressedTexture||b.image[0].isCompressedTexture,ge=b.image[0]&&b.image[0].isDataTexture,Pe=[];for(let he=0;he<6;he++)!we&&!ge?Pe[he]=_(b.image[he],!0,i.maxCubemapSize):Pe[he]=ge?b.image[he].image:b.image[he],Pe[he]=nt(b,Pe[he]);let tt=Pe[0],He=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),Qe=x(b.internalFormat,He,ve,b.colorSpace),U=b.isVideoTexture!==!0,me=K.__version===void 0||j===!0,Ee=oe.dataReady,Le=C(b,tt);Ge(s.TEXTURE_CUBE_MAP,b);let fe;if(we){U&&me&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,Qe,tt.width,tt.height);for(let he=0;he<6;he++){fe=Pe[he].mipmaps;for(let Ve=0;Ve<fe.length;Ve++){let Ye=fe[Ve];b.format!==Hn?He!==null?U?Ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,0,0,Ye.width,Ye.height,He,Ye.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,Qe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,0,0,Ye.width,Ye.height,He,ve,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,Qe,Ye.width,Ye.height,0,He,ve,Ye.data)}}}else{if(fe=b.mipmaps,U&&me){fe.length>0&&Le++;let he=je(Pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,Qe,he.width,he.height)}for(let he=0;he<6;he++)if(ge){U?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Pe[he].width,Pe[he].height,He,ve,Pe[he].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Qe,Pe[he].width,Pe[he].height,0,He,ve,Pe[he].data);for(let Ve=0;Ve<fe.length;Ve++){let pt=fe[Ve].image[he].image;U?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,0,0,pt.width,pt.height,He,ve,pt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,Qe,pt.width,pt.height,0,He,ve,pt.data)}}else{U?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,He,ve,Pe[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Qe,He,ve,Pe[he]);for(let Ve=0;Ve<fe.length;Ve++){let Ye=fe[Ve];U?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,0,0,He,ve,Ye.image[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,Qe,He,ve,Ye.image[he])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),K.__version=oe.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ae(R,b,V,j,oe,K){let ze=r.convert(V.format,V.colorSpace),ye=r.convert(V.type),We=x(V.internalFormat,ze,ye,V.colorSpace),we=n.get(b),ge=n.get(V);if(ge.__renderTarget=b,!we.__hasExternalTextures){let Pe=Math.max(1,b.width>>K),tt=Math.max(1,b.height>>K);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,K,We,Pe,tt,b.depth,0,ze,ye,null):t.texImage2D(oe,K,We,Pe,tt,0,ze,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),pe(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,oe,ge.__webglTexture,0,Te(b)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,oe,ge.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(R,b,V){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){let j=b.depthTexture,oe=j&&j.isDepthTexture?j.type:null,K=y(b.stencilBuffer,oe),ze=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=Te(b);pe(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,K,b.width,b.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,K,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,K,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ze,s.RENDERBUFFER,R)}else{let j=b.textures;for(let oe=0;oe<j.length;oe++){let K=j[oe],ze=r.convert(K.format,K.colorSpace),ye=r.convert(K.type),We=x(K.internalFormat,ze,ye,K.colorSpace),we=Te(b);V&&pe(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,We,b.width,b.height):pe(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,We,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,We,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),N(b.depthTexture,0);let oe=j.__webglTexture,K=Te(b);if(b.depthTexture.format===ir)pe(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(b.depthTexture.format===wr)pe(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function st(R){let b=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",oe)};j.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=j}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let j=R.texture.mipmaps;j&&j.length>0?Ce(b.__webglFramebuffer[0],R):Ce(b.__webglFramebuffer,R)}else if(V){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=s.createRenderbuffer(),Ue(b.__webglDepthbuffer[j],R,!1);else{let oe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,K)}}else{let j=R.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Ue(b.__webglDepthbuffer,R,!1);else{let oe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,K)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(R,b,V){let j=n.get(R);b!==void 0&&Ae(j.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&st(R)}function D(R){let b=R.texture,V=n.get(R),j=n.get(b);R.addEventListener("dispose",I);let oe=R.textures,K=R.isWebGLCubeRenderTarget===!0,ze=oe.length>1;if(ze||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=b.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[ye]=[];for(let We=0;We<b.mipmaps.length;We++)V.__webglFramebuffer[ye][We]=s.createFramebuffer()}else V.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ye=0;ye<b.mipmaps.length;ye++)V.__webglFramebuffer[ye]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ze)for(let ye=0,We=oe.length;ye<We;ye++){let we=n.get(oe[ye]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&pe(R)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ye=0;ye<oe.length;ye++){let We=oe[ye];V.__webglColorRenderbuffer[ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ye]);let we=r.convert(We.format,We.colorSpace),ge=r.convert(We.type),Pe=x(We.internalFormat,we,ge,We.colorSpace,R.isXRRenderTarget===!0),tt=Te(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,Pe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,V.__webglColorRenderbuffer[ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Ge(s.TEXTURE_CUBE_MAP,b);for(let ye=0;ye<6;ye++)if(b.mipmaps&&b.mipmaps.length>0)for(let We=0;We<b.mipmaps.length;We++)Ae(V.__webglFramebuffer[ye][We],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,We);else Ae(V.__webglFramebuffer[ye],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(b)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let ye=0,We=oe.length;ye<We;ye++){let we=oe[ye],ge=n.get(we),Pe=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Pe=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ge.__webglTexture),Ge(Pe,we),Ae(V.__webglFramebuffer,R,we,s.COLOR_ATTACHMENT0+ye,Pe,0),m(we)&&p(Pe)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ye=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,j.__webglTexture),Ge(ye,b),b.mipmaps&&b.mipmaps.length>0)for(let We=0;We<b.mipmaps.length;We++)Ae(V.__webglFramebuffer[We],R,b,s.COLOR_ATTACHMENT0,ye,We);else Ae(V.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,ye,0);m(b)&&p(ye),t.unbindTexture()}R.depthBuffer&&st(R)}function ue(R){let b=R.textures;for(let V=0,j=b.length;V<j;V++){let oe=b[V];if(m(oe)){let K=S(R),ze=n.get(oe).__webglTexture;t.bindTexture(K,ze),p(K),t.unbindTexture()}}}let le=[],re=[];function ae(R){if(R.samples>0){if(pe(R)===!1){let b=R.textures,V=R.width,j=R.height,oe=s.COLOR_BUFFER_BIT,K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=n.get(R),ye=b.length>1;if(ye)for(let we=0;we<b.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let We=R.texture.mipmaps;We&&We.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let we=0;we<b.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ze.__webglColorRenderbuffer[we]);let ge=n.get(b[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ge,0)}s.blitFramebuffer(0,0,V,j,0,0,V,j,oe,s.NEAREST),l===!0&&(le.length=0,re.length=0,le.push(s.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.resolveDepthBuffer===!1&&(le.push(K),re.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,re)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ye)for(let we=0;we<b.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,ze.__webglColorRenderbuffer[we]);let ge=n.get(b[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Te(R){return Math.min(i.maxSamples,R.samples)}function pe(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function be(R){let b=o.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function nt(R,b){let V=R.colorSpace,j=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==cn&&V!==Bi&&(gt.getTransfer(V)===Tt?(j!==Hn||oe!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=N,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=q,this.rebindTextures=bt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=pe}function ox(s,e){function t(n,i=Bi){let r,o=gt.getTransfer(i);if(n===ai)return s.UNSIGNED_BYTE;if(n===wl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===El)return s.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Sh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===vh)return s.BYTE;if(n===Mh)return s.SHORT;if(n===Sr)return s.UNSIGNED_SHORT;if(n===Tl)return s.INT;if(n===ts)return s.UNSIGNED_INT;if(n===Yn)return s.FLOAT;if(n===Dn)return s.HALF_FLOAT;if(n===Th)return s.ALPHA;if(n===wh)return s.RGB;if(n===Hn)return s.RGBA;if(n===ir)return s.DEPTH_COMPONENT;if(n===wr)return s.DEPTH_STENCIL;if(n===Al)return s.RED;if(n===Rl)return s.RED_INTEGER;if(n===Eh)return s.RG;if(n===Cl)return s.RG_INTEGER;if(n===Il)return s.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===Zo)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Ll||n===Dl||n===Nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Fl||n===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Fl)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bl||n===kl||n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===jl||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Ql||n===ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:ax,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends ui{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Kh,p={},S=t.getContextAttributes(),x=null,y=null,C=[],E=[],I=new ie,L=null,v=new rn;v.viewport=new St;let M=new rn;M.viewport=new St;let P=[v,M],F=new nl,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let $=C[te];return $===void 0&&($=new lr,C[te]=$),$.getTargetRaySpace()},this.getControllerGrip=function(te){let $=C[te];return $===void 0&&($=new lr,C[te]=$),$.getGripSpace()},this.getHand=function(te){let $=C[te];return $===void 0&&($=new lr,C[te]=$),$.getHandSpace()};function N(te){let $=E.indexOf(te.inputSource);if($===-1)return;let Ae=C[$];Ae!==void 0&&(Ae.update(te.inputSource,te.frame,c||o),Ae.dispatchEvent({type:te.type,data:te.inputSource}))}function G(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",J);for(let te=0;te<C.length;te++){let $=E[te];$!==null&&(E[te]=null,C[te].disconnect($))}O=null,B=null,m.reset();for(let te in p)delete p[te];e.setRenderTarget(x),d=null,f=null,h=null,i=null,y=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(te){if(i=te,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",G),i.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ue=null,Ce=null;S.depth&&(Ce=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=S.stencil?wr:ir,Ue=S.stencil?Tr:ts);let st={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(st),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Zt(f.textureWidth,f.textureHeight,{format:Hn,type:ai,depthTexture:new _o(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Ae),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Zt(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ie.setContext(i),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(te){for(let $=0;$<te.removed.length;$++){let Ae=te.removed[$],Ue=E.indexOf(Ae);Ue>=0&&(E[Ue]=null,C[Ue].disconnect(Ae))}for(let $=0;$<te.added.length;$++){let Ae=te.added[$],Ue=E.indexOf(Ae);if(Ue===-1){for(let st=0;st<C.length;st++)if(st>=E.length){E.push(Ae),Ue=st;break}else if(E[st]===null){E[st]=Ae,Ue=st;break}if(Ue===-1)break}let Ce=C[Ue];Ce&&Ce.connect(Ae)}}let q=new A,se=new A;function _e(te,$,Ae){q.setFromMatrixPosition($.matrixWorld),se.setFromMatrixPosition(Ae.matrixWorld);let Ue=q.distanceTo(se),Ce=$.projectionMatrix.elements,st=Ae.projectionMatrix.elements,bt=Ce[14]/(Ce[10]-1),D=Ce[14]/(Ce[10]+1),ue=(Ce[9]+1)/Ce[5],le=(Ce[9]-1)/Ce[5],re=(Ce[8]-1)/Ce[0],ae=(st[8]+1)/st[0],Te=bt*re,pe=bt*ae,be=Ue/(-re+ae),nt=be*-re;if($.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(nt),te.translateZ(be),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Ce[10]===-1)te.projectionMatrix.copy($.projectionMatrix),te.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let je=bt+be,R=D+be,b=Te-nt,V=pe+(Ue-nt),j=ue*D/R*je,oe=le*D/R*je;te.projectionMatrix.makePerspective(b,V,j,oe,je,R),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function ce(te,$){$===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices($.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(i===null)return;let $=te.near,Ae=te.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),F.near=M.near=v.near=$,F.far=M.far=v.far=Ae,(O!==F.near||B!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,B=F.far),F.layers.mask=te.layers.mask|6,v.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Ue=te.parent,Ce=F.cameras;ce(F,Ue);for(let st=0;st<Ce.length;st++)ce(Ce[st],Ue);Ce.length===2?_e(F,v,M):F.projectionMatrix.copy(v.projectionMatrix),Ge(te,F,Ue)};function Ge(te,$,Ae){Ae===null?te.matrix.copy($.matrixWorld):(te.matrix.copy(Ae.matrixWorld),te.matrix.invert(),te.matrix.multiply($.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy($.projectionMatrix),te.projectionMatrixInverse.copy($.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=ms*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(te){return p[te]};let $e=null;function ee(te,$){if(u=$.getViewerPose(c||o),g=$,u!==null){let Ae=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ue=!1;Ae.length!==F.cameras.length&&(F.cameras.length=0,Ue=!0);for(let D=0;D<Ae.length;D++){let ue=Ae[D],le=null;if(d!==null)le=d.getViewport(ue);else{let ae=h.getViewSubImage(f,ue);le=ae.viewport,D===0&&(e.setRenderTargetTextures(y,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(y))}let re=P[D];re===void 0&&(re=new rn,re.layers.enable(D),re.viewport=new St,P[D]=re),re.matrix.fromArray(ue.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ue.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(le.x,le.y,le.width,le.height),D===0&&(F.matrix.copy(re.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ue===!0&&F.cameras.push(re)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let D=h.getDepthInformation(Ae[0]);D&&D.isValid&&D.texture&&m.init(D,i.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let D=0;D<Ae.length;D++){let ue=Ae[D].camera;if(ue){let le=p[ue];le||(le=new yo,p[ue]=le);let re=h.getCameraImage(ue);le.sourceTexture=re}}}}for(let Ae=0;Ae<C.length;Ae++){let Ue=E[Ae],Ce=C[Ae];Ue!==null&&Ce!==void 0&&Ce.update(Ue,$,c||o)}$e&&$e(te,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let Ie=new Ff;Ie.setAnimationLoop(ee),this.setAnimationLoop=function(te){$e=te},this.dispose=function(){}}},Cs=new Xn,cx=new ot;function hx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),x=S.envMap,y=S.envMapRotation;x&&(m.envMap.value=x,Cs.copy(y),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),m.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Cs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ux(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){let y=x.program;n.uniformBlockBinding(S,y)}function c(S,x){let y=i[S.id];y===void 0&&(g(S),y=u(S),i[S.id]=y,S.addEventListener("dispose",m));let C=x.program;n.updateUBOMapping(S,C);let E=e.render.frame;r[S.id]!==E&&(f(S),r[S.id]=E)}function u(S){let x=h();S.__bindingPointIndex=x;let y=s.createBuffer(),C=S.__size,E=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,C,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let x=i[S.id],y=S.uniforms,C=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let E=0,I=y.length;E<I;E++){let L=Array.isArray(y[E])?y[E]:[y[E]];for(let v=0,M=L.length;v<M;v++){let P=L[v];if(d(P,E,v,C)===!0){let F=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],B=0;for(let N=0;N<O.length;N++){let G=O[N],J=_(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,F+B,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(S,x,y,C){let E=S.value,I=x+"_"+y;if(C[I]===void 0)return typeof E=="number"||typeof E=="boolean"?C[I]=E:C[I]=E.clone(),!0;{let L=C[I];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return C[I]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(S){let x=S.uniforms,y=0,C=16;for(let I=0,L=x.length;I<L;I++){let v=Array.isArray(x[I])?x[I]:[x[I]];for(let M=0,P=v.length;M<P;M++){let F=v[M],O=Array.isArray(F.value)?F.value:[F.value];for(let B=0,N=O.length;B<N;B++){let G=O[B],J=_(G),q=y%C,se=q%J.boundary,_e=q+se;y+=se,_e!==0&&C-_e<J.storage&&(y+=C-_e),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=J.storage}}}let E=y%C;return E>0&&(y+=C-E),S.__size=y,S.__cache={},this}function _(S){let x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function m(S){let x=S.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var hc=class{constructor(e={}){let{canvas:t=sf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=Ct;let E=0,I=0,L=null,v=-1,M=null,P=new St,F=new St,O=null,B=new qe(0),N=0,G=t.width,J=t.height,q=1,se=null,_e=null,ce=new St(0,0,G,J),Ge=new St(0,0,G,J),$e=!1,ee=new ur,Ie=!1,te=!1,$=new ot,Ae=new A,Ue=new St,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function bt(){return L===null?q:1}let D=n;function ue(w,z){return t.getContext(w,z)}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${il}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",fe,!1),D===null){let z="webgl2";if(D=ue(z,w),D===null)throw ue(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let le,re,ae,Te,pe,be,nt,je,R,b,V,j,oe,K,ze,ye,We,we,ge,Pe,tt,He,ve,Qe;function U(){le=new C_(D),le.init(),He=new ox(D,le),re=new b_(D,le,e,He),ae=new sx(D,le),re.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),Te=new L_(D),pe=new Xy,be=new rx(D,le,ae,pe,re,He,Te),nt=new T_(y),je=new R_(y),R=new Bm(D),ve=new v_(D,R),b=new I_(D,R,Te,ve),V=new N_(D,b,R,Te),ge=new D_(D,re,be),ye=new S_(pe),j=new Wy(y,nt,je,le,re,ve,ye),oe=new hx(y,pe),K=new Yy,ze=new Qy(le),we=new x_(y,nt,je,ae,V,d,l),We=new nx(y,V,re),Qe=new ux(D,Te,re,ae),Pe=new M_(D,le,Te),tt=new P_(D,le,Te),Te.programs=j.programs,y.capabilities=re,y.extensions=le,y.properties=pe,y.renderLists=K,y.shadowMap=We,y.state=ae,y.info=Te}U();let me=new jh(y,D);this.xr=me,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(G,J,!1))},this.getSize=function(w){return w.set(G,J)},this.setSize=function(w,z,Y=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,J=z,t.width=Math.floor(w*q),t.height=Math.floor(z*q),Y===!0&&(t.style.width=w+"px",t.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(G*q,J*q).floor()},this.setDrawingBufferSize=function(w,z,Y){G=w,J=z,q=Y,t.width=Math.floor(w*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(ce)},this.setViewport=function(w,z,Y,Z){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,z,Y,Z),ae.viewport(P.copy(ce).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(Ge)},this.setScissor=function(w,z,Y,Z){w.isVector4?Ge.set(w.x,w.y,w.z,w.w):Ge.set(w,z,Y,Z),ae.scissor(F.copy(Ge).multiplyScalar(q).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(w){ae.setScissorTest($e=w)},this.setOpaqueSort=function(w){se=w},this.setTransparentSort=function(w){_e=w},this.getClearColor=function(w){return w.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,Y=!0){let Z=0;if(w){let H=!1;if(L!==null){let xe=L.texture.format;H=xe===Il||xe===Cl||xe===Rl}if(H){let xe=L.texture.type,Re=xe===ai||xe===ts||xe===Sr||xe===Tr||xe===wl||xe===El,Xe=we.getClearColor(),ke=we.getClearAlpha(),Ze=Xe.r,it=Xe.g,Ke=Xe.b;Re?(g[0]=Ze,g[1]=it,g[2]=Ke,g[3]=ke,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ze,_[1]=it,_[2]=Ke,_[3]=ke,D.clearBufferiv(D.COLOR,0,_))}else Z|=D.COLOR_BUFFER_BIT}z&&(Z|=D.DEPTH_BUFFER_BIT),Y&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),we.dispose(),K.dispose(),ze.dispose(),pe.dispose(),nt.dispose(),je.dispose(),V.dispose(),ve.dispose(),Qe.dispose(),j.dispose(),me.dispose(),me.removeEventListener("sessionstart",W),me.removeEventListener("sessionend",Se),ne.stop()};function Ee(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=Te.autoReset,z=We.enabled,Y=We.autoUpdate,Z=We.needsUpdate,H=We.type;U(),Te.autoReset=w,We.enabled=z,We.autoUpdate=Y,We.needsUpdate=Z,We.type=H}function fe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function he(w){let z=w.target;z.removeEventListener("dispose",he),Ve(z)}function Ve(w){Ye(w),pe.remove(w)}function Ye(w){let z=pe.get(w).programs;z!==void 0&&(z.forEach(function(Y){j.releaseProgram(Y)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,Y,Z,H,xe){z===null&&(z=Ce);let Re=H.isMesh&&H.matrixWorld.determinant()<0,Xe=Xt(w,z,Y,Z,H);ae.setMaterial(Z,Re);let ke=Y.index,Ze=1;if(Z.wireframe===!0){if(ke=b.getWireframeAttribute(Y),ke===void 0)return;Ze=2}let it=Y.drawRange,Ke=Y.attributes.position,ut=it.start*Ze,wt=(it.start+it.count)*Ze;xe!==null&&(ut=Math.max(ut,xe.start*Ze),wt=Math.min(wt,(xe.start+xe.count)*Ze)),ke!==null?(ut=Math.max(ut,0),wt=Math.min(wt,ke.count)):Ke!=null&&(ut=Math.max(ut,0),wt=Math.min(wt,Ke.count));let Ht=wt-ut;if(Ht<0||Ht===1/0)return;ve.setup(H,Z,Xe,Y,ke);let Lt,Et=Pe;if(ke!==null&&(Lt=R.get(ke),Et=tt,Et.setIndex(Lt)),H.isMesh)Z.wireframe===!0?(ae.setLineWidth(Z.wireframeLinewidth*bt()),Et.setMode(D.LINES)):Et.setMode(D.TRIANGLES);else if(H.isLine){let Je=Z.linewidth;Je===void 0&&(Je=1),ae.setLineWidth(Je*bt()),H.isLineSegments?Et.setMode(D.LINES):H.isLineLoop?Et.setMode(D.LINE_LOOP):Et.setMode(D.LINE_STRIP)}else H.isPoints?Et.setMode(D.POINTS):H.isSprite&&Et.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Et.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Je=H._multiDrawStarts,Bt=H._multiDrawCounts,vt=H._multiDrawCount,_n=ke?R.get(ke).bytesPerElement:1,vi=pe.get(Z).currentProgram.getUniforms();for(let yn=0;yn<vt;yn++)vi.setValue(D,"_gl_DrawID",yn),Et.render(Je[yn]/_n,Bt[yn])}else if(H.isInstancedMesh)Et.renderInstances(ut,Ht,H.count);else if(Y.isInstancedBufferGeometry){let Je=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Bt=Math.min(Y.instanceCount,Je);Et.renderInstances(ut,Ht,Bt)}else Et.render(ut,Ht)};function pt(w,z,Y){w.transparent===!0&&w.side===Ln&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,zt(w,z,Y),w.side=ni,w.needsUpdate=!0,zt(w,z,Y),w.side=Ln):zt(w,z,Y)}this.compile=function(w,z,Y=null){Y===null&&(Y=w),p=ze.get(Y),p.init(z),x.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),w!==Y&&w.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Z=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let xe=H.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){let Xe=xe[Re];pt(Xe,Y,H),Z.add(Xe)}else pt(xe,Y,H),Z.add(xe)}),p=x.pop(),Z},this.compileAsync=function(w,z,Y=null){let Z=this.compile(w,z,Y);return new Promise(H=>{function xe(){if(Z.forEach(function(Re){pe.get(Re).currentProgram.isReady()&&Z.delete(Re)}),Z.size===0){H(w);return}setTimeout(xe,10)}le.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let xt=null;function k(w){xt&&xt(w)}function W(){ne.stop()}function Se(){ne.start()}let ne=new Ff;ne.setAnimationLoop(k),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(w){xt=w,me.setAnimationLoop(w),w===null?ne.stop():ne.start()},me.addEventListener("sessionstart",W),me.addEventListener("sessionend",Se),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(z),z=me.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,z,L),p=ze.get(w,x.length),p.init(z),x.push(p),$.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ee.setFromProjectionMatrix($,ti,z.reversedDepth),te=this.localClippingEnabled,Ie=ye.init(this.clippingPlanes,te),m=K.get(w,S.length),m.init(),S.push(m),me.enabled===!0&&me.isPresenting===!0){let xe=y.xr.getDepthSensingMesh();xe!==null&&Ne(xe,z,-1/0,y.sortObjects)}Ne(w,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(se,_e),st=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,st&&we.addToRenderList(m,w),this.info.render.frame++,Ie===!0&&ye.beginShadows();let Y=p.state.shadowsArray;We.render(Y,w,z),Ie===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,H=m.transmissive;if(p.setupLights(),z.isArrayCamera){let xe=z.cameras;if(H.length>0)for(let Re=0,Xe=xe.length;Re<Xe;Re++){let ke=xe[Re];rt(Z,H,w,ke)}st&&we.render(w);for(let Re=0,Xe=xe.length;Re<Xe;Re++){let ke=xe[Re];Be(m,w,ke,ke.viewport)}}else H.length>0&&rt(Z,H,w,z),st&&we.render(w),Be(m,w,z);L!==null&&I===0&&(be.updateMultisampleRenderTarget(L),be.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(y,w,z),ve.resetDefaultState(),v=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],Ie===!0&&ye.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ne(w,z,Y,Z){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ee.intersectsSprite(w)){Z&&Ue.setFromMatrixPosition(w.matrixWorld).applyMatrix4($);let Re=V.update(w),Xe=w.material;Xe.visible&&m.push(w,Re,Xe,Y,Ue.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ee.intersectsObject(w))){let Re=V.update(w),Xe=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ue.copy(w.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ue.copy(Re.boundingSphere.center)),Ue.applyMatrix4(w.matrixWorld).applyMatrix4($)),Array.isArray(Xe)){let ke=Re.groups;for(let Ze=0,it=ke.length;Ze<it;Ze++){let Ke=ke[Ze],ut=Xe[Ke.materialIndex];ut&&ut.visible&&m.push(w,Re,ut,Y,Ue.z,Ke)}}else Xe.visible&&m.push(w,Re,Xe,Y,Ue.z,null)}}let xe=w.children;for(let Re=0,Xe=xe.length;Re<Xe;Re++)Ne(xe[Re],z,Y,Z)}function Be(w,z,Y,Z){let H=w.opaque,xe=w.transmissive,Re=w.transparent;p.setupLightsView(Y),Ie===!0&&ye.setGlobalState(y.clippingPlanes,Y),Z&&ae.viewport(P.copy(Z)),H.length>0&&Ft(H,z,Y),xe.length>0&&Ft(xe,z,Y),Re.length>0&&Ft(Re,z,Y),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function rt(w,z,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Zt(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Dn:ai,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let xe=p.state.transmissionRenderTarget[Z.id],Re=Z.viewport||P;xe.setSize(Re.z*y.transmissionResolutionScale,Re.w*y.transmissionResolutionScale);let Xe=y.getRenderTarget(),ke=y.getActiveCubeFace(),Ze=y.getActiveMipmapLevel();y.setRenderTarget(xe),y.getClearColor(B),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),st&&we.render(Y);let it=y.toneMapping;y.toneMapping=Oi;let Ke=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),Ie===!0&&ye.setGlobalState(y.clippingPlanes,Z),Ft(w,Y,Z),be.updateMultisampleRenderTarget(xe),be.updateRenderTargetMipmap(xe),le.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let wt=0,Ht=z.length;wt<Ht;wt++){let Lt=z[wt],Et=Lt.object,Je=Lt.geometry,Bt=Lt.material,vt=Lt.group;if(Bt.side===Ln&&Et.layers.test(Z.layers)){let _n=Bt.side;Bt.side=hn,Bt.needsUpdate=!0,Pt(Et,Y,Z,Je,Bt,vt),Bt.side=_n,Bt.needsUpdate=!0,ut=!0}}ut===!0&&(be.updateMultisampleRenderTarget(xe),be.updateRenderTargetMipmap(xe))}y.setRenderTarget(Xe,ke,Ze),y.setClearColor(B,N),Ke!==void 0&&(Z.viewport=Ke),y.toneMapping=it}function Ft(w,z,Y){let Z=z.isScene===!0?z.overrideMaterial:null;for(let H=0,xe=w.length;H<xe;H++){let Re=w[H],Xe=Re.object,ke=Re.geometry,Ze=Re.group,it=Re.material;it.allowOverride===!0&&Z!==null&&(it=Z),Xe.layers.test(Y.layers)&&Pt(Xe,z,Y,ke,it,Ze)}}function Pt(w,z,Y,Z,H,xe){w.onBeforeRender(y,z,Y,Z,H,xe),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(y,z,Y,Z,w,xe),H.transparent===!0&&H.side===Ln&&H.forceSinglePass===!1?(H.side=hn,H.needsUpdate=!0,y.renderBufferDirect(Y,z,Z,H,w,xe),H.side=ni,H.needsUpdate=!0,y.renderBufferDirect(Y,z,Z,H,w,xe),H.side=Ln):y.renderBufferDirect(Y,z,Z,H,w,xe),w.onAfterRender(y,z,Y,Z,H,xe)}function zt(w,z,Y){z.isScene!==!0&&(z=Ce);let Z=pe.get(w),H=p.state.lights,xe=p.state.shadowsArray,Re=H.state.version,Xe=j.getParameters(w,H.state,xe,z,Y),ke=j.getProgramCacheKey(Xe),Ze=Z.programs;Z.environment=w.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(w.isMeshStandardMaterial?je:nt).get(w.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Ze===void 0&&(w.addEventListener("dispose",he),Ze=new Map,Z.programs=Ze);let it=Ze.get(ke);if(it!==void 0){if(Z.currentProgram===it&&Z.lightsStateVersion===Re)return Wt(w,Xe),it}else Xe.uniforms=j.getUniforms(w),w.onBeforeCompile(Xe,y),it=j.acquireProgram(Xe,ke),Ze.set(ke,it),Z.uniforms=Xe.uniforms;let Ke=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ke.clippingPlanes=ye.uniform),Wt(w,Xe),Z.needsLights=jn(w),Z.lightsStateVersion=Re,Z.needsLights&&(Ke.ambientLightColor.value=H.state.ambient,Ke.lightProbe.value=H.state.probe,Ke.directionalLights.value=H.state.directional,Ke.directionalLightShadows.value=H.state.directionalShadow,Ke.spotLights.value=H.state.spot,Ke.spotLightShadows.value=H.state.spotShadow,Ke.rectAreaLights.value=H.state.rectArea,Ke.ltc_1.value=H.state.rectAreaLTC1,Ke.ltc_2.value=H.state.rectAreaLTC2,Ke.pointLights.value=H.state.point,Ke.pointLightShadows.value=H.state.pointShadow,Ke.hemisphereLights.value=H.state.hemi,Ke.directionalShadowMap.value=H.state.directionalShadowMap,Ke.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ke.spotShadowMap.value=H.state.spotShadowMap,Ke.spotLightMatrix.value=H.state.spotLightMatrix,Ke.spotLightMap.value=H.state.spotLightMap,Ke.pointShadowMap.value=H.state.pointShadowMap,Ke.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=it,Z.uniformsList=null,it}function nn(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=Cr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Wt(w,z){let Y=pe.get(w);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Xt(w,z,Y,Z,H){z.isScene!==!0&&(z=Ce),be.resetTextureUnits();let xe=z.fog,Re=Z.isMeshStandardMaterial?z.environment:null,Xe=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:cn,ke=(Z.isMeshStandardMaterial?je:nt).get(Z.envMap||Re),Ze=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ke=!!Y.morphAttributes.position,ut=!!Y.morphAttributes.normal,wt=!!Y.morphAttributes.color,Ht=Oi;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ht=y.toneMapping);let Lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Et=Lt!==void 0?Lt.length:0,Je=pe.get(Z),Bt=p.state.lights;if(Ie===!0&&(te===!0||w!==M)){let jt=w===M&&Z.id===v;ye.setState(Z,w,jt)}let vt=!1;Z.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Bt.state.version||Je.outputColorSpace!==Xe||H.isBatchedMesh&&Je.batching===!1||!H.isBatchedMesh&&Je.batching===!0||H.isBatchedMesh&&Je.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Je.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Je.instancing===!1||!H.isInstancedMesh&&Je.instancing===!0||H.isSkinnedMesh&&Je.skinning===!1||!H.isSkinnedMesh&&Je.skinning===!0||H.isInstancedMesh&&Je.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Je.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Je.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Je.instancingMorph===!1&&H.morphTexture!==null||Je.envMap!==ke||Z.fog===!0&&Je.fog!==xe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ye.numPlanes||Je.numIntersection!==ye.numIntersection)||Je.vertexAlphas!==Ze||Je.vertexTangents!==it||Je.morphTargets!==Ke||Je.morphNormals!==ut||Je.morphColors!==wt||Je.toneMapping!==Ht||Je.morphTargetsCount!==Et)&&(vt=!0):(vt=!0,Je.__version=Z.version);let _n=Je.currentProgram;vt===!0&&(_n=zt(Z,z,H));let vi=!1,yn=!1,Mi=!1,Ot=_n.getUniforms(),xn=Je.uniforms;if(ae.useProgram(_n.program)&&(vi=!0,yn=!0,Mi=!0),Z.id!==v&&(v=Z.id,yn=!0),vi||M!==w){ae.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ot.setValue(D,"projectionMatrix",w.projectionMatrix),Ot.setValue(D,"viewMatrix",w.matrixWorldInverse);let on=Ot.map.cameraPosition;on!==void 0&&on.setValue(D,Ae.setFromMatrixPosition(w.matrixWorld)),re.logarithmicDepthBuffer&&Ot.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ot.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,yn=!0,Mi=!0)}if(H.isSkinnedMesh){Ot.setOptional(D,H,"bindMatrix"),Ot.setOptional(D,H,"bindMatrixInverse");let jt=H.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Ot.setValue(D,"boneTexture",jt.boneTexture,be))}H.isBatchedMesh&&(Ot.setOptional(D,H,"batchingTexture"),Ot.setValue(D,"batchingTexture",H._matricesTexture,be),Ot.setOptional(D,H,"batchingIdTexture"),Ot.setValue(D,"batchingIdTexture",H._indirectTexture,be),Ot.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Ot.setValue(D,"batchingColorTexture",H._colorsTexture,be));let wn=Y.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&ge.update(H,Y,_n),(yn||Je.receiveShadow!==H.receiveShadow)&&(Je.receiveShadow=H.receiveShadow,Ot.setValue(D,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(xn.envMap.value=ke,xn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(xn.envMapIntensity.value=z.environmentIntensity),yn&&(Ot.setValue(D,"toneMappingExposure",y.toneMappingExposure),Je.needsLights&&Un(xn,Mi),xe&&Z.fog===!0&&oe.refreshFogUniforms(xn,xe),oe.refreshMaterialUniforms(xn,Z,q,J,p.state.transmissionRenderTarget[w.id]),Cr.upload(D,nn(Je),xn,be)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Cr.upload(D,nn(Je),xn,be),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ot.setValue(D,"center",H.center),Ot.setValue(D,"modelViewMatrix",H.modelViewMatrix),Ot.setValue(D,"normalMatrix",H.normalMatrix),Ot.setValue(D,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let jt=Z.uniformsGroups;for(let on=0,Us=jt.length;on<Us;on++){let an=jt[on];Qe.update(an,_n),Qe.bind(an,_n)}}return _n}function Un(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function jn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,z,Y){let Z=pe.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),pe.get(w.texture).__webglTexture=z,pe.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let Y=pe.get(w);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0};let Ds=D.createFramebuffer();this.setRenderTarget=function(w,z=0,Y=0){L=w,E=z,I=Y;let Z=!0,H=null,xe=!1,Re=!1;if(w){let ke=pe.get(w);if(ke.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(ke.__webglFramebuffer===void 0)be.setupRenderTarget(w);else if(ke.__hasExternalTextures)be.rebindTextures(w,pe.get(w.texture).__webglTexture,pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ke=w.depthTexture;if(ke.__boundDepthTexture!==Ke){if(Ke!==null&&pe.has(Ke)&&(w.width!==Ke.image.width||w.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(w)}}let Ze=w.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Re=!0);let it=pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(it[z])?H=it[z][Y]:H=it[z],xe=!0):w.samples>0&&be.useMultisampledRTT(w)===!1?H=pe.get(w).__webglMultisampledFramebuffer:Array.isArray(it)?H=it[Y]:H=it,P.copy(w.viewport),F.copy(w.scissor),O=w.scissorTest}else P.copy(ce).multiplyScalar(q).floor(),F.copy(Ge).multiplyScalar(q).floor(),O=$e;if(Y!==0&&(H=Ds),ae.bindFramebuffer(D.FRAMEBUFFER,H)&&Z&&ae.drawBuffers(w,H),ae.viewport(P),ae.scissor(F),ae.setScissorTest(O),xe){let ke=pe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,ke.__webglTexture,Y)}else if(Re){let ke=z;for(let Ze=0;Ze<w.textures.length;Ze++){let it=pe.get(w.textures[Ze]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ze,it.__webglTexture,Y,ke)}}else if(w!==null&&Y!==0){let ke=pe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ke.__webglTexture,Y)}v=-1},this.readRenderTargetPixels=function(w,z,Y,Z,H,xe,Re,Xe=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(ke=ke[Re]),ke){ae.bindFramebuffer(D.FRAMEBUFFER,ke);try{let Ze=w.textures[Xe],it=Ze.format,Ke=Ze.type;if(!re.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-Z&&Y>=0&&Y<=w.height-H&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Xe),D.readPixels(z,Y,Z,H,He.convert(it),He.convert(Ke),xe))}finally{let Ze=L!==null?pe.get(L).__webglFramebuffer:null;ae.bindFramebuffer(D.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(w,z,Y,Z,H,xe,Re,Xe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(ke=ke[Re]),ke)if(z>=0&&z<=w.width-Z&&Y>=0&&Y<=w.height-H){ae.bindFramebuffer(D.FRAMEBUFFER,ke);let Ze=w.textures[Xe],it=Ze.format,Ke=Ze.type;if(!re.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ut),D.bufferData(D.PIXEL_PACK_BUFFER,xe.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Xe),D.readPixels(z,Y,Z,H,He.convert(it),He.convert(Ke),0);let wt=L!==null?pe.get(L).__webglFramebuffer:null;ae.bindFramebuffer(D.FRAMEBUFFER,wt);let Ht=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await rf(D,Ht,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ut),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xe),D.deleteBuffer(ut),D.deleteSync(Ht),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,Y=0){let Z=Math.pow(2,-Y),H=Math.floor(w.image.width*Z),xe=Math.floor(w.image.height*Z),Re=z!==null?z.x:0,Xe=z!==null?z.y:0;be.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Re,Xe,H,xe),ae.unbindTexture()};let Ns=D.createFramebuffer(),zr=D.createFramebuffer();this.copyTextureToTexture=function(w,z,Y=null,Z=null,H=0,xe=null){xe===null&&(H!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=H,H=0):xe=0);let Re,Xe,ke,Ze,it,Ke,ut,wt,Ht,Lt=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(Y!==null)Re=Y.max.x-Y.min.x,Xe=Y.max.y-Y.min.y,ke=Y.isBox3?Y.max.z-Y.min.z:1,Ze=Y.min.x,it=Y.min.y,Ke=Y.isBox3?Y.min.z:0;else{let wn=Math.pow(2,-H);Re=Math.floor(Lt.width*wn),Xe=Math.floor(Lt.height*wn),w.isDataArrayTexture?ke=Lt.depth:w.isData3DTexture?ke=Math.floor(Lt.depth*wn):ke=1,Ze=0,it=0,Ke=0}Z!==null?(ut=Z.x,wt=Z.y,Ht=Z.z):(ut=0,wt=0,Ht=0);let Et=He.convert(z.format),Je=He.convert(z.type),Bt;z.isData3DTexture?(be.setTexture3D(z,0),Bt=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(be.setTexture2DArray(z,0),Bt=D.TEXTURE_2D_ARRAY):(be.setTexture2D(z,0),Bt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);let vt=D.getParameter(D.UNPACK_ROW_LENGTH),_n=D.getParameter(D.UNPACK_IMAGE_HEIGHT),vi=D.getParameter(D.UNPACK_SKIP_PIXELS),yn=D.getParameter(D.UNPACK_SKIP_ROWS),Mi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Lt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Lt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,it),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ke);let Ot=w.isDataArrayTexture||w.isData3DTexture,xn=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let wn=pe.get(w),jt=pe.get(z),on=pe.get(wn.__renderTarget),Us=pe.get(jt.__renderTarget);ae.bindFramebuffer(D.READ_FRAMEBUFFER,on.__webglFramebuffer),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,Us.__webglFramebuffer);for(let an=0;an<ke;an++)Ot&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pe.get(w).__webglTexture,H,Ke+an),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pe.get(z).__webglTexture,xe,Ht+an)),D.blitFramebuffer(Ze,it,Re,Xe,ut,wt,Re,Xe,D.DEPTH_BUFFER_BIT,D.NEAREST);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||pe.has(w)){let wn=pe.get(w),jt=pe.get(z);ae.bindFramebuffer(D.READ_FRAMEBUFFER,Ns),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,zr);for(let on=0;on<ke;on++)Ot?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wn.__webglTexture,H,Ke+on):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wn.__webglTexture,H),xn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,jt.__webglTexture,xe,Ht+on):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,jt.__webglTexture,xe),H!==0?D.blitFramebuffer(Ze,it,Re,Xe,ut,wt,Re,Xe,D.COLOR_BUFFER_BIT,D.NEAREST):xn?D.copyTexSubImage3D(Bt,xe,ut,wt,Ht+on,Ze,it,Re,Xe):D.copyTexSubImage2D(Bt,xe,ut,wt,Ze,it,Re,Xe);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else xn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Bt,xe,ut,wt,Ht,Re,Xe,ke,Et,Je,Lt.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(Bt,xe,ut,wt,Ht,Re,Xe,ke,Et,Lt.data):D.texSubImage3D(Bt,xe,ut,wt,Ht,Re,Xe,ke,Et,Je,Lt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,xe,ut,wt,Re,Xe,Et,Je,Lt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,xe,ut,wt,Lt.width,Lt.height,Et,Lt.data):D.texSubImage2D(D.TEXTURE_2D,xe,ut,wt,Re,Xe,Et,Je,Lt);D.pixelStorei(D.UNPACK_ROW_LENGTH,vt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_n),D.pixelStorei(D.UNPACK_SKIP_PIXELS,vi),D.pixelStorei(D.UNPACK_SKIP_ROWS,yn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Mi),xe===0&&z.generateMipmaps&&D.generateMipmap(Bt),ae.unbindTexture()},this.initRenderTarget=function(w){pe.get(w).__webglFramebuffer===void 0&&be.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?be.setTextureCube(w,0):w.isData3DTexture?be.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?be.setTexture2DArray(w,0):be.setTexture2D(w,0),ae.unbindTexture()},this.resetState=function(){E=0,I=0,L=null,ae.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var $o=new A;function Zn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;$o.copy(e),$o[n]=0,$o.normalize();let c=.5*o/(o+a),u=1-$o.angleTo(s)/l;return Math.sign($o[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Lr=class s extends qn{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new A,c=new A,u=new A(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,_=new A,m=.5/o;for(let p=0,S=0;p<h.length;p+=3,S+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[S+0]=Zn(_,c,"z","y",r,n),d[S+1]=1-Zn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[S+0]=1-Zn(_,c,"z","y",r,n),d[S+1]=1-Zn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[S+0]=1-Zn(_,c,"x","z",r,e),d[S+1]=Zn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[S+0]=1-Zn(_,c,"x","z",r,e),d[S+1]=1-Zn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[S+0]=1-Zn(_,c,"x","y",r,e),d[S+1]=1-Zn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[S+0]=Zn(_,c,"x","y",r,e),d[S+1]=1-Zn(_,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var $h=new Map;function ns(s,e=.72){return $h.has(s)||$h.set(s,new mn({color:s,roughness:e})),$h.get(s)}function Mt(s,e,t,n,i){let r=new et(new Ji(1,22,16),ns(i));return r.name=e,r.position.set(...t),r.scale.set(...n),r.castShadow=!0,r.receiveShadow=!0,s.add(r),r}function dx(s,e,t,n,i,r=.08){let o=new et(new Lr(...n,3,r),ns(i));return o.name=e,o.position.set(...t),o.castShadow=o.receiveShadow=!0,s.add(o),o}function Dr(s,e,t,n,i){let r=new A(...e),o=new A(...t),a=o.clone().sub(r),l=new dt;l.position.copy(r),s.add(l);let c=new et(new xo(n,Math.max(.01,a.length()-n*2),5,12),ns(i));return c.position.copy(a.multiplyScalar(.5)),c.quaternion.setFromUnitVectors(new A(0,1,0),o.clone().sub(r).normalize()),c.castShadow=!0,l.add(c),l}var __gtGLB={},__pgLocked=!1;
function __gtCharBuild(cfg){let o=cfg.pose||"stand",c=o!=="stand"&&o!=="arcade",u=o==="floor",h=u?.27:o==="stool"?.91:c?.7:.68,
src=__gtGLB[cfg.id].clone(!0),N={};src.traverse(n=>{n.name&&(N[n.name]=n),n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0)});
let l=new dt;l.name=cfg.name||cfg.id;l.userData.glb=!0;let f=N.Body;f.position.set(0,h,0),f.quaternion.identity(),l.add(f);let d=N.Head,g=[];
for(let k of["Eye_L","Eye_R"]){let e=N[k],p=e.parent,w=new dt,q=new dt;w.name=k+" blink",w.position.copy(e.position),e.position.set(0,0,0),q.scale.y=1/.028,w.scale.y=.028,p.add(w),w.add(q),q.add(e),g.push(w)}
let hc=(H,p)=>{let lo=[9,9,9],hi=[-9,-9,-9];H.traverse(n=>{if(!n.isMesh)return;n.geometry.computeBoundingBox();let b=n.geometry.boundingBox;["x","y","z"].forEach((c,i)=>{lo[i]=Math.min(lo[i],b.min[c]);hi[i]=Math.max(hi[i],b.max[c])})});return lo[0]>hi[0]?p:new A((lo[0]+hi[0])/2,(lo[1]+hi[1])/2,(lo[2]+hi[2])/2).add(p)};let m={},V=a=>new A(...a),Q=(a,b)=>new Sn().setFromUnitVectors(a.clone().normalize(),b.clone().normalize()),qR=null,rR=null;
for(let[p,S]of[["left",-1],["right",1]]){let L=p==="left"?"L":"R",x=[S*.225,h+.37,0],y=[S*.284,h+.08,.03],C=[S*(.262),h-.083,.075];
c&&(y=[S*.34,h+.13,.13],C=[S*.21,h+.11,.37]),(o==="work"||o==="arcade")&&(y=[S*.31,h+.14,.2],C=[S*.2,h+.28,.46]),o==="arcade"&&(y=[S*.31,h+.31,.2],C=[S*.2,h+.49,.46]),o==="stool"&&(y=[S*.31,h+.2,.12],C=[S*.19,h+.35,.34]),u&&p==="right"&&(y=[.43,h+.14,.05],C=[.65,h+.29,.02]);
let U=N["Arm_"+L+"_Upper"],W=N["Arm_"+L+"_Lower"],H=N["Hand_"+L],rE=W.position.clone(),rH=H.position.clone(),qU=Q(rE,V(y).sub(V(x))),qL=Q(o==="stand"?hc(H,rH):rH,V(C).sub(V(y))),E=new dt;
E.name="Upper arm pivot "+p,E.position.set(...x),l.add(E),U.position.set(0,0,0),U.quaternion.copy(qU),E.add(U);
let I=new dt;I.name="Elbow pivot "+p,I.position.copy(rE.clone().applyQuaternion(qU)),E.add(I),W.position.set(0,0,0),W.quaternion.copy(qL),I.add(W);
p==="right"&&(qR=qL,rR=rH);m[p]={upper:E,lower:I,hand:H};
let hp=[S*.12,h-.04,0],v=u?[S*.34,.2,.26]:c?[S*.15,h-.16,.37]:[S*.12,.35,.015],M=u?[S*-.17,.09,.36]:c?[S*.15,o==="stool"?.36:.09,.46]:[S*.12,.085,.035];
let G=N["Leg_"+L+"_Upper"],K=N["Leg_"+L+"_Lower"],Z=N["Shoe_"+L],rK=G===K.parent?K.position.clone():null,rA=Z.position.clone(),qG=Q(rK,V(v).sub(V(hp))),qK=Q(rA,V(M).sub(V(v))),P=new dt;
P.name="Hip pivot "+p,P.position.set(...hp),l.add(P),G.position.set(0,0,0),G.quaternion.copy(qG),P.add(G),K.quaternion.copy(qG.clone().invert().multiply(qK)),m[p].leg=P}
if(o==="stool"){let p=new dt;p.position.copy(rR.clone().applyQuaternion(qR)),m.right.lower.add(p),Dr(p,[0,.02,0],[0,.15,.03],.007,"#bdc9cf"),Mt(p,"Spoon",[0,.16,.03],[.023,.009,.032],"#bdc9cf")}
return l.userData={name:cfg.name||cfg.id,head:d,body:f,eyes:g,limbs:m,pose:o,baseY:0,glb:!0},l}
function __gtCharLoad(id,url){if(__pgLocked)return Promise.resolve(!1);return(url instanceof ArrayBuffer?Promise.resolve(url):fetch(url).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.arrayBuffer()})).then(b=>{let c=self.createImageBitmap,p;try{self.createImageBitmap=void 0;p=new mc().parseAsync(b,"")}finally{self.createImageBitmap=c}return p}).then(g=>{
let n={};g.scene.traverse(o=>{o.name&&(n[o.name]=1)});for(let k of["Body","Head","Eye_L","Eye_R","Arm_L_Upper","Arm_L_Lower","Hand_L","Arm_R_Upper","Arm_R_Lower","Hand_R","Leg_L_Upper","Leg_L_Lower","Shoe_L","Leg_R_Upper","Leg_R_Lower","Shoe_R"])if(!n[k])throw new Error(id+" GLB is missing "+k);
if(__pgLocked)return!1;__gtGLB[id]=g.scene;try{__gtCharBuild({id,name:id})}catch(e){delete __gtGLB[id];throw e}return!0})}
function __gtPaolaLoad(u){return __gtCharLoad("paola",u)}
function Hf({name:s="Teammate",skin:e="#dfae8b",shirt:t="#6a9bc0",hair:n="#443027",trousers:i="#264c6b",style:r="short",pose:o="stand",paola:a=!1}={}){{let _c=arguments[0];if(_c&&_c.id&&__gtGLB[_c.id])try{return __gtCharBuild(_c)}catch(e){console.warn(_c.id+" GLB build failed, using procedural",e)}}let l=new dt;l.name=s;let c=o!=="stand"&&o!=="arcade",u=o==="floor",h=u?.27:o==="stool"?.91:c?.7:.68,f=new dt;f.position.y=h,l.add(f),Mt(f,"Rounded torso",[0,.22,0],[.235,.29,.17],t),Mt(f,"Hips",[0,-.015,0],[.23,.12,.16],i),Mt(f,"Neck",[0,.49,0],[.085,.1,.08],e);let d=new dt;d.position.set(0,.69,0),f.add(d),Mt(d,"Hair silhouette",[0,.04,-.055],[.335,.36,.29],n),Mt(d,"Face",[0,-.015,.092],[.286,.303,.235],e);let g=[];for(let p of[-1,1]){let S=Mt(d,"Dot eye",[p*.108,.005,.316],[.019,.028,.012],"#282c31");g.push(S),Mt(d,"Rosy cheek",[p*.17,-.076,.286],[.039,.019,.006],"#d98f7e"),Mt(d,"Ear",[p*.281,-.015,.045],[.045,.07,.048],e);let x=Mt(d,"Eyebrow",[p*.105,.077,.302],[.037,.01,.008],n);x.rotation.z=p*-.08}Mt(d,"Little nose",[0,-.055,.331],[.025,.026,.027],e);let _=new et(new Cn(.045,.005,5,16,Math.PI*.72),ns("#9b6258"));if(_.rotation.z=Math.PI*1.14,_.position.set(0,-.109,.312),d.add(_),r==="wavy"||a){for(let S of[-1,1])for(let x=0;x<6;x++){let y=Mt(d,"Wavy chestnut hair",[S*(.29+Math.sin(x*1.9)*.014),.13-x*.096,-.015+x%2*.028],[.085,.112,.105],n);y.rotation.z=S*.15}let p=Mt(d,"Side parted fringe",[-.09,.225,.12],[.245,.115,.17],n);p.rotation.z=.27,Mt(d,"Side part",[.21,.185,.12],[.103,.17,.13],n)}else if(r==="bob"){for(let p of[-1,1])Mt(d,"Bob side",[p*.28,-.04,-.015],[.08,.29,.16],n);Mt(d,"Swept fringe",[-.06,.22,.14],[.27,.1,.17],n)}else if(r==="curly")for(let p=0;p<12;p++){let S=p/12*Math.PI*2;Mt(d,"Soft curls",[Math.cos(S)*.25,.22+Math.sin(S)*.1,.015+Math.sin(S*2)*.13],[.1,.105,.1],n)}else Mt(d,"Hair sweep",[-.055,.245,.11],[.28,.095,.18],n);if(a){for(let S of[-1,1])Mt(d,"Gold stud",[S*.3,-.045,.087],[.022,.022,.014],"#d9b462");let p=new et(new Cn(.095,.017,7,18,Math.PI),ns("#58adb5"));p.rotation.z=Math.PI,p.position.set(0,.368,.164),f.add(p)}let m={};for(let[p,S]of[["left",-1],["right",1]]){let x=[S*.225,h+.37,0],y=[S*.33,h+.12,.12],C=[S*.29,h-.04,.16];c&&(y=[S*.34,h+.13,.13],C=[S*.21,h+.11,.37]),(o==="work"||o==="arcade")&&(y=[S*.31,h+.14,.2],C=[S*.2,h+.28,.46]),o==="arcade"&&(y=[S*.31,h+.31,.2],C=[S*.2,h+.49,.46]),o==="stool"&&(y=[S*.31,h+.2,.12],C=[S*.19,h+.35,.34]),u&&p==="right"&&(y=[.43,h+.14,.05],C=[.65,h+.29,.02]);let E=Dr(l,x,y,.079,t),I=Dr(E,[...new A(...y).sub(new A(...x)).toArray()],[...new A(...C).sub(new A(...x)).toArray()],.055,e),L=Mt(I,"Hand",new A(...C).sub(new A(...y)).toArray(),[.065,.067,.06],e);m[p]={upper:E,lower:I,hand:L};let v=u?[S*.34,.2,.26]:c?[S*.15,h-.16,.37]:[S*.12,.35,.015],M=u?[S*-.17,.09,.36]:c?[S*.15,o==="stool"?.36:.09,.46]:[S*.12,.085,.035],P=Dr(l,[S*.12,h-.04,0],v,.087,i),F=Dr(P,new A(...v).sub(new A(S*.12,h-.04,0)).toArray(),new A(...M).sub(new A(S*.12,h-.04,0)).toArray(),.078,i);dx(F,"Sneaker",[M[0]-v[0],M[1]-v[1]-.015,M[2]-v[2]+.055],[.17,.13,.27],"#e5eaf0",.055),m[p].leg=P}if(o==="stool"){let p=new dt;p.position.copy(m.right.hand.position),m.right.lower.add(p),Dr(p,[0,.02,0],[0,.15,.03],.007,"#bdc9cf"),Mt(p,"Spoon",[0,.16,.03],[.023,.009,.032],"#bdc9cf")}return l.userData={name:s,head:d,body:f,eyes:g,limbs:m,pose:o,baseY:0},l}function fx(){let s=new dt;s.name="Office golden retriever";let e="#ce9a50",t="#e9c484";Mt(s,"Fluffy body",[0,.22,0],[.42,.2,.21],e),Mt(s,"Chest",[-.27,.26,.01],[.19,.23,.22],t);let n=new dt;n.position.set(-.36,.43,.01),s.add(n),Mt(n,"Golden head",[0,0,0],[.19,.18,.17],t),Mt(n,"Muzzle",[-.12,-.055,.055],[.15,.085,.11],t),Mt(n,"Nose",[-.24,-.028,.055],[.043,.031,.043],"#343330");for(let r of[-1,1])Mt(n,"Floppy ear",[.035,-.025,r*.16],[.095,.16,.06],e),Mt(n,"Dog eye",[-.09,.033,r*.124],[.021,.023,.016],"#2c2b2b"),Mt(s,"Paw",[-.45,.075,r*.15],[.22,.07,.075],t);let i=Dr(s,[.32,.22,0],[.68,.25,-.14],.08,e);return s.userData={head:n,tail:i},s}function px(){let s=new dt;s.name="Cat in the middle of the blue sofa",Mt(s,"Curled cat",[0,.13,0],[.29,.15,.19],"#ddd9cb");let e=new dt;e.position.set(-.2,.2,.08),s.add(e),Mt(e,"Cat head",[0,0,0],[.13,.12,.115],"#ede8da");for(let n of[-1,1]){let i=new et(new vo(.057,.13,3),ns("#c4b9a7"));i.position.set(n*.08,.11,-.01),e.add(i),Mt(e,"Sleeping eye",[n*.05,.005,.105],[.025,.005,.008],"#494340")}Mt(e,"Cat nose",[0,-.025,.119],[.013,.01,.01],"#bc8a80");let t=new et(new Cn(.21,.045,8,24,Math.PI*1.5),ns("#a69b88"));return t.rotation.x=Math.PI/2,t.position.set(.025,.13,0),s.add(t),s}function Vf({room:s,requestRender:e,camera:t}){let n=new dt;n.name="GT gamified team \u2014 original procedural characters",s.add(n);let i=[],r=[{id:"paola",name:"Paola",role:"Senior Administrative Manager",paola:!0,skin:"#e3b493",shirt:"#1b2835",hair:"#67422f",style:"wavy",pos:[-3.5,0,2.6],yaw:.35},{id:"teddy",name:"Teddy",role:"CTO",shirt:"#3a5368",hair:"#45342c",style:"curly",pose:"work",pos:[3.25,0,4.5],yaw:Math.PI},{id:"maroun",name:"Maroun",role:"Partner, Growth & Strategy",shirt:"#c69a72",hair:"#4c342a",pose:"talk",pos:[2.62,0,-2.94],yaw:.3},{id:"khaled",name:"Khaled",role:"Principal Engineer",shirt:"#568879",hair:"#493a2c",pose:"arcade",pos:[-.05,0,-3.4],yaw:Math.PI-.12},{id:"joey",name:"Joey",role:"CEO",shirt:"#597b9e",hair:"#3e3028",pose:"stool",pos:[-4.61,0,-.38],yaw:Math.PI},{id:"carla",name:"Carla",role:"Staff UX/UI Designer",shirt:"#7e9fbd",hair:"#795136",style:"wavy",pose:"floor",pos:[.05,.025,-.05],yaw:.05}];for(let N of r){let G=Hf(N);G.position.set(...N.pos),G.rotation.y=N.yaw,G.userData.id=N.id,G.userData.config=N,G.traverse(J=>{J.isMesh&&(J.userData.actorId=N.id)}),n.add(G),i.push(G)}let o=i[0],a=o,l=o,c=new et(new Cn(.48,.025,7,48),new Gt({color:"#f17a50"}));c.rotation.x=Math.PI/2,c.position.y=.027,c.userData.keepOnPose=!0,c.visible=!1;let u=c.clone();u.material=new Gt({color:"#a7d0f0"}),u.scale.setScalar(.8),u.visible=!1,a.add(u);let h=(N,G,J,q)=>{let se=new et(new Lo(N,G,64),new Gt({color:J,transparent:!0,opacity:q,depthWrite:!1,toneMapped:!1}));return se.rotation.x=-Math.PI/2,se.position.y=.03,se.renderOrder=3,n.add(se),se.visible=!1,se},f=h(.5,.535,"#f25228",.95),d=h(.5,.52,"#f5885b",.6),g=h(0,.5,"#f25228",.1),_=h(.46,.48,"#dbebff",.85),m=null,p=null,S=null,x=new Map(i.map(N=>[N.userData.id,N])),y=new A,C=fx();C.position.set(.95,.025,.08),n.add(C),C.traverse(N=>{N.isMesh&&(N.userData.actorId="carla")});let E=px();E.position.set(4.1,.635,-3.1),n.add(E),E.traverse(N=>{N.isMesh&&(N.userData.actorId="maroun")});let I=new et(new Ji(.13,20,12,0,Math.PI*2,0,Math.PI*.5),ns("#e5eaf0"));I.rotation.x=Math.PI,I.position.set(-4.61,1.19,-.95),n.add(I),Mt(n,"Lunch",[-4.61,1.19,-.95],[.105,.035,.105],"#b9aa63");for(let N of[-5.93,-3.29]){let G=I.clone();G.position.x=N,n.add(G),Mt(n,"Lunch",[N,1.19,-.95],[.105,.035,.105],"#b9aa63")}let L=!1,v=!1,M=null,P=!1,__wLoop=!1,__wStop=!1,__wNext=0,F=0,O=matchMedia("(prefers-reduced-motion: reduce)").matches;function B(N,G=!0){for(let J of i){let q=J.userData.poseTransition;if(q){q.start===null&&(q.start=N);let se=Math.min(1,(N-q.start)/.5),_e=se*se*(3-2*se);for(let ce of q.nodes)ce.node.position.lerpVectors(ce.a,ce.b,_e),ce.node.quaternion.slerpQuaternions(ce.qa,ce.qb,_e),ce.node.scale.lerpVectors(ce.sa,ce.sb,_e);se===1&&delete J.userData.poseTransition}}{let J=Math.min(.05,Math.max(0,N-F));F=N;let q=x.get(m),se=p&&p!==m?x.get(p):null;for(let _e of[f,d,g])_e.visible=!!q;if(q){for(let ce of[f,d,g])ce.position.x=q.position.x,ce.position.z=q.position.z;let _e=O?0:N*.55%1;d.scale.setScalar(1+_e*.55),d.material.opacity=.6*(1-_e),f.scale.setScalar(O?1:1+Math.sin(N*2.2)*.012)}_.visible=!!se,se&&(_.position.x=se.position.x,_.position.z=se.position.z);for(let _e of i){let ce=_e.userData,Ge=ce.id===p?1:0;ce.hv=(ce.hv||0)+(Ge-(ce.hv||0))*Math.min(1,J*10);let $e=1+.05*ce.hv;Math.abs(_e.scale.x-$e)>1e-4&&_e.scale.setScalar($e),ce.lk=(ce.lk||0)+((ce.id===p||ce.id===S?1:0)-(ce.lk||0))*Math.min(1,J*5)}}if(!(!G||O)){for(let J of i){if(J.userData.poseTransition)continue;let{body:q,head:se,eyes:_e,limbs:ce,pose:Ge,id:$e}=J.userData,ee=N+$e.length*.7;q.scale.y=1+Math.sin(ee*1.8)*.008,se.rotation.x=Math.sin(ee*.8)*.025,se.rotation.y=Math.sin(ee*.65)*.05;let Ie=ee*.29%1,te=Ie>.955?.12+.88*Math.min(1,Math.abs(Ie-.9775)/.0225):1;for(let $ of _e)$.scale.y=.028*te;if($e==="paola"){se.rotation.y=v?Math.sin(N*.8)*.08:.13,__wStop&&(__wStop=!1,__wLoop=!1,P=!1,M!==null&&(M=N-Math.max(2.2,2.6-(N-M)))),P&&(M=N,P=!1);let $=M===null?9:N-M;$>2.6&&(M!==null&&(__wNext=N+2.4),M=null,__wLoop&&N>=__wNext&&(M=N,$=0));let Ae=$<=2.6&&!(J===l&&L),Ue=!Ae&&(v||J===l&&L),Ce=Ae?Math.max(0,Math.min(1,$/.4,(2.6-$)/.4)):0;Ce=Ce*Ce*(3-2*Ce),ce.right.upper.rotation.z=Ue?v?Math.sin(N*2)*.05:0:Ce*2.32+Math.sin(N*.8)*.03,ce.right.upper.rotation.x=-Ce*.3,ce.right.lower.rotation.z=Ce*(.8+.35*Math.sin(N*10)),ce.right.lower.rotation.x=v?-.15+Math.sin(N*1.3)*.12:0,Ce>0&&(se.rotation.z=Math.sin(N*2)*.04*Ce)}if(J===l||J.userData.taskWalking||J.userData.__wk){let $=J===l?L:!!J.userData.taskWalking,U=J.userData,dt=Math.min(.05,Math.max(0,N-(U.__wt??N))),w=U.__wk=Ge!=="stand"&&!$?0:Math.max(0,Math.min(1,(U.__wk||0)+($?dt:-dt)/.18)),k=Math.sin(N*9),W=w*w*(3-2*w);U.__wt=N;ce.left.leg.rotation.x=k*.25*W,ce.right.leg.rotation.x=-k*.25*W,ce.left.upper.rotation.x=-k*.27*W,ce.right.upper.rotation.x=k*.27*W;if(Ge==="stand"){let by=Math.abs(k)*-.012*W;ce.left.lower.rotation.x=-(.14+.3*Math.max(0,k))*W;w>0&&(ce.right.lower.rotation.x=-(.14+.3*Math.max(0,-k))*W);q.position.y=.68+by,q.rotation.y=k*.07*W,se.rotation.y-=k*.07*W,ce.left.upper.position.y=ce.right.upper.position.y=1.05+by,ce.left.upper.position.z=k*.0157*W,ce.right.upper.position.z=-k*.0157*W}}if(Ge==="work"&&(ce.left.lower.rotation.x=Math.sin(N*8)*.025,ce.right.lower.rotation.x=Math.sin(N*9+.8)*.025,se.rotation.x=.1+Math.sin(N*.7)*.025),Ge==="talk"){let $=$e==="maroun"?1:-1;se.rotation.y=$*.3+Math.sin(ee*.8)*.07,ce.left.lower.rotation.x=-.17+Math.sin(ee*1.3)*.15,ce.right.upper.rotation.z=Math.sin(ee*.9)*.06}Ge==="arcade"&&(ce.right.lower.rotation.x=Math.sin(N*8)*.07,ce.left.lower.rotation.z=Math.sin(N*2.6)*.09,se.rotation.x=.07),Ge==="stool"&&(ce.right.lower.rotation.x=-.35+(.5+.5*Math.sin(N*1.4))*.7,se.rotation.x=Math.sin(N*1.4)*.025),Ge==="floor"&&(ce.right.upper.rotation.z=Math.sin(N*2.3)*.045,ce.right.lower.rotation.y=Math.sin(N*2.3)*.09,se.rotation.y=.25,se.rotation.x=.14);{let $=J.userData.lk||0;if($>.002&&t){y.copy(t.position).sub(J.position);let Ae=Math.atan2(y.x,y.z)-J.rotation.y;Ae=Math.atan2(Math.sin(Ae),Math.cos(Ae)),Ae=Math.max(-1.05,Math.min(1.05,Ae)),se.rotation.y+=(Ae-se.rotation.y)*$,se.rotation.x+=(-.12-se.rotation.x)*$*.8,$e===S&&$e!=="paola"&&(se.rotation.x+=Math.sin(N*2.4)*.045*$,se.rotation.z=Math.sin(N*1.1)*.03*$)}else $e!=="paola"&&(se.rotation.z=0)}}C.userData.tail.rotation.x=Math.sin(N*3.8)*.18,C.userData.head.rotation.z=Math.sin(N*1.2)*.025}}return e(),document.body.dataset.castLoaded=String(i.length+2),{cast:n,actors:i,paola:o,get visitor(){return l},defaultVisitor:a,update:B,setControlled(N){l=N,N.add(u),u.visible=!0},setWalking(N){L=N},setTalking(N){S=N===!0?"paola":N||null,v=S==="paola"},setFocus(N){m=N||null,e&&e()},setHover(N){p=N||null},setPlaying(N){u.visible=!!N},wave(){O||(P=!0,e&&e())},startWave(){O||(__wStop=!1,__wLoop=!0,P=!0,e&&e())},stopWave(){__wStop=!0}}}function Gf(s,e){let n=new Zt(160,160);n.texture.colorSpace=Ct;let i=e.getRenderTarget(),r=e.getClearColor(new qe).clone(),o=e.getClearAlpha(),a={},l=new Pi;l.add(new Ss("#f4f8ff","#6b7a8d",2.6));let c=new si("#ffe3ca",3);c.position.set(-2,3,4),l.add(c);let u=new zn(-.46,.46,.46,-.46,.01,10);u.position.set(0,.015,2),u.lookAt(0,-.025,0);let h=new Uint8Array(160*160*4),f=document.createElement("canvas");f.width=f.height=160;let d=f.getContext("2d");try{e.setClearColor("#000000",0);for(let g of s){let _=g.userData.head.clone(!0);_.position.set(0,0,0),_.rotation.set(0,-.08,0),l.add(_),e.setRenderTarget(n),e.clear(),e.render(l,u),e.readRenderTargetPixels(n,0,0,160,160,h);let m=d.createImageData(160,160);for(let p=0;p<160;p++)m.data.set(h.subarray((159-p)*160*4,(160-p)*160*4),p*160*4);d.putImageData(m,0,0),a[g.userData.id]=f.toDataURL("image/png"),l.remove(_)}}finally{e.setRenderTarget(i),e.setClearColor(r,o),n.dispose(),e.shadowMap.needsUpdate=!0}return a}function dc(s,e,t=!0){if(s.userData.pose===e)return;let n=s.children.filter(h=>h.userData.keepOnPose),i=s.children.filter(h=>!h.userData.keepOnPose),r={...s.userData.config,pose:e},o=Hf(r),a=[...o.children],l=[];function c(h,f){let d={node:f,a:h.position.clone(),b:f.position.clone(),qa:h.quaternion.clone(),qb:f.quaternion.clone(),sa:h.scale.clone(),sb:f.scale.clone()};l.push(d);for(let g=0;g<Math.min(h.children.length,f.children.length);g++)c(h.children[g],f.children[g])}if(t)for(let h=0;h<Math.min(i.length,a.length);h++)c(i[h],a[h]);for(let h of i)s.remove(h),h.traverse(f=>{f.isMesh&&f.geometry.dispose()});for(let h of a)s.add(h);let u=s.userData;if(s.userData={...u,...o.userData,id:u.id,config:r},s.traverse(h=>{h.isMesh&&(h.userData.actorId=u.id)}),t){for(let h of l)h.node.position.copy(h.a),h.node.quaternion.copy(h.qa),h.node.scale.copy(h.sa);s.userData.poseTransition={start:null,nodes:l}}n.length&&s.add(...n)}var Wf=s=>s.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']/g,"").replace(/\b(developper|developpers)\b/g,"developer").replace(/\b(aply|appli)\b/g,"apply").replace(/\b(experiance|experince)\b/g,"experience").replace(/[^a-z0-9]+/g," ").trim(),mx={engineering:"the Full-Stack Software Engineer role",design:"the Product Designer role",intern:"the Software Engineering internship",admin:"the Admin Coordinator role"},Xf={engineering:"your CV, (unofficial) university transcript, code you are proud of and a cover letter",design:"your resume, a link to your portfolio and a short text on who you are and why you\u2019re applying",intern:"your CV, (unofficial) university transcript, code you are proud of and a cover letter",admin:"your resume, (unofficial) university transcript and a cover letter"},gx={roles:"Explore the roles",engineering:"Full-stack engineer role",design:"Product designer role",intern:"Software engineering internship",admin:"Admin coordinator role",requirements:"What would I need to apply?",applySteps:"How do I apply?",workflow:"How does the team work?",quality:"How do you keep code quality high?",designProcess:"How does the design process work?",designLearning:"How do designers grow?",learning:"Is there a learning budget?",culture:"What is everyday life like?",vision:"What does GT value?",story:"How did GT begin?",clients:"How do client partnerships work?",projects:"What would we build?",perks:"What benefits are included?",remote:"Can I work remotely?",pets:"Can I bring my dog?",kitchen:"Is there food at the office?",process:"What happens in an interview?",salary:"How does pay work?",apply:"What if I don\u2019t see my role?",office:"What does the office look like?",contact:"Speak to the real team",mrWhat:"What does gtlogic do?",mrWho:"Who do you work with?",mrHow:"How do you work with clients?",mrBuild:"What could I be working on?",mrAI:"Where does AI fit?",mrVenture:"What is the Venture Studio?",mrProof:"Show me some goodness",mrStart:"How does a partnership start?",khWork:"What would I work on as an engineer?",khAgents:"Can I use coding agents?",khAI:"Will AI write all the code?",khExpect:"What do you expect from a new developer?",khReady:"How do I know my code is ready?",khCode:"What does good code look like here?",khReview:"What about code review?",khKnow:"Do I need to know everything?",khBesides:"What matters besides code?",khLibrary:"How do you pick a library?",khDisagree:"What if I disagree?",khGrow:"How will I grow?",khPaola:"Who do I ask about leave or the office?",ca1:"What do you do at GT?",ca2:"What\u2019s your favorite part of designing?",ca3:"What\u2019s your superpower?",ca4:"What do you do outside of work?",ca5:"What would I work on as a designer?",ca6:"What does a normal day look like?",ca7:"Will I be working alone?",ca8:"Is it only UI work?",ca9:"What happens in my first weeks?",ca10:"Where do you start?",ca11:"How do you design something really complex?",ca12:"Usability or beauty?",ca13:"Do you follow design trends?",ca14:"Do you use design systems?",ca15:"How do you choose between ideas?",ca16:"How do you work with engineers?",ca17:"Do you test your designs?",ca18:"How do you think about accessibility?",ca19:"How does feedback work?",ca20:"Who reviews my work?",ca21:"What if I don\u2019t agree with the feedback?",ca22:"What if my idea doesn\u2019t work out?",ca23:"What if I get stuck?",ca24:"What if a client disagrees with a design?",ca25:"Do you ever look back at how you work?",ca26:"Will AI replace designers?",ca27:"Do designers here use AI?",ca28:"Do I need to know how to code?",ca29:"Which tools do you use?",ca30:"How do you learn from each other?",ca31:"Will I have goals?",ca32:"Do I need to be good at everything?",ca33:"Is there room to experiment?",ca34:"What do you look for in a designer?",ca35:"What should I show from my portfolio?",ca36:"What\u2019s a design interview like?",ca37:"Is that your dog?",ca38:"Can you tell me about your clients?",pg1:"What currency do you pay in?",pg2:"Do you go on workations?",pg3:"What are your office events like?",pg4:"What\u2019s office life really like?",pg5:"Where are you based?",pg6:"Do I need to speak Arabic?",pg7:"Who do you usually hire?",pg8:"Is health insurance included?",pg9:"Do you support parents?",pg10:"Can you help me save for the future?",pg11:"What else comes with the job?",td1:"How does a feature get built?",td2:"How do you use AI agents?",td3:"How do you check code written by AI?",td4:"What makes AI agents work well?",td5:"What does AI do inside a product?",td6:"Have you built your own agents?",td7:"How do you keep an agent from sharing too much?",td8:"How do you know a platform is aging?",td9:"Would you rewrite an old system from scratch?",td10:"How do you handle security?",jy1:"How did gtlogic start?",jy2:"How did Maroun join you?",jy3:"What is gtlogic today?",jy4:"What\u2019s the atmosphere like?",jy5:"What do you value?",jy6:"Why do you write code for fun?",jy7:"What if I make a mistake?",jy8:"What does \u201cgoodness works\u201d mean?",jy9:"Are the founders still hands-on?",jy10:"Do you work with teams abroad?",jy11:"Why do your partnerships last so long?",mx1:"What happens in a first call?",mx2:"What if a client doesn\u2019t know where to start?",mx3:"What if the deadline is impossible?",mx4:"Do you build products of your own?",mx5:"What do clients say about you?","go:teddy":"Talk to Teddy","go:joey":"Talk to Joey","go:khaled":"Talk to Khaled","go:paola":"Talk to Paola","go:maroun":"Talk to Maroun","go:carla":"Talk to Carla"},_x={ca1:["ca2", "ca3", "ca4"],ca2:["ca3", "ca4", "ca37"],ca3:["ca4", "ca37", "ca1"],ca4:["ca37", "ca1", "ca2"],ca5:["ca6", "ca7", "ca8"],ca6:["ca7", "ca8", "ca9"],ca7:["ca8", "ca9", "ca5"],ca8:["ca9", "ca5", "ca6"],ca9:["ca5", "ca6", "ca7"],ca10:["ca11", "ca12", "ca13"],ca11:["ca12", "ca13", "ca14"],ca12:["ca13", "ca14", "ca15"],ca13:["ca14", "ca15", "ca16"],ca14:["ca15", "ca16", "ca17"],ca15:["ca16", "ca17", "ca18"],ca16:["ca17", "ca18", "ca10"],ca17:["ca18", "ca10", "ca11"],ca18:["ca10", "ca11", "ca12"],ca19:["ca20", "ca21", "ca22"],ca20:["ca21", "ca22", "ca23"],ca21:["ca22", "ca23", "ca24"],ca22:["ca23", "ca24", "ca25"],ca23:["ca24", "ca25", "ca19"],ca24:["ca25", "ca19", "ca20"],ca25:["ca19", "ca20", "ca21"],ca26:["ca27", "ca28", "ca29"],ca27:["ca28", "ca29", "ca26"],ca28:["ca29", "ca26", "ca27"],ca29:["ca26", "ca27", "ca28"],ca30:["ca31", "ca32", "ca33"],ca31:["ca32", "ca33", "ca30"],ca32:["ca33", "ca30", "ca31"],ca33:["ca30", "ca31", "ca32"],ca34:["ca35", "ca36", "ca38"],ca35:["ca36", "ca38", "ca34"],ca36:["ca38", "ca34", "ca35"],ca37:["ca1", "ca2", "ca3"],ca38:["go:maroun", "ca24", "ca5"],pg1:["salary", "pg11", "pg10"],pg2:["pg3", "pg4", "office"],pg3:["pg4", "pg2", "office"],pg4:["office", "pg2", "pets"],pg5:["remote", "office", "pg6"],pg6:["requirements", "applySteps", "pg5"],pg7:["requirements", "roles", "apply"],pg8:["pg9", "pg10"],pg9:["pg10", "pg8"],pg10:["salary", "pg8", "pg9"],pg11:["perks", "pg10", "remote"],td1:[],td2:["td3", "td4", "td5"],td3:["td4", "td5", "td2"],td4:["td5", "td2", "td3"],td5:["td2", "td3", "td4"],td6:["td7"],td7:["td6"],td8:["td9"],td9:["td8"],td10:[],jy1:["jy2", "jy3"],jy2:["jy3", "jy1"],jy3:["jy1", "jy2"],jy4:[],jy5:["jy6", "jy7", "jy8"],jy6:["jy7", "jy8", "jy5"],jy7:["jy8", "jy5", "jy6"],jy8:["jy5", "jy6", "jy7"],jy9:["jy10", "jy11"],jy10:["jy11", "jy9"],jy11:["jy9", "jy10"],mx1:["mx2", "mx3", "mx4"],mx2:["mx3", "mx4", "mx5"],mx3:["mx4", "mx5", "mx1"],mx4:["mx5", "mx1", "mx2"],mx5:["mx1", "mx2", "mx3"],khPay:["go:paola","khGrow","khWork"],apply:["applySteps","pg7","roles"],khWork:["khAgents", "khExpect", "khCode"],khAgents:["khAI", "khReady", "khCode"],khAI:["khReady", "khReview", "khLibrary"],khExpect:["khKnow", "khGrow", "khBesides"],khReady:["khReview", "khCode", "khAI"],khCode:["khReview", "khLibrary", "khReady"],khReview:["khDisagree", "khCode", "khKnow"],khKnow:["khGrow", "khExpect", "khDisagree"],khBesides:["khDisagree", "khGrow", "khWork"],khLibrary:["khCode", "khDisagree", "khAgents"],khDisagree:["khBesides", "khKnow", "khGrow"],khGrow:["khBesides", "khWork", "khExpect"],khPaola:["go:paola", "khWork", "khAgents"],khClients:["go:maroun", "khWork", "khAgents"],khDesign:["go:carla", "khWork", "khCode"],khCompany:["go:maroun", "khWork", "khAgents"],khStuck:["khGrow", "khExpect", "khDisagree"],mrWhat:["mrWho", "mrHow", "mrBuild"],mrWho:["mrHow", "mrProof", "mrBuild"],mrHow:["mrBuild", "mrVenture", "mrStart"],mrBuild:["mrAI", "mrProof", "mrStart"],mrAI:["go:teddy", "mrVenture", "mrProof"],mrVenture:["mrProof", "mrStart", "mrWho"],mrProof:["mrStart", "mrWho", "mrVenture"],mrStart:["mrWhat", "mrWho", "mrBuild"],roles:["engineering","design","intern","admin"],admin:["requirements","applySteps","culture"],engineering:["requirements","workflow"],design:["requirements","designProcess","designLearning"],intern:["requirements","learning","applySteps"],requirements:["applySteps","learning","remote"],applySteps:["process","requirements","contact"],workflow:["quality","khReview","engineering"],quality:["workflow","learning","projects"],designProcess:["designLearning","design","clients"],designLearning:["designProcess","design","applySteps"],learning:["intern","requirements","perks"],culture:["office","vision","perks"],clients:["projects","designProcess","workflow"],projects:["clients","engineering","design"],perks:["pg8","learning","pg9"],remote:["roles","applySteps","perks"],pets:["kitchen","culture","perks"],kitchen:["pets","culture","perks"],process:["requirements","applySteps","pg7"],salary:["pg1","perks","pg10"]},yx={roles:["role","job","hiring","position","opening","vacancy","career","opportunity","recruit","hire"],engineering:["engineer","developer","programmer","coding","software","fullstack","backend","frontend","programming"],design:["design","designer","ux","ui","figma","interface"],intern:["intern","internship","student","graduate","trainee","junior","university"],admin:["admin","administrative","administration","coordinator","secretary","receptionist"],perks:["benefit","perk","insurance","health","wellbeing","bonus","family","advantage"],salary:["salary","pay","compensation","wage","money","earn","package"],remote:["remote","hybrid","location","beirut","flexible","hours","balance","overtime","commute","schedule"],applySteps:["apply","application","cv","resume","submit","join"],process:["interview","process","selection","assessment","recruitment"],culture:["culture","environment","atmosphere","colleague","vibe","life","people"],learning:["learn","growth","grow","mentor","training","course","develop"],stack:["stack","technology","tech","framework","language","typescript","react","node","aws","database","tool"],quality:["quality","review","testing","test","maintainable","standard"],vision:["vision","value","mission","belief","principle","purpose"],story:["story","founder","history","origin","founded"],clients:["client","partner","consulting","service","business","industry","company"],projects:["project","product","portfolio","case","showcase"],pets:["dog","cat","pet","animal","lucy","puppy"],kitchen:["coffee","food","kitchen","lunch","breakfast","snack","drink"],team:["team","member","colleague","headcount","employee","staff","coworker"]},xx=new Set("a an the is are was be to of in on at for and or but do does did i me my you your we our us it its this that there here what how can could would should will with about any some have has tell know like want please".split(" ")),qf=s=>s.length>4?s.replace(/ies$/,"y").replace(/(ing|ers|er|ed|es|s)$/,""):s,vx=(s,e)=>{if(Math.abs(s.length-e.length)>2)return 9;let t=[...Array(e.length+1).keys()];for(let n=1;n<=s.length;n++){let i=t[0];t[0]=n;for(let r=1;r<=e.length;r++){let o=t[r];t[r]=Math.min(t[r]+1,t[r-1]+1,i+(s[n-1]===e[r-1]?0:1)),i=o}}return t[e.length]},Mx=Object.fromEntries(Object.entries(yx).map(([s,e])=>[s,e.map(qf)]));function bx(s){let e=s.split(/[^a-z0-9]+/).filter(i=>i.length>1&&!xx.has(i)),t=null,n=0;for(let[i,r]of Object.entries(Mx)){let o=0;for(let a of e){let l=qf(a),c=0;for(let u of r){if(l===u){c=2;break}a.length>=5&&u.length>=4&&vx(l,u)<=(a.length>=7?2:1)&&(c=Math.max(c,1))}o+=c}o>n&&(n=o,t=i)}return n>=1?t:null}var __qa=[["ca1", "carla", "What do you do at GT?", "^(so )?what do you do( here| at gt| at gtlogic)?$|your (job|role|position)|what is your job", 0], ["ca2", "carla", "What\u2019s your favorite part of designing?", "favou?rite (part|thing)|love (most|about design)|enjoy most", 0], ["ca3", "carla", "What\u2019s your superpower?", "super ?power|good at$|your strengths?", 0], ["ca4", "carla", "What do you do outside of work?", "outside( of)? work|hobb(y|ies)|free time|for fun|weekends?|rugby|video games", 0], ["ca5", "carla", "What would I work on as a designer?", "(what|which) .*(would|could|will|can|might) i .*(work|design|do)\\b|work on|working on|what (kind|type)s? of (projects?|products?|work)|branding", 0], ["ca6", "carla", "What does a normal day look like?", "(normal|typical|average|usual|regular) (day|week)|day to day|daily|day in the life|stand ?ups?|\\ba day\\b", 0], ["ca7", "carla", "Will I be working alone?", "\\balone\\b|by myself|on my own|pair(ing)?( up)? with|teamwork|collaborat\\w*", 0], ["ca8", "carla", "Is it only UI work?", "only (ui|screens|visual)|just (ui|screens|visual)|ui (work|or ux)|wireframes?|prototyp\\w*", 0], ["ca9", "carla", "What happens in my first weeks?", "first (few )?(week|day|month)s?|onboarding|buddy|settle in|when i (start|join)", 0], ["ca10", "carla", "Where do you start?", "where do you (start|begin)|how do you (start|begin)|design process|process|first step|your approach|from scratch", 0], ["ca11", "carla", "How do you design something really complex?", "complex\\w*|complicated|hard problems?|difficult|big (project|product)s?", 0], ["ca12", "carla", "Usability or beauty?", "\\b(usability|beaut\\w*|pretty|look good|looks or|aesthetics?|hierarchy|visual design)\\b", 0], ["ca13", "carla", "Do you follow design trends?", "\\btrend\\w*", 0], ["ca14", "carla", "Do you use design systems?", "design systems?|component librar\\w*|\\bcomponents?\\b|tokens", 0], ["ca15", "carla", "How do you choose between ideas?", "(choose|pick|decide|choosing) .*(ideas?|options?|designs?|directions?)|who decides|decisions?", 0], ["ca16", "carla", "How do you work with engineers?", "(engineers?|developers?|devs?|engineering).*(work|collaborat|hand|relationship|get along)|(work|collaborat\\w*|hand\\w*) .*(engineers?|developers?|devs?)|hand ?off|hand ?over", 0], ["ca17", "carla", "Do you test your designs?", "\\b(user )?test(s|ing|ed)?\\b|user research|\\bresearch\\b|interview users|real users", 0], ["ca18", "carla", "How do you think about accessibility?", "accessib\\w*|a11y|contrast|screen readers?|disabilit\\w*", 0], ["ca19", "carla", "How does feedback work?", "^(?!.*(agree|disagree|client)).*\\b(feedback|critiques?|crits?)\\b", 0], ["ca20", "carla", "Who reviews my work?", "reviews?\\b|reviewed|approves?|sign off|check my work|quality", 0], ["ca21", "carla", "What if I don\u2019t agree with the feedback?", "^(?!.*client).*(dont agree|disagree\\w*|push back|argue|speak up)", 0], ["ca22", "carla", "What if my idea doesn\u2019t work out?", "idea .*(work|fail|reject|bad)|rejected|\\bfail(s|ed|ure)?\\b|bad idea|mistakes?", 0], ["ca23", "carla", "What if I get stuck?", "\\bstuck\\b|\\bblocked\\b|(need|ask for|get) help|who helps", 0], ["ca24", "carla", "What if a client disagrees with a design?", "clients? .*(disagree\\w*|dont like|doesnt like|hates?|rejects?|unhappy|not like|say no|says no)|difficult clients?", 0], ["ca25", "carla", "Do you ever look back at how you work?", "look back|retros?\\b|retrospectives?|every quarter|improve how you", 0], ["ca26", "carla", "Will AI replace designers?", "\\b(ai|robots?|machines?)\\b.*\\b(replac\\w*|take (over|my|our)|kill|end|threat)|replac\\w* .*\\b(ai|designers?)\\b|\\breplace (us|me|you)\\b", 0], ["ca27", "carla", "Do designers here use AI?", "^(?!.*\\b(are you|is this|am i)\\b).*\\b(ai|artificial intelligence|agents?|chatgpt|midjourney|llms?)\\b", 0], ["ca28", "carla", "Do I need to know how to code?", "(how to|can i|should i|do i|do you|need to|designers?) .*\\bcod(e|ing)\\b|html|css", 0], ["ca29", "carla", "Which tools do you use?", "\\btools?\\b|\\bfigma\\b|\\bwebflow\\b|\\bclaude\\b|\\bsketch\\b|adobe|software do you use|technologies", 0], ["ca30", "carla", "How do you learn from each other?", "^(?!.*budget).*(\\blearn\\w*|\\btraining\\b|\\bmentor\\w*|\\bgrow\\w*|share and learn|courses?|get better)", 0], ["ca31", "carla", "Will I have goals?", "\\bgoals?\\b|objectives?|\\bokrs?\\b|progress|where i stand|check ins?", 0], ["ca32", "carla", "Do I need to be good at everything?", "good at everything|know everything|all ?rounder|unicorn|generalist|specialist|not good at|weakness\\w*|junior", 0], ["ca33", "carla", "Is there room to experiment?", "experiment\\w*|design challenges?|freedom|creativ\\w*|room to|try new", 0], ["ca34", "carla", "What do you look for in a designer?", "look(ing)? for in|(ideal|good|great|perfect|right) (designer|candidate)|kind of (designer|person|people)|what makes a|stand out|impress you", 0], ["ca35", "carla", "What should I show from my portfolio?", "portfolio|case stud(y|ies)|what should i (show|present)|my work samples?|behance|dribbble", 0], ["ca36", "carla", "What\u2019s a design interview like?", "\\binterviews?\\b|hiring process|test task|assessment", 0], ["ca37", "carla", "Is that your dog?", "\\b(dogs?|lucy|pupp(y|ies)|pets?|cats?)\\b", 0], ["ca38", "carla", "Can you tell me about your clients?", "\\bclients?\\b|customers?|vimly|levelten|magmutual|munhealth", 0], ["pg1", "paola", "What currency do you pay in?", "currenc(y|ies)|\\busd\\b|dollars?|\\blbp\\b|lebanese (pound|lira)|\\blira\\b|fresh money|\\beuros?\\b", 1], ["pg2", "paola", "Do you go on workations?", "work ?ations?|retreats?|\\btrips?\\b|travel( together)?|off ?sites?|getaways?|\\bbeach\\b", 1], ["pg3", "paola", "What are your office events like?", "\\bevents?\\b|part(y|ies)\\b|celebrat\\w*|birthdays?|christmas|team ?building|happy hours?|dinners?|gatherings?|social (activities|life)|activities", 1], ["pg4", "paola", "What\u2019s office life really like?", "office life|life (at|in) (the office|gt|gtlogic|work)|everyday life|(typical|normal|average) day|day to day|instagram|\\binsta\\b|social media|photos of the team|see the team|\\bculture\\b|atmosphere|\\bvibes?\\b|what (is|s) it like", 0], ["pg5", "paola", "Where are you based?", "where (are|is) (you|the office|your office|gt|gtlogic|the team)( guys)? ?(based|located|from)?$|which (city|country)|address|\\blocated\\b|\\blocation\\b|\\bbeirut\\b|\\blebanon\\b", 0], ["pg6", "paola", "Do I need to speak Arabic?", "\\barabic\\b|speak english|\\blanguages?\\b.*(speak|spoken|need|office)|which languages?", 0], ["pg7", "paola", "Who do you usually hire?", "who do you (usually )?(hire|look for)|(kind|type|sort) of (people|person|candidates?)|what do you look for|right fit|good fit|ideal candidate|stand out", 0], ["pg8", "paola", "Is health insurance included?", "health|insurance|medical|\\bnssf\\b|social security|\\bgym\\b|fitness|wellbeing|wellness|mental", 0], ["pg9", "paola", "Do you support parents?", "parents?\\b|parental|matern\\w*|patern\\w*|\\bkids?\\b|children|\\bbab(y|ies)\\b|\\bfamily\\b", 0], ["pg10", "paola", "Can you help me save for the future?", "\\bsav(e|ing|ings)\\b|invest(ment|ing)?( plan)?|pension|retire\\w*|end of service", 0], ["pg11", "paola", "What else comes with the job?", "\\bbonus(es)?\\b|laptop|transport\\w*|equipment|macbook|commut\\w*|parking|extras?", 0], ["td1", "teddy", "How does a feature get built?", "feature|how do you (build|ship|deliver|release)|\\brelease\\b|deploy\\w*|\\bship(ping)?\\b|development process", 0], ["td2", "teddy", "How do you use AI agents?", "how .*\\b(ai|agents?)\\b|do (you|engineers|developers|your engineers) (guys )?use (ai|agents?|copilot|cursor|claude|chatgpt)|agentic|ai squad", 0], ["td3", "teddy", "How do you check code written by AI?", "(check|trust|verify|review|test|safe) .*\\b(ai|agents?)\\b|\\b(ai|agents?)\\b.*(check|trust|mistakes?|wrong|bugs?|reliable|quality)|(linting|static analysis|automated checks?)|who approves", 0], ["td4", "teddy", "What makes AI agents work well?", "\\b(ai|agents?)\\b.*(work well|better|good at|best|tips?|advice)|\\bprompts?\\b|prompting|vague", 0], ["td5", "teddy", "What does AI do inside a product?", "\\bai\\b.*(product|feature|client|inside|customers?)|(product|feature)s?.*\\bai\\b|\\bai\\b.*\\bdo\\b", 0], ["td6", "teddy", "Have you built your own agents?", "\\bwire\\b|(your )?own (agents?|ai|tools?)|built? .*agents?|internal (tools?|agents?)|\\beve\\b|vercel", 0], ["td7", "teddy", "How do you keep an agent from sharing too much?", "privacy|private (data|meetings?|channels?)|permissions?|access (control|rules)|confidential\\w*|shar(e|ing) too much|leaks?|who sees", 0], ["td8", "teddy", "How do you know a platform is aging?", "\\bag(e)?ing\\b|old (platforms?|systems?|software|code)|legacy|tech(nical)? debt|seven signs|outdated|slow(ing)? down", 0], ["td9", "teddy", "Would you rewrite an old system from scratch?", "rewrit\\w*|from scratch|re ?build|start over|moderni[sz]\\w*|migrat\\w*", 0], ["td10", "teddy", "How do you handle security?", "\\bsecur\\w*|hipaa|\\bsoc ?2?\\b|complian\\w*|hack\\w*|data protection", 0], ["jy1", "joey", "How did gtlogic start?", "(how|when|where|why) .*(start\\w*|beg(a|i)n|found\\w*|creat\\w*|come up|idea)|\\bstory\\b|\\bfound(ed|er|ers|ing)\\b|histor\\w*|coffee shop|\\bbegan\\b|brothers?|\\bteddy\\b|laptops?", 0], ["jy2", "joey", "How did Maroun join you?", "\\bmaroun\\b|third (founder|partner)|childhood|\\bmerger\\b|friends?\\b", 0], ["jy3", "joey", "What is gtlogic today?", "\\btoday\\b|what (is|does|do) (gt|gtlogic|the company|you guys|this company)|about (gt|gtlogic|the company)|kind of (company|firm|business)|what do you guys do", 0], ["jy4", "joey", "What\u2019s the atmosphere like?", "atmosphere|\\bvibes?\\b|\\bculture\\b|what .*like (working|to work)|(like|fun) (to work|working|here)|serious|environment|office life", 0], ["jy5", "joey", "What do you value?", "\\bvalues?\\b|believe|principles?|\\bmission\\b|\\bvision\\b|stand for|matters? (most )?to you", 0], ["jy6", "joey", "Why do you write code for fun?", "for fun|passion\\w*|love (your|the|this) (job|work)|motivat\\w*|excite[sd]?|why do you (do|love)|just another job", 0], ["jy7", "joey", "What if I make a mistake?", "mistakes?|mess(ed)? up|\\bfail\\w*|\\bwrong\\b|break something|\\bfired\\b", 0], ["jy8", "joey", "What does \u201cgoodness works\u201d mean?", "goodness|\\bkind(ness)?\\b|ethic\\w*|discriminat\\w*|harass\\w*|respect\\w*|equal\\w*|divers\\w*|inclusi\\w*|\\bwomen\\b|toxic", 0], ["jy9", "joey", "Are the founders still hands-on?", "hands ?on|still (code|work|involved)|founders .*(work|involved|close|do)|(do|will) i (meet|work with|see) (you|the founders)|involved|close to the work", 0], ["jy10", "joey", "Do you work with teams abroad?", "abroad|international\\w*|countr(y|ies)|time ?zones?|\\beurope\\b|\\busa?\\b|america|middle east|overseas|global\\w*", 0], ["jy11", "joey", "Why do your partnerships last so long?", "(partner\\w*|clients?|relationships?|people) .*(long|last|stay)|long ?term|\\bloyal\\w*|how long do (people|clients)", 0], ["mx1", "maroun", "What happens in a first call?", "first (call|meeting|conversation)|intro call|\\bcall\\b|how (fast|quickly|soon) do you (reply|respond|answer)|response time", 0], ["mx2", "maroun", "What if a client doesn\u2019t know where to start?", "discovery|where to start|not sure|dont know (where|what)|feasib\\w*|unsure", 0], ["mx3", "maroun", "What if the deadline is impossible?", "deadlines?|impossible|urgent|\\bfast\\b|\\brush\\b|in a hurry|quickly", 0], ["mx4", "maroun", "Do you build products of your own?", "(your|products? of your) own|own products?|munhealth|jellyfish|kalndr|co ?own|spin ?offs?|spun|incubat\\w*", 0], ["mx5", "maroun", "What do clients say about you?", "clients? (say|think)|partners? (say|think)|testimonials?|references?|\\breviews?\\b|reputation|say about (you|gt|gtlogic)|mercado", 0], ["process", "paola", "What happens in an interview?", "\\binterviews?\\b", 0], ["ca17", "carla", "How do you do user research?", "user (research|tests?|testing)|usability", 1]].map(x=>({i:x[0],w:x[1],n:Wf(x[2]),k:new RegExp(x[3]),g:x[4]})),__qm=(h,f)=>{let m=Wf(h),z=__qa.find(x=>x.n===m&&x.w===f)||__qa.find(x=>x.n===m);if(z)return z.i;let j=/\b(jobs?|roles?|positions?|openings?|vacanc\w*|hiring|apply|applying|application|cv|resume|salary|salaries|paid|pay)\b/.test(m)&&!/\binterviews?|(your|my|our) (jobs?|role|position)\b/.test(m);z=!j&&!/\b(are you|is this|am i (talking|chatting))\b.*\b(ai|bot|robot|human|real)\b/.test(m)&&__qa.find(x=>x.w===f&&x.k.test(m))||__qa.find(x=>x.g&&x.k.test(m)&&!(j&&!/currenc|usd|dollar|lira|lbp/.test(m)));return z?z.i:null},__st=new Set("what whats how do does did you your the a an is are of to in at on i my me we our for and or it that this if with be would can will have there".split(" ")),__qf=(h,f)=>{let e=Wf(h).split(" ").filter(x=>x&&!__st.has(x)),b=null,v=0;if(e.length<2)return null;for(let x of __qa){let t=x.n.split(" ").filter(y=>!__st.has(y)),c=e.filter(y=>t.includes(y)).length,q=c<2?0:2*c/(e.length+t.length)+(x.w===f?.05:0);q>v&&(v=q,b=x.i)}return v>=.66?b:null};var __own={"roles":["paola"],"engineering":["paola"],"design":["paola"],"intern":["paola"],"admin":["paola"],"requirements":["paola"],"applySteps":["paola"],"process":["paola"],"salary":["paola"],"contact":["paola"],"perks":["paola"],"remote":["paola"],"office":["paola"],"pets":["paola"],"kitchen":["paola"],"learning":["paola"],"apply":["paola"],"culture":["joey"],"designProcess":["carla"],"designLearning":["carla"],"workflow":["khaled","teddy"],"quality":["khaled","teddy"],"clients":["maroun"],"projects":["maroun"],"vision":["joey"],"story":["joey"],"khPaola":["paola"],"khClients":["maroun"],"khDesign":["carla"],"khCode":["khaled","teddy"],"khReview":["khaled","teddy"],"khReady":["khaled","teddy"],"ca1":["carla"],"ca2":["carla"],"ca3":["carla"],"ca4":["carla"],"ca5":["carla"],"ca6":["carla"],"ca7":["carla"],"ca8":["carla"],"ca9":["carla"],"ca10":["carla"],"ca11":["carla"],"ca12":["carla"],"ca13":["carla"],"ca14":["carla"],"ca15":["carla"],"ca16":["carla"],"ca17":["carla"],"ca18":["carla"],"ca19":["carla"],"ca20":["carla"],"ca21":["carla"],"ca22":["carla"],"ca23":["carla"],"ca24":["carla"],"ca25":["carla"],"ca26":["carla"],"ca27":["carla"],"ca28":["carla"],"ca29":["carla"],"ca30":["carla"],"ca31":["carla"],"ca32":["carla"],"ca33":["carla"],"ca34":["carla"],"ca35":["carla"],"ca36":["carla"],"ca37":["carla"],"ca38":["carla"],"pg1":["paola"],"pg2":["paola"],"pg3":["paola"],"pg4":["paola"],"pg5":["paola"],"pg6":["paola"],"pg7":["paola"],"pg8":["paola"],"pg9":["paola"],"pg10":["paola"],"pg11":["paola"],"td1":["teddy"],"td2":["teddy"],"td3":["teddy"],"td4":["teddy"],"td5":["teddy"],"td6":["teddy"],"td7":["teddy"],"td8":["teddy"],"td9":["teddy"],"td10":["teddy"],"jy1":["joey"],"jy2":["joey"],"jy3":["joey"],"jy4":["joey"],"jy5":["joey"],"jy6":["joey"],"jy7":["joey"],"jy8":["joey"],"jy9":["joey"],"jy10":["joey"],"jy11":["joey"],"mx1":["maroun"],"mx2":["maroun"],"mx3":["maroun"],"mx4":["maroun"],"mx5":["maroun"]},__name={"paola":"Paola","carla":"Carla","khaled":"Khaled","teddy":"Teddy","maroun":"Maroun","joey":"Joey"},__line={"paola":["That\u2019s one for {N}. Want me to introduce you?","{N} is the right person for that. Shall I introduce you?"],"carla":["That\u2019s more {N}\u2019s area than mine. Best to ask {N}."],"khaled":["Ask {N}."],"teddy":["{N} is closer to that than I am. Ask {N}."],"joey":["{N} will give you a better answer than I can. Go say hi."],"maroun":["I\u2019d leave that one to {N}."]},__kl={"khClients":"I don\u2019t go into client details. Maroun can tell you who we work with.","khDesign":"Design is Carla\u2019s area. Ask her."},__who=p=>__own[p]||(p==="khCompany"?null:/^kh/.test(p)?["khaled"]:/^mr/.test(p)?["maroun"]:null),__can=(p,h)=>{let w=__who(p);return!w||w.includes(h)},__khM={engineering:"khWork",projects:"khWork",quality:"khCode",learning:"khGrow",clients:"khClients",salary:"khPay",designProcess:"khDesign",designLearning:"khDesign",perks:"khPaola",remote:"khPaola",office:"khPaola",pets:"khPaola",kitchen:"khPaola",admin:"khPaola",culture:"khPaola",contact:"khPaola"};function Yf(s,e){let t=new Map,n={role:null},i=h=>(t.has(h)||t.set(h,{seen:new Set,last:null,pending:null,turns:0,repeats:0,next:[]}),t.get(h)),r=h=>e.find(f=>f.id===h);function o(h,f){let d=i(h),__m=m=>h==="khaled"?__khM[m]||m:h==="teddy"&&m==="quality"?"khCode":h==="paola"&&m==="culture"?"pg4":m,__o=Object.keys(gx).filter(m=>!["khPaola","clients","projects","designProcess","designLearning","story","vision","culture"].includes(m)&&(__who(m)||[]).includes(h)),__l=[...new Set([...(_x[f]||[]),...r(h).topics,...__o].map(__m))].filter(m=>gx[m]&&__can(m,h)&&m!==f&&m!=="go:"+h&&!d.seen.has(m)),__e=m=>[...t.values()].some(x=>x.seen.has(m))?1:0;__l.sort((x,y)=>__e(x)-__e(y));if(__l.length<3){let __p=e.map(x=>x.id).filter(x=>x!==h),__n=x=>t.has(x)&&t.get(x).turns?1:0;__p.sort((x,y)=>__n(x)-__n(y));for(let x of __p)__l.length<3&&!__l.includes("go:"+x)&&__l.push("go:"+x)}return __l.slice(0,5).map(m=>({topic:m,label:m.startsWith("go:")?"Talk to "+__name[m.slice(3)]:gx[m]||s[m]?.q||m}))}function a(h){let f=r(h);return h==="paola"?`Hi, I\u2019m Paola, Senior Administrative Manager at GT and your guide. Make yourself at home! You can ask us about the work, the people and life at GT.

What interests you most\u2014engineering, design, admin or an internship?`:f.intro}function l(h){let f=i(h),__s=o(h,f.last||(h==="paola"?"roles":null));h==="paola"&&!f.last&&!f.seen.has("office")&&!__s.some(x=>x.topic==="office")&&__s.push({topic:"office",label:"What does the office look like?"});return{intro:a(h),suggestions:__s}}function c(h,f,__x){if(!__x&&i(f).pending!=="requirements"){let __q=__qm(h,f);if(__q)return __q}if(f==="teddy"&&!__x&&i(f).pending!=="requirements"){let __m=Wf(h),__k=/\b(jobs?|roles?|positions?|apply|budget|stack|frameworks?|intern\w*)\b/.test(__m)?"":c(h,"khaled");if(/^kh(Code|Review|Ready|Agents|AI|Expect|Know|Besides|Library|Disagree|Grow|Stuck)$/.test(__k)||__k==="khWork"&&/\b(would|could|will|can|might) i\b/.test(__m))return __k;let __p=c(h,f,2);return __p==="quality"?"khCode":__p}if(f==="khaled"&&!__x&&i(f).pending!=="requirements"){let __m=Wf(h);if(/\b((jobs?|roles?|positions?) .*open|open (jobs?|roles?|positions?)|openings?|vacanc(y|ies)|hiring)\b/.test(__m))return"roles";if(/\b(venture studio|ventures?|invest|investors?|investing)\b/.test(__m))return"mrVenture";if(/^(yeah |ok |okay )?(makes sense|agreed|i agree|fair enough|fair|true|correct|good point)$/.test(__m.trim()))return"thanks";if(!/\b(apply|applying|application|cv|resume|interview)\b/.test(__m)){if(/(what (does|do) (gt|gtlogic|the company|you guys) do|what is (gt|gtlogic)|(tell me )?about (gt|gtlogic|the company))\s*$|\bwhat do you (guys )?do here\b/.test(__m))return"khCompany";if(/\b(stuck|blocked|(ask for|need|get|asking for) help)\b/.test(__m))return"khStuck";if(/\b(married|girlfriend|boyfriend|private life|phone number|personal life|how old (is|are))\b/.test(__m))return"khPrivate";if(/\b(salary|salaries|paid|pay|compensation|wages?|money|a raise|bonus|performance reviews?|appraisals?|levels?|seniority)\b/.test(__m))return"khPay";if(/\b(leave|vacations?|days off|holidays?|office|admin\w*|paperwork|benefits?|perks?|health insurance|remote|hybrid|working hours|office hours|parking|lunch|coffee|breakfast|visa)\b/.test(__m))return"khPaola";if(/\b(code reviews?|pull requests?|prs?|peer reviews?|reviews?|reviewed|reviewer)\b/.test(__m))return"khReview";if(/\b(coding agents?|copilot|cursor|claude|chatgpt|codex|(can|do|may|should|allowed to) (i|you|we|engineers|developers|people) use (ai|agents?)|allowed .*(ai|agents?)|(use|using) (ai|agents?))\b/.test(__m)&&!/\b(are you|is this|am i (talking|chatting))\b/.test(__m))return"khAgents";if(/\b(ai|artificial intelligence|agents?|agentic|llms?)\b/.test(__m)&&!/\b(are you|is this|am i (talking|chatting))\b/.test(__m))return"khAI";if(/\b((code|it|work|task|feature)( is|s)? (ready|done|finished)|ready to (ship|submit|merge)|my code|edge cases?|(do|should) (i|you|we) test|testing|tests|qa)\b/.test(__m))return"khReady";if(/\b(librar(y|ies)|packages?|dependenc(y|ies)|open source|npm|(pick|choose|choosing|select) .*(tools?|framework|stack))\b/.test(__m))return"khLibrary";if(/\b(good code|clean code|code quality|quality|maintainab\w*|technical debt|tech debt|coding standards?|best practices|patterns)\b/.test(__m))return"khCode";if(/\b(disagree\w*|push back|conflicts?|argue|arguments?|different opinions?|dont agree|speak up)\b/.test(__m))return"khDisagree";if(/\b(know everything|(dont|not) know|beginner|(no|not enough|little) experience|imposter)\b/.test(__m))return"khKnow";if(/\b(grow|growth|growing|learn|learning|career|mentor\w*|promot\w*|courses?|training|progress|develop my\w*)\b/.test(__m))return"khGrow";if(/\b(expect\w*|new (developer|engineer|hire|joiner)s?|first (week|month|day|months|weeks|days)|onboarding|junior)\b/.test(__m))return"khExpect";if(/\b(besides|soft skills?|communication|teamwork|ownership|what matters|personality)\b/.test(__m))return"khBesides";if(/\b(designers?|ux|ui|figma|wireframes?)\b/.test(__m))return"khDesign";if(/\b(clients?|customers?|vimly|levelten|magmutual)\b/.test(__m))return"khClients";if(/\b((what|which) .*(would|could|will|can|might) i .*(work|build|do|be doing)|work on|working on|projects?|products?|industr(y|ies)|what do (you|engineers|developers) (build|make))\b/.test(__m))return"khWork";}let __p=c(h,f,1);return __khM[__p]||__p}if(f==="maroun"){let __m=Wf(h);if(/\b(partnership (start|begin)|how (do|does|can|would) (we|i|a partnership|it|this|things) (start|begin|get started)|get(ting)? started|first step|start working|reach out|kick ?off)\b/.test(__m))return"mrStart";if(/\b(ai|artificial intelligence|agents?|agentic|machine learning|llms?)\b/.test(__m)&&!/\b(are you|is this|am i (talking|chatting))\b/.test(__m))return"mrAI";if(/\b(venture|ventures|studio|invest|invests|investing|investment|startup|startups|new business)\b/.test(__m))return"mrVenture";if(/\b(goodness|results?|proof|examples?|case stud(y|ies)|impact|success|successes|track record|show me|wins?|outcomes?)\b/.test(__m))return"mrProof";if(/\b(what (does|do) (gt|gtlogic|you guys|the company|you all) do|what is (gt|gtlogic)|tell me about (gt|gtlogic|the company)|what kind of (company|firm|business))\b/.test(__m))return"mrWhat";if(/\b(how do you work|how (does|do) (gt|gtlogic|you) work|work with (clients|partners|customers)|engagements?|squads?|partnerships? (run|work)|how .*partnerships?|delivery model)\b/.test(__m))return"mrHow";if(/\b(who (do|does) (you|gt|gtlogic) work|who are (your|the) (clients|customers|partners)|clients?|customers?|partners|vimly|levelten|magmutual)\b/.test(__m))return"mrWho";if(/\b(what (could|would|will|can|might) i (be )?(work|working|build|building|do)|working on|work on|projects?|what would (we|i) build)\b/.test(__m))return"mrBuild"}if(f!=="khaled"&&__x!==1&&i(f).pending!=="requirements"){let __m=Wf(h).trim(),__t=f==="teddy",__r=f==="maroun";if(/(what (does|do) (gt|gtlogic|the company|you guys) do|what is (gt|gtlogic)|(tell me )?about (gt|gtlogic|the company))\s*$/.test(__m))return __r?"mrWhat":"khCompany";if(/\b(leave|vacations?|holidays?|parking|sick days?|days off)\b/.test(__m))return"contact";if(!__r&&/\b(vimly|levelten|magmutual|venture studio|ventures?|invest|investors?|investing)\b/.test(__m))return"mrVenture";if(f!=="carla"&&/\b(designers?|design team|ux|ui|figma|wireframes?)\b/.test(__m)&&/\b(how|tools?|process|use|research|team|day)\b/.test(__m)&&!/\b(jobs?|roles?|apply|openings?|hiring|positions?|need|require\w*|salary|remote|intern\w*|experience|vacation)\b/.test(__m))return"designProcess";if(/\b(lunch|breakfast|coffee|snacks?)\b/.test(__m))return"kitchen";if(f==="carla"){if(/\b(engineers?|engineering|developers?)\b/.test(__m)&&/\b(how|work|team|process)\b/.test(__m)&&!/\b(jobs?|roles?|openings?|hiring|positions?)\b/.test(__m))return"workflow";if(/\b(figma|webflow)\b/.test(__m))return"designLearning"}if(f==="carla"&&/\b(stack|frameworks?|typescript|javascript|react|node|aws|databases?|backend|frontend|serverless)\b/.test(__m))return"stack";if(!/\b(are you|is this|am i (talking|chatting))\b/.test(__m)&&/\b(ai|agents?|copilot|cursor|claude|chatgpt|llms?)\b/.test(__m))return"khAI";if(/\b(librar(y|ies)|npm|open source|dependenc(y|ies))\b/.test(__m))return"khLibrary";if(!__t&&/\b(code reviews?|pull requests?|good code|clean code|code quality|edge cases?|code is ready|code ready)\b/.test(__m))return"khCode"}let d=Wf(h),g=i(f),_=d.split(/\s+/).filter(Boolean).length;return/\b(are you (a |an )?(real|human|bot|robot|ai|person|chatbot)|is this (a |an )?(bot|ai|real person)|am i (talking|chatting) (to|with))\b/.test(d)?"bot":/^(bye|goodbye|bye bye|see you|see ya|cya|ciao|good night|have a good day)\b/.test(d)?"bye":/\b(useless|stupid|dumb|you dont understand|not helpful|doesnt help|didnt answer|not what i asked|makes no sense|you dont get it)\b/.test(d)?"frustrated":/\b(joke|jokes|weather|raining|sunny|football|soccer|movie|movies|song|music|meaning of life|favou?rite colou?r|zodiac)\b/.test(d)&&!/\b(gt|gtlogic|office|team|work|job|role)\b/.test(d)?"offtopic":/how are you|hows it going|how is it going|how are things|whats up|how was your day|hows your day/.test(d)?"smalltalk":/\b(what do you do|your (job|role|position)|tell me about (yourself|you)|what is your job)\b/.test(d)?"greeting":/\b(how many (people|employees|staff|engineers|designers|developers)|team size|size of the team|headcount|who (works|is) (here|there|on the team|in the office)|who else|meet (the|your) team|team members|who are the people)\b/.test(d)?"team":/\b(office|workspace|work ?space|look like|looks like|photos?|pictures?|where (you|do you|does the team|the team) work|the space|the place|show me around|tour)\b/.test(d)&&!/\b(dogs?|pets?|who|hours|remote|hybrid|flexib)/.test(d)?"office":/\b(what (does|is) (gt|gtlogic|the company)|tell me about (gt|gtlogic|the company)|what do (you|you guys|they) do|what is gt)\b/.test(d)?"clients":/\b(typical day|normal day|day in the life|daily routine|average day|day to day like)\b/.test(d)?["teddy","khaled"].includes(f)?"workflow":f==="carla"?"designProcess":"culture":/\b(good|great|nice|best|bad|worth|recommend|enjoy|happy|vibe|vibes|atmosphere|toxic|stressful|fun|friendly|like working|love working|like it|love it|why should i|why join|why work)\b/.test(d)&&/\b(company|place|work|working|job|team|there|here|gt|gtlogic|employer|environment|join|it|people)\b/.test(d)&&!/\b(coffee|food|kitchen|dog|cat|pet|stack|code|salary|pay|morning|afternoon|evening)\b/.test(d)?"opinion":/^(hi|hello|hey|good morning|good afternoon)( there| paola| carla| teddy| khaled| joey| maroun)?$/.test(d)||/who are you\b|introduce yourself|whats your name|what is your name/.test(d)?"greeting":_<=5&&/^(thank you|thanks|thank you so much|great thanks|perfect|awesome|cool|nice|got it|sounds good|ok|okay|great)[ a-z]*$/.test(d)?"thanks":/^(no|no thanks|not now|something else|other questions)$/.test(d)?"other":/^(yes|yeah|yep|sure|please|yes please|go on|tell me more|more|and|why|how so|what else|continue|can you explain|explain more)$/.test(d)?g.next[0]?.topic||r(f).topics[0]:/\b(salary|salaries|compensation|paid|pay|wage)\b/.test(d)?"salary":/\b(visa|sponsor|sponsorship|days off|vacation|leave days|dress code|languages? (are |is )?spoken|speak (arabic|english|french)|language (at|in) the office|relocat(e|ion)|start date|notice period)\b/.test(d)?"contact":/\b(where are you (from|based)|where is (gt|gtlogic|the office|your office)|where are (you|the offices?) located)\b/.test(d)?"remote":/\b(hiring (take|timeline)|how long (does|will) (it|hiring|the process)|hard to get (in|hired)|chances of getting)\b/.test(d)?"process":/\b(something (interesting|fun|cool)|surprise me|fun fact|random fact)\b/.test(d)?"story":/\b(work life balance|worklife balance|balance|overtime|long hours|workload)\b/.test(d)?"remote":/what should i have|what should i bring|what do i have to|how can i qualify/.test(d)||/\b(need|required|requirement|requirements|qualify|qualification|qualifications|eligible|eligibility|experience|portfolio|skills)\b/.test(d)&&!/user experience|design experience|work experience at gt/.test(d)?"requirements":/\b(interview|interviews|recruitment|selection|hiring process|stages|assessment|test task)\b/.test(d)?"process":/\b(remote|hybrid|location|located|beirut|flexible|flexibility|hours|office days|work(?:ing)? from home|where do you work)\b/.test(d)?"remote":/\b(apply|application|applications|cv|resume|email|contact|send my|submit)\b/.test(d)?"applySteps":/\b(certification|certifications|nielsen|webflow)\b/.test(d)?"designLearning":/\b(learn|learning|growth|grow|course|courses|mentor|mentorship|training|budget|progress|career development)\b/.test(d)?f==="carla"?"designLearning":"learning":/\b(testing|test|research|wireframe|wireframes|usability|user flow|benchmark|prototype)\b/.test(d)?f==="carla"||n.role==="design"&&/design|user|usability|research|prototype/.test(d)?"designProcess":"quality":/\b(review|reviews|quality|maintainability|technical debt|code review)\b/.test(d)?"quality":/\b(stack|framework|frameworks|language|languages|typescript|javascript|react|next js|node|serverless|aws|database|databases|tools|technologies)\b/.test(d)?f==="carla"?"designLearning":"stack":/\b(workflow|day to day|collaborate|collaboration|operate|operates|process|team work)\b/.test(d)?f==="carla"||/design/.test(d)?"designProcess":["teddy","khaled"].includes(f)||/engineer|developer/.test(d)?"workflow":"clients":/\b(vision|values|believe|mission|principles)\b/.test(d)?"vision":/\b(story|founder|founders|founded|history|begin|began|started|start)\b/.test(d)?"story":/\b(client|clients|partner|partners|partnership|partnerships|business|consulting)\b/.test(d)?"clients":/\b(project|projects|products|industries|build)\b/.test(d)&&!/engineer|developer|design/.test(d)?"projects":/\b(intern|internship|internships|student|graduate|junior|entry level)\b/.test(d)?"intern":/\b(admin|administrative|administration|coordinator|office manager)\b/.test(d)?"admin":/\b(design|designer|designers|ui|ux|figma)\b/.test(d)?/team|how/.test(d)?"designProcess":"design":/\b(engineer|engineers|engineering|developer|developers|coding|technical)\b/.test(d)?/team|how/.test(d)?"workflow":"engineering":/\b(cat|dog|dogs|cats|pet|pets|lucy|animal|animals)\b/.test(d)?"pets":/\b(breakfast|coffee|snack|snacks|food|kitchen|lunch|eat)\b/.test(d)?"kitchen":/\b(benefit|benefits|perk|perks|health|family|wellbeing|insurance|investment)\b/.test(d)?"perks":/\b(role|roles|job|jobs|hiring|position|positions|opportunity|opportunities|openings|vacancies|looking for)\b/.test(d)?"roles":/\b(culture|team|ownership|life|gtlogic|working here|work here|work at gt|people)\b/.test(d)?f==="carla"?"designProcess":["teddy","khaled"].includes(f)?"workflow":"culture":/\b(game|arcade|play|fun)\b/.test(d)?"play":bx(d)||"unknown"}function u(h,{text:f="",topic:d=null,final:__f=!1}={}){let g=i(h),_=Wf(f),m=r(h);g.turns++,/\b(intern|internship|student|graduate)\b/.test(_)?n.role="intern":/\b(design|designer|ui|ux)\b/.test(_)?n.role="design":/\b(engineer|engineering|developer|developper)\b/.test(_)?n.role="engineering":/\b(admin|administrative|coordinator)\b/.test(_)&&(n.role="admin");let p=d||c(f,h);if(!d){p==="stack"&&(p="unknown");let __mp={carla:{designProcess:"ca10",designLearning:"ca30",clients:"ca38",pets:"ca37"},joey:{story:"jy1",vision:"jy5",culture:"jy4"},paola:{culture:"pg4"},teddy:{khAI:"td2",khAgents:/\bi\b/.test(_)?"khAgents":"td2"}}[h]||{};p=__mp[p]||({story:"jy1",vision:"jy5",culture:"pg4"})[p]||p;if(p==="unknown")p=__qf(f,h)||p}if(["engineering","design","intern","admin"].includes(p)&&!g.pending&&(n.role!==p&&g.seen.delete("requirements"),n.role=p),g.pending==="requirements"&&["engineering","design","intern","admin"].includes(p)&&(n.role=p,p="requirements"),0);if(!d){if(typeof p==="string"&&p.startsWith("go:"))return{go:p.slice(3),ask:g.next[0]&&g.next[0].ask};if(!__can(p,h)){if(__f)p="unknown";else{let w=__who(p)[0],N=__name[w],ls=__line[h];g.refs=(g.refs||0)+1;return L(h==="khaled"&&__kl[p]||ls[(g.refs-1)%ls.length].replace(/\{N\}/g,N),[{topic:"go:"+w,label:"Talk to "+N,ask:f},...o(h,g.last).slice(0,2)],null,null)}}}if(h==="khaled"&&!d){let __k={"smalltalk": ["All good. What do you want to know?"], "bye": ["Good talking to you. If it sounds like your kind of work, write to hello@gtlogic.com."], "frustrated": ["Fair. I only have set answers here. What are you trying to find out exactly?"], "offtopic": ["Not my area. Ask me about engineering, tools or code."], "opinion": ["Don\u2019t just take my word for it. Ask me about the work, then ask the others in the office."], "other": ["No problem. Pick another one, or ask someone else in the office."], "bot": ["I\u2019m a guided version of Khaled, not the real person and not a live AI. These are prepared answers. For a personal one, write to hello@gtlogic.com."]};if(__k[p])return L(__k[p][0],o(h,p==="bye"||p==="frustrated"||p==="other"?null:g.last),null,null);if(p==="thanks")return L(/thank/.test(_)?"Sure. What else do you want to know?":"Makes sense. What else?",o(h,g.last),null,null);if(p==="unknown"){g.misses=(g.misses||0)+1;return L(g.misses===1&&_.trim().split(/\s+/).length<=3?"What are you trying to do exactly? Give me an example.":g.misses%2?"I\u2019m not sure about that one, so I won\u2019t guess. The team can confirm at hello@gtlogic.com.":"I don\u2019t have an answer for that here. Try one of these, or write to hello@gtlogic.com.",o(h,g.last),null,null)}}if(p==="smalltalk"){let v=[(h==="paola"?"Happy to show you around! ":"Glad you stopped by! ")+"What would you like to know about GT?","Doing well, thanks for asking! What brings you to GT today?","All good here in the office. What would you like to explore next?"];return L(v[(g.turns-1)%v.length],o(h,g.last),null,null)}if(p==="bot")return L("I\u2019m a guided version of "+m.label+` for this office tour, not the real person and not a live AI. These are prepared answers, so I won\u2019t make anything up.

For a personal answer, the real team is at hello@gtlogic.com.`,o(h,g.last),null,null);if(p==="bye")return L("Thanks for stopping by! If something here sparked your interest, the team would love to hear from you at hello@gtlogic.com.",o(h,null),null,null);if(p==="frustrated")return L(`Sorry about that. I\u2019m a guided chat, so I understand questions about GT best: the roles, the team, how we work, benefits and applying.

Try asking it a different way, or pick one of these.`,o(h,null),null,null);if(p==="offtopic"){let v=["That\u2019s a little outside my corner of the office! I\u2019m best at GT: the roles, the people and how we work.","I\u2019ll leave that one to the arcade machine in the corner. Ask me anything about working at GT, though.","Good question, wrong guide! I can tell you about the team, the roles and life at GT."];return L(v[(g.turns-1)%v.length],o(h,g.last),null,null)}if(p==="team"){let v=e.filter(M=>M.id!==h).map(M=>"\u2022 "+M.label+", "+M.role).join(`
`);return L((/how many|size|headcount/.test(_)?"GT\u2019s published information doesn\u2019t give a headcount, so I won\u2019t guess. ":"")+`Here in the office you can meet:

`+v+`

Click anyone in the room to start a chat with them.`,o(h,g.last),null,"culture")}if(p==="opinion"){g.seen.add("culture"),g.last="culture";let v=(h==="paola"?"I\u2019m your guide, so instead of a sales pitch I\u2019ll tell you what GT says about itself. ":"I\u2019ll stick to what GT publishes rather than give you a sales pitch. ")+`GT hires for good judgment, curiosity and a love of the craft, and describes a team driven by experimentation, learning, accountability and kindness.

Day to day, that shows up as real ownership, flexible hours, a learning budget, a stocked kitchen and a pet-friendly office.

The best way to judge is to ask the people: Khaled and Teddy can tell you how engineering works, and Carla covers design.`;return L(v,o(h,"culture"),"people","culture","culture")}if(p==="greeting")return L(a(h),o(h,g.last),null,null);if(p==="thanks")return L((/thank/.test(_)?g.turns>2?"You\u2019re welcome! ":"Happy to help! ":"Great! ")+(h==="paola"?"Want to explore another side of GT?":"What else would you like to know?"),o(h,g.last),null,null);if(p==="other")return L("Of course. Pick a different topic, or meet someone else in the office.",o(h,null),null,null);if(p==="unknown"){g.misses=(g.misses||0)+1;let v=["I haven\u2019t got a reliable answer to that one, and I won\u2019t make up details. We could explore one of these, or you can ask the real team at hello@gtlogic.com.","Hmm, none of us can answer that one here, so I\u2019d rather not guess. Write to hello@gtlogic.com and the team will help.","That one\u2019s best answered by the real team at hello@gtlogic.com. In the meantime, I can walk you through any of these."];return L(v[(g.misses-1)%v.length],o(h,g.last),null,null)}let S,x=s[p]?.source,y=s[p]?.tag;if(p==="requirements"){if(!n.role)return g.pending="requirements",L("Which kind of role are you interested in? I can explain what the role focuses on, then help you find the next step.",["engineering","design","intern","admin"].map(m=>({topic:m,label:gx[m]})),null,null);g.pending=null,S={engineering:"For the Full-Stack Software Engineer role, GT says hard work and potential make up for missing skills and experience. They\u2019ll pay attention if you love programming, know what HTML, CSS and JavaScript are (and have preferably dabbled in them), and are interested in learning Ruby and Ember.js.",design:"For the Product Designer role, they\u2019ll pay attention if you know the best practices of web design with 1 to 4 years in the industry, are interested in learning more about UI/UX and have dabbled in web and native app design, and communicate well in English (some Arabic is even better).",intern:"The internship is only for outstanding computer or software engineering students (80+ GPA), and you may be asked to take an exam and an interview. After that, GT teaches you all you need to know, as long as you like challenges.",admin:"For the Admin Coordinator role: a bachelor\u2019s degree (preferably in business administration or a related field) and 2\u20133 years of experience, excellent written and spoken English and Arabic, managing your own time and tasks, and comfort with software tools and basic office finances."}[n.role]+`

When you apply, have `+Xf[n.role]+" ready. Questions about the role? Write to hello@gtlogic.com.",y="roles"}else p==="applySteps"?(S="Open the role on the careers page and press Apply now: it takes you to that role\u2019s application form. If no role quite matches, send the team a note at hello@gtlogic.com."+(n.role?`

For `+mx[n.role]+", have "+Xf[n.role]+" ready.":""),y="apply"):p==="salary"?(S="We have a transparent salary scale, and it\u2019s the same for everyone in the same position. No guessing, and no comparing notes. For the numbers on a specific role, write to hello@gtlogic.com.",y="apply"):p==="contact"?S="That needs a personal answer from the team. You can reach them at hello@gtlogic.com. I can help with the roles, working practices and benefits described in GT\u2019s published information.":S=s[p]?.a;if(!S)return L("Let\u2019s try a different topic.",o(h,null),null,null);let C=g.seen.has(p);g.seen.add(p==="khStuck"?"khKnow":p),g.last=/^kh(Pay|Clients|Paola|Design|Private|Company)$/.test(p)?g.last:p,g.pending=null,C&&p!=="office"&&!/^kh(Pay|Clients|Paola|Design|Private|Company)$/.test(p)&&(g.repeats++,S=(h==="khaled"?"Same as before. ":`We touched on this earlier. Here\u2019s the key point:

`)+S);let E=o(h,p);g.next=E;let I={roles:"Where do you see yourself?",engineering:"Would you like to explore the requirements or how the team works?",design:"Want to hear about the design process or applying?",intern:"Interested in what you\u2019d learn or the next step?",admin:"Want to hear what you\u2019d need or how to apply?",requirements:"Would you like to explore how to apply?",applySteps:"Want to look at the role or ask about the interview?",workflow:"Curious about good code or code review?",designProcess:"Want to hear how designers keep learning?",perks:"Which one would you like to know more about?"};return!C&&I[p]&&(S+=`

`+I[p]),L(S,E,x,y,p);function L(v,M,P,F,O=null){return g.next=M,{answer:v,suggestions:M,source:P,tag:F,topic:O}}}return{start:l,reply:u,stateFor:i}}var Nr=[{id:"kitchen",at:[-4.6,1.35,-1.5],place:"The kitchen",title:"A stocked kitchen",body:"Breakfast, snacks, and decent coffee. Genuinely."},{id:"arcade",at:[-.05,2.35,-4.2],place:"The arcade",title:"Year-round wellbeing",body:"Fitness and health programs that fit how you actually work and live."},{id:"window",at:[5.4,2.7,-5],place:"The view ahead",title:"Future-proof savings",body:"A real investment plan, set up with you, not for you."},{id:"lounge",at:[5.9,1.25,-3.1],place:"The lounge",title:"Flexible hours",body:"Laptop, transportation, bonus structure, and the occasional remote week."},{id:"fire",at:[7.47,1.55,-4.45],place:"By the fire",title:"Coverage that matters",body:"Health, life, and disability \u2014 plus social security. Not as an afterthought."},{id:"lucy",at:[.8,.5,.12],place:"Meet Lucy",title:"Pet-friendly office",body:"Bring them in. Lucy, the office dog, will give them a tour."},{id:"desk",at:[2.9,1.75,3],place:"The shared desk",title:"Learning budget",body:"Udemy, conferences, books, courses \u2014 whatever helps you go deeper."},{id:"corner",at:[-7.15,1.45,.85],place:"The quiet corner",title:"Family support",body:"Parental perks and flexibility for the years that matter most."}],Zf=s=>`<div class="q-meter" data-q="${s}"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="q-track" cx="18" cy="18" r="15"></circle><circle class="q-fill" cx="18" cy="18" r="15" pathLength="100" stroke-dasharray="0 100"></circle></svg>`;function Kf({hero:s,view:e,camera:t,people:n,onSpot:i,onSpotClose:r,toast:o}){let a=s.querySelector("#labels"),l=s.querySelector("#character-nav"),c=new Set,u=new Set,h=s.querySelector(".explore-progress");h.classList.add("quest"),h.innerHTML=Zf("team")+'<div><b>Meet the team</b><span><i data-n="team">0</i> of '+n.length+" met</span></div></div>"+Zf("perks")+'<div><b>Find the perks</b><span><i data-n="perks">0</i> of '+Nr.length+" found</span></div></div>";let f=(v,M,P)=>{let F=h.querySelector('[data-q="'+v+'"]');F.querySelector(".q-fill").setAttribute("stroke-dasharray",(M/P*100).toFixed(1)+" 100"),F.querySelector("[data-n]").textContent=M,F.classList.toggle("done",M===P),F.classList.remove("bump"),F.offsetWidth,F.classList.add("bump")},d=Nr.map((v,M)=>{let P=document.createElement("button");return P.type="button",P.className="spot",P.dataset.spot=v.id,P.style.setProperty("--i",M),P.setAttribute("aria-label","Perk: "+v.place),P.innerHTML="<i></i><span>"+v.place+"</span>",P.onclick=()=>x(v.id),a.append(P),{...v,el:P,v:new A(...v.at)}}),g=document.createElement("section");g.className="perk-card",g.hidden=!0,g.setAttribute("aria-live","polite"),g.innerHTML='<span class="pc-place"></span><b class="pc-title"></b><p class="pc-body"></p><div class="pc-foot"><span class="pc-count"></span><button type="button" class="pc-next">Next perk \u2192</button></div><button type="button" class="pc-close" aria-label="Close">\xD7</button>',s.append(g);let _=document.createElement("section");_.className="finale",_.hidden=!0,_.setAttribute("role","status"),_.innerHTML='<div class="fin-burst" aria-hidden="true">'+"<i></i>".repeat(14)+'</div><span class="fin-eyebrow">Interview complete</span><b class="fin-title">You\u2019ve met all the characters.</b><p class="fin-body">You asked the questions. If you liked the answers, the next conversation could be a real one.</p><div class="fin-actions"><a class="fin-go" href="#roles">See open roles <span aria-hidden="true">\u2197</span></a><button type="button" class="fin-stay">Keep exploring</button></div>',s.append(_);let m=null,p=!1,S=!1;function x(v){let M=d.find(F=>F.id===v);if(!M)return;m=M;let P=!u.has(v);u.add(v),M.el.classList.add("found");for(let F of d)F.el.classList.toggle("open",F===M);g.querySelector(".pc-place").textContent=M.place,g.querySelector(".pc-title").textContent=M.title,g.querySelector(".pc-body").textContent=M.body,g.querySelector(".pc-count").textContent="Perk "+u.size+" of "+Nr.length,g.querySelector(".pc-next").hidden=u.size===Nr.length,g.hidden=!1,g.classList.remove("in"),g.offsetWidth,g.classList.add("in"),P&&(f("perks",u.size,Nr.length),u.size===Nr.length&&o("All eight perks found. They\u2019re all listed further down the page.")),i(M),E()}function y(v){if(m){m=null,g.hidden=!0;for(let M of d)M.el.classList.remove("open");r(!!v)}}g.querySelector(".pc-close").onclick=()=>y(!1),g.querySelector(".pc-next").onclick=()=>{let v=d.filter(M=>!u.has(M.id));v.length&&x(v[0].id)},_.querySelector(".fin-stay").onclick=()=>{_.hidden=!0},_.querySelector(".fin-go").onclick=v=>{let M=document.querySelector("#roles");M&&(v.preventDefault(),_.hidden=!0,M.scrollIntoView({behavior:"smooth",block:"start"}))};let C=new A;function E(){let v=e.getBoundingClientRect(),M=s.getBoundingClientRect();for(let P of d){C.copy(P.v).project(t);let F=v.left-M.left+(C.x*.5+.5)*v.width,O=v.top-M.top+(-C.y*.5+.5)*v.height;P.x=F,P.y=O,P.el.style.transform="translate("+F.toFixed(1)+"px,"+O.toFixed(1)+"px)"}if(m&&!g.hidden){let P=g.offsetWidth,F=g.offsetHeight,O=m.x+26,B=m.y-F/2;O+P>M.width-20&&(O=m.x-P-26),O=Math.max(16,Math.min(M.width-P-16,O)),B=Math.max(86,Math.min(M.height-F-110,B)),g.style.transform="translate("+O.toFixed(1)+"px,"+B.toFixed(1)+"px)"}}function I(v){if(c.has(v))return;c.add(v);let M=l.querySelector('[data-character="'+v+'"]');M&&(M.dataset.met="1"),f("team",c.size,n.length),c.size===n.length&&!S&&(p=!0)}function L(){p&&!S&&(S=!0,p=!1,setTimeout(()=>{_.hidden=!1,_.classList.remove("in"),_.offsetWidth,_.classList.add("in")},650))}return{update:E,meet:I,afterChat:L,closeCard:y,openSpot:x,get open(){return!!m},state:()=>({met:[...c],found:[...u]})}}function jf({scene:s,room:e,camera:t,controls:n,renderer:i,team:r,requestRender:o,home:a}){let l=k=>document.getElementById(k),c=l("office"),u=l("view"),h=!matchMedia("(prefers-reduced-motion: reduce)").matches,f=!1,d=null,g=0,_=0,m=[],p=0,S,x=null,y=null,C=matchMedia("(prefers-reduced-motion: reduce)").matches,E=new Set,I=new Set,L={roles:{q:"What roles are you hiring for?",a:`GT\u2019s careers page lists four open roles:

\u2022 Admin Coordinator, aka Jack Of All Trades
\u2022 Full-Stack Software Engineer, aka The Many Faced God
\u2022 Product Designer, aka The Problem Solver
\u2022 Software Engineering Intern, aka The Young Padawan

Each role has its own page with what you\u2019ll do and how to apply.`,tag:"roles"},culture:{q:"What\u2019s it like to work at GT?",a:`Good judgment, curiosity, and a love of the craft. That\u2019s what GT\u2019s careers page says it hires for.

Real ownership, a strong culture, and colleagues who hold the same standards are at the heart of the team. Walk around and meet the different corners of the office.`,tag:"culture"},office:{q:"What does the office look like?",a:`Here\u2019s a look around our office in Beirut, from the lounge with the fireplace to where the work happens. Tap a photo to see it bigger.[[gallery]]`,tag:"perks"},perks:{q:"Tell me about the perks",a:`The careers page lists health, life and disability coverage, an investment plan, wellbeing programs, a stocked kitchen, a pet-friendly office, family support, a learning budget and flexible hours.

Ask me about learning, pets, or flexibility to go a little deeper.`,tag:"perks"},learning:{q:"Will I have room to grow?",a:`There\u2019s a learning budget for Udemy, conferences, books and courses\u2014whatever helps you go deeper.

The Software Engineering Intern program is a paid 2-month internship: an intensive program first, then hands-on practice on real-life projects.`,tag:"perks"},pets:{q:"Are dogs allowed in the office?",a:`Yes\u2014the careers page describes a pet-friendly office. It even gives Lucy, the office dog, a mention.

The dog and cat in this little office are playful characters. Go say hello to the colleague on the rug!`,tag:"culture"},kitchen:{q:"What\u2019s happening in the kitchen?",a:`Breakfast, snacks, and decent coffee are part of the stocked-kitchen perk.

This little kitchen is one way to explore everyday life at GT. The character on the stool is on a lunch break.`,tag:"culture"},remote:{q:"Can I work remotely?",a:`The role pages don\u2019t list a work location or a remote policy, so I won\u2019t guess.

The perks mention flexible hours and the occasional remote week. For the exact arrangement, ask the team at hello@gtlogic.com before applying.`,tag:"roles"},engineering:{q:"What would I work on as an engineer?",a:`The Full-Stack Software Engineer role, aka The Many Faced God, is for people motivated by steep learning curves who enjoy solving challenging problems.

You\u2019ll be trained in front-end and back-end web development, then specialise in building high-quality JavaScript web apps with Ember.js and Ruby on Rails, working with interface and UX designers in a cross-functional team.`,tag:"roles"},design:{q:"What about the Product Designer role?",a:`The Product Designer role, aka The Problem Solver, is about taking complex requirements and turning them into beautiful, intuitive and functional designs.

You\u2019d handle design in all its forms, from user research to UX and UI design, and work beyond the screen too: meeting clients, identifying their needs and following up with the team.`,tag:"roles"},intern:{q:"Do you have internships?",a:`Yes! The Software Engineering Intern role, aka The Young Padawan, is a paid 2-month internship. Only 2 outstanding software engineering students are selected every cycle.

The first phase is an intensive program on building robust, scalable web apps with GitHub, Heroku, Ruby on Rails and Ember.js. The second phase is hands-on practice on real-life projects.`,tag:"roles"},admin:{q:"What does the admin role involve?",a:`The Admin Coordinator role, aka Jack Of All Trades, is about managing a fun office space and taking care of the people around you.

You\u2019d work closely with the office manager and the whole team to keep the office running smoothly: supplies, payments, emails, meetings, calls, visitors, records and more.`,tag:"roles"},apply:{q:"What if I don\u2019t see my role?",a:`\u201CDon\u2019t see your role? Talk to us anyway.\u201D

The careers page says GT hires continuously when it finds the right people. If your background doesn\u2019t map perfectly to a posting, send a note to hello@gtlogic.com.`,tag:"apply"},process:{q:"What\u2019s the interview process?",a:`The role pages don\u2019t list interview stages or timing, so I won\u2019t guess. For the internship, applicants may be asked to take an exam and an interview.

For anything else, ask the real Paola or contact hello@gtlogic.com. I can help you explore the roles, culture and perks.`,tag:"apply"},play:{q:"Is there time for a little fun?",a:`The arcade, shared kitchen, sofas and pets are part of this interactive office tour. Try clicking a teammate or walking around.

For a feel for GT\u2019s culture, the careers page puts the emphasis on ownership, curiosity and care for the craft.`,tag:"culture"}};Object.assign(L,{workflow:{q:"How does the engineering team work?",a:"GT\u2019s engineering workflow combines tests written with the code, static analysis, visual regression checks, peer review, continuous integration, manual testing and product-owner review. The aim is to protect code quality while keeping delivery moving.",tag:"roles",source:"tech"},quality:{q:"How do you approach code quality?",a:"Maintainability and scalability matter alongside delivery. GT describes checks before code reaches the codebase, including automated tests, analysis and review by another experienced engineer. Its workflow keeps evolving through practice and open-source experience.",tag:"roles",source:"tech"},designProcess:{q:"How does the design team operate?",a:"The process begins with the human need behind a problem. Research and competitor benchmarking lead into user stories, flows and wireframes. Interface design, responsive adaptations and repeated usability testing help refine the product.",tag:"roles",source:"design"},designLearning:{q:"How do designers keep growing?",a:"GT\u2019s design page describes training and UX certification through Nielsen Norman Group, alongside Webflow certification. Learning and keeping design knowledge current are part of the team\u2019s approach.",tag:"perks",source:"design"},vision:{q:"What does GT believe in?",a:"GT describes a team driven by experimentation, learning, accountability and kindness. The goal is to help ambitious people make an impact through design and technology, while building lasting relationships with teammates and partners.",tag:"culture",source:"people"},story:{q:"How did GT start?",a:"Teddy and Joey began with laptops and long days learning and building web applications in a coffee shop. The team later reunited with their childhood friend Maroun, an entrepreneur. That story grew into a specialist engineering and design company.",tag:"culture",source:"people"},clients:{q:"How does GT work with clients?",a:"GT offers product transformation, new-product development and consulting. Teams may modernize an existing platform, help build a product from its earliest idea, or support an in-house team with design and engineering expertise.",tag:"culture",source:"services"},projects:{q:"What kinds of products does GT build?",a:"The website showcases benefits-administration technology, a competitive-gaming platform and an event-discovery marketplace. It also describes work across telecom, health technology, events and fintech.",tag:"roles",source:"home"},mrWhat:{q:"What does gtlogic do?",a:"gtlogic is a product engineering firm. We pair 20 years of product engineering craft with AI agents we built ourselves. We design, build and modernize complex software, mostly in benefits, insurance, healthcare and energy, where software moves money and answers to regulators."},mrWho:{q:"Who do you work with?",a:"Mostly US companies with platforms their business depends on. Vimly in benefits, LevelTen Energy in clean energy deals, MagMutual in medical liability insurance. Our longest partnership is eleven years in and still running."},mrHow:{q:"How do you work with clients?",a:"Two ways. Most work runs with a senior squad that joins the client\u2019s team and brings judgment, ownership and continuity. When an idea has the makings of a new business, our Product Venture Studio builds it alongside the partner."},mrBuild:{q:"What could I be working on?",a:"A platform that resists change, we modernize in phases while it keeps running. A workflow that asks too much of its users, we redesign. An AI pilot stuck before production, we build into the product. A new idea, we take from first sketch to working software."},mrAI:{q:"Where does AI fit?",a:"In two places. Inside a client\u2019s product, our agents take on real work in live workflows. They read documents, check rules, flag exceptions and prepare decisions, leaving a record of what happened. Inside our own delivery, agents we built ourselves work beside our engineers, who approve every change. Teddy has the details."},mrVenture:{q:"What is the Venture Studio?",a:"It is where an idea becomes a business. A partner brings domain depth or market access, and we bring product, design, engineering and AI. We also invest in products and partners we believe in."},mrProof:{q:"Show me some goodness",a:"Vimly\u2019s benefits platform, which we named, built and backed, has moved $15B+ and serves 750k+ members. At LevelTen Energy, a new deal type went from months to 1\u20132 weeks. At MagMutual, we rebuilt the flagship product end to end."},mrStart:{q:"How does a partnership start?",a:"With a conversation. We ask what\u2019s stuck, what needs to scale, or what users keep struggling with. We like hearing the messy version. We are good with messy."},khWork:{q:"What would I work on as an engineer?",a:"Real products, mostly in benefits, insurance, healthcare and energy. You join a squad inside the client\u2019s team, and you own what you build."},khAgents:{q:"Can I use coding agents?",a:"Yeah, we use them every day. You\u2019re still responsible for every change you ship, so understand it before you submit."},khAI:{q:"Will AI write all the code?",a:"It writes a lot of it. You still need to know what it\u2019s for and how to check it. If you can\u2019t tell that it works, you\u2019re not done."},khExpect:{q:"What do you expect from a new developer?",a:"Deliver your tasks reliably, learn the fundamentals and apply feedback quickly. You\u2019ll have teammates to guide you."},khReady:{q:"How do I know my code is ready?",a:"Run the tests, check the obvious edge cases and bring evidence, like test output, screenshots or logs."},khCode:{q:"What does good code look like here?",a:"Code the next person can change. Follow the team\u2019s patterns, and cut duplication or anything an agent over-built."},khReview:{q:"What about code review?",a:"Review your own work first. Then apply the feedback, and check the code does what was asked."},khKnow:{q:"Do I need to know everything?",a:"No. Ask for help or a review at any stage, and say early when you\u2019re stuck or at risk."},khBesides:{q:"What matters besides code?",a:"Ownership, sharing what you learn and working well with people whose style differs from yours."},khLibrary:{q:"How do you pick a library?",a:"When was it last published? Who maintains it? Do people use it? If it touches security, I want the official or well adopted one."},khDisagree:{q:"What if I disagree?",a:"Say so, and say why, with respect. Once the team decides, back it."},khGrow:{q:"How will I grow?",a:"You take on more as you show you can: tasks, then features, then bigger technical decisions. Courses, experiments and feedback all count."},khPaola:{q:"Who do I ask about leave or the office?",a:"Ask Paola."},khStuck:{q:"",a:"Ask for help or a review at any stage, and say early when you\u2019re stuck or at risk."},khCompany:{q:"",a:"We build software, mostly in benefits, insurance, healthcare and energy. Maroun can give you the full picture."},khPay:{q:"",a:"I don\u2019t talk about pay, levels or performance reviews. Ask Paola how pay works here."},khClients:{q:"",a:"I don\u2019t go into client details. Maroun can tell you who we work with."},khDesign:{q:"",a:"Design is Carla\u2019s area. Ask her."},khPrivate:{q:"",a:"I don\u2019t talk about people\u2019s private stuff. Ask me about the work."}});Object.assign(L,{learning:{...L.learning,a:"There is, for Udemy, conferences, books and courses. Whatever helps you go deeper."},pets:{...L.pets,a:"Bring them in! We\u2019re a pet-friendly office, and Lucy, our office dog, will give them a tour."},kitchen:{...L.kitchen,a:"Breakfast, snacks and decent coffee. Genuinely."},remote:{...L.remote,a:"Our roles are full-time and based in Beirut, with flexible hours and the occasional remote week. If you need something more specific, ask us at hello@gtlogic.com before you apply."},perks:{...L.perks,a:"Quite a few! Health, life and disability cover, an investment plan, wellbeing programs, a stocked kitchen, a learning budget, family support, flexible hours and a pet-friendly office."},apply:{...L.apply,a:"Talk to us anyway. We hire continuously when we find the right people, and we read every note. Write to hello@gtlogic.com."},ca1:{q:"What do you do at GT?",a:"I lead the design team. I shape how we work, I\u2019m the main contact for our clients, and I review the team\u2019s work and mentor them. And yes, I still get to design, often."},ca2:{q:"What\u2019s your favorite part of designing?",a:"Coming up with ideas, for sure. And the big reveal after user research, when everything we\u2019ve collected finally starts to make sense."},ca3:{q:"What\u2019s your superpower?",a:"Storytelling, and asking lots of questions."},ca4:{q:"What do you do outside of work?",a:"Video games, music festivals, rugby, and finding dogs to pet. You can probably tell I\u2019m already busy with the last one."},ca5:{q:"What would I work on as a designer?",a:"Mostly complex products that people use every day at work, in areas like benefits, insurance, health and energy. There\u2019s websites, branding and design systems too, so it never gets boring."},ca6:{q:"What does a normal day look like?",a:"We start with standup, where everyone shows what they\u2019re working on and gets feedback. Then it\u2019s design time, with a few chats in between. We\u2019re never more than a message away."},ca7:{q:"Will I be working alone?",a:"Never. You\u2019ll own your work, but you can always ask someone to pair with you. We each have different strengths, and it\u2019s more fun to share them."},ca8:{q:"Is it only UI work?",a:"Not at all. You\u2019ll get into research, flows, wireframes, prototypes and handoff too. We want to be known for thoughtful UX, not just pretty screens."},ca9:{q:"What happens in my first weeks?",a:"We\u2019ll take good care of you. You get a buddy from the team and a few weeks to settle in and learn how we work. No need to know it all on day one."},ca10:{q:"Where do you start?",a:"With lots of questions. Who is it for, what are they trying to do, what\u2019s getting in their way? Once we understand that, designing gets a lot easier."},ca11:{q:"How do you design something really complex?",a:"One flow at a time. We break it into smaller pieces and map every state, even the empty ones and the errors. It looks scary at first, but it\u2019s a really satisfying puzzle."},ca12:{q:"Usability or beauty?",a:"Usability first, always. But hierarchy, spacing and balance make a design easier to use and nicer to look at, so you get to have both."},ca13:{q:"Do you follow design trends?",a:"We love looking at them, but we don\u2019t chase them. If a trend makes things harder for the person using the product, we happily leave it behind."},ca14:{q:"Do you use design systems?",a:"All the time. Once the components are in place, we can focus on the experience instead of drawing the same button for the hundredth time."},ca15:{q:"How do you choose between ideas?",a:"We put them side by side and talk it through together. Every opinion is welcome, just tell us why. \u201cI like this color more\u201d won\u2019t get you very far."},ca16:{q:"How do you work with engineers?",a:"Very closely. They can ask us anything, and we\u2019d much rather chat early than fix things later. We also hand over every state, so nobody has to guess."},ca17:{q:"Do you test your designs?",a:"Whenever we can. Watching someone use your design teaches you so much. And when we can\u2019t reach users, we go back to solid UX principles."},ca18:{q:"How do you think about accessibility?",a:"As something we do for everyone, right from the start. Good contrast, clear labels and designs that work with a keyboard make a product better for all of us."},ca19:{q:"How does feedback work?",a:"Share your work early, even if it\u2019s messy. Tell us if you want big ideas or a quick check, and we\u2019ll always explain the why behind what we say."},ca20:{q:"Who reviews my work?",a:"You do first, with fresh eyes. Then I go through it with you before it reaches the client. It keeps our quality high, and you always have someone in your corner."},ca21:{q:"What if I don\u2019t agree with the feedback?",a:"Then tell us, I really encourage it. Ask for the reasoning and share yours. That\u2019s how we get to better ideas."},ca22:{q:"What if my idea doesn\u2019t work out?",a:"That\u2019s okay, it happens to all of us. Keep it somewhere safe. The ideas we let go of often help us explain the one that works."},ca23:{q:"What if I get stuck?",a:"Just say so, no need to wait for standup. Someone will hop on a call with you, me included, and we\u2019ll figure it out together."},ca24:{q:"What if a client disagrees with a design?",a:"It happens, and it\u2019s okay. I\u2019m usually the one talking to our clients, so you won\u2019t be handling it alone. We listen, explain our thinking and find a way forward together."},ca25:{q:"Do you ever look back at how you work?",a:"Yes, every quarter. We talk about what went well, what didn\u2019t and what to try next. It\u2019s a judgment-free zone, so every thought and feeling counts."},ca26:{q:"Will AI replace designers?",a:"I don\u2019t think so. Left alone, it mostly gives you big titles and cards. You still need someone who cares about the person on the other side."},ca27:{q:"Do designers here use AI?",a:"Yes, and we have a lot of fun with it. It helps us explore and prototype faster. We still check every detail ourselves, because good judgment is our part of the job."},ca28:{q:"Do I need to know how to code?",a:"Not at all, but if you\u2019re curious, you\u2019ll like it here. Some of us have started designing directly in code, and we\u2019re happy to show you how."},ca29:{q:"Which tools do you use?",a:"Figma is my love. We also use Webflow and Claude a lot. New tools come out all the time, so we try them together and keep the ones that really help."},ca30:{q:"How do you learn from each other?",a:"We have share and learn sessions. One of us picks a topic, like training your eye or running discovery, and walks the rest of us through it. Your turn will come too."},ca31:{q:"Will I have goals?",a:"Yes, and we\u2019ll talk about them together, because goals shouldn\u2019t feel imposed. They\u2019re about skills you want to grow, and we check in often so you always know where you stand."},ca32:{q:"Do I need to be good at everything?",a:"Not at all. We all have things we\u2019re great at and things we\u2019re still learning. I mentor the team, and we love pairing people up so everyone grows."},ca33:{q:"Is there room to experiment?",a:"Definitely. We do design challenges where you get a brief, any tool you like and lots of freedom to play. I can\u2019t wait to see what you\u2019d come up with."},ca34:{q:"What do you look for in a designer?",a:"Someone curious, kind and eager to learn, who can walk me through their thinking. Skills matter too, of course, but those we can keep building together."},ca35:{q:"What should I show from my portfolio?",a:"One or two projects you\u2019re proud of. Walk us through how you got there, including the messy sketches and what changed after feedback. We love seeing those."},ca36:{q:"What\u2019s a design interview like?",a:"You show us your work, then we give you a problem to think through. There\u2019s no single right answer, we just want to see how you think. Bring your questions for us too."},ca37:{q:"Is that your dog?",a:"That\u2019s Lucy, our office dog. She\u2019ll happily give you a tour. Snacks aren\u2019t required, but they do help."},ca38:{q:"Can you tell me about your clients?",a:"I\u2019d love to tell you how we work together, but the details stay between us and them. Maroun can tell you more about who we work with."},pg1:{q:"What currency do you pay in?",a:"US dollars. Everyone\u2019s salary is paid in USD."},pg2:{q:"Do you go on workations?",a:"We do! They\u2019re much easier to show than to explain, so have a look at our Instagram: @wearegtlogic."},pg3:{q:"What are your office events like?",a:"You\u2019ll get the best feel for them on our Instagram, @wearegtlogic. That\u2019s where we share our events and the moments in between."},pg4:{q:"What\u2019s office life really like?",a:"The work is serious, the atmosphere is light. There\u2019s breakfast, decent coffee, lunch-time riddles and Lucy, our office dog. To see it for yourself, follow us on Instagram: @wearegtlogic."},pg5:{q:"Where are you based?",a:"In Beirut, Lebanon. From here we work with teams in the U.S., Europe, Latin America and the Middle East."},pg6:{q:"Do I need to speak Arabic?",a:"It depends on the role. For the admin role, yes, along with excellent English. For design, good English is what counts and Arabic is a bonus."},pg7:{q:"Who do you usually hire?",a:"People with good judgment, curiosity and a love of the craft. For our engineers, hard work and potential make up for missing skills every time."},pg8:{q:"Is health insurance included?",a:"Yes. You get health, life and disability cover, plus social security. There are fitness and health programs too."},pg9:{q:"Do you support parents?",a:"We do. There are parental perks, and flexibility for the years that matter most."},pg10:{q:"Can you help me save for the future?",a:"Yes, there\u2019s a real investment plan. We set it up with you, not for you."},pg11:{q:"What else comes with the job?",a:"A laptop, transportation, a bonus structure, flexible hours and the occasional remote week."},td1:{q:"How does a feature get built?",a:"In three steps. We design the solution, build it one small task at a time, then validate the whole feature. It stays behind a feature flag until everything is green."},td2:{q:"How do you use AI agents?",a:"They take on part of the build and a first pass at review. Senior engineers keep the decisions, and the final review of every change."},td3:{q:"How do you check code written by AI?",a:"The same way we check anyone\u2019s. Every commit goes through linting, static analysis, security analysis, visual regression and tests. Then one or two engineers review and approve it."},td4:{q:"What makes AI agents work well?",a:"Small, clear tasks. An agent works from what it\u2019s given, so a vague task comes back as vague code. That\u2019s good advice for people too."},td5:{q:"What does AI do inside a product?",a:"It reads documents, checks them against rules and flags the exceptions. It can prepare a decision, but a person makes it, and every step is logged."},td6:{q:"Have you built your own agents?",a:"Yes. One of them is called Wire. You tell it which topics you care about, and when they come up in a meeting or on Slack, it sends you a brief with the sources."},td7:{q:"How do you keep an agent from sharing too much?",a:"Code decides who sees what, never the model. Ask Wire about a meeting you weren\u2019t invited to and it says \u201cnot found\u201d, as if the meeting didn\u2019t exist."},td8:{q:"How do you know a platform is aging?",a:"Small changes take weeks. Releases wait for a quiet weekend. There\u2019s one area nobody wants to touch. We wrote about seven signs, and if you count three or more, it\u2019s time to act."},td9:{q:"Would you rewrite an old system from scratch?",a:"I\u2019d resist it. An old platform holds years of business logic that nobody fully wrote down. Better to replace one fragile area at a time while everything else keeps running."},td10:{q:"How do you handle security?",a:"We keep internal security policies, with outside specialists supporting us. They cover monitoring, access control, devices, vendors, team training and continuity planning."},jy1:{q:"How did gtlogic start?",a:"With my brother Teddy, a couple of laptops and one cup of coffee in a corner coffee shop. We were engineers first, and we built the company around that."},jy2:{q:"How did Maroun join you?",a:"He\u2019s a childhood friend, so he was part of our story long before he joined. He\u2019d built his own path as an entrepreneur and investor. Then the three of us reunited around gtlogic."},jy3:{q:"What is gtlogic today?",a:"A product engineering firm in Beirut. Product, design, architecture, engineering and AI, all in one senior team. We build, advise, invest and co-create."},jy4:{q:"What\u2019s the atmosphere like?",a:"We\u2019re a serious firm that doesn\u2019t take itself too seriously. We care a lot about the craft and not at all about pretense."},jy5:{q:"What do you value?",a:"Five things. We\u2019re passionate, we\u2019re hardworking innovators, our word is our bond, we\u2019re kind and ethical, and we grow together."},jy6:{q:"Why do you write code for fun?",a:"Because we can\u2019t rest if it\u2019s \u201cjust another job\u201d. We enjoy experimenting, and we\u2019re always looking for what makes each project unique."},jy7:{q:"What if I make a mistake?",a:"We acknowledge it, talk about it and help find a way to solve it. Every problem is a chance to get better."},jy8:{q:"What does \u201cgoodness works\u201d mean?",a:"It means we try to do the right thing and assume good intent. No harassment, no intimidation, no discrimination. Everyone should have an equal chance to succeed."},jy9:{q:"Are the founders still hands-on?",a:"We are. Teddy, Maroun and I stay close to the work rather than above it. The technical standards, the delivery rhythm and the direction all matter to us on every project."},jy10:{q:"Do you work with teams abroad?",a:"All the time. The U.S., Europe, Latin America and the Middle East. We\u2019re used to different languages and time zones, so it feels closer than the map suggests."},jy11:{q:"Why do your partnerships last so long?",a:"Because we love long-term relationships, with our partners and with our own team. Our longest partnership is eleven years in and still running."},mx1:{q:"What happens in a first call?",a:"A quick walkthrough, a couple of real workflows and a sense of where you want to be in a year. We typically reply within one business day, so it doesn\u2019t take long to set up."},mx2:{q:"What if a client doesn\u2019t know where to start?",a:"Then we start with discovery. A few weeks looking at the business, the users and the system, and they leave with clear priorities and next steps."},mx3:{q:"What if the deadline is impossible?",a:"We\u2019ve been there many times. A senior squad takes the hardest part within days, and the client\u2019s own team keeps the rest of the roadmap moving."},mx4:{q:"Do you build products of your own?",a:"We do. Munhealth is an AI-native health product we built and co-own with its founder. Jellyfish Labs was incubated here too, then spun off as its own startup."},mx5:{q:"What do clients say about you?",a:"Eduardo Nader, who founded Mercado Eletr\u00f4nico, said it best: \u201cEasy to work with, very hard to replace.\u201d"}});let v={tech:"https://www.gtlogic.com/tech",design:"https://www.gtlogic.com/design",people:"https://www.gtlogic.com/people",services:"https://www.gtlogic.com/services",home:"https://www.gtlogic.com/"},M=[{id:"paola",label:"Paola",role:"Senior Administrative Manager",intro:"Hi, I\u2019m Paola, Senior Administrative Manager at GT and your guide. Welcome to GT! This is your turn to interview us. I can help you explore careers and life here, then introduce you to the team.",topics:["roles","office","perks","process","pg4","pg2","salary"]},{id:"carla",label:"Carla",role:"Staff UX/UI Designer",intro:"Hi, I\u2019m Carla, Staff UX/UI Designer at GT. Curious about design here? Ask me how we move from understanding people to shaping and testing a product.",topics:["ca5", "ca6", "ca34", "ca10", "ca26", "ca19", "ca35", "ca1", "ca2", "ca3", "ca4", "ca7", "ca8", "ca9", "ca11", "ca12", "ca13", "ca14", "ca15", "ca16", "ca17", "ca18", "ca20", "ca21", "ca22", "ca23", "ca24", "ca25", "ca27", "ca28", "ca29", "ca30", "ca31", "ca32", "ca33", "ca36", "ca37", "ca38"]},{id:"khaled",label:"Khaled",role:"Principal Engineer",intro:"Hey, I\u2019m Khaled, Principal Engineer at gtlogic. Ask me what you\u2019d work on, how we use AI agents and what good code looks like here.",topics:["khWork", "khAgents", "khAI", "khExpect", "khReady", "khCode", "khReview", "khKnow", "khBesides", "khLibrary", "khDisagree", "khGrow"]},{id:"teddy",label:"Teddy",role:"CTO",intro:"Hi, I\u2019m Teddy, GT\u2019s CTO. Ask me how we build, how we work with AI agents or how we keep our engineering standards strong.",topics:["td1","td2","td6","td8","td9","khCode","workflow","khReview","khReady","td3","td4","td5","td7","td10"]},{id:"joey",label:"Joey",role:"CEO",intro:"Hi, I\u2019m Joey. Want to know what brought GT together, what we value or where our work fits? Let\u2019s start there.",topics:["jy1","jy4","jy5","jy9","jy2","jy7","jy8","jy3","jy6","jy10","jy11"]},{id:"maroun",label:"Maroun",role:"Partner, Growth & Strategy",intro:"Hi, I\u2019m Maroun. I look after growth, strategy and ventures at gtlogic. Ask me who we work with, how our partnerships run and what you could be working on.",topics:["mrWhat", "mrWho", "mrHow", "mrBuild", "mrAI", "mrVenture", "mrProof", "mrStart","mx1","mx2","mx3","mx4","mx5"]}],P=Yf(L,M),F="paola",O=null,B=new Map,N=new Map(r.actors.map(k=>[k.userData.id,k])),G=Gf(M.map(k=>N.get(k.id)),i),J=[...c.children].filter(k=>!["entry-screen","loading","error"].includes(k.id));for(let k of J)k.inert=!0;l("enter-game").disabled=!1,l("entry-button-label").textContent="Step inside",document.body.dataset.introOpen="true",l("enter-game").onclick=()=>{for(let W of J)W.inert=!1;c.classList.remove("intro-active"),c.classList.add("entered");let k=l("entry-screen");C?k.hidden=!0:(k.classList.add("leaving"),setTimeout(()=>{k.hidden=!0,k.classList.remove("leaving")},900)),document.body.dataset.introOpen="false",setTimeout(()=>{document.body.dataset.introOpen==="false"&&(Ae(null,"paola"),r.startWave())},C?0:700)};let q=t.zoom;function se(){if(l("entry-screen").hidden){f&&(f=!1,l("chat").hidden=!0,c.classList.remove("chat-open"),r.setTalking(!1)),y=null,x=null,I.clear(),t.position.copy(a.position),n.target.copy(a.target),t.zoom=q,t.updateProjectionMatrix(),n.update(),Qe.closeCard(!0),r.setFocus(null);for(let k of J)k.inert=!0;c.classList.add("intro-active"),c.classList.remove("entered"),l("entry-screen").classList.remove("leaving"),l("entry-screen").hidden=!1,l("enter-game").disabled=!1,l("entry-button-label").textContent="Step inside",document.body.dataset.introOpen="true",o()}}window.__gtInterviewExit=()=>{K&&l("return-visitor").click(),l("character-choice").hidden=!0,l("instructions").hidden=!0,r.stopWave(),se()};window.addEventListener("pageshow",k=>{k.persisted&&se()});let _e=k=>M.find(W=>W.id===k);for(let[k,W]of M.entries()){let Se=document.createElement("button");Se.type="button",Se.setAttribute("aria-label","Meet "+W.label),Se.setAttribute("aria-pressed",String(W.id===F)),Se.title=W.label+" \xB7 "+W.role,Se.dataset.character=W.id;let ne=document.createElement("span");ne.className="portrait-ring";let Ne=document.createElement("img");Ne.src=G[W.id],Ne.alt="",ne.append(Ne);let Be=document.createElement("span");Be.className="avatar-name",Be.textContent=W.label,Se.append(ne,Be),l("character-nav").append(Se),Se.onclick=()=>Ge(W.id),Se.onkeydown=rt=>{if(rt.key==="ArrowRight"||rt.key==="ArrowLeft"){rt.preventDefault();let Ft=(k+(rt.key==="ArrowRight"?1:-1)+M.length)%M.length;l("character-nav").children[Ft].focus({preventScroll:!0})}}}function ce(k){F=k;let W=_e(k);for(let Se of l("character-nav").children)Se.setAttribute("aria-pressed",String(Se.dataset.character===k));document.body.dataset.selectedCharacter=k,l("selected-name").textContent=W.label,l("selected-role").textContent=W.role,l("play-person").textContent="Play as "+W.label+" \u2192",l("ask-person").textContent="Ask "+W.label+" \u2197",l("choice-portrait").src=G[k]}function Ge(k){f&&Ue(),Qe.closeCard(!1),ce(k),r.setFocus(k),l("character-choice").hidden=!1,o()}l("choice-close").onclick=()=>{l("character-choice").hidden=!0,f||r.setFocus(null)},l("ask-person").onclick=()=>Ae(null,F);function $e(k){let __gal=k.text.indexOf("[[gallery]]")>=0;__gal&&(k=Object.assign({},k,{text:window.__gtOfficePhotos&&window.__gtOfficePhotos.length?k.text.replace("[[gallery]]",""):"Our office is in Beirut, from the lounge with the fireplace to where the work happens. Walk around this one to get a feel for it."}),__gal=window.__gtOfficePhotos&&window.__gtOfficePhotos.length>0);let W=document.createElement("div");if(W.className="message "+k.who,k.text.split("hello@gtlogic.com").forEach((ne,Ne)=>{if(Ne){let Be=document.createElement("a");Be.href="mailto:hello@gtlogic.com",Be.textContent="hello@gtlogic.com",W.append(Be)}ne.split("@wearegtlogic").forEach((x,y)=>{if(y){let a=document.createElement("a");a.href="https://www.instagram.com/wearegtlogic/",a.target="_blank",a.rel="noopener",a.textContent="@wearegtlogic",W.append(a)}W.append(document.createTextNode(x))})}),k.source){let ne=document.createElement("a");ne.className="answer-source",ne.href=v[k.source],ne.target="_blank",ne.rel="noopener",ne.textContent="Read on GT\u2019s website \u2197",W.append(ne)}__gal&&window.__gtOfficeGallery&&W.append(window.__gtOfficeGallery()),l("messages").append(W),l("messages").scrollTop=l("messages").scrollHeight}function ee(k,W="paola",Se=null){let ne={text:k,who:W,source:Se};B.has(F)||B.set(F,[]),B.get(F).push(ne),$e(ne)}function Ie(k=P.start(F).suggestions){let __b=l("suggestions"),__t=document.createElement("div");__b.replaceChildren(),__b.setAttribute("role","group"),__b.setAttribute("aria-label","Suggested questions"),__t.className="sg-track";let __c=document.createElement("span");__c.className="followup-caption",__c.textContent="KEEP THE CONVERSATION GOING",__b.append(__c);for(let Se of k){let ne=document.createElement("button");ne.type="button",ne.className="sg-item",ne.textContent=Se.label,ne.onclick=()=>Se.topic.startsWith("go:")?__go(Se.topic.slice(3),Se.ask):bt(Se.topic,!0,Se.label),__t.append(ne)}__b.append(__t);let __a=[-1,1].map(d=>{let x=document.createElement("button");x.type="button",x.className="sg-arrow "+(d<0?"is-prev":"is-next"),x.setAttribute("aria-label",d<0?"Previous suggestions":"More suggestions"),x.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(d<0?"M10 3.5L5.5 8l4.5 4.5":"M6 3.5L10.5 8 6 12.5")+'"/></svg>',x.onclick=()=>__t.scrollBy({left:d*Math.max(160,__t.clientWidth*.7),behavior:C?"auto":"smooth"}),__b.append(x);return x}),__u=()=>{__a[0].hidden=__t.scrollLeft<4,__a[1].hidden=__t.scrollLeft+__t.clientWidth>__t.scrollWidth-4};__t.addEventListener("scroll",__u,{passive:!0}),__u();try{window.__sgRO&&window.__sgRO.disconnect(),(window.__sgRO=new ResizeObserver(__u)).observe(__t)}catch{}l("messages").scrollTop=l("messages").scrollHeight}function te(k){E.add(k)}function $(k,W,Se,ne=1150){x={from:t.position.clone(),to:k.clone(),a:n.target.clone(),b:W.clone(),z0:t.zoom,z1:Se,start:performance.now(),dur:ne},C&&(t.position.copy(k),n.target.copy(W),t.zoom=Se,t.updateProjectionMatrix(),x=null,n.update()),o()}function Ae(k,W="paola"){r.stopWave();let Se=F!==W;ce(W),l("character-choice").hidden=!0;let ne=_e(W);if(f||(y=ve||{position:t.position.clone(),target:n.target.clone(),zoom:t.zoom}),Qe.closeCard(!0),u.clientWidth>550&&(!f||Se)){let Be=new A(1,0,0).applyQuaternion(t.quaternion),rt=N.get(W).position.clone().addScaledVector(Be,3.2);rt.y=.85,$(rt.clone().add(t.position.clone().sub(n.target)),rt,1.7)}d=document.activeElement,f=!0,l("chat").hidden=!1,c.classList.add("chat-open"),r.setTalking(W),r.setFocus(W),Qe.meet(W),l("chat-name").textContent=ne.label,l("chat-role").textContent=ne.role,l("chat").setAttribute("aria-label","Chat with "+ne.label),l("question").placeholder="Ask "+ne.label+" a question\u2026",document.querySelector('label[for="question"]').textContent="Ask "+ne.label+" about GT";let Ne=document.createElement("img");Ne.src=G[W],Ne.alt="",l("chat-portrait").replaceChildren(Ne),l("messages").replaceChildren(),B.has(W)?B.get(W).forEach($e):ee(P.start(W).intro),Ie(),te("meet"),l("chat-close").focus({preventScroll:!0}),k&&bt(k,!0),o()}function Ue(k){y&&k!==!0&&$(y.position,y.target,y.zoom),f=!1,Ce++,l("chat").hidden=!0,c.classList.remove("chat-open"),r.setTalking(!1),r.setFocus(null),d?.focus({preventScroll:!0}),Qe.afterChat(),o()}let Ce=0;function __go(id,ask){Ae(null,id),ask&&(ee(ask,"user"),st(P.reply(id,{text:ask,final:!0})))}function st(k){if(k.go)return __go(k.go,k.ask);r.stopWave();let W=F,Se=++Ce,ne={text:k.answer,who:"paola",source:k.source},Ne=()=>{B.has(W)||B.set(W,[]),B.get(W).push(ne),k.tag&&te(k.tag),f&&F===W&&Se===Ce&&($e(ne),Ie(k.suggestions),l("suggestions").classList.remove("waiting"))};if(C){Ne();return}let Be=document.createElement("div");Be.className="message paola typing",Be.setAttribute("aria-hidden","true"),Be.innerHTML="<i></i><i></i><i></i>",l("messages").append(Be),l("messages").scrollTop=l("messages").scrollHeight,l("suggestions").classList.add("waiting"),setTimeout(()=>{Be.remove(),Ne()},Math.min(1250,420+k.answer.length*2.4))}function bt(k,W,Se){W&&ee(Se||L[k]?.q||k,"user"),st(P.reply(F,{topic:k}))}l("meet").onclick=()=>Ae(null,"paola"),l("chat-close").onclick=()=>Ue(),l("question").addEventListener("input",()=>r.stopWave()),l("chat-form").onsubmit=k=>{k.preventDefault();let W=l("question").value.trim();W&&(ee(W,"user"),l("question").value="",st(P.reply(F,{text:W})))},l("help").onclick=()=>{l("instructions").hidden=!l("instructions").hidden},l("help-close").onclick=()=>{l("instructions").hidden=!0},n.addEventListener("start",()=>{x=null});function D(k){clearTimeout(S),l("toast").textContent=k,l("toast").classList.add("visible"),S=setTimeout(()=>l("toast").classList.remove("visible"),3800)}let __R=.26,__ob=[["r",-8.2,-5,-1.95,-4.06],["r",-1.62,-5,-.58,-3.98],["r",-6.59,-2.3,-2.61,-.76],["e",-5.93,-.38,.27,.27],["e",-4.61,-.38,.27,.27],["e",-3.29,-.38,.27,.27],["r",1.59,-3.76,6.45,-2.65],["r",1.82,-1.16,4.42,.06],["e",2.6,3.35,2.49,1.35],["e",3.25,4.5,.4,.4],["e",1.15,2.1,.4,.4],["e",.05,3.45,.4,.4],["r",-7.71,-.18,-6.6,1.88],["r",6.97,-4.95,8,-4.07],["r",7.75,-3.7,8.2,-3.2],["r",-.51,-4.8,.41,-3.77],["e",-7.6,-2.94,.52,.52],["e",1.1,-3.9,.48,.48],["r",.28,-.18,1.67,.32]];
function le(k,W){return k>-7.9&&k<7.55&&W>-4.7&&W<6.55&&!__ob.some(q=>{if(q[0]==="e"){let x=(k-q[1])/(q[3]+__R),y=(W-q[2])/(q[4]+__R);return x*x+y*y<1}let x=Math.max(q[1]-k,0,k-q[3]),y=Math.max(q[2]-W,0,W-q[4]);return x*x+y*y<__R*__R})}
function __near(x,z,who,all){return r.actors.find(q=>q!==who&&q.visible!==!1&&(all||!q.userData.taskWalking)&&Math.hypot(q.position.x-x,q.position.z-z)<(q.userData.pose==="floor"?.62:.52))}
function __free(x,z,who){return le(x,z)&&!__near(x,z,who)}
function __snap(x,z,ok,max=.9){if(ok(x,z))return[x,z];for(let d=.08;d<=max;d+=.08)for(let a=0;a<24;a++){let q=[x+Math.cos(a*Math.PI/12)*d,z+Math.sin(a*Math.PI/12)*d];if(ok(...q))return q}return null}
function __clear(a,b,ok){let d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/.06);for(let m=1;m<=n;m++)if(!ok(a[0]+(b[0]-a[0])*m/n,a[1]+(b[1]-a[1])*m/n))return!1;return!0}
function __route(k,W,ok){let S=.2,X0=-7.9,Z0=-4.7,NX=78,NZ=57,A0=__snap(W.position.x,W.position.z,ok,1.2),B0=__snap(k.x,k.z,ok,1.2);if(!A0||!B0)return null;if(__clear(A0,B0,ok))return[A0,B0];
let P=(x,z)=>[X0+x*S,Z0+z*S],G0=new Float32Array(NX*NZ).fill(1/0),fr=new Int32Array(NX*NZ).fill(-1),dn=new Uint8Array(NX*NZ),wk=new Int8Array(NX*NZ).fill(-1),W0=n=>wk[n]<0?wk[n]=ok(...P(n%NX,n/NX|0))?1:0:wk[n],
cell=q=>{let bx=Math.round((q[0]-X0)/S),bz=Math.round((q[1]-Z0)/S),be=-1,bd=1/0;for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){let x=bx+dx,z=bz+dz;if(x<0||z<0||x>=NX||z>=NZ)continue;let n=z*NX+x,c=P(x,z),d=Math.hypot(c[0]-q[0],c[1]-q[1]);if(d<bd&&W0(n)&&__clear(q,c,ok))bd=d,be=n}return be},a=cell(A0),b=cell(B0);if(a<0||b<0)return null;
let hx=b%NX,hz=b/NX|0,hp=[],put=(n,f)=>{let c=hp.length;for(hp.push([f,n]);c;){let p=c-1>>1;if(hp[p][0]<=f)break;hp[c]=hp[p],c=p}hp[c]=[f,n]},get=()=>{let t=hp[0],l=hp.pop();if(hp.length){let c=0;for(;;){let q=2*c+1;if(q>=hp.length)break;q+1<hp.length&&hp[q+1][0]<hp[q][0]&&q++;if(hp[q][0]>=l[0])break;hp[c]=hp[q],c=q}hp[c]=l}return t};
G0[a]=0,put(a,0);for(;hp.length;){let n=get()[1];if(dn[n])continue;if(n===b)break;dn[n]=1;let x=n%NX,z=n/NX|0;for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){if(!dx&&!dz)continue;let X=x+dx,Z=z+dz;if(X<0||Z<0||X>=NX||Z>=NZ)continue;let m=Z*NX+X;if(dn[m]||!W0(m)||dx&&dz&&(!W0(z*NX+X)||!W0(Z*NX+x)))continue;let c=G0[n]+(dx&&dz?1.4142:1);c<G0[m]&&(G0[m]=c,fr[m]=n,put(m,c+Math.hypot(X-hx,Z-hz)))}}
if(fr[b]<0&&a!==b)return null;let L0=[B0];for(let n=b;n>=0;n=fr[n])L0.push(P(n%NX,n/NX|0));L0.push(A0),L0.reverse();let o=[L0[0]],c=0;for(;c<L0.length-1;){let n=L0.length-1;for(;n>c+1&&!__clear(L0[c],L0[n],ok);)n--;o.push(L0[n]),c=n}return o}
function R(k,W=r.visitor){let q=__route(k,W,(x,z)=>__free(x,z,W))||__route(k,W,le);return q?q.slice(1):[]}
let b=[{id:"desk-near",types:["work","sit"],pose:"work",pos:[3.25,0,4.5],approach:[4,0,5.05],chair:"Near workstation chair",yaw:Math.PI},{id:"desk-left",types:["work","sit"],pose:"work",pos:[.05,0,3.45],approach:[-.6,0,4.15],chair:"Left workstation chair",yaw:Math.PI/2},{id:"desk-far",types:["work","sit"],pose:"work",pos:[1.15,0,2.1],approach:[.4,0,1.55],chair:"Far workstation chair",yaw:0},{id:"sofa-left",types:["sit","rest"],pose:"talk",pos:[2.62,0,-2.94],approach:[2.62,0,-1.9],yaw:.3},{id:"sofa-right",types:["sit","rest"],pose:"talk",pos:[5.42,0,-2.94],approach:[5.42,0,-1.9],yaw:-.3},{id:"white-sofa",types:["sit","rest"],pose:"relax",pos:[-6.9,0,.85],approach:[-5.95,0,.85],yaw:Math.PI/2},{id:"stool-left",types:["eat"],pose:"stool",pos:[-5.93,0,-.38],approach:[-5.93,0,.45],yaw:Math.PI},{id:"stool-mid",types:["eat"],pose:"stool",pos:[-4.61,0,-.38],approach:[-4.61,0,.45],yaw:Math.PI},{id:"stool-right",types:["eat"],pose:"stool",pos:[-3.29,0,-.38],approach:[-3.29,0,.45],yaw:Math.PI},{id:"arcade",types:["arcade"],pose:"arcade",pos:[-.05,0,-3.4],approach:[-.05,0,-2.85],yaw:Math.PI-.12},{id:"pet-spot",types:["pets"],pose:"floor",pos:[.05,.025,-.05],approach:[-.65,0,-.05],yaw:.05}],V=new Map(b.map(k=>[k.id,k])),j={teddy:"desk-near",maroun:"sofa-left",joey:"stool-mid",khaled:"arcade",carla:"pet-spot"};for(let k of r.actors)k.userData.station=j[k.userData.id]||null;let oe=new Map,K=!1;function ze(k,W){return r.actors.find(Se=>Se!==W&&(Se.userData.station===k.id||Se.userData.reservedStation===k.id))}function ye(k){l("activity-status").textContent=k}function We(k){k.userData.station&&(k.userData.lastStation=k.userData.station),k.userData.station=null,k.userData.reservedStation=null}function we(k,{station:W=null,point:Se=null,activity:ne=null}={}){let Ne=oe.get(k.userData.id),Be=V.get(k.userData.station),rt=Be?new A(...Be.approach):Ne?.phase==="egress"?Ne.to.clone():Ne?.phase==="settle"?new A(...Ne.station.approach):null;We(k);let Ft=W?new A(...W.approach):Se.clone();W&&(k.userData.reservedStation=W.id);let Pt={station:W,target:Ft,activity:ne,phase:"walking",path:[],from:null,to:null,start:g};k.userData.pose!=="stand"||rt?(Pt.phase="egress",Pt.seat=Be||(Ne&&!Ne.stood?Ne.seat||(Ne.phase==="settle"?Ne.station:null):null),Pt.yaw=k.rotation.y,Pt.to=rt||k.position.clone().setY(0)):Pt.path=R(Ft,k),oe.set(k.userData.id,Pt),k===r.visitor&&ye(W?"Walking to "+({work:"work",eat:"eat",sit:"sit down",rest:"rest",arcade:"the arcade",pets:"the dog"}[ne]||"the seat"):"Exploring"),o()}function ge(k){let W=V.get(k.userData.station),Se=W?new A(...W.approach):k.position.clone().setY(0);we(k,{point:Se,activity:"walk"})}function Pe(k){let W=N.get(k);W&&(r.stopWave(),I.clear(),Qe.closeCard(!1),r.setControlled(W),r.setFocus(null),K=!0,l("character-choice").hidden=!0,c.classList.add("is-playing"),document.querySelectorAll("[data-activity]").forEach(Se=>Se.setAttribute("aria-pressed",String(Se.dataset.activity==="walk"))),l("play-bar").hidden=!K,l("playing-name").textContent="Playing as "+W.userData.name,f&&Ue(),ge(W),D("You\u2019re playing as "+W.userData.name+". Click the floor, or choose an activity."),document.body.dataset.controlledCharacter=k,u.focus({preventScroll:!0}))}l("play-person").onclick=()=>Pe(F),l("return-visitor").onclick=()=>{I.clear(),K=!1,r.setPlaying(!1),l("play-bar").hidden=!0,c.classList.remove("is-playing"),$(a.position,a.target,1),D("Select anyone to ask a question or play.")};function tt(k){let W=r.visitor;if(k==="walk"){document.querySelectorAll("[data-activity]").forEach(Be=>Be.setAttribute("aria-pressed",String(Be.dataset.activity==="walk"))),ge(W);return}let Se=b.filter(Be=>Be.types.includes(k));Se.sort((Be,rt)=>{let Ft=Pt=>ze(Pt,W)?1e3:0;return Ft(Be)+W.position.distanceTo(new A(...Be.approach))-Ft(rt)-W.position.distanceTo(new A(...rt.approach))});let ne=Se[0];if(!ne)return;let Ne=ze(ne,W);if(Ne){let Be=V.get(W.userData.lastStation);if(Be&&Be.id!==ne.id&&!ze(Be,W))we(Ne,{station:Be,activity:Be.types[0]});else{let rt=[[-2,0,3.8],[-1.1,0,1.3],[-5.1,0,5.2],[6.4,0,1.5]].find(Ft=>le(Ft[0],Ft[2])&&!r.actors.some(Pt=>Pt!==Ne&&Pt.position.distanceTo(new A(...Ft))<.8));we(Ne,{point:new A(...rt||[-2,0,4.8])})}D(Ne.userData.name+" is making room.")}we(W,{station:ne,activity:k}),document.querySelectorAll("[data-activity]").forEach(Be=>Be.setAttribute("aria-pressed",String(Be.dataset.activity===k)))}document.querySelectorAll("[data-activity]").forEach(k=>k.onclick=()=>tt(k.dataset.activity));let He=e.getObjectByName("Open laptop");if(He)for(let[k,W,Se]of[["Left work laptop",[.61,.933,3.45],-Math.PI/2],["Far work laptop",[1.15,.933,2.63],Math.PI]]){let ne=He.clone(!0);ne.name=k,ne.position.set(...W),ne.rotation.set(0,Se,0),e.add(ne)}let ve=null,Qe=Kf({hero:c,view:u,camera:t,people:M,toast:D,onSpot(k){let W=f?y:null;f&&Ue(!0),l("character-choice").hidden=!0,r.setFocus(null),ve||(ve=W||{position:t.position.clone(),target:n.target.clone(),zoom:t.zoom});let Se=k.v.clone();Se.y=Math.min(Se.y,1.2);let ne=ve.position.clone().sub(ve.target);$(Se.clone().add(ne),Se,1.45)},onSpotClose(k){ve&&!k&&$(ve.position,ve.target,ve.zoom),ve=null}}),U=new Vo,me=new ie,Ee=new An(new A(0,1,0),0),Le=null;i.domElement.addEventListener("pointerdown",k=>{Le=[k.clientX,k.clientY]}),i.domElement.addEventListener("pointerup",k=>{if(!Le||Math.hypot(k.clientX-Le[0],k.clientY-Le[1])>6)return;Le=null;let W=i.domElement.getBoundingClientRect();me.set((k.clientX-W.left)/W.width*2-1,-(k.clientY-W.top)/W.height*2+1),U.setFromCamera(me,t);let Se=U.intersectObject(r.cast,!0).find(Ne=>Ne.object.userData.actorId&&N.has(Ne.object.userData.actorId));if(Se){let Ne=Se.object.userData.actorId;Ge(Ne);return}if(f||!K)return;l("character-choice").hidden=!0,document.querySelectorAll("[data-activity]").forEach(Ne=>Ne.setAttribute("aria-pressed",String(Ne.dataset.activity==="walk")));let ne=new A;if(U.ray.intersectPlane(Ee,ne)){let __c=__snap(ne.x,ne.z,(x,z)=>__free(x,z,r.visitor),1.3);if(!__c){D("Try a clear spot on the floor.");return}ne.x=__c[0],ne.z=__c[1];if(!r.visitor.userData.station&&!oe.has(r.visitor.userData.id)&&!__route(ne,r.visitor,le)){D("There’s no way through to that spot. Try another one.");return}we(r.visitor,{point:ne}),u.focus({preventScroll:!0})}}),i.domElement.addEventListener("pointermove",k=>{if(k.pointerType==="touch")return;let W=i.domElement.getBoundingClientRect();me.set((k.clientX-W.left)/W.width*2-1,-(k.clientY-W.top)/W.height*2+1),U.setFromCamera(me,t),O=U.intersectObject(r.cast,!0).find(ne=>N.has(ne.object.userData.actorId))?.object.userData.actorId||null,r.setHover(O),l("paola-label").hidden=!O,i.domElement.style.cursor=O?"pointer":"grab",O&&(l("paola-label").querySelector("b").textContent=_e(O).label),o()}),i.domElement.addEventListener("pointerleave",()=>{O=null,r.setHover(null),l("paola-label").hidden=!0,o()}),l("tour").onclick=()=>{f&&Ue(),l("character-choice").hidden=!0;let k=[{id:"paola",text:"I\u2019m Paola, Senior Administrative Manager at GT and your guide. Choose Ask to start a conversation, or Play to explore as a teammate."},{id:"carla",text:"Meet Carla, Staff UX/UI Designer. Ask about user research, design and how the team learns."},{id:"khaled",text:"Meet Khaled, Principal Engineer. Ask about the engineering workflow, code quality and engineering roles."},{id:"teddy",text:"Meet Teddy, our CTO and a developer. Ask how GT keeps its engineering standards strong."},{id:"joey",text:"Meet Joey, our CEO. Ask what brought GT together and what the team values."},{id:"maroun",text:"Meet Maroun, Partner, Growth & Strategy. Ask about client partnerships and the products GT builds."}],W=k[p++%k.length];Ge(W.id);let Se=N.get(W.id).position.clone();Se.y=.7,$(Se.clone().add(a.position.clone().sub(a.target)),Se,1.5),r.setFocus(W.id),D(W.text),l("tour").firstChild.textContent=p%k.length?"Next stop ":"Take a tour "},document.addEventListener("keydown",k=>{if(k.key==="Escape"&&f){Ue();return}if(k.key==="Escape"&&Qe.open){Qe.closeCard(!1);return}if(!(document.activeElement!==u||f||!K)){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d"].includes(k.key)){k.preventDefault(),document.querySelectorAll("[data-activity]").forEach(ne=>ne.setAttribute("aria-pressed",String(ne.dataset.activity==="walk"))),I.add(k.key);let W=r.visitor,Se=oe.get(W.userData.id);W.userData.station?ge(W):Se&&Se.phase!=="egress"&&(oe.delete(W.userData.id),W.userData.reservedStation=null,dc(W,"stand",!1))}k.key==="Enter"&&Ge(r.visitor.userData.id)}}),document.addEventListener("keyup",k=>I.delete(k.key)),window.addEventListener("blur",()=>I.clear());let fe=new A;function he(k,W,Se){fe.copy(W.position),fe.y+=Se,fe.project(t);let ne=u.getBoundingClientRect(),Ne=c.getBoundingClientRect();k.style.left=ne.left-Ne.left+(fe.x*.5+.5)*ne.width+"px",k.style.top=ne.top-Ne.top+(-fe.y*.5+.5)*ne.height+"px",k.style.visibility=fe.z>1?"hidden":"visible"}function Ve(k){return k*k*(3-2*k)}function Ye(k){return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2}let __ch=new Map(b.filter(q=>q.chair).map(q=>{let m=e.getObjectByName(q.chair);return[q.id,m&&{m,home:m.rotation.y,busy:!1}]}));
function __ang(a,c){return((c-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI}
function __out(q){return Math.atan2(q.approach[0]-q.pos[0],q.approach[2]-q.pos[2])}
function pt(k){for(let q of r.actors)q.userData.taskWalking=!1;for(let q of __ch.values())q&&(q.busy=!1);let W=!1;
for(let[Se,ne]of oe){let Ne=Se==="visitor"?r.defaultVisitor:N.get(Se);if(!Ne)continue;let Be=!1,T=g-ne.start,qs=t=>Ve(Math.max(0,Math.min(1,t)));
if(ne.phase==="egress"){let q=ne.seat,c=q&&__ch.get(q.id),t0=c?.5:0;c&&(c.busy=!0);Be=!0;
if(c&&T<t0){let y=ne.yaw+__ang(ne.yaw,__out(q))*qs(T/t0);Ne.rotation.y=y,c.m.rotation.y=y-Math.PI}
else{if(!ne.stood){ne.stood=!0,ne.from=Ne.position.clone(),c&&(Ne.rotation.y=__out(q),c.m.rotation.y=__out(q)-Math.PI),dc(Ne,"stand",h&&!C)}let rt=Math.min(1,(T-t0)/.55);Ne.position.lerpVectors(ne.from,ne.to,Ve(rt)),rt===1&&(ne.phase="walking",ne.path=R(ne.target,Ne))}}
else if(ne.phase==="settle"){let q=ne.station,c=__ch.get(q.id),y1=c?__out(q):q.yaw;Be=!0,c&&(c.busy=!0);
if(T<.35){let t=qs(T/.35);Ne.rotation.y=ne.yaw+__ang(ne.yaw,y1)*t,c&&(c.m.rotation.y=ne.cy+__ang(ne.cy,y1-Math.PI)*t)}
else{if(!ne.sat){ne.sat=!0,Ne.rotation.y=y1,c&&(c.m.rotation.y=y1-Math.PI),dc(Ne,ne.activity==="rest"?"relax":ne.activity==="sit"?"talk":q.pose,h&&!C)}let rt=Math.min(1,(T-.35)/.55);Ne.position.lerpVectors(ne.from,ne.to,Ve(rt));let t2=c?Math.min(1,(T-.95)/.6):1;if(c&&t2>0){let y=y1+__ang(y1,q.yaw)*qs(t2);Ne.rotation.y=y,c.m.rotation.y=y-Math.PI}
rt===1&&t2===1&&(Ne.userData.station=q.id,Ne.userData.reservedStation=null,oe.delete(Se),Ne===r.visitor&&ye({work:"Working",sit:"Sitting",rest:"Resting",eat:"Eating",arcade:"Playing arcade",pets:"Petting the dog"}[ne.activity]||"Sitting"))}}
else if(ne.path.length){let[rt,Ft]=ne.path[0],Pt=new A(rt-Ne.position.x,0,Ft-Ne.position.z),zt=Pt.length();Be=!0;if(zt<.04)ne.path.shift();else{Pt.normalize();let st=Math.min(zt,k*2),nx=Ne.position.x+Pt.x*st,nz=Ne.position.z+Pt.z*st,o=(ne.tries||0)<4&&r.actors.find(q=>q!==Ne&&Math.hypot(q.position.x-nx,q.position.z-nz)<.5&&(q.position.x-Ne.position.x)*Pt.x+(q.position.z-Ne.position.z)*Pt.z>0),m=o&&oe.get(o.userData.id);
if(o&&m&&m.phase==="walking"&&m.path.length&&(ne.wait||0)<1.2&&o.userData.id<Ne.userData.id)ne.wait=(ne.wait||0)+k;
else if(o&&!(g<(ne.again||0))){ne.again=g+.4,ne.tries=(ne.tries||0)+1,ne.wait=0;let p=R(ne.target,Ne);p.length&&(ne.path=p)}
else{Ne.position.x=nx,Ne.position.z=nz}
if(!(ne.wait>0&&o)){let d=__ang(Ne.rotation.y,Math.atan2(Pt.x,Pt.z));Ne.rotation.y+=d*Math.min(1,k*11);Ne.userData.taskWalking=!0}W=!0;continue}}
else if(ne.station){if(Ne.position.distanceTo(ne.target)>.6){Ne.userData.reservedStation=null,oe.delete(Se),Ne===r.visitor&&D("That spot is hard to reach. Try another activity.");continue}ne.phase="settle",ne.from=Ne.position.clone(),ne.to=new A(...ne.station.pos),ne.start=g,ne.yaw=Ne.rotation.y,ne.cy=__ch.get(ne.station.id)?.m.rotation.y||0,Be=!0}
else oe.delete(Se),Ne===r.visitor&&ye("Exploring");
Be&&(W=!0)}
for(let[id,q]of __ch){if(!q||q.busy||r.actors.some(a=>a.userData.station===id))continue;let d=__ang(q.m.rotation.y,q.home);Math.abs(d)>.004&&(q.m.rotation.y+=d*Math.min(1,k*5),W=!0)}
return W}function xt(k){if(x){let Be=Math.min(1,(k-x.start)/x.dur),rt=Ye(Be);t.position.lerpVectors(x.from,x.to,rt),n.target.lerpVectors(x.a,x.b,rt),t.zoom=ki.lerp(x.z0,x.z1,rt),t.updateProjectionMatrix(),Be===1&&(x=null)}let W=Math.min(.05,_?(k-_)/1e3:0);_=k,(h||oe.size||I.size)&&(g+=W);let Se=pt(W),ne=r.visitor,Ne=ne.position;if(ne.userData.manualWalking=!1,K&&!f&&!oe.has(ne.userData.id)){let Be=(I.has("ArrowDown")||I.has("s")?1:0)-(I.has("ArrowUp")||I.has("w")?1:0),rt=(I.has("ArrowRight")||I.has("d")?1:0)-(I.has("ArrowLeft")||I.has("a")?1:0);if(rt||Be){let Ft=Math.hypot(rt,Be),Pt=Ne.x+rt/Ft*W*2.2,zt=Ne.z+Be/Ft*W*2.2;{let ok=(x,z)=>le(x,z)&&!__near(x,z,ne,!0),to=ok(Pt,zt)?[Pt,zt]:ok(Pt,Ne.z)&&rt?[Pt,Ne.z]:ok(Ne.x,zt)&&Be?[Ne.x,zt]:null;if(to){let a=Math.atan2(to[0]-Ne.x,to[1]-Ne.z);Ne.set(to[0],0,to[1]),ne.rotation.y+=__ang(ne.rotation.y,a)*Math.min(1,W*11),ne.userData.manualWalking=!0,Se=!0}}}}return r.setWalking((ne.userData.taskWalking||ne.userData.manualWalking)&&!ne.userData.station),r.update(g,h||Se),Se&&(i.shadowMap.needsUpdate=!0),O&&he(l("paola-label"),N.get(O),1.95),Qe.update(),document.body.dataset.teamState=JSON.stringify(r.actors.map(Be=>({id:Be.userData.id,name:Be.userData.name,role:Be.userData.config.role,pose:Be.userData.pose,station:Be.userData.station,reserved:Be.userData.reservedStation,pos:Be.position.toArray().map(rt=>+rt.toFixed(3))}))),document.body.dataset.playerPosition=JSON.stringify({x:+Ne.x.toFixed(3),z:+Ne.z.toFixed(3)}),document.body.dataset.controlledCharacter=ne.userData.id,document.body.dataset.activity=ne.userData.station||"walk",document.body.dataset.activeTasks=String(oe.size),document.body.dataset.gameTime=g.toFixed(2),document.body.dataset.walking=String(Se),document.body.dataset.motion=String(h),document.body.dataset.chatOpen=String(f),h||Se||oe.size>0||!!x}return{update:xt,openChat:Ae,closeChat:Ue}}var Jf={type:"change"},eu={type:"start"},Qf={type:"end"},fc=new di,$f=new An,Sx=Math.cos(70*ki.DEG2RAD),tn=new A,Nn=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qh=1e-6,pc=class extends Go{constructor(e,t=null){super(e,t),this.state=It.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:Qi.ROTATE,TWO:Qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Sn,this._lastTargetPosition=new A,this._quat=new Sn().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xr,this._sphericalDelta=new xr,this._scale=1,this._panOffset=new A,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new A,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wx.bind(this),this._onPointerDown=Tx.bind(this),this._onPointerUp=Ex.bind(this),this._onContextMenu=Dx.bind(this),this._onMouseWheel=Cx.bind(this),this._onKeyDown=Ix.bind(this),this._onTouchStart=Px.bind(this),this._onTouchMove=Lx.bind(this),this._onMouseDown=Ax.bind(this),this._onMouseMove=Rx.bind(this),this._interceptControlDown=Nx.bind(this),this._interceptControlUp=Ux.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jf),this.update(),this.state=It.NONE}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),i<-Math.PI?i+=Nn:i>Math.PI&&(i-=Nn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=tn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fc.origin.copy(this.object.position),fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fc.direction))<Sx?this.object.lookAt(this.target):($f.setFromNormalAndCoplanarPoint(this.object.up,this.target),fc.intersectPlane($f,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qh||this._lastTargetPosition.distanceToSquared(this.target)>Qh?(this.dispatchEvent(Jf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Nn/60*this.autoRotateSpeed*e:Nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;tn.copy(i).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Tx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function wx(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Ex(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qf),this.state=It.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ax(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=It.DOLLY;break;case $i.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}break;case $i.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(eu)}function Rx(s){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Cx(s){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(s.preventDefault(),this.dispatchEvent(eu),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Qf))}function Ix(s){this.enabled!==!1&&this._handleKeyDown(s)}function Px(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Qi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=It.TOUCH_ROTATE;break;case Qi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case Qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=It.TOUCH_DOLLY_PAN;break;case Qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(eu)}function Lx(s){switch(this._trackPointer(s),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=It.NONE}}function Dx(s){this.enabled!==!1&&s.preventDefault()}function Nx(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ux(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tu(s,e){if(e===Ah)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Er||e===Ko){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Er)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var mc=class extends gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new bu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Fi.extractUrlBase(e);o=Fi.resolveURL(c,this.path)}else o=Fi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new yr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sp){try{o[_t.KHR_BINARY_GLTF]=new Su(e)}catch(h){i&&i(h);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Iu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case _t.KHR_MATERIALS_UNLIT:o[h]=new ou;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[h]=new Tu(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[h]=new wu;break;case _t.KHR_MESH_QUANTIZATION:o[h]=new Eu;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Fx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ru=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new qe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],cn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new si(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ii(u),c.distance=h;break;case"spot":c=new ko(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},ou=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return Gt}extendParams(e,t,n){let i=[];e.color=new qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(i)}},au=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},lu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},hu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ct)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(a[0],a[1],a[2],cn),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},mu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ct)),Promise.all(r)}},gu=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},xu=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},vu=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Mu=class{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},bu=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let _=new ot,m=new A,p=new Sn,S=new A(1,1,1),x=new _s(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&S.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,_.compose(m,p,S));for(let y in l)if(y==="_COLOR_0"){let C=l[y];x.instanceColor=new Zi(C.array,C.itemSize,C.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Nt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},sp="glTF",Qo=12,ep={JSON:1313821514,BIN:5130562},Su=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Qo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Qo,r=new DataView(e,Qo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===ep.JSON){let c=new Uint8Array(e,Qo+o,a);this.content=n.decode(c)}else if(l===ep.BIN){let c=Qo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Tu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Ru[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Ru[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Ur[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}h(d)},a,c,cn,f)})})}},wu=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Eu=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},gc=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,_=g-c,m=-2*d+3*f,p=d-f,S=1-m,x=p-f+h;for(let y=0;y!==a;y++){let C=o[_+y+a],E=o[_+y+l]*u,I=o[g+y+a],L=o[g+y]*u;r[y]=S*C+x*E+m*I+p*L}return r}},Ox=new Sn,Au=class extends gc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Ox.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tp={9728:ln,9729:bn,9984:Sl,9985:br,9986:Es,9987:oi},np={33071:li,33648:nr,10497:Bn},nu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ru={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Bx={CUBICSPLINE:void 0,LINEAR:ps,STEP:fs},iu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new mn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),s.DefaultMaterial}function Ls(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zx(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Hx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vx(s){let e,t=s.extensions&&s.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+su(t.attributes):e=s.indices+":"+su(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+su(s.targets[n]);return e}function su(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Cu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Wx=new ot,Iu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Fx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Ui(this.options.manager):this.textureLoader=new zo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ls(r,a,i),xi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Fi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=nu[i.type],a=Ur[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new qt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=nu[i.type],c=Ur[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(d&&d!==h){let p=Math.floor(f/d),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(S);x||(_=new c(a,p*d,i.count*d/u),x=new gs(_,d/u),t.cache.add(S,x)),m=new Yi(x,l,f%d/u,g)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),m=new qt(_,l,g);if(i.sparse!==void 0){let p=nu.SCALAR,S=Ur[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,C=new S(o[1],x,i.sparse.count*p),E=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new qt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,L=C.length;I<L;I++){let v=C[I];if(m.setX(v,E[I*l]),l>=2&&m.setY(v,E[I*l+1]),l>=3&&m.setZ(v,E[I*l+2]),l>=4&&m.setW(v,E[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=tp[f.magFilter]||bn,u.minFilter=tp[f.minFilter]||oi,u.wrapS=np[f.wrapS]||Bn,u.wrapT=np[f.wrapT]||Bn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ln&&u.minFilter!==bn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let m=new $t(_);m.needsUpdate=!0,f(m)}),t.load(Fi.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),xi(h,o),h.userData.mimeType=o.mimeType||Gx(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ki,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new dr,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return mn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let h=i[_t.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new qe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],cn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Ct)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ln);let u=r.alphaMode||iu.OPAQUE;if(u===iu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===iu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Gt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Gt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Gt){let h=r.emissiveFactor;a.emissive=new qe().setRGB(h[0],h[1],h[2],cn)}return r.emissiveTexture!==void 0&&o!==Gt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),xi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ls(i,h,r),h})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ip(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Vx(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=ip(new Ut,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?kx(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let _=u[d],m=o[d],p,S=c[d];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new uo(_,S):new et(_,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Kn.TRIANGLE_STRIP?p.geometry=tu(p.geometry,Ko):m.mode===Kn.TRIANGLE_FAN&&(p.geometry=tu(p.geometry,Er));else if(m.mode===Kn.LINES)p=new mo(_,S);else if(m.mode===Kn.LINE_STRIP)p=new ys(_,S);else if(m.mode===Kn.LINE_LOOP)p=new go(_,S);else if(m.mode===Kn.POINTS)p=new xs(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Hx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),xi(p,r),m.extensions&&Ls(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ls(i,h[0],r),h[0];let f=new dt;r.extensions&&Ls(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new rn(ki.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new zn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new ot;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new po(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],_=d.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,S=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let x=0,y=f.length;x<y;x++){let C=f[x],E=d[x],I=g[x],L=_[x],v=m[x];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let M=n._createAnimationTracks(C,E,I,L,v);if(M)for(let P=0;P<M.length;P++)p.push(M[P])}let S=new Oo(r,void 0,p);return xi(S,i),S})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Wx)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new hr:c.length>1?u=new dt:c.length===1?u=c[0]:u=new Nt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),xi(u,r),r.extensions&&Ls(n,u,r),r.matrix!==void 0){let h=new ot;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new dt;n.name&&(r.name=i.createUniqueName(n.name)),xi(r,n),n.extensions&&Ls(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof pn||f instanceof $t)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];is[r.path]===is.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(is[r.path]){case is.weights:c=fi;break;case is.rotation:c=pi;break;case is.translation:case is.scale:c=mi;break;default:switch(n.itemSize){case 1:c=fi;break;case 2:case 3:default:c=mi;break}break}let u=i.interpolation!==void 0?Bx[i.interpolation]:ps,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+is[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Cu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof pi?Au:gc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Xx(s,e,t){let n=e.attributes,i=new Tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),a.normalized){let u=Cu(Ur[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new A,l=new A;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=Cu(Ur[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Rn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ip(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Ru[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return gt.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),xi(s,e),Xx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?zx(s,e.targets,t):s})}var _c=class extends Pi{constructor(){super();let e=new qn;e.deleteAttribute("uv");let t=new mn({side:hn}),n=new mn,i=new ii(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new et(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new _s(e,n,6),a=new Nt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new et(e,Fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new et(e,Fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new et(e,Fr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new et(e,Fr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new et(e,Fr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new et(e,Fr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Fr(s){return new Uo({color:0,emissive:16777215,emissiveIntensity:s})}var Or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Vn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},qx=new zn(-1,1,1,-1,0,1),Pu=class extends Ut{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},Yx=new Pu,ss=class{constructor(e){this._mesh=new et(Yx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Br=class extends Vn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=zi.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ss(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ea=class extends Vn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},yc=class extends Vn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var xc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new Zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Br(Or),this.copyPass.material.blending=ri,this.clock=new Ho}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ea!==void 0&&(o instanceof ea?n=!0:o instanceof yc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vc=class extends Vn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var rp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var kr=class s extends Vn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Zt(r,o,{type:Dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Zt(r,o,{type:Dn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new Zt(r,o,{type:Dn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=rp;this.highPassUniforms=zi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zi.clone(Or.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader,blending:es,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new Gt,this._fsQuad=new ss(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};kr.BlurDirectionX=new ie(1,0);kr.BlurDirectionY=new ie(0,1);var ta={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Mc=class extends Vn{constructor(){super(),this.uniforms=zi.clone(ta.uniforms),this.material=new No({name:ta.name,uniforms:this.uniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader}),this._fsQuad=new ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===Tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ml?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Mr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===yl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function op(s,e,t){try{let n=s.getDrawingBufferSize(new ie),i=new Zt(n.x,n.y,{type:Dn,samples:4}),r=new xc(s,i);r.addPass(new vc(e,t));let o=new kr(new ie(n.x,n.y),.3,.65,.92);Object.assign(o.blendMaterial,{blending:rl,blendEquation:hi,blendSrc:vr,blendDst:vr,blendSrcAlpha:ol,blendDstAlpha:vr}),r.addPass(o);let a=new Br({uniforms:{tDiffuse:{value:null},uVig:{value:.26},uSat:{value:1.07}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uVig,uSat;varying vec2 vUv;
        void main(){vec4 c=texture2D(tDiffuse,vUv);float l=dot(c.rgb,vec3(.2126,.7152,.0722));
          c.rgb=mix(vec3(l),c.rgb,uSat);
          /* split tone: shadows lean to brand navy, highlights stay warm */
          c.rgb+=vec3(-.006,.0,.014)*(1.-smoothstep(0.,.35,l));
          vec2 d=vUv-.5;float v=smoothstep(.95,.25,length(d*vec2(1.,1.15)));c.rgb*=mix(1.-uVig,1.,v);
          gl_FragColor=c;}`});return r.addPass(a),r.addPass(new Mc),{ok:!0,render:()=>r.render(),setSize(l,c,u){r.setPixelRatio(u),r.setSize(l,c)}}}catch(n){return console.warn("Post-processing unavailable; rendering directly.",n),{ok:!1,render:()=>s.render(e,t),setSize(){}}}}function ap({scene:s,room:e,firelight:t,flames:n,reduce:i}){let r=new dt;r.name="Atmosphere",s.add(r);let o=9133,a=(O=0,B=1)=>(o=Math.imul(o,1664525)+1013904223>>>0,O+o/4294967296*(B-O)),l=new A(-8.5,-5.4,10).normalize(),c=new Gt({vertexColors:!0,transparent:!0,blending:es,depthWrite:!1,side:Ln,toneMapped:!1,opacity:1}),u=[],h=[],f=[1,.72,.42],d=(O,B,N,G)=>{let J=B/-l.y*G;return[O+l.x*J,B+l.y*J,N+l.z*J]};for(let O=0;O<3;O++)for(let B=0;B<3;B++){let N=.075+O*2.65-.8+B*.8+a(-.12,.12),G=3,J=1.5+a(0,.5),q=-4.95,se=a(.022,.04),_e=[N,J,q],ce=[N,G,q],Ge=d(N,G,q,.7),$e=d(N,J,q,.8);for(let[ee,Ie]of[[_e,se],[ce,se],[Ge,0],[_e,se],[Ge,0],[$e,0]])u.push(...ee),h.push(f[0]*Ie,f[1]*Ie,f[2]*Ie)}let g=new Ut;g.setAttribute("position",new ct(u,3)),g.setAttribute("color",new ct(h,3));let _=new et(g,c);_.name="Sun shafts",_.renderOrder=5,r.add(_);let m=90,p=new Float32Array(m*3),S=[];for(let O=0;O<m;O++){let B=[a(-3.5,7),a(.35,3.1),a(-4.4,3.2),a(0,6.28),a(.25,.8)];S.push(B),p.set(B.slice(0,3),O*3)}let x=new Ut;x.setAttribute("position",new qt(p,3));let y=document.createElement("canvas");y.width=y.height=32;{let O=y.getContext("2d"),B=O.createRadialGradient(16,16,0,16,16,16);B.addColorStop(0,"rgba(255,225,180,1)"),B.addColorStop(1,"rgba(255,225,180,0)"),O.fillStyle=B,O.fillRect(0,0,32,32)}let C=new ji(y);C.colorSpace=Ct;let E=new xs(x,new Ki({map:C,size:2*Math.min(devicePixelRatio,2),sizeAttenuation:!1,transparent:!0,opacity:.16,blending:es,depthWrite:!1,toneMapped:!1}));E.name="Dust motes",E.renderOrder=6,r.add(E);let I=document.createElement("canvas");I.width=I.height=64;{let O=I.getContext("2d"),B=O.createRadialGradient(32,32,0,32,32,32);B.addColorStop(0,"rgba(255,255,255,.9)"),B.addColorStop(.5,"rgba(255,255,255,.28)"),B.addColorStop(1,"rgba(255,255,255,0)"),O.fillStyle=B,O.fillRect(0,0,64,64)}let L=new ji(I);L.colorSpace=Ct;let v=[];for(let[O,B,N]of[[-6.82,1.21,-4.29],[-4.835,1.27,-4.535],[4,.74,-.5],[-5.5,1.22,-1.4]])for(let G=0;G<5;G++){let J=new ho(new cr({map:L,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));J.renderOrder=7,r.add(J),v.push({sp:J,x:O,y:B,z:N,off:G/5+a(0,.15),sway:a(0,6.28)})}let M=t?t.intensity:0,P=n.map(O=>O.scale.clone());function F(O){if(!i){for(let B=0;B<m;B++){let N=S[B];p[B*3]=N[0]+Math.sin(O*.11*N[4]+N[3])*.5,p[B*3+1]=N[1]+Math.sin(O*.17*N[4]+N[3]*2)*.22,p[B*3+2]=N[2]+Math.cos(O*.09*N[4]+N[3])*.4}x.attributes.position.needsUpdate=!0,c.opacity=.85+Math.sin(O*.35)*.15;for(let B of v){let N=(O*.22+B.off)%1;B.sp.position.set(B.x+Math.sin(N*5+B.sway)*.045,B.y+N*.42,B.z);let G=.07+N*.2;B.sp.scale.set(G,G,1),B.sp.material.opacity=Math.sin(N*Math.PI)*.2}if(t){let B=.82+.18*Math.sin(O*11.3)*Math.sin(O*7.1+1.3)+.1*Math.sin(O*23.7);t.intensity=M*B}n.forEach((B,N)=>{B.scale.y=P[N].y*(.8+.35*Math.abs(Math.sin(O*(6+N*.9)+N))),B.scale.x=P[N].x*(.9+.2*Math.sin(O*(9+N)+N*2))})}}return F(0),{update:F}}var lp=new WeakSet;function Zx(s,e){lp.has(s)||(lp.add(s),s.register(n=>(n.textureLoader=new Ui(n.options.manager),{name:"gt_img_textures"})));let t=(window.__GTG||{})[e];if(typeof t=="string"&&t.startsWith("data:model")){let n=atob(t.slice(t.indexOf(",")+1)),i=new Uint8Array(n.length);for(let r=0;r<n.length;r++)i[r]=n.charCodeAt(r);return s.parseAsync(i.buffer,"")}return s.loadAsync(e)}function cp(){let s=window.__GTG||{};oc.setURLModifier(T=>{for(let X in s)if(T.endsWith(X))return s[X];return T});let e=T=>document.getElementById(T),t=Math.PI*2,n=()=>({w:e("view").clientWidth,h:e("view").clientHeight}),i=7821;function r(T=0,X=1){return i=Math.imul(i,1664525)+1013904223>>>0,T+i/4294967296*(X-T)}let o=new Pi,a=new hc({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});a.setClearColor(0,0);let l=Math.min(devicePixelRatio||1,2);a.setPixelRatio(l),a.setSize(n().w,n().h),a.outputColorSpace=Ct,a.toneMapping=Mr,a.toneMappingExposure=1.22,a.shadowMap.enabled=!0,a.shadowMap.type=sl,e("view").append(a.domElement),a.domElement.setAttribute("aria-label","Drag to explore the 3D office");let c=n().w/n().h,u=Math.max(24,15*c),h=new zn(-u/2,u/2,u/c/2,-u/c/2,.1,150);h.position.set(12,12.5,18);let f=new pc(h,a.domElement);f.target.set(0,.5,.2),f.enableDamping=!0,f.dampingFactor=.09,f.enableZoom=!1,f.minZoom=.8,f.maxZoom=2.5,f.zoomSpeed=.5,f.enablePan=!1,f.minPolarAngle=.55,f.maxPolarAngle=1.22,f.minAzimuthAngle=-.3,f.maxAzimuthAngle=1,f.rotateSpeed=.4,f.update();let d=new dt;d.name="GT Office \u2014 reconstructed room",o.add(d);let g=new Ir(a),_=new _c;o.environment=g.fromScene(_,.04).texture,_.dispose(),g.dispose(),o.environmentIntensity=.23,o.add(new Ss("#bfdbf5","#806046",1.25));let m=new si("#ffcd8a",4.8);m.position.set(5.5,5.4,-7),m.target.position.set(-3,0,3),m.castShadow=!0,m.shadow.mapSize.set(2048,2048),Object.assign(m.shadow.camera,{left:-13,right:13,top:11,bottom:-11,near:.5,far:40}),m.shadow.bias=-18e-5,m.shadow.normalBias=.025,m.shadow.radius=3,o.add(m,m.target);let p=new si("#b9d8ec",.85);p.position.set(0,5,9),o.add(p);let S={};function x(T,X,de=.6,Q=0,Me={}){let Fe=new mn({color:X,roughness:de,metalness:Q,...Me});return Fe.name=T,S[T]=Fe,Fe}let y=x("GT navy lacquer","#102d48",.36),C=x("Navy mineral plaster","#14365f",.88),E=x("Blackened steel","#161d23",.33,.75),I=x("Brushed champagne metal","#a68a59",.3,.8),L=x("Brushed stainless steel","#b0b7b9",.32,.85),v=x("Black rubber","#0d151b",.88),M=x("Warm linen","#c1b4a0",.94),P=x("Blue sofa upholstery","#274b72",.96),F=x("Blue cushion fabric","#53738a",.98),O=x("Terracotta cushion","#ae613f",.94),B=x("Ivory paper","#e5dfd1",.85),N=x("White porcelain","#eee9df",.22),G=x("Smoked glass","#456475",.14,.35),J=x("Leaf dark","#244d2d",.63),q=x("Leaf light","#557344",.65),se=x("Plant stems","#63523b",.9),_e=x("Potting soil","#30251b",1),ce=x("Charcoal planters","#293030",.66),Ge=x("Warm walnut furniture","#8a542f",.38);function $e(T,X,de,Q,Me=d){return T.position.set(X,de,Q),T.castShadow=!0,T.receiveShadow=!0,Me.add(T),T}function ee(T,X,de,Q,Me,Fe,Oe,at=y,mt=0,At=d){let Jt=mt?new Lr(X,de,Q,3,Math.min(mt,X*.45,de*.45,Q*.45)):new qn(X,de,Q),kt=$e(new et(Jt,at),Me,Fe,Oe,At);return kt.name=T,kt}function Ie(T,X,de,Q,Me,Fe,Oe,at=E,mt=d,At=24){let Jt=$e(new et(new fr(X,de,Q,At),at),Me,Fe,Oe,mt);return Jt.name=T,Jt}function te(T,X,de,Q,Me,Fe,Oe,at,mt=d){let At=$e(new et(new Ji(1,20,14),at),Me,Fe,Oe,mt);return At.scale.set(X,de,Q),At.name=T,At}function $(T,X,de=E,Q=.012,Me=d){let Fe=new mr(X.map(at=>new A(...at))),Oe=new et(new Do(Fe,Math.max(12,X.length*8),Q,6,!1),de);return Oe.name=T,Oe.castShadow=!0,Me.add(Oe),Oe}function Ae(T,X,de,Q,Me,Fe=1,Oe=d){let at=new mn({color:"#ffcc80",emissive:"#ffbd66",emissiveIntensity:3,toneMapped:!1});if(ee(T,X,.022,.026,de,Q,Me,at,.006,Oe),Fe){let mt=new ii("#ffb868",Fe,5,2);mt.position.set(de,Q-.12,Me+.18),Oe.add(mt)}}function Ue(T,X,de){let Q=document.createElement("canvas");Q.width=T,Q.height=X,de(Q.getContext("2d"),T,X);let Me=new ji(Q);return Me.colorSpace=Ct,Me.anisotropy=a.capabilities.getMaxAnisotropy(),Me}let Ce=Ue(1024,1024,(T,X,de)=>{T.fillStyle="#7a8591",T.fillRect(0,0,X,de);for(let Q=0;Q<8;Q++){let Me=Q*128;T.fillStyle=`hsl(${r(208,216)} 10% ${r(46,53)}%)`,T.fillRect(0,Me,X,127);for(let Oe=0;Oe<170;Oe++){let at=Me+r(0,127);T.strokeStyle=`rgba(${r()>.5?"240,244,249":"38,48,60"},${r(.025,.11)})`,T.lineWidth=r(.3,1.7),T.beginPath(),T.moveTo(0,at);for(let mt=0;mt<=X;mt+=32)T.lineTo(mt,at+Math.sin(mt*.014+Oe)*r(.1,2));T.stroke()}T.fillStyle="#56616d",T.fillRect(0,Me,1024,1.2);let Fe=Q%3*310+r(20,100);T.fillRect(Fe,Me,1.5,128)}for(let Q=0;Q<11e3;Q++)T.fillStyle=`rgba(30,40,52,${r(0,.05)})`,T.fillRect(r(0,X),r(0,de),r(1,3),1)});Ce.wrapS=Ce.wrapT=Bn,Ce.repeat.set(3,3.2);let st=x("Walnut planks","#ffffff",.42,0,{map:Ce,bumpMap:Ce,bumpScale:.012}),bt=Ue(1024,512,(T,X,de)=>{T.fillStyle="#d5d2c6",T.fillRect(0,0,X,de);for(let Q=0;Q<19e3;Q++){let Me=r(.02,.14);T.fillStyle=`rgba(80,83,86,${Me})`;let Fe=r(.4,4);T.beginPath(),T.ellipse(r(0,X),r(0,de),Fe*2,Fe*.4,r(0,3),0,t),T.fill()}for(let Q=0;Q<35;Q++){T.strokeStyle=`rgba(84,86,85,${r(.04,.17)})`,T.lineWidth=r(.4,2),T.beginPath();let Me=r(-100,600);T.moveTo(0,Me);for(let Fe=0;Fe<=X;Fe+=20)Me+=r(-15,18),T.lineTo(Fe,Me);T.stroke()}}),D=x("Honed ivory marble","#ffffff",.33,.05,{map:bt,bumpMap:bt,bumpScale:.005}),ue=bt.clone();ue.needsUpdate=!0;let le=x("Kitchen charcoal marble","#514e43",.26,.12,{map:ue,bumpMap:ue,bumpScale:.007}),re=Ue(256,256,(T,X,de)=>{T.fillStyle="#919191",T.fillRect(0,0,X,de);for(let Q=0;Q<de;Q+=2)for(let Me=0;Me<X;Me+=2)T.fillStyle=`rgb(${r(95,185)},${r(95,185)},${r(95,185)})`,T.fillRect(Me,Q,1,1)});re.wrapS=re.wrapT=Bn,re.repeat.set(5,4);for(let T of[P,F,M,O])T.bumpMap=re,T.bumpScale=.018;ee("Continuous walnut floor",16.8,.16,12.4,0,-.09,1,st,.02),ee("Kitchen rear wall",7.35,3.7,.16,-4.65,1.85,-5.12,C),ee("Right plaster wall",.18,3.8,12.4,8.35,1.9,1,x("Warm plaster","#c5cad1",.96)),ee("Left photo wall",.18,3.8,16,-8.35,1.9,2.8,C),ee("Ceiling",18,.12,18,0,3.82,3.4,x("Ceiling warm white","#ccc1b1",.94)),ee("Window header",8.12,.22,.3,2.725,3.58,-5.08,y,.015),ee("Window low sill",8.12,.22,.3,2.725,.33,-5.08,y,.015);for(let T of[-1.25,1.4,4.05,6.7])ee("Window steel mullion",.075,3.32,.12,T,1.98,-5.08,E,.008),ee("Window warm rim",.012,3.15,.03,T+.043,2.04,-4.995,I,.003);for(let T of[.075,2.725,5.375])ee("Partially drawn roller blind",2.55,.38,.018,T,3.29,-5.01,x("Blind "+T,"#788695",.98)),Ie("Blind bottom bar",.012,.012,2.55,T,3.1,-4.99,L).rotation.z=Math.PI/2;let ae=new Ui,Te=[[.448,.554],[.576,.696],[.715,.85]],pe=new dt;pe.name="Reference coastal outlook",o.add(pe);let be=!!(window.__GTG||{})["assets/view.jpg"];for(let T=0;T<3;T++){let X=ae.load(be?"assets/view.jpg":"assets/reference.png",Q=>{if(be&&Q.image){let Fe=2.507936507936508/(Q.image.width/Q.image.height),Oe=Math.min(1,Fe),at=Math.min(1,1/Fe),mt=(1-Oe)/2,At=(.075+T*2.65-1.3+1.225)/7.9;Q.repeat.set(Oe*2.6/7.9,at),Q.offset.set(mt+At*Oe,(1-at)/2)}an()});X.colorSpace=Ct,be||(X.offset.set(Te[T][0],.638),X.repeat.set(Te[T][1]-Te[T][0],.292));let de=new et(new Ms(2.6,3.15),new Gt({map:X,toneMapped:!1,color:be?new qe(1.3,1.27,1.24):new qe(1.55,1.5,1.45)}));de.position.set(.075+T*2.65,1.96,-5.19),de.name="Coastal window outlook "+(T+1),pe.add(de)}for(let T=0;T<7;T++){let X=-7.75+T*.86;ee("Base cabinet carcass",.85,.91,.69,X,.49,-4.61,y,.015),ee("Inset cabinet front",.8,.79,.042,X,.5,-4.24,y,.012),ee("Long brass handle",.29,.018,.028,X,.77,-4.202,I,.006)}ee("Kitchen plinth",6.2,.12,.65,-5.17,.08,-4.63,v,.01),ee("Rear marble countertop",6.3,.065,.92,-5.12,.98,-4.52,le,.018),ee("Veined backsplash",6.3,.68,.027,-5.12,1.35,-5.01,le,.007);for(let T=0;T<7;T++){let X=-7.75+T*.86;ee("Upper navy cabinet",.82,1.14,.4,X,2.66,-4.87,y,.012),ee("Upper brass pull",.014,.24,.025,X+.3,2.36,-4.64,I,.005)}ee("Upper cabinet shadow line",6.5,.035,.44,-5.15,2.06,-4.85,v),Ae("Counter task lighting",6.12,-5.17,2.075,-4.61,6),ee("Open kitchen shelf",3.5,.045,.35,-6.25,2.3,-4.77,y,.01),Ae("Ceiling cove left",7,-4.6,3.65,-4.93,4);let nt=x("Black glass ceramic hob","#091116",.2,.24),je=x("Fine etched burner markings","#647078",.62,.12);ee("Induction hob",1.15,.02,.62,-4.55,1.023,-4.39,nt,.022);let R=[[-.285,-.145,.114],[.285,-.145,.119],[-.285,.145,.125],[.285,.145,.111]];for(let[T,X,de]of R){let Q=new et(new Cn(de,.002,6,64),je);Q.name="Non-overlapping induction zone",Q.rotation.x=Math.PI/2,Q.position.set(-4.55+T,1.034,-4.39+X),d.add(Q)}for(let T=0;T<4;T++)ee("Subtle hob touch control",.014,.001,.004,-4.12+T*.028,1.034,-4.13,je,.001);ee("Oven fascia",.76,.48,.065,-4.55,.53,-4.18,E,.035),ee("Oven glass",.62,.3,.02,-4.55,.48,-4.137,G,.02),ee("Oven handle",.58,.025,.045,-4.55,.7,-4.1,L,.008);for(let T of[-4.79,-4.31])Ie("Oven dial",.038,.038,.028,T,.74,-4.125,L).rotation.x=Math.PI/2;let b=new dt;b.name="Stainless refrigerator",b.position.set(-1.1,0,-4.51),d.add(b),ee("Fridge shell",1.05,2.5,.89,0,1.25,0,L,.07,b),ee("Fridge upper door",1.02,1.66,.05,0,1.63,.475,L,.04,b),ee("Freezer drawer",1.02,.66,.055,0,.43,.48,L,.035,b),ee("Door gasket",1,.025,.02,0,.8,.516,v,0,b),ee("Fridge handle",.027,.81,.045,-.39,1.57,.54,E,.01,b),ee("Freezer handle",.63,.022,.045,0,.67,.54,E,.008,b);for(let T=0;T<7;T++)ee("Fridge postcard",r(.09,.14),r(.12,.18),.003,r(-.32,.32),r(1.13,2.17),.508,x("Magnet "+T,["#cad2c3","#d2b290","#638da4","#c58254"][T%4]),0,b);ee("Island main cabinet",3.65,.95,1.16,-4.6,.49,-1.68,y,.035),ee("Island black plinth",3.4,.1,1.05,-4.6,.06,-1.68,v,.01),ee("Island marble top",3.98,.085,1.55,-4.6,1.02,-1.53,le,.03);for(let T=0;T<3;T++)ee("Island panel seam",.012,.75,.014,-5.79+T*1.19,.52,-1.091,v);function V(T,X){let de=new dt;de.name="Walnut-topped bar stool",de.position.set(T,0,X),d.add(de),Ie("Walnut stool seat",.255,.255,.07,0,.77,0,Ge,de);for(let Me of[-.16,.16])for(let Fe of[-.16,.16]){let Oe=Ie("Stool leg",.016,.02,.76,Me,.39,Fe,E,de,12);Oe.rotation.z=-Me*.28,Oe.rotation.x=Fe*.28}let Q=new et(new Cn(.2,.012,6,32),E);Q.rotation.x=Math.PI/2,Q.position.y=.28,de.add(Q)}for(let T of[-5.93,-4.61,-3.29])V(T,-.38);for(let T of[-6.2,-3])Ie("Pendant cable",.006,.006,1.02,T,3.25,-1.53,v,d,8);ee("Floating linear pendant",4.15,.1,.2,-4.6,2.74,-1.53,E,.018),Ae("Pendant diffuser",4.04,-4.6,2.684,-1.53,5);function j(T,X,de,Q,Me,Fe=0){let Oe=new dt;Oe.name=T,Oe.position.set(de,0,Q),Oe.rotation.y=Fe,d.add(Oe),ee("Upholstered base",X,.28,1.09,0,.32,0,Me,.1,Oe),ee("Padded backrest",X,.69,.25,0,.88,-.43,Me,.12,Oe);for(let mt of[-1,1])ee("Rounded arm",.25,.64,1.08,mt*(X/2-.12),.64,0,Me,.1,Oe);let at=Math.round(X/1.05);for(let mt=0;mt<at;mt++){let At=-(X-.5)/2+(mt+.5)*(X-.5)/at;ee("Seat cushion",(X-.54)/at-.035,.18,.82,At,.54,.06,Me,.075,Oe);let Jt=ee("Loose back cushion",(X-.58)/at-.04,.49,.16,At,.88,-.23,Me,.065,Oe);Jt.rotation.x=-.1}for(let mt of[-X/2+.25,X/2-.25])for(let At of[-.33,.33])Ie("Sofa foot",.025,.018,.18,mt,.14,At,E,Oe,12);return Oe}let oe=j("Main blue three-seat sofa",4.85,4.02,-3.2,P);function K(T,X,de,Q,Me,Fe){let Oe=ee("Soft throw pillow",.54,.52,.18,X,de,Q,Me,.12,T);return Oe.rotation.z=Fe,Oe.rotation.x=-.15,Oe}K(oe,-1.75,.91,-.09,F,.16),K(oe,-1.12,.88,-.1,F,-.12),K(oe,.7,.86,-.1,F,.1),K(oe,1.77,.85,-.05,O,-.22);let ze=j("Linen love seat on the left wall",2.05,-7.15,.85,M,Math.PI/2);K(ze,.42,.84,-.05,O,.18);let ye=Ue(512,512,(T,X,de)=>{T.fillStyle="#61707b",T.fillRect(0,0,X,de);for(let Q=0;Q<95e3;Q++){let Me=r(60,155);T.strokeStyle=`rgba(${Me*.85},${Me*.95},${Me+8},.35)`;let Fe=r(0,X),Oe=r(0,de);T.beginPath(),T.moveTo(Fe,Oe),T.lineTo(Fe+r(-2,2),Oe+r(1,4)),T.stroke()}});ye.wrapS=ye.wrapT=Bn,ye.repeat.set(4,3);let We=x("Textured blue-grey rug","#b3b9bc",1,0,{map:ye,bumpMap:ye,bumpScale:.025});ee("Large lounge rug",6.1,.035,3.7,2.75,.021,-.4,We,.055),ee("Coffee table walnut top",2.6,.065,1.22,3.12,.54,-.55,Ge,.025);for(let T of[2.04,4.2]){for(let X of[-1.03,-.07])ee("Coffee table leg",.035,.49,.035,T,.27,X,E,.008);ee("Coffee table foot",.035,.025,1.03,T,.035,-.55,E,.006)}let we=new dt;we.name="Oval marble shared workstation",we.position.set(2.6,0,3.35),we.rotation.y=-.11,d.add(we),Ie("Elliptical marble tabletop",1,1,.075,0,.88,0,D,we,100).scale.set(2.38,1,1.1);for(let T of[-1.35,1.35])Ie("Low-profile circular desk foot",.29,.29,.024,T,.014,0,E,we,64),Ie("Slim straight desk support",.06,.06,.8165,T,.43425,0,L,we,40),Ie("Under-table mounting plate",.09,.09,.012,T,.836,0,E,we,32);function Pe(T,X,de,Q){let Me=new dt;Me.name=T,Me.position.set(X,0,de),Me.rotation.y=Q,d.add(Me),Ie("Chair column",.045,.065,.39,0,.27,0,L,Me);for(let Oe=0;Oe<5;Oe++){let at=Oe*t/5,mt=ee("Five-star chair foot",.04,.03,.37,Math.sin(at)*.17,.08,Math.cos(at)*.17,E,.012,Me);mt.rotation.y=at;let At=Ie("Chair caster",.043,.043,.047,Math.sin(at)*.34,.055,Math.cos(at)*.34,v,Me,12);At.rotation.z=Math.PI/2}ee("Chair upholstered seat",.6,.12,.57,0,.5,0,v,.09,Me);let Fe=ee("Mesh chair back",.6,.69,.1,0,.91,.28,E,.08,Me);Fe.rotation.x=-.12;for(let Oe of[-1,1])ee("Chair arm upright",.025,.23,.03,Oe*.32,.65,.12,E,.007,Me),ee("Chair arm pad",.075,.035,.34,Oe*.32,.78,.03,v,.015,Me);return Me}Pe("Near workstation chair",3.25,4.5,.04),Pe("Far workstation chair",1.15,2.1,Math.PI),Pe("Left workstation chair",.05,3.45,-Math.PI/2),ee("Wood-burning stove",.9,1.16,.68,7.32,.68,-2.35,E,.045),ee("Stove base",1.01,.055,.82,7.32,.09,-2.35,E,.025),ee("Stove front recess",.68,.75,.02,7.32,.76,-1.995,v,.02),ee("Stove door frame",.62,.68,.023,7.32,.76,-1.973,E,.025),ee("Stove glass",.52,.57,.012,7.32,.77,-1.954,x("Fire glass","#2b1b10",.16,.1,{emissive:"#ce4a08",emissiveIntensity:.5}),.01),Ie("Stove chimney",.145,.145,2.56,7.32,2.5,-2.35,E,d,32),Ie("Flue collar",.17,.17,.08,7.32,1.45,-2.35,E),ee("Door latch",.022,.19,.05,7.68,.83,-1.96,I,.01);let tt=x("Amber fire","#ffb22b",.7,0,{emissive:"#ff8508",emissiveIntensity:1.8,toneMapped:!0});for(let T=0;T<8;T++){let X=te("Flame",r(.025,.055),r(.11,.24),.015,7.32+r(-.2,.2),.65+r(0,.12),-1.939,tt);X.rotation.z=r(-.4,.4)}let He=new ii("#ff8e28",4.5,3.2,2);He.position.set(7.32,.7,-1.6),o.add(He);for(let T=0;T<7;T++){let X=Ie("Stacked firewood",.07,.08,.4,7.72+T%2*.17,.13+Math.floor(T/2)*.14,-1.3,Ge,d,12);X.rotation.x=Math.PI/2}for(let T=0;T<3;T++)Ie("Fireplace tools",.008,.008,.73,7.91+T*.07,.45,-1.8,I,d,8);ee("Plaster wall to the right of the windows",1.66,3.8,.16,7.53,1.9,-5.12,S["Warm plaster"]);let ve=new dt;ve.name="Fireplace assembly / rear-right wall";let Qe=d.children.filter(T=>/^(Wood-burning stove|Stove |Door latch|Flue collar|Flame|Stacked firewood|Fireplace tools)/.test(T.name));d.add(ve);let U=new dt;U.name="Stove aligned with Teddy\u2019s desk",U.position.set(7.32,0,-2.35),ve.add(U);for(let T of Qe)/^(Stacked firewood|Fireplace tools)/.test(T.name)?ve.add(T):(T.position.sub(U.position),U.add(T));U.rotation.y=0;let me=ki.degToRad(3.5),Ee=U.rotation.y,Le=new A(Math.sin(me)*Math.cos(Ee),Math.cos(me),Math.sin(me)*Math.sin(Ee)),fe=U.getObjectByName("Stove chimney");fe.quaternion.setFromUnitVectors(new A(0,1,0),Le),fe.position.copy(Le).multiplyScalar(1.28).add(new A(0,1.22,0));let he=U.getObjectByName("Flue collar");he.quaternion.copy(fe.quaternion),he.position.copy(Le).multiplyScalar((1.45-1.22)/Le.y).add(new A(0,1.22,0));let Ve=Ie("Flue upper joint",.153,.153,.035,0,0,0,E,U,32);Ve.quaternion.copy(fe.quaternion),Ve.position.copy(Le).multiplyScalar((2.6-1.22)/Le.y).add(new A(0,1.22,0)),ve.position.set(.15,0,-2.15),He.position.copy(new A(0,.7,.75).applyAxisAngle(new A(0,1,0),U.rotation.y).add(U.position).add(ve.position));let Ye=new dt;Ye.name="Office arcade machine",Ye.position.set(-.05,0,-4.3),Ye.rotation.y=-.12,d.add(Ye);let pt=new gr;pt.moveTo(-.42,0),pt.lineTo(.42,0),pt.lineTo(.42,1),pt.lineTo(.26,1.18),pt.lineTo(.08,1.28),pt.lineTo(.3,1.94),pt.lineTo(.2,2.15),pt.lineTo(-.4,2.15),pt.closePath();let xt=new Io(pt,{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,steps:1});for(let T of[-.4,.36]){let X=new et(xt,E);X.rotation.y=Math.PI/2,X.position.set(T,0,0),X.castShadow=!0,Ye.add(X)}ee("Arcade main cabinet",.76,1.1,.74,0,.55,-.05,E,.025,Ye),ee("Arcade upper housing",.76,.16,.58,0,2.04,-.1,E,.015,Ye),ee("Arcade marquee",.69,.14,.015,0,2.015,.217,x("Arcade orange marquee","#cb5b26",.3,0,{emissive:"#b33b12",emissiveIntensity:.35}),.01,Ye);let k=4242,W=(T=0,X=1)=>(k=Math.imul(k,1664525)+1013904223>>>0,T+k/4294967296*(X-T)),Se=[...Array(70)].map(()=>({x:W(0,512),y:W(0,512),v:W(20,90),s:W(1,3),c:["#3668bc","#629eff","#ddab61"][Math.floor(W(0,3))]})),ne=T=>(T=Math.imul(T^61^T>>>16,9),T^=T>>>4,T=Math.imul(T,668265261),((T^T>>>15)>>>0)%18);function Ne(T,X,de,Q){T.fillStyle="#06112d",T.fillRect(0,0,X,de);for(let yt of Se)T.fillStyle=yt.c,T.fillRect(yt.x,(yt.y+Q*yt.v)%de,yt.s,yt.s);T.strokeStyle="rgba(50,117,223,.45)",T.lineWidth=2;let Me=Q*40%28;for(let yt=420+Me;yt<de;yt+=28)T.beginPath(),T.moveTo(0,yt),T.lineTo(X,yt),T.stroke();T.fillStyle="#83b9ff",T.font="bold 40px monospace",T.textAlign="center",T.fillText("GT ARCADE",256,62),T.font="18px monospace",T.textAlign="left",T.fillStyle="#f98b42",T.fillText("SCORE "+String(Math.floor(Q*37)%1e6).padStart(6,"0"),28,104),T.textAlign="right",T.fillStyle="#83b9ff",T.fillText("LVL "+(1+Math.floor(Q/20)%9),484,104);let Fe=Math.floor(Q/.6),Oe=new Set([0,1,2,3,4].map(yt=>ne(Fe-yt))),at=Math.sin(Q*.8)*46,mt=150+Math.sin(Q*.4)*8,At=Math.floor(Q*2)%2;for(let yt=0;yt<18;yt++){if(Oe.has(yt))continue;let vn=96+yt%6*64+at,En=mt+Math.floor(yt/6)*48;T.fillStyle=yt<6?"#629eff":yt<12?"#3668bc":"#83b9ff",T.fillRect(vn-16,En-10,32,20),T.fillStyle="#06112d",T.fillRect(vn-9,En-4,6,6),T.fillRect(vn+3,En-4,6,6),T.fillStyle=yt<6?"#629eff":yt<12?"#3668bc":"#83b9ff",T.fillRect(vn-16+(At?0:4),En+10,6,7),T.fillRect(vn+10-(At?0:4),En+10,6,7)}let Jt=ne(Fe),kt=Q%.6/.6,un=96+Jt%6*64+at,Fs=mt+Math.floor(Jt/6)*48;if(kt<.5){T.fillStyle="rgba(249,139,66,"+(1-kt*2)+")";for(let yt=0;yt<8;yt++){let vn=yt*Math.PI/4,En=8+kt*44;T.fillRect(un+Math.cos(vn)*En-3,Fs+Math.sin(vn)*En-3,6,6)}}let bi=256+Math.sin(Q*1.3)*120+Math.sin(Q*2.9)*40;T.fillStyle="#f98b42";for(let yt=0;yt<3;yt++){let vn=440-(Q*620+yt*150)%330;T.fillRect(bi-2+Math.sin(yt*2.1)*1,vn,4,14)}T.fillStyle="#f4dcb2",T.beginPath(),T.moveTo(bi,418),T.lineTo(bi-26,462),T.lineTo(bi+26,462),T.closePath(),T.fill(),T.fillStyle="#f98b42",T.fillRect(bi-6,462,12,6+3*Math.sin(Q*30))}let Be=Ue(512,512,(T,X,de)=>Ne(T,X,de,20)),rt=new mn({map:Be,emissiveMap:Be,emissive:"#ffffff",emissiveIntensity:.6,roughness:.25}),Ft=ee("Arcade active screen",.64,.6,.035,0,1.57,.13,rt,.02,Ye);Ft.rotation.x=-.21,ee("Arcade control panel",.77,.055,.33,0,1.16,.32,E,.018,Ye),Ie("Arcade joystick stem",.012,.012,.095,-.18,1.23,.32,L,Ye),te("Arcade joystick ball",.044,.044,.044,-.18,1.29,.32,O,Ye);for(let T=0;T<4;T++)Ie("Arcade button",.028,.028,.02,.05+T%2*.09,1.2,.25+Math.floor(T/2)*.11,T%2?F:O,Ye,16);function Pt(T,X,de,Q=1.8,Me=.7,Fe=d){let Oe=new dt;Oe.name=T,Oe.position.set(X,0,de),Fe.add(Oe),Ie("Tapered planter",Me*.31,Me*.24,Q*.25,0,Q*.125,0,ce,Oe,32),Ie("Soil",Me*.29,Me*.29,.015,0,Q*.252,0,_e,Oe,24);for(let at=0;at<11;at++){let mt=at*2.4,At=Q*r(.62,1),Jt=Me*r(.3,.7),kt=[Math.sin(mt)*Jt,At,Math.cos(mt)*Jt];$("Plant stem",[[0,Q*.23,0],[kt[0]*.5,At*.72,kt[2]*.5],kt],se,.009,Oe);for(let un=0;un<2;un++)te("Tropical leaf",Me*r(.13,.21),Q*.16,.022,kt[0],At-Q*.07+un*.07,kt[2],at%3?J:q,Oe).rotation.set(r(-.5,.5),mt,r(-.8,.8))}return Oe}Pt("Tall plant beside the kitchen",-7.7,-2.95,2.22,.72),Pt("Monstera behind the lounge",1.08,-4,2.05,.85);function zt(T,X,de,Q=N,Me=d){Ie("Ceramic coffee cup",.063,.054,.14,T,X+.07,de,Q,Me,24),Ie("Coffee surface",.051,.051,.003,T,X+.142,de,x("Coffee","#3b2316",.28),Me,24);let Fe=new et(new Cn(.044,.012,8,20),Q);return Fe.position.set(T+.066,X+.078,de),Fe.rotation.y=Math.PI/2,Me.add(Fe),Fe}for(let T=0;T<5;T++)zt(-7.1+T*.33,2.32,-4.6,T%2?N:F);zt(-5.5,1.065,-1.4),zt(4,.58,-.5);function nn(T,X,de,Q=d){Ie("Blue metal water bottle",.065,.065,.3,T,X+.15,de,F,Q),Ie("Bottle cap",.048,.048,.035,T,X+.317,de,E,Q)}nn(.4,.925,-.3,we),nn(-1.35,.925,-.7,we);function Wt(T,X,de,Q,Me=.39,Fe=.26,Oe=F,at=d){ee(T,Me,.047,Fe,X,de+.025,Q,Oe,.006,at),ee("Book paper edge",Me*.95,.027,Fe*.94,X,de+.027,Q+.008,B,.001,at)}Wt("Book on the coffee table",3.4,.58,-.62,.44,.3,F),Wt("Stacked book",3.4,.632,-.62,.4,.28,M),Wt("Notebook on shared desk",-.7,.926,-.1,.42,.29,y,we);let Xt=[...Array(120)].map(()=>{let T=Math.floor(W(0,4)),X=Math.floor(W(1,6)),de=[];for(let Q=0;Q<X;Q++)de.push({len:W(12,80),c:["#92b7ce","#e9b16f","#679db4","#a8c8ac"][Q%4],gap:W(8,15)});return W()<.14&&(de.length=0),{indent:T,toks:de,pause:W()<.2?W(.4,1.2):W(0,.15)}});for(let T of Xt)T.width=T.toks.reduce((X,de)=>X+de.len+de.gap,0);let Un=190,jn=Xt.map(T=>T.width/Un+T.pause+.08),Ds=jn.reduce((T,X)=>T+X,0);function Ns(T,X,de,Q){T.fillStyle="#111c29",T.fillRect(0,0,X,de),T.fillStyle="#26374b",T.fillRect(0,0,X,24),T.fillStyle="#e9b16f",T.fillRect(12,9,7,7),T.fillStyle="#679db4",T.fillRect(25,9,7,7),T.fillStyle="#3b4f66",T.fillRect(48,6,110,13);let Me=Q%Ds,Fe=0;for(;Me>jn[Fe];)Me-=jn[Fe],Fe++;let Oe=Math.min(Xt[Fe].width,Me*Un),at=31,mt=Math.max(0,Fe-at+1),At=0,Jt=0;for(let kt=0;kt<at&&mt+kt<=Fe;kt++){let un=mt+kt,Fs=Xt[un],bi=34+kt*10.4;T.fillStyle="#2e4259",T.fillRect(10,bi,18,2.5);let yt=45+Fs.indent*15,vn=un===Fe?Oe:1e9;for(let En of Fs.toks){if(vn<=0)break;let Uu=Math.min(En.len,vn);T.fillStyle=En.c,T.fillRect(yt,bi,Uu,2.5),vn-=En.len+En.gap,yt+=Uu+(vn>0?En.gap:0)}un===Fe&&(At=un===Fe?45+Fs.indent*15+Oe:0,Jt=bi)}(Math.floor(Q*2.4)%2===0||Me<Xt[Fe].width/Un)&&(T.fillStyle="#e9f1f7",T.fillRect(At+2,Jt-3,2,9))}let zr=Ue(640,360,(T,X,de)=>Ns(T,X,de,20)),w=[{tex:Be,draw:Ne},{tex:zr,draw:Ns}],z=20,Y=0;function Z(T){if(H)return!1;let X=Y?Math.min(.25,(T-Y)/1e3):0;if(Y&&T-Y<80)return!1;Y=T,z+=X;for(let de of w){let Q=de.tex.image;de.draw(Q.getContext("2d"),Q.width,Q.height,z),de.tex.needsUpdate=!0}return!0}let H=matchMedia("(prefers-reduced-motion: reduce)").matches;function xe(T,X,de,Q=d){ee("Monitor foot",.42,.025,.25,T,X,de,E,.015,Q),ee("Monitor stand",.065,.47,.05,T,X+.24,de,L,.01,Q),ee("Monitor back",1.12,.67,.04,T,X+.69,de,L,.035,Q),ee("Monitor dark bezel",1.1,.65,.018,T,X+.69,de+.03,v,.025,Q);let Me=zr,Fe=new Gt({map:Me,toneMapped:!1});ee("Screen showing code",1.046,.588,.002,T,X+.69,de+.041,Fe,0,Q)}xe(.65,.93,-.48,we),ee("Wireless keyboard",.53,.025,.18,.6,.94,.1,N,.018,we),te("Wireless mouse",.045,.023,.075,1.06,.953,.11,N,we);let Re=new dt;Re.name="Open laptop",Re.position.set(.72,.933,.64),Re.rotation.y=0,we.add(Re),ee("Laptop base",.55,.018,.36,0,.01,0,L,.015,Re);let Xe=ee("Laptop open lid",.55,.35,.018,0,.186,-.17,L,.012,Re);Xe.rotation.x=-.18;let ke=ee("Laptop code screen",.51,.3,.003,0,.187,-.153,new Gt({map:zr,toneMapped:!1}),.004,Re);ke.rotation.x=-.18,ee("Laptop keyboard",.47,.002,.16,0,.022,-.04,E,.004,Re),ee("Espresso machine",.44,.43,.36,-6.82,1.23,-4.48,L,.04),ee("Espresso front panel",.36,.31,.015,-6.82,1.25,-4.283,E,.02),Ie("Coffee machine dial",.036,.036,.02,-6.9,1.33,-4.26,I).rotation.x=Math.PI/2,ee("Coffee drip tray",.37,.025,.26,-6.82,1.028,-4.29,E,.008),zt(-6.82,1.055,-4.29),Ie("Coffee grinder",.1,.1,.28,-6.3,1.14,-4.55,E),Ie("Coffee beans hopper",.085,.06,.12,-6.3,1.35,-4.55,G);let Ze=new dt;Ze.name="Stainless pot / rear-left burner",Ze.position.set(-4.835,1.036,-4.535),d.add(Ze);let it=[[0,0],[.092,0],[.107,.012],[.115,.028],[.115,.16],[.111,.169],[.106,.164],[.106,.032],[.095,.017],[0,.017]].map(T=>new ie(...T)),Ke=new et(new Po(it,56),L);Ke.name="Rounded stainless pot body",Ke.castShadow=!0,Ke.receiveShadow=!0,Ze.add(Ke);let ut=new et(new Cn(.111,.004,8,56),L);ut.name="Rolled pot rim",ut.rotation.x=Math.PI/2,ut.position.y=.166,Ze.add(ut);for(let T of[-1,1])$("Loop pot handle",[[T*.111,.13,-.035],[T*.164,.13,-.035],[T*.174,.13,0],[T*.164,.13,.035],[T*.111,.13,.035]],E,.009,Ze);te("Domed stainless pot lid",.113,.02,.113,0,.176,0,L,Ze),Ie("Lid knob base",.019,.023,.019,0,.198,0,E,Ze,24),te("Lid knob",.025,.014,.025,0,.214,0,E,Ze),ee("Wood cutting board",.32,.48,.035,-3.17,1.23,-4.94,Ge,.035),Ie("Tap base",.025,.025,.16,-2.6,1.07,-4.68,I),$("Swan neck kitchen faucet",[[-2.6,1.09,-4.68],[-2.6,1.42,-4.68],[-2.6,1.48,-4.5],[-2.6,1.37,-4.42]],I,.019),ee("Inset sink",.63,.018,.42,-2.6,1.019,-4.38,E,.08);let wt=Ie("Fruit bowl",.24,.12,.08,-3.75,1.107,-1.5,E);for(let T=0;T<6;T++)te("Oranges",.065,.062,.062,-3.75+r(-.14,.14),1.16+r(0,.04),-1.5+r(-.1,.1),x("Orange peel","#da8e2b",.72));Pt("Coffee table foliage",0,0,.56,.29).position.set(2.55,.58,-.66);for(let T=0;T<3;T++){$("Photo display string",[[-8.23,2.82-T*.48,-2.75],[-8.23,2.77-T*.48,-1.5],[-8.23,2.82-T*.48,-.28]],I,.005);for(let X=0;X<4;X++){let de=-2.6+X*.68,Q=ee("Hanging instant-photo frame",.025,.35,.28,-8.2,2.62-T*.48,de,B,.004);ee("Photo miniature",.006,.24,.23,-8.182,2.65-T*.48,de,x("Photo print "+T+X,["#77949c","#ba9d84","#668696","#a9b0a1"][(T+X)%4]),.002),ee("Wooden photo clip",.025,.06,.025,-8.17,2.81-T*.48,de,Ge,.003)}}let Lt=(-2.6+(-2.6+3*.68))/2,Et=ze.position.z-Lt,Je=new dt;Je.name="Photo installation / centred over white couch";for(let T of[...d.children])/^(Photo display string|Hanging instant-photo frame|Photo miniature|Wooden photo clip)$/.test(T.name)&&Je.add(T);d.add(Je),Je.position.z=Et;for(let T of[-6.6,-3.6,1,5]){Ie("Ceiling downlight",.06,.06,.012,T,3.745,-3.5,N);let X=new ii("#ffe0b2",1,5.5,2);X.position.set(T,3.58,-3.5),o.add(X)}let Bt=new Ui;for(let[T,X,de]of[["wood-color.jpg","map",!0],["wood-normal.jpg","normalMap",!1],["wood-roughness.jpg","roughnessMap",!1]]){let Q=Bt.load("assets/"+T,()=>an());Q.wrapS=Q.wrapT=Bn,Q.repeat.set(5,4),Q.anisotropy=Math.min(8,a.capabilities.getMaxAnisotropy()),de&&(Q.colorSpace=Ct),X!=="map"&&(st[X]=Q)}st.bumpMap=null,st.normalScale=new ie(.5,.5),st.roughness=.55,st.color.set("#ffffff"),st.needsUpdate=!0;let vt=new mc;Promise.resolve(window.__GTGmodels).then(()=>Zx(vt,"assets/plant/plant.gltf")).then(T=>{let X=new Tn().setFromObject(T.scene),de=X.getSize(new A),Q=X.getCenter(new A);for(let[Me,Fe,Oe,at,mt]of[["Tall plant beside the kitchen",-7.7,-2.95,2.15,.7],["Monstera behind the lounge",1.08,-4,2.08,-.5]]){let At=d.getObjectByName(Me);At&&(At.visible=!1);let Jt=T.scene.clone(!0);Jt.position.set(-Q.x,-X.min.y,-Q.z),Jt.traverse(un=>{un.isMesh&&(un.castShadow=!0,un.receiveShadow=!0,un.material&&(un.material.envMapIntensity=.35))});let kt=new dt;kt.name=Me+" / detailed botanical model",kt.add(Jt),kt.scale.setScalar(at/de.y),kt.position.set(Fe,0,Oe),kt.rotation.y=mt,d.add(kt)}a.shadowMap.needsUpdate=!0,an()}).catch(()=>{console.warn("Detailed plants unavailable; procedural foliage remains.")});let _n=x("Blue upholstery piping","#35546f",.96);for(let T of oe.children)if(T.name==="Seat cushion"){let X=T.position,de=T.geometry.parameters.width,Q=T.geometry.parameters.depth;$("Hand-stitched cushion piping",[[X.x-de/2+.06,X.y+.08,X.z+Q/2-.025],[X.x+de/2-.06,X.y+.08,X.z+Q/2-.025],[X.x+de/2-.03,X.y+.08,X.z+Q/2-.08]],_n,.005,oe)}let vi=x("Linen throw","#a3a9a0",.97,0,{bumpMap:re,bumpScale:.012}),yn=ee("Folded linen throw",.46,.045,.69,-1.75,.65,.05,vi,.02,oe);yn.rotation.y=-.12,ee("Draped throw hem",.46,.33,.035,-1.78,.49,.4,vi,.015,oe);for(let T=0;T<4;T++){let X=-5.2+T*.58;Ie("Upper cabinet plant pot",.1,.085,.15,X,3.32,-4.7,ce);for(let de=0;de<3;de++){let Q=X+r(-.09,.09),Me=r(.28,.65);$("Trailing vine",[[Q,3.37,-4.65],[Q+.1,3.15,-4.54],[Q-.07,3.37-Me,-4.5]],se,.004);for(let Fe=0;Fe<6;Fe++){let Oe=Fe/6;te("Vine leaf",.045,.065,.018,Q+Math.sin(Fe*2)*.045,3.36-Me*Oe,-4.51,J).rotation.z=r(-1,1)}}}ee("Desk phone",.087,.011,.17,-.6,.942,.46,E,.012,we);let Mi=new et(new Cn(.13,.022,8,36,Math.PI*1.28),E);Mi.rotation.x=Math.PI/2,Mi.position.set(-.35,.961,.42),we.add(Mi);for(let T of[-.47,-.23])te("Headphone ear cushion",.045,.025,.065,T,.95,.45,v,we);let Ot=new si("#ffc078",1.35);Ot.position.set(7,2.6,-5),o.add(Ot);for(let T of["Ceiling","Right plaster wall"]){let X=d.getObjectByName(T);X&&(X.visible=!1)}let xn=d.getObjectByName("Left photo wall");xn.scale.z=.775,xn.position.z=1;let wn={position:h.position.clone(),target:f.target.clone()},jt=!0,on=0,Us=null;function an(){jt=!0}f.addEventListener("change",an);window.__gtControls=f;let hp=Vf({room:d,scene:o,camera:h,renderer:a,requestRender:an});Us=jf({scene:o,room:d,camera:h,controls:f,renderer:a,team:hp,requestRender:an,home:wn});let Du=op(a,o,h),up=ap({scene:o,room:d,firelight:He,flames:U.children.filter(T=>T.name==="Flame"),reduce:H});function bc(){let T=n().w/n().h,X=Math.max(24,15*T);h.left=-X/2,h.right=X/2,h.top=X/T/2,h.bottom=-X/T/2,h.updateProjectionMatrix(),a.setSize(n().w,n().h),Du.setSize(n().w,n().h,l),an()}window.addEventListener("resize",bc),document.addEventListener("visibilitychange",an),bc(),a.shadowMap.autoUpdate=!1,a.shadowMap.needsUpdate=!0;let dp=!0;try{new ResizeObserver(()=>bc()).observe(e("view"))}catch{}function Nu(T){if(requestAnimationFrame(Nu),document.hidden||!dp||T-on<1e3/61)return;on=T;let X=Us.update(T),de=f.update(),Q=Z(T);(jt||de||X||Q)&&(up.update(T/1e3),Du.render(),jt=!1,document.body.dataset.ready="true")}requestAnimationFrame(Nu),setTimeout(()=>{e("loading").style.opacity="0",setTimeout(()=>e("loading").hidden=!0,650),an()},500)}function Kx(s,e){let t=n=>new Promise((i,r)=>{let o=document.createElement("script");o.src=n,o.async=!0,o.onload=i,o.onerror=()=>r(new Error("asset pack failed: "+n)),document.head.appendChild(o)});return e?Promise.allSettled(s.map(t)):Promise.all(s.map(t))}window.__GTG=window.__GTG||{};var Lu=!1;window.GTGame={load:Kx,loadPaola:__gtPaolaLoad,loadCharacter:__gtCharLoad,start(s){return __pgLocked=!0,Lu||(window.__GTGmodels=s,cp(),Lu=!0),!0},started:()=>Lu,version:"v14.2"};})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
