(()=>{var Pp=0,Wu=1,Lp=2;var zs=1,Ic=2,da=3,ks=0,Pn=1,dn=2,lr=0,pa=1,oi=2,Xu=3,qu=4,Dp=5;var cr=100,Np=101,Up=102,Fp=103,Op=104,Bp=200,zp=201,kp=202,Hp=203,Yu=204,Zu=205,Gp=206,Vp=207,Wp=208,Xp=209,qp=210,Yp=211,Zp=212,$p=213,Jp=214,$l=0,Jl=1,Kl=2,Kr=3,Ql=4,jl=5,tc=6,ec=7,Pc=0,Kp=1,Qp=2,ki=0,$u=1,Ju=2,Ku=3,Qu=4,ju=5,tf=6,ef=7;var nf=300,hr=301,ma=302,Lc=303,Dc=304,Qr=1e3,Fi=1001,nc=1002,nn=1003,jp=1004;var ko=1005;var Cn=1006,Nc=1007;var ms=1008;var Kn=1009,sf=1010,rf=1011,ga=1012,Uc=1013,Ai=1014,gi=1015,Qn=1016,Fc=1017,Oc=1018,ur=1020,af=35902,of=35899,lf=1021,cf=1022,Ri=1023,hs=1026,gs=1027,Bc=1028,zc=1029,Hs=1030,kc=1031;var Hc=1033,Ho=33776,Go=33777,Vo=33778,Wo=33779,Gc=35840,Vc=35841,Wc=35842,Xc=35843,qc=36196,Yc=37492,Zc=37496,$c=37488,Jc=37489,Xo=37490,Kc=37491,Qc=37808,jc=37809,th=37810,eh=37811,nh=37812,ih=37813,sh=37814,rh=37815,ah=37816,oh=37817,lh=37818,ch=37819,hh=37820,uh=37821,fh=36492,dh=36494,ph=36495,mh=36283,gh=36284,qo=36285,xh=36286;var ro=2300,ic=2301,Yl=2302,Pu=2303,Lu=2400,Du=2401,Nu=2402;var t0=3200;var Yo=0,e0=1,xs="",Wn="srgb",ao="srgb-linear",oo="linear",Ue="srgb";var Zl=7680;var n0=519,i0=512,s0=513,r0=514,hf=515,a0=516,o0=517,uf=518,ff=519,df=35044;var pf="300 es",pi=2e3,jr=2001;function qg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Yg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function l0(){let n=lo("canvas");return n.style.display="block",n}var Zd={},ta=null;function co(...n){let t="THREE."+n.shift();ta?ta("log",t,...n):console.log(t,...n)}function c0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Kt(...n){n=c0(n);let t="THREE."+n.shift();if(ta)ta("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function te(...n){n=c0(n);let t="THREE."+n.shift();if(ta)ta("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function to(...n){let t=n.join(" ");t in Zd||(Zd[t]=!0,Kt(...n))}function h0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var u0={[$l]:$l,[Kl]:tc,[Ql]:Ql,[Kr]:jl,[Jl]:Jl,[tc]:Kl,[ec]:ec,[jl]:Kr},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$d=1234567,eo=Math.PI/180,ir=180/Math.PI;function _s(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function mf(n,t){return(n%t+t)%t}function Zg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function $g(n,t,e){return n!==t?(e-n)/(t-n):0}function no(n,t,e){return(1-e)*n+e*t}function Jg(n,t,e,i){return no(n,t,1-Math.exp(-e*i))}function Kg(n,t=1){return t-Math.abs(mf(n,t*2)-t)}function Qg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function jg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function tx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ex(n,t){return n+Math.random()*(t-n)}function nx(n){return n*(.5-Math.random())}function ix(n){n!==void 0&&($d=n);let t=$d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sx(n){return n*eo}function rx(n){return n*ir}function ax(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ox(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lx(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),f=r((t-i)/2),h=a((t-i)/2),d=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*f,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*d,o*c);break;case"YXY":n.set(l*d,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*d,o*u,o*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _h(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(n,t){if(t.constructor===Float32Array)return n;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function _f(n,t){if(t.constructor===Float32Array)return n;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var yh={DEG2RAD:eo,RAD2DEG:ir,generateUUID:_s,clamp:ge,euclideanModulo:mf,mapLinear:Zg,inverseLerp:$g,lerp:no,damp:Jg,pingpong:Kg,smoothstep:Qg,smootherstep:jg,randInt:tx,randFloat:ex,randFloatSpread:nx,seededRandom:ix,degToRad:sx,radToDeg:rx,isPowerOfTwo:ax,ceilPowerOfTwo:ox,floorPowerOfTwo:gf,setQuaternionFromProperEuler:lx,normalize:_f,denormalize:xf},ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],m=r[a+2],b=r[a+3];if(f!==b||l!==h||c!==d||u!==m){let g=l*h+c*d+u*m+f*b;g<0&&(h=-h,d=-d,m=-m,b=-b,g=-g);let x=1-o;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);x=Math.sin(x*y)/M,o=Math.sin(o*y)/M,l=l*x+h*o,c=c*x+d*o,u=u*x+m*o,f=f*x+b*o}else{l=l*x+h*o,c=c*x+d*o,u=u*x+m*o,f=f*x+b*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*d-c*h,t[e+1]=l*m+u*h+c*f-o*d,t[e+2]=c*m+u*d+o*h-l*f,t[e+3]=u*m-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return au.copy(this).projectOnVector(t),this.sub(au)}reflect(t){return this.sub(au.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new k,Jd=new gn,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],b=s[0],g=s[3],x=s[6],y=s[1],M=s[4],S=s[7],T=s[2],_=s[5],p=s[8];return r[0]=a*b+o*y+l*T,r[3]=a*g+o*M+l*_,r[6]=a*x+o*S+l*p,r[1]=c*b+u*y+f*T,r[4]=c*g+u*M+f*_,r[7]=c*x+u*S+f*p,r[2]=h*b+d*y+m*T,r[5]=h*g+d*M+m*_,r[8]=h*x+d*S+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=e*f+i*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return t[0]=f*b,t[1]=(s*c-u*i)*b,t[2]=(o*i-s*a)*b,t[3]=h*b,t[4]=(u*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=d*b,t[7]=(i*l-c*e)*b,t[8]=(a*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return to("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ou.makeScale(t,e)),this}rotate(t){return to("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ou.makeRotation(-t)),this}translate(t,e){return to("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ou.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ou=new ie,Kd=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qd=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cx(){let n={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ue&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ue&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ao]:{primaries:t,whitePoint:i,transfer:oo,toXYZ:Kd,fromXYZ:Qd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:Kd,fromXYZ:Qd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),n}var be=cx();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Lr,sc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Lr===void 0&&(Lr=lo("canvas")),Lr.width=t.width,Lr.height=t.height;let s=Lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Lr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cs(e[i]/255)*255):e[i]=cs(e[i]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hx=0,ea=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lu(s[a].image)):r.push(lu(s[a]))}else r=lu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function lu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var ux=0,cu=new k,qn=class n extends Bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Fi,s=Fi,r=Cn,a=ms,o=Ri,l=Kn,c=n.DEFAULT_ANISOTROPY,u=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=_s(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cu).x}get height(){return this.source.getSize(cu).y}get depth(){return this.source.getSize(cu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qr:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qr:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=nf;qn.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],b=l[2],g=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+b)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,S=(d+1)/2,T=(x+1)/2,_=(u+h)/4,p=(f+b)/4,v=(m+g)/4;return M>S&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=_/i,r=p/i):S>T?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=_/s,r=v/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=p/r,s=v/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-b)*(f-b)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-b)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends Bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new qn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ea(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends rc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ho=class extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,f,h,d,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,h,d,m,b,g)}set(t,e,i,s,r,a,o,l,c,u,f,h,d,m,b,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=m,x[11]=b,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),a=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,m=o*u,b=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=h-b*c,e[9]=-o*l,e[2]=b-h*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,m=c*u,b=c*f;e[0]=h+b*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=b+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,m=c*u,b=c*f;e[0]=h-b*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=b-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,m=o*u,b=o*f;e[0]=l*u,e[4]=m*c-d,e[8]=h*c+b,e[1]=l*f,e[5]=b*c+h,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,m=o*l,b=o*c;e[0]=l*u,e[4]=b-h*f,e[8]=m*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+m,e[10]=h-b*f}else if(t.order==="XZY"){let h=a*l,d=a*c,m=o*l,b=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+b,e[5]=a*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*u,e[10]=b*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fx,t,dx)}lookAt(t,e,i){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),As.crossVectors(i,ei),As.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),As.crossVectors(i,ei)),As.normalize(),yl.crossVectors(ei,As),s[0]=As.x,s[4]=yl.x,s[8]=ei.x,s[1]=As.y,s[5]=yl.y,s[9]=ei.y,s[2]=As.z,s[6]=yl.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],b=i[6],g=i[10],x=i[14],y=i[3],M=i[7],S=i[11],T=i[15],_=s[0],p=s[4],v=s[8],I=s[12],C=s[1],L=s[5],F=s[9],N=s[13],R=s[2],O=s[6],z=s[10],G=s[14],Z=s[3],V=s[7],Y=s[11],$=s[15];return r[0]=a*_+o*C+l*R+c*Z,r[4]=a*p+o*L+l*O+c*V,r[8]=a*v+o*F+l*z+c*Y,r[12]=a*I+o*N+l*G+c*$,r[1]=u*_+f*C+h*R+d*Z,r[5]=u*p+f*L+h*O+d*V,r[9]=u*v+f*F+h*z+d*Y,r[13]=u*I+f*N+h*G+d*$,r[2]=m*_+b*C+g*R+x*Z,r[6]=m*p+b*L+g*O+x*V,r[10]=m*v+b*F+g*z+x*Y,r[14]=m*I+b*N+g*G+x*$,r[3]=y*_+M*C+S*R+T*Z,r[7]=y*p+M*L+S*O+T*V,r[11]=y*v+M*F+S*z+T*Y,r[15]=y*I+M*N+S*G+T*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],m=t[3],b=t[7],g=t[11],x=t[15],y=l*d-c*h,M=o*d-c*f,S=o*h-l*f,T=a*d-c*u,_=a*h-l*u,p=a*f-o*u;return e*(b*y-g*M+x*S)-i*(m*y-g*T+x*_)+s*(m*M-b*T+x*p)-r*(m*S-b*_+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],m=t[12],b=t[13],g=t[14],x=t[15],y=e*o-i*a,M=e*l-s*a,S=e*c-r*a,T=i*l-s*o,_=i*c-r*o,p=s*c-r*l,v=u*b-f*m,I=u*g-h*m,C=u*x-d*m,L=f*g-h*b,F=f*x-d*b,N=h*x-d*g,R=y*N-M*F+S*L+T*C-_*I+p*v;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return t[0]=(o*N-l*F+c*L)*O,t[1]=(s*F-i*N-r*L)*O,t[2]=(b*p-g*_+x*T)*O,t[3]=(h*_-f*p-d*T)*O,t[4]=(l*C-a*N-c*I)*O,t[5]=(e*N-s*C+r*I)*O,t[6]=(g*S-m*p-x*M)*O,t[7]=(u*p-h*S+d*M)*O,t[8]=(a*F-o*C+c*v)*O,t[9]=(i*C-e*F-r*v)*O,t[10]=(m*_-b*S+x*y)*O,t[11]=(f*S-u*_-d*y)*O,t[12]=(o*I-a*L-l*v)*O,t[13]=(e*L-i*I+s*v)*O,t[14]=(b*M-m*T-g*y)*O,t[15]=(u*T-f*M+h*y)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,b=a*u,g=a*f,x=o*f,y=l*c,M=l*u,S=l*f,T=i.x,_=i.y,p=i.z;return s[0]=(1-(b+x))*T,s[1]=(d+S)*T,s[2]=(m-M)*T,s[3]=0,s[4]=(d-S)*_,s[5]=(1-(h+x))*_,s[6]=(g+y)*_,s[7]=0,s[8]=(m+M)*p,s[9]=(g-y)*p,s[10]=(1-(h+b))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let c=1/a,u=1/o,f=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=f,Mi.elements[9]*=f,Mi.elements[10]*=f,e.setFromRotationMatrix(Mi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=pi,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),m,b;if(l)m=r/(a-r),b=a*r/(a-r);else if(o===pi)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===jr)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=pi,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),m,b;if(l)m=1/(a-r),b=a/(a-r);else if(o===pi)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===jr)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Dr=new k,Mi=new xe,fx=new k(0,0,0),dx=new k(1,1,1),As=new k,yl=new k,ei=new k,jd=new xe,tp=new gn,ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tp.setFromEuler(this),this.setFromQuaternion(tp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},px=0,ep=new k,Nr=new gn,is=new xe,vl=new k,Va=new k,mx=new k,gx=new gn,np=new k(1,0,0),ip=new k(0,1,0),sp=new k(0,0,1),rp={type:"added"},xx={type:"removed"},Ur={type:"childadded",child:null},hu={type:"childremoved",child:null},Ve=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new ii,i=new gn,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ie}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(np,t)}rotateY(t){return this.rotateOnAxis(ip,t)}rotateZ(t){return this.rotateOnAxis(sp,t)}translateOnAxis(t,e){return ep.copy(t).applyQuaternion(this.quaternion),this.position.add(ep.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(np,t)}translateY(t){return this.translateOnAxis(ip,t)}translateZ(t){return this.translateOnAxis(sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vl.copy(t):vl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Va,vl,this.up):is.lookAt(vl,Va,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(is),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rp),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xx),hu.child=t,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rp),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,t,mx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,gx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new k(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ne=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},_x={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,i),x=this._getHandJoint(c,b);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_x)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function uu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=mf(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=uu(a,r,t+1/3),this.g=uu(a,r,t),this.b=uu(a,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Wn){function i(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wn){let i=f0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wn){return be.workingToColorSpace(Fn.copy(this),t),Math.round(ge(Fn.r*255,0,255))*65536+Math.round(ge(Fn.g*255,0,255))*256+Math.round(ge(Fn.b*255,0,255))}getHexString(t=Wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Fn.copy(this),e);let i=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Wn){be.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,i=Fn.g,s=Fn.b;return t!==Wn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Rs),this.setHSL(Rs.h+t,Rs.s+e,Rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rs),t.getHSL(Ml);let i=no(Rs.h,Ml.h,e),s=no(Rs.s,Ml.s,e),r=no(Rs.l,Ml.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ut;Ut.NAMES=f0;var fo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},us=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new k,ss=new k,fu=new k,rs=new k,Fr=new k,Or=new k,ap=new k,du=new k,pu=new k,mu=new k,gu=new Ze,xu=new Ze,_u=new Ze,ls=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Si.subVectors(t,e),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Si.subVectors(s,e),ss.subVectors(i,e),fu.subVectors(t,e);let a=Si.dot(Si),o=Si.dot(ss),l=Si.dot(fu),c=ss.dot(ss),u=ss.dot(fu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(a,rs.y),l.addScaledVector(o,rs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return gu.setScalar(0),xu.setScalar(0),_u.setScalar(0),gu.fromBufferAttribute(t,e),xu.fromBufferAttribute(t,i),_u.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gu,r.x),a.addScaledVector(xu,r.y),a.addScaledVector(_u,r.z),a}static isFrontFacing(t,e,i,s){return Si.subVectors(i,e),ss.subVectors(t,e),Si.cross(ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Si.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Fr.subVectors(s,i),Or.subVectors(r,i),du.subVectors(t,i);let l=Fr.dot(du),c=Or.dot(du);if(l<=0&&c<=0)return e.copy(i);pu.subVectors(t,s);let u=Fr.dot(pu),f=Or.dot(pu);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Fr,a);mu.subVectors(t,r);let d=Fr.dot(mu),m=Or.dot(mu);if(m>=0&&d<=m)return e.copy(r);let b=d*c-l*m;if(b<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Or,o);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return ap.subVectors(r,s),o=(f-u)/(f-u+(d-m)),e.copy(s).addScaledVector(ap,o);let x=1/(g+b+h);return a=b*x,o=h*x,e.copy(i).addScaledVector(Fr,a).addScaledVector(Or,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sl.copy(i.boundingBox)),Sl.applyMatrix4(t.matrixWorld),this.union(Sl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wa),bl.subVectors(this.max,Wa),Br.subVectors(t.a,Wa),zr.subVectors(t.b,Wa),kr.subVectors(t.c,Wa),Cs.subVectors(zr,Br),Is.subVectors(kr,zr),js.subVectors(Br,kr);let e=[0,-Cs.z,Cs.y,0,-Is.z,Is.y,0,-js.z,js.y,Cs.z,0,-Cs.x,Is.z,0,-Is.x,js.z,0,-js.x,-Cs.y,Cs.x,0,-Is.y,Is.x,0,-js.y,js.x,0];return!yu(e,Br,zr,kr,bl)||(e=[1,0,0,0,1,0,0,0,1],!yu(e,Br,zr,kr,bl))?!1:(wl.crossVectors(Cs,Is),e=[wl.x,wl.y,wl.z],yu(e,Br,zr,kr,bl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new k,new k,new k,new k,new k,new k,new k,new k],bi=new k,Sl=new zi,Br=new k,zr=new k,kr=new k,Cs=new k,Is=new k,js=new k,Wa=new k,bl=new k,wl=new k,tr=new k;function yu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){tr.fromArray(n,r);let o=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=t.dot(tr),c=e.dot(tr),u=i.dot(tr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var un=new k,El=new ut,yx=0,On=class extends Bi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=df,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?_h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)El.fromBufferAttribute(this,e),El.applyMatrix3(t),this.setXY(e,El.x,El.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_f(t,this.array)}};var po=class extends On{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var mo=class extends On{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ee=class extends On{constructor(t,e,i){super(new Float32Array(t),e,i)}},vx=new zi,Xa=new k,vu=new k,fs=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xa.subVectors(t,this.center);let e=Xa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Xa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xa.copy(t.center).add(vu)),this.expandByPoint(Xa.copy(t.center).sub(vu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mx=0,di=new xe,Mu=new Ve,Hr=new k,ni=new zi,qa=new zi,bn=new k,an=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qg(t)?mo:po)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,i){return di.makeTranslation(t,e,i),this.applyMatrix4(di),this}scale(t,e,i){return di.makeScale(t,e,i),this.applyMatrix4(di),this}lookAt(t){return Mu.lookAt(t),Mu.updateMatrix(),this.applyMatrix4(Mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qa.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors(ni.min,qa.min),ni.expandByPoint(bn),bn.addVectors(ni.max,qa.max),ni.expandByPoint(bn)):(ni.expandByPoint(qa.min),ni.expandByPoint(qa.max))}ni.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)bn.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(t,c),bn.add(Hr)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new On(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new k,l[I]=new k;let u=new k,f=new k,h=new k,d=new ut,m=new ut,b=new ut,g=new k,x=new k;function y(I,C,L){c[I]=c[C]=c[L]=1,u.fromBufferAttribute(i,I),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,L),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),b.fromBufferAttribute(r,L),f.sub(u),h.sub(u),m.sub(d),b.sub(d);let F=1/(m.x*b.y-b.x*m.y);isFinite(F)&&(g.copy(f).multiplyScalar(b.y).addScaledVector(h,-m.y).multiplyScalar(F),x.copy(h).multiplyScalar(m.x).addScaledVector(f,-b.x).multiplyScalar(F),o[I].add(g),o[C].add(g),o[L].add(g),l[I].add(x),l[C].add(x),l[L].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,C=M.length;I<C;++I){let L=M[I],F=L.start,N=L.count;for(let R=F,O=F+N;R<O;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let S=new k,T=new k,_=new k,p=new k;function v(I){_.fromBufferAttribute(s,I),p.copy(_);let C=o[I];S.copy(C),S.sub(_.multiplyScalar(_.dot(C))).normalize(),T.crossVectors(p,C);let F=T.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,F)}for(let I=0,C=i.count;I<C;++I)c[I]&&v(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,f=new k;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),b=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*u;for(let x=0;x<u;x++)h[m++]=c[d++]}return new On(h,u,f)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},go=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=df,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=op(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=op(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function op(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=_s()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Vn=new k,ia=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?_h(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new On(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_f(t,this.data.array)}},Su=new k,Sx=new k,bx=new ie,wi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Su.subVectors(i,e).cross(Sx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||bx.getNormalMatrix(t),s=this.coplanarPoint(Su).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wx=0,Ei=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=pa,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=Zu,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=n0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zl,this.stencilZFail=Zl,this.stencilZPass=Zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},sr=class extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gr,Ya=new k,Vr=new k,Wr=new k,Xr=new ut,Za=new ut,d0=new xe,Tl=new k,$a=new k,Al=new k,lp=new ut,bu=new ut,cp=new ut,sa=class extends Ve{constructor(t=new sr){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new an;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new go(e,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new ia(i,3,0,!1)),Gr.setAttribute("uv",new ia(i,2,3,!1))}this.geometry=Gr,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vr.setFromMatrixScale(this.matrixWorld),d0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vr.multiplyScalar(-Wr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Rl(Tl.set(-.5,-.5,0),Wr,a,Vr,s,r),Rl($a.set(.5,-.5,0),Wr,a,Vr,s,r),Rl(Al.set(.5,.5,0),Wr,a,Vr,s,r),lp.set(0,0),bu.set(1,0),cp.set(1,1);let o=t.ray.intersectTriangle(Tl,$a,Al,!1,Ya);if(o===null&&(Rl($a.set(-.5,.5,0),Wr,a,Vr,s,r),bu.set(0,1),o=t.ray.intersectTriangle(Tl,Al,$a,!1,Ya),o===null))return;let l=t.ray.origin.distanceTo(Ya);l<t.near||l>t.far||e.push({distance:l,point:Ya.clone(),uv:ls.getInterpolation(Ya,Tl,$a,Al,lp,bu,cp,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Rl(n,t,e,i,s,r){Xr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Za.x=r*Xr.x-s*Xr.y,Za.y=s*Xr.x+r*Xr.y):Za.copy(Xr),n.copy(t),n.x+=Za.x,n.y+=Za.y,n.applyMatrix4(d0)}var os=new k,wu=new k,Cl=new k,Il=new k,xo=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wu.copy(t).add(e).multiplyScalar(.5),Cl.copy(e).sub(t).normalize(),Il.copy(this.origin).sub(wu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Cl),o=Il.dot(this.direction),l=-Il.dot(Cl),c=Il.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let b=1/u;f*=b,h*=b,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wu).addScaledVector(Cl,h),d}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,m=e.x-a.x,b=e.y-a.y,g=e.z-a.z,x=i.x-a.x,y=i.y-a.y,M=i.z-a.z,S=Math.abs(l),T=Math.abs(c),_=Math.abs(u),p,v,I,C,L,F,N,R,O,z,G,Z;if(S>=T&&S>=_?(I=l,F=f,O=m,Z=x,l>=0?(p=c,v=u,C=h,L=d,N=b,R=g,z=y,G=M):(p=u,v=c,C=d,L=h,N=g,R=b,z=M,G=y)):T>=_?(I=c,F=h,O=b,Z=y,c>=0?(p=u,v=l,C=d,L=f,N=g,R=m,z=M,G=x):(p=l,v=u,C=f,L=d,N=m,R=g,z=x,G=M)):(I=u,F=d,O=g,Z=M,u>=0?(p=l,v=c,C=f,L=h,N=m,R=b,z=x,G=y):(p=c,v=l,C=h,L=f,N=b,R=m,z=y,G=x)),I===0)return null;let V=p/I,Y=v/I,$=1/I,pt=C-V*F,Nt=L-Y*F,K=N-V*O,mt=R-Y*O,bt=z-V*Z,Ft=G-Y*Z,At=bt*mt-Ft*K,Vt=pt*Ft-Nt*bt,Oe=K*Nt-mt*pt;if(s){if(At<0||Vt<0||Oe<0)return null}else if((At<0||Vt<0||Oe<0)&&(At>0||Vt>0||Oe>0))return null;let qt=At+Vt+Oe;if(qt===0)return null;let pe=$*(At*F+Vt*O+Oe*Z);return(qt>0?pe<0:pe>0)?null:this.at(pe/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hp=new xe,er=new xo,Pl=new fs,up=new k,Ll=new k,Dl=new k,Nl=new k,Eu=new k,Ul=new k,fp=new k,Fl=new k,Dt=class extends Ve{constructor(t=new an,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ul.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Eu.fromBufferAttribute(f,t),a?Ul.addScaledVector(Eu,u):Ul.addScaledVector(Eu.sub(e),u))}e.add(Ul)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(Pl.containsPoint(er.origin)===!1&&(er.intersectSphere(Pl,up)===null||er.origin.distanceToSquared(up)>(t.far-t.near)**2))&&(hp.copy(r).invert(),er.copy(t.ray).applyMatrix4(hp),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=h.length;m<b;m++){let g=h[m],x=a[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,T=M;S<T;S+=3){let _=o.getX(S),p=o.getX(S+1),v=o.getX(S+2);s=Ol(this,x,t,i,c,u,f,_,p,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let g=m,x=b;g<x;g+=3){let y=o.getX(g),M=o.getX(g+1),S=o.getX(g+2);s=Ol(this,a,t,i,c,u,f,y,M,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,b=h.length;m<b;m++){let g=h[m],x=a[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,T=M;S<T;S+=3){let _=S,p=S+1,v=S+2;s=Ol(this,x,t,i,c,u,f,_,p,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let g=m,x=b;g<x;g+=3){let y=g,M=g+1,S=g+2;s=Ol(this,a,t,i,c,u,f,y,M,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ex(n,t,e,i,s,r,a,o){let l;if(t.side===Pn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ks,o),l===null)return null;Fl.copy(o),Fl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fl);return c<e.near||c>e.far?null:{distance:c,point:Fl.clone(),object:n}}function Ol(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ll),n.getVertexPosition(l,Dl),n.getVertexPosition(c,Nl);let u=Ex(n,t,e,i,Ll,Dl,Nl,fp);if(u){let f=new k;ls.getBarycoord(fp,Ll,Dl,Nl,f),s&&(u.uv=ls.getInterpolatedAttribute(s,o,l,c,f,new ut)),r&&(u.uv1=ls.getInterpolatedAttribute(r,o,l,c,f,new ut)),a&&(u.normal=ls.getInterpolatedAttribute(a,o,l,c,f,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};ls.getNormal(Ll,Dl,Nl,h.normal),u.face=h,u.barycoord=f}return u}var _o=class extends qn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=nn,u=nn,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ra=class extends On{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new xe,dp=new xe,Bl=[],pp=new zi,Tx=new xe,Ja=new Dt,Ka=new fs,In=class extends Dt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Tx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qr),pp.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(pp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qr),Ka.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Ka)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ja.geometry=this.geometry,Ja.material=this.material,Ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(i),t.ray.intersectsSphere(Ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),dp.multiplyMatrices(i,qr),Ja.matrixWorld=dp,Ja.raycast(t,Bl);for(let a=0,o=Bl.length;a<o;a++){let l=Bl[a];l.instanceId=r,l.object=this,e.push(l)}Bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _o(new Float32Array(s*this.count),s,this.count,Bc,gi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nr=new fs,Ax=new ut(.5,.5),zl=new k,Ls=class{constructor(t=new wi,e=new wi,i=new wi,s=new wi,r=new wi,a=new wi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],b=r[9],g=r[10],x=r[11],y=r[12],M=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,d-u,x-m,T-y).normalize(),s[1].setComponents(c+a,d+u,x+m,T+y).normalize(),s[2].setComponents(c+o,d+f,x+b,T+M).normalize(),s[3].setComponents(c-o,d-f,x-b,T-M).normalize(),i)s[4].setComponents(l,h,g,S).normalize(),s[5].setComponents(c-l,d-h,x-g,T-S).normalize();else if(s[4].setComponents(c-l,d-h,x-g,T-S).normalize(),e===pi)s[5].setComponents(c+l,d+h,x+g,T+S).normalize();else if(e===jr)s[5].setComponents(l,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);let e=Ax.distanceTo(t.center);return nr.radius=.7071067811865476+e,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(zl.x=s.normal.x>0?t.max.x:t.min.x,zl.y=s.normal.y>0?t.max.y:t.min.y,zl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mp=new xe,oc=class n{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ls),i[s].setFromProjectionMatrix(mp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ls),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var aa=class extends Ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},lc=new k,cc=new k,gp=new xe,Qa=new xo,kl=new fs,Tu=new k,xp=new k,yo=class extends Ve{constructor(t=new an,e=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)lc.fromBufferAttribute(e,s-1),cc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=lc.distanceTo(cc);t.setAttribute("lineDistance",new Ee(i,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(s),kl.radius+=r,t.ray.intersectsSphere(kl)===!1)return;gp.copy(s).invert(),Qa.copy(t.ray).applyMatrix4(gp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let b=d,g=m-1;b<g;b+=c){let x=u.getX(b),y=u.getX(b+1),M=Hl(this,t,Qa,l,x,y,b);M&&e.push(M)}if(this.isLineLoop){let b=u.getX(m-1),g=u.getX(d),x=Hl(this,t,Qa,l,b,g,m-1);x&&e.push(x)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let b=d,g=m-1;b<g;b+=c){let x=Hl(this,t,Qa,l,b,b+1,b);x&&e.push(x)}if(this.isLineLoop){let b=Hl(this,t,Qa,l,m-1,d,m-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(lc.fromBufferAttribute(o,s),cc.fromBufferAttribute(o,r),e.distanceSqToSegment(lc,cc,Tu,xp)>i)return;Tu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Tu);if(!(c<t.near||c>t.far))return{distance:c,point:xp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var vo=class extends qn{constructor(t=[],e=hr,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rr=class extends qn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends qn{constructor(t,e,i=Ai,s,r,a,o=nn,l=nn,c,u=hs,f=1){if(u!==hs&&u!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ea(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mo=class extends ds{constructor(t,e=Ai,i=hr,s,r,a=nn,o=nn,l,c=hs){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},So=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Re=class n extends an{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2));function m(b,g,x,y,M,S,T,_,p,v,I){let C=S/p,L=T/v,F=S/2,N=T/2,R=_/2,O=p+1,z=v+1,G=0,Z=0,V=new k;for(let Y=0;Y<z;Y++){let $=Y*L-N;for(let pt=0;pt<O;pt++){let Nt=pt*C-F;V[b]=Nt*y,V[g]=$*M,V[x]=R,c.push(V.x,V.y,V.z),V[b]=0,V[g]=0,V[x]=_>0?1:-1,u.push(V.x,V.y,V.z),f.push(pt/p),f.push(1-Y/v),G+=1}}for(let Y=0;Y<v;Y++)for(let $=0;$<p;$++){let pt=h+$+O*Y,Nt=h+$+O*(Y+1),K=h+($+1)+O*(Y+1),mt=h+($+1)+O*Y;l.push(pt,Nt,mt),l.push(Nt,K,mt),Z+=6}o.addGroup(d,Z,I),d+=Z,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ds=class n extends an{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,u=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wn=class n extends an{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,b=[],g=i/2,x=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(d,2));function y(){let S=new k,T=new k,_=0,p=(e-t)/i;for(let v=0;v<=r;v++){let I=[],C=v/r,L=C*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,R=N*l+o,O=Math.sin(R),z=Math.cos(R);T.x=L*O,T.y=-C*i+g,T.z=L*z,f.push(T.x,T.y,T.z),S.set(O,p,z).normalize(),h.push(S.x,S.y,S.z),d.push(N,1-C),I.push(m++)}b.push(I)}for(let v=0;v<s;v++)for(let I=0;I<r;I++){let C=b[I][v],L=b[I+1][v],F=b[I+1][v+1],N=b[I][v+1];(t>0||I!==0)&&(u.push(C,L,N),_+=3),(e>0||I!==r-1)&&(u.push(L,F,N),_+=3)}c.addGroup(x,_,0),x+=_}function M(S){let T=m,_=new ut,p=new k,v=0,I=S===!0?t:e,C=S===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*C,0),h.push(0,C,0),d.push(.5,.5),m++;let L=m;for(let F=0;F<=s;F++){let R=F/s*l+o,O=Math.cos(R),z=Math.sin(R);p.x=I*z,p.y=g*C,p.z=I*O,f.push(p.x,p.y,p.z),h.push(0,C,0),_.x=O*.5+.5,_.y=z*.5*C+.5,d.push(_.x,_.y),m++}for(let F=0;F<s;F++){let N=T+F,R=L+F;S===!0?u.push(R,R+1,N):u.push(R+1,R,N),v+=3}c.addGroup(x,v,S===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fn=class n extends wn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bo=class n extends an{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new k,S=new k,T=new k;for(let _=0;_<e.length;_+=3)d(e[_+0],M),d(e[_+1],S),d(e[_+2],T),l(M,S,T,y)}function l(y,M,S,T){let _=T+1,p=[];for(let v=0;v<=_;v++){p[v]=[];let I=y.clone().lerp(S,v/_),C=M.clone().lerp(S,v/_),L=_-v;for(let F=0;F<=L;F++)F===0&&v===_?p[v][F]=I:p[v][F]=I.clone().lerp(C,F/L)}for(let v=0;v<_;v++)for(let I=0;I<2*(_-v)-1;I++){let C=Math.floor(I/2);I%2===0?(h(p[v][C+1]),h(p[v+1][C]),h(p[v][C])):(h(p[v][C+1]),h(p[v+1][C+1]),h(p[v+1][C]))}}function c(y){let M=new k;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(y),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function u(){let y=new k;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let S=g(y)/2/Math.PI+.5,T=x(y)/Math.PI+.5;a.push(S,1-T)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let M=a[y+0],S=a[y+2],T=a[y+4],_=Math.max(M,S,T),p=Math.min(M,S,T);_>.9&&p<.1&&(M<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,M){let S=y*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function m(){let y=new k,M=new k,S=new k,T=new k,_=new ut,p=new ut,v=new ut;for(let I=0,C=0;I<r.length;I+=9,C+=6){y.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),_.set(a[C+0],a[C+1]),p.set(a[C+2],a[C+3]),v.set(a[C+4],a[C+5]),T.copy(y).add(M).add(S).divideScalar(3);let L=g(T);b(_,C+0,y,L),b(p,C+2,M,L),b(v,C+4,S,L)}}function b(y,M,S,T){T<0&&y.x===1&&(a[M]=y.x-1),S.x===0&&S.z===0&&(a[M]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},wo=class n extends bo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],a=[],o=new k,l=new xe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ge(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ge(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},oa=class extends si{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hc=class extends oa{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yf(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var _p=new k,yp=new k,Au=new yf,Ru=new yf,Cu=new yf,uc=class extends si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(yp.subVectors(s[0],s[1]).add(s[0]),c=yp);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(_p.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=_p),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),Au.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,b,g),Ru.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,b,g),Cu.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,b,g)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Ru.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Cu.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Au.calc(l),Ru.calc(l),Cu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vp(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Rx(n,t){let e=1-n;return e*e*t}function Cx(n,t){return 2*(1-n)*n*t}function Ix(n,t){return n*n*t}function io(n,t,e,i){return Rx(n,t)+Cx(n,e)+Ix(n,i)}function Px(n,t){let e=1-n;return e*e*e*t}function Lx(n,t){let e=1-n;return 3*e*e*n*t}function Dx(n,t){return 3*(1-n)*n*n*t}function Nx(n,t){return n*n*n*t}function so(n,t,e,i,s){return Px(n,t)+Lx(n,e)+Dx(n,i)+Nx(n,s)}var Eo=class extends si{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(so(t,s.x,r.x,a.x,o.x),so(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fc=class extends si{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(so(t,s.x,r.x,a.x,o.x),so(t,s.y,r.y,a.y,o.y),so(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends si{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dc=class extends si{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends si{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(io(t,s.x,r.x,a.x),io(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pc=class extends si{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(io(t,s.x,r.x,a.x),io(t,s.y,r.y,a.y),io(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(vp(o,l.x,c.x,u.x,f.x),vp(o,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Uu=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:uc,CubicBezierCurve:Eo,CubicBezierCurve3:fc,EllipseCurve:oa,LineCurve:To,LineCurve3:dc,QuadraticBezierCurve:Ao,QuadraticBezierCurve3:pc,SplineCurve:Ro}),mc=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Uu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Co=class extends mc{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new To(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ao(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Eo(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ro(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new oa(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ns=class extends Co{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Co().fromJSON(s))}return this}};function Ux(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=p0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=kx(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,f=l;for(let h=e;h<s;h+=e){let d=n[h],m=n[h+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>f&&(f=m)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Io(r,a,e,o,l,c,0),a}function p0(n,t,e,i,s){let r;if(s===Kx(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Mp(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Mp(a/i|0,n[a],n[a+1],r);return r&&la(r,r.next)&&(Lo(r),r=r.next),r}function ar(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(la(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Lo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Io(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Xx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Ox(n,i,s,r):Fx(n)){t.push(l.i,n.i,c.i),Lo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Bx(ar(n),t),Io(n,t,e,i,s,r,2)):a===2&&zx(n,t,e,i,s,r):Io(ar(n),t,e,i,s,r,1);break}}}function Fx(n){let t=n.prev,e=n,i=n.next;if(Qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&ja(s,o,r,l,a,c,m.x,m.y)&&Qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ox(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),m=Math.min(u,f,h),b=Math.max(o,l,c),g=Math.max(u,f,h),x=Fu(d,m,t,e,i),y=Fu(b,g,t,e,i),M=n.prevZ,S=n.nextZ;for(;M&&M.z>=x&&S&&S.z<=y;){if(M.x>=d&&M.x<=b&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&ja(o,u,l,f,c,h,M.x,M.y)&&Qe(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=d&&S.x<=b&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&ja(o,u,l,f,c,h,S.x,S.y)&&Qe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=x;){if(M.x>=d&&M.x<=b&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&ja(o,u,l,f,c,h,M.x,M.y)&&Qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=b&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&ja(o,u,l,f,c,h,S.x,S.y)&&Qe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Bx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!la(i,s)&&g0(i,e,e.next,s)&&Po(i,s)&&Po(s,i)&&(t.push(i.i,e.i,s.i),Lo(e),Lo(e.next),e=n=s),e=e.next}while(e!==n);return ar(e)}function zx(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zx(a,o)){let l=x0(a,o);a=ar(a,a.next),l=ar(l,l.next),Io(a,t,e,i,s,r,0),Io(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function kx(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=p0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Yx(c))}s.sort(Hx);for(let r=0;r<s.length;r++)e=Gx(s[r],e);return e}function Hx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Gx(n,t){let e=Vx(n,t);if(!e)return t;let i=x0(e,n);return ar(i,i.next),ar(e,e.next)}function Vx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(la(n,e))return e;do{if(la(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&m0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Po(e,n)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&Wx(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function Wx(n,t){return Qe(n.prev,n,t.prev)<0&&Qe(t.next,n,n.next)<0}function Xx(n,t,e,i){let s=n;do s.z===0&&(s.z=Fu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,qx(s)}function qx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Fu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Yx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function m0(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function ja(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&m0(n,t,e,i,s,r,a,o)}function Zx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!$x(n,t)&&(Po(n,t)&&Po(t,n)&&Jx(n,t)&&(Qe(n.prev,n,t.prev)||Qe(n,t.prev,t))||la(n,t)&&Qe(n.prev,n,n.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function la(n,t){return n.x===t.x&&n.y===t.y}function g0(n,t,e,i){let s=Vl(Qe(n,t,e)),r=Vl(Qe(n,t,i)),a=Vl(Qe(e,i,n)),o=Vl(Qe(e,i,t));return!!(s!==r&&a!==o||s===0&&Gl(n,e,t)||r===0&&Gl(n,i,t)||a===0&&Gl(e,n,i)||o===0&&Gl(e,t,i))}function Gl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Vl(n){return n>0?1:n<0?-1:0}function $x(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&g0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Po(n,t){return Qe(n.prev,n,n.next)<0?Qe(n,t,n.next)>=0&&Qe(n,n.prev,t)>=0:Qe(n,t,n.prev)<0||Qe(n,n.next,t)<0}function Jx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function x0(n,t){let e=Ou(n.i,n.x,n.y),i=Ou(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Mp(n,t,e,i){let s=Ou(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ou(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kx(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Bu=class{static triangulate(t,e,i=2){return Ux(t,e,i)}},Oi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Sp(t),bp(i,t);let a=t.length;e.forEach(Sp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,bp(i,e[l]);let o=Bu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Sp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function bp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Do=class n extends an{constructor(t=new Ns([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Qx,M,S=!1,T,_,p,v;if(x){M=x.getSpacedPoints(u),S=!0,h=!1;let at=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(u,at),_=new k,p=new k,v=new k}h||(g=0,d=0,m=0,b=0);let I=o.extractPoints(c),C=I.shape,L=I.holes;if(!Oi.isClockWise(C)){C=C.reverse();for(let at=0,yt=L.length;at<yt;at++){let gt=L[at];Oi.isClockWise(gt)&&(L[at]=gt.reverse())}}function N(at){let gt=10000000000000001e-36,Ot=at[0];for(let Rt=1;Rt<=at.length;Rt++){let oe=Rt%at.length,Wt=at[oe],ye=Wt.x-Ot.x,ve=Wt.y-Ot.y,Pe=ye*ye+ve*ve,H=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(Ot.x),Math.abs(Ot.y)),cn=gt*H*H;if(Pe<=cn){at.splice(oe,1),Rt--;continue}Ot=Wt}}N(C),L.forEach(N);let R=L.length,O=C;for(let at=0;at<R;at++){let yt=L[at];C=C.concat(yt)}function z(at,yt,gt){return yt||te("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(yt,gt)}let G=C.length;function Z(at,yt,gt){let Ot,Rt,oe,Wt=at.x-yt.x,ye=at.y-yt.y,ve=gt.x-at.x,Pe=gt.y-at.y,H=Wt*Wt+ye*ye,cn=Wt*Pe-ye*ve;if(Math.abs(cn)>Number.EPSILON){let me=Math.sqrt(H),ke=Math.sqrt(ve*ve+Pe*Pe),wt=yt.x-ye/me,en=yt.y+Wt/me,$t=gt.x-Pe/ke,ee=gt.y+ve/ke,P=(($t-wt)*Pe-(ee-en)*ve)/(Wt*Pe-ye*ve);Ot=wt+Wt*P-at.x,Rt=en+ye*P-at.y;let w=Ot*Ot+Rt*Rt;if(w<=2)return new ut(Ot,Rt);oe=Math.sqrt(w/2)}else{let me=!1;Wt>Number.EPSILON?ve>Number.EPSILON&&(me=!0):Wt<-Number.EPSILON?ve<-Number.EPSILON&&(me=!0):Math.sign(ye)===Math.sign(Pe)&&(me=!0),me?(Ot=-ye,Rt=Wt,oe=Math.sqrt(H)):(Ot=Wt,Rt=ye,oe=Math.sqrt(H/2))}return new ut(Ot/oe,Rt/oe)}let V=[];for(let at=0,yt=O.length,gt=yt-1,Ot=at+1;at<yt;at++,gt++,Ot++)gt===yt&&(gt=0),Ot===yt&&(Ot=0),V[at]=Z(O[at],O[gt],O[Ot]);let Y=[],$,pt=V.concat();for(let at=0,yt=R;at<yt;at++){let gt=L[at];$=[];for(let Ot=0,Rt=gt.length,oe=Rt-1,Wt=Ot+1;Ot<Rt;Ot++,oe++,Wt++)oe===Rt&&(oe=0),Wt===Rt&&(Wt=0),$[Ot]=Z(gt[Ot],gt[oe],gt[Wt]);Y.push($),pt=pt.concat($)}let Nt;if(g===0)Nt=Oi.triangulateShape(O,L);else{let at=[],yt=[];for(let gt=0;gt<g;gt++){let Ot=gt/g,Rt=d*Math.cos(Ot*Math.PI/2),oe=m*Math.sin(Ot*Math.PI/2)+b;for(let Wt=0,ye=O.length;Wt<ye;Wt++){let ve=z(O[Wt],V[Wt],oe);Vt(ve.x,ve.y,-Rt),Ot===0&&at.push(ve)}for(let Wt=0,ye=R;Wt<ye;Wt++){let ve=L[Wt];$=Y[Wt];let Pe=[];for(let H=0,cn=ve.length;H<cn;H++){let me=z(ve[H],$[H],oe);Vt(me.x,me.y,-Rt),Ot===0&&Pe.push(me)}Ot===0&&yt.push(Pe)}}Nt=Oi.triangulateShape(at,yt)}let K=Nt.length,mt=m+b;for(let at=0;at<G;at++){let yt=h?z(C[at],pt[at],mt):C[at];S?(p.copy(T.normals[0]).multiplyScalar(yt.x),_.copy(T.binormals[0]).multiplyScalar(yt.y),v.copy(M[0]).add(p).add(_),Vt(v.x,v.y,v.z)):Vt(yt.x,yt.y,0)}for(let at=1;at<=u;at++)for(let yt=0;yt<G;yt++){let gt=h?z(C[yt],pt[yt],mt):C[yt];S?(p.copy(T.normals[at]).multiplyScalar(gt.x),_.copy(T.binormals[at]).multiplyScalar(gt.y),v.copy(M[at]).add(p).add(_),Vt(v.x,v.y,v.z)):Vt(gt.x,gt.y,f/u*at)}for(let at=g-1;at>=0;at--){let yt=at/g,gt=d*Math.cos(yt*Math.PI/2),Ot=m*Math.sin(yt*Math.PI/2)+b;for(let Rt=0,oe=O.length;Rt<oe;Rt++){let Wt=z(O[Rt],V[Rt],Ot);Vt(Wt.x,Wt.y,f+gt)}for(let Rt=0,oe=L.length;Rt<oe;Rt++){let Wt=L[Rt];$=Y[Rt];for(let ye=0,ve=Wt.length;ye<ve;ye++){let Pe=z(Wt[ye],$[ye],Ot);S?Vt(Pe.x,Pe.y+M[u-1].y,M[u-1].x+gt):Vt(Pe.x,Pe.y,f+gt)}}}bt(),Ft();function bt(){let at=s.length/3;if(h){let yt=0,gt=G*yt;for(let Ot=0;Ot<K;Ot++){let Rt=Nt[Ot];Oe(Rt[2]+gt,Rt[1]+gt,Rt[0]+gt)}yt=u+g*2,gt=G*yt;for(let Ot=0;Ot<K;Ot++){let Rt=Nt[Ot];Oe(Rt[0]+gt,Rt[1]+gt,Rt[2]+gt)}}else{for(let yt=0;yt<K;yt++){let gt=Nt[yt];Oe(gt[2],gt[1],gt[0])}for(let yt=0;yt<K;yt++){let gt=Nt[yt];Oe(gt[0]+G*u,gt[1]+G*u,gt[2]+G*u)}}i.addGroup(at,s.length/3-at,0)}function Ft(){let at=s.length/3,yt=0;At(O,yt),yt+=O.length;for(let gt=0,Ot=L.length;gt<Ot;gt++){let Rt=L[gt];At(Rt,yt),yt+=Rt.length}i.addGroup(at,s.length/3-at,1)}function At(at,yt){let gt=at.length;for(;--gt>=0;){let Ot=gt,Rt=gt-1;Rt<0&&(Rt=at.length-1);for(let oe=0,Wt=u+g*2;oe<Wt;oe++){let ye=G*oe,ve=G*(oe+1),Pe=yt+Ot+ye,H=yt+Rt+ye,cn=yt+Rt+ve,me=yt+Ot+ve;qt(Pe,H,cn,me)}}}function Vt(at,yt,gt){l.push(at),l.push(yt),l.push(gt)}function Oe(at,yt,gt){pe(at),pe(yt),pe(gt);let Ot=s.length/3,Rt=y.generateTopUV(i,s,Ot-3,Ot-2,Ot-1);_e(Rt[0]),_e(Rt[1]),_e(Rt[2])}function qt(at,yt,gt,Ot){pe(at),pe(yt),pe(Ot),pe(yt),pe(gt),pe(Ot);let Rt=s.length/3,oe=y.generateSideWallUV(i,s,Rt-6,Rt-3,Rt-2,Rt-1);_e(oe[0]),_e(oe[1]),_e(oe[3]),_e(oe[1]),_e(oe[2]),_e(oe[3])}function pe(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function _e(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return jx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Uu[s.type]().fromJSON(s)),new n(i,t.options)}},Qx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],d=t[s*3+1],m=t[s*3+2],b=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-f),new ut(h,1-m),new ut(b,1-x)]:[new ut(o,1-l),new ut(u,1-f),new ut(d,1-m),new ut(g,1-x)]}};function jx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ca=class n extends bo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var mi=class n extends an{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],m=[],b=[],g=[];for(let x=0;x<u;x++){let y=x*h-a;for(let M=0;M<c;M++){let S=M*f-r;m.push(S,-y,0),b.push(0,0,1),g.push(M/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let M=y+c*x,S=y+c*(x+1),T=y+1+c*(x+1),_=y+1+c*x;d.push(M,S,_),d.push(S,T,_)}this.setIndex(d),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(b,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},No=class n extends an{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,h=(e-t)/s,d=new k,m=new ut;for(let b=0;b<=s;b++){for(let g=0;g<=i;g++){let x=r+g/i*a;d.x=f*Math.cos(x),d.y=f*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}f+=h}for(let b=0;b<s;b++){let g=b*(i+1);for(let x=0;x<i;x++){let y=x+g,M=y,S=y+i+1,T=y+i+2,_=y+1;o.push(M,S,_),o.push(S,T,_)}}this.setIndex(o),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Uo=class n extends an{constructor(t=new Ns([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(a,2));function c(u){let f=s.length/3,h=u.extractPoints(e),d=h.shape,m=h.holes;Oi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,x=m.length;g<x;g++){let y=m[g];Oi.isClockWise(y)===!0&&(m[g]=y.reverse())}let b=Oi.triangulateShape(d,m);for(let g=0,x=m.length;g<x;g++){let y=m[g];d=d.concat(y)}for(let g=0,x=d.length;g<x;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,x=b.length;g<x;g++){let y=b[g],M=y[0]+f,S=y[1]+f,T=y[2]+f;i.push(M,S,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return t_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function t_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}function fr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(wp(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(wp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function zn(n){let t={};for(let e=0;e<n.length;e++){let i=fr(n[e]);for(let s in i)t[s]=i[s]}return t}function wp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function e_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var _0={clone:fr,merge:zn},n_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n_,this.fragmentShader=i_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=e_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},gc=class extends ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ps=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var on=class extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xc=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_c=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yc=class extends Us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Du:r=t,o=2*e-i;break;case Nu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Du:a=t,l=2*i-e;break;case Nu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),b=m*m,g=b*m,x=-h*g+2*h*b-h*m,y=(1+h)*g+(-1.5-2*h)*b+(-.5+h)*m+1,M=(-1-d)*g+(1.5+d)*b+.5*m,S=d*g-d*b;for(let T=0;T!==o;++T)r[T]=x*a[u+T]+y*a[c+T]+M*a[l+T]+S*a[f+T];return r}},vc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Mc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sc=class extends Us{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-e)/(s-e),b=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*m;return r}let h=o*2,d=t-1;for(let m=0;m!==o;++m){let b=a[c+m],g=a[l+m],x=d*h+m*2,y=f[x],M=f[x+1],S=t*h+m*2,T=u[S],_=u[S+1],p=r_(i,e,y,T,s);r[m]=y0(p,b,M,_,g)}return r}};function y0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function s_(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function r_(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=y0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=s_(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Wl(t.settings)&&(i.settings={inTangents:Yr(t.settings.inTangents,Array),outTangents:Yr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ro:e=this.InterpolantFactoryMethodDiscrete;break;case ic:e=this.InterpolantFactoryMethodLinear;break;case Yl:e=this.InterpolantFactoryMethodSmooth;break;case Pu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return Yl;case this.InterpolantFactoryMethodBezier:return Pu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Wl(this.settings)&&(Ep(this.settings.inTangents,t),Ep(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Wl(this.settings)&&(Tp(this.settings.inTangents,t),Tp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){te("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Yg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Yl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let m=0;m!==i;++m){let b=e[f+m];if(b!==e[h+m]||b!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ep(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Tp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=ic;var Fs=class extends ai{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=ro;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};bc.prototype.ValueTypeName="color";var wc=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};wc.prototype.ValueTypeName="number";var Ec=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fo=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends ai{constructor(t,e,i){super(t,e,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=ro;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};Tc.prototype.ValueTypeName="vector";var Ac=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},v0=new Ac,Rc=class{constructor(t){this.manager=t!==void 0?t:v0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oo=class extends or{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Iu=new xe,Ap=new k,Rp=new k,ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ap.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ap),Rp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Iu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Iu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===jr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Iu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xl=new k,ql=new gn,Ui=new k,Bo=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xl,ql,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,ql,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Xl,ql,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,ql,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new k,Cp=new ut,Ip=new ut,Xn=class extends Bo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,Cp,Ip),e.subVectors(Ip,Cp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zu=class extends ha{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ir*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ua=class extends or{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new zu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},ku=class extends ha{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}},Ti=class extends or{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Bs=class extends Bo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hu=class extends ha{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zo=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Hu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zr=-90,$r=1,fa=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(Zr,$r,t,e);s.layers=this.layers,this.add(s);let r=new Xn(Zr,$r,t,e);r.layers=this.layers,this.add(r);let a=new Xn(Zr,$r,t,e);a.layers=this.layers,this.add(a);let o=new Xn(Zr,$r,t,e);o.layers=this.layers,this.add(o);let l=new Xn(Zr,$r,t,e);l.layers=this.layers,this.add(l);let c=new Xn(Zr,$r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Cc=class extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mf="\\[\\]\\.:\\/",a_=new RegExp("["+Mf+"]","g"),Sf="[^"+Mf+"]",o_="[^"+Mf.replace("\\.","")+"]",l_=/((?:WC+[\/:])*)/.source.replace("WC",Sf),c_=/(WCOD+)?/.source.replace("WCOD",o_),h_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sf),u_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sf),f_=new RegExp("^"+l_+c_+h_+u_+"$"),d_=["material","materials","bones","map"],Gu=class{constructor(t,e,i){let s=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a_,"")}static parseTrackName(t){let e=f_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);d_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Gu;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mw=new Float32Array(1);var Vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function bf(n,t,e,i){let s=p_(i);switch(e){case lf:return n*t;case Bc:return n*t/s.components*s.byteLength;case zc:return n*t/s.components*s.byteLength;case Hs:return n*t*2/s.components*s.byteLength;case kc:return n*t*2/s.components*s.byteLength;case cf:return n*t*3/s.components*s.byteLength;case Ri:return n*t*4/s.components*s.byteLength;case Hc:return n*t*4/s.components*s.byteLength;case Ho:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Xc:return Math.max(n,16)*Math.max(t,8)/4;case Gc:case Wc:return Math.max(n,8)*Math.max(t,8)/2;case qc:case Yc:case $c:case Jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zc:case Xo:case Kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ih:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ah:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case oh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case lh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fh:case dh:case ph:return Math.ceil(n/4)*Math.ceil(t/4)*16;case mh:case gh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case qo:case xh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p_(n){switch(n){case Kn:case sf:return{byteLength:1,components:1};case ga:case rf:case Qn:return{byteLength:2,components:1};case Fc:case Oc:return{byteLength:2,components:4};case Ai:case Uc:case gi:return{byteLength:4,components:1};case af:case of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function G0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function y_(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){let m=f[h],b=f[d];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++h,f[h]=b)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let b=f[d];n.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var v_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M_=`#ifdef USE_ALPHAHASH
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
#endif`,S_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T_=`#ifdef USE_AOMAP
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
#endif`,A_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R_=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,C_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D_=`#ifdef USE_IRIDESCENCE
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
#endif`,N_=`#ifdef USE_BUMPMAP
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
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,H_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,G_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,V_=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,W_=`vec3 transformedNormal = objectNormal;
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
#endif`,X_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$_="gl_FragColor = linearToOutputTexel( gl_FragColor );",J_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,j_=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ey=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ny=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ry=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ay=`#ifdef USE_GRADIENTMAP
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
}`,oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ly=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hy=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,uy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,py=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,xy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_y=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,My=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,by=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ry=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cy=`#if defined( USE_POINTS_UV )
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
#endif`,Iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Py=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ly=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`#ifdef USE_MORPHTARGETS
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
#endif`,Fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,By=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gy=`#ifdef USE_NORMALMAP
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
#endif`,Vy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,sv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,ov=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`#include <common>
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
}`,Tv=`#if DEPTH_PACKING == 3200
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
}`,Av=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,Fv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ov=`#define MATCAP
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define NORMAL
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
}`,kv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hv=`#define PHONG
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
}`,Gv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Vv=`#define STANDARD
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
}`,Wv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Xv=`#define TOON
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
}`,qv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Yv=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,Jv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Kv=`uniform float rotation;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:v_,alphahash_pars_fragment:M_,alphamap_fragment:S_,alphamap_pars_fragment:b_,alphatest_fragment:w_,alphatest_pars_fragment:E_,aomap_fragment:T_,aomap_pars_fragment:A_,batching_pars_vertex:R_,batching_vertex:C_,begin_vertex:I_,beginnormal_vertex:P_,bsdfs:L_,iridescence_fragment:D_,bumpmap_pars_fragment:N_,clipping_planes_fragment:U_,clipping_planes_pars_fragment:F_,clipping_planes_pars_vertex:O_,clipping_planes_vertex:B_,color_fragment:z_,color_pars_fragment:k_,color_pars_vertex:H_,color_vertex:G_,common:V_,defaultnormal_vertex:W_,displacementmap_pars_vertex:X_,displacementmap_vertex:q_,emissivemap_fragment:Y_,emissivemap_pars_fragment:Z_,colorspace_fragment:$_,colorspace_pars_fragment:J_,envmap_fragment:K_,envmap_common_pars_fragment:Q_,envmap_pars_fragment:j_,envmap_pars_vertex:ty,envmap_physical_pars_fragment:uy,envmap_vertex:ey,fog_vertex:ny,fog_pars_vertex:iy,fog_fragment:sy,fog_pars_fragment:ry,gradientmap_pars_fragment:ay,lightmap_pars_fragment:oy,lights_lambert_fragment:ly,lights_lambert_pars_fragment:cy,lights_pars_begin:hy,lights_toon_fragment:fy,lights_toon_pars_fragment:dy,lights_phong_fragment:py,lights_phong_pars_fragment:my,lights_physical_fragment:gy,lights_physical_pars_fragment:xy,lights_fragment_begin:_y,lights_fragment_maps:yy,lights_fragment_end:vy,lightprobes_pars_fragment:My,logdepthbuf_fragment:Sy,logdepthbuf_pars_fragment:by,logdepthbuf_pars_vertex:wy,logdepthbuf_vertex:Ey,map_fragment:Ty,map_pars_fragment:Ay,map_particle_fragment:Ry,map_particle_pars_fragment:Cy,metalnessmap_fragment:Iy,metalnessmap_pars_fragment:Py,morphinstance_vertex:Ly,morphcolor_vertex:Dy,morphnormal_vertex:Ny,morphtarget_pars_vertex:Uy,morphtarget_vertex:Fy,normal_fragment_begin:Oy,normal_fragment_maps:By,normal_pars_fragment:zy,normal_pars_vertex:ky,normal_vertex:Hy,normalmap_pars_fragment:Gy,clearcoat_normal_fragment_begin:Vy,clearcoat_normal_fragment_maps:Wy,clearcoat_pars_fragment:Xy,iridescence_pars_fragment:qy,opaque_fragment:Yy,packing:Zy,premultiplied_alpha_fragment:$y,project_vertex:Jy,dithering_fragment:Ky,dithering_pars_fragment:Qy,roughnessmap_fragment:jy,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:sv,skinbase_vertex:rv,skinning_pars_vertex:av,skinning_vertex:ov,skinnormal_vertex:lv,specularmap_fragment:cv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:fv,transmission_fragment:dv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:xv,worldpos_vertex:_v,background_vert:yv,background_frag:vv,backgroundCube_vert:Mv,backgroundCube_frag:Sv,cube_vert:bv,cube_frag:wv,depth_vert:Ev,depth_frag:Tv,distance_vert:Av,distance_frag:Rv,equirect_vert:Cv,equirect_frag:Iv,linedashed_vert:Pv,linedashed_frag:Lv,meshbasic_vert:Dv,meshbasic_frag:Nv,meshlambert_vert:Uv,meshlambert_frag:Fv,meshmatcap_vert:Ov,meshmatcap_frag:Bv,meshnormal_vert:zv,meshnormal_frag:kv,meshphong_vert:Hv,meshphong_frag:Gv,meshphysical_vert:Vv,meshphysical_frag:Wv,meshtoon_vert:Xv,meshtoon_frag:qv,points_vert:Yv,points_frag:Zv,shadow_vert:$v,shadow_frag:Jv,sprite_vert:Kv,sprite_frag:Qv},It={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Gi={basic:{uniforms:zn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:zn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:zn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:zn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:zn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Ut(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:zn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:zn([It.points,It.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:zn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:zn([It.common,It.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:zn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:zn([It.sprite,It.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:zn([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:zn([It.lights,It.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Gi.physical={uniforms:zn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var vh={r:0,b:0,g:0},jv=new xe,V0=new ie;V0.set(-1,0,0,0,1,0,0,0,1);function t1(n,t,e,i,s,r){let a=new Ut(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let S=y.backgroundBlurriness>0;M=t.get(M,S)}return M}function m(y){let M=!1,S=d(y);S===null?g(a,o):S&&S.isColor&&(g(S,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(y,M){let S=d(M);S&&S.isCubeTexture?(c===void 0&&(c=new Dt(new Re(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:fr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,_,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jv.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(V0),c.material.toneMapped=be.getTransfer(S.colorSpace)!==Ue,(u!==S||f!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Dt(new mi(2,2),new ri({name:"BackgroundMaterial",uniforms:fr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=be.getTransfer(S.colorSpace)!==Ue,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,M){y.getRGB(vh,vf(n)),e.buffers.color.setClear(vh.r,vh.g,vh.b,M,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:m,addToRenderList:b,dispose:x}}function e1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(L,F,N,R,O){let z=!1,G=f(L,R,N,F);r!==G&&(r=G,c(r.object)),z=d(L,R,N,O),z&&m(L,R,N,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,S(L,F,N,R),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function f(L,F,N,R){let O=R.wireframe===!0,z=i[F.id];z===void 0&&(z={},i[F.id]=z);let G=L.isInstancedMesh===!0?L.id:0,Z=z[G];Z===void 0&&(Z={},z[G]=Z);let V=Z[N.id];V===void 0&&(V={},Z[N.id]=V);let Y=V[O];return Y===void 0&&(Y=h(l()),V[O]=Y),Y}function h(L){let F=[],N=[],R=[];for(let O=0;O<e;O++)F[O]=0,N[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:R,object:L,attributes:{},index:null}}function d(L,F,N,R){let O=r.attributes,z=F.attributes,G=0,Z=N.getAttributes();for(let V in Z)if(Z[V].location>=0){let $=O[V],pt=z[V];if(pt===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(pt=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(pt=L.instanceColor)),$===void 0||$.attribute!==pt||pt&&$.data!==pt.data)return!0;G++}return r.attributesNum!==G||r.index!==R}function m(L,F,N,R){let O={},z=F.attributes,G=0,Z=N.getAttributes();for(let V in Z)if(Z[V].location>=0){let $=z[V];$===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&($=L.instanceColor));let pt={};pt.attribute=$,$&&$.data&&(pt.data=$.data),O[V]=pt,G++}r.attributes=O,r.attributesNum=G,r.index=R}function b(){let L=r.newAttributes;for(let F=0,N=L.length;F<N;F++)L[F]=0}function g(L){x(L,0)}function x(L,F){let N=r.newAttributes,R=r.enabledAttributes,O=r.attributeDivisors;N[L]=1,R[L]===0&&(n.enableVertexAttribArray(L),R[L]=1),O[L]!==F&&(n.vertexAttribDivisor(L,F),O[L]=F)}function y(){let L=r.newAttributes,F=r.enabledAttributes;for(let N=0,R=F.length;N<R;N++)F[N]!==L[N]&&(n.disableVertexAttribArray(N),F[N]=0)}function M(L,F,N,R,O,z,G){G===!0?n.vertexAttribIPointer(L,F,N,O,z):n.vertexAttribPointer(L,F,N,R,O,z)}function S(L,F,N,R){b();let O=R.attributes,z=N.getAttributes(),G=F.defaultAttributeValues;for(let Z in z){let V=z[Z];if(V.location>=0){let Y=O[Z];if(Y===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let $=Y.normalized,pt=Y.itemSize,Nt=t.get(Y);if(Nt===void 0)continue;let K=Nt.buffer,mt=Nt.type,bt=Nt.bytesPerElement,Ft=mt===n.INT||mt===n.UNSIGNED_INT||Y.gpuType===Uc;if(Y.isInterleavedBufferAttribute){let At=Y.data,Vt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,Oe=Y.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let qt=0;qt<V.locationSize;qt++)x(V.location+qt,At.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let qt=0;qt<V.locationSize;qt++)g(V.location+qt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let qt=0;qt<V.locationSize;qt++)M(V.location+qt,pt/V.locationSize,mt,$,Vt*bt,(Oe+pt/V.locationSize*qt)*bt,Ft)}else{if(Y.isInstancedBufferAttribute){for(let At=0;At<V.locationSize;At++)x(V.location+At,Y.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let At=0;At<V.locationSize;At++)g(V.location+At);n.bindBuffer(n.ARRAY_BUFFER,K);for(let At=0;At<V.locationSize;At++)M(V.location+At,pt/V.locationSize,mt,$,pt*bt,pt/V.locationSize*At*bt,Ft)}}else if(G!==void 0){let $=G[Z];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(V.location,$);break;case 3:n.vertexAttrib3fv(V.location,$);break;case 4:n.vertexAttrib4fv(V.location,$);break;default:n.vertexAttrib1fv(V.location,$)}}}}y()}function T(){I();for(let L in i){let F=i[L];for(let N in F){let R=F[N];for(let O in R){let z=R[O];for(let G in z)u(z[G].object),delete z[G];delete R[O]}}delete i[L]}}function _(L){if(i[L.id]===void 0)return;let F=i[L.id];for(let N in F){let R=F[N];for(let O in R){let z=R[O];for(let G in z)u(z[G].object),delete z[G];delete R[O]}}delete i[L.id]}function p(L){for(let F in i){let N=i[F];for(let R in N){let O=N[R];if(O[L.id]===void 0)continue;let z=O[L.id];for(let G in z)u(z[G].object),delete z[G];delete O[L.id]}}}function v(L){for(let F in i){let N=i[F],R=L.isInstancedMesh===!0?L.id:0,O=N[R];if(O!==void 0){for(let z in O){let G=O[z];for(let Z in G)u(G[Z].object),delete G[Z];delete O[z]}delete N[R],Object.keys(N).length===0&&delete i[F]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function n1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function i1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Ri&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let v=p===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Kn&&p!==gi&&!v&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Kt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,maxSamples:T,samples:_}}function s1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new wi,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,b=f.clipIntersection,g=f.clipShadows,x=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:i,M=y*4,S=x.clippingState||null;l.value=S,S=u(m,h,M,d);for(let T=0;T!==M;++T)S[T]=e[T];x.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,m){let b=f!==null?f.length:0,g=null;if(b!==0){if(g=l.value,m!==!0||g===null){let x=d+b*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let M=0,S=d;M!==b;++M,S+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}var Jo=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new vo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:lr});r.uniforms.tEquirect.value=e;let a=new Dt(s,r),o=e.minFilter;return e.minFilter===ms&&(e.minFilter=Cn),new fa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},M0=256,r1=3,a1=20,W0=256,X0=16,o1=3,l1=new k,c1=new Ut,_a=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fa(1,10,null),this._boxMesh=new Dt(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=l1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(c1));let g=new fa(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,t.background=b,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(M0,gf(t))}_fromTexture(t,e){t.mapping===hr||t.mapping===ma?this._setSize(t.image.length===0?M0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=S0(t,!1,!1),i=Math.log2(t)-r1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=S0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===hr||t.mapping===ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=b0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h1(),this._integrationMaterial=u1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/X0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-o1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(W0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function S0(n,t,e){return new Jo(n,{minFilter:ms,generateMipmaps:t,type:Qn,colorSpace:ao,depthBuffer:e})}function Ko(n,t,e){return new ri({name:n,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:Pn,blending:lr,depthTest:!1,depthWrite:!1})}function h1(){return Ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${W0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function u1(){return Ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:X0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function f1(){return Ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function b0(){return Ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function w0(){return Ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function d1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Lc||d===Dc)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let b=new Jo(m.height);return b.fromEquirectangularTexture(n,h),t.set(h,b),h.addEventListener("dispose",c),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===Lc||d===Dc,b=d===hr||d===ma;if(m||b){let g=e.get(h),x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new _a(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return m&&y&&y.height>0||b&&y&&l(y)?(i===null&&(i=new _a(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===Lc?h.mapping=hr:d===Dc&&(h.mapping=ma),h}function l(h){let d=0,m=6;for(let b=0;b<m;b++)h[b]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function p1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&to("WebGLRenderer: "+i+" extension not supported."),s}}}function m1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(t.remove(b),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function u(m){let b=m.attributes;for(let g in b)t.update(b[g],n.ARRAY_BUFFER)}function f(m){let b=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let y=b!==null?b.array.length:g.array.length/3-1,M=g.count>=65535?mo:po,S=new M(Math.ceil(y/3)*6,1),T=S.array;if(b!==null){let p=b.array;x=b.version;for(let v=0,I=0;v<y;v+=3){let C=p[v+0],L=p[v+1],F=p[v+2];T[I++]=C,T[I++]=L,T[I++]=L,T[I++]=F,T[I++]=F,T[I++]=C}}else{x=g.version;for(let p=0,v=0;p<y;p+=3){let I=p+0,C=p+1,L=p+2;T[v++]=I,T[v++]=C,T[v++]=C,T[v++]=L,T[v++]=L,T[v++]=I}}S.version=x;let _=r.get(m);_&&t.remove(_),r.set(m,S)}function h(m){let b=r.get(m);if(b){let g=m.index;g!==null&&b.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let b=s[m].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function g1(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*a),e.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),e.update(h,i,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let b=0;for(let g=0;g<d;g++)b+=h[g];e.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function x1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function _1(n,t,e){let i=new WeakMap,s=new Ze;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let I=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),b===!0&&(M=3);let S=o.attributes.position.count*M,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*T*4*f),p=new ho(_,S,T,f);p.type=gi,p.needsUpdate=!0;let v=M*4;for(let C=0;C<f;C++){let L=g[C],F=x[C],N=y[C],R=S*T*4*C;for(let O=0;O<L.count;O++){let z=O*v;d===!0&&(s.fromBufferAttribute(L,O),_[R+z+0]=s.x,_[R+z+1]=s.y,_[R+z+2]=s.z,_[R+z+3]=0),m===!0&&(s.fromBufferAttribute(F,O),_[R+z+4]=s.x,_[R+z+5]=s.y,_[R+z+6]=s.z,_[R+z+7]=0),b===!0&&(s.fromBufferAttribute(N,O),_[R+z+8]=s.x,_[R+z+9]=s.y,_[R+z+10]=s.z,_[R+z+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:p,size:new ut(S,T)},i.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function y1(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var v1={[$u]:"LINEAR_TONE_MAPPING",[Ju]:"REINHARD_TONE_MAPPING",[Ku]:"CINEON_TONE_MAPPING",[Qu]:"ACES_FILMIC_TONE_MAPPING",[tf]:"AGX_TONE_MAPPING",[ef]:"NEUTRAL_TONE_MAPPING",[ju]:"CUSTOM_TONE_MAPPING"};function M1(n,t,e,i,s,r){let a=new Bn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new an;u.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let f=new gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Dt(u,f),d=new Bs(-1,1,1,-1,0,1),m=null,b=null,g=!1,x,y=null,M=[],S=!1;this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let p=0;p<M.length;p++){let v=M[p];v.setSize&&v.setSize(T,_)}},this.setEffects=function(T){M=T,S=M.length>0&&M[0].isRenderPass===!0;let _=a.width,p=a.height;M.length>0&&o===null&&(o=new Bn(_,p,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(_,p,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&M.some(I=>I.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new ds(_,p),r===!0&&(c.format=gs,c.type=ur)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let I=0;I<M.length;I++){let C=M[I];C.setSize&&C.setSize(_,p),v&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,_){if(g||T.toneMapping===ki&&M.length===0)return!1;if(y=_,_!==null){let p=_.width,v=_.height;(a.width!==p||a.height!==v)&&this.setSize(p,v)}return S===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=ki,!0},this.hasRenderPass=function(){return S},this.end=function(T,_){T.toneMapping=x,g=!0;let p=a,v=o;for(let I=0;I<M.length;I++){let C=M[I];C.enabled!==!1&&(C.render(T,v,p,_),C.needsSwap!==!1&&(p=v,v=v===o?l:o))}if(m!==T.outputColorSpace||b!==T.toneMapping){m=T.outputColorSpace,b=T.toneMapping,f.defines={},be.getTransfer(m)===Ue&&(f.defines.SRGB_TRANSFER="");let I=v1[b];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=p.texture,T.setRenderTarget(y),T.render(h,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var q0=new qn,Y0=new ds(1,1),Z0=new Mo(1),$0=new ho,J0=new ac,K0=new vo,E0=[],T0=[],A0=new Float32Array(16),R0=new Float32Array(9),C0=new Float32Array(4);function ya(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=E0[s];if(r===void 0&&(r=new Float32Array(s),E0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function xn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bh(n,t){let e=T0[t];e===void 0&&(e=new Int32Array(t),T0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function S1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function b1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function w1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function E1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function T1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,i))return;C0.set(i),n.uniformMatrix2fv(this.addr,!1,C0),_n(e,i)}}function A1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,i))return;R0.set(i),n.uniformMatrix3fv(this.addr,!1,R0),_n(e,i)}}function R1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,i))return;A0.set(i),n.uniformMatrix4fv(this.addr,!1,A0),_n(e,i)}}function C1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function I1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function P1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function L1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function D1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function N1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function U1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function F1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function wh(n){return n.version===0&&(n.compareFunction=ff,n.needsUpdate=!0),n}function O1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=wh(Y0):r=q0,e.setTexture2D(t||r,s)}function B1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||J0,s)}function z1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wh(Z0):r=K0,e.setTextureCube(t||r,s)}function k1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$0,s)}function H1(n){switch(n){case 5126:return S1;case 35664:return b1;case 35665:return w1;case 35666:return E1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return I1;case 35668:case 35672:return P1;case 35669:case 35673:return L1;case 5125:return D1;case 36294:return N1;case 36295:return U1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return k1}}function G1(n,t){n.uniform1fv(this.addr,t)}function V1(n,t){let e=ya(t,this.size,2);n.uniform2fv(this.addr,e)}function W1(n,t){let e=ya(t,this.size,3);n.uniform3fv(this.addr,e)}function X1(n,t){let e=ya(t,this.size,4);n.uniform4fv(this.addr,e)}function q1(n,t){let e=ya(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Y1(n,t){let e=ya(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Z1(n,t){let e=ya(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $1(n,t){n.uniform1iv(this.addr,t)}function J1(n,t){n.uniform2iv(this.addr,t)}function K1(n,t){n.uniform3iv(this.addr,t)}function Q1(n,t){n.uniform4iv(this.addr,t)}function j1(n,t){n.uniform1uiv(this.addr,t)}function tM(n,t){n.uniform2uiv(this.addr,t)}function eM(n,t){n.uniform3uiv(this.addr,t)}function nM(n,t){n.uniform4uiv(this.addr,t)}function iM(n,t,e){let i=this.cache,s=t.length,r=bh(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=wh(Y0):a=q0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function sM(n,t,e){let i=this.cache,s=t.length,r=bh(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||J0,r[a])}function rM(n,t,e){let i=this.cache,s=t.length,r=bh(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=wh(Z0):a=K0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function aM(n,t,e){let i=this.cache,s=t.length,r=bh(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$0,r[a])}function oM(n){switch(n){case 5126:return G1;case 35664:return V1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return Y1;case 35676:return Z1;case 5124:case 35670:return $1;case 35667:case 35671:return J1;case 35668:case 35672:return K1;case 35669:case 35673:return Q1;case 5125:return j1;case 36294:return tM;case 36295:return eM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return sM;case 35680:case 36300:case 36308:case 36293:return rM;case 36289:case 36303:case 36311:case 36292:return aM}}var Tf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=H1(e.type)}},Af=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=oM(e.type)}},Rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},wf=/(\w+)(\])?(\[|\.)?/g;function I0(n,t){n.seq.push(t),n.map[t.id]=t}function lM(n,t,e){let i=n.name,s=i.length;for(wf.lastIndex=0;;){let r=wf.exec(i),a=wf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){I0(e,c===void 0?new Tf(o,n,t):new Af(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Rf(o),I0(e,f)),e=f}}}var xa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);lM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function P0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cM=37297,hM=0;function uM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var L0=new ie;function fM(n){be._getMatrix(L0,be.workingColorSpace,n);let t=`mat3( ${L0.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case oo:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function D0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+uM(n.getShaderSource(t),o)}else return r}function dM(n,t){let e=fM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pM={[$u]:"Linear",[Ju]:"Reinhard",[Ku]:"Cineon",[Qu]:"ACESFilmic",[tf]:"AgX",[ef]:"Neutral",[ju]:"Custom"};function mM(n,t){let e=pM[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mh=new k;function gM(){be.getLuminanceCoefficients(Mh);let n=Mh.x.toFixed(4),t=Mh.y.toFixed(4),e=Mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function _M(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function $o(n){return n!==""}function N0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function U0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cf(n){return n.replace(vM,MM)}function MM(n,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cf(e)}var SM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F0(n){return n.replace(SM,bM)}function bM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function O0(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var wM={[zs]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function EM(n){return wM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TM={[ma]:"ENVMAP_MODE_REFRACTION"};function AM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":TM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var RM={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[Kp]:"ENVMAP_BLENDING_MIX",[Qp]:"ENVMAP_BLENDING_ADD"};function CM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":RM[n.combine]||"ENVMAP_BLENDING_NONE"}function IM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=EM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=AM(e),f=CM(e),h=xM(e),d=_M(r),m=s.createProgram(),b,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter($o).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter($o).join(`
`),g.length>0&&(g+=`
`)):(b=[O0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),g=[O0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?de.tonemapping_pars_fragment:"",e.toneMapping!==ki?mM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,dM("linearToOutputTexel",e.outputColorSpace),gM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($o).join(`
`)),a=Cf(a),a=N0(a,e),a=U0(a,e),o=Cf(o),o=N0(o,e),o=U0(o,e),a=F0(a),o=F0(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",e.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+b+a,M=x+g+o,S=P0(s,s.VERTEX_SHADER,y),T=P0(s,s.FRAGMENT_SHADER,M);s.attachShader(m,S),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(T)||"",R=L.trim(),O=F.trim(),z=N.trim(),G=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,T);else{let V=D0(s,S,"vertex"),Y=D0(s,T,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+V+`
`+Y)}else R!==""?Kt("WebGLProgram: Program Info Log:",R):(O===""||z==="")&&(Z=!1);Z&&(C.diagnostics={runnable:G,programLog:R,vertexShader:{log:O,prefix:b},fragmentShader:{log:z,prefix:g}})}s.deleteShader(S),s.deleteShader(T),p=new xa(s,m),v=yM(s,m)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let v;this.getAttributes=function(){return v===void 0&&_(this),v};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,cM)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}var PM=0,If=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pf(t),e.set(t,i)),i}},Pf=class{constructor(t){this.id=PM++,this.code=t,this.usedTimes=0}};function LM(n){return n===Hs||n===Xo||n===qo}function DM(n,t,e,i,s,r){let a=new uo,o=new If,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,v,I,C,L,F){let N=C.fog,R=L.geometry,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,G=t.get(p.envMap||O,z),Z=h[p.type],V=i.precision;p.precision!==null&&(V=i.getMaxPrecision(p.precision),V!==p.precision&&Kt("WebGLProgram.getParameters:",p.precision,"not supported, using",V,"instead."));let Y=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,$=Y!==void 0?Y.length:0,pt=0;R.morphAttributes.position!==void 0&&(pt=1),R.morphAttributes.normal!==void 0&&(pt=2),R.morphAttributes.color!==void 0&&(pt=3);let Nt,K,mt,bt;if(Z){let Ct=Gi[Z];Nt=Ct.vertexShader,K=Ct.fragmentShader}else{Nt=p.vertexShader,K=p.fragmentShader;let Ct=o.getVertexShaderStage(p),Fe=o.getFragmentShaderStage(p);o.update(p,Ct,Fe),mt=Ct.id,bt=Fe.id}let Ft=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),Vt=L.isInstancedMesh===!0,Oe=L.isBatchedMesh===!0,qt=!!p.map,pe=!!p.matcap,_e=!!G,at=_e&&G.isPMREMTexture===!0,yt=!!p.aoMap,gt=!!p.lightMap,Ot=!!p.bumpMap&&p.wireframe===!1,Rt=!!p.normalMap,oe=!!p.displacementMap,Wt=!!p.emissiveMap,ye=!!p.metalnessMap,ve=!!p.roughnessMap,Pe=p.anisotropy>0,H=p.clearcoat>0,cn=p.diffuseRoughness>0,me=p.dispersion>0,ke=p.retroreflectivity>0,wt=p.iridescence>0,en=p.sheen>0,$t=p.transmission>0,ee=Pe&&!!p.anisotropyMap,P=H&&!!p.clearcoatMap,w=H&&!!p.clearcoatNormalMap,X=H&&!!p.clearcoatRoughnessMap,ht=cn&&!!p.diffuseRoughnessMap,rt=wt&&!!p.iridescenceMap,xt=wt&&!!p.iridescenceThicknessMap,Et=en&&!!p.sheenColorMap,et=en&&!!p.sheenRoughnessMap,it=!!p.specularMap,vt=!!p.specularColorMap,U=!!p.specularIntensityMap,st=$t&&!!p.transmissionMap,Q=$t&&!!p.thicknessMap,Mt=!!p.gradientMap,dt=!!p.alphaMap,_t=p.alphaTest>0,Xt=!!p.alphaHash,fe=!!p.extensions,ft=ki;p.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ft=n.toneMapping);let Yt=at?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ce={shaderID:Z,shaderType:p.type,shaderName:p.name,vertexShader:Nt,fragmentShader:K,defines:p.defines,customVertexShaderID:mt,customFragmentShaderID:bt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:V,batching:Oe,batchingColor:Oe&&L._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&L.instanceColor!==null,instancingMorph:Vt&&L.morphTexture!==null,outputColorSpace:Ft===null?n.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:qt,matcap:pe,envMap:_e,envMapMode:_e&&G.mapping,envMapPMREM:at,envMapMaxLod:at?Yt.length-1:null,envMapSize:at?Yt[0].width:null,aoMap:yt,lightMap:gt,bumpMap:Ot,normalMap:Rt,displacementMap:oe,emissiveMap:Wt,normalMapObjectSpace:Rt&&p.normalMapType===e0,normalMapTangentSpace:Rt&&p.normalMapType===Yo,packedNormalMap:Rt&&p.normalMapType===Yo&&LM(p.normalMap.format),metalnessMap:ye,roughnessMap:ve,anisotropy:Pe,anisotropyMap:ee,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:cn,diffuseRoughnessMap:ht,dispersion:me,retroreflection:ke,iridescence:wt,iridescenceMap:rt,iridescenceThicknessMap:xt,sheen:en,sheenColorMap:Et,sheenRoughnessMap:et,specularMap:it,specularColorMap:vt,specularIntensityMap:U,transmission:$t,transmissionMap:st,thicknessMap:Q,gradientMap:Mt,opaque:p.transparent===!1&&p.blending===pa&&p.alphaToCoverage===!1,alphaMap:dt,alphaTest:_t,alphaHash:Xt,combine:p.combine,mapUv:qt&&d(p.map.channel),aoMapUv:yt&&d(p.aoMap.channel),lightMapUv:gt&&d(p.lightMap.channel),bumpMapUv:Ot&&d(p.bumpMap.channel),normalMapUv:Rt&&d(p.normalMap.channel),displacementMapUv:oe&&d(p.displacementMap.channel),emissiveMapUv:Wt&&d(p.emissiveMap.channel),metalnessMapUv:ye&&d(p.metalnessMap.channel),roughnessMapUv:ve&&d(p.roughnessMap.channel),anisotropyMapUv:ee&&d(p.anisotropyMap.channel),clearcoatMapUv:P&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(p.sheenRoughnessMap.channel),specularMapUv:it&&d(p.specularMap.channel),specularColorMapUv:vt&&d(p.specularColorMap.channel),specularIntensityMapUv:U&&d(p.specularIntensityMap.channel),transmissionMapUv:st&&d(p.transmissionMap.channel),thicknessMapUv:Q&&d(p.thicknessMap.channel),alphaMapUv:dt&&d(p.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Rt||Pe),vertexNormals:!!R.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(qt||dt),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||R.attributes.normal===void 0&&Rt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:At,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:pt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:F.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:qt&&p.map.isVideoTexture===!0&&be.getTransfer(p.map.colorSpace)===Ue,decodeVideoTextureEmissive:Wt&&p.emissiveMap.isVideoTexture===!0&&be.getTransfer(p.emissiveMap.colorSpace)===Ue,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===dn,flipSided:p.side===Pn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:fe&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&p.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function b(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let I in p.defines)v.push(I),v.push(p.defines[I]);return p.isRawShaderMaterial===!1&&(g(v,p),x(v,p),v.push(n.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbes),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function x(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let v=h[p.type],I;if(v){let C=Gi[v];I=_0.clone(C.uniforms)}else I=p.uniforms;return I}function M(p,v){let I=u.get(v);return I!==void 0?++I.usedTimes:(I=new IM(n,v,p,s),c.push(I),u.set(v,I)),I}function S(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:_}}function NM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function UM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function B0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function z0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,b,g,x){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:g,group:x},n[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=m,y.materialVariant=a(h),y.groupOrder=b,y.renderOrder=h.renderOrder,y.z=g,y.group=x),t++,y}function l(h,d,m,b,g,x,y){y.reversedDepth===!0&&(g=-g);let M=o(h,d,m,b,g,x);m.transmission>0?i.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(h,d,m,b,g,x){let y=o(h,d,m,b,g,x);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,d){e.length>1&&e.sort(h||UM),i.length>1&&i.sort(d||B0),s.length>1&&s.sort(d||B0)}function f(){for(let h=t,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function FM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new z0,n.set(i,[a])):s>=r.length?(a=new z0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function OM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ut};break;case"SpotLight":e={position:new k,direction:new k,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function BM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var zM=0;function kM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function HM(n){let t=new OM,e=BM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new xe,a=new xe;function o(c){let u=0,f=0,h=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,m=0,b=0,g=0,x=0,y=0,M=0,S=0,T=0,_=0,p=0,v=0,I=0,C=0;c.sort(kM);for(let F=0,N=c.length;F<N;F++){let R=c[F],O=R.color,z=R.intensity,G=R.distance,Z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Hs?Z=R.shadow.map.texture:Z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=O.r*z,f+=O.g*z,h+=O.b*z;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],z);C++}else if(R.isSunLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,$=e.get(R);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=Z;let pt=Y.getViewportCount();for(let Nt=0;Nt<pt;Nt++)i.sunShadowMatrix[b+Nt]=Y.getMatrix(Nt),i.sunShadowCascade[b+Nt]=Y._cascadeData[Nt];b+=pt,m++}i.sun[d]=V,d++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,$=e.get(R);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=Z,i.directionalShadowMatrix[g]=R.shadow.matrix,T++}i.directional[g]=V,g++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(O).multiplyScalar(z),V.distance=G,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[y]=V;let Y=R.shadow;if(R.map&&(i.spotLightMap[v]=R.map,v++,Y.updateMatrices(R),R.castShadow&&I++),i.spotLightMatrix[y]=Y.matrix,R.castShadow){let $=e.get(R);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=Z,p++}y++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(O).multiplyScalar(z),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[M]=V,M++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let Y=R.shadow,$=e.get(R);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,i.pointShadow[x]=$,i.pointShadowMap[x]=Z,i.pointShadowMatrix[x]=R.shadow.matrix,_++}i.point[x]=V,x++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(z),V.groundColor.copy(R.groundColor).multiplyScalar(z),i.hemi[S]=V,S++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let L=i.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==x||L.spotLength!==y||L.rectAreaLength!==M||L.hemiLength!==S||L.numSunShadows!==m||L.numDirectionalShadows!==T||L.numPointShadows!==_||L.numSpotShadows!==p||L.numSpotMaps!==v||L.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=M,i.point.length=x,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+v-I,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,L.sunLength=d,L.directionalLength=g,L.pointLength=x,L.spotLength=y,L.rectAreaLength=M,L.hemiLength=S,L.numSunShadows=m,L.numDirectionalShadows=T,L.numPointShadows=_,L.numSpotShadows=p,L.numSpotMaps=v,L.numLightProbes=C,i.version=zM++)}function l(c,u){let f=0,h=0,d=0,m=0,b=0,g=0,x=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let S=c[y];if(S.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),f++}else if(S.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),h++}else if(S.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),m++}else if(S.isRectAreaLight){let T=i.rectArea[b];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(S.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),d++}else if(S.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function k0(n){let t=new HM(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function GM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new k0(n),t.set(s,[o])):r>=a.length?(o=new k0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var VM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,XM=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],qM=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],H0=new xe,Zo=new k,Ef=new k;function YM(n,t,e){let i=new Ls,s=new ut,r=new ut,a=new Ze,o=new xc,l=new _c,c={},u=e.maxTextureSize,f={[ks]:Pn,[Pn]:ks,[dn]:dn},h=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:VM,fragmentShader:WM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new an;m.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Dt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let x=this.type;this.render=function(_,p,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Ic&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let I=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(lr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=x!==this.type;N&&p.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=_.length;R<O;R++){let z=_[R],G=z.shadow;if(G===void 0){Kt("WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Z=G.getFrameExtents();s.multiply(Z),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===da){if(z.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Bn(s.x,s.y,{format:Hs,type:Qn,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),G.map.texture.name=z.name+".shadowMap",G.map.depthTexture=new ds(s.x,s.y,gi),G.map.depthTexture.name=z.name+".shadowMapDepth",G.map.depthTexture.format=hs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=nn,G.map.depthTexture.magFilter=nn}else z.isPointLight?(G.map=new Jo(s.x),G.map.depthTexture=new Mo(s.x,Ai)):(G.map=new Bn(s.x,s.y),G.map.depthTexture=new ds(s.x,s.y,Ai)),G.map.depthTexture.name=z.name+".shadowMap",G.map.depthTexture.format=hs,this.type===zs?(G.map.depthTexture.compareFunction=V?uf:hf,G.map.depthTexture.minFilter=Cn,G.map.depthTexture.magFilter=Cn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=nn,G.map.depthTexture.magFilter=nn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();z.isPointLight!==!0&&G.updateMatrices(z,v);let $=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let pt=0;pt<Y;pt++){let Nt=G.getCamera(pt);if(z.isPointLight){let K=G.camera,mt=G.matrix,bt=z.distance||K.far;bt!==K.far&&(K.far=bt,K.updateProjectionMatrix()),Zo.setFromMatrixPosition(z.matrixWorld),K.position.copy(Zo),Ef.copy(K.position),Ef.add(XM[pt]),K.up.copy(qM[pt]),K.lookAt(Ef),K.updateMatrixWorld(),mt.makeTranslation(-Zo.x,-Zo.y,-Zo.z),H0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(H0,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,pt),n.clear();else{pt===0&&(n.setRenderTarget(G.map),n.clear());let K=G.getViewport(pt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}i=G.getFrustum(pt),S(p,v,Nt,z,$,this.type)}G.isPointLightShadow!==!0&&this.type===da&&y(G,v),G.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(I,C,L)};function y(_,p){let v=t.update(b);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new Bn(s.x,s.y,{format:Hs,type:Qn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(p,null,v,h,b,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(p,null,v,d,b,null)}function M(_,p,v,I){let C=null,L=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)C=L;else if(C=v.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=C.uuid,N=p.uuid,R=c[F];R===void 0&&(R={},c[F]=R);let O=R[N];O===void 0&&(O=C.clone(),R[N]=O,p.addEventListener("dispose",T)),C=O}if(C.visible=p.visible,C.wireframe=p.wireframe,I===da?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:f[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=n.properties.get(C);F.light=v}return C}function S(_,p,v,I,C,L){if(_.visible===!1)return;if(_.layers.test(C)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&L===da)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let R=t.update(_),O=_.material;if(Array.isArray(O)){let z=R.groups;for(let G=0,Z=z.length;G<Z;G++){let V=z[G],Y=O[V.materialIndex];if(Y&&Y.visible){let $=M(_,Y,I,L);_.onBeforeShadow(n,_,p,v,R,$,V),n.renderBufferDirect(v,null,R,$,_,V),_.onAfterShadow(n,_,p,v,R,$,V)}}}else if(O.visible){let z=M(_,O,I,L);_.onBeforeShadow(n,_,p,v,R,z,null),n.renderBufferDirect(v,null,R,z,_,null),_.onAfterShadow(n,_,p,v,R,z,null)}}let N=_.children;for(let R=0,O=N.length;R<O;R++)S(N[R],p,v,I,C,L)}function T(_){_.target.removeEventListener("dispose",T);for(let v in c){let I=c[v],C=_.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function ZM(n,t){function e(){let U=!1,st=new Ze,Q=null,Mt=new Ze(0,0,0,0);return{setMask:function(dt){Q!==dt&&!U&&(n.colorMask(dt,dt,dt,dt),Q=dt)},setLocked:function(dt){U=dt},setClear:function(dt,_t,Xt,fe,ft){ft===!0&&(dt*=fe,_t*=fe,Xt*=fe),st.set(dt,_t,Xt,fe),Mt.equals(st)===!1&&(n.clearColor(dt,_t,Xt,fe),Mt.copy(st))},reset:function(){U=!1,Q=null,Mt.set(-1,0,0,0)}}}function i(){let U=!1,st=!1,Q=null,Mt=null,dt=null;return{setReversed:function(_t){if(st!==_t){let Xt=t.get("EXT_clip_control");_t?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),st=_t;let fe=dt;dt=null,this.setClear(fe)}},getReversed:function(){return st},setTest:function(_t){_t?At(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(_t){Q!==_t&&!U&&(n.depthMask(_t),Q=_t)},setFunc:function(_t){if(st&&(_t=u0[_t]),Mt!==_t){switch(_t){case $l:n.depthFunc(n.NEVER);break;case Jl:n.depthFunc(n.ALWAYS);break;case Kl:n.depthFunc(n.LESS);break;case Kr:n.depthFunc(n.LEQUAL);break;case Ql:n.depthFunc(n.EQUAL);break;case jl:n.depthFunc(n.GEQUAL);break;case tc:n.depthFunc(n.GREATER);break;case ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=_t}},setLocked:function(_t){U=_t},setClear:function(_t){dt!==_t&&(dt=_t,st&&(_t=1-_t),n.clearDepth(_t))},reset:function(){U=!1,Q=null,Mt=null,dt=null,st=!1}}}function s(){let U=!1,st=null,Q=null,Mt=null,dt=null,_t=null,Xt=null,fe=null,ft=null;return{setTest:function(Yt){U||(Yt?At(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(Yt){st!==Yt&&!U&&(n.stencilMask(Yt),st=Yt)},setFunc:function(Yt,ce,Ct){(Q!==Yt||Mt!==ce||dt!==Ct)&&(n.stencilFunc(Yt,ce,Ct),Q=Yt,Mt=ce,dt=Ct)},setOp:function(Yt,ce,Ct){(_t!==Yt||Xt!==ce||fe!==Ct)&&(n.stencilOp(Yt,ce,Ct),_t=Yt,Xt=ce,fe=Ct)},setLocked:function(Yt){U=Yt},setClear:function(Yt){ft!==Yt&&(n.clearStencil(Yt),ft=Yt)},reset:function(){U=!1,st=null,Q=null,Mt=null,dt=null,_t=null,Xt=null,fe=null,ft=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],b=null,g=!1,x=null,y=null,M=null,S=null,T=null,_=null,p=null,v=new Ut(0,0,0),I=0,C=!1,L=null,F=null,N=null,R=null,O=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=Z>=2);let Y=null,$={},pt=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),K=new Ze().fromArray(pt),mt=new Ze().fromArray(Nt);function bt(U,st,Q,Mt){let dt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(U,_t),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<Q;Xt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(st+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return _t}let Ft={};Ft[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ft[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ft[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(n.DEPTH_TEST),a.setFunc(Kr),Ot(!1),Rt(Wu),At(n.CULL_FACE),yt(lr);function At(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Vt(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Oe(U,st){return h[U]!==st?(n.bindFramebuffer(U,st),h[U]=st,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=st),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=st),!0):!1}function qt(U,st){let Q=m,Mt=!1;if(U){Q=d.get(st),Q===void 0&&(Q=[],d.set(st,Q));let dt=U.textures;if(Q.length!==dt.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Xt=dt.length;_t<Xt;_t++)Q[_t]=n.COLOR_ATTACHMENT0+_t;Q.length=dt.length,Mt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(Q)}function pe(U){return b!==U?(n.useProgram(U),b=U,!0):!1}let _e={[cr]:n.FUNC_ADD,[Np]:n.FUNC_SUBTRACT,[Up]:n.FUNC_REVERSE_SUBTRACT};_e[Fp]=n.MIN,_e[Op]=n.MAX;let at={[Bp]:n.ZERO,[zp]:n.ONE,[kp]:n.SRC_COLOR,[Yu]:n.SRC_ALPHA,[qp]:n.SRC_ALPHA_SATURATE,[Wp]:n.DST_COLOR,[Gp]:n.DST_ALPHA,[Hp]:n.ONE_MINUS_SRC_COLOR,[Zu]:n.ONE_MINUS_SRC_ALPHA,[Xp]:n.ONE_MINUS_DST_COLOR,[Vp]:n.ONE_MINUS_DST_ALPHA,[Yp]:n.CONSTANT_COLOR,[Zp]:n.ONE_MINUS_CONSTANT_COLOR,[$p]:n.CONSTANT_ALPHA,[Jp]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(U,st,Q,Mt,dt,_t,Xt,fe,ft,Yt){if(U===lr){g===!0&&(Vt(n.BLEND),g=!1);return}if(g===!1&&(At(n.BLEND),g=!0),U!==Dp){if(U!==x||Yt!==C){if((y!==cr||T!==cr)&&(n.blendEquation(n.FUNC_ADD),y=cr,T=cr),Yt)switch(U){case pa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oi:n.blendFunc(n.ONE,n.ONE);break;case Xu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:te("WebGLState: Invalid blending: ",U);break}else switch(U){case pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xu:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",U);break}M=null,S=null,_=null,p=null,v.set(0,0,0),I=0,x=U,C=Yt}return}dt=dt||st,_t=_t||Q,Xt=Xt||Mt,(st!==y||dt!==T)&&(n.blendEquationSeparate(_e[st],_e[dt]),y=st,T=dt),(Q!==M||Mt!==S||_t!==_||Xt!==p)&&(n.blendFuncSeparate(at[Q],at[Mt],at[_t],at[Xt]),M=Q,S=Mt,_=_t,p=Xt),(fe.equals(v)===!1||ft!==I)&&(n.blendColor(fe.r,fe.g,fe.b,ft),v.copy(fe),I=ft),x=U,C=!1}function gt(U,st){U.side===dn?Vt(n.CULL_FACE):At(n.CULL_FACE);let Q=U.side===Pn;st&&(Q=!Q),Ot(Q),U.blending===pa&&U.transparent===!1?yt(lr):yt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Mt=U.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Wt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?At(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(U){L!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),L=U)}function Rt(U){U!==Pp?(At(n.CULL_FACE),U!==F&&(U===Wu?n.cullFace(n.BACK):U===Lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),F=U}function oe(U){U!==N&&(G&&n.lineWidth(U),N=U)}function Wt(U,st,Q){U?(At(n.POLYGON_OFFSET_FILL),(R!==st||O!==Q)&&(R=st,O=Q,a.getReversed()&&(st=-st,Q=-Q),n.polygonOffset(st,Q))):Vt(n.POLYGON_OFFSET_FILL)}function ye(U){U?At(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function ve(U){U===void 0&&(U=n.TEXTURE0+z-1),Y!==U&&(n.activeTexture(U),Y=U)}function Pe(U,st,Q){Q===void 0&&(Y===null?Q=n.TEXTURE0+z-1:Q=Y);let Mt=$[Q];Mt===void 0&&(Mt={type:void 0,texture:void 0},$[Q]=Mt),(Mt.type!==U||Mt.texture!==st)&&(Y!==Q&&(n.activeTexture(Q),Y=Q),n.bindTexture(U,st||Ft[U]),Mt.type=U,Mt.texture=st)}function H(){let U=$[Y];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function cn(){try{n.compressedTexImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function me(){try{n.compressedTexImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function ke(){try{n.texSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function wt(){try{n.texSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function en(){try{n.compressedTexSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function $t(){try{n.compressedTexSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function ee(){try{n.texStorage2D(...arguments)}catch(U){te("WebGLState:",U)}}function P(){try{n.texStorage3D(...arguments)}catch(U){te("WebGLState:",U)}}function w(){try{n.texImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function X(){try{n.texImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function ht(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function rt(U,st){f[U]!==st&&(n.pixelStorei(U,st),f[U]=st)}function xt(U){K.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),K.copy(U))}function Et(U){mt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),mt.copy(U))}function et(U,st){let Q=c.get(st);Q===void 0&&(Q=new WeakMap,c.set(st,Q));let Mt=Q.get(U);Mt===void 0&&(Mt=n.getUniformBlockIndex(st,U.name),n.uniformBlockBinding(st,Mt,Mt),Q.set(U,Mt))}function it(U,st,Q){let dt=c.get(st).get(U);l[dt]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,dt,Q),l[dt]=Q)}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},Y=null,$={},h={},l={},d=new WeakMap,m=[],b=null,g=!1,x=null,y=null,M=null,S=null,T=null,_=null,p=null,v=new Ut(0,0,0),I=0,C=!1,L=null,F=null,N=null,R=null,O=null,K.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:At,disable:Vt,bindFramebuffer:Oe,drawBuffers:qt,useProgram:pe,setBlending:yt,setMaterial:gt,setFlipSided:Ot,setCullFace:Rt,setLineWidth:oe,setPolygonOffset:Wt,setScissorTest:ye,activeTexture:ve,bindTexture:Pe,unbindTexture:H,compressedTexImage2D:cn,compressedTexImage3D:me,texImage2D:w,texImage3D:X,pixelStorei:rt,getParameter:ht,updateUBOMapping:et,uniformBlockBinding:it,texStorage2D:ee,texStorage3D:P,texSubImage2D:ke,texSubImage3D:wt,compressedTexSubImage2D:en,compressedTexSubImage3D:$t,scissor:xt,viewport:Et,reset:vt}}function $M(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,b=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,w){return g?new OffscreenCanvas(P,w):lo("canvas")}function y(P,w,X){let ht=1,rt=ee(P);if((rt.width>X||rt.height>X)&&(ht=X/Math.max(rt.width,rt.height)),ht<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let xt=Math.floor(ht*rt.width),Et=Math.floor(ht*rt.height);h===void 0&&(h=x(xt,Et));let et=w?x(xt,Et):h;return et.width=xt,et.height=Et,et.getContext("2d").drawImage(P,0,0,xt,Et),Kt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+xt+"x"+Et+")."),et}else return"data"in P&&Kt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function M(P){return P.generateMipmaps}function S(P){n.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(P,w,X,ht,rt,xt=!1){if(P!==null){if(n[P]!==void 0)return n[P];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Et;ht&&(Et=t.get("EXT_texture_norm16"),Et||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=w;if(w===n.RED&&(X===n.FLOAT&&(et=n.R32F),X===n.HALF_FLOAT&&(et=n.R16F),X===n.UNSIGNED_BYTE&&(et=n.R8),X===n.UNSIGNED_SHORT&&Et&&(et=Et.R16_EXT),X===n.SHORT&&Et&&(et=Et.R16_SNORM_EXT)),w===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(et=n.R8UI),X===n.UNSIGNED_SHORT&&(et=n.R16UI),X===n.UNSIGNED_INT&&(et=n.R32UI),X===n.BYTE&&(et=n.R8I),X===n.SHORT&&(et=n.R16I),X===n.INT&&(et=n.R32I)),w===n.RG&&(X===n.FLOAT&&(et=n.RG32F),X===n.HALF_FLOAT&&(et=n.RG16F),X===n.UNSIGNED_BYTE&&(et=n.RG8),X===n.UNSIGNED_SHORT&&Et&&(et=Et.RG16_EXT),X===n.SHORT&&Et&&(et=Et.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(et=n.RG8UI),X===n.UNSIGNED_SHORT&&(et=n.RG16UI),X===n.UNSIGNED_INT&&(et=n.RG32UI),X===n.BYTE&&(et=n.RG8I),X===n.SHORT&&(et=n.RG16I),X===n.INT&&(et=n.RG32I)),w===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(et=n.RGB8UI),X===n.UNSIGNED_SHORT&&(et=n.RGB16UI),X===n.UNSIGNED_INT&&(et=n.RGB32UI),X===n.BYTE&&(et=n.RGB8I),X===n.SHORT&&(et=n.RGB16I),X===n.INT&&(et=n.RGB32I)),w===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),X===n.UNSIGNED_INT&&(et=n.RGBA32UI),X===n.BYTE&&(et=n.RGBA8I),X===n.SHORT&&(et=n.RGBA16I),X===n.INT&&(et=n.RGBA32I)),w===n.RGB&&(X===n.UNSIGNED_SHORT&&Et&&(et=Et.RGB16_EXT),X===n.SHORT&&Et&&(et=Et.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),w===n.RGBA){let it=xt?oo:be.getTransfer(rt);X===n.FLOAT&&(et=n.RGBA32F),X===n.HALF_FLOAT&&(et=n.RGBA16F),X===n.UNSIGNED_BYTE&&(et=it===Ue?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Et&&(et=Et.RGBA16_EXT),X===n.SHORT&&Et&&(et=Et.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function p(P,w){let X;return P?w===null||w===Ai||w===ur?X=n.DEPTH24_STENCIL8:w===gi?X=n.DEPTH32F_STENCIL8:w===ga&&(X=n.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ai||w===ur?X=n.DEPTH_COMPONENT24:w===gi?X=n.DEPTH_COMPONENT32F:w===ga&&(X=n.DEPTH_COMPONENT16),X}function v(P,w){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==Cn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function I(P){let w=new WeakRef(P);i.get(P).__ref=w,m.add(w),b.register(P,w,w)}function C(P){let w=i.get(P).__ref;w!==void 0&&(m.delete(w),b.unregister(w))}function L(P){N(P.target)}function F(P){R(P.target)}function N(P){P.removeEventListener("dispose",L),C(P),z(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function R(P){P.removeEventListener("dispose",F),C(P),Z(P)}function O(){for(let P of m){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?R(w):N(w))}m.clear(),f.clear()}function z(P){let w=i.get(P);if(w.__webglInit===void 0)return;let X=P.source,ht=d.get(X);if(ht){let rt=ht[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&G(P),Object.keys(ht).length===0&&d.delete(X)}i.remove(P)}function G(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let X=P.source,ht=d.get(X);delete ht[w.__cacheKey],a.memory.textures--}function Z(P){let w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=P.depthTexture;if(X&&X.renderTarget===P&&N(X),P.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let xt=0;xt<w.__webglFramebuffer[rt].length;xt++)n.deleteFramebuffer(w.__webglFramebuffer[rt][xt]);else n.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)n.deleteFramebuffer(w.__webglFramebuffer[rt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ht=P.textures;for(let rt=0,xt=ht.length;rt<xt;rt++){let Et=i.get(ht[rt]);Et.__webglTexture&&(n.deleteTexture(Et.__webglTexture),a.memory.textures--),i.remove(ht[rt])}i.remove(P)}let V=0;function Y(){V=0}function $(){return V}function pt(P){V=P}function Nt(){let P=V;return P>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function K(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function mt(P,w){let X=i.get(P);if(P.isVideoTexture&&en(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let ht=P.image;if(ht===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(X,P,w);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+w)}function bt(P,w){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){gt(X,P,w);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+w)}function Ft(P,w){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){gt(X,P,w);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+w)}function At(P,w){let X=i.get(P);if(P.version>0&&X.__version!==P.version){Ot(X,P,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+w)}let Vt={[Qr]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[nc]:n.MIRRORED_REPEAT},Oe={[nn]:n.NEAREST,[jp]:n.NEAREST_MIPMAP_NEAREST,[ko]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[Nc]:n.LINEAR_MIPMAP_NEAREST,[ms]:n.LINEAR_MIPMAP_LINEAR},qt={[i0]:n.NEVER,[ff]:n.ALWAYS,[s0]:n.LESS,[hf]:n.LEQUAL,[r0]:n.EQUAL,[uf]:n.GEQUAL,[a0]:n.GREATER,[o0]:n.NOTEQUAL};function pe(P,w){if(w.type===gi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Cn||w.magFilter===Nc||w.magFilter===ko||w.magFilter===ms||w.minFilter===Cn||w.minFilter===Nc||w.minFilter===ko||w.minFilter===ms)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Vt[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Vt[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Vt[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Oe[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Oe[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,qt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===nn||w.minFilter!==ko&&w.minFilter!==ms||w.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function _e(P,w){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L),I(w));let ht=w.source,rt=d.get(ht);rt===void 0&&(rt={},d.set(ht,rt));let xt=K(w);if(xt!==P.__cacheKey){rt[xt]===void 0&&(rt[xt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),rt[xt].usedTimes++;let Et=rt[P.__cacheKey];Et!==void 0&&(rt[P.__cacheKey].usedTimes--,Et.usedTimes===0&&G(w)),P.__cacheKey=xt,P.__webglTexture=rt[xt].texture}return X}function at(P,w,X){return Math.floor(Math.floor(P/X)/w)}function yt(P,w,X,ht){let xt=P.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,X,ht,w.data);else{xt.sort((U,st)=>U.start-st.start);let Et=0;for(let U=1;U<xt.length;U++){let st=xt[Et],Q=xt[U],Mt=st.start+st.count,dt=at(Q.start,w.width,4),_t=at(st.start,w.width,4);Q.start<=Mt+1&&dt===_t&&at(Q.start+Q.count-1,w.width,4)===dt?st.count=Math.max(st.count,Q.start+Q.count-st.start):(++Et,xt[Et]=Q)}xt.length=Et+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let U=0,st=xt.length;U<st;U++){let Q=xt[U],Mt=Math.floor(Q.start/4),dt=Math.ceil(Q.count/4),_t=Mt%w.width,Xt=Math.floor(Mt/w.width),fe=dt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(n.TEXTURE_2D,0,_t,Xt,fe,ft,X,ht,w.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function gt(P,w,X){let ht=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ht=n.TEXTURE_3D);let rt=_e(P,w),xt=w.source;e.bindTexture(ht,P.__webglTexture,n.TEXTURE0+X);let Et=i.get(xt);if(xt.version!==Et.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ft=be.getPrimaries(be.workingColorSpace),Yt=w.colorSpace===xs?null:be.getPrimaries(w.colorSpace),ce=w.colorSpace===xs||ft===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let it=y(w.image,!1,s.maxTextureSize);it=$t(w,it);let vt=r.convert(w.format,w.colorSpace),U=r.convert(w.type),st=_(w.internalFormat,vt,U,w.normalized,w.colorSpace,w.isVideoTexture);pe(ht,w);let Q,Mt=w.mipmaps,dt=w.isVideoTexture!==!0,_t=Et.__version===void 0||rt===!0,Xt=xt.dataReady,fe=v(w,it);if(w.isDepthTexture)st=p(w.format===gs,w.type),_t&&(dt?e.texStorage2D(n.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,st,it.width,it.height,0,vt,U,null));else if(w.isDataTexture)if(Mt.length>0){dt&&_t&&e.texStorage2D(n.TEXTURE_2D,fe,st,Mt[0].width,Mt[0].height);for(let ft=0,Yt=Mt.length;ft<Yt;ft++)Q=Mt[ft],dt?Xt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,vt,U,Q.data):e.texImage2D(n.TEXTURE_2D,ft,st,Q.width,Q.height,0,vt,U,Q.data);w.generateMipmaps=!1}else dt?(_t&&e.texStorage2D(n.TEXTURE_2D,fe,st,it.width,it.height),Xt&&yt(w,it,vt,U)):e.texImage2D(n.TEXTURE_2D,0,st,it.width,it.height,0,vt,U,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){dt&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,fe,st,Mt[0].width,Mt[0].height,it.depth);for(let ft=0,Yt=Mt.length;ft<Yt;ft++)if(Q=Mt[ft],w.format!==Ri)if(vt!==null)if(dt){if(Xt)if(w.layerUpdates.size>0){let ce=bf(Q.width,Q.height,w.format,w.type);for(let Ct of w.layerUpdates){let Fe=Q.data.subarray(Ct*ce/Q.data.BYTES_PER_ELEMENT,(Ct+1)*ce/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Ct,Q.width,Q.height,1,vt,Fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,it.depth,vt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,st,Q.width,Q.height,it.depth,0,Q.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,it.depth,vt,U,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,st,Q.width,Q.height,it.depth,0,vt,U,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{dt&&_t&&e.texStorage2D(n.TEXTURE_2D,fe,st,Mt[0].width,Mt[0].height);for(let ft=0,Yt=Mt.length;ft<Yt;ft++)Q=Mt[ft],w.format!==Ri?vt!==null?dt?Xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,vt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,st,Q.width,Q.height,0,Q.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Xt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,vt,U,Q.data):e.texImage2D(n.TEXTURE_2D,ft,st,Q.width,Q.height,0,vt,U,Q.data)}else if(w.isDataArrayTexture)if(dt){if(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,fe,st,it.width,it.height,it.depth),Xt)if(w.layerUpdates.size>0){let ft=bf(it.width,it.height,w.format,w.type);for(let Yt of w.layerUpdates){let ce=it.data.subarray(Yt*ft/it.data.BYTES_PER_ELEMENT,(Yt+1)*ft/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Yt,it.width,it.height,1,vt,U,ce)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,U,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,vt,U,it.data);else if(w.isData3DTexture)dt?(_t&&e.texStorage3D(n.TEXTURE_3D,fe,st,it.width,it.height,it.depth),Xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,U,it.data)):e.texImage3D(n.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,vt,U,it.data);else if(w.isFramebufferTexture){if(_t)if(dt)e.texStorage2D(n.TEXTURE_2D,fe,st,it.width,it.height);else{let ft=it.width,Yt=it.height;for(let ce=0;ce<fe;ce++)e.texImage2D(n.TEXTURE_2D,ce,st,ft,Yt,0,vt,U,null),ft>>=1,Yt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let ft=n.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),it.parentNode!==ft){ft.appendChild(it),f.add(w),ft.onpaint=Yt=>{let ce=Yt.changedElements;for(let Ct of f)ce.includes(Ct.image)&&(Ct.needsUpdate=!0)},ft.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,it);else{let ce=n.RGBA,Ct=n.RGBA,Fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ce,Ct,Fe,it)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(dt&&_t){let ft=ee(Mt[0]);e.texStorage2D(n.TEXTURE_2D,fe,st,ft.width,ft.height)}for(let ft=0,Yt=Mt.length;ft<Yt;ft++)Q=Mt[ft],dt?Xt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,vt,U,Q):e.texImage2D(n.TEXTURE_2D,ft,st,vt,U,Q);w.generateMipmaps=!1}else if(dt){if(_t){let ft=ee(it);e.texStorage2D(n.TEXTURE_2D,fe,st,ft.width,ft.height)}Xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,U,it)}else e.texImage2D(n.TEXTURE_2D,0,st,vt,U,it);M(w)&&w.mipmapsAutoUpdate===!0&&S(ht),Et.__version=xt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ot(P,w,X){if(w.image.length!==6)return;let ht=_e(P,w),rt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+X);let xt=i.get(rt);if(rt.version!==xt.__version||ht===!0){e.activeTexture(n.TEXTURE0+X);let Et=be.getPrimaries(be.workingColorSpace),et=w.colorSpace===xs?null:be.getPrimaries(w.colorSpace),it=w.colorSpace===xs||Et===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let vt=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,st=[];for(let Ct=0;Ct<6;Ct++)!vt&&!U?st[Ct]=y(w.image[Ct],!0,s.maxCubemapSize):st[Ct]=U?w.image[Ct].image:w.image[Ct],st[Ct]=$t(w,st[Ct]);let Q=st[0],Mt=r.convert(w.format,w.colorSpace),dt=r.convert(w.type),_t=_(w.internalFormat,Mt,dt,w.normalized,w.colorSpace),Xt=w.isVideoTexture!==!0,fe=xt.__version===void 0||ht===!0,ft=rt.dataReady,Yt=v(w,Q);pe(n.TEXTURE_CUBE_MAP,w);let ce;if(w.isDepthTexture){if(_t=p(w.format===gs,w.type),fe)if(Xt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,_t,Q.width,Q.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,_t,Q.width,Q.height,0,Mt,dt,null)}else if(vt){Xt&&fe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,_t,Q.width,Q.height);for(let Ct=0;Ct<6;Ct++){ce=st[Ct].mipmaps;for(let Fe=0;Fe<ce.length;Fe++){let Mn=ce[Fe];w.format!==Ri?Mt!==null?Xt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe,0,0,Mn.width,Mn.height,Mt,Mn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe,_t,Mn.width,Mn.height,0,Mn.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe,0,0,Mn.width,Mn.height,Mt,dt,Mn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe,_t,Mn.width,Mn.height,0,Mt,dt,Mn.data)}}}else{if(ce=w.mipmaps,Xt&&fe){ce.length>0&&Yt++;let Ct=ee(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,_t,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(U){Xt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,st[Ct].width,st[Ct].height,Mt,dt,st[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,_t,st[Ct].width,st[Ct].height,0,Mt,dt,st[Ct].data);for(let Fe=0;Fe<ce.length;Fe++){let Es=ce[Fe].image[Ct].image;Xt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe+1,0,0,Es.width,Es.height,Mt,dt,Es.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe+1,_t,Es.width,Es.height,0,Mt,dt,Es.data)}}else{Xt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Mt,dt,st[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,_t,Mt,dt,st[Ct]);for(let Fe=0;Fe<ce.length;Fe++){let Mn=ce[Fe];Xt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe+1,0,0,Mt,dt,Mn.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe+1,_t,Mt,dt,Mn.image[Ct])}}}M(w)&&w.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),xt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Rt(P,w,X,ht,rt,xt){let Et=r.convert(X.format,X.colorSpace),et=r.convert(X.type),it=_(X.internalFormat,Et,et,X.normalized,X.colorSpace),vt=i.get(w),U=i.get(X);if(U.__renderTarget=w,!vt.__hasExternalTextures){let st=Math.max(1,w.width>>xt),Q=Math.max(1,w.height>>xt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,xt,it,st,Q,w.depth,0,Et,et,null):e.texImage2D(rt,xt,it,st,Q,0,Et,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),wt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,rt,U.__webglTexture,0,ke(w)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,rt,U.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(P,w,X){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let ht=w.depthTexture,rt=ht&&ht.isDepthTexture?ht.type:null,xt=p(w.stencilBuffer,rt),Et=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;wt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(w),xt,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(w),xt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,P)}else{let ht=w.textures;for(let rt=0;rt<ht.length;rt++){let xt=ht[rt],Et=r.convert(xt.format,xt.colorSpace),et=r.convert(xt.type),it=_(xt.internalFormat,Et,et,xt.normalized,xt.colorSpace);wt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(w),it,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(w),it,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,it,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(P,w,X){let ht=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(w.depthTexture);rt.__renderTarget=w;let xt=ht?w.depthTexture.image[0]:w.depthTexture.image;(!rt.__webglTexture||xt.width!==w.width||xt.height!==w.height)&&(xt.width=w.width,xt.height=w.height,w.depthTexture.needsUpdate=!0),ht?At(w.depthTexture,0):mt(w.depthTexture,0);let Et=rt.__webglTexture,et=ke(w),it=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,vt=w.depthTexture.format===gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===hs)wt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,it,Et,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,vt,it,Et,0);else if(w.depthTexture.format===gs)wt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,it,Et,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,vt,it,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(P){let w=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ht=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ht){let rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ht.removeEventListener("dispose",rt)};ht.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=ht}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ht=0;ht<6;ht++)Wt(w.__webglFramebuffer[ht],P,ht);else P.texture.mipmaps.length>0?Wt(w.__webglFramebuffer[0],P,0):Wt(w.__webglFramebuffer,P,0);else if(X){w.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ht]),w.__webglDepthbuffer[ht]===void 0)w.__webglDepthbuffer[ht]=n.createRenderbuffer(),oe(w.__webglDepthbuffer[ht],P,!1);else{let rt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,xt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),oe(w.__webglDepthbuffer,P,!1);else{let rt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(P,w,X){let ht=i.get(P);w!==void 0&&Rt(ht.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ye(P)}function Pe(P){let w=P.texture,X=i.get(P),ht=i.get(w);P.addEventListener("dispose",F),I(P);let rt=P.textures,xt=P.isWebGLCubeRenderTarget===!0,Et=rt.length>1;if(Et||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=w.version,a.memory.textures++),xt){X.__webglFramebuffer=[];for(let et=0;et<6;et++)if(w.mipmaps.length>0){X.__webglFramebuffer[et]=[];for(let it=0;it<w.mipmaps.length;it++)X.__webglFramebuffer[et][it]=n.createFramebuffer()}else X.__webglFramebuffer[et]=n.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)X.__webglFramebuffer[et]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Et)for(let et=0,it=rt.length;et<it;et++){let vt=i.get(rt[et]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&wt(P)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let et=0;et<rt.length;et++){let it=rt[et];X.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[et]);let vt=r.convert(it.format,it.colorSpace),U=r.convert(it.type),st=_(it.internalFormat,vt,U,it.normalized,it.colorSpace,P.isXRRenderTarget===!0),Q=ke(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,st,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,X.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),pe(n.TEXTURE_CUBE_MAP,w);for(let et=0;et<6;et++)if(w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)Rt(X.__webglFramebuffer[et][it],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else Rt(X.__webglFramebuffer[et],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(w)?S(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let et=0,it=rt.length;et<it;et++){let vt=rt[et],U=i.get(vt),st=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,U.__webglTexture),pe(st,vt),Rt(X.__webglFramebuffer,P,vt,n.COLOR_ATTACHMENT0+et,st,0),M(vt)&&S(st)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,ht.__webglTexture),pe(et,w),w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)Rt(X.__webglFramebuffer[it],P,w,n.COLOR_ATTACHMENT0,et,it);else Rt(X.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,et,0);M(w)?S(et):w.mipmaps.length>0&&n.texParameteri(et,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ye(P)}function H(P){let w=P.textures;for(let X=0,ht=w.length;X<ht;X++){let rt=w[X];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let xt=T(P),Et=i.get(rt).__webglTexture;e.bindTexture(xt,Et),S(xt),e.unbindTexture()}}}let cn=[];function me(P){if(P.samples>0){if(wt(P)===!1){let w=P.textures,X=P.width,ht=P.height,rt=n.COLOR_BUFFER_BIT,xt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(P),et=w.length>1;if(et)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[vt]);let U=i.get(w[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,X,ht,0,0,X,ht,rt,n.NEAREST),l===!0&&(cn.length=0,cn.push(n.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&cn.push(xt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,cn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,Et.__webglColorRenderbuffer[vt]);let U=i.get(w[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ke(P){return Math.min(s.maxSamples,P.samples)}function wt(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function en(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function $t(P,w){let X=P.colorSpace,ht=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==ao&&X!==xs&&(be.getTransfer(X)===Ue?(ht!==Ri||rt!==Kn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",X)),w}function ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=Y,this.getTextureUnits=$,this.setTextureUnits=pt,this.setTexture2D=mt,this.setTexture2DArray=bt,this.setTexture3D=Ft,this.setTextureCube=At,this.rebindTextures=ve,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=wt,this.dispose=O}function JM(n,t){function e(i,s=xs){let r,a=be.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===Fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===af)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===of)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sf)return n.BYTE;if(i===rf)return n.SHORT;if(i===ga)return n.UNSIGNED_SHORT;if(i===Uc)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===Qn)return n.HALF_FLOAT;if(i===lf)return n.ALPHA;if(i===cf)return n.RGB;if(i===Ri)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===gs)return n.DEPTH_STENCIL;if(i===Bc)return n.RED;if(i===zc)return n.RED_INTEGER;if(i===Hs)return n.RG;if(i===kc)return n.RG_INTEGER;if(i===Hc)return n.RGBA_INTEGER;if(i===Ho||i===Go||i===Vo||i===Wo)if(a===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gc||i===Vc||i===Wc||i===Xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qc||i===Yc||i===Zc||i===$c||i===Jc||i===Xo||i===Kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qc||i===Yc)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$c)return r.COMPRESSED_R11_EAC;if(i===Jc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xo)return r.COMPRESSED_RG11_EAC;if(i===Kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qc||i===jc||i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===th)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ih)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ah)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ch)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fh||i===dh||i===ph)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fh)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mh||i===gh||i===qo||i===xh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===mh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var KM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QM=`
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

}`,Lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ri({vertexShader:KM,fragmentShader:QM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Df=class extends Bi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,b=typeof XRWebGLBinding<"u",g=new Lf,x={},y=e.getContextAttributes(),M=null,S=null,T=[],_=[],p=new ut,v=null,I=null,C=new Xn;C.viewport=new Ze;let L=new Xn;L.viewport=new Ze;let F=[C,L],N=new Cc,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=T[K];return mt===void 0&&(mt=new na,T[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=T[K];return mt===void 0&&(mt=new na,T[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=T[K];return mt===void 0&&(mt=new na,T[K]=mt),mt.getHandSpace()};function z(K){let mt=_.indexOf(K.inputSource);if(mt===-1)return;let bt=T[mt];bt!==void 0&&(bt.update(K.inputSource,K.frame,c||a),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<T.length;K++){let mt=_[K];mt!==null&&(_[K]=null,T[K].disconnect(mt))}R=null,O=null,g.reset();for(let K in x)delete x[K];if(t.setRenderTarget(M),d=null,h=null,f=null,s=null,S=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ft=null,At=null;y.depth&&(At=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?gs:hs,Ft=y.stencil?ur:Ai);let Vt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Vt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Bn(h.textureWidth,h.textureHeight,{format:Ri,type:Kn,depthTexture:new ds(h.textureWidth,h.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Bn(d.framebufferWidth,d.framebufferHeight,{format:Ri,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(K){for(let mt=0;mt<K.removed.length;mt++){let bt=K.removed[mt],Ft=_.indexOf(bt);Ft>=0&&(_[Ft]=null,T[Ft].disconnect(bt))}for(let mt=0;mt<K.added.length;mt++){let bt=K.added[mt],Ft=_.indexOf(bt);if(Ft===-1){for(let Vt=0;Vt<T.length;Vt++)if(Vt>=_.length){_.push(bt),Ft=Vt;break}else if(_[Vt]===null){_[Vt]=bt,Ft=Vt;break}if(Ft===-1)break}let At=T[Ft];At&&At.connect(bt)}}function V(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let mt=K.near,bt=K.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),N.near=L.near=C.near=mt,N.far=L.far=C.far=bt,(R!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),R=N.near,O=N.far),N.layers.mask=K.layers.mask|6,C.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Ft=K.parent,At=N.cameras;V(N,Ft);for(let Vt=0;Vt<At.length;Vt++)V(At[Vt],Ft);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,N,Ft)};function Y(K,mt,bt){bt===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ir*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(K){return x[K]};let $=null;function pt(K,mt){if(u=mt.getViewerPose(c||a),m=mt,u!==null){let bt=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Ft=!1;bt.length!==N.cameras.length&&(N.cameras.length=0,Ft=!0);for(let qt=0;qt<bt.length;qt++){let pe=bt[qt],_e=null;if(d!==null)_e=d.getViewport(pe);else{let yt=f.getViewSubImage(h,pe);_e=yt.viewport,qt===0&&(t.setRenderTargetTextures(S,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(S))}let at=F[qt];at===void 0&&(at=new Xn,at.layers.enable(qt),at.viewport=new Ze,F[qt]=at),at.matrix.fromArray(pe.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(pe.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(_e.x,_e.y,_e.width,_e.height),qt===0&&(N.matrix.copy(at.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ft===!0&&N.cameras.push(at)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let qt=f.getDepthInformation(bt[0]);qt&&qt.isValid&&qt.texture&&g.init(qt,s.renderState)}if(At&&At.includes("camera-access")&&b){t.state.unbindTexture(),f=i.getBinding();for(let qt=0;qt<bt.length;qt++){let pe=bt[qt].camera;if(pe){let _e=x[pe];_e||(_e=new So,x[pe]=_e);let at=f.getCameraImage(pe);_e.sourceTexture=at}}}}for(let bt=0;bt<T.length;bt++){let Ft=_[bt],At=T[bt];Ft!==null&&At!==void 0&&At.update(Ft,mt,c||a)}$&&$(K,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),m=null}let Nt=new G0;Nt.setAnimationLoop(pt),this.setAnimationLoop=function(K){$=K},this.dispose=function(){}}},jM=new xe,Q0=new ie;Q0.set(-1,0,0,0,1,0,0,0,1);function tS(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,vf(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,M,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),h(g,x),x.isMeshPhysicalMaterial&&d(g,x,S)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),b(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,y,M):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Pn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Pn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=t.get(x),M=y.envMap,S=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(jM.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Q0),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,y,M){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=M*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Pn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function b(g,x){let y=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eS(n,t,e,i){let s={},r={};function a(y,M){let S=M.program;i.uniformBlockBinding(y,S,s[y.id])}function o(y,M){let S=s[y.id];S===void 0&&(m(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",g));let T=M.program;i.updateUBOMapping(y,T);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let M=n.createBuffer(),S=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],S=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let _=0,p=S.length;_<p;_++){let v=S[_];if(Array.isArray(v))for(let I=0,C=v.length;I<C;I++)u(v[I],_,I,T);else u(v,_,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,M,S,T){if(h(y,M,S,T)===!0){let _=y.__offset,p=y.value;if(Array.isArray(p)){let v=0;for(let I=0;I<p.length;I++){let C=p[I],L=b(C,!0);f(C,y.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function f(y,M,S){typeof y=="number"||typeof y=="boolean"?M[S]=y:y.isMatrix3?(M[S]=y.elements[0],M[S+1]=y.elements[1],M[S+2]=y.elements[2],M[S+3]=0,M[S+4]=y.elements[3],M[S+5]=y.elements[4],M[S+6]=y.elements[5],M[S+7]=0,M[S+8]=y.elements[6],M[S+9]=y.elements[7],M[S+10]=y.elements[8],M[S+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-S),S):y.toArray(M,S)}function h(y,M,S,T){let _=y.value,p=M+"_"+S;if(Array.isArray(_)){T[p]===void 0&&(T[p]=[]);let v=T[p],I=!1;for(let C=0;C<_.length;C++)d(_[C],v,C)===!0&&(I=!0);return I}return d(_,T,p)}function d(y,M,S){if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:ArrayBuffer.isView(y)?M[S]=y.slice():M[S]=y.clone(),!0;{let T=M[S];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let M=y.uniforms,S=0,T=16;for(let p=0,v=M.length;p<v;p++){let I=Array.isArray(M[p])?M[p]:[M[p]];for(let C=0,L=I.length;C<L;C++){let F=I[C],N=Array.isArray(F.value)?F.value:[F.value],R=Array.isArray(M[p])||Array.isArray(F.value),O=S;for(let G=0,Z=N.length;G<Z;G++){let V=N[G],Y=b(V,R),$=S%T,pt=$%Y.boundary,Nt=$+pt;S+=pt,Nt!==0&&T-Nt<Y.storage&&(S+=T-Nt),G===0&&(O=S),S+=Y.storage}let z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new z((S-O)/Float32Array.BYTES_PER_ELEMENT),F.__offset=O}}let _=S%T;return _>0&&(S+=T-_),y.__size=S,y.__cache={},this}function b(y,M){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){let M=y.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var nS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function iS(){return Hi===null&&(Hi=new _o(nS,16,16,Hs,Qn),Hi.name="DFG_LUT",Hi.minFilter=Cn,Hi.magFilter=Cn,Hi.wrapS=Fi,Hi.wrapT=Fi,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Sh=class{constructor(t={}){let{canvas:e=l0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Kn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let b=d,g=new Set([Hc,kc,zc]),x=new Set([Kn,Ai,ga,ur,Fc,Oc]),y=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,_=null,p=[],v=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,F=null,N=null,R=null,O=null;this._outputColorSpace=Wn;let z=0,G=0,Z=null,V=-1,Y=null,$=new Ze,pt=new Ze,Nt=null,K=new Ut(0),mt=0,bt=e.width,Ft=e.height,At=1,Vt=null,Oe=null,qt=new Ze(0,0,bt,Ft),pe=new Ze(0,0,bt,Ft),_e=!1,at=new Ls,yt=new oc,gt=!1,Ot=!1,Rt=new xe,oe=new k,Wt=new Ze,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Pe(){return Z===null?At:1}let H=i;function cn(E,B){return e.getContext(E,B)}let me,ke,wt,en,$t,ee,P,w,X,ht,rt,xt,Et,et,it,vt,U,st,Q,Mt,dt,_t,Xt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),H===null){let B="webgl2";if(H=cn(B,E),H===null)throw cn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(E){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),te("WebGLRenderer: "+E.message),E}function fe(){me=new p1(H),me.init(),dt=new JM(H,me),ke=new i1(H,me,t,dt),wt=new ZM(H,me),ke.reversedDepthBuffer&&h&&wt.buffers.depth.setReversed(!0),N=H.createFramebuffer(),R=H.createFramebuffer(),O=H.createFramebuffer(),en=new x1(H),$t=new NM,ee=new $M(H,me,wt,$t,ke,dt,en),P=new d1(C),w=new y_(H),_t=new e1(H,w),X=new m1(H,w,en,_t),ht=new y1(H,X,w,_t,en),st=new _1(H,ke,ee),it=new s1($t),rt=new DM(C,P,me,ke,_t,it),xt=new tS(C,$t),Et=new FM,et=new GM(me),U=new t1(C,P,wt,ht,m,l),vt=new YM(C,ht,ke),Xt=new eS(H,en,ke,wt),Q=new n1(H,me,en),Mt=new g1(H,me,en),en.programs=rt.programs,C.capabilities=ke,C.extensions=me,C.properties=$t,C.renderLists=Et,C.shadowMap=vt,C.state=wt,C.info=en}b!==Kn&&(I=new M1(b,e.width,e.height,o,s,r));let ft=new Df(C,H);this.xr=ft,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(E){E!==void 0&&(At=E,this.setSize(bt,Ft,!1))},this.getSize=function(E){return E.set(bt,Ft)},this.setSize=function(E,B,J=!0){if(ft.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=E,Ft=B,e.width=Math.floor(E*At),e.height=Math.floor(B*At),J===!0&&(e.style.width=E+"px",e.style.height=B+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(bt*At,Ft*At).floor()},this.setDrawingBufferSize=function(E,B,J){bt=E,Ft=B,At=J,e.width=Math.floor(E*J),e.height=Math.floor(B*J),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(b===Kn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(qt)},this.setViewport=function(E,B,J,W){E.isVector4?qt.set(E.x,E.y,E.z,E.w):qt.set(E,B,J,W),wt.viewport($.copy(qt).multiplyScalar(Pe()).round())},this.getScissor=function(E){return E.copy(pe)},this.setScissor=function(E,B,J,W){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,B,J,W),wt.scissor(pt.copy(pe).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(E){wt.setScissorTest(_e=E)},this.setOpaqueSort=function(E){Vt=E},this.setTransparentSort=function(E){Oe=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,J=!0){let W=0;if(E){let q=!1;if(Z!==null){let Tt=Z.texture.format;q=g.has(Tt)}if(q){let Tt=Z.texture.type,zt=x.has(Tt),St=U.getClearColor(),Lt=U.getClearAlpha(),Gt=St.r,ae=St.g,Me=St.b;zt?(y[0]=Gt,y[1]=ae,y[2]=Me,y[3]=Lt,H.clearBufferuiv(H.COLOR,0,y)):(M[0]=Gt,M[1]=ae,M[2]=Me,M[3]=Lt,H.clearBufferiv(H.COLOR,0,M))}else W|=H.COLOR_BUFFER_BIT}B&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),U.dispose(),Et.dispose(),et.dispose(),ee.dispose(),$t.dispose(),P.dispose(),ht.dispose(),X.dispose(),_t.dispose(),Xt.dispose(),rt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Bd),ft.removeEventListener("sessionend",zd),Js.stop()};function Yt(E){E.preventDefault(),co("WebGLRenderer: Context Lost."),L=!0}function ce(){co("WebGLRenderer: Context Restored."),L=!1;let E=en.autoReset,B=vt.enabled,J=vt.autoUpdate,W=vt.needsUpdate,q=vt.type;fe(),en.autoReset=E,vt.enabled=B,vt.autoUpdate=J,vt.needsUpdate=W,vt.type=q}function Ct(E){te("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Fe(E){let B=E.target;B.removeEventListener("dispose",Fe),Mn(B)}function Mn(E){Es(E),$t.remove(E)}function Es(E){let B=$t.get(E).programs;B!==void 0&&(B.forEach(function(J){rt.releaseProgram(J)}),E.isShaderMaterial&&rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,J,W,q,Tt){B===null&&(B=ye);let zt=q.isMesh&&q.matrixWorld.determinantAffine()<0,St=Vg(E,B,J,W,q);wt.setMaterial(W,zt);let Lt=J.index,Gt=1;if(W.wireframe===!0){if(Lt=X.getWireframeAttribute(J),Lt===void 0)return;Gt=2}let ae=J.drawRange,Me=J.attributes.position,kt=ae.start*Gt,Se=(ae.start+ae.count)*Gt;Tt!==null&&(kt=Math.max(kt,Tt.start*Gt),Se=Math.min(Se,(Tt.start+Tt.count)*Gt)),Lt!==null?(kt=Math.max(kt,0),Se=Math.min(Se,Lt.count)):Me!=null&&(kt=Math.max(kt,0),Se=Math.min(Se,Me.count));let hn=Se-kt;if(hn<0||hn===1/0)return;_t.setup(q,W,St,J,Lt);let Ge,He=Q;if(Lt!==null&&(Ge=w.get(Lt),He=Mt,He.setIndex(Ge)),q.isMesh)W.wireframe===!0?(wt.setLineWidth(W.wireframeLinewidth*Pe()),He.setMode(H.LINES)):He.setMode(H.TRIANGLES);else if(q.isLine){let Dn=W.linewidth;Dn===void 0&&(Dn=1),wt.setLineWidth(Dn*Pe()),q.isLineSegments?He.setMode(H.LINES):q.isLineLoop?He.setMode(H.LINE_LOOP):He.setMode(H.LINE_STRIP)}else q.isPoints?He.setMode(H.POINTS):q.isSprite&&He.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(me.get("WEBGL_multi_draw"))He.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Dn=q._multiDrawStarts,Ht=q._multiDrawCounts,Gn=q._multiDrawCount,De=Lt?w.get(Lt).bytesPerElement:1,Ks=$t.get(W).currentProgram.getUniforms();for(let Nn=0;Nn<Gn;Nn++)Ks.setValue(H,"_gl_DrawID",Nn),He.render(Dn[Nn]/De,Ht[Nn])}else if(q.isInstancedMesh)He.renderInstances(kt,hn,q.count);else if(J.isInstancedBufferGeometry){let Dn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ht=Math.min(J.instanceCount,Dn);He.renderInstances(kt,hn,Ht)}else He.render(kt,hn)};function Od(E,B,J,W){F!==null&&E.isNodeMaterial&&F.setObject(W,E),gt===!0&&it.setState(E,J,!1),E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=Pn,E.needsUpdate=!0,Ga(E,B,W),E.side=ks,E.needsUpdate=!0,Ga(E,B,W),E.side=dn):Ga(E,B,W)}this.compile=function(E,B,J=null){J===null&&(J=E),F!==null&&F.renderStart(E,B,J),_=et.get(J),_.init(B),v.push(_),J.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),E!==J&&E.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),Ot=this.localClippingEnabled,gt=it.init(this.clippingPlanes,Ot),gt===!0&&it.setGlobalState(this.clippingPlanes,B),F!==null&&vt.render(_.state.shadowsArray,J,B);let W=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Tt=q.material;if(Tt)if(Array.isArray(Tt))for(let zt=0;zt<Tt.length;zt++){let St=Tt[zt];Od(St,J,B,q),W.add(St)}else Od(Tt,J,B,q),W.add(Tt)}),_=v.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(E,B,J=null){let W=this.compile(E,B,J);return new Promise(q=>{function Tt(){if(W.forEach(function(zt){let Lt=$t.get(zt).currentProgram;(Lt===void 0||Lt.isReady())&&W.delete(zt)}),W.size===0){q(E);return}setTimeout(Tt,10)}me.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let su=null;function Hg(E){su&&su(E)}function Bd(){Js.stop()}function zd(){Js.start()}let Js=new G0;Js.setAnimationLoop(Hg),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(E){su=E,ft.setAnimationLoop(E),E===null?Js.stop():Js.start()},ft.addEventListener("sessionstart",Bd),ft.addEventListener("sessionend",zd),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(E,B);let J=ft.enabled===!0&&ft.isPresenting===!0,W=I!==null&&(Z===null||J)&&I.begin(C,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(B),B=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,B,Z),_=et.get(E,v.length),_.init(B),_.state.textureUnits=ee.getTextureUnits(),v.push(_),Rt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?yt.setFromArrayCamera(B):at.setFromProjectionMatrix(Rt,pi,B.reversedDepth),Ot=this.localClippingEnabled,gt=it.init(this.clippingPlanes,Ot),T=Et.get(E,p.length),T.init(),p.push(T),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let zt=C.xr.getDepthSensingMesh();zt!==null&&ru(zt,B,-1/0,C.sortObjects)}ru(E,B,0,C.sortObjects),T.finish(),F!==null&&F.updateLights(_.state.lightsArray),C.sortObjects===!0&&T.sort(Vt,Oe),ve=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ve&&U.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),gt===!0&&it.beginShadows();let q=_.state.shadowsArray;if(vt.render(q,E,B),gt===!0&&it.endShadows(),(W&&I.hasRenderPass())===!1){let zt=T.opaque,St=T.transmissive;if(_.setupLights(),B.isArrayCamera){let Lt=B.cameras;if(St.length>0)for(let Gt=0,ae=Lt.length;Gt<ae;Gt++){let Me=Lt[Gt];Hd(zt,St,E,Me)}ve&&U.render(E);for(let Gt=0,ae=Lt.length;Gt<ae;Gt++){let Me=Lt[Gt];kd(T,E,Me,Me.viewport)}}else St.length>0&&Hd(zt,St,E,B),ve&&U.render(E),kd(T,E,B)}Z!==null&&G===0&&(ee.updateMultisampleRenderTarget(Z),ee.updateRenderTargetMipmap(Z)),W&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,B),_t.resetDefaultState(),V=-1,Y=null,v.pop(),v.length>0?(_=v[v.length-1],ee.setTextureUnits(_.state.textureUnits),gt===!0&&it.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,F!==null&&F.renderEnd()};function ru(E,B,J,W){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){let zt=B.isArrayCamera?yt:at;if(!E.frustumCulled||E.intersectsFrustum(zt)){W&&Wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Rt);let St=ht.update(E),Lt=E.material;Lt.visible&&T.push(E,St,Lt,J,Wt.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let zt=B.isArrayCamera?yt:at;if(!E.frustumCulled||E.intersectsFrustum(zt)){let St=ht.update(E),Lt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Wt.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Wt.copy(St.boundingSphere.center)),Wt.applyMatrix4(E.matrixWorld).applyMatrix4(Rt)),Array.isArray(Lt)){let Gt=St.groups;for(let ae=0,Me=Gt.length;ae<Me;ae++){let kt=Gt[ae],Se=Lt[kt.materialIndex];Se&&Se.visible&&T.push(E,St,Se,J,Wt.z,kt,B)}}else Lt.visible&&T.push(E,St,Lt,J,Wt.z,null,B)}}}let Tt=E.children;for(let zt=0,St=Tt.length;zt<St;zt++)ru(Tt[zt],B,J,W)}function kd(E,B,J,W){let{opaque:q,transmissive:Tt,transparent:zt}=E;_.setupLightsView(J),gt===!0&&it.setGlobalState(C.clippingPlanes,J),W&&wt.viewport($.copy(W)),q.length>0&&xl(q,B,J),Tt.length>0&&xl(Tt,B,J),zt.length>0&&xl(zt,B,J),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Hd(E,B,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[W.id]===void 0){let kt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[W.id]=new Bn(1,1,{generateMipmaps:!0,type:kt?Qn:Kn,minFilter:ms,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Tt=_.state.transmissionRenderTarget[W.id],zt=W.viewport||$;Tt.setSize(zt.z*C.transmissionResolutionScale,zt.w*C.transmissionResolutionScale);let St=C.getRenderTarget(),Lt=C.getActiveCubeFace(),Gt=C.getActiveMipmapLevel();C.setRenderTarget(Tt),C.getClearColor(K),mt=C.getClearAlpha(),mt<1&&C.setClearColor(16777215,.5),C.clear(),ve&&U.render(J);let ae=C.toneMapping;C.toneMapping=ki;let Me=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),_.setupLightsView(W),gt===!0&&it.setGlobalState(C.clippingPlanes,W),xl(E,J,W),ee.updateMultisampleRenderTarget(Tt),ee.updateRenderTargetMipmap(Tt),me.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Se=0,hn=B.length;Se<hn;Se++){let Ge=B[Se],{object:He,geometry:Dn,material:Ht,group:Gn}=Ge;if(Ht.side===dn&&He.layers.test(W.layers)){let De=Ht.side;Ht.side=Pn,Ht.needsUpdate=!0,Gd(He,J,W,Dn,Ht,Gn),Ht.side=De,Ht.needsUpdate=!0,kt=!0}}kt===!0&&(ee.updateMultisampleRenderTarget(Tt),ee.updateRenderTargetMipmap(Tt))}C.setRenderTarget(St,Lt,Gt),C.setClearColor(K,mt),Me!==void 0&&(W.viewport=Me),C.toneMapping=ae}function xl(E,B,J){let W=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Tt=E.length;q<Tt;q++){let zt=E[q],{object:St,geometry:Lt,group:Gt}=zt,ae=zt.material;ae.allowOverride===!0&&W!==null&&(ae=W),St.layers.test(J.layers)&&Gd(St,B,J,Lt,ae,Gt)}}function Gd(E,B,J,W,q,Tt){F!==null&&q.isNodeMaterial&&F.setObject(E,q),E.onBeforeRender(C,B,J,W,q,Tt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(C,B,J,W,E,Tt),q.transparent===!0&&q.side===dn&&q.forceSinglePass===!1?(q.side=Pn,q.needsUpdate=!0,C.renderBufferDirect(J,B,W,q,E,Tt),q.side=ks,q.needsUpdate=!0,C.renderBufferDirect(J,B,W,q,E,Tt),q.side=dn):C.renderBufferDirect(J,B,W,q,E,Tt),E.onAfterRender(C,B,J,W,q,Tt)}function Vd(E){let B=0;for(let J of E)J.texture!==null&&B++;return B}function Ga(E,B,J){B.isScene!==!0&&(B=ye);let W=$t.get(E),q=_.state.lights,Tt=_.state.shadowsArray,zt=q.state.version,St=rt.getParameters(E,q.state,Tt,B,J,_.state.lightProbeGridArray),Lt=rt.getProgramCacheKey(St),Gt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let ae=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=P.get(E.envMap||W.environment,ae),W.envMapRotation=W.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",Fe),Gt=new Map,W.programs=Gt,W.programVariants=new Map);let Me=Gt.get(Lt);if(Me!==void 0){if(W.currentProgram===Me&&W.lightsStateVersion===zt)return Xd(E,St),Me}else St.uniforms=rt.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,J,St),E.onBeforeCompile(St,C),Me=rt.acquireProgram(St,Lt),Gt.set(Lt,Me),W.uniforms=St.uniforms;let kt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=it.uniform),Xd(E,St),W.needsLights=Xg(E),W.lightsStateVersion=zt,W.needsLights&&(kt.ambientLightColor.value=q.state.ambient,kt.lightProbe.value=q.state.probe,kt.sunLights.value=q.state.sun,kt.sunLightShadows.value=q.state.sunShadow,kt.directionalLights.value=q.state.directional,kt.directionalLightShadows.value=q.state.directionalShadow,kt.spotLights.value=q.state.spot,kt.spotLightShadows.value=q.state.spotShadow,kt.rectAreaLights.value=q.state.rectArea,kt.ltc_1.value=q.state.rectAreaLTC1,kt.ltc_2.value=q.state.rectAreaLTC2,kt.pointLights.value=q.state.point,kt.pointLightShadows.value=q.state.pointShadow,kt.hemisphereLights.value=q.state.hemi,kt.sunShadowMatrix.value=q.state.sunShadowMatrix,kt.sunShadowCascade.value=q.state.sunShadowCascade,kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,kt.spotLightMatrix.value=q.state.spotLightMatrix,kt.spotLightMap.value=q.state.spotLightMap,kt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Vd(_.state.lightProbeGridArray),W.currentProgram=Me,W.uniformsList=null,Me}function Gg(E,B,J,W,q){let Tt=$t.get(E),zt=Tt.currentProgram.id+","+W+","+q,St=Tt.programVariants.get(zt);return St===void 0?(St=Ga(E,B,J),Tt.programVariants.set(zt,St)):(Tt.currentProgram=St,Tt.uniformsList=null,Tt.outputColorSpace=W,Tt.toneMapping=q),St}function Wd(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=xa.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Xd(E,B){let J=$t.get(E);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function Vg(E,B,J,W,q){B.isScene!==!0&&(B=ye),ee.resetTextureUnits();let Tt=B.fog,zt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,St=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:be.workingColorSpace,Lt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Gt=P.get(W.envMap||zt,Lt),ae=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Me=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),kt=!!J.morphAttributes.position,Se=!!J.morphAttributes.normal,hn=!!J.morphAttributes.color,Ge=ki;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ge=C.toneMapping);let He=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Dn=He!==void 0?He.length:0,Ht=$t.get(W),Gn=_.state.lights;if(gt===!0&&(Ot===!0||E!==Y)){let Ke=E===Y&&W.id===V;it.setState(W,E,Ke)}let De=!1,Ks=!1;W.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Gn.state.version||q.isBatchedMesh&&Ht.batching===!1||!q.isBatchedMesh&&Ht.batching===!0||q.isBatchedMesh&&Ht.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ht.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ht.instancing===!1||!q.isInstancedMesh&&Ht.instancing===!0||q.isSkinnedMesh&&Ht.skinning===!1||!q.isSkinnedMesh&&Ht.skinning===!0||q.isInstancedMesh&&Ht.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ht.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ht.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ht.instancingMorph===!1&&q.morphTexture!==null||Ht.envMap!==Gt||W.fog===!0&&Ht.fog!==Tt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==it.numPlanes||Ht.numIntersection!==it.numIntersection)||Ht.vertexAlphas!==ae||Ht.vertexTangents!==Me||Ht.morphTargets!==kt||Ht.morphNormals!==Se||Ht.morphColors!==hn||Ht.morphTargetsCount!==Dn||Ht.numLightProbeGrids!==Vd(_.state.lightProbeGridArray)?De=!0:(Ht.outputColorSpace!==St||Ht.toneMapping!==Ge)&&(Ks=!0):(De=!0,Ht.__version=W.version);let Nn=Ht.currentProgram;(De===!0||Ks===!0)&&(Nn=Ks===!0?Gg(W,B,q,St,Ge):Ga(W,B,q),F&&W.isNodeMaterial&&F.onUpdateProgram(W,Nn,Ht));let _l=!1,Ts=!1,Qs=!1,Ae=Nn.getUniforms(),Rn=Ht.uniforms;if(wt.useProgram(Nn.program)&&(_l=!0,Ts=!0,Qs=!0),W.id!==V&&(V=W.id,Ts=!0),_l||Y!==E){wt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ae.setValue(H,"projectionMatrix",E.projectionMatrix),Ae.setValue(H,"viewMatrix",E.matrixWorldInverse);let Sn=Ae.map.cameraPosition;Sn!==void 0&&Sn.setValue(H,oe.setFromMatrixPosition(E.matrixWorld)),ke.logarithmicDepthBuffer&&Ae.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ae.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),Y!==E&&(Y=E,Ts=!0,Qs=!0)}if(Ht.needsLights&&(Gn.state.sunShadowMap.length>0&&Ae.setValue(H,"sunShadowMap",Gn.state.sunShadowMap,ee),Gn.state.directionalShadowMap.length>0&&Ae.setValue(H,"directionalShadowMap",Gn.state.directionalShadowMap,ee),Gn.state.spotShadowMap.length>0&&Ae.setValue(H,"spotShadowMap",Gn.state.spotShadowMap,ee),Gn.state.pointShadowMap.length>0&&Ae.setValue(H,"pointShadowMap",Gn.state.pointShadowMap,ee)),q.isSkinnedMesh){Ae.setOptional(H,q,"bindMatrix"),Ae.setOptional(H,q,"bindMatrixInverse");let Ke=q.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Ae.setValue(H,"boneTexture",Ke.boneTexture,ee))}q.isBatchedMesh&&(Ae.setOptional(H,q,"batchingTexture"),Ae.setValue(H,"batchingTexture",q._matricesTexture,ee),Ae.setOptional(H,q,"batchingIdTexture"),Ae.setValue(H,"batchingIdTexture",q._indirectTexture,ee),Ae.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&Ae.setValue(H,"batchingColorTexture",q._colorsTexture,ee));let vi=J.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&st.update(q,J,Nn),(Ts||Ht.receiveShadow!==q.receiveShadow)&&(Ht.receiveShadow=q.receiveShadow,Ae.setValue(H,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Rn.envMapIntensity.value=B.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=iS()),Ts){if(Ae.setValue(H,"toneMappingExposure",C.toneMappingExposure),Ht.needsLights&&Wg(Rn,Qs),Tt&&W.fog===!0&&xt.refreshFogUniforms(Rn,Tt),xt.refreshMaterialUniforms(Rn,W,At,Ft,_.state.transmissionRenderTarget[E.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Ke=S,Sn=0;for(let ns of _.state.lightProbeGridArray)ns.texture!==null&&(Ke.textures[Sn]=ns.texture,Ke.min[Sn]=ns.boundingBox.min,Ke.max[Sn]=ns.boundingBox.max,Ke.resolution[Sn]=ns.resolution,Sn++);for(let ns in Ke)Ke[ns].length=Sn;Rn.probesSH.value=Ke.textures,Rn.probesMin.value=Ke.min,Rn.probesMax.value=Ke.max,Rn.probesResolution.value=Ke.resolution}xa.upload(H,Wd(Ht),Rn,ee)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(xa.upload(H,Wd(Ht),Rn,ee),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ae.setValue(H,"center",q.center),Ae.setValue(H,"modelViewMatrix",q.modelViewMatrix),Ae.setValue(H,"normalMatrix",q.normalMatrix),Ae.setValue(H,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ke=W.uniformsGroups;for(let Sn=0,ns=Ke.length;Sn<ns;Sn++){let Yd=Ke[Sn];Xt.update(Yd,Nn),Xt.bind(Yd,Nn)}}return Nn}function Wg(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Xg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,B,J){let W=$t.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),$t.get(E.texture).__webglTexture=B,$t.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let J=$t.get(E);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,J=0){Z=E,z=B,G=J;let W=null,q=!1,Tt=!1;if(E){let St=$t.get(E);if(St.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(H.FRAMEBUFFER,St.__webglFramebuffer),$.copy(E.viewport),pt.copy(E.scissor),Nt=E.scissorTest,wt.viewport($),wt.scissor(pt),wt.setScissorTest(Nt),V=-1;return}else if(St.__webglFramebuffer===void 0)ee.setupRenderTarget(E);else if(St.__hasExternalTextures)ee.rebindTextures(E,$t.get(E.texture).__webglTexture,$t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ae=E.depthTexture;if(St.__boundDepthTexture!==ae){if(ae!==null&&$t.has(ae)&&(E.width!==ae.image.width||E.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(E)}}let Lt=E.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);let Gt=$t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[B])?W=Gt[B][J]:W=Gt[B],q=!0):E.samples>0&&ee.useMultisampledRTT(E)===!1?W=$t.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?W=Gt[J]:W=Gt,$.copy(E.viewport),pt.copy(E.scissor),Nt=E.scissorTest}else $.copy(qt).multiplyScalar(At).floor(),pt.copy(pe).multiplyScalar(At).floor(),Nt=_e;if(J!==0&&(W=N),wt.bindFramebuffer(H.FRAMEBUFFER,W)&&wt.drawBuffers(E,W),wt.viewport($),wt.scissor(pt),wt.setScissorTest(Nt),q){let St=$t.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,St.__webglTexture,J)}else if(Tt){let St=B;for(let Lt=0;Lt<E.textures.length;Lt++){let Gt=$t.get(E.textures[Lt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Lt,Gt.__webglTexture,J,St)}}else if(E!==null&&J!==0){let St=$t.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,St.__webglTexture,J)}V=-1};function qd(E){let B=$t.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=ke.textureFormatReadable(E.format),B.__typeReadable=ke.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,J,W,q,Tt,zt,St=0){if(!(E&&E.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){wt.bindFramebuffer(H.FRAMEBUFFER,Lt);try{let Gt=E.textures[St],ae=Gt.format,Me=Gt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+St);let kt=qd(Gt);if(kt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-W&&J>=0&&J<=E.height-q&&H.readPixels(B,J,W,q,dt.convert(ae),dt.convert(Me),Tt)}finally{let Gt=Z!==null?$t.get(Z).__webglFramebuffer:null;wt.bindFramebuffer(H.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(E,B,J,W,q,Tt,zt,St=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(B>=0&&B<=E.width-W&&J>=0&&J<=E.height-q){wt.bindFramebuffer(H.FRAMEBUFFER,Lt);let Gt=E.textures[St],ae=Gt.format,Me=Gt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+St);let kt=qd(Gt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Se),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),H.readPixels(B,J,W,q,dt.convert(ae),dt.convert(Me),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let hn=Z!==null?$t.get(Z).__webglFramebuffer:null;wt.bindFramebuffer(H.FRAMEBUFFER,hn);let Ge=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await h0(H,Ge,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Se),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Se),H.deleteSync(Ge),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,J=0){let W=Math.pow(2,-J),q=Math.floor(E.image.width*W),Tt=Math.floor(E.image.height*W),zt=B!==null?B.x:0,St=B!==null?B.y:0;ee.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,zt,St,q,Tt),wt.unbindTexture()},this.copyTextureToTexture=function(E,B,J=null,W=null,q=0,Tt=0){let zt,St,Lt,Gt,ae,Me,kt,Se,hn,Ge=E.isCompressedTexture?E.mipmaps[Tt]:E.image;if(J!==null)zt=J.max.x-J.min.x,St=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,Gt=J.min.x,ae=J.min.y,Me=J.isBox3?J.min.z:0;else{let Ae=Math.pow(2,-q);zt=Math.floor(Ge.width*Ae),St=Math.floor(Ge.height*Ae),E.isDataArrayTexture?Lt=Ge.depth:E.isData3DTexture?Lt=Math.floor(Ge.depth*Ae):Lt=1,Gt=0,ae=0,Me=0}W!==null?(kt=W.x,Se=W.y,hn=W.z):(kt=0,Se=0,hn=0);let He=dt.convert(B.format),Dn=dt.convert(B.type),Ht;B.isData3DTexture?(ee.setTexture3D(B,0),Ht=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ee.setTexture2DArray(B,0),Ht=H.TEXTURE_2D_ARRAY):(ee.setTexture2D(B,0),Ht=H.TEXTURE_2D),wt.activeTexture(H.TEXTURE0),wt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),wt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),wt.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Gn=wt.getParameter(H.UNPACK_ROW_LENGTH),De=wt.getParameter(H.UNPACK_IMAGE_HEIGHT),Ks=wt.getParameter(H.UNPACK_SKIP_PIXELS),Nn=wt.getParameter(H.UNPACK_SKIP_ROWS),_l=wt.getParameter(H.UNPACK_SKIP_IMAGES);wt.pixelStorei(H.UNPACK_ROW_LENGTH,Ge.width),wt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ge.height),wt.pixelStorei(H.UNPACK_SKIP_PIXELS,Gt),wt.pixelStorei(H.UNPACK_SKIP_ROWS,ae),wt.pixelStorei(H.UNPACK_SKIP_IMAGES,Me);let Ts=E.isDataArrayTexture||E.isData3DTexture,Qs=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Ae=$t.get(E),Rn=$t.get(B),vi=$t.get(Ae.__renderTarget),Ke=$t.get(Rn.__renderTarget);wt.bindFramebuffer(H.READ_FRAMEBUFFER,vi.__webglFramebuffer),wt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let Sn=0;Sn<Lt;Sn++)Ts&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$t.get(E).__webglTexture,q,Me+Sn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$t.get(B).__webglTexture,Tt,hn+Sn)),H.blitFramebuffer(Gt,ae,Gt+zt,ae+St,kt,Se,kt+zt,Se+St,H.DEPTH_BUFFER_BIT,H.NEAREST);wt.bindFramebuffer(H.READ_FRAMEBUFFER,null),wt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||$t.has(E)){let Ae=$t.get(E),Rn=$t.get(B);wt.bindFramebuffer(H.READ_FRAMEBUFFER,R),wt.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let vi=0;vi<Lt;vi++)Ts?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ae.__webglTexture,q,Me+vi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ae.__webglTexture,q),Qs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rn.__webglTexture,Tt,hn+vi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Rn.__webglTexture,Tt),q!==0?H.blitFramebuffer(Gt,ae,Gt+zt,ae+St,kt,Se,kt+zt,Se+St,H.COLOR_BUFFER_BIT,H.NEAREST):Qs?H.copyTexSubImage3D(Ht,Tt,kt,Se,hn+vi,Gt,ae,zt,St):H.copyTexSubImage2D(Ht,Tt,kt,Se,Gt,ae,zt,St);wt.bindFramebuffer(H.READ_FRAMEBUFFER,null),wt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Qs?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Ht,Tt,kt,Se,hn,zt,St,Lt,He,Dn,Ge.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Ht,Tt,kt,Se,hn,zt,St,Lt,He,Ge.data):H.texSubImage3D(Ht,Tt,kt,Se,hn,zt,St,Lt,He,Dn,Ge):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,kt,Se,zt,St,He,Dn,Ge.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,kt,Se,Ge.width,Ge.height,He,Ge.data):H.texSubImage2D(H.TEXTURE_2D,Tt,kt,Se,zt,St,He,Dn,Ge);wt.pixelStorei(H.UNPACK_ROW_LENGTH,Gn),wt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,De),wt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ks),wt.pixelStorei(H.UNPACK_SKIP_ROWS,Nn),wt.pixelStorei(H.UNPACK_SKIP_IMAGES,_l),Tt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Ht),wt.unbindTexture()},this.initRenderTarget=function(E){$t.get(E).__webglFramebuffer===void 0&&ee.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ee.setTextureCube(E,0):E.isData3DTexture?ee.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ee.setTexture2DArray(E,0):ee.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){z=0,G=0,Z=null,wt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};function tm(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new an;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let f=n[u],h=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(e){let u=0,f=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=j0(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let b=0;b<a[u].length;++b)d.push(a[u][b][h]);let m=j0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function j0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new On(a,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<e;m++){let b=u.getComponent(h,m);o.setComponent(h+f,m,b)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var Eh=class extends us{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Re;t.deleteAttribute("uv");let e=new ps({side:Pn}),i=new ps,s=new Ti(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Dt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new In(t,i,6),o=new Ve;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Dt(t,va(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Dt(t,va(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Dt(t,va(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Dt(t,va(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new Dt(t,va(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Dt(t,va(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function va(n){return new on({color:0,emissive:16777215,emissiveIntensity:n})}var Yi=7,re=()=>{Yi|=0,Yi=Yi+1831565813|0;let n=Math.imul(Yi^Yi>>>15,1|Yi);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},D=(n,t)=>n+re()*(t-n),vn=n=>n[Math.floor(re()*n.length)],qe=(n,t,e)=>Math.max(t,Math.min(e,n)),Ln=(n,t,e)=>{let i=qe((e-n)/(t-n),0,1);return i*i*(3-2*i)},wr=(n,t)=>Math.atan2(Math.sin(n-t),Math.cos(n-t)),kn=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),le=k;function ys(n,t,e,i){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new rr(s);return r.magFilter=r.minFilter=nn,r.generateMipmaps=!1,r.colorSpace=Wn,i&&(r.wrapS=r.wrapT=Qr,r.repeat.set(i[0],i[1])),r}var rS=(n,t,e,i,s,r)=>{n.fillStyle=i,n.fillRect(0,0,t,e);for(let a=0;a<r;a++)n.fillStyle=vn(s),n.fillRect(Math.floor(D(0,t)),Math.floor(D(0,e)),1,1)},Pt=(n,t={})=>new on({color:n,flatShading:!0,...t}),lt=(n,t,e,i)=>new Dt(new Re(n,t,e),i),Jt=new Ve,Pi=new Ut,Gs=new gn,Er=new le(0,1,0),ll=document.getElementById("game"),yn=new Sh({canvas:ll,antialias:!1});yn.shadowMap.enabled=!0;yn.shadowMap.type=zs;var Ne=new us;Ne.background=new Ut("#5f9440");var Tn=new Bs(-1,1,1,-1,.1,300),Nh=2,gr=22,Tr=Math.PI/4,Hm=Tr,Nf=yh.degToRad(50);{let n=new _a(yn);Ne.environment=n.fromScene(new Eh,.04).texture,Ne.environmentIntensity=.55,n.dispose()}var yr=new Oo(16777215,4473924,1.2);Ne.add(yr);var _i=new zo(16777215,2.4);_i.castShadow=!0;_i.shadow.mapSize.set(2048,2048);Object.assign(_i.shadow.camera,{left:-28,right:28,top:28,bottom:-28,near:1,far:110});_i.shadow.bias=-8e-4;Ne.add(_i,_i.target);var fd={wasteland:{bg:"#8d8a6a",sky:"#ddd6bc",gnd:"#4a4436",hemiI:1.2,sun:"#ffe2b8",sunI:2.1,sunDir:[-14,20,8],grass:"#8c8a5c",dirt:"#8f7a5c",rut:"#6a5640",ramp:"#ad9574",dust:"#a8957a",skid:"#3a2e22",grip:.9,powder:!0,trees:{dead:.5,pine:.3,round:.2},leaf:["#45553a","#3c4b33","#4f5a3c"],leaf2:["#6a6a3a","#5a5f36","#7a6a3a"],birchLeaf:["#7a7a42"],bush:["#6a6a40","#5a5a38","#7a6e44"],rock:"#8a8580",tuft:"#7a7a48",tufts:.7,flowers:0,water:"#5a6a58",sand:"#9a8a6a",wheat:["#a89a5a","#988a4a","#b0a060"],roof:"#5a4a42",wall:"#b8ad98",stone:"#7a7670",barn:"#5a3a30",fog:"#aaa58c"},normal:{bg:"#5f9440",sky:"#e4f3ff",gnd:"#4d6b30",hemiI:1.25,sun:"#fff0d2",sunI:2.4,sunDir:[-12,22,7],grass:"#6aa646",dirt:"#b48d5c",rut:"#94703f",ramp:"#dcbb86",dust:"#d8c49a",skid:"#4a3420",grip:1,powder:!1,trees:{pine:.45,round:.4,birch:.15},leaf:["#2f6b3a","#3a7d43","#285e33"],leaf2:["#3f8a3c","#4f9a40","#5aa04a"],birchLeaf:["#8fbf4a","#a6c95a"],bush:["#3f8a3c","#4c9a44"],rock:"#a3a3ae",tuft:"#4f8a35",tufts:1,flowers:1,water:"#4d8fb4",sand:"#cdbb8a",wheat:["#e3c25c","#d4ac44","#efd373","#c99b3a"],roof:"#b8683b",wall:"#eee2c6",stone:"#8d8e96",barn:"#9c3b2b"},snow:{bg:"#dfe8ef",sky:"#eef6ff",gnd:"#9fb3c4",hemiI:1.35,sun:"#ffffff",sunI:1.9,sunDir:[-12,22,7],grass:"#eef3f7",dirt:"#c9d3dc",rut:"#a4b1be",ramp:"#ffffff",dust:"#ffffff",skid:"#8d9cab",grip:.55,powder:!0,trees:{pine:.8,dead:.2},leaf:["#2c5a40","#335f47","#264f38"],leaf2:["#2c5a40"],birchLeaf:["#2c5a40"],bush:["#e4ebf0","#d5dee6"],rock:"#8e98a8",tuft:"#ffffff",tufts:0,flowers:0,water:"#bfe3f2",sand:"#dde6ec",wheat:["#d9d2bd","#e8e2d0","#cfc6ab"],roof:"#7a4a32",wall:"#e6dcc6",stone:"#8a909c",barn:"#8e3626",snowCap:!0,ice:!0,weather:"snow",fog:"#e9f0f5"},desert:{bg:"#e6c88f",sky:"#fff1d6",gnd:"#b08a50",hemiI:1.3,sun:"#fff0d0",sunI:2.8,sunDir:[-10,24,6],grass:"#e2c387",dirt:"#c99a5e",rut:"#a87a45",ramp:"#f0d9a8",dust:"#e8cf98",skid:"#9a7040",grip:.85,powder:!0,trees:{cactus:.7,dead:.3},leaf:["#5f8f4a"],leaf2:["#5f8f4a"],birchLeaf:["#5f8f4a"],cactus:["#5f8f4a","#6a9a52","#567f42"],bush:["#a88a52","#9a7a45"],rock:"#c98b5a",tuft:"#b59a5a",tufts:.5,flowers:0,water:"#3f9ab0",sand:"#f0dcae",wheat:["#c9a86a","#b8955a"],roof:"#c27a4a",wall:"#e2c49a",stone:"#c49a6c",barn:"#b5653d"},rain:{bg:"#53654f",sky:"#b8c4cc",gnd:"#3a4a34",hemiI:1,sun:"#c8d4e0",sunI:.95,sunDir:[-8,22,10],grass:"#557f40",dirt:"#77583a",rut:"#523b26",ramp:"#94775a",dust:"#6b5134",skid:"#2e2014",grip:.7,powder:!1,trees:{pine:.5,round:.5},leaf:["#25553a","#2d5f3f"],leaf2:["#2f6e30","#386f34"],birchLeaf:["#6f9a3a"],bush:["#2f6e30","#386f34"],rock:"#80848c",tuft:"#3f6e2c",tufts:1,flowers:.3,water:"#456f88",sand:"#8f8466",wheat:["#b89b48","#a88a3e"],roof:"#8a4e30",wall:"#d6ccb4",stone:"#74767e",barn:"#7e2f24",weather:"rain",fog:"#6a7a72",puddles:!0},sunset:{bg:"#c98a5a",sky:"#ffc9a0",gnd:"#4a3a40",hemiI:1.1,sun:"#ffa860",sunI:2.6,sunDir:[-26,11,12],grass:"#7f9a42",dirt:"#b8875a",rut:"#8e6440",ramp:"#e0b383",dust:"#e0b88a",skid:"#5a3a22",grip:1,powder:!1,trees:{round:.45,pine:.35,birch:.2},leaf:["#3d5e34","#46663a"],leaf2:["#d9822b","#c4532a","#e0a030","#b8452a"],birchLeaf:["#f0c040","#e8a830"],bush:["#b8692e","#8a7a35"],rock:"#a89a9a",tuft:"#8a8a3a",tufts:1,flowers:1,water:"#5a7fa0",sand:"#d8b88a",wheat:["#e8b850","#d89a40"],roof:"#a85a35",wall:"#f0dcc0",stone:"#8a8088",barn:"#a03a28"}},bs="wasteland";try{let n=localStorage.getItem("zombie-theme");fd[n]&&(bs=n)}catch{}var ct=fd[bs],he={x0:6,x1:13,z0:-3,z1:4},Je={x:-9,z:-6,r:3},Qt=115,An=n=>62+12*Math.sin(2*n)+7*Math.cos(3*n+.5)+3*Math.sin(5*n+1),La=[.35,1.35,2.3,3.05,-2.05,-1],Zf=1.8,Gm=n=>n>-7&&n<0?Zf*Math.pow((n+7)/7,1.4):n>=0&&n<1.6?Zf*(1-n/1.6):0,aS=(n,t)=>2.2*Math.sin(n*.045+1)*Math.cos(t*.04-.5)+.9*Math.sin(n*.11+t*.09)+.35*Math.sin(n*.27-t*.23)+.15*Math.sin(n*.6+t*.5);function Vs(n,t){let e=Math.atan2(t,n);return{th:e,w:Ln(4.8,2.8,Math.abs(Math.hypot(n,t)-An(e)))}}function $f(n,t){let e=Math.max(he.x0-n,0,n-he.x1),i=Math.max(he.z0-t,0,t-he.z1);return Ln(6,9.5,Math.hypot(n,t))*Ln(2.5,6,Math.hypot(e,i))*Ln(Je.r+.8,Je.r+3.5,Math.hypot(n-Je.x,t-Je.z))}var Da={rz:n=>34+22*Math.sin(n*.024+.4)+6*Math.sin(n*.061),rzp:n=>22*.024*Math.cos(n*.024+.4)+6*.061*Math.cos(n*.061)},Ms=(n,t)=>Math.abs(t-Da.rz(n))/Math.hypot(1,Da.rzp(n)),Vm=(n,t)=>1.6*(.3+.7*(1-Vs(n,t).w)),cl=-.75,em=An(cl)+28,ze=[-Math.cos(cl),-Math.sin(cl)],qs=[-ze[1],ze[0]],ws={x:Math.cos(cl)*em,z:Math.sin(cl)*em,GA:11,GW:7.6},ts={x:ws.x-ze[0]*5,z:ws.z-ze[1]*5},Ys=(n,t)=>{let e=n-ws.x,i=t-ws.z;return[e*ze[0]+i*ze[1],e*qs[0]+i*qs[1]]},ln=(n,t)=>[ws.x+ze[0]*n+qs[0]*t,ws.z+ze[1]*n+qs[1]*t];function hl(n,t){let e=n-ts.x,i=t-ts.z,s=e*ze[0]+i*ze[1],r=e*qs[0]+i*qs[1],a=Math.hypot(s/24,r/21);if(a>1.05)return 0;let[o,l]=Ys(n,t),c=Ln(8.6,6.4,Math.abs(l))*Ln(-10.5,-8,o);return(17+3*Math.sin(n*.3)*Math.cos(t*.27))*Ln(1,.6,a)*(1-c)}var hi={x:Math.cos(2)*(An(2)+30),z:Math.sin(2)*(An(2)+30),h:9,r:16},oS=(n,t)=>hi.h*Math.exp(-((n-hi.x)**2+(t-hi.z)**2)/(hi.r*hi.r)),Fa={x:Math.cos(3)*96,z:Math.sin(3)*96};function Wm(n,t){let{th:e,w:i}=Vs(n,t),s=An(e),r=aS(n,t)*(1-.7*i)+i*.09*(1+Math.sin(e*80));for(let l of La)r+=i*Gm(wr(e,l)*s);let a=Math.max(Math.abs(n),Math.abs(t));r+=Ln(88,128,a)*7*(.65+.35*Math.sin(n*.07)*Math.cos(t*.06)),r+=hl(n,t)+oS(n,t);let o=Ms(n,t);return o<6&&(r-=Vm(n,t)*Ln(5.2,2.4,o)),r*$f(n,t)}var Xm=[];function Zt(n,t){let e=Wm(n,t);for(let i of Xm){let s=n-i.x,r=t-i.z;s*s+r*r<(i.r+3.5)**2&&(e=i.h+(e-i.h)*Ln(i.r,i.r+3.5,Math.hypot(s,r)))}return e}var ui=[{type:"massif",x:ts.x,z:ts.z,size:25},{type:"hill",x:hi.x,z:hi.z,size:15},{type:"palms",x:Fa.x,z:Fa.z,size:13},{type:"house",x:0,z:0,size:4.5,rot:0},{type:"cabin",x:-15,z:9,size:3.5,rot:0},{type:"cabin",x:4,z:-16,size:3.5,rot:Math.PI/2},{type:"barn",x:19,z:13,size:5,rot:0},{type:"mbg",x:-26,z:-15,size:5,rot:.5},{type:"kopdes",x:23,z:-21,size:5,rot:-.7},{type:"field",x:9.5,z:.5,size:5},{type:"pond",x:Je.x,z:Je.z,size:4}];Yi=101;var qm=(n,t,e)=>Math.abs(Math.hypot(n,t)-An(Math.atan2(t,n)))>e+6;function Cr(n,t,e,i,s){for(let r=0,a=0;r<600&&a<s;r++){let o=D(-Math.PI,Math.PI),l=D(e,i),c=l*Math.cos(o),u=l*Math.sin(o);Math.max(Math.abs(c),Math.abs(u))>Qt-10||!qm(c,u,t)||ui.some(f=>Math.hypot(f.x-c,f.z-u)<f.size+t+6)||Ms(c,u)<t+5||(ui.push({type:n,x:c,z:u,size:t,rot:re()<.5?0:Math.PI/2}),a++)}}Cr("ruins",4.5,24,31,2);Cr("watch",2.5,24,31,2);Cr("tower",2.5,82,108,3);Cr("ruins",4.5,82,108,3);Cr("watch",2.5,82,108,3);Cr("barn",5,82,108,2);Cr("cabin",3.5,82,108,4);var vr=[];{let n=new le(-108,0,-78),t=new le(108,0,52),e=Math.floor(n.distanceTo(t)/24),i=Math.atan2(t.x-n.x,t.z-n.z);for(let s=0;s<=e;s++){let r=n.x+(t.x-n.x)*s/e,a=n.z+(t.z-n.z)*s/e;if(!qm(r,a,2)||ui.some(l=>Math.hypot(l.x-r,l.z-a)<l.size+5)||Math.hypot(r,a)<22||Ms(r,a)<6)continue;let o={type:"pylon",x:r,z:a,size:2,rot:i};ui.push(o),vr.push(o)}}for(let n of ui)["field","pond","massif","hill","palms"].includes(n.type)||Xm.push({x:n.x,z:n.z,r:n.size+.6,h:Wm(n.x,n.z)});var Ie=new ne;Ne.add(Ie);var Uh=null,vs=[],Ha=[],Qi=[],yi=[],Ar=[],Fh={},Ra=null,Ch=[],Oh=null,se={};function xi(n,t,e,i){Ie.add(n),yi.push({o:n,r:t,m:e,c:i,vx:0,vy:0,vz:0,w:new le,fly:!1,cd:0})}function ci(n,t,e,i,s){let r=new le().subVectors(t,n),a=r.length(),o=lt(e,a,e,i);return o.position.copy(n).addScaledVector(r,.5),o.quaternion.setFromUnitVectors(Er,r.normalize()),s.add(o),o}function $s(n){n.updateMatrixWorld(!0);let t=new Map;n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(let r of Object.keys(s.attributes))["position","normal","uv"].includes(r)||s.deleteAttribute(r);s.clearGroups(),s.applyMatrix4(i.matrixWorld),(t.get(i.material)||t.set(i.material,[]).get(i.material)).push(s),i.geometry.dispose()});let e=new ne;for(let[i,s]of t){let r=new Dt(tm(s,!1),i);r.castShadow=r.receiveShadow=!0,e.add(r),s.forEach(a=>a.dispose())}return Ie.add(e),e}var Ym=(n,t,e,i,s,r,a)=>{Math.abs(Math.sin(s))>.5&&([e,i]=[i,e]),Ha.push({x0:n-e,x1:n+e,z0:t-i,z1:t+i,h:r+a})};function lS(n,t){let e=Zt(n.x,n.z),i=new ne;i.position.set(n.x,e,n.z),i.rotation.y=n.rot||0;let{w:s,d:r}=t,a=t.wall,o=Pt("#2e2a28"),l=se.darkWood,c=[[-s/2,-r/2,s/2,-r/2],[s/2,-r/2,s/2,r/2],[s/2,r/2,-s/2,r/2],[-s/2,r/2,-s/2,-r/2]];for(let[h,d,m,b]of c)for(let g=0;g<4;g++){if(re()<.2)continue;let x=d===b,y=Math.abs(x?m-h:b-d)/4,M=D(.7,2.9),S=h+(m-h)*(g+.5)/4,T=d+(b-d)*(g+.5)/4,_=lt(x?y-.05:.3,M,x?.3:y-.05,re()<.3?o:a);_.position.set(S,M/2,T),i.add(_)}for(let h=0;h<3;h++){let d=lt(.18,.18,r*D(.6,1.1),l);d.position.set(D(-s/3,s/3),D(.3,1.6),D(-.4,.4)),d.rotation.set(D(-.5,.5),D(-.3,.3),D(-.6,.6)),i.add(d)}let u=lt(s*.7,.15,r*.6,se.roof||o);u.position.set(D(-.5,.5),.5,D(-.4,.4)),u.rotation.set(D(.2,.45),0,D(-.3,.3)),i.add(u);let f=lt(s,.06,r,o);f.position.y=.03,i.add(f),$s(i),Ym(n.x,n.z,s/2+.2,r/2+.2,n.rot||0,e,3);for(let h=0;h<6;h++){let d=D(0,6.28),m=D(s*.6,s*.9),b=n.x+Math.cos(d)*m,g=n.z+Math.sin(d)*m,x=D(.25,.5),y=lt(x,x*.7,x*1.2,re()<.5?o:a);y.position.set(b,Zt(b,g)+x*.3,g),y.rotation.y=D(0,6),xi(y,x*.8,.6,"#6a6460")}}function cS(n){return ys(64,32,t=>{n==="mbg"?(t.fillStyle="#f4f1e6",t.fillRect(0,0,64,32),t.fillStyle="#1f5fa8",t.fillRect(0,0,64,5),t.fillRect(0,27,64,5),t.fillStyle="#1f5fa8",t.beginPath(),t.arc(13,16,9,0,7),t.fill(),t.fillStyle="#f4f1e6",t.beginPath(),t.arc(13,15,6,0,Math.PI),t.fill(),t.fillStyle="#e0a020",t.fillRect(11,9,4,4),t.fillStyle="#1f2a44",t.font="bold 13px monospace",t.fillText("MBG",25,17),t.font="bold 6px monospace",t.fillText("DAPUR GIZI",25,25)):(t.fillStyle="#f4f1e6",t.fillRect(0,0,64,32),t.fillStyle="#c62828",t.fillRect(0,0,64,16),t.fillStyle="#ffffff",t.font="bold 11px monospace",t.fillText("KOPDES",6,12),t.fillStyle="#c62828",t.font="bold 6px monospace",t.fillText("MERAH PUTIH",8,25),t.fillStyle="#e0a020",t.fillRect(52,19,8,8),t.fillStyle="#c62828",t.fillRect(54,21,4,4)),t.fillStyle="rgba(60,40,30,.45)";for(let e=0;e<26;e++)t.fillRect(e*37%64,e*23%32,1+e%3,1);t.fillStyle="rgba(30,20,15,.6)",t.fillRect(44,0,3,9),t.fillRect(4,22,7,2)})}function nm(n,t){let e=Zt(n.x,n.z),i=new ne;i.position.set(n.x,e,n.z),i.rotation.y=n.rot;let s=Pt(t==="mbg"?"#dfe4ea":"#e8e0d4"),r=Pt(t==="mbg"?"#1f5fa8":"#c62828"),a=Pt("#2e2a28"),o=8,l=5.5;for(let h=0;h<6;h++){let d=[3.2,2.4,1.2,3,.8,2.6][h],m=-o/2+(h+.5)*o/6;Bt(i,lt(o/6-.05,d,.35,h===2?a:s),m,d/2,l/2),d>2&&Bt(i,lt(o/6-.05,.3,.4,r),m,Math.min(d,2.4)-.2,l/2+.02)}for(let h of[-1,1])for(let d=0;d<3;d++){let m=D(.8,3),b=-l/2+(d+.5)*l/3;Bt(i,lt(.35,m,l/3-.05,re()<.3?a:s),h*o/2,m/2,b)}for(let h=0;h<4;h++){let d=D(.5,1.8),m=-o/2+(h+.5)*o/4;h!==1&&Bt(i,lt(o/4-.05,d,.35,s),m,d/2,-l/2)}Bt(i,lt(o*.8,.2,l*.7,Pt("#7a7f86")),.4,.7,0,.35,0,.15),Bt(i,lt(o,.06,l,a),0,.03,0);let c=new on({map:cS(t)}),u=Pt("#3a3c40"),f=Pt("#5a5f66");for(let[h,d,m,b]of[[-o/2-1.2,l/2+1.6,0,t==="mbg"?.08:-.12],[o/2+1.6,l/2-1.2,Math.PI/2,t==="mbg"?-.1:.06]]){let g=new ne;g.position.set(h,0,d),g.rotation.set(0,m,b),i.add(g);for(let x of[-1.5,1.5])Bt(g,lt(.14,3.8,.14,f),x,1.9,0);Bt(g,new Dt(new Re(3.8,1.9,.1),[u,u,u,u,c,c]),0,3.2,.1)}i.traverse(h=>{h.isMesh&&(h.castShadow=h.receiveShadow=!0)}),Ie.add(i),Ym(n.x,n.z,o/2+.3,l/2+.3,Math.abs(Math.sin(n.rot))>.5?Math.PI/2:0,e,3.2);for(let h=0;h<8;h++){let d=D(0,6.28),m=D(5,7),b=n.x+Math.cos(d)*m,g=n.z+Math.sin(d)*m,x=D(.25,.55),y=lt(x,x*.7,x*1.2,re()<.5?s:a);y.position.set(b,Zt(b,g)+x*.3,g),y.rotation.y=D(0,6),xi(y,x*.8,.6,"#8a8682")}}function hS(n){let t=Zt(n.x,n.z),e=new ne;e.position.set(n.x,t,n.z);let i=Math.max(5,n.size*1.5),s=Math.max(4,n.size*1.2),r=.55,a=[[-i/2,-s/2,i/2,-s/2],[i/2,-s/2,i/2,s/2],[i/2,s/2,-i/2,s/2],[-i/2,s/2,-i/2,-s/2]];for(let[o,l,c,u]of a)for(let f=0;f<3;f++){if(re()<.25)continue;let h=D(.6,3.4),d=o+(c-o)*(f+.5)/3,m=l+(u-l)*(f+.5)/3,b=l===u,g=b?Math.abs(c-o)/3-.1:r,x=b?r:Math.abs(u-l)/3-.1,y=lt(g,h+1,x,se.ruin);if(y.position.set(d,(h-1)/2,m),e.add(y),re()<.5){let M=lt(g*.5,.35,x,se.ruin);M.position.set(d+(b?g*.25:0),h+.17,m+(b?0:x*.25)),e.add(M)}if(ct.snowCap){let M=lt(g+.05,.1,x+.05,se.snow);M.position.set(d,h+.05,m),e.add(M)}Ha.push({x0:n.x+d-g/2,x1:n.x+d+g/2,z0:n.z+m-x/2,z1:n.z+m+x/2,h:t+h})}$s(e);for(let o=0;o<9;o++){let l=D(0,6.28),c=D(3,5.5),u=n.x+Math.cos(l)*c,f=n.z+Math.sin(l)*c,h=D(.25,.5),d=lt(h,h*.7,h*1.2,se.ruin);d.position.set(u,Zt(u,f)+h*.3,f),d.rotation.y=D(0,6),xi(d,h*.8,.6,ct.stone)}}function uS(n){let t=Zt(n.x,n.z),e=new ne;e.position.set(n.x,t,n.z),e.rotation.y=n.rot+.4;let i=6.2,s=1.15;for(let[o,l]of[[1,1],[1,-1],[-1,1],[-1,-1]])ci(new le(o*s*1.1,-.5,l*s*1.1),new le(o*s*.9,i+1.2,l*s*.9),.24,se.wood,e);for(let o of[[.3,3.1],[3.1,i]])for(let[l,c]of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]])ci(new le(l[0]*s,o[0],l[1]*s),new le(c[0]*s,o[1],c[1]*s),.1,se.darkWood,e),ci(new le(c[0]*s,o[0],c[1]*s),new le(l[0]*s,o[1],l[1]*s),.1,se.darkWood,e);let r=lt(3.2,.22,3.2,se.wood);r.position.y=i,e.add(r);for(let[o,l]of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]])ci(new le(o[0]*1.5,i+.9,o[1]*1.5),new le(l[0]*1.5,i+.9,l[1]*1.5),.08,se.wood,e);let a=new Dt(new fn(2.5,1.7,4),se.roof);if(a.position.y=i+2.1,a.rotation.y=Math.PI/4,e.add(a),ct.snowCap){let o=new Dt(new fn(1.6,1,4),se.snow);o.position.y=i+2.55,o.rotation.y=Math.PI/4,e.add(o)}for(let o=0;o<10;o++)ci(new le(1.35,o*.62,-.3),new le(1.35,o*.62,.3),.07,se.wood,e);$s(e),Qi.push({x:n.x,z:n.z,r:1.7,h:t+9})}function fS(n){let t=Zt(n.x,n.z),e=new ne;e.position.set(n.x,t,n.z);let i=new Dt(new wn(1.75,2,10,10),se.ruin);i.position.y=4,e.add(i);let s=new Dt(new wn(2,1.8,.5,10),se.ruin);s.position.y=9.1,e.add(s);for(let a=0;a<10;a++){let o=a/10*Math.PI*2,l=lt(.55,.6,.4,se.ruin);l.position.set(Math.cos(o)*1.8,9.65,Math.sin(o)*1.8),l.rotation.y=-o,e.add(l)}if(ct.snowCap){let a=new Dt(new wn(1.7,1.7,.12,10),se.snow);a.position.y=9.4,e.add(a)}let r=lt(.95,1.7,.3,se.darkWood);r.position.set(0,.85,1.95),e.add(r);for(let[a,o]of[[.5,3.5],[2.6,5.4],[4.4,7.3],[1.4,7.6]]){let l=lt(.2,.7,.3,se.dark);l.position.set(Math.sin(a)*1.82,o,Math.cos(a)*1.82),l.rotation.y=a,e.add(l)}$s(e),Qi.push({x:n.x,z:n.z,r:2.05,h:t+11})}function dS(n){let t=Zt(n.x,n.z),e=new ne;e.position.set(n.x,t,n.z),e.rotation.y=n.rot;let i=11,s=(l,c,u)=>{let f=1.3+-.9500000000000001*l;return new le(c*f,-.4+(i+.4)*l,u*f)},r=[[1,1],[1,-1],[-1,-1],[-1,1]];for(let[l,c]of r)ci(s(0,l,c),s(1,l,c),.16,se.steel,e);let a=[.04,.24,.45,.66,.86,1];for(let l=0;l<a.length-1;l++)for(let c=0;c<4;c++){let[u,f]=r[c],[h,d]=r[(c+1)%4];ci(s(a[l],u,f),s(a[l],h,d),.08,se.steel,e),ci(s(a[l],u,f),s(a[l+1],h,d),.06,se.steel,e)}ci(new le(-3.4,i,0),new le(3.4,i,0),.16,se.steel,e),ci(new le(-2.4,i+1.6,0),new le(2.4,i+1.6,0),.14,se.steel,e);for(let l of[1,-1])ci(new le(l*.35,i-.9,0),new le(l*3.4,i,0),.08,se.steel,e),ci(new le(l*.35,i+.6,0),new le(l*2.4,i+1.6,0),.08,se.steel,e),ci(new le(l*.35,i,0),new le(0,i+2.4,0),.1,se.steel,e);let o=[[-3.2,i],[3.2,i],[-2.2,i+1.6],[2.2,i+1.6]];for(let[l,c]of o){let u=new Dt(new wn(.09,.09,.6,6),se.insul);u.position.set(l,c-.35,0),e.add(u)}e.updateMatrixWorld(!0),n.tips=o.map(([l,c])=>new le(l,c-.65,0).applyMatrix4(e.matrixWorld)),$s(e),Qi.push({x:n.x,z:n.z,r:1.6,h:t+14})}function pS(){let n=new aa({color:ct.snowCap?"#3a3f46":"#2b2d31"});for(let t=0;t<vr.length-1;t++)for(let e=0;e<4;e++){let i=vr[t].tips[e],s=vr[t+1].tips[e],r=[],a=i.distanceTo(s)*.06;for(let o=0;o<=16;o++){let l=o/16;r.push(new le().lerpVectors(i,s,l).add(new le(0,-4*a*l*(1-l),0)))}Ie.add(new yo(new an().setFromPoints(r),n))}}function mS(){let n=(s,r,a,o=6)=>new wn(s,r,a,o),t=(s,r,a=7)=>new fn(s,r,a),e=s=>new ca(s,0),i={pine:{r:.55,parts:[{g:n(.16,.22,.9),p:[0,.45,0],c:"trunk"},{g:t(1.3,1.5),p:[0,1.35,0],c:"leaf"},{g:t(1,1.3),p:[0,2.2,0],c:"leaf"},{g:t(.65,1.1),p:[0,3.05,0],c:"leaf"}]},round:{r:.5,parts:[{g:n(.18,.26,1.5),p:[0,.75,0],c:"trunk"},{g:e(1.25),p:[0,2.3,0],c:"leaf2"},{g:e(.85),p:[.45,3,.2],c:"leaf2"},{g:e(.75),p:[-.5,2.7,-.3],c:"leaf2"}]},birch:{r:.35,parts:[{g:n(.12,.15,2.6),p:[0,1.3,0],c:"birch"},{g:e(.95),p:[0,2.8,0],c:"birchLeaf"},{g:e(.6),p:[.3,3.5,.1],c:"birchLeaf"}]},dead:{r:.3,parts:[{g:n(.1,.2,2.4),p:[0,1.2,0],c:"deadwood"},{g:n(.05,.08,1),p:[.35,1.9,0],r:[0,0,-.8],c:"deadwood"},{g:n(.04,.07,.8),p:[-.3,2.1,.1],r:[.2,0,.9],c:"deadwood"},{g:n(.04,.06,.7),p:[.1,2.5,-.25],r:[-.7,0,0],c:"deadwood"}]},palm:{r:.3,parts:[{g:n(.17,.22,1.6,6),p:[0,.8,0],c:"palmTrunk"},{g:n(.15,.17,1.6,6),p:[.08,2.35,0],r:[0,0,-.1],c:"palmTrunk"},{g:n(.13,.15,1.4,6),p:[.25,3.8,0],r:[0,0,-.18],c:"palmTrunk"},...[0,1,2,3,4,5,6].map(s=>({g:new Re(.34,.05,1.9).translate(0,0,.95),p:[.38,4.55,0],r:[.45,s*.9,0,"YXZ"],c:"palmLeaf"})),{g:e(.28),p:[.38,4.25,.15],c:"palmFruit"}]},cactus:{r:.4,parts:[{g:n(.28,.32,2.6,8),p:[0,1.3,0],c:"cactus"},{g:n(.3,.3,.12,8),p:[0,2.62,0],c:"cactusTop"},{g:lt(.55,.24,.24).geometry,p:[.4,1.2,0],c:"cactus"},{g:n(.17,.17,.9,8),p:[.62,1.6,0],c:"cactus"},{g:lt(.45,.2,.2).geometry,p:[-.35,1.7,0],c:"cactus"},{g:n(.14,.14,.6,8),p:[-.52,2,0],c:"cactus"}]}};return ct.snowCap&&(i.pine.parts.push({g:t(1.05,.55),p:[0,1.85,0],c:"snow"},{g:t(.78,.5),p:[0,2.62,0],c:"snow"},{g:t(.45,.45),p:[0,3.4,0],c:"snow"}),i.dead.parts.push({g:lt(.22,.06,.22).geometry,p:[0,2.42,0],c:"snow"})),i}var gS=n=>({trunk:"#5b3b24",birch:"#e8e4da",deadwood:"#6b5440",snow:"#f4f8fb",cactusTop:"#e6d86a",palmTrunk:"#7a6a4a",palmFruit:"#c0501e"})[n]||(n==="palmLeaf"?vn(ct.snowCap?["#4a6a4a","#55705a"]:bs==="wasteland"?["#6a7a3a","#5e6e34","#7a8040"]:["#3f7a2a","#4c8a30","#5a9636"]):null)||vn({leaf:ct.leaf,leaf2:ct.leaf2,birchLeaf:ct.birchLeaf,cactus:ct.cactus||ct.leaf}[n]),Zm=n=>new xe().compose(new le(...n.p),new gn().setFromEuler(new ii(...n.r||[0,0,0])),new le(1,1,1));function xS(n){let t=new ne;return Fh[n.type].kind.parts.forEach((e,i)=>{let s=new Dt(e.g,Pt(n.cols[i]));s.applyMatrix4(Zm(e)),s.castShadow=!0,t.add(s)}),t.position.set(n.x,n.y,n.z),t.rotation.y=n.rot,t.scale.setScalar(n.s),Ie.add(t),t}var Ni=new xe().makeScale(0,0,0);function _S(n){for(let t of Fh[n.type].meshes)t.setMatrixAt(n.idx,Ni),t.instanceMatrix.needsUpdate=!0}function yS(){let n=new Set,t=new Set;Ie.traverse(e=>{e.geometry&&n.add(e.geometry),e.material&&[].concat(e.material).forEach(i=>t.add(i))}),n.forEach(e=>e.dispose()),t.forEach(e=>{e.map?.dispose(),e.dispose()}),Ie.clear()}function dd(n){bs=n,ct=fd[n],yS(),vs=[],Ha=[],Qi=[],yi=[],Ar=[],Fh={},Ch=[],Oh=null,Yi=7,yr.color.set(ct.sky),yr.groundColor.set(ct.gnd),yr.intensity=ct.hemiI,_i.color.set(ct.sun),_i.intensity=ct.sunI,Ne.background.set(ct.bg),Ne.fog=ct.fog?new fo(ct.fog,72,128):null;let t=ys(16,16,_=>{_.fillStyle=ct.stone,_.fillRect(0,0,16,16),_.fillStyle="rgba(0,0,0,.18)";for(let p=0;p<16;p+=4){_.fillRect(0,p,16,1);for(let v=p/4%2?0:4;v<16;v+=8)_.fillRect(v,p,1,4)}_.fillStyle="rgba(255,255,255,.08)";for(let p=0;p<20;p++)_.fillRect(D(0,16)|0,D(0,16)|0,2,1)},[3,3]),e=ys(32,32,_=>{_.fillStyle=ct.wall,_.fillRect(0,0,32,32),_.fillStyle="rgba(0,0,0,.05)";for(let p=0;p<40;p++)_.fillRect(D(0,32)|0,D(0,32)|0,1,1);_.fillStyle="#5a3822",_.fillRect(0,0,32,3),_.fillRect(0,29,32,3),_.fillRect(0,0,3,32),_.fillRect(29,0,3,32),_.fillRect(0,14,32,3);for(let p=0;p<12;p++)_.fillRect(3+p,15-p,2,2),_.fillRect(27-p,15-p,2,2)},[2,1]),i=ys(16,16,_=>{_.fillStyle=ct.roof,_.fillRect(0,0,16,16),_.fillStyle="rgba(0,0,0,.25)";for(let p=3;p<16;p+=4)_.fillRect(0,p,16,1);for(let p=0;p<16;p+=4)for(let v=p/4%2?2:6;v<16;v+=8)_.fillRect(v,p,1,3)},[6,4]),s=ys(16,16,_=>{_.fillStyle=ct.barn,_.fillRect(0,0,16,16),_.fillStyle="rgba(0,0,0,.2)";for(let p=0;p<16;p+=3)_.fillRect(p,0,1,16)},[4,2]);se={wood:Pt("#5a3822"),darkWood:Pt("#3f2717"),stone:new on({map:t}),stoneL:Pt("#9a9aa2"),ruin:new on({map:t}),roof:new on({map:i}),wall:new on({map:e}),gable:Pt(ct.wall,{side:dn}),barn:new on({map:s}),barnGable:Pt(ct.barn,{side:dn}),barnRoof:Pt("#4f4642"),snow:Pt("#f4f8fb"),glass:Pt("#a9d0e0"),trim:Pt("#f2ede2"),dark:Pt("#2a2422"),steel:Pt(ct.snowCap?"#7d8691":"#8a929c"),insul:Pt("#5c7a8c")};let r=250,a=330,o=ys(16,16,(_,p,v)=>rS(_,p,v,"#f2f2f2",["#e6e6e6","#ffffff","#dddddd","#ececec"],70),[r/2,r/2]),l=new mi(r,r,a,a);l.rotateX(-Math.PI/2);{let _=l.attributes.position,p=new Float32Array(_.count*3),v=new Ut(ct.rock).multiplyScalar(.85),I=new Ut(ct.sand),C=new Ut(ct.grass),L=new Ut(ct.dirt),F=new Ut(ct.rut),N=new Ut(ct.ramp),R=new Ut;for(let O=0;O<_.count;O++){let z=_.getX(O),G=_.getZ(O),Z=Zt(z,G);_.setY(O,Z);let{th:V,w:Y}=Vs(z,G),$=$f(z,G);R.copy(C).multiplyScalar(qe(.92+.035*Z,.82,1.05));let pt=Math.abs(Math.abs(Math.hypot(z,G)-An(V))-1.1)<.28?1:0;R.lerp(pt?F:L,Y*$);let Nt=0;for(let bt of La)Nt=Math.max(Nt,Gm(wr(V,bt)*An(V))/Zf);Nt>.02&&R.lerp(N,Y*$*(.35+.5*Nt));let K=hl(z,G);K>.3&&R.lerp(v,Ln(.3,3.5,K)*(1-.55*Ln(14,18,K)));let mt=Ms(z,G);mt<6&&R.lerp(I,Ln(6,3.6,mt)),p.set([R.r,R.g,R.b],O*3)}l.setAttribute("color",new On(p,3)),l.computeVertexNormals()}let c=new Dt(l,new on({map:o,vertexColors:!0}));c.receiveShadow=!0,Ie.add(c);for(let _ of ui){if(vs.push({x:_.x,z:_.z,r:_.size}),_.type==="massif"||_.type==="hill"||_.type==="palms"){vs.pop(),vs.push({x:_.x,z:_.z,r:_.type==="massif"||_.type==="palms"?_.size:4});continue}if(_.type==="house"||_.type==="cabin"||_.type==="barn"?lS(_,_.type==="barn"?{w:7,d:5,wall:se.barn}:_.type==="house"?{w:5,d:4,wall:se.wall}:{w:4,d:3.4,wall:se.wall}):_.type==="mbg"?nm(_,"mbg"):_.type==="kopdes"?nm(_,"kopdes"):_.type==="ruins"?hS(_):_.type==="watch"?uS(_):_.type==="tower"?fS(_):_.type==="pylon"&&dS(_),_.type==="barn"){for(let p=0;p<3;p++){let v=_.x+D(-3.5,3.5),I=_.z+4.2+D(0,1.5),C=new Dt(new wn(.55,.55,1.1,10),Pt(ct.snowCap?"#d8cfae":"#e0c060"));C.rotation.set(0,D(0,6),Math.PI/2),C.position.set(v,Zt(v,I)+.55,I),xi(C,.6,.6,"#e0c060")}for(let p=0;p<2;p++){let v=_.x-4.6,I=_.z+D(-2,2),C=lt(.7,.7,.7,se.wood);C.position.set(v,Zt(v,I)+.35,I),xi(C,.45,.5,"#8a5a32")}}if(_.type==="house"||_.type==="cabin")for(let p=0;p<2;p++){let v=_.x-2.2-p*.65,I=_.z+2.5,C=new Dt(new wn(.3,.3,.75,10),Pt("#8a5a32"));C.position.set(v,Zt(v,I)+.375,I),xi(C,.36,.8,"#8a5a32")}}vr.length>1&&pS();{let p=[],v=new In(new Re(.05,.8,.05).translate(0,.4,0),new on,2400);for(let L=0;L<2400;L++){let F={x:D(he.x0+.3,he.x1-.3),z:D(he.z0+.3,he.z1-.3),s:D(.7,1.25),f:0,dx:0,dz:0};p.push(F),v.setColorAt(L,Pi.set(vn(ct.wheat))),Jt.position.set(F.x,0,F.z),Jt.rotation.set(0,0,0),Jt.scale.set(1,F.s,1),Jt.updateMatrix(),v.setMatrixAt(L,Jt.matrix)}Jt.scale.set(1,1,1),v.castShadow=v.receiveShadow=!0,Ie.add(v),Ra={mesh:v,base:p};let I=new Dt(new mi(he.x1-he.x0,he.z1-he.z0),Pt(ct.snowCap?"#cfd6dc":"#7b5a35"));I.rotation.x=-Math.PI/2,I.position.set((he.x0+he.x1)/2,.01,(he.z0+he.z1)/2),I.receiveShadow=!0,Ie.add(I);let C=(L,F,N,R)=>{let O=Math.hypot(N-L,R-F),z=Math.round(O/1.2),G=Math.atan2(R-F,N-L);for(let Z=0;Z<=z;Z++){let V=lt(.12,.8,.12,se.wood);V.position.set(L+(N-L)*Z/z,.4,F+(R-F)*Z/z),xi(V,.3,.35,"#8a5a32")}for(let Z=0;Z<z;Z++)for(let V of[.35,.65]){let Y=lt(O/z,.07,.06,se.wood);Y.position.set(L+(N-L)*(Z+.5)/z,V,F+(R-F)*(Z+.5)/z),Y.rotation.y=-G,xi(Y,.45,.25,"#8a5a32")}};C(he.x0-.2,he.z0-.2,he.x1+.2,he.z0-.2),C(he.x1+.2,he.z0-.2,he.x1+.2,he.z1+.2),C(he.x0-.2,he.z1+.2,he.x1+.2,he.z1+.2),C(he.x0-.2,he.z0-.2,he.x0-.2,he.z1+.2)}{let _=[],p=[],v=[],C=0;for(let R=-Qt-12;R<=Qt+12;R+=1.2,C++){let O=Da.rz(R),z=1/Math.hypot(1,Da.rzp(R)),G=-Da.rzp(R)*z,Z=z,V=Zt(R,O)+Vm(R,O)*.45;if(_.push(R-G*3.3,V,O-Z*3.3,R+G*3.3,V,O+Z*3.3),v.push(R/6,0,R/6,1),C){let Y=(C-1)*2;p.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}}let L=new an;L.setAttribute("position",new Ee(_,3)),L.setAttribute("uv",new Ee(v,2)),L.setIndex(p),L.computeVertexNormals();let F=ys(16,16,R=>{R.fillStyle="#ffffff",R.fillRect(0,0,16,16),R.fillStyle="rgba(255,255,255,.0)",R.fillStyle="#d8e8ee";for(let O=0;O<9;O++)R.fillRect(O*7%16,O*5%16,3+O%3,1)},[1,1]);Uh=new on({color:ct.ice?"#cfe6f0":ct.water,map:F,transparent:!0,opacity:ct.ice?.95:.86});let N=new Dt(L,Uh);N.receiveShadow=!0,Ie.add(N)}{let _=new Dt(new Ds(Je.r+.45,18),Pt(ct.sand));_.rotation.x=-Math.PI/2,_.position.set(Je.x,.015,Je.z),Ie.add(_);let p=new Dt(new Ds(Je.r,18),Pt(ct.water));p.rotation.x=-Math.PI/2,p.position.set(Je.x,.03,Je.z),p.receiveShadow=!0,Ie.add(p)}if(ct.puddles)for(let _=0;_<60&&Ch.length<22;_++){let p=D(-Math.PI,Math.PI);if(La.some(R=>Math.abs(wr(p,R))<.2))continue;let v=An(p)+D(-1.6,1.6),I=v*Math.cos(p),C=v*Math.sin(p),L=D(1,1.9),F=-9;for(let[R,O]of[[0,0],[L,0],[-L,0],[0,L],[0,-L]])F=Math.max(F,Zt(I+R,C+O));let N=new Dt(new Ds(L,12),Pt("#56707d"));N.rotation.x=-Math.PI/2,N.position.set(I,F+.03,C),N.receiveShadow=!0,Ie.add(N),Ch.push({x:I,z:C,r:L})}for(let _ of La){let p=_-.06,v=An(p);for(let I of[-1,1]){let C=v+I*4.6,L=C*Math.cos(p),F=C*Math.sin(p),N=Zt(L,F),R=new ne;R.position.set(L,N+.7,F),R.add(lt(.12,1.4,.12,Pt("#f2f2ee")));let O=lt(.04,.35,.5,Pt("#e0412f"));O.position.set(0,.55,.25),R.add(O),xi(R,.35,.3,"#f2f2ee")}}let u=(_,p,v)=>Vs(_,p).w>.02||$f(_,p)<.98||Math.max(Math.abs(_),Math.abs(p))>Qt||Ms(_,p)<4+v||vs.some(I=>Math.hypot(_-I.x,p-I.z)<I.r+v),f=mS(),h=[...new Set([...Object.keys(ct.trees),"palm","pine"])],d=()=>{let _=re();for(let p of h)if(_-=ct.trees[p],_<=0)return p;return h[0]},m=[];for(let _=0;_<9e3&&m.length<820;_++){let p=D(-Qt,Qt),v=D(-Qt,Qt);if(u(p,v,1.8)||Math.sin(p*.05+2)*Math.cos(v*.045)<-.35&&re()<.7)continue;let I=d(),C=D(.8,1.45);m.push({type:I,x:p,z:v,s:C,rot:D(0,6.28)}),vs.push({x:p,z:v,r:f[I].r*C+.6})}for(let _=-3;_<=3;_++)for(let p=-3;p<=3;p++){let v=Fa.x+_*3.8+p%2*1.9+D(-.3,.3),I=Fa.z+p*3.4+D(-.3,.3);Vs(v,I).w>.02||Ms(v,I)<5||Math.max(Math.abs(v),Math.abs(I))>Qt-2||m.push({type:"palm",x:v,z:I,s:D(.9,1.2),rot:D(0,6.28)})}for(let _=0;_<14;_++){let p=D(0,6.28),v=D(5,15),I=hi.x+Math.cos(p)*v,C=hi.z+Math.sin(p)*v;(!u(I,C,.5)||Math.hypot(I-hi.x,C-hi.z)>4.5)&&m.push({type:_%3?"palm":"pine",x:I,z:C,s:D(.9,1.25),rot:D(0,6.28)})}for(let _=0,p=0;_<300&&p<26;_++){let v=ts.x+D(-22,22),I=ts.z+D(-22,22);hl(v,I)>12&&(m.push({type:re()<.7?"pine":"palm",x:v,z:I,s:D(.9,1.4),rot:D(0,6.28)}),p++)}for(let _ of h){let p=m.filter(F=>F.type===_),v=f[_],I=v.parts.map(F=>{let N=new In(F.g,new on({flatShading:!0}),Math.max(1,p.length));return N.castShadow=N.receiveShadow=!0,N.count=p.length,Ie.add(N),N});Fh[_]={kind:v,meshes:I};let C=new xe,L=v.parts.map(Zm);p.forEach((F,N)=>{let R=Zt(F.x,F.z)-.1;C.compose(new le(F.x,R,F.z),new gn().setFromAxisAngle(Er,F.rot),new le(F.s,F.s,F.s));let O=v.parts.map(z=>gS(z.c));v.parts.forEach((z,G)=>{I[G].setMatrixAt(N,new xe().multiplyMatrices(C,L[G])),I[G].setColorAt(N,Pi.set(O[G]))}),Ar.push({type:_,idx:N,x:F.x,y:R,z:F.z,s:F.s,rot:F.rot,r:v.r*F.s,cols:O,st:0,ang:0,av:0,axis:new le,g:null,q0:null})})}let b=new ca(.55,0),g=new wo(.35,0),x=ct.bush.map(_=>Pt(_)),y=Pt(ct.rock),M=se.snow;for(let _=0;_<700&&yi.length<600;_++){let p=D(-Qt,Qt),v=D(-Qt,Qt);if(u(p,v,.6))continue;let I=re()<(ct.trees.cactus?.65:.5),C=I?D(.6,ct.trees.cactus?2:1.4):D(.7,1.4),L=new Dt(I?g:b,I?y:vn(x));if(L.scale.set(C,C*(I?.6:.8),C),L.position.set(p,Zt(p,v)+(I?.08:.3*C),v),L.rotation.y=D(0,6),I&&ct.snowCap){let F=new Dt(g,M);F.scale.set(.85,.35,.85),F.position.y=.22,L.add(F)}xi(L,(I?.3:.45)*C,I?.9*C:.4*C,I?ct.rock:ct.bush[0])}let S=Math.round(6e3*ct.tufts);if(S){let _=new In(new fn(.06,.28,3),Pt(ct.tuft),S);for(let p=0;p<S;p++){let v,I;do v=D(-Qt,Qt),I=D(-Qt,Qt);while(Vs(v,I).w>.3||v>he.x0&&v<he.x1&&I>he.z0&&I<he.z1||Math.hypot(v-Je.x,I-Je.z)<Je.r+.5);Jt.position.set(v,Zt(v,I)+.1,I),Jt.rotation.set(D(-.3,.3),0,D(-.3,.3)),Jt.updateMatrix(),_.setMatrixAt(p,Jt.matrix)}Ie.add(_)}let T=Math.round(1600*ct.flowers);if(T){let _=new In(new Re(.1,.1,.1),new on,T);for(let p=0;p<T;p++){let v,I;do v=D(-Qt,Qt),I=D(-Qt,Qt);while(Vs(v,I).w>.3);Jt.position.set(v,Zt(v,I)+.1,I),Jt.rotation.set(0,0,0),Jt.updateMatrix(),_.setMatrixAt(p,Jt.matrix),_.setColorAt(p,Pi.set(vn(["#f4f1e8","#f2a5c0","#f7d64a","#c9a7f0"])))}Ie.add(_)}if(ct.weather){let _=ct.weather==="rain",p=_?1500:1700,v=_?new Re(.03,.9,.03):new Re(.1,.1,.1),I=new In(v,new Xe({color:_?"#c9d8e6":"#ffffff",transparent:_,opacity:_?.7:1}),p);I.frustumCulled=!1,Ie.add(I);let C=Array.from({length:p},()=>({x:D(-36,36),y:D(0,24),z:D(-36,36),ph:D(0,6.28)}));Oh={mesh:I,d:C,rain:_}}Ie.traverse(_=>{_.isMesh&&_!==c&&!_.isInstancedMesh&&(_.castShadow=!0,_.receiveShadow=!0)}),vS()}var pd=document.getElementById("mini"),$e=pd.getContext("2d"),Yh=document.createElement("canvas"),Xs=150;pd.width=Yh.width=Xs*2;pd.height=Yh.height=Xs*2;var jn=(n,t)=>[(n/(Qt+12)*.5+.5)*Xs*2,(t/(Qt+12)*.5+.5)*Xs*2];function vS(){let n=Yh.getContext("2d"),t=Xs*2;n.clearRect(0,0,t,t),n.fillStyle=ct.grass,n.beginPath(),n.arc(t/2,t/2,t/2,0,7),n.fill(),n.strokeStyle=ct.dirt,n.lineWidth=9,n.beginPath();for(let e=0;e<=160;e++){let i=e/160*Math.PI*2-Math.PI,[s,r]=jn(An(i)*Math.cos(i),An(i)*Math.sin(i));e?n.lineTo(s,r):n.moveTo(s,r)}n.stroke(),n.fillStyle="#e0412f";for(let e of La){let[i,s]=jn(An(e)*Math.cos(e),An(e)*Math.sin(e));n.fillRect(i-4,s-4,8,8)}n.strokeStyle="rgba(40,40,46,.55)",n.lineWidth=2,n.beginPath(),vr.forEach((e,i)=>{let[s,r]=jn(e.x,e.z);i?n.lineTo(s,r):n.moveTo(s,r)}),n.stroke(),n.strokeStyle=ct.water,n.lineWidth=6,n.beginPath();for(let e=-Qt-12;e<=Qt+12;e+=4){let[i,s]=jn(e,Da.rz(e));e>-Qt-12?n.lineTo(i,s):n.moveTo(i,s)}n.stroke();{let[e,i]=jn(ts.x,ts.z);n.fillStyle="#7a746c",n.beginPath(),n.arc(e,i,24/(Qt+12)*Xs,0,7),n.fill()}{let[e,i]=jn(hi.x,hi.z);n.fillStyle="rgba(70,90,40,.6)",n.beginPath(),n.arc(e,i,14/(Qt+12)*Xs,0,7),n.fill()}{let[e,i]=jn(Fa.x,Fa.z);n.fillStyle="rgba(50,110,40,.7)",n.fillRect(e-12,i-12,24,24)}for(let e of ui){if(e.type==="massif"||e.type==="hill"||e.type==="palms")continue;let[i,s]=jn(e.x,e.z);n.fillStyle=e.type==="mbg"?"#1f5fa8":e.type==="kopdes"?"#c62828":e.type==="pond"?ct.water:e.type==="field"?"#e3c25c":e.type==="pylon"?"#3a3a40":"#5a3822";let r=e.type==="pylon"?4:e.type==="tower"||e.type==="watch"?7:9;n.fillRect(i-r/2,s-r/2,r,r)}}function MS(){let n=Xs*2;$e.clearRect(0,0,n,n),$e.save(),$e.translate(n/2,n/2);let t=-Math.sin(Tr),e=-Math.cos(Tr);$e.rotate(-Math.PI/2-Math.atan2(e,t)),$e.translate(-n/2,-n/2),$e.beginPath(),$e.arc(n/2,n/2,n/2-1,0,7),$e.clip(),$e.drawImage(Yh,0,0),lb($e);let[i,s]=jn(A.x,A.z);$e.translate(i,s),$e.rotate(Math.atan2(Math.cos(A.hd),Math.sin(A.hd))),$e.fillStyle="#ffffff",$e.strokeStyle="#1a1a1a",$e.lineWidth=3,$e.beginPath(),$e.moveTo(11,0),$e.lineTo(-7,7),$e.lineTo(-3,0),$e.lineTo(-7,-7),$e.closePath(),$e.stroke(),$e.fill(),$e.restore()}var sn=(n,t=.36,e=.25)=>new ps({color:n,roughness:t,metalness:e,flatShading:!0}),j={black:sn("#26282c",.5,.15),trim:sn("#3c4046",.45,.3),glass:sn("#2e4c60",.06,.55),chrome:sn("#c9ccd1",.18,.9),tire:Pt("#1d1e20"),rim:sn("#8f949b",.3,.75),jerry:Pt("#4f6b3a"),bag:Pt("#a48a5f"),rust:Pt("#8a4a26"),plate:sn("#5b605c",.55,.5),pipe:sn("#2f3235",.45,.6),blade:sn("#e3e7e9",.15,.95),redCan:Pt("#a3301f"),wood:Pt("#6b4429"),drumB:Pt("#3d5a78"),drumR:Pt("#8e3a26"),sand:Pt("#a89870"),head:new Xe({color:"#fff4b8"}),tail:new Xe({color:"#e0302b"}),amber:new Xe({color:"#ffb23a"})},Hn=new ne;Ne.add(Hn);Hn.rotation.order="YXZ";var Oa=new ne;Hn.add(Oa);var Jn=new ne;Oa.add(Jn);var tt=(n,t,e,i,s,r,a,o=0)=>{let l=lt(n,t,e,i);return l.position.set(s,r,a),l.rotation.x=o,Jn.add(l),l},Bt=(n,t,e,i,s,r=0,a=0,o=0)=>(t.position.set(e,i,s),t.rotation.set(r,a,o),n.add(t),t),es=(n,t,e,i,s)=>new Dt(new wn(n,t,e,i),s),Ws=.47,Ca=[[.96,1.26],[-.96,1.26],[.96,-1.26],[-.96,-1.26]],Ia=Ca.map(([n,t],e)=>{let i=new ne;i.position.set(n,Ws,t),Hn.add(i);let s=new ne;i.add(s);let r=es(Ws-.04,Ws-.04,.38,14,j.tire);r.rotation.z=Math.PI/2,s.add(r);for(let l=0;l<14;l++){let c=l/14*Math.PI*2,u=lt(.4,.09,.13,j.tire);u.position.set(0,Math.cos(c)*(Ws-.03),Math.sin(c)*(Ws-.03)),u.rotation.x=-c,s.add(u)}let a=sn("#8f949b",.3,.75),o=es(.26,.26,.4,8,a);return o.rotation.z=Math.PI/2,s.add(o),s.add(lt(.42,.08,.08,j.trim)),{piv:i,spin:s,x:n,z:t,front:e<2,off:0,rimM:a}}),pn={spike:null,saw:null,blade:null,armor:null,wheel:[],saws:[]},$m={spike:0,saw:0,blade:0,wheel:0,armor:0};for(let n of Ia){let t=Math.sign(n.x),e=new ne;e.visible=!1,n.spin.add(e),pn.wheel.push(e),Bt(e,new Dt(new fn(.07,.6,4),j.blade),t*.5,0,0,0,0,-t*Math.PI/2);for(let i=0;i<3;i++){let s=i/3*Math.PI*2;Bt(e,lt(.04,.5,.1,j.blade),t*.24,Math.cos(s)*.36,Math.sin(s)*.36,-s)}}var dr={paint:sn("#e2672e"),paintD:sn("#b9501f"),stripe:sn("#f3ead2",.4,.1)};function SS(){tt(1.5,.18,3.4,j.black,0,.58,0),tt(1.8,.52,3.7,dr.paint,0,.95,0),tt(1.82,.08,3,dr.stripe,0,1.06,-.1),tt(1.25,.07,1.1,dr.paintD,0,1.24,1.25),tt(1.7,.62,1.95,dr.paint,0,1.52,-.38),tt(1.74,.06,2,dr.paintD,0,1.86,-.38),tt(1.72,.36,1.55,j.glass,0,1.56,-.38);for(let e of[-1.3,-.45,.5])tt(1.74,.4,.09,dr.paint,0,1.56,e);tt(1.52,.44,.05,j.glass,0,1.56,.6,-.28),tt(1.5,.36,.05,j.glass,0,1.56,-1.37);for(let e of[1,-1]){for(let i of[1.25,-1.25])tt(.14,.24,1.15,j.black,e*.93,.98,i),tt(.28,.07,1.15,j.black,e*.85,1.19,i);tt(.12,.08,1.4,j.black,e*.96,.62,-.05),tt(.05,.42,.03,dr.paintD,e*.905,.98,-.15),tt(.05,.04,.16,j.chrome,e*.91,1.12,-.35),tt(.14,.11,.07,j.black,e*.97,1.42,.5),tt(.26,.18,.05,j.head,e*.62,1.04,1.87),tt(.1,.07,.05,j.amber,e*.84,.9,1.87),tt(.14,.26,.04,j.tail,e*.8,1.04,-1.87),tt(.07,.47,.07,j.black,e*.52,.98,2.02),tt(.2,.22,.04,j.black,e*.75,.6,-1.6),tt(.05,.05,1.85,j.black,e*.76,1.95,-.38),tt(.02,.14,.38,j.rust,e*.905,.82,-1.3),tt(.02,.1,.25,j.rust,e*.905,1.12,1.4),tt(.05,.3,1,j.plate,e*.925,.98,0)}tt(1,.28,.04,j.trim,0,1,1.86);for(let e of[-.3,-.1,.1,.3])tt(.04,.24,.05,j.chrome,e,1,1.875);tt(1.95,.22,.26,j.black,0,.74,1.92),tt(1.15,.07,.07,j.black,0,1.21,2.02),tt(1.2,.08,.5,j.trim,0,.5,1.5),tt(1.95,.2,.2,j.black,0,.74,-1.92);for(let e of[.3,-.38,-1.05])tt(1.55,.04,.05,j.black,0,1.97,e);tt(1.3,.13,.13,j.black,0,2.03,.5);for(let e of[-.45,-.15,.15,.45])tt(.2,.09,.04,j.head,e,2.03,.58);tt(.34,.27,.5,j.jerry,.4,2.12,-.75),tt(.34,.27,.3,j.redCan,.4,2.12,-1.2),tt(.6,.22,.45,j.bag,-.3,2.1,-.6),tt(.1,.78,.1,j.black,.92,1.55,.62),tt(.14,.1,.22,j.black,.92,1.95,.66),tt(.4,.04,.3,j.rust,.35,1.25,1.5);for(let e of[-.6,-.3,0,.3,.6])tt(.04,.48,.04,j.pipe,e,1.56,.66,-.28);tt(1.55,.04,.04,j.pipe,0,1.6,.67);let n=es(.4,.4,.22,14,j.tire);n.rotation.x=Math.PI/2,n.position.set(0,1.25,-2.05),Jn.add(n);let t=es(.23,.23,.24,10,j.rim);return t.rotation.x=Math.PI/2,t.position.copy(n.position),Jn.add(t),{wheels:[.95,1.25],f:2.05,r:-2,hw:.97,by:.78,win:{x:.88,y:1.5,z:-.38,l:1.7},hood:{y:1.3,z:1.25,w:1.4,l:1.1},rim:"#8f949b",roof:2.1}}var Vi={paint:sn("#5f8a86"),paintD:sn("#4a6f6b"),cream:sn("#e8dfc8",.4,.1)};function bS(){tt(1.5,.18,4.4,j.black,0,.58,-.05),tt(1.78,.5,1.55,Vi.paint,0,.95,1.4),tt(1.3,.05,1.3,Vi.paintD,0,1.22,1.4),tt(1.8,.55,1.35,Vi.paint,0,.97,-.02),tt(1.66,.58,1.15,Vi.cream,0,1.52,-.08),tt(1.7,.07,1.22,Vi.cream,0,1.83,-.08),tt(1.68,.34,.9,j.glass,0,1.55,-.08),tt(1.5,.46,.05,j.glass,0,1.52,.55,-.3),tt(1.45,.3,.05,j.glass,0,1.56,-.67),tt(1.7,.1,1.85,Vi.paintD,0,.82,-1.6);for(let t of[1,-1])tt(.08,.45,1.85,Vi.paint,t*.86,1.1,-1.6),tt(.1,.05,1.85,Vi.cream,t*.86,1.34,-1.6),tt(.16,.28,1,j.black,t*.9,.98,1.4),tt(.16,.28,1,j.black,t*.9,.98,-1.4),tt(.24,.16,.05,j.head,t*.6,1.02,2.18),tt(.12,.24,.04,j.tail,t*.78,1.1,-2.54),tt(.14,.11,.07,j.chrome,t*.95,1.42,.45),tt(.02,.18,.5,j.rust,t*.905,.85,1.6),tt(.02,.15,.6,j.rust,t*.905,1,-1.9),tt(.05,.32,1.1,j.plate,t*.925,.98,-.02),tt(.06,.95,.06,j.pipe,t*.72,1.85,-.78);tt(1.5,.06,.06,j.pipe,0,2.3,-.78);for(let t of[-.45,-.15,.15,.45])tt(.2,.12,.05,j.head,t,2.36,-.74);tt(1.7,.45,.08,Vi.paint,0,1.1,-2.5),tt(1.7,.45,.06,Vi.paint,0,1.1,-.7),tt(1.25,.32,.04,j.chrome,0,1,2.16);for(let t of[.9,1,1.1])tt(1.2,.03,.05,j.trim,0,t,2.18);tt(1.95,.18,.18,j.chrome,0,.72,2.24),tt(1.85,.16,.16,j.chrome,0,.72,-2.58);for(let t of[-.6,-.3,0,.3,.6])tt(.04,.5,.04,j.pipe,t,1.52,.6,-.3);for(let[t,e,i]of[[-.4,-1.2,j.drumR],[.4,-1.25,j.drumB]]){let s=es(.3,.3,.75,10,i);s.position.set(t,1.25,e),Jn.add(s),tt(.62,.04,.62,j.trim,t,1.45,e)}tt(.55,.22,.35,j.sand,-.35,.98,-2.05),tt(.55,.22,.35,j.sand,.3,.98,-2.1),tt(.5,.2,.32,j.sand,0,1.18,-2.08);let n=es(.4,.4,.22,14,j.tire);return n.rotation.z=Math.PI/2,n.position.set(.66,1.3,-1.95),n.rotation.y=.2,Jn.add(n),{wheels:[.97,1.42],f:2.3,r:-2.6,hw:.97,by:.78,win:{x:.86,y:1.5,z:-.08,l:1},hood:{y:1.27,z:1.45,w:1.4,l:1.2},rim:"#d2c7a8",roof:1.86}}var Ma={steel:sn("#a2a69f",.32,.7),steelD:sn("#868b85",.38,.7),glassDS:new ps({color:"#1f262d",roughness:.06,metalness:.6,flatShading:!0,side:dn}),glass:sn("#1f262d",.06,.6)};function wS(){let n=[2.12,1],t=[.05,1.95],e=[-2.12,1.22],i=1.86,s=c=>c>=t[0]?t[1]+(n[1]-t[1])*(c-t[0])/(n[0]-t[0]):t[1]+(e[1]-t[1])*(c-t[0])/(e[0]-t[0]),r=new Ns;r.moveTo(2.02,.62),r.lineTo(n[0],.8),r.lineTo(...n),r.lineTo(...t),r.lineTo(...e),r.lineTo(-2.12,.62),r.closePath();let a=new Do(r,{depth:i,bevelEnabled:!1});a.translate(0,0,-i/2),a.rotateY(-Math.PI/2),Jn.add(new Dt(a,Ma.steel));let o=(c,u,f,h,d=.012,m=.03,b=0)=>{let g=s(c),x=s(u),y=Math.hypot(u-c,x-g),[M,S,T,_]=c>u?[c,g,u,x]:[u,x,c,g],p=lt(f,m,y,h);return p.position.set(b,(g+x)/2+d,(c+u)/2),p.rotation.x=Math.atan2(_-S,M-T),Jn.add(p),p};o(1.3,.12,1.7,Ma.glass),o(-.05,-.85,1.6,Ma.glass),o(-.95,-2.05,1.7,Ma.steelD,.01,.02);for(let c of[1,-1]){let u=new Ns;u.moveTo(1.22,1.3),u.lineTo(1.22,s(1.22)-.07),u.lineTo(t[0],t[1]-.08),u.lineTo(-.85,s(-.85)-.07),u.lineTo(-.85,1.3),u.closePath();let f=new Dt(new Uo(u),Ma.glassDS);f.rotation.y=-Math.PI/2,f.position.x=c*(i/2+.006),Jn.add(f),tt(.02,.025,2.6,Ma.steelD,c*(i/2+.008),1.28,.2);for(let h of[1.3,-1.3])tt(.12,.16,1.3,j.black,c*(i/2+.03),1,h),tt(.12,.3,.16,j.black,c*(i/2+.03),.84,h+.62),tt(.12,.3,.16,j.black,c*(i/2+.03),.84,h-.62);tt(.02,.16,.42,j.rust,c*(i/2+.012),.8,-1.75),tt(.05,.34,1.75,j.plate,c*(i/2+.035),1.02,.15);for(let h of[-.6,-.1,.4,.9])for(let d of[.9,1.14])tt(.03,.05,.05,j.pipe,c*(i/2+.065),d,h);tt(.08,.62,.08,j.pipe,c*.6,.78,2.28)}tt(i+.06,.16,4.15,j.trim,0,.66,0),tt(i+.02,.04,.04,j.head,0,.99,n[0]+.01),tt(i+.02,.06,.04,j.tail,0,1.18,e[0]-.01),tt(1.3,.18,.05,j.trim,0,.72,2.1),tt(i,.14,.05,j.trim,0,.72,-2.13),tt(1.2,.08,.6,j.trim,0,.55,1.6),o(1.98,1.62,.38,j.rust,.016,.02,.45),o(1.85,1.5,.22,j.rust,.016,.02,-.5);for(let c of[-.66,-.33,0,.33,.66])o(1.28,.16,.05,j.pipe,.08,.05,c);o(.78,.7,1.62,j.pipe,.08,.05),tt(1.5,.1,.18,j.pipe,0,2.03,.02);for(let c of[-.55,-.18,.18,.55])tt(.24,.14,.06,j.head,c,2.06,.12);tt(1.5,.08,.08,j.pipe,0,1.07,2.3),tt(1.7,.09,.09,j.pipe,0,.6,2.32);let l=new ne;return l.position.set(0,s(-1.5)+.03,-1.5),l.rotation.x=-Math.atan2(t[1]-e[1],t[0]-e[0]),Jn.add(l),Bt(l,es(.4,.4,.22,12,j.tire),.35,.11,-.05),Bt(l,es(.2,.2,.24,6,j.rim),.35,.12,-.05),Bt(l,lt(.18,.42,.3,j.redCan),-.52,.21,.3),Bt(l,lt(.18,.42,.3,j.jerry),-.52,.21,-.05),Bt(l,lt(.5,.3,.38,j.wood),-.42,.15,-.5),{wheels:[1,1.3],f:2.3,r:-2.15,hw:1,by:.72,win:{x:i/2+.04,y:1.46,z:.2,l:1.75},hood:{y:1.2,z:1.7,w:1.55,l:.75,rx:Math.atan2(t[1]-n[1],n[0]-t[0])},rim:"#d2d5d9",roof:2.1}}var Yn={white:sn("#eef0ee",.3,.15),black:sn("#1f2226",.3,.3),blackD:sn("#16181b",.28,.35),gold:sn("#e2b23a",.25,.9),red:new Xe({color:"#ff2a2a"}),blue:new Xe({color:"#2a6bff"})},Wi={on:!1,t:0,red:Yn.red,blue:Yn.blue};function ES(){tt(1.5,.18,4.1,j.black,0,.56,0),tt(1.84,.5,4.3,Yn.white,0,.92,0),tt(1.86,.5,1.25,Yn.black,0,.92,1.55),tt(1.86,.5,.95,Yn.black,0,.92,-1.7),tt(1.6,.06,1.2,Yn.blackD,0,1.2,1.5),tt(1.6,.06,.85,Yn.blackD,0,1.2,-1.68),tt(1.66,.52,1.95,Yn.white,0,1.42,-.2),tt(1.7,.06,1.6,Yn.white,0,1.71,-.25),tt(1.68,.34,1.75,j.glass,0,1.43,-.2),tt(1.5,.42,.05,j.glass,0,1.42,.82,-.55),tt(1.5,.38,.05,j.glass,0,1.42,-1.2,.5);for(let n of[.25,-.65])tt(1.7,.36,.08,Yn.white,0,1.43,n);for(let n of[1,-1]){tt(.04,.2,.2,Yn.gold,n*.925,.98,.15),tt(.02,.06,2.2,Yn.black,n*.93,.78,-.1);for(let t of[1.38,-1.38])tt(.14,.2,1.05,j.black,n*.92,.9,t);tt(.3,.14,.05,j.head,n*.6,1,2.16),tt(.1,.06,.05,j.amber,n*.82,.88,2.16),tt(.24,.18,.04,j.tail,n*.7,1.02,-2.16),tt(.14,.1,.07,j.black,n*.95,1.34,.6),tt(.02,.12,.4,j.rust,n*.925,.82,-1.5),tt(.05,.28,1.2,j.plate,n*.94,1.08,-.1)}tt(1.35,.08,.32,Yn.black,0,1.78,-.15),tt(.55,.16,.28,Yn.red,.36,1.89,-.15),tt(.55,.16,.28,Yn.blue,-.36,1.89,-.15),tt(.14,.12,.26,j.chrome,0,1.88,-.15);for(let n of[-.6,.6])tt(.13,.1,.05,j.head,n,1.86,.03);tt(1.4,.1,.1,j.pipe,0,.7,2.32),tt(1.4,.1,.1,j.pipe,0,1.06,2.32);for(let n of[-.6,.6])tt(.1,.5,.1,j.pipe,n,.88,2.32);for(let n of[-.25,.25])tt(.08,.36,.08,j.pipe,n,.88,2.33);tt(1.1,.24,.04,j.trim,0,.98,2.16),tt(1.9,.18,.16,j.black,0,.7,-2.2),tt(.08,.7,.08,j.pipe,.75,1.4,-1.9);for(let n of[-.55,-.27,0,.27,.55])tt(.04,.38,.04,j.pipe,n,1.42,.86,-.55);return tt(.6,.22,.4,j.bag,-.35,1.32,-1.65),tt(.3,.26,.45,j.jerry,.4,1.36,-1.65),{wheels:[.95,1.35],f:2.3,r:-2.25,hw:.95,by:.76,win:{x:.86,y:1.42,z:-.2,l:1.8},hood:{y:1.24,z:1.5,w:1.5,l:1.1},rim:"#b8bcc2",police:!0,roof:1.95}}function TS(n){pn.saws=[];for(let i of["spike","saw","blade","armor"])pn[i]=new ne,pn[i].visible=!!$m[i],Jn.add(pn[i]);let t=n.f,e=n.hw;Bt(pn.spike,lt(1.75,.46,.08,j.plate),0,.8,t+.08),[-.75,-.5,-.25,0,.25,.5,.75].forEach((i,s)=>Bt(pn.spike,new Dt(new fn(.07,.5,4),j.blade),i,s%2?.68:.92,t+.34,Math.PI/2));for(let i of[1,-1]){Bt(pn.saw,lt(.08,.08,.6,j.pipe),i*.62,.55,t+.15);let s=new ne;s.position.set(i*.62,.5,t+.48),pn.saw.add(s),pn.saws.push(s),s.add(es(.4,.4,.035,16,j.blade)),s.add(es(.1,.1,.09,6,j.pipe));for(let r=0;r<12;r++){let a=r/12*Math.PI*2;Bt(s,lt(.12,.03,.07,j.blade),Math.cos(a)*.43,0,Math.sin(a)*.43,0,-a+.5)}for(let r of[-.9,.1,1])Bt(pn.blade,lt(.36,.05,.06,j.pipe),i*(e+.13),n.by,r);Bt(pn.blade,lt(.035,.14,2.6,j.blade),i*(e+.3),n.by,.05);for(let r=-1.1;r<=1.25;r+=.39)Bt(pn.blade,new Dt(new fn(.05,.34,4),j.blade),i*(e+.45),n.by,r,0,0,-i*Math.PI/2);Bt(pn.armor,lt(.04,.3,n.win.l,j.plate),i*(n.win.x+.03),n.win.y,n.win.z);for(let r of[-.45,0,.45])Bt(pn.armor,lt(.03,.05,.05,j.pipe),i*(n.win.x+.06),n.win.y+.05,n.win.z+r*n.win.l/1.2)}Bt(pn.armor,lt(n.hood.w,.05,n.hood.l,j.plate),0,n.hood.y+.04,n.hood.z,n.hood.rx||0),Bt(pn.armor,lt(1.7,.42,.06,j.plate),0,.95,n.r-.06)}var md={jeep:{n:"Jip",build:SS},pickup:{n:"Pikap",build:bS},truck:{n:"Truk Baja",build:wS},police:{n:"Polisi",build:ES}},$n="jeep";try{let n=localStorage.getItem("zombie-car");md[n]&&($n=n)}catch{}var rn=null;function Jm(n){$n=n,Oa.remove(Jn),Jn.traverse(i=>{i.geometry&&i.geometry!==void 0&&i.geometry.dispose()}),Jn=new ne,Oa.add(Jn),rn=md[n].build(),rn.police||(Wi.on=!1),TS(rn);let[t,e]=rn.wheels;Ca.forEach((i,s)=>{i[0]=s%2?-t:t,i[1]=s<2?e:-e,Ia[s].x=i[0],Ia[s].z=i[1],Ia[s].piv.position.set(i[0],Ws,i[1]),Ia[s].rimM.color.set(rn.rim)}),Hn.traverse(i=>{i.isMesh&&!i.userData.ns&&(i.castShadow=!0,i.receiveShadow=!0)})}function AS(n,t){$m[n]=t?1:0,n==="wheel"?pn.wheel.forEach(e=>e.visible=!!t):pn[n].visible=!!t}Jm($n);var Zh=900,Zs=new In(new Re(1,1,1),Pt("#ffffff",{transparent:!0,opacity:.42,depthWrite:!1}),Zh);for(let n=0;n<Zh;n++)Zs.setColorAt(n,Pi.set("#d8c49a"));var Km=Array.from({length:Zh},()=>({x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:1,max:1,s:.3})),Uf=0;Zs.frustumCulled=!1;Zs.renderOrder=3;Ne.add(Zs);function Te(n,t,e,i,s,r=1,a=ct.dust,o=1){for(let l=0;l<s;l++){let c=Km[Uf=(Uf+1)%Zh];Zs.setColorAt(Uf,Pi.set(a).multiplyScalar(D(.9,1.05))),Zs.instanceColor.needsUpdate=!0,Object.assign(c,{x:n+D(-.3,.3),y:t+.1,z:e+D(-.3,.3),vx:D(-i,i),vy:D(.4,1.4)*r,vz:D(-i,i),life:0,max:D(.8,1.7),s:D(.3,.65)*o})}}var gd=1200,Mr=new In(new mi(.3,.42).rotateX(-Math.PI/2),new Xe({color:"#4a3420",transparent:!0,opacity:.35,depthWrite:!1}),gd);Mr.frustumCulled=!1;Ne.add(Mr);var im=0;function xd(){for(let n=0;n<gd;n++)Mr.setMatrixAt(n,Ni);Mr.instanceMatrix.needsUpdate=!0,Mr.material.color.set(ct.skid)}function RS(n,t,e){Jt.position.set(n,Zt(n,t)+.05,t),Jt.rotation.set(0,e,0),Jt.scale.set(1,1,1),Jt.updateMatrix(),Mr.setMatrixAt(im=(im+1)%gd,Jt.matrix),Mr.instanceMatrix.needsUpdate=!0}var A={x:0,y:0,z:0,vx:0,vz:0,vy:0,hd:0,yawRate:0,steer:0,grounded:!0,air:0,prevG:0,pitch:0,roll:0,susp:0,suspV:0,bodyP:0,bodyR:0,lastVf:0,skidX:[0,0],skidZ:[0,0],wheelRot:0,shake:0};function dl(n){n===void 0&&(n=Math.atan2(A.z,A.x));let t=An(n);A.x=t*Math.cos(n),A.z=t*Math.sin(n),A.hd=Math.atan2(-Math.sin(n),Math.cos(n)),A.vx=A.vz=A.vy=A.yawRate=0,A.y=Zt(A.x,A.z),A.prevG=A.y,A.grounded=!0,A.pitch=A.roll=0}dd(bs);xd();dl(-.6);window.__car=A;window.__L=ui;window.__dbg=()=>({fallen:Ar.filter(n=>n.st).length,trees:Ar.length,debs:yi.length,flying:yi.filter(n=>n.fly).length,buildings:ui.length,pylons:vr.length});var CS=matchMedia("(pointer: coarse)").matches,Le={gas:0,brake:0,left:0,right:0,hb:0,joy:0,fire:0,boost:0,horn:0},ji=CS,rl={arrowup:"gas",w:"gas",arrowdown:"brake",s:"brake",arrowleft:"left",a:"left",arrowright:"right",d:"right"," ":"hb",f:"fire",h:"horn",shift:"boost"};window.__keys=Le;var Qm=n=>{n==="fire"&&(Le.fireQ=1),n==="horn"&&(Le.hornQ=1)};addEventListener("keydown",n=>{if(n.target.closest&&n.target.closest("input"))return;let t=n.key.toLowerCase();rl[t]&&(Le[rl[t]]=1,n.preventDefault(),n.repeat||Qm(rl[t])),t==="q"&&Bh(-1),t==="e"&&Bh(1),t==="r"&&dl()});addEventListener("keyup",n=>{let t=n.key.toLowerCase();rl[t]&&(Le[rl[t]]=0)});addEventListener("blur",()=>{for(let n in Le)Le[n]=0});var sm=!1;async function jm(){if(!sm){sm=!0;try{await document.documentElement.requestFullscreen?.(),await screen.orientation?.lock?.("landscape")}catch{}}}document.querySelectorAll("[data-k]").forEach(n=>{let t=n.dataset.k,e=new Set,i=r=>{r.preventDefault(),jm(),e.add(r.pointerId);try{n.setPointerCapture(r.pointerId)}catch{}Le[t]=1,Qm(t),n.setAttribute("aria-pressed","true")},s=r=>{e.delete(r.pointerId),!e.size&&(Le[t]=0,n.setAttribute("aria-pressed","false"))};n.addEventListener("pointerdown",i),n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),n.addEventListener("lostpointercapture",s),n.addEventListener("contextmenu",r=>r.preventDefault())});var tg=document.getElementById("autobtn"),_d=()=>{tg?.setAttribute("aria-pressed",ji?"true":"false");let n=document.getElementById("autogas");n&&(n.checked=ji)};tg?.addEventListener("pointerdown",n=>{n.preventDefault(),jm(),ji=!ji,_d(),Be(ji?"\u{1F170} Gas otomatis NYALA":"\u{1F170} Gas otomatis mati \u2014 tahan \u25B2 untuk gas")});document.getElementById("playanyway").onclick=()=>document.body.classList.add("portrait-ok");ll.addEventListener("wheel",n=>{n.preventDefault(),yd(n.deltaY>0?1:-1)},{passive:!1});function Bh(n){Hm+=n*Math.PI/2}function yd(n){gr=qe(gr+n*2.5,8,44),pl()}document.getElementById("rl").onclick=()=>Bh(-1);document.getElementById("rr").onclick=()=>Bh(1);document.getElementById("zi").onclick=()=>yd(-1);document.getElementById("zo").onclick=()=>yd(1);document.getElementById("rs").onclick=()=>dl();var Jf=document.getElementById("fs"),Ff=document.getElementById("toast"),rm=0,Be=n=>{Ff.textContent=n,Ff.hidden=!1,clearTimeout(rm),rm=setTimeout(()=>Ff.hidden=!0,4e3)},eg=()=>document.fullscreenElement||document.webkitFullscreenElement;Jf.onclick=async()=>{try{if(eg()){await(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}let n=document.documentElement,t=n.requestFullscreen||n.webkitRequestFullscreen;if(!t)throw new Error("unsupported");await t.call(n,{navigationUI:"hide"});try{await screen.orientation?.lock?.("landscape")}catch{}}catch{Be('Layar penuh ditolak oleh browser di sini. Coba buka artifact ini di tab sendiri, atau di iPhone pakai "Tambah ke Layar Utama".')}};var ng=()=>{let n=!!eg();Jf.textContent=n?"\u2715":"\u26F6",Jf.setAttribute("aria-label",n?"Keluar layar penuh":"Layar penuh")};document.addEventListener("fullscreenchange",ng);document.addEventListener("webkitfullscreenchange",ng);var ig=document.getElementById("gear"),sg=document.getElementById("settings"),tl=!1,vd=n=>{if(sg.hidden=!n,ig.setAttribute("aria-expanded",n),tl=n,document.body.classList.toggle("paused",n),n)for(let t in Le)Le[t]=0;document.querySelectorAll("[data-k]").forEach(t=>t.setAttribute("aria-pressed","false"))};ig.onclick=()=>vd(sg.hidden);document.getElementById("closeset").onclick=()=>vd(!1);addEventListener("keydown",n=>{n.key==="Escape"&&vd(!1)});var Kf=document.getElementById("autogas");Kf.checked=ji;Kf.onchange=()=>{ji=Kf.checked,_d()};_d();var Li="pixel",Qf=document.getElementById("pixsize"),IS=document.getElementById("pixval");Qf.oninput=()=>{Nh=+Qf.value,IS.textContent=Nh+"\xD7",Li==="pixel"&&pl()};document.querySelectorAll("[data-mode]").forEach(n=>n.onclick=()=>{Li=n.dataset.mode,document.querySelectorAll("[data-mode]").forEach(t=>t.setAttribute("aria-pressed",t===n)),Qf.disabled=Li!=="pixel",yn.shadowMap.type=Li==="smooth"?Ic:zs,yn.shadowMap.needsUpdate=!0,pl()});var Ih=1,Ph=1,Sa=1,PS=6,LS=10,Th=1,Ah=1,Md=new Bn(1,1,{minFilter:nn,magFilter:nn,type:Qn});function pl(){let n=ll.clientWidth,t=ll.clientHeight;Sa=Math.min(devicePixelRatio,2),Th=Math.ceil(n/PS),Ah=Math.ceil(t/LS),Md.setSize(Th,Ah),ag.uniforms.grid.value.set(Th,Ah);let e=Li==="pixel"?Nh:1;e===1?(yn.setPixelRatio(Sa),yn.setSize(n,t,!1),Ph=n*Sa,Ih=t*Sa):(yn.setPixelRatio(1),yn.setSize(Math.ceil(n/e),Math.ceil(t/e),!1),Ph=Math.ceil(n/e),Ih=Math.ceil(t/e)),Li==="ascii"&&(Ph=Th,Ih=Ah),Li==="smooth"&&bd.setSize(Math.round(n*Sa),Math.round(t*Sa));let i=n/t;Tn.top=gr/2,Tn.bottom=-gr/2,Tn.left=-gr*i/2,Tn.right=gr*i/2,Tn.updateProjectionMatrix()}var qi=new k(A.x,A.y,A.z),Ci=new k,Of=new k,Bf=new k,am=new k;function DS(n){if(qi.x=kn(qi.x,A.x+A.vx*.3,4,n),qi.z=kn(qi.z,A.z+A.vz*.3,4,n),qi.y=kn(qi.y,A.y,3,n),Ci.copy(qi),A.shake>0&&(Ci.x+=D(-1,1)*A.shake*.15,Ci.z+=D(-1,1)*A.shake*.15),am.set(Math.sin(Tr)*Math.cos(Nf),Math.sin(Nf),Math.cos(Tr)*Math.cos(Nf)),Tn.position.copy(Ci).addScaledVector(am,80),Tn.lookAt(Ci),Tn.updateMatrixWorld(),Li!=="smooth"&&!(Li==="pixel"&&Nh<1.5)){let t=gr/Ih,e=(Tn.right-Tn.left)/Ph;Of.setFromMatrixColumn(Tn.matrixWorld,0),Bf.setFromMatrixColumn(Tn.matrixWorld,1);let i=Ci.dot(Of),s=Ci.dot(Bf);Tn.position.addScaledVector(Of,Math.round(i/e)*e-i).addScaledVector(Bf,Math.round(s/t)*t-s),Tn.updateMatrixWorld()}_i.position.set(Ci.x+ct.sunDir[0],Ci.y+ct.sunDir[1],Ci.z+ct.sunDir[2]),_i.target.position.copy(Ci)}var Sd=[` ,.'";:|`," .-~~==\u2248"," ..'!|/l"," .-=++#%"," .:-+*#@"],jf=24,Lh=40,Na=document.createElement("canvas");Na.width=jf*8;Na.height=Lh*Sd.length;var ul=new rr(Na);ul.minFilter=ul.magFilter=Cn;ul.generateMipmaps=!1;function rg(){let n=Na.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,Na.width,Na.height),n.fillStyle="#fff",n.font=`700 ${Lh*.8}px "JetBrains Mono", ui-monospace, monospace`,n.textAlign="center",n.textBaseline="middle",Sd.forEach((t,e)=>[...t].forEach((i,s)=>n.fillText(i,s*jf+jf/2,e*Lh+Lh/2))),ul.needsUpdate=!0}rg();document.fonts?.load('600 20px "JetBrains Mono"').then(rg).catch(()=>{});var ag=new ri({uniforms:{tScene:{value:Md.texture},tAtlas:{value:ul},grid:{value:new ut(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
    uniform sampler2D tScene, tAtlas; uniform vec2 grid; varying vec2 vUv;
    vec3 hsl(vec3 c){
      float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), l = (mx + mn) * 0.5, d = mx - mn;
      if (d < 1e-4) return vec3(0.0, 0.0, l);
      float s = d / (1.0 - abs(2.0 * l - 1.0)), h;
      if (mx == c.r) h = mod((c.g - c.b) / d, 6.0); else if (mx == c.g) h = (c.b - c.r) / d + 2.0; else h = (c.r - c.g) / d + 4.0;
      return vec3(mod(h * 60.0 + 360.0, 360.0), s, l);
    }
    void main(){
      vec2 g = vUv * grid, cell = floor(g), lc = fract(g);
      vec3 c = pow(clamp(texture2D(tScene, (cell + 0.5) / grid).rgb, 0.0, 1.0), vec3(1.0 / 2.2));
      vec3 q = hsl(c);
      float set = q.y < 0.18 ? 4.0 : (q.x >= 180.0 && q.x < 260.0) ? 1.0 : (q.x >= 75.0 && q.x < 180.0) ? 0.0
                : (q.x >= 38.0 && q.x < 75.0) ? ((q.y > 0.45 && q.z > 0.45) ? 2.0 : 0.0) : 3.0;
      float lvl = min(7.0, floor(clamp((0.78 - q.z) / 0.62, 0.0, 1.0) * 8.0));
      float a = texture2D(tAtlas, vec2((lvl + lc.x) / 8.0, 1.0 - (set + 1.0 - lc.y) / ${Sd.length.toFixed(1)})).r;
      vec3 bg = c * 0.72 + vec3(0.25, 0.24, 0.22), fg = c * 0.3;
      gl_FragColor = vec4(mix(bg, fg, a), 1.0);
    }`,depthTest:!1,depthWrite:!1}),bd=new Bn(1,1,{samples:4,type:Qn}),og=new ri({uniforms:{tScene:{value:bd.texture},night:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
    uniform sampler2D tScene; uniform float night; varying vec2 vUv;
    vec3 srgb(vec3 c){ c = clamp(c, 0.0, 1.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
    void main(){
      vec3 c = srgb(texture2D(tScene, vUv).rgb);
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(vec3(l), c, 1.12);                       // sedikit lebih jenuh
      c = (c - 0.5) * 1.06 + 0.5;                       // sedikit lebih kontras
      c += vec3(0.012, 0.006, -0.01) * (1.0 - night);   // hangat di siang hari
      vec2 d = vUv - 0.5; c *= 1.0 - dot(d, d) * (0.55 + night * 0.5); // vignette
      gl_FragColor = vec4(c, 1.0);
    }`,depthTest:!1,depthWrite:!1}),lg=new us;lg.add(new Dt(new mi(2,2),og));var cg=new us,om=new Bs(-1,1,1,-1,0,1);cg.add(new Dt(new mi(2,2),ag));var NS=new ResizeObserver(pl);NS.observe(ll);function US(){Li==="ascii"?(yn.setRenderTarget(Md),yn.render(Ne,Tn),yn.setRenderTarget(null),yn.render(cg,om)):Li==="smooth"?(og.uniforms.night.value=typeof Ye<"u"?Ye.night:0,yn.setRenderTarget(bd),yn.render(Ne,Tn),yn.setRenderTarget(null),yn.render(lg,om)):(yn.setRenderTarget(null),yn.render(Ne,Tn))}var lm={jeep:{t1:"sawtooth",t2:"square",det:8,base:44,span:1.5,lp:420,vol:.09,burble:.35,gears:!0,pops:!0,horn:[440,554]},pickup:{t1:"square",t2:"sawtooth",det:0,base:32,span:1.35,lp:300,vol:.11,burble:.6,gears:!0,pops:!0,horn:[311,392]},police:{t1:"sawtooth",t2:"square",det:4,base:52,span:1.6,lp:520,vol:.08,burble:.2,gears:!0,pops:!0,horn:[370,466]},truck:{t1:"sine",t2:"triangle",det:0,base:150,span:4.5,lp:2600,vol:.05,burble:0,gears:!1,pops:!1,horn:[523,659,784]}},jt=(()=>{let n=0,t=null,e=null,i=null,s=!0,r=.7,a=1,o=!1,l=null,c=null,u=null,f=null,h=null,d=null,m=null,b=null,g={};try{let N=JSON.parse(localStorage.getItem("zombie-sound")||"null");N&&(s=!!N.on,r=+N.vol)}catch{}let x=()=>{try{localStorage.setItem("zombie-sound",JSON.stringify({on:s,vol:r}))}catch{}},y=(N,R)=>N+Math.random()*(R-N),M=(N,R)=>{let O=performance.now();return O-(g[N]||0)<R*1e3?!1:(g[N]=O,!0)};function S(){let N=t.createBufferSource();return N.buffer=i,N.loop=!0,N.loopStart=Math.random(),N}function T(N,R,O=1){let z=t.createBiquadFilter();return z.type=N,z.frequency.value=R,z.Q.value=O,z}function _(N=0){let R=t.createGain();return R.gain.value=N,R}function p(N,R){let O=_(0);return N.connect(R),R.connect(O),O.connect(e),N.start(),{src:N,f:R,g:O}}function v(){if(t){t.state==="suspended"&&t.resume();return}let N=window.AudioContext||window.webkitAudioContext;if(!N)return;t=new N,e=_(s?r:0);let R=t.createDynamicsCompressor();R.threshold.value=-14,R.ratio.value=4,e.connect(R),R.connect(t.destination),i=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let O=i.getChannelData(0);for(let qt=0;qt<O.length;qt++)O[qt]=Math.random()*2-1;let z=t.createOscillator(),G=t.createOscillator();z.type="sawtooth",G.type="square",G.detune.value=-1192;let Z=T("lowpass",300,2),V=_(0),Y=_(1);z.connect(Z),G.connect(Z),Z.connect(Y),Y.connect(V),V.connect(e),z.start(),G.start();let $=t.createOscillator(),pt=_(0);$.frequency.value=20,$.connect(pt),pt.connect(Y.gain),$.start(),c={o1:z,o2:G,f:Z,g:V,lfo:$,ld:pt,prof:""},l=p(S(),T("bandpass",380,2.5));let Nt=t.createOscillator(),K=_(0);Nt.frequency.value=3.3,Nt.connect(K),K.connect(l.f.frequency),K.gain.value=120,Nt.start(),u=p(S(),T("lowpass",160,.7)),f=p(S(),T("bandpass",900,1.2));let mt=t.createOscillator();mt.type="sawtooth",mt.frequency.value=700,h=p(mt,T("bandpass",2200,3)),d=p(S(),T("lowpass",420,.5)),m=p(S(),T("highpass",2600,.3));let bt=t.createOscillator();bt.type="square",bt.frequency.value=900,b=p(bt,T("lowpass",2400,.8));let Ft=t.createOscillator(),At=_(320);Ft.type="triangle",Ft.frequency.value=.55,Ft.connect(At),At.connect(bt.frequency),Ft.start();let Vt=t.createOscillator();Vt.type="sawtooth",Vt.frequency.value=903,At.connect(Vt.frequency);let Oe=_(.4);Vt.connect(Oe),Oe.connect(b.f),Vt.start(),b.lfo=Ft}["pointerdown","keydown","touchstart"].forEach(N=>addEventListener(N,v,{capture:!0,passive:!0}));let I=(N,R,O=.05)=>N.setTargetAtTime(R,t.currentTime,O);function C(N,R,O,z="sine",G=.3,Z=0){if(!t||!s)return;let V=t.currentTime+Z,Y=t.createOscillator(),$=_(0);Y.type=z,Y.frequency.setValueAtTime(N,V),Y.frequency.exponentialRampToValueAtTime(Math.max(20,R),V+O),$.gain.setValueAtTime(0,V),$.gain.linearRampToValueAtTime(G,V+.008),$.gain.exponentialRampToValueAtTime(8e-4,V+O),Y.connect($),$.connect(e),Y.start(V),Y.stop(V+O+.05)}function L(N,R,O,z=.3,G=1,Z=0,V=0){if(!t||!s)return;let Y=t.currentTime+V,$=S(),pt=T(R,O,G),Nt=_(0);Z&&pt.frequency.exponentialRampToValueAtTime(Z,Y+N),Nt.gain.setValueAtTime(0,Y),Nt.gain.linearRampToValueAtTime(z,Y+.005),Nt.gain.exponentialRampToValueAtTime(8e-4,Y+N),$.connect(pt),pt.connect(Nt),Nt.connect(e),$.start(Y,Math.random()),$.stop(Y+N+.05)}function F(N,R,O=1){if(!t||!s)return;let z=t.currentTime,G=R||y(.6,1.1),Z=t.createOscillator(),V=T("bandpass",y(450,750),6),Y=T("bandpass",y(1e3,1400),8),$=_(0);Z.type="sawtooth";let pt=y(70,120)*O;Z.frequency.setValueAtTime(pt*1.15,z),Z.frequency.linearRampToValueAtTime(pt*.8,z+G),$.gain.setValueAtTime(0,z),$.gain.linearRampToValueAtTime(N,z+G*.3),$.gain.linearRampToValueAtTime(0,z+G),Z.connect(V),Z.connect(Y),V.connect($),Y.connect($),$.connect(e),Z.start(z),Z.stop(z+G+.05)}return{get on(){return s},get vol(){return r},setOn(N){s=N,x(),e&&I(e.gain,s?r:0)},setVol(N){r=N,x(),e&&s&&I(e.gain,r)},update(N,R,O,z,G,Z){if(!t)return;let V=Z?0:1,Y=R/26,$=lm[$n];c.prof!==$n&&(c.prof=$n,c.o1.type=$.t1,c.o2.type=$.t2,c.o2.detune.value=$.det,I(c.ld.gain,$.burble,.1));let pt;if($.gears){let bt=[0,6,11,16,21,99],Ft=1;for(;Ft<5&&R>bt[Ft];)Ft++;Ft>a&&z&&(C($.base*2,$.base,.09,"square",.05),L(.06,"bandpass",700,.12,2)),a=Ft,pt=(R-bt[Ft-1])/(Math.min(bt[Ft],26)-bt[Ft-1]||1)}else pt=Y;pt=Math.max(0,Math.min(1.1,pt))+(G>.1&&z?.35:0)+(z?.12:0);let Nt=$.base*(1+$.span*pt)*($.gears?1+a*.05:1);if(I(c.o1.frequency,Nt,.06),$.gears?I(c.o2.frequency,Nt*.5,.06):I(c.o2.frequency,Nt*1.5,.06),I(c.lfo.frequency,Nt*.25,.06),I(c.f.frequency,$.lp*(.8+pt*1.6+(z?.5:0)),.08),I(c.g.gain,V*$.vol*(.55+pt*.35+(z?.3:0)),.08),$.pops&&o&&!z&&R>9&&!Z)for(let bt=0;bt<3;bt++)L(.05,"lowpass",600,.35,1,0,.05+bt*y(.07,.12));o=z,ot.hp<40&&R>3&&!Z&&M("rattle",y(.35,.9))&&(L(.05,"bandpass",y(1600,2600),.12,6),C(y(500,800),300,.06,"square",.03));let K=G>.1?0:Math.min(1,Math.max(0,Math.abs(O)-2)/6);I(f.g.gain,V*K*.3,.05),I(u.g.gain,V*(G>.1?0:Math.min(.35,R*.016))*($n==="truck"?.7:1),.08),I(f.f.frequency,ct.powder?600:1100,.2),I(h.g.gain,ot.own.saw&&!Z?.035:0,.1),I(h.src.frequency,650+R*22,.1);let mt=ct.weather==="rain"?.04:.09;I(d.g.gain,mt*(.6+.4*Math.sin(performance.now()/2300)),.6),I(m.g.gain,ct.weather==="rain"?.07:0,.5),I(l.g.gain,Z?0:Math.min(.16,n*.012),.4),I(b.g.gain,0,.06)},kill(N,R){M("kill",.04)&&(C(y(130,170),45,.2,"sine",.55),Math.random()<.6&&F(.12,y(.2,.35),y(1.4,1.9)),L(.18,"bandpass",y(500,800),.45,1.5,250),R&&(L(.16,"highpass",3200,.25,.7),C(1300,700,.14,"square",.06)),N>15&&L(.12,"lowpass",300,.35))},combo(N){C(520+Math.min(N,12)*70,900+Math.min(N,12)*90,.12,"square",.09),C(1040+N*60,1300+N*80,.1,"triangle",.06,.07)},crate(){L(.08,"bandpass",1500,.6,2),L(.25,"bandpass",500,.4,1.2,200,.02),C(240,110,.15,"triangle",.25)},pick(N){(N==="repair"?[392,523,659]:[523,659,784,1047]).forEach((O,z)=>C(O,O*1.01,.16,"triangle",.16,z*.07)),N!=="repair"&&(L(.25,"highpass",2500,.12,.7,0,.25),C(180,120,.15,"square",.1,.26))},claw(){M("claw",.22)&&(L(.07,"bandpass",y(2e3,3200),.2,4),C(y(260,340),200,.07,"square",.04))},hordeSet(N){n=N},snarl(N){if(!M("snarl",.3))return;let R=.22*Math.max(.3,1-N/20),O=t&&t.currentTime;if(!t||!s)return;let z=t.createOscillator(),G=T("bandpass",900,3),Z=_(0);z.type="sawtooth",z.frequency.setValueAtTime(y(170,220),O),z.frequency.linearRampToValueAtTime(y(100,130),O+.4),Z.gain.setValueAtTime(0,O),Z.gain.linearRampToValueAtTime(R,O+.04),Z.gain.linearRampToValueAtTime(0,O+.45),z.connect(G),G.connect(Z),Z.connect(e),z.start(O),z.stop(O+.5),L(.3,"highpass",2500,R*.4,.7)},shriek(N){if(!M("shriek",1.2)||!t||!s)return;let R=t.currentTime,O=.16*Math.max(.25,1-N/30),z=t.createOscillator(),G=T("bandpass",1800,4),Z=_(0);z.type="sawtooth",z.frequency.setValueAtTime(y(380,460),R),z.frequency.linearRampToValueAtTime(y(600,700),R+.25),z.frequency.linearRampToValueAtTime(y(300,360),R+.7),Z.gain.setValueAtTime(0,R),Z.gain.linearRampToValueAtTime(O,R+.08),Z.gain.linearRampToValueAtTime(0,R+.75),z.connect(G),G.connect(Z),Z.connect(e),z.start(R),z.stop(R+.8)},horn(){if(!M("horn",.35))return;lm[$n].horn.forEach(R=>{C(R,R,.42,"square",.07),C(R*1.005,R,.42,"sawtooth",.04)})},groan(N){M("groan",.55)&&F(.13*Math.max(.15,1-N/26))},boom(){L(1.4,"lowpass",900,.9,.7,80),C(90,28,1.2,"sine",.7),L(.3,"highpass",1500,.3,.5,0,.05)},land(N){if(!M("land",.15))return;let R=Math.min(1,N/10);L(.22,"lowpass",260,.5*R+.1),C(95,40,.2,"sine",.4*R+.1)},crash(N){if(!M("crash",.2))return;let R=Math.min(1,N/14);C(140,55,.18,"square",.2*R),L(.22,"bandpass",900,.45*R,1)},knock(N){M("knock",.06)&&(L(.07,"bandpass",N>2?350:y(600,1100),Math.min(.4,.12+N*.12),2),N>2&&C(110,60,.2,"square",.12))},tree(){L(.09,"highpass",2200,.35,.8),C(150,70,.6,"sawtooth",.06,.05)},fire(){L(1.1,"bandpass",300,.7,.8,2400),L(1.8,"lowpass",500,.55,.6,120,.05),C(70,38,1.2,"sawtooth",.18);for(let N=0;N<18;N++)L(.03,"highpass",y(2500,5e3),y(.08,.2),1,0,.2+Math.random()*2.2)},bomb(){C(120,26,1.6,"sine",.9),L(.5,"lowpass",1800,.9,.7,90),L(2.4,"lowpass",420,.6,.6,60,.08),L(.12,"highpass",3e3,.45,.6),C(2400,2350,1.2,"sine",.025,.1);for(let N=0;N<14;N++)L(.04,"bandpass",y(1500,4e3),y(.1,.25),2,0,.3+Math.random()*1.5)},shot(N){if(N>70||!M("shot",.045))return;let R=Math.max(.12,1-N/70);L(.06,"highpass",1800,.35*R,.7),L(.14,"lowpass",700,.3*R,1,200),C(y(150,190),60,.08,"square",.08*R)},alarm(){for(let N=0;N<3;N++)C(660,660,.18,"square",.06,N*.42),C(880,880,.18,"square",.06,N*.42+.2)},deliver(){[523,659,784,1047,1319].forEach((N,R)=>C(N,N,.22,"triangle",.14,R*.09)),L(.4,"highpass",4e3,.08,.5,0,.45)},wood(){L(.09,"bandpass",420,.5,2),C(180,90,.12,"triangle",.25),[0,1].forEach(N=>C(880+N*220,880+N*220,.08,"triangle",.08,.1+N*.07))},build(){for(let N=0;N<6;N++)L(.05,"bandpass",y(500,900),.4,3,0,N*.2),C(y(140,200),80,.08,"square",.1,N*.2);L(.8,"lowpass",400,.3,.7,100,1.2)},boost(){L(.7,"bandpass",900,.45,.9,2600),C(90,220,.6,"sawtooth",.12),L(.15,"lowpass",300,.4,1)},whoop(N){C(N?500:1300,N?1300:450,.35,"square",.06)},ready(){C(880,880,.12,"triangle",.14),C(1320,1320,.2,"triangle",.12,.08),L(.25,"bandpass",1200,.1,1,3e3,.02)},zhit(N){if(!M("zhit",.07))return;let R=N===2;L(.12,"lowpass",R?380:650,.55,1.2),C(R?95:140,R?45:70,.16,"square",.16),L(.05,"bandpass",2e3,.18,3),Math.random()<.6&&F(R?.16:.1,.35,R?.7:1.2)},rise(N,R){!M("rise",.35)||R>28||F(.12*Math.max(.2,1-R/28),N===2?.9:.5,N===2?.6:1)},thud(){M("thud",.15)&&(L(.3,"lowpass",200,.5),C(70,35,.3,"sine",.35))}}})();{let n=document.getElementById("snd"),t=document.getElementById("vol"),e=document.getElementById("volval"),i=()=>{n.checked=jt.on,t.value=jt.vol,t.disabled=!jt.on,e.textContent=Math.round(jt.vol*100)+"%"};n.onchange=()=>{jt.setOn(n.checked),i()},t.oninput=()=>{jt.setVol(+t.value),i()},addEventListener("keydown",s=>{s.key.toLowerCase()==="m"&&!(s.target.closest&&s.target.closest("input"))&&(jt.setOn(!jt.on),i(),Be(jt.on?"Suara nyala":"Suara mati"))}),i()}Hn.traverse(n=>{n.isMesh&&!n.userData.ns&&(n.castShadow=!0)});var ot={hp:100,kills:0,best:0,combo:0,comboT:0,over:!1,overT:0,time:0,spawnT:0,hurtT:0,own:{spike:0,saw:0,blade:0,wheel:0,armor:0}};try{ot.best=+localStorage.getItem("zombie-best")||0}catch{}var Ba=["spike","saw","blade","wheel","armor"],ti={spike:{n:"Taji depan",d:"tabrak dari depan di kecepatan rendah pun mempan",c:"#e0412f"},saw:{n:"Gergaji putar",d:"zombie di depan langsung tumbang, bahkan saat diam",c:"#f39a2b"},blade:{n:"Pisau samping",d:"zombie yang menempel di sisi langsung tumbang",c:"#3fa3dc"},wheel:{n:"Bilah roda",d:"sabit berputar di keempat roda",c:"#a26ad8"},armor:{n:"Pelat baja",d:"serangan zombie hanya separuh sakitnya",c:"#8a9aa2"},repair:{n:"Perbaikan",d:"+35 nyawa mobil",c:"#43a84a"},bomb:{n:"Bom",d:"langsung meledak, zombie di sekitar hancur",c:"#d8352a"}};function wd(n,t){ot.own[n]=t?1:0,AS(n,t),Qh()}var FS=n=>ys(16,16,t=>{t.fillStyle=ti[n].c,t.fillRect(0,0,16,16),t.fillStyle="rgba(0,0,0,.35)",t.fillRect(0,14,16,2),t.fillRect(14,0,2,16),t.fillStyle="#ffffff";let e=(i,s,r=1,a=1)=>t.fillRect(i,s,r,a);if(n==="repair")e(6,3,4,10),e(3,6,10,4);else if(n==="spike"){for(let i of[2,7,12])e(i,10,3,2),e(i+1,6,1,4);e(2,12,13,2)}else if(n==="saw"){for(let i=0;i<8;i++)e(7+Math.round(Math.cos(i*.785)*5),7+Math.round(Math.sin(i*.785)*5),2,2);e(6,6,4,4)}else if(n==="blade"){for(let i=0;i<10;i++)e(3+i,12-i,2,2);e(2,12,3,2)}else if(n==="wheel"){for(let i=0;i<12;i++)e(7+Math.round(Math.cos(i*.52)*4),7+Math.round(Math.sin(i*.52)*4),2,2);e(7,1,2,3),e(7,12,2,3),e(1,7,3,2),e(12,7,3,2)}else n==="bomb"?(t.fillStyle="#1a1a1a",e(4,6,8,8),e(3,7,10,6),e(5,5,6,10),t.fillStyle="#ffffff",e(6,7,2,2),t.fillStyle="#c8a060",e(9,3,1,3),e(10,2,2,1),t.fillStyle="#ffe14a",e(12,1,2,2)):n==="armor"&&(e(3,3,10,6),e(4,9,8,2),e(6,11,4,2),t.fillStyle=ti.armor.c,e(7,4,2,7))}),Ed={};for(let n in ti)Ed[n]=new Xe({map:FS(n)});var hg={};for(let n in ti)hg[n]=new Xe({color:ti[n].c,transparent:!0,opacity:.32,depthWrite:!1});var fl=new ne;Ne.add(fl);var Zi=[],OS=new Re(.72,.72,.72),BS=new Re(.14,7,.14).translate(0,3.5,0);function zh(n,t,e,i){let s=new ne,r=Zt(t,e),a=new Dt(OS,Ed[n]);a.castShadow=!0,s.add(a),s.add(new Dt(BS,hg[n])),s.position.set(t,r,e),fl.add(s),Zi.push({type:n,x:t,z:e,y:r,g:s,ic:a,t:i?0:1,ph:D(0,6)})}function zS(){let n=Ba.filter(t=>!ot.own[t]);return re()<.18?"bomb":n.length&&(ot.hp>55||re()<.6)?vn(n):"repair"}function kS(n,t){jt.crate(),zh(zS(),n,t,!0),Te(n,Zt(n,t)+.4,t,1.5,6,1.5,"#f3d36b",.7)}var $h=320,Ki=new In(new Ds(.5,7).rotateX(-Math.PI/2),new Xe({color:"#ffffff",transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),$h);Ki.frustumCulled=!1;Ne.add(Ki);var zf=0;for(let n=0;n<$h;n++)Ki.setMatrixAt(n,Ni),Ki.setColorAt(n,Pi.set("#6e1710"));function Jh(n,t,e,i){Jt.position.set(n,Zt(n,t)+.06,t),Jt.rotation.set(0,D(0,6),0),Jt.scale.set(e*D(.8,1.3),1,e*D(.7,1.1)),Jt.updateMatrix(),Ki.setMatrixAt(zf=(zf+1)%$h,Jt.matrix),Ki.setColorAt(zf,Pi.set(i||(re()<.5?"#6e1710":"#5a1a12"))),Ki.instanceMatrix.needsUpdate=!0,Ki.instanceColor.needsUpdate=!0,Jt.scale.set(1,1,1)}var td="#7c1a12",Td=[],ed=(n,t,e,i)=>Jh(n,t,e,i),kh=260,HS=[new Re(.17,.72,.2).translate(0,-.36,0),new Re(.17,.72,.2).translate(0,-.36,0),new Re(.46,.58,.27).translate(0,.29,0),new Re(.3,.3,.3).translate(0,.15,0),new Re(.13,.56,.13).translate(0,-.28,0),new Re(.13,.56,.13).translate(0,-.28,0),new Re(.2,.05,.03).translate(0,.19,.155)],Rr=HS.map((n,t)=>{let e=new In(n,t===6?new Xe({color:"#ff5a2a"}):new on({flatShading:!0}),kh);e.castShadow=t!==6,e.receiveShadow=t!==6,e.frustumCulled=!1;for(let i=0;i<kh;i++)e.setMatrixAt(i,Ni),e.setColorAt(i,Pi.set("#ffffff"));return Ne.add(e),e}),ug=["#8fa07a","#9aa585","#7f9470","#a3a88a","#8a9a80"],GS=["#5a6a7a","#7a4a3a","#4a5a3a","#8a8070","#3a3a4a","#9a6a4a","#5a4a6a","#a09a8a","#6a2e2a","#c8c2b0"],VS=["#3a3f4a","#4a3f34","#2f3a3a","#5a5048","#2a3548"],mn=Array.from({length:kh},()=>({on:!1,st:0,x:0,y:0,z:0,hd:0,sp:1,s:1,ph:0,vx:0,vy:0,vz:0,q:new gn,w:new le,t:0,lf:0,ll:0,cd:0,wa:0,wt:0,ground:!1,lie:0,ql:new gn,type:0,hp:2,inv:0,burn:0,down:0,up:0,lunge:0})),WS=[{n:"walker",hp:2,s:[.92,1.1]},{n:"runner",hp:2,s:[.9,1]},{n:"brute",hp:3,s:[1.35,1.5]}];function XS(n,t,e,i){let s=mn.findIndex(f=>!f.on);if(s<0){let f=-1,h=3600;if(mn.forEach((d,m)=>{if(d.st===1)return;let b=(d.x-A.x)**2+(d.z-A.z)**2;b>h&&(h=b,f=m)}),f<0)return;s=f}let r=mn[s],a=i?2:e?1:0,o=WS[a];Object.assign(r,{on:!0,st:0,x:n,z:t,y:Zt(n,t),hd:D(-3.14,3.14),sp:a===1?D(3.6,4.4):a===2?D(1.3,1.8):D(1.3,2.3),s:D(o.s[0],o.s[1]),ph:D(0,6),t:0,cd:0,wa:D(-3.14,3.14),wt:D(1,5),ground:!1,lie:0,yell:0,lure:0,sh:0,atk:0,trap:0,type:a,hp:o.hp,inv:0,burn:0,down:0,up:0,lunge:0});let l=vn(a===2?["#6f7f5c","#7a845e","#66735a"]:ug),c=vn(a===2?["#3a2a22","#4a3a2a","#2e2a26"]:GS),u=vn(VS);[u,u,c,l,l,l].forEach((f,h)=>{Rr[h].setColorAt(s,Pi.set(f)),Rr[h].instanceColor.needsUpdate=!0})}var Sr=(n,t)=>Math.max(Math.abs(n),Math.abs(t))<Qt-3&&Math.hypot(n-Je.x,t-Je.z)>Je.r+1&&!Ha.some(e=>n>e.x0-.5&&n<e.x1+.5&&t>e.z0-.5&&t<e.z1+.5)&&!Qi.some(e=>Math.hypot(n-e.x,t-e.z)<e.r+.5)&&hl(n,t)<.5&&Ms(n,t)>3.5&&!qS(n,t);function qS(n,t){let[e,i]=Ys(n,t);return e<ws.GA+1&&e>-14&&Math.abs(i)<11}function Hh(n,t,e){let i=ot.kills>25?.22:ot.kills>8?.12:.04,s=ot.kills>40?.14:ot.kills>12?.09:.05;for(let r=0,a=0;r<e&&a<e*4;a++){let o=n+D(-3.5,3.5),l=t+D(-3.5,3.5);if(Sr(o,l)){let c=re();XS(o,l,c<i,c>1-s),r++}}}var Dh=new Map,YS=(n,t)=>(Math.floor(n/4)+64)*512+Math.floor(t/4)+64;function ZS(){Dh=new Map;for(let n of Ar){let t=YS(n.x,n.z);(Dh.get(t)||Dh.set(t,[]).get(t)).push(n)}}function $S(n){let t=Math.floor(n.x/4),e=Math.floor(n.z/4);for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let r=Dh.get((t+i+64)*512+e+s+64);if(r)for(let a of r){if(a.st)continue;let o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l),u=a.r+.3;c<u&&c>1e-4&&(n.x=a.x+o/c*u,n.z=a.z+l/c*u)}}for(let i of Qi){let s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r),o=i.r+.3;a<o&&a>1e-4&&(n.x=i.x+s/a*o,n.z=i.z+r/a*o)}for(let i of Ha){if(n.x<i.x0-.3||n.x>i.x1+.3||n.z<i.z0-.3||n.z>i.z1+.3)continue;let s=n.x-(i.x0-.3),r=i.x1+.3-n.x,a=n.z-(i.z0-.3),o=i.z1+.3-n.z,l=Math.min(s,r,a,o);l===s?n.x=i.x0-.3:l===r?n.x=i.x1+.3:l===a?n.z=i.z0-.3:n.z=i.z1+.3}n.x=qe(n.x,-Qt+1,Qt-1),n.z=qe(n.z,-Qt+1,Qt-1)}function JS(n,t,e){let i=new ne,s=re()<.35,r=Pt(s?"#3e3632":vn(["#6a7a7a","#8a6a4a","#5a6a4a","#7a5a5a","#8a8a7a","#4a5a6a"])),a=Pt("#7a4426"),o=Pt("#1e1f22");Bt(i,lt(1.7,.55,3.7,r),0,.6,0),Bt(i,lt(1.5,.5,1.7,r),0,1.12,-.25),Bt(i,lt(1.52,.34,.05,o),0,1.15,.62,-.3),Bt(i,lt(1.52,.3,.05,o),0,1.15,-1.12,.3);for(let l of[1,-1])Bt(i,lt(.04,.3,1.3,o),l*.76,1.14,-.25),Bt(i,lt(.03,.2,D(.4,.9),a),l*.86,.55,D(-1.2,1.2));Bt(i,lt(.9,.04,.8,a),D(-.3,.3),.9,1.2);for(let[l,c]of[[1,1.2],[-1,1.2],[1,-1.2],[-1,-1.2]])re()<.7&&Bt(i,new Dt(new wn(.36,.36,.28,8),o),l*.78,.33,c,0,0,Math.PI/2);i.position.set(n,Zt(n,t)+.05,t),i.rotation.set(D(-.05,.05),e,D(-.08,.08)),i.traverse(l=>{l.isMesh&&(l.castShadow=l.receiveShadow=!0)}),xi(i,1.5,3.2,s?"#3e3632":"#7a6a5a")}var nd=null;function cm(n,t){let e=new Dt(new Re(.85,.75,.85),nd);e.position.set(n,Zt(n,t)+.37,t),e.rotation.y=D(0,6),e.castShadow=e.receiveShadow=!0,xi(e,.55,.5,"#6a7a42"),yi[yi.length-1].loot=1}function Ad(){Yi=99,nd=new on({map:ys(16,16,e=>{e.fillStyle="#5f7040",e.fillRect(0,0,16,16),e.fillStyle="#3f4a2a",e.fillRect(0,0,16,2),e.fillRect(0,14,16,2),e.fillRect(0,0,2,16),e.fillRect(14,0,2,16),e.fillStyle="#e8c84a",e.fillRect(5,7,6,2),e.fillStyle="#f2f0e6",e.fillRect(7,4,2,8),e.fillRect(4,7,8,2)})}),Ie.add(new Dt(new Re(.001,.001,.001),nd));for(let e=0,i=0;e<300&&i<30;e++){let s,r,a;if(i<18){let o=D(-Math.PI,Math.PI);if(La.some(c=>Math.abs(wr(o,c))<.18))continue;let l=An(o)+vn([-1,1])*D(5.5,8);s=l*Math.cos(o),r=l*Math.sin(o),a=-o+D(-.6,.6)}else{let o=vn(ui),l=D(0,6.28),c=o.size+D(3,7);s=o.x+Math.cos(l)*c,r=o.z+Math.sin(l)*c,a=D(0,6.28)}!Sr(s,r)||vs.some(o=>Math.hypot(s-o.x,r-o.z)<o.r+1.2)||Math.hypot(s-he.x0-3,r)<8||(JS(s,r,a),vs.push({x:s,z:r,r:2}),i++)}for(let e of[9,16,23])cm(A.x+Math.sin(A.hd)*e+D(-.4,.4),A.z+Math.cos(A.hd)*e+D(-.4,.4));for(let e=0,i=0;e<600&&i<45;e++){let s,r;if(re()<.6){let a=vn(ui),o=D(0,6.28),l=a.size+D(2.5,6);s=a.x+Math.cos(o)*l,r=a.z+Math.sin(o)*l}else s=D(-Qt+5,Qt-5),r=D(-Qt+5,Qt-5);!Sr(s,r)||vs.some(a=>Math.hypot(s-a.x,r-a.z)<a.r+.4)||(cm(s,r),i++)}for(let e of yi)!e.loot&&e.c==="#8a5a32"&&e.m>=.5&&re()<.35&&(e.loot=1);ZS(),Td.forEach(e=>e()),Zi.forEach(e=>fl.remove(e.g)),Zi=[];let n=ui.filter(e=>e.type==="ruins"||e.type==="tower"||e.type==="watch"),t=[...Ba,...Ba,"repair","repair","repair"];for(let e=0,i=0;e<200&&i<10;e++){let s=D(-Qt+8,Qt-8),r=D(-Qt+8,Qt-8);Sr(s,r)&&Math.hypot(s-A.x,r-A.z)>20&&(zh("bomb",s,r),i++)}n.forEach((e,i)=>{let s=D(0,6.28),r=e.x+Math.cos(s)*(e.size+1.5),a=e.z+Math.sin(s)*(e.size+1.5);zh(t[i%t.length],r,a)}),mn.forEach(e=>e.on=!1);for(let e=0;e<400&&mn.filter(i=>i.on).length<150;e++){let i=re()<.55?vn(ui):null,s=i?i.x+D(-12,12):D(-Qt,Qt),r=i?i.z+D(-12,12):D(-Qt,Qt);Math.hypot(s-A.x,r-A.z)<30&&Math.hypot(s-An(-.6)*Math.cos(-.6),r-An(-.6)*Math.sin(-.6))<30||Hh(s,r,Math.round(D(1,5)))}for(let e=0;e<$h;e++)Ki.setMatrixAt(e,Ni);Ki.instanceMatrix.needsUpdate=!0,Yi=12345}var mr=2.2,Xi=.98,Aa=2.2,KS=()=>{mr=rn.f-.05,Aa=-rn.r-.05,Xi=rn.hw},hm="#2a2420";function za(n,t,e,i,s,r){let a=Math.hypot(A.vx,A.vz),o=s?0:1;if(n.st=2,n.t=0,n.ground=!1,n.lie=0,n.burn=s?Math.max(n.burn,2.5):n.burn,n.vx=A.vx*D(.6,1)*o+t*(2+i),n.vz=A.vz*D(.6,1)*o+e*(2+i),n.vy=D(3,5)+a*.16*o,n.q.setFromAxisAngle(Er,n.hd),n.w.set(D(-1,1),D(-1,1),D(-1,1)).multiplyScalar(5+a*.4*o),fg(n,t,e,1.4+a*.05,s),r||(Xh(n.x,n.y+.3,n.z,s?"#ffb02e":"#ff6a50",n.type===2?1.4:1),jh(n.x,n.y+1,n.z,6,5)),Jh(n.x+t*.8,n.z+e*.8,D(.9,1.6)*(n.type===2?1.4:1),s?hm:0),s){let l=mn.indexOf(n);[3,2,0,1,4,5].forEach(c=>{Rr[c].setColorAt(l,Pi.set(hm)),Rr[c].instanceColor.needsUpdate=!0})}if(n.atk=0,ot.kills++,r){ot.kills>ot.best&&(ot.best=ot.kills);return}if(ot.combo=ot.comboT>0?ot.combo+1:1,ot.comboT=1.6,A.shake=Math.max(A.shake,n.type===2?.4:.2),ot.kills>ot.best){ot.best=ot.kills;try{localStorage.setItem("zombie-best",ot.best)}catch{}}ab(),jt.kill(a,ot.own.saw||ot.own.blade||ot.own.spike||ot.own.wheel),n.type===2&&jt.thud(10)}function fg(n,t,e,i,s){let r=n.y+1.1*n.s;if(s){ka(n.x,r-.4,n.z,1.2,10,1.2,1.1),Te(n.x,r,n.z,1,4,1.6,"#3a3432",.9);return}Te(n.x,r,n.z,i,8,1.3,td,.75),Te(n.x+t*.4,r,n.z+e*.4,i*1.3,4,2,"#a3221a",.45),Te(n.x,r+.2,n.z,i*.8,3,1.8,ug[n.type===2?2:0],.5)}function al(n,t,e,i,s,r){return n.inv>0||n.st===2?!1:(n.hp-=s,n.inv=.4,r&&jh(n.x,n.y+.9*n.s,n.z,10,7),n.hp<=.01?(za(n,t,e,i),!0):(dg(n,t,e,i,1),!0))}function dg(n,t,e,i,s){let r=Math.hypot(A.vx,A.vz)*s,a=n.type===2?.55:1;n.st=3,n.t=0,n.ground=!1,n.lie=0,n.up=0,n.down=n.type===2?D(.6,.9):D(.9,1.5),n.vx=(A.vx*s*D(.7,1)+t*(3+i))*a,n.vz=(A.vz*s*D(.7,1)+e*(3+i))*a,n.vy=(D(4,6)+r*.22)*a,n.q.setFromAxisAngle(Er,n.hd),n.w.set(D(-1,1),D(-.5,.5),D(-1,1)).multiplyScalar((5+r*.35)*a),fg(n,t,e,1+r*.04,!1),Jh(n.x,n.z,D(.5,.9)),s&&Xh(n.x,n.y+.3,n.z,"#ffe0b0",.6),A.shake=Math.max(A.shake,n.type===2?.3:.14),jt.zhit(n.type)}function pg(n,t,e){n.burn=3.2,n.inv=0,n.st===1&&(n.st=0),n.hp-=1.2,n.hp<=.01?za(n,t,e,5,!0):dg(n,t,e,4,0)}function QS(){if(ot.over)return;KS();let n=Math.sin(A.hd),t=Math.cos(A.hd),e=A.vx*n+A.vz*t,i=A.vx*t-A.vz*n,s=Math.hypot(A.vx,A.vz),r=ot.own;for(let a of mn){if(!a.on||a.st!==0&&a.st!==3)continue;let o=a.x-A.x,l=a.z-A.z;if(o*o+l*l>30)continue;if(a.st===3){if(!a.ground||a.inv>0||s<3||A.y-a.y>1.2)continue;let T=o*n+l*t,_=o*t-l*n;T<mr&&T>-Aa&&Math.abs(_)<Xi&&(al(a,0,0,0,1+(s>14?.5:0)),A.suspV+=1.2,jt.thud(4));continue}let c=o*n+l*t,u=o*t-l*n,f=Math.abs(Math.abs(c)-1.3)<.65,h=mr+.3+(r.saw?.85:r.spike?.4:0),d=Xi+.3+(r.blade&&Math.abs(c)<1.4?.55:0)+(r.wheel&&f?.5:0);if(c>h||c<-Aa-.3||Math.abs(u)>d)continue;let m=o/(Math.hypot(o,l)||1),b=l/(Math.hypot(o,l)||1);if(A.y-a.y>1.4){A.vy<-3&&al(a,m,b,1,2);continue}let g=c>mr-.45&&Math.abs(u)<Xi+.25?"f":c<-Aa+.45?"r":"s",x=!1,y=!1,M=.985,S=0;if(g==="f"?(S=Math.max(0,e),x=e>(r.spike?2.2:7)||r.saw&&Math.abs(u)<1.3,y=r.spike||r.saw,y&&(M=.995)):g==="r"?(S=-e,x=e<-5):(S=Math.max(Math.abs(i),s*.6),y=r.blade&&Math.abs(c)<1.5||r.wheel&&f,x=r.blade&&s>1.2&&Math.abs(c)<1.5||r.wheel&&f&&s>2||Math.abs(i)>5||s>13,y&&(M=.997)),x){let T=a.atk||a.trap||rd(a.x,a.z)?99:1+(y?.5:0)+(S>15?.5:0)+(S>22?.5:0);if(al(a,m,b,g==="f"?S*.25:2,T,y)){let _=a.type===2&&a.st!==2?.9:M;A.vx*=_,A.vz*=_}continue}a.inv>0||(g==="f"?(a.lf=mr+.28,a.ll=qe(u,-Xi,Xi)):g==="r"?(a.lf=-Aa-.28,a.ll=qe(u,-Xi,Xi)):(a.lf=qe(c,-Aa+.35,mr-.35),a.ll=Math.sign(u)*(Xi+.28)),a.x=A.x+a.lf*n+a.ll*t,a.z=A.z+a.lf*t-a.ll*n,a.cd<=0&&s<7&&!rd(a.x,a.z)&&(a.st=1,a.t=0,jt.snarl(0)))}}var id=new xe,um=new xe,fm=new xe,dm=new gn,pm=new gn,y2=new gn,mm=new ii,Gh=new le,kf=new le,jS=new le(1,1,1),tb=new le(1,0,0);function pr(n,t,e,i,s,r,a){mm.set(r,0,a),dm.setFromEuler(mm),um.compose(Gh.set(e,i,s),dm,jS),fm.multiplyMatrices(id,um),Rr[t].setMatrixAt(n,fm)}function Hf(n,t,e){if(!t.on){for(let d of Rr)d.setMatrixAt(n,Ni);return}kf.set(t.s,t.s,t.s),t.st>=2?id.compose(Gh.set(t.x,t.y,t.z),t.q,kf):(pm.setFromAxisAngle(Er,t.hd),id.compose(Gh.set(t.x,t.y,t.z),pm,kf));let i=.28,s=Math.sin(t.ph),r=-1.35+Math.sin(t.ph*.5)*.15,a=-1.25+Math.cos(t.ph*.5+1)*.15,o=.55,l=Math.sin(t.ph*.5)*.25,c=0,u=0;(t.st===1||t.st===0&&t.atk)&&(i=.45,r=-1.7+Math.sin(e*13+n)*.45,a=-1.7+Math.cos(e*12+n)*.45,s=Math.sin(e*6+n)*.3,l=Math.sin(e*9+n)*.3),t.st===3&&t.up>.6?(i=.6,r=-.6,a=-.9,s=.2):t.st>=2&&(i=0,s=0,r=-.4,a=.3,o=0,c=1.1,u=.35,l=.4);let f=Math.cos(i),h=Math.sin(i);pr(n,0,-.12,.74,0,s*o,-u),pr(n,1,.12,.74,0,-s*o,u),pr(n,2,0,.72,0,i,0),pr(n,3,0,.72+.58*f,.58*h,i*.6,l),pr(n,6,0,.72+.58*f,.58*h,i*.6,l),pr(n,4,-.3,.72+.52*f,.52*h,r,-c),pr(n,5,.3,.72+.52*f,.52*h,a,c)}function eb(n,t){ot.time+=n,ot.comboT-=n,ot.hurtT-=n;let e=Math.sin(A.hd),i=Math.cos(A.hd),s=Math.hypot(A.vx,A.vz),r=ot.own,a=0,o=0,l=0;Le.fireQ&&(Le.fireQ=0,!Sg()&&we.cd>0&&!ot.over&&Be(`\u{1F525} Api belum siap: ${Math.ceil(we.cd)} detik lagi`));for(let f=0;f<kh;f++){let h=mn[f];if(!h.on){Hf(f,h,t);continue}if(h.cd-=n,h.t+=n,h.inv-=n,h.burn>0&&(h.burn-=n,re()<n*26&&ka(h.x+D(-.2,.2),h.y+D(.4,1.3)*h.s,h.z+D(-.2,.2),.35,1,.8,.8),h.st!==2&&(h.hp-=n*.7,h.hp<=.01))){za(h,Math.sin(h.hd),Math.cos(h.hd),1,!0),Hf(f,h,t);continue}if(h.st===0){let d=A.x-h.x,m=A.z-h.z,b=Math.hypot(d,m);b<45&&a++,b<20&&l++,b<24&&!ot.over&&Math.random()<n*.25&&jt.groan(b),h.sp>3.4&&b<28&&!h.yell&&!ot.over&&(h.yell=1,jt.shriek(b)),h.lure>0&&(h.lure-=n);let g,x;if(h.burn>0?(h.wt-=n*3,h.wt<0&&(h.wa=D(-3.14,3.14),h.wt=D(1,2)),g=h.wa,x=h.sp*1.3+1.5):(b<34||h.lure>0)&&!ot.over?(g=Math.atan2(d,m),x=h.sp*(b<34?1:1.3),b<7&&h.lunge<=0&&re()<n*1.5&&(h.lunge=.7,(h.type!==0||re()<.3)&&jt.snarl(b)),h.lunge>0?(h.lunge-=n,x*=h.lunge>0?2:1,h.lunge<=0&&(h.lunge=-D(1.5,3))):h.lunge<0&&(h.lunge+=n)):(h.wt-=n,h.wt<0&&(h.wa=D(-3.14,3.14),h.wt=D(2,6)),g=h.wa,x=h.sp*.3),h.atk=0,h.trap=0,!ot.over&&h.burn<=0&&h.lure<=0&&(h.sh||Math.hypot(h.x-Ir,h.z-Pr)<16)){let y=Db(h.x,h.z);(h.sh||y.d<14&&y.d<b)&&(y.a>Ce-.5?(g=Math.atan2(y.tx-h.x,y.tz-h.z),x=h.sp*(h.sh&&y.d>30?1.2:1),y.inTrap&&(h.trap=1,x*=.5),y.atWall&&(h.atk=1,x=0,h.hd=Math.atan2(-ze[0],-ze[1]),re()<n*.4&&jt.knock(h.type===2?3:1))):h.sh=0)}if(Ms(h.x,h.z)<3&&(x*=.55),h.cd>0&&(x=0),h.hd+=qe(wr(g,h.hd),-2.6*n,2.6*n),h.x+=Math.sin(h.hd)*x*n,h.z+=Math.cos(h.hd)*x*n,h.ph+=x*n*4.2+n*.5,b<60&&$S(h),h.burn>0&&re()<n*3)for(let y of mn)y!==h&&y.on&&y.st===0&&y.burn<=0&&Math.abs(y.x-h.x)<.9&&Math.abs(y.z-h.z)<.9&&(y.burn=2);h.y=Zt(h.x,h.z)}else if(h.st===1){o++,h.x=A.x+h.lf*e+h.ll*i,h.z=A.z+h.lf*i-h.ll*e,h.y=Zt(h.x,h.z),h.hd=Math.atan2(A.x-h.x,A.z-h.z),ot.over||(ot.hp-=n*(r.armor?2.2:4.5)*(h.type===2?1.8:1),ot.hurtT=.25,jt.claw());let d=Math.abs(h.ll)>Xi,m=h.lf>mr,b=d&&(r.blade||r.wheel)&&s>.5||m&&(r.saw||r.spike&&s>1.5),g=(h.x-A.x)/(Math.hypot(h.x-A.x,h.z-A.z)||1),x=(h.z-A.z)/(Math.hypot(h.x-A.x,h.z-A.z)||1),y=h.type===2?1.4:1;b?(h.st=0,h.inv=0,al(h,g,x,3+s*.2,1.5,!0)):s>9*y||Math.abs(A.yawRate)>1.7*y&&s>3.5||A.air>.25||s>5&&re()<n*.8/y?(h.st=0,h.inv=0,al(h,g,x,3+s*.2,1)):ot.over&&h.t>1&&(h.st=0,h.cd=1)}else{let d=Zt(h.x,h.z);if(h.ground)h.st===2?(h.lie=Math.min(1,h.lie+n*5),h.q.slerp(h.ql,h.lie),h.y=d+.15-Math.max(0,h.t-7)*.3,h.t>9&&(h.on=!1)):(h.y=d+.15,h.lie<1?(h.lie=Math.min(1,h.lie+n*5),h.q.slerp(h.ql,h.lie)):(h.down-=n)<0&&(h.up===0&&(jt.rise(h.type,Math.hypot(A.x-h.x,A.z-h.z)),h.hd=Math.atan2(A.x-h.x,A.z-h.z)),h.up=Math.min(1,h.up+n*(h.type===1?2.6:1.7)),Gs.setFromAxisAngle(Er,h.hd),h.q.slerp(Gs,h.up*.6+.1),h.y=d+.15*(1-h.up),h.up>=1&&(h.st=0,h.cd=.2,h.y=d,h.lunge=0)));else{h.vy-=20*n,h.x+=h.vx*n,h.y+=h.vy*n,h.z+=h.vz*n;let m=h.w.length();m>.001&&(Gs.setFromAxisAngle(Gh.copy(h.w).divideScalar(m),m*n),h.q.premultiply(Gs)),h.y<d+.15&&(h.y=d+.15,h.vy<-3?(h.vy*=-.3,h.vx*=.5,h.vz*=.5,h.w.multiplyScalar(.5),Te(h.x,d,h.z,.8,2,.8,ct.dust),Jh(h.x,h.z,D(.6,1))):(h.ground=!0,h.hd=Math.atan2(h.vx,h.vz)+D(-.5,.5),h.ql.setFromAxisAngle(Er,h.hd).multiply(Gs.setFromAxisAngle(tb,re()<.5?-Math.PI/2:Math.PI/2))))}}Hf(f,h,t)}for(let f of Rr)f.instanceMatrix.needsUpdate=!0;jt.hordeSet(l);let c=mn.filter(f=>f.on&&f.st===0&&Math.abs(f.x-A.x)<40&&Math.abs(f.z-A.z)<40);for(let f=0;f<c.length;f++)for(let h=f+1;h<c.length;h++){let d=c[f],m=c[h],b=m.x-d.x,g=m.z-d.z,x=b*b+g*g;if(x<.42&&x>1e-6){let y=Math.sqrt(x),M=(.65-y)/2/y;d.x-=b*M,d.z-=g*M,m.x+=b*M,m.z+=g*M}}let u=Math.min(190,70+ot.time*.4+ot.kills*.4);if(ot.spawnT-=n,!ot.over&&a<u&&ot.spawnT<=0){ot.spawnT=D(.6,1.6);for(let f=0;f<6;f++){let h=s>4&&re()<.7,d=h?Math.atan2(A.vx,A.vz)+D(-.7,.7):D(-3.14,3.14),m=D(30,46),b=A.x+Math.sin(d)*m,g=A.z+Math.cos(d)*m;if(!(Math.max(Math.abs(b),Math.abs(g))>Qt-4)){Hh(b,g,Math.round(D(5,9+Math.min(8,ot.kills/12))));break}}}for(let f of pn.saws)f.rotation.y+=n*(18+s);for(let f=Zi.length-1;f>=0;f--){let h=Zi[f];if(h.t=Math.min(1,h.t+n*2),h.ic.position.y=.9+Math.sin(t*2.5+h.ph)*.15+(1-h.t)*1.2,h.ic.rotation.y=t*1.6+h.ph,h.ic.scale.setScalar(.3+.7*h.t),!ot.over&&Math.hypot(A.x-h.x,A.z-h.z)<2.3&&A.y-h.y<2.5){let d=h.type;if(d==="bomb"){fl.remove(h.g),Zi.splice(f,1),Ag(h.x,h.z);continue}d!=="repair"&&ot.own[d]&&(d="repair"),d==="repair"?(ot.hp=Math.min(100,ot.hp+35),Be(`\u{1F527} ${ti.repair.n}: ${ti.repair.d}`)):(wd(d,1),Be(`Dapat ${ti[d].n}: ${ti[d].d}`)),Te(h.x,h.y+1,h.z,2,10,1.5,ti[h.type].c,.6),jt.pick(d),fl.remove(h.g),Zi.splice(f,1)}}if(ot.bombT=(ot.bombT||20)-n,ot.bombT<=0&&!ot.over&&(ot.bombT=D(18,32),Zi.filter(f=>f.type==="bomb").length<8))for(let f=0;f<10;f++){let h=D(-3.14,3.14),d=D(25,50),m=A.x+Math.sin(h)*d,b=A.z+Math.cos(h)*d;if(Sr(m,b)){zh("bomb",m,b,!0);break}}if(ot.hp<40&&re()<(ot.over?.9:.25)){let[f,h]=br(0,1.7);Te(f,A.y+1.3,h,.4,1,1.6,ot.hp<15?"#2a2826":"#6a6864",.9)}if(!ot.over&&ot.hp<=0)if(ot.hp=0,ot.over=!0,ot.overT=0,A.shake=1,jt.boom(),ot.lost==="shelter")for(let f=0;f<6;f++)Te(nt.x+D(-6,6),nt.y+1.5,nt.z+D(-6,6),2.5,8,1.4,"#3a3634",1.6);else for(let f=0;f<4;f++)Te(A.x,A.y+1,A.z,2.5,8,1.4,"#3a3634",1.3);ot.over&&(ot.overT+=n,ot.overT>1.3&&Kh.hidden&&ob()),Qh(o)}var gm=document.getElementById("hpbar"),nb=document.getElementById("hptx"),ib=document.getElementById("kills"),sb=document.getElementById("bestk"),Rh=document.getElementById("killpop"),Kh=document.getElementById("over"),Rd=document.getElementById("slots"),rb=document.getElementById("grab");Rd.innerHTML=Ba.map(n=>`<span class="slot" data-w="${n}" title="${ti[n].n}" aria-label="${ti[n].n}: belum punya"><canvas width="16" height="16"></canvas></span>`).join("");Rd.querySelectorAll(".slot").forEach(n=>n.querySelector("canvas").getContext("2d").drawImage(Ed[n.dataset.w].map.image,0,0));var sd="";function Qh(n=0){let t=Math.ceil(ot.hp),e=`${t}|${ot.kills}|${ot.best}|${Ba.map(i=>ot.own[i]).join("")}|${n>0}|${ot.hurtT>0}`;e!==sd&&(sd=e,gm.style.width=t+"%",gm.style.background=t>50?"#7bc043":t>25?"#f3c13a":"#e0412f",nb.textContent=t,ib.textContent=ot.kills,sb.textContent=ot.best,Rd.querySelectorAll(".slot").forEach(i=>{let s=!!ot.own[i.dataset.w];i.classList.toggle("on",s),i.setAttribute("aria-label",`${ti[i.dataset.w].n}: ${s?"terpasang":"belum punya"}`)}),rb.hidden=!(n>0&&!ot.over),document.body.classList.toggle("hurt",ot.hurtT>0&&!ot.over))}var xm=0;function ab(){Rh.textContent=ot.combo>=3?`COMBO \xD7${ot.combo}!`:"+1 zombie",Rh.classList.toggle("big",ot.combo>=3),ot.combo>=3&&jt.combo(ot.combo),Rh.hidden=!1,clearTimeout(xm),xm=setTimeout(()=>Rh.hidden=!0,900)}function ob(){document.getElementById("overh").textContent=ot.lost==="shelter"?"Shelter jatuh!":"Mobil hancur!",document.getElementById("overk").textContent=ot.kills,document.getElementById("overb").textContent=ot.best,Kh.hidden=!1,document.getElementById("again").focus()}function mg(){Kh.hidden=!0,Object.assign(ot,{hp:100,kills:0,combo:0,comboT:0,over:!1,overT:0,time:0,spawnT:0,lost:null}),we.cd=0,we.t=-1,we.ready=!0,Ba.forEach(n=>wd(n,0)),dd(bs),xd(),dl(-.6),Ad(),sd="",Qh()}document.getElementById("again").onclick=mg;addEventListener("keydown",n=>{ot.over&&!Kh.hidden&&n.key==="Enter"&&mg()});function lb(n){Kb(n);for(let t of mn){if(!t.on||t.st===2||Math.abs(t.x-A.x)>50||Math.abs(t.z-A.z)>50)continue;let[e,i]=jn(t.x,t.z);n.fillStyle="#c8261b",n.fillRect(e-2.5,i-2.5,5,5)}for(let t of Zi){let[e,i]=jn(t.x,t.z);n.fillStyle="#1a1a1a",n.fillRect(e-5,i-5,10,10),n.fillStyle=ti[t.type].c,n.fillRect(e-4,i-4,8,8)}for(let t of yi)if(t.loot){let e=t.o.position,[i,s]=jn(e.x,e.z);n.fillStyle="#f3d36b",n.fillRect(i-2,s-2,4,4)}}var gg=document.querySelectorAll("[data-car]"),xg=()=>gg.forEach(n=>n.setAttribute("aria-pressed",n.dataset.car===$n));gg.forEach(n=>n.onclick=()=>{if(n.dataset.car!==$n){Jm(n.dataset.car),xg(),jt.horn(),Mg(),gl(),Ji.visible&&qh(!0);try{localStorage.setItem("zombie-car",$n)}catch{}Be(`Mobil: ${md[$n].n}`)}});xg();Ad();Qh();window.__G=ot;window.__equip=wd;window.__crates=()=>yi.filter(n=>n.c==="#6a7a42").slice(0,3).map(n=>[n.loot,n.o.position.x.toFixed(1),n.o.position.z.toFixed(1)].join(","));window.__Z=mn;window.__items=()=>Zi.map(n=>({type:n.type,x:n.x,z:n.z}));var ml=1600,$i=new In(new Re(1,1,1),new Xe({color:"#ffffff",transparent:!0,blending:oi,depthWrite:!1,fog:!1}),ml);$i.frustumCulled=!1;$i.renderOrder=5;Ne.add($i);for(let n=0;n<ml;n++)$i.setMatrixAt(n,Ni),$i.setColorAt(n,Pi.set("#000000"));var _g=Array.from({length:ml},()=>({life:1,max:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:.3,k:0})),_m=0;function fi(n,t,e,i,s,r,a,o,l){let c=_g[_m=(_m+1)%ml];c.x=n,c.y=t,c.z=e,c.vx=i,c.vy=s,c.vz=r,c.s=a,c.life=0,c.max=o,c.k=l}function ka(n,t,e,i,s,r=1,a=1){for(let o=0;o<s;o++)fi(n+D(-.25,.25),t+D(0,.3),e+D(-.25,.25),D(-i,i),D(1.6,3.6)*r,D(-i,i),D(.25,.55)*a,D(.35,.8),0)}function jh(n,t,e,i,s=7,r=1){for(let a=0;a<i;a++){let o=D(0,6.28),l=D(.4,1)*s;fi(n,t,e,Math.cos(o)*l,D(1,5),Math.sin(o)*l,D(.07,.13),D(.25,.55),r)}}var ym=[new Ut("#fff4b0"),new Ut("#ffb02e"),new Ut("#ff5418"),new Ut("#5a1606")],cb=new Ut("#fff0a0"),hb=new Ut("#ff8a2a"),Qo=new Ut;function ub(n){let t=.62+.38*Ye.night;for(let e=0;e<ml;e++){let i=_g[e];if(i.life>=i.max){i.y>-90&&(i.y=-99,$i.setMatrixAt(e,Ni));continue}i.life+=n;let s=Math.min(1,i.life/i.max);i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n;let r;if(i.k===0){i.vx*=.9,i.vz*=.9,i.vy*=.97,r=i.s*(.7+s*.9)*(1-s*s);let a=s*3,o=Math.min(2,Math.floor(a));Qo.copy(ym[o]).lerp(ym[o+1],a-o)}else i.k===1?(i.vy-=16*n,r=i.s*(1-s*.5),Qo.copy(cb).multiplyScalar(1-s*.7)):(i.vy+=.6*n,i.vx*=.98,i.vz*=.98,r=i.s*(1-s),Qo.copy(hb).multiplyScalar(1-s*.5));Qo.multiplyScalar(t),Jt.position.set(i.x,i.y,i.z),Jt.rotation.set(s*2,s*1.4,0),Jt.scale.setScalar(Math.max(1e-4,r)),Jt.updateMatrix(),$i.setMatrixAt(e,Jt.matrix),$i.setColorAt(e,Qo)}Jt.scale.set(1,1,1),Jt.rotation.set(0,0,0),$i.instanceMatrix.needsUpdate=!0,$i.instanceColor.needsUpdate=!0}var Di=new ua("#fff0c8",0,48,.72,.5,1);Di.castShadow=!0;Di.shadow.mapSize.set(1024,1024);Di.shadow.bias=-.0015;Di.shadow.camera.near=.5;Di.shadow.camera.far=48;var tu=new Ve;Hn.add(Di,tu);tu.position.set(0,-1.2,14);Di.target=tu;var Cd=new Ti("#ff2a1a",0,7,2);Hn.add(Cd);var eu=new ua("#fff6dc",0,34,1.05,.7,1),Id=new Ve;Hn.add(eu,Id);eu.target=Id;var el=new Ti("#ffc070",0,40,1.1);Ne.add(el);var nl=new Ti("#ff7a2a",0,30,1.25);Ne.add(nl);var ol=new Ti("#ff2a2a",0,16,1.4);Hn.add(ol);ol.position.set(0,2.6,-.15);var yg=(()=>{let n=document.createElement("canvas");n.width=n.height=32;let t=n.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),new rr(n)})(),Vh=new sr({map:yg,color:"#fff2c8",transparent:!0,opacity:0,blending:oi,depthWrite:!1,fog:!1}),Wh=Vh.clone();Wh.color.set("#ff3a2a");var fb=[0,1,2,3].map(n=>{let t=new sa(n<2?Vh:Wh);return t.scale.setScalar(n<2?1.6:1),Hn.add(t),t}),db=new fn(2.6,12,18,1,!0).translate(0,-6,0).rotateX(-Math.PI/2),vg=new Xe({color:"#fff2c0",transparent:!0,opacity:0,blending:oi,depthWrite:!1,side:dn,fog:!1}),pb=[-.6,.6].map(n=>{let t=new Dt(db,vg);return t.rotation.x=.13,t.position.x=n,t.userData.ns=1,t.castShadow=t.receiveShadow=!1,Hn.add(t),t});function Mg(){Di.position.set(0,1.15,rn.f-.1),tu.position.set(0,-1.5,rn.f+13),Cd.position.set(0,1,rn.r-.4),pb.forEach(n=>{n.position.y=1,n.position.z=rn.f+.05}),eu.position.set(0,(rn.roof||2.1)+.1,.4),Id.position.set(0,-2,9)}Mg();var Ye={mode:"cycle",t:40,len:300,night:0};try{let n=localStorage.getItem("zombie-time");["cycle","day","night"].includes(n)&&(Ye.mode=n)}catch{}var jo={sky:new Ut("#41507e"),gnd:new Ut("#252c40"),sun:new Ut("#9fb2ff"),bg:new Ut("#1c2335"),fog:new Ut("#232a3e")},mb=new Ut("#ff9452"),v2=new Ut,M2=new Ut;function gb(){if(Ye.mode==="day")return 0;if(Ye.mode==="night")return 1;let n=Ye.t%Ye.len/Ye.len;return n<.42?0:n<.52?Ln(.42,.52,n):n<.9?1:1-Ln(.9,1,n)}function xb(n){Ye.t+=n;let t=Ye.night=kn(Ye.night,gb(),Ye.mode==="cycle"?3:1.5,n),e=Math.max(0,1-Math.abs(t-.45)*3.2)*(ct.sunI>2.5?.6:1);yr.color.set(ct.sky).lerp(jo.sky,t),yr.groundColor.set(ct.gnd).lerp(jo.gnd,t),yr.intensity=ct.hemiI*(1-t)+.95*t,_i.color.set(ct.sun).lerp(mb,e*.7).lerp(jo.sun,t),_i.intensity=ct.sunI*(1-t)+.7*t,Ne.background.set(ct.bg).lerp(jo.bg,t*.9),Ne.fog&&Ne.fog.color.set(ct.fog||ct.bg).lerp(jo.fog,t);let i=Ln(.2,.55,t),s=typeof ot<"u"&&ot.over;Di.intensity=s?0:i*170,Cd.intensity=s?0:i*6,eu.intensity=s?0:i*110,vg.opacity=s?0:i*.09;let r=i>.08;Di.castShadow!==r&&(Di.castShadow=r),Ne.environmentIntensity=.55*(1-t*.75),Vh.opacity=s?0:i*.9,fb.forEach((a,o)=>{a.position.set(o<2?o?.62:-.62:o===2?.75:-.75,(o<2,1.02),o<2?rn.f+.08:rn.r-.06),a.material=o<2?Vh:Wh}),Wh.opacity=s?0:i*.75,se.glass&&se.glass.emissive.set("#ffc860").multiplyScalar(i*.85),document.body.style.setProperty("--night",t.toFixed(3))}var we={cd:0,CD:15,t:-1,R:9,hit:new Set,ready:!0};function Sg(){if(we.cd>0||we.t>=0||ot.over)return!1;we.CD=rd(A.x,A.z)?8:15,we.cd=we.CD,we.t=0,we.hit=new Set,we.ready=!1,we.marked=!1,A.shake=Math.max(A.shake,.6),jt.fire();for(let n=0;n<40;n++){let t=D(0,6.28);fi(A.x+Math.cos(t)*1.4,A.y+.9,A.z+Math.sin(t)*1.4,Math.cos(t)*D(10,14),D(.5,2),Math.sin(t)*D(10,14),D(.4,.7),D(.5,.75),0)}return!0}function _b(n){if(we.cd>0&&(we.cd=Math.max(0,we.cd-n),we.cd===0&&!we.ready&&(we.ready=!0,jt.ready())),we.t<0){nl.intensity=kn(nl.intensity,0,6,n);return}let t=we.t+=n,e=Math.min(1,t/.75),i=1.6+(we.R-1.6)*(1-(1-e)**3),s=A.x,r=A.z;if(t<.75)for(let o=0;o<14;o++){let l=D(0,6.28),c=D(10,13);fi(s+Math.cos(l)*1.5,A.y+D(.6,1.2),r+Math.sin(l)*1.5,Math.cos(l)*c,D(.3,1.8),Math.sin(l)*c,D(.35,.65),D(.45,.7),0)}if(t<2.4){let o=t<.75?24:Math.round(16*(1-(t-.75)/1.65))+4;for(let l=0;l<o;l++){let c=D(0,6.28),u=i*D(.86,1.03),f=s+Math.cos(c)*u,h=r+Math.sin(c)*u;ka(f,Zt(f,h),h,.5,1,D(.8,1.4),D(.9,1.5))}if(re()<.5){let l=D(0,6.28);Te(s+Math.cos(l)*i,Zt(s+Math.cos(l)*i,r+Math.sin(l)*i)+1.5,r+Math.sin(l)*i,.6,1,1.4,"#3a3432",1.1)}for(let l=0;l<3;l++){let c=D(0,6.28);fi(s+Math.cos(c)*i,A.y+D(.5,2),r+Math.sin(c)*i,D(-1,1),D(1,3),D(-1,1),D(.06,.1),D(1,2),2)}}if(!we.marked&&t>.7){we.marked=!0;for(let o=0;o<30;o++){let l=o/30*6.28;ed(s+Math.cos(l)*we.R*D(.85,1),r+Math.sin(l)*we.R*D(.85,1),D(.9,1.5),"#2a2320")}}for(let o of mn){if(!o.on||o.st===2||we.hit.has(o))continue;let l=Math.hypot(o.x-s,o.z-r);l<i+.6&&t<2.2&&(we.hit.add(o),pg(o,(o.x-s)/(l||1),(o.z-r)/(l||1)))}let a=(t<.25?t/.25:1)*(t>1.9?Math.max(0,1-(t-1.9)/.9):1);nl.position.set(s,A.y+2.6,r),nl.intensity=a*(110+50*Math.random())*(.55+Ye.night*.25),t>2.9&&(we.t=-1)}var ba=document.getElementById("firebtn"),yb=document.getElementById("firecd"),vb=document.getElementById("firehud"),Mb=document.getElementById("firefill"),Sb=document.getElementById("firetx"),vm="";function bb(){let n=Math.ceil(we.cd),t=n+"|"+(we.t>=0);if(Mb.style.width=((1-we.cd/we.CD)*100).toFixed(1)+"%",t===vm)return;let e=ba.classList.contains("cool");vm=t,ba.classList.toggle("cool",n>0),vb.classList.toggle("cool",n>0),yb.textContent=n>0?n+"s":"",Sb.textContent=n>0?`\u{1F525} ${n} dtk`:"\u{1F525} SIAP [F]",ba.setAttribute("aria-label",n>0?`Semburan api: siap dalam ${n} detik`:"Semburan api melingkar: siap"),e&&n===0&&(ba.classList.remove("ready"),ba.offsetWidth,ba.classList.add("ready"),Be("\u{1F525} Semburan api siap!"))}var Gf=0;function wb(n){if(Gf-=n,Gf>0||ot.over)return;let t=Math.hypot(A.vx,A.vz),e=Le.gas||ji;Gf=e?.05:.18;let[i,s]=br(rn.hw*.55,rn.r-.1);Te(i,A.y+.55,s,.25,1,.9+(e?.5:0),e&&t<8?"#4a4644":"#8a8682",e?.55:.4)}var bg=document.querySelectorAll("[data-time]"),wg=()=>bg.forEach(n=>n.setAttribute("aria-pressed",n.dataset.time===Ye.mode));bg.forEach(n=>n.onclick=()=>{Ye.mode=n.dataset.time,wg(),Ye.mode==="cycle"&&(Ye.t=Ye.night>.5?Ye.len*.6:Ye.len*.1);try{localStorage.setItem("zombie-time",Ye.mode)}catch{}Be(`Waktu: ${n.textContent}`)});wg();function Eb(n){Pb(n),Ib(n),Tb(n),Rb(n),Cb(n),xb(n),_b(n),ub(n),wb(n),bb()}window.__fire=we;window.__time=Ye;window.__fireSkill=Sg;var Vf=new Ut("#ff2a2a"),Wf=new Ut("#2a6bff"),Mm=new Ut("#4a3434"),Sm=new Ut("#343a4a");function Tb(n){if(Wi.on=!!rn.police&&!ot.over,!Wi.on){Wi.red.color.copy(rn.police?Mm:Vf),Wi.blue.color.copy(rn.police?Sm:Wf),ol.intensity=0;return}Wi.t+=n;let t=Wi.t*2.2%1,e=t<.5&&t*8%2<1.3,i=t>=.5&&(t-.5)*8%2<1.3;Wi.red.color.copy(e?Vf:Mm),Wi.blue.color.copy(i?Wf:Sm),ol.color.copy(e?Vf:Wf),ol.intensity=(e||i?1:.15)*(14+26*Ye.night)}window.__siren=Wi;var Pa={cd:0};function Ab(){if(ot.over||Pa.cd>0)return;Pa.cd=.8,jt.horn();let n=0;for(let t of mn)t.on&&(t.st===0||t.st===3)&&Math.hypot(t.x-A.x,t.z-A.z)<45&&(t.lure=5,t.sh=0,t.atk=0,n++);Xh(A.x,A.y+.4,A.z,"#ffe7a8",3),Xh(A.x,A.y+.4,A.z,"#ffd23a",1.6),n&&!Pa.said&&(Pa.said=1,Be(`\u{1F4EF} Klakson! ${n} zombie mengejarmu \u2014 tarik mereka menjauhi pagar`))}function Rb(n){Pa.cd=Math.max(0,Pa.cd-n),Le.hornQ&&(Le.hornQ=0,Ab())}var En={v:1,on:!1,t:0},bm=document.getElementById("nitrofill"),wm=document.getElementById("boostbtn"),Em=document.getElementById("dnitro");function Cb(n){let t=Le.boost&&!ot.over&&En.v>.02&&A.grounded;if(t&&!En.on&&(jt.boost(),En.t=0),En.on=t&&(En.on||En.v>.12),En.v=qe(En.v+(En.on?-.35:.12)*n,0,1),En.on&&(En.t-=n,En.t<=0)){En.t=.03;for(let i of[-1,1]){let[s,r]=br(rn.hw*.45*i,rn.r-.15),a=-Math.sin(A.hd)*6,o=-Math.cos(A.hd)*6;fi(s,A.y+.55,r,a+D(-.6,.6),D(.2,1),o+D(-.6,.6),D(.22,.4),D(.15,.3),0),re()<.3&&fi(s,A.y+.55,r,a*.6,.5,o*.6,.18,.25,1)}}let e=(En.v*100).toFixed(0)+"%";bm&&(bm.style.height=e),Em&&(Em.style.width=e),wm&&wm.classList.toggle("on",En.on)}window.__nitro=En;var Eg=new No(.85,1,40).rotateX(-Math.PI/2),Tg=new Xe({color:"#ffd9a0",transparent:!0,opacity:0,blending:oi,depthWrite:!1,side:dn,fog:!1}),xr=new Dt(Eg,Tg);xr.visible=!1;xr.userData.ns=1;Ne.add(xr);var li={t:-1,x:0,z:0,y:0},il=12;function Ag(n,t){let e=Zt(n,t);Object.assign(li,{t:0,x:n,z:t,y:e}),A.shake=1,jt.bomb();let i=0;for(let s of mn){if(!s.on||s.st===2)continue;let r=s.x-n,a=s.z-t,o=Math.hypot(r,a);if(o>il*1.4)continue;let l=r/(o||1),c=a/(o||1);o<il?(s.st===1&&(s.st=0),za(s,l,c,10*(1-o/il)+4,!0),s.vy+=6*(1-o/il),i++):pg(s,l,c)}for(let s=0;s<90;s++){let r=D(0,6.28),a=D(-.2,1),o=D(4,13);fi(n,e+.8,t,Math.cos(r)*o*Math.cos(a),D(2,9),Math.sin(r)*o*Math.cos(a),D(.5,1.1),D(.5,1.1),0)}jh(n,e+1,t,50,16);for(let s=0;s<30;s++)fi(n+D(-2,2),e+D(.5,3),t+D(-2,2),D(-3,3),D(2,6),D(-3,3),D(.07,.12),D(1.5,3),2);for(let s=0;s<6;s++)Te(n+D(-2,2),e+1.5,t+D(-2,2),3,6,2.2,s<3?"#2a2624":"#4a4642",1.6);Te(n,e+.3,t,6,16,.5,ct.dust,1.4),ed(n,t,5,"#1e1a18");for(let s=0;s<10;s++){let r=D(0,6.28),a=D(2,6);ed(n+Math.cos(r)*a,t+Math.sin(r)*a,D(.8,1.6),"#2a2320")}Be(i?`\u{1F4A3} BOOM! ${i} zombie hancur`:"\u{1F4A3} BOOM!")}function Ib(n){if(li.t<0){el.intensity>0&&(el.intensity=0);return}let t=li.t+=n;el.position.set(li.x,li.y+3,li.z),el.intensity=t<.08?600:600*Math.exp(-(t-.08)*4.5)*(.85+Math.random()*.3),xr.visible=t<.7;let e=1+(1-(1-Math.min(1,t/.7))**3)*il*1.3;xr.position.set(li.x,li.y+.25,li.z),xr.scale.setScalar(e),Tg.opacity=Math.max(0,.85*(1-t/.7)),t<1.2&&re()<.6&&ka(li.x+D(-1.5,1.5),li.y+D(.3,2),li.z+D(-1.5,1.5),.8,2,1.4,1.3),t>1.6&&(li.t=-1,xr.visible=!1)}window.__explode=Ag;var Rg=8,Pd=[];for(let n=0;n<Rg;n++){let t=new Dt(Eg,new Xe({color:"#ffffff",transparent:!0,opacity:0,blending:oi,depthWrite:!1,side:dn,fog:!1}));t.visible=!1,Ne.add(t),Pd.push({m:t,t:1,s:1})}var Tm=0;function Xh(n,t,e,i,s=1){let r=Pd[Tm=(Tm+1)%Rg];r.t=0,r.s=s,r.m.material.color.set(i),r.m.position.set(n,t,e),r.m.visible=!0}function Pb(n){for(let t of Pd)if(t.m.visible){if(t.t+=n*3.2,t.t>=1){t.m.visible=!1;continue}t.m.scale.setScalar(.3+t.s*2.6*(1-(1-t.t)**2)),t.m.material.opacity=.8*(1-t.t)}}var Ce=ws.GA,je=ws.GW,[Ir,Pr]=ln(Ce,0),Ii=ln(Ce+3.5,0),nt={x:Ir,z:Pr,y:0,hp:100,max:100,ammo:100,ammoMax:200,shooters:[],waveT:45,alarmT:0,kills:0,calm:0,wood:0,towers:[],wallLv:1,trapLv:1,flag:null,fire:null,torches:[],lights:[]},ue={st:0,t:12,x:0,z:0,mark:null,n:0},Lb=[0,.35,.8,1.4];function Db(n,t){let[e,i]=Ys(n,t),s=qe(i,-je+.6,je-.6),[r,a]=ln(Ce+1.3,s);return{a:e,b:i,tx:r,tz:a,d:Math.hypot(n-r,t-a),atWall:e>Ce&&e<Ce+2&&Math.abs(i)<je+.3,inTrap:e>Ce+.4&&e<Ce+3&&Math.abs(i)<je+.4}}var rd=(n,t)=>Math.hypot(n-Ir,t-Pr)<16,Am=["#3f5f8a","#7a3a2a","#4f6a3a","#8a7a4a","#5a4a6a"];function ad(n,t,e,i){let s=new ne,r=Pt(vn(["#e0b48a","#c98f62","#8a5a3a","#f0c8a0"])),a=Pt(Am[i%Am.length]),o=Pt("#2a2c30");Bt(s,lt(.18,.7,.2,o),-.11,.35,0),Bt(s,lt(.18,.7,.2,o),.11,.35,0),Bt(s,lt(.48,.6,.3,a),0,1,0),Bt(s,lt(.3,.3,.3,r),0,1.47,0),Bt(s,lt(.34,.08,.34,Pt(vn(["#4a5a3a","#2a2a2a","#8a6a3a"]))),0,1.64,0);let l=new ne;return l.position.set(0,1.18,0),s.add(l),Bt(l,lt(.12,.12,.55,a),-.2,0,.22),Bt(l,lt(.12,.12,.55,a),.2,0,.22),Bt(l,lt(.08,.12,.85,Pt("#1e1f22")),.02,.05,.55),s.position.set(n,t,e),s.rotation.y=Math.atan2(ze[0],ze[1]),s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),Ie.add(s),{g:s,arms:l,cd:D(.3,1),recoil:0,tgt:null}}var sl=null;function Cg(n){sl&&(Ie.remove(sl),sl.traverse(o=>o.geometry?.dispose()));let t=new ne,e=se.wood,i=se.darkWood,s=Pt(n>=2?"#c9ccd1":"#d8b07a"),r=Math.atan2(ze[0],ze[1]),a=n>=3?[1.5,2.4]:[1.9];for(let o of a)for(let l=-je+.6;l<=je-.5;l+=n>=2?.75:1.1){let[c,u]=ln(o+D(-.1,.1),l),f=Zt(c,u),h=new ne;h.position.set(c,f,u),h.rotation.y=r,t.add(h);for(let d of[1,-1])Bt(h,lt(.09,.09,1.3,d>0?e:i),0,.42,.1,d*.75-.35,0,0);Bt(h,new Dt(new fn(.06,.32,4),s),0,.68,.62,Math.PI/2-.4),n>=2&&Bt(h,lt(.05,.05,.9,Pt("#4a4c50")),0,.3,.2,0,Math.PI/2,0)}sl=$s(t)}function Ig(){nt.y=Zt(Ir,Pr),Object.assign(nt,{max:100,hp:100,wood:0,towers:[],wallLv:1,trapLv:1,ammo:100,waveT:45,alarmT:0,kills:0,calm:0,shooters:[],torches:[]}),Object.assign(ue,{st:0,t:10,n:0}),ue.mark&&(Ie.remove(ue.mark),ue.mark=null),qh(!1),sl=null;let n=new ne,t=se.wood,e=se.darkWood,i=Pt("#6a7078"),s=Pt("#8a4a26"),r=Pt("#c8b890"),a=Pt("#7a8a5a"),o=Pt("#a89870"),l=Math.atan2(ze[0],ze[1]),c=(M,S,T,_=0,p=0)=>{let[v,I]=ln(S,T);return M.position.set(v,Zt(v,I)+_,I),M.rotation.y=l+p,n.add(M),M};for(let M=-je-.8;M<=je+.8;M+=.42){if(Math.abs(M)<2.1)continue;let S=2.6+(Math.round(M*7)%4+4)%4*.1,T=Math.round(M*3)%3?t:e;c(new Dt(new wn(.2,.22,S,6),T),Ce,M,S/2-.3),c(new Dt(new fn(.2,.45,6),T),Ce,M,S-.08)}for(let M of[.7,1.9])c(lt(.2,.16,je*2+1.6,e),Ce-.25,0,M,Math.PI/2);let u=lt(4.1,2.7,.22,i);c(u,Ce,0,1.35);for(let M of[-1,0,1])c(lt(.08,2.4,.26,s),Ce,M,1.25);c(lt(4.2,.16,.3,e),Ce,0,2),c(lt(4.2,.16,.3,e),Ce,0,.6);for(let M of[-2.25,2.25])c(lt(.5,3.8,.5,e),Ce,M,1.9);c(lt(je*2,.14,1.3,t),Ce-1.1,0,1.55);for(let M=-je+.5;M<=je-.4;M+=2.4)for(let S of[Ce-.6,Ce-1.6])c(lt(.14,1.55,.14,e),S,M,.77);let f=[];for(let M of[-1,1]){let S=M*(je-.6),T=Ce-1.8,_=4.2;for(let[I,C]of[[.8,.8],[.8,-.8],[-.8,.8],[-.8,-.8]])c(lt(.24,_+1.4,.24,e),T+I,S+C,(_+1.4)/2);c(lt(2,.18,2,t),T,S,_);for(let[I,C,L]of[[.95,0,1],[-.95,0,1],[0,.95,0],[0,-.95,0]])c(lt(L?.1:2,.55,L?2:.1,t),T+I,S+C,_+.4,Math.PI/2);c(new Dt(new fn(1.7,.9,4),a),T,S,_+1.9,Math.PI/4);let[p,v]=ln(T,S);f.push([p,Zt(p,v)+_+.09,v])}let h=(M,S,T,_)=>{let p=new Dt(new wn(.01,1.6,1.7,3,1),_);p.scale.set(1,1.5,1);let[v,I]=ln(M,S);p.position.set(v,Zt(v,I)+.75,I),p.rotation.set(0,l+T,Math.PI/2),n.add(p)};h(-4,-3.8,.2,r),h(-5.5,3.6,-.3,a),h(1,-4.6,1.4,a),h(-8,.2,0,r);for(let M=0;M<12;M++)c(lt(.7,.3,.4,o),Ce-2.6,-je+1.2+M%6*.75+(M<6?0:7.2),.15+M%2*.3,D(-.2,.2));for(let M=0;M<6;M++)c(lt(.6,.45,.5,M%2?Pt("#4f6b3a"):s),D(-7,4),D(-5,5),.22,D(0,3));c(lt(1.2,.9,.8,Pt("#5a6a4a")),-2,5.2,.45);let[d,m]=ln(-1.5,2.5),b=Zt(d,m);Bt(n,lt(.1,7,.1,i),d,b+3.5,m),$s(n),nt.flag=new Dt(new mi(1.5,1,4,1),new on({color:"#e0412f",side:dn,flatShading:!0})),nt.flag.position.set(d+.75,b+6.4,m),nt.flag.castShadow=!0,Ie.add(nt.flag);let[g,x]=ln(-2,0),y=Zt(g,x);nt.fire=[g,y,x];for(let M=0;M<8;M++){let S=M/8*6.28;Bt(Ie,lt(.9,.16,.16,e),g+Math.cos(S)*.35,y+.15,x+Math.sin(S)*.35,.3,S)}for(let M=0;M<10;M++){let S=M/10*6.28;Bt(Ie,lt(.3,.25,.3,se.stoneL||i),g+Math.cos(S)*1.1,y+.12,x+Math.sin(S)*1.1,0,S)}for(let M of[-je+.2,-4.5,-2.6,2.6,4.5,je-.2]){let[S,T]=ln(Ce+.35,M),_=Zt(S,T);Bt(Ie,lt(.1,3.4,.1,e),S,_+1.7,T),Bt(Ie,lt(.22,.25,.22,i),S,_+3.4,T);let p=new sa(Pg);p.position.set(S,_+3.75,T),p.scale.setScalar(2.2),Ie.add(p),nt.torches.push([S,_+3.6,T])}for(let M=-je-.9;M<=je+.9;M+=.9){let[S,T]=ln(Ce,M);Qi.push({x:S,z:T,r:.75,h:nt.y+4,soft:1})}for(let M=Ce-1;M<=21;M+=1.5)for(let S of[-1,1]){let[T,_]=ln(M,S*9.1);Qi.push({x:T,z:_,r:1.3,h:nt.y+30,soft:1})}for(let M=0;M<6.28;M+=.045){let S=23.04*Math.cos(M),T=21*.96*Math.sin(M),_=ts.x+ze[0]*S+qs[0]*T,p=ts.z+ze[1]*S+qs[1]*T,[v,I]=Ys(_,p);Math.abs(I)<10&&v>4||Qi.push({x:_,z:p,r:1.5,h:99,soft:1})}f.forEach(([M,S,T],_)=>nt.shooters.push(ad(M,S,T,_)));for(let M of[-4,0,4]){let[S,T]=ln(Ce-1.1,M);nt.shooters.push(ad(S,Zt(S,T)+1.62,T,nt.shooters.length))}Cg(1);for(let M of mn)if(M.on){let[S,T]=Ys(M.x,M.z);(S<Ce+1&&Math.abs(T)<11&&S>-14||hl(M.x,M.z)>.8)&&(M.on=!1)}}var Pg=new sr({map:yg,color:"#ffb050",transparent:!0,opacity:.6,blending:oi,depthWrite:!1,fog:!1}),od=new Ti("#ff9a40",0,26,1.2);Ne.add(od);var Lg=new Xe({color:"#fff6d0",transparent:!0,opacity:0,blending:oi,depthWrite:!1,side:dn,fog:!1}),Nb=new fn(2.2,22,14,1,!0).translate(0,-11,0).rotateX(-Math.PI/2),Ub=[0,1].map(()=>{let n=new Dt(Nb,Lg);return n.userData.ns=1,Ne.add(n),n}),Ji=new ne;Hn.add(Ji);Ji.visible=!1;{let n=Pt("#4f6b3a"),t=Pt("#2f3a22"),e=Pt("#f2f0e6");Bt(Ji,lt(.9,.42,.6,n),-.25,0,0),Bt(Ji,lt(.9,.42,.6,n),.3,0,.1,0,.2),Bt(Ji,lt(.7,.36,.5,t),0,.4,.05),Bt(Ji,lt(.2,.04,.5,e),0,.59,.05),Ji.traverse(i=>{i.isMesh&&(i.castShadow=!0)})}var Fb={jeep:[2.3,0],pickup:[2.12,-.1],truck:[2.28,-.05],police:[1.47,-1.72]};function qh(n){let[t,e]=Fb[$n]||[2.3,0];Ji.visible=n,Ji.position.set(0,t,e)}function Ob(n,t){let e=new ne,i=Zt(n,t),s=Pt("#4f6b3a"),r=Pt("#8a6a3a");Bt(e,lt(1.6,.16,1.3,r),0,.08,0);for(let[o,l,c]of[[-.4,-.3,.37],[.4,-.3,.37],[-.4,.3,.37],[.4,.3,.37],[0,0,.8]])Bt(e,lt(.7,.42,.5,s),o,c,l);Bt(e,lt(.5,.06,.06,Pt("#f2f0e6")),0,1.03,0);let a=new Dt(new wn(.5,.5,30,10,1,!0),new Xe({color:"#ffd23a",transparent:!0,opacity:.22,blending:oi,depthWrite:!1,side:dn}));return a.position.y=15,a.userData.ns=1,e.add(a),e.traverse(o=>{o.isMesh&&!o.userData.ns&&(o.castShadow=!0)}),e.position.set(n,i,t),Ie.add(e),e}var _r=new ne;Ne.add(_r);{let n=new Xe({color:"#ffd23a",fog:!1}),t=new Dt(new fn(.42,.8,4).rotateX(Math.PI/2),n);t.position.z=.9,_r.add(t);let e=new Dt(new Re(.22,.12,.9),n);e.position.z=.15,_r.add(e)}var Ua=44,Ss=new In(new Re(.28,.05,.9),new Xe({color:"#ffd23a",transparent:!0,opacity:.85,depthWrite:!1,fog:!1}),Ua);Ss.frustumCulled=!1;Ss.renderOrder=4;Ne.add(Ss);for(let n=0;n<Ua;n++)Ss.setMatrixAt(n,Ni);var Xf=0;function Bb(n,t,e){Xf=(Xf+e*3)%1.8;let i=[[A.x,A.z]];if(n===Ii[0]){let[a,o]=Ys(A.x,A.z);(a<Ce+14||Math.abs(o)>12)&&i.push(ln(Ce+24,0))}i.push([n,t]);let s=0,r=0;for(let a=0;a<i.length-1&&s<Ua;a++){let[o,l]=i[a],[c,u]=i[a+1],f=Math.hypot(c-o,u-l),h=Math.atan2(c-o,u-l);for(let d=(a?0:3)+(a?0:Xf);d<f&&s<Ua&&r<70;d+=1.8,r+=1.8){let m=o+(c-o)*d/f,b=l+(u-l)*d/f;Jt.position.set(m,Zt(m,b)+.12,b),Jt.rotation.set(0,h,0),Jt.updateMatrix(),Ss.setMatrixAt(s++,Jt.matrix)}}for(let a=s;a<Ua;a++)Ss.setMatrixAt(a,Ni);Ss.instanceMatrix.needsUpdate=!0}function Rm(){for(let n=0;n<Ua;n++)Ss.setMatrixAt(n,Ni);Ss.instanceMatrix.needsUpdate=!0}var Dg=12,Ld=[],zb=new Xe({color:"#ffe48a",transparent:!0,blending:oi,depthWrite:!1,fog:!1});for(let n=0;n<Dg;n++){let t=new Dt(new Re(.06,.06,1),zb);t.visible=!1,Ne.add(t),Ld.push({m:t,t:0})}var Cm=0,Im=new le,wa=new le;function kb(n,t){let e=Ld[Cm=(Cm+1)%Dg];e.t=.06,e.m.visible=!0,e.m.position.copy(n).lerp(t,.5),e.m.scale.z=n.distanceTo(t),e.m.lookAt(t)}var Hb=document.getElementById("shwood"),Gb=document.getElementById("shstock"),Pm=document.getElementById("shhp"),Vb=document.getElementById("shhptx"),Wb=document.getElementById("shammo"),Xb=document.getElementById("shmis"),qb=document.getElementById("shpanel"),ld=document.getElementById("shtag"),Lm=document.getElementById("taghp"),Yb=document.getElementById("tagtx"),Zb=document.getElementById("taginfo"),Dm="";function $b(){let n=Math.ceil(nt.hp),t=ue.st===1?Math.hypot(ue.x-A.x,ue.z-A.z):ue.st===2?Math.hypot(Ii[0]-A.x,Ii[1]-A.z):0,e=ue.st===1?`\u{1F4E6} Ambil supply \xB7 ${Math.round(t)} m`:ue.st===2?`\u{1F3E0} Antar ke shelter \xB7 ${Math.round(t)} m`:nt.ammo<50?"\u{1F4E6} Misi supply segera\u2026":"\u2714 Shelter aman",i=`${n}|${nt.max}|${nt.ammo}|${e}|${nt.alarmT>0}|${tn.car}|${nt.wood}|${nt.trapLv}|${nt.wallLv}`;if(i===Dm)return;Dm=i;let s=n/nt.max*100,r=s>50?"#7bc043":s>25?"#f3c13a":"#e0412f";Pm.style.width=s+"%",Pm.style.background=r,Vb.textContent=n,Hb.textContent=`${tn.car}/${tn.cap}`,Gb.textContent=nt.wood,Wb.textContent=nt.ammo,Xb.textContent=e,qb.classList.toggle("alarm",nt.alarmT>0),ld.classList.toggle("alarm",nt.alarmT>0),Lm.style.width=s+"%",Lm.style.background=r,Yb.textContent=`${n}/${nt.max}`,Zb.textContent=`\u{1F52B} ${nt.ammo} \xB7 \u{1FAB5} ${nt.wood} \xB7 \u{1F9F1} Lv${nt.wallLv} \xB7 \u{1FAA4} Lv${nt.trapLv}`}var Ea=new le;function Ng(){let[n,t]=ln(Ce-1,0);Ea.set(n,nt.y+7.5,t).project(Tn);let e=Ea.z<1&&Math.abs(Ea.x)<1.1&&Math.abs(Ea.y)<1.1;ld.hidden=!e,e&&(ld.style.transform=`translate(${((Ea.x+1)/2*innerWidth).toFixed(0)}px, ${((1-Ea.y)/2*innerHeight).toFixed(0)}px) translate(-50%, -100%)`)}function Jb(n,t){let e=Ye.night;if(nt.flag){let l=nt.flag.geometry.attributes.position;for(let c=0;c<l.count;c++){let u=l.getX(c)+.75;l.setZ(c,Math.sin(t*6-u*3)*.12*u)}l.needsUpdate=!0,nt.flag.geometry.computeVertexNormals()}if(nt.fire){for(let l=0;l<2;l++)re()<n*30&&ka(nt.fire[0]+D(-.4,.4),nt.fire[1]+.2,nt.fire[2]+D(-.4,.4),.3,1,1.1,1.2);re()<n*4&&fi(nt.fire[0],nt.fire[1]+1.5,nt.fire[2],D(-.5,.5),D(1.5,3),D(-.5,.5),D(.05,.09),D(1.5,3),2),od.position.set(nt.fire[0],nt.fire[1]+2.2,nt.fire[2]),od.intensity=(8+60*e)*(.8+Math.random()*.35)}for(let[l,c,u]of nt.torches)re()<n*12&&ka(l+D(-.08,.08),c,u+D(-.08,.08),.12,1,.6,.45);Pg.opacity=.25+.6*e,Lg.opacity=.07*Ln(.3,.8,e),Ub.forEach((l,c)=>{let u=c?1:-1,[f,h]=ln(Ce-1.8,u*(je-.6));l.position.set(f,Zt(f,h)+5.4,h),l.rotation.set(-.45,Math.atan2(ze[0],ze[1])+u*.3+Math.sin(t*.5+c*2)*.7,0),l.visible=e>.2});for(let l of Ld)l.t>0&&(l.t-=n)<=0&&(l.m.visible=!1);if(Ng(),ot.over){_r.visible=!1,Rm();return}nt.alarmT-=n;let i=0,s=0;for(let l of mn)if(!(!l.on||l.st!==0)&&(l.atk&&(i++,s+=l.type===2?.55:.22),l.trap&&(l.hp-=n*Lb[nt.trapLv],re()<n*2&&Te(l.x,l.y+.5,l.z,.5,1,.8,td,.35),l.hp<=.01))){let[,c]=Ys(l.x,l.z);za(l,ze[0],ze[1],1,!1,!0),nt.kills++}for(let l of nt.shooters){l.recoil=Math.max(0,l.recoil-n*6),l.arms.position.z=-l.recoil*.15,l.cd-=n;let c=l.g.position;if(!l.tgt||!l.tgt.on||l.tgt.st===2||Math.hypot(l.tgt.x-c.x,l.tgt.z-c.z)>32){l.tgt=null;let u=1024;for(let f of mn){if(!f.on||f.st===2)continue;let h=(f.x-c.x)**2+(f.z-c.z)**2-(f.atk?400:0);h<u&&(u=h,l.tgt=f)}}if(l.tgt){let u=Math.atan2(l.tgt.x-c.x,l.tgt.z-c.z);if(l.g.rotation.y+=wr(u,l.g.rotation.y)*Math.min(1,n*8),l.cd<=0&&nt.ammo>0&&Math.abs(wr(u,l.g.rotation.y))<.3){l.cd=D(.4,.7),nt.ammo--,l.recoil=1;let f=l.tgt,h=re()<.8,d=c.x+Math.sin(l.g.rotation.y)*1,m=c.z+Math.cos(l.g.rotation.y)*1,b=c.y+1.25;if(Im.set(d,b,m),wa.set(f.x+(h?0:D(-1.5,1.5)),f.y+(h?1*f.s:D(.2,2)),f.z+(h?0:D(-1.5,1.5))),kb(Im,wa),fi(d,b,m,0,.5,0,.35,.06,1),jh(d,b,m,2,2),jt.shot(Math.hypot(d-A.x,m-A.z)),h){let g=Math.hypot(f.x-c.x,f.z-c.z)||1,x=(f.x-c.x)/g,y=(f.z-c.z)/g;Te(f.x,f.y+1.1*f.s,f.z,.8,3,1.2,td,.4),f.hp-=.8,f.hp<=.01?(f.st===1&&(f.st=0),za(f,x,y,1,!1,!0),nt.kills++):f.st===0&&(f.cd=.25,f.x+=x*.25,f.z+=y*.25)}else Te(wa.x,Zt(wa.x,wa.z)+.1,wa.z,.6,2,.8,ct.dust,.5)}}}if(i?(nt.calm=0,nt.hp-=n*s*(1.2-.2*nt.wallLv),nt.alarmT<-6&&(nt.alarmT=3,jt.alarm(),Be("\u26A0 Gerbang shelter diserang! Tabrak zombie di depan pagar"))):(nt.calm+=n,nt.calm>3&&nt.hp<nt.max&&(nt.hp=Math.min(nt.max,nt.hp+n*1.2))),nt.waveT-=n,nt.waveT<=0){nt.waveT=D(50,75);let l=Math.round(D(6,10)+Math.min(10,ot.time/60));for(let c=0;c<10;c++){let[u,f]=ln(D(34,46),D(-22,22));if(Math.max(Math.abs(u),Math.abs(f))>Qt-4||!Sr(u,f))continue;let h=new Set(mn.filter(d=>d.on));Hh(u,f,l);for(let d of mn)d.on&&!h.has(d)&&(d.sh=1);nt.alarmT=3,jt.alarm(),Be("\u26A0 Gerombolan zombie menuju gerbang shelter!");break}}if(ue.st===0){if(ue.t-=n,ue.t<=0&&(nt.ammo<120||ue.n===0))for(let l=0;l<80;l++){let c=D(-3.14,3.14),u=D(55,100),f=Ir+Math.cos(c)*u,h=Pr+Math.sin(c)*u;if(!(!Sr(f,h)||Math.max(Math.abs(f),Math.abs(h))>Qt-10)){Object.assign(ue,{st:1,x:f,z:h}),ue.mark=Ob(f,h),ue.n++,Be("\u{1F4E6} Misi: ambil supply amunisi (ikuti garis kuning)"),jt.ready(),Hh(f+D(-6,6),h+D(-6,6),Math.round(D(4,8)));break}}}else if(ue.st===1)Math.hypot(ue.x-A.x,ue.z-A.z)<3&&A.y-Zt(ue.x,ue.z)<2.5&&(ue.st=2,Ie.remove(ue.mark),ue.mark=null,qh(!0),jt.pick("saw"),Te(ue.x,Zt(ue.x,ue.z)+.5,ue.z,2,10,1.5,"#f3d36b",.7),Be("\u{1F4E6} Supply diangkut! Bawa ke gerbang shelter"));else if(ue.st===2&&Math.hypot(Ii[0]-A.x,Ii[1]-A.z)<7){ue.st=0,ue.t=D(20,35),qh(!1),nt.ammo=Math.min(nt.ammoMax,nt.ammo+80),nt.hp=Math.min(nt.max,nt.hp+25),jt.deliver();for(let l of nt.shooters)fi(l.g.position.x,l.g.position.y+2,l.g.position.z,0,2,0,.3,.8,2);Be("\u2714 Supply terkirim! +80 amunisi, gerbang diperbaiki")}let r=ue.st===1?ue.x:ue.st===2?Ii[0]:null,a=ue.st===1?ue.z:Ii[1],o=r!==null&&Math.hypot(r-A.x,a-A.z)>6;_r.visible=o,o?(_r.position.set(A.x,A.y+3.6+Math.sin(t*4)*.15,A.z),_r.rotation.y=Math.atan2(r-A.x,a-A.z),Bb(r,a,n)):Rm(),nt.hp<=0&&(nt.hp=0,ot.hp=0,ot.lost="shelter"),$b()}function Kb(n){let[t,e]=jn(Ir,Pr);if(n.fillStyle="#1a1a1a",n.fillRect(t-7,e-7,14,14),n.fillStyle=nt.alarmT>0?"#e0412f":"#7bc043",n.fillRect(t-5,e-5,10,10),ue.st===1){let[i,s]=jn(ue.x,ue.z);n.fillStyle="#1a1a1a",n.beginPath(),n.arc(i,s,7,0,7),n.fill(),n.fillStyle="#ffd23a",n.beginPath(),n.arc(i,s,5,0,7),n.fill()}}Td.push(Ig);Ig();window.__SH=nt;window.__MIS=ue;window.__shLocal=Ys;window.__shWorld=ln;var tn={car:0,cap:60,dep:0},Zn={tower:100,wall:100,trap:60},Ug={jeep:[2.18,-.95],pickup:[1.02,-1.65],truck:[1.66,-1.45],police:[2.06,-.62]},Qb=Pt("#6b4429"),Nm=Pt("#d8b07a"),jb=Pt("#553420"),nu=new ne;Hn.add(nu);var tw=[[-.3,0],[0,0],[.3,0],[-.15,.27],[.15,.27],[0,.54]].map(([n,t],e)=>{let i=new Dt(new wn(.15,.15,1.55+e%2*.12,7),[e%2?jb:Qb,Nm,Nm]);return i.rotation.z=Math.PI/2,i.position.set((e%3-1)*.05,t,n),i.castShadow=!0,i.visible=!1,nu.add(i),i}),Dd=new Dt(new Re(.06,.04,.9),Pt("#2a2c30"));Dd.position.y=.17;nu.add(Dd);function gl(){let[n,t]=Ug[$n]||[2.1,-.8],e=tn.car>0?Math.min(6,Math.ceil(tn.car/10)):0;nu.position.set(0,n+.15,t),tw.forEach((i,s)=>i.visible=s<e),Dd.visible=e>0}gl();function ew(n){if(ot.over)return;let t=n.type==="cactus"||n.s<1?5:n.s<1.25?10:15;if(tn.car>=tn.cap){nw("full",3)&&Be(`\u{1FAB5} Bak kayu penuh (${tn.cap}) \u2014 bawa ke shelter`);return}let e=Math.min(t,tn.cap-tn.car);tn.car+=e,jt.wood(),gl();for(let i=0;i<8;i++)Te(n.x,n.y+D(.3,1.4),n.z,1.8,1,1.2,i%2?"#8a5a32":"#d8b07a",.35);iw(`+${e} \u{1FAB5}`)}var Um={},nw=(n,t)=>{let e=performance.now();return e-(Um[n]||0)<t*1e3?!1:(Um[n]=e,!0)},qf=document.getElementById("woodpop"),Fm=0;function iw(n){qf.textContent=`${n}  (${tn.car}/${tn.cap})`,qf.hidden=!1,clearTimeout(Fm),Fm=setTimeout(()=>qf.hidden=!0,1300)}var Nd=[-5.2,5.2,-2,2];function sw(n){let[t,e]=ln(Ce-3.4,Nd[n]),i=Zt(t,e),s=4.8,r=new ne,a=se.wood,o=se.darkWood,l=Pt("#7a8a5a"),c=Pt("#6a7078");for(let[u,f]of[[.85,.85],[.85,-.85],[-.85,.85],[-.85,-.85]])Bt(r,lt(.26,s+1.6,.26,o),u,(s+1.6)/2-.3,f);for(let u of[1.2,2.6,3.9])for(let f of[0,Math.PI/2]){let h=new ne;h.rotation.y=f,h.position.y=u,r.add(h),Bt(h,lt(1.9,.12,.12,a),0,0,.86),Bt(h,lt(1.9,.12,.12,a),0,0,-.86)}Bt(r,lt(2.3,.2,2.3,a),0,s,0);for(let u of[0,Math.PI/2,Math.PI,-Math.PI/2]){let f=new ne;f.rotation.y=u,r.add(f),Bt(f,lt(2.3,.6,.1,c),0,s+.4,1.12)}return Bt(r,new Dt(new fn(1.9,1,4),l),0,s+2.3,0,0,Math.PI/4),r.position.set(t,i,e),r.rotation.y=Math.atan2(ze[0],ze[1]),r.traverse(u=>{u.isMesh&&(u.castShadow=u.receiveShadow=!0)}),Ie.add(r),{g:r,x:t,y:i,z:e,H:s,t:0,done:!1}}function rw(n){let t=new ne,e=Pt("#7a8088"),i=Pt("#8a4a26"),s=Pt("#c9ccd1"),r=Math.atan2(ze[0],ze[1]);for(let a=-je-.4;a<=je+.4;a+=n===2?1.4:.9){let[o,l]=ln(Ce+.32,a),c=Zt(o,l),u=new ne;u.position.set(o,c,l),u.rotation.y=r,t.add(u),n===2?(Bt(u,lt(1.36,1.6,.08,Math.round(a*3)%3?e:i),0,1,0),Bt(u,lt(.06,.06,.06,Pt("#2f3235")),.5,1.7,.06),Bt(u,lt(.06,.06,.06,Pt("#2f3235")),-.5,1.7,.06)):(Bt(u,new Dt(new fn(.09,1.4,4),s),0,1.1,.55,Math.PI/2-.35),Bt(u,new Dt(new fn(.08,1.1,4),s),0,.5,.45,Math.PI/2-.15))}$s(t);for(let a=-je;a<=je;a+=1.5){let[o,l]=ln(Ce+.8,a);Te(o,nt.y+1,l,1.2,2,1,"#8a8682",.8)}}var Fg=document.getElementById("buildpanel"),cd=document.getElementById("btower"),hd=document.getElementById("bwall"),ud=document.getElementById("btrap"),aw=document.getElementById("stock");function Ud(){if(nt.wood<Zn.tower){Be(`\u{1FAB5} Kurang kayu: butuh ${Zn.tower}, gudang ${nt.wood}`);return}let n=nt.towers.length;if(n>=Nd.length){Be("\u{1F5FC} Semua slot menara sudah terbangun");return}nt.wood-=Zn.tower,nt.towers.push(sw(n)),jt.build(),Be("\u{1F5FC} Membangun menara penembak\u2026"),iu(!0)}function Fd(){if(nt.wallLv>=3){Be("\u{1F9F1} Tembok sudah level maksimal");return}if(nt.wood<Zn.wall){Be(`\u{1FAB5} Kurang kayu: butuh ${Zn.wall}, gudang ${nt.wood}`);return}nt.wood-=Zn.wall,nt.wallLv++,nt.max+=50,nt.hp=Math.min(nt.max,nt.hp+75),rw(nt.wallLv),jt.build(),A.shake=Math.max(A.shake,.3),Be(nt.wallLv===2?"\u{1F9F1} Tembok dilapisi pelat baja! Nyawa maks 150":"\u{1F9F1} Duri pertahanan terpasang! Nyawa maks 200"),iu(!0)}function Og(){if(nt.trapLv>=3){Be("\u{1FAA4} Ranjau sudah level maksimal");return}if(nt.wood<Zn.trap){Be(`\u{1FAB5} Kurang kayu: butuh ${Zn.trap}, gudang ${nt.wood}`);return}nt.wood-=Zn.trap,nt.trapLv++,Cg(nt.trapLv),jt.build(),Be(nt.trapLv===2?"\u{1FAA4} Ranjau diperkuat: ujung besi & kawat":"\u{1FAA4} Ranjau dua lapis! Zombie di depan pagar cepat tumbang"),iu(!0)}cd.onclick=Ud;hd.onclick=Fd;ud.onclick=Og;addEventListener("keydown",n=>{if(n.target.closest&&n.target.closest("input")||Fg.hidden)return;let t=n.key.toLowerCase();t==="b"&&Ud(),t==="u"&&Fd(),t==="t"&&Og()});var Om="";function iu(n){let t=!ot.over&&Math.hypot(Ii[0]-A.x,Ii[1]-A.z)<14,e=`${t}|${nt.wood}|${nt.towers.length}|${nt.wallLv}|${nt.trapLv}`;if(e===Om&&!n)return;Om=e,Fg.hidden=!t,aw.textContent=nt.wood;let i=nt.towers.length>=Nd.length,s=nt.wallLv>=3;cd.textContent=i?"\u{1F5FC} Menara penuh":`\u{1F5FC} Menara ${nt.towers.length+1}/4 \xB7 ${Zn.tower}\u{1FAB5} [B]`,hd.textContent=s?"\u{1F9F1} Tembok maks":`\u{1F9F1} Tembok Lv${nt.wallLv+1} \xB7 ${Zn.wall}\u{1FAB5} [U]`,cd.disabled=i||nt.wood<Zn.tower,hd.disabled=s||nt.wood<Zn.wall;let r=nt.trapLv>=3;ud.textContent=r?"\u{1FAA4} Ranjau maks":`\u{1FAA4} Ranjau Lv${nt.trapLv+1} \xB7 ${Zn.trap}\u{1FAB5} [T]`,ud.disabled=r||nt.wood<Zn.trap}function ow(n){if(!ot.over&&tn.car>0&&Math.hypot(Ii[0]-A.x,Ii[1]-A.z)<7&&(tn.dep+=n,tn.dep>.12)){tn.dep=0;let t=Math.min(5,tn.car);tn.car-=t,nt.wood+=t,gl(),jt.knock(1.5);let[e,i]=br(0,(Ug[$n]||[0,-1])[1]);fi(e,A.y+2.2,i,(Ir-e)*.6,3,(Pr-i)*.6,.12,.6,2),tn.car===0&&Be(`\u{1FAB5} Kayu disimpan \xB7 gudang ${nt.wood}`)}for(let t of nt.towers){if(t.done)continue;t.t+=n;let e=Math.min(1,t.t/1.4);t.g.scale.set(1,.05+.95*(1-(1-e)**3),1),re()<.5&&Te(t.x+D(-1.3,1.3),t.y+.3,t.z+D(-1.3,1.3),1.2,1,1,ct.dust,.8),e>=1&&(t.done=!0,nt.shooters.push(ad(t.x,t.y+t.H+.1,t.z,nt.shooters.length)),Be("\u{1F5FC} Menara selesai! Penembak baru siap"),jt.deliver())}iu()}Td.push(()=>{tn.car=0,tn.dep=0,gl()});window.__WOOD=tn;window.__build={buildTower:Ud,upgradeWall:Fd};var Bg=document.querySelectorAll("[data-theme]"),zg=()=>Bg.forEach(n=>n.setAttribute("aria-pressed",n.dataset.theme===bs));Bg.forEach(n=>n.onclick=()=>{if(n.dataset.theme!==bs){dd(n.dataset.theme),xd();try{localStorage.setItem("zombie-theme",bs)}catch{}dl(),Ad(),zg()}});zg();var lw=15,br=(n,t)=>{let e=Math.cos(A.hd),i=Math.sin(A.hd);return[A.x+n*e+t*i,A.z-n*i+t*e]};function cw(){let t=Math.hypot(A.vx,A.vz),e=(i,s,r,a)=>{A.x+=i*r,A.z+=s*r;let o=A.vx*i+A.vz*s;if(a){o<0&&(A.vx-=o*i,A.vz-=o*s,o<-9&&(jt.crash(-o*.6),A.shake=Math.min(.5,-o/24)));return}o<0&&(A.vx-=1.25*o*i,A.vz-=1.25*o*s,o<-5&&(jt.crash(-o),A.shake=Math.min(1,-o/14),A.suspV-=1.2))};for(let i of Ar){if(i.st)continue;let s=A.x-i.x,r=A.z-i.z;if(Math.abs(s)>4||Math.abs(r)>4)continue;let a=Math.hypot(s,r),o=i.r+1.3;if(!(a>=o||a<1e-4||A.y-i.y>2.5))if(t>4.5){i.st=1,i.av=.5+t*.07,jt.tree(),ew(i),i.axis.set(A.vz,0,-A.vx).normalize(),_S(i),i.g=xS(i),i.q0=i.g.quaternion.clone(),A.vx*=.82,A.vz*=.82,A.shake=Math.max(A.shake,.45),A.suspV-=1;let l=i.cols[1]||"#3f8a3c";Te(i.x,i.y+2.2*i.s,i.z,2.5,16,.6,l),Te(i.x,i.y+2.8*i.s,i.z,2.5,8,.6,ct.snowCap?"#ffffff":l),Te(i.x,i.y,i.z,1.2,5,1,ct.dust)}else e(s/a,r/a,o-a)}for(let i of yi){if(i.cd>0)continue;let s=i.o.position,r=s.x-A.x,a=s.z-A.z;if(Math.abs(r)>4||Math.abs(a)>4)continue;let o=Math.hypot(r,a);if(o>i.r+1.3||s.y-A.y>1.6)continue;let l=o>1e-4?r/o:Math.sin(A.hd),c=o>1e-4?a/o:Math.cos(A.hd),u=1/(.6+i.m);i.vx=A.vx*D(.8,1.25)*u+l*D(2,4),i.vz=A.vz*D(.8,1.25)*u+c*D(2,4),i.vy=(i.m>2?D(.3,.9):D(2,3.5))+t*D(.12,.3)*u,i.loot&&t>2&&(i.loot=0,kS(s.x,s.z)),i.w.set(D(-1,1),D(-1,1),D(-1,1)).multiplyScalar((4+t*.6)*u),i.fly=!0,i.cd=.35,jt.knock(i.m);let f=1-Math.min(.12,.05*i.m);A.vx*=f,A.vz*=f,A.suspV-=.4*i.m,i.m>.6&&(A.shake=Math.max(A.shake,.15)),Te(s.x,s.y,s.z,1.5,4,1,i.c)}for(let i of Qi){let s=A.x-i.x,r=A.z-i.z,a=Math.hypot(s,r),o=i.r+1.3;a<o&&a>1e-4&&A.y<i.h&&e(s/a,r/a,o-a,i.soft)}for(let i of Ha){let s=qe(A.x,i.x0,i.x1),r=qe(A.z,i.z0,i.z1),a=A.x-s,o=A.z-r,l=Math.hypot(a,o);l<1.3&&A.y<i.h&&(l>1e-4?e(a/l,o/l,1.3-l):e(0,1,1.3))}Math.abs(A.x)>Qt&&(A.x=Math.sign(A.x)*Qt,A.vx*=-.4),Math.abs(A.z)>Qt&&(A.z=Math.sign(A.z)*Qt,A.vz*=-.4)}function hw(n,t){Uh&&(Uh.map.offset.x-=n*.35);for(let e of yi){if(e.cd>0&&(e.cd-=n),!e.fly)continue;let i=e.o.position;e.vy-=22*n,i.x+=e.vx*n,i.y+=e.vy*n,i.z+=e.vz*n;let s=e.w.length();s>.001&&(Gs.setFromAxisAngle(e.w.clone().divideScalar(s),s*n),e.o.quaternion.premultiply(Gs));let r=Zt(i.x,i.z)+e.r*.6;i.y<r&&(i.y=r,e.vy<-2.5?(e.vy*=-.35,Te(i.x,r-e.r*.6,i.z,.8,3)):e.vy=0,e.vx*=.62,e.vz*=.62,e.w.multiplyScalar(.6),Math.hypot(e.vx,e.vz)<.4&&Math.abs(e.vy)<.5&&(e.fly=!1,e.w.set(0,0,0))),!ct.ice&&Math.hypot(i.x-Je.x,i.z-Je.z)<Je.r&&i.y<.4&&e.vy<-1&&Te(i.x,.05,i.z,1.4,6,1.3,"#d3ecf6")}for(let e of Ar)if(e.st===1){if(e.av+=3.2/e.s*Math.sin(e.ang+.08)*n,e.ang+=e.av*n,e.ang>=1.5)if(e.ang=1.5,e.av>.8){jt.thud(),e.av*=-.22;let i=-e.axis.z,s=e.axis.x;for(let r of[1.5,2.5,3.5])Te(e.x+i*r*e.s,e.y,e.z+s*r*e.s,1.8,5,.8);Te(e.x+i*3*e.s,e.y+.5,e.z+s*3*e.s,2,8,.6,e.cols[1]||ct.dust),A.shake=Math.max(A.shake,.12)}else e.av=0,e.st=2;e.g.quaternion.copy(e.q0).premultiply(Gs.setFromAxisAngle(e.axis,e.ang))}if(Oh){let{mesh:e,d:i,rain:s}=Oh,r=qi.x,a=qi.y,o=qi.z;s?Jt.rotation.set(.06,0,-.1):Jt.rotation.set(0,0,0),Jt.scale.set(1,1,1),i.forEach((l,c)=>{s?(l.x+=2.5*n,l.y-=26*n,l.z+=1.2*n):(l.x+=(Math.sin(t*.9+l.ph)*.7-.4)*n,l.y-=2.3*n,l.z+=Math.cos(t*.7+l.ph)*.5*n),l.y<-2&&(l.y=D(18,26),l.x=D(-36,36),l.z=D(-36,36)),l.x>36&&(l.x-=72),l.x<-36&&(l.x+=72),l.z>36&&(l.z-=72),l.z<-36&&(l.z+=72),Jt.position.set(r+l.x,a+l.y,o+l.z),Jt.updateMatrix(),e.setMatrixAt(c,Jt.matrix)}),e.instanceMatrix.needsUpdate=!0}}function uw(n){let t=Math.sin(A.hd),e=Math.cos(A.hd),i=A.vx*t+A.vz*e,s=A.vx*e-A.vz*t,r=Vs(A.x,A.z).w>.5,a=!ct.ice&&Ms(A.x,A.z)<3.1&&A.y<Zt(A.x,A.z)+.6,o=Math.hypot(A.x-Je.x,A.z-Je.z)<Je.r||a,l=Ch.some(T=>Math.hypot(A.x-T.x,A.z-T.z)<T.r+.6);A.steer=kn(A.steer,ot.over?0:qe(Le.left-Le.right-Le.joy,-1,1),10,n);let c=!ot.over&&(Le.gas||ji&&!Le.brake);if(A.grounded){c&&(i+=(i<-.5?26:14*(1-qe(i/26,0,1)*.6))*n),En.on&&!Le.brake&&(i+=18*(1-qe(i/34,0,1)*.5)*n),Le.brake&&!ot.over&&(i-=(i>.5?26:9)*n),!c&&!Le.brake&&(i-=Math.sign(i)*Math.min(Math.abs(i),2.5*n)),i-=i*(o&&!ct.ice?1.6:l?.8:r?.32:.45)*n,Le.hb&&(i-=i*.9*n),i=qe(i,-9,En.on?34:Math.max(26,i-6*n));let T=(Le.hb?.9:r?4.2:5.8)*ct.grip;o&&(T=ct.ice?.5:2.5),s*=Math.exp(-T*n);let _=A.steer*2.3*qe(i/5,-1,1)*(1-.4*qe(Math.abs(i)/26,0,1))*(Le.hb?1.55:1);A.yawRate=kn(A.yawRate,_,(Le.hb?6:10)*(.6+.4*ct.grip),n)}else A.yawRate=kn(A.yawRate,A.yawRate*.6+A.steer*.5,1.2,n);A.vx=i*t+s*e,A.vz=i*e-s*t,A.hd+=A.yawRate*n,A.x+=A.vx*n,A.z+=A.vz*n,cw(),QS();let u=Ca.map(([T,_])=>{let[p,v]=br(T,_);return Zt(p,v)}),f=(u[0]+u[1]+u[2]+u[3])/4;if(A.vy-=lw*n,A.y+=A.vy*n,A.y<=f){if(!A.grounded){let T=-A.vy;if(T>2.5){jt.land(T),A.suspV-=T*.13,A.shake=Math.min(.7,T/20);for(let[_,p]of Ca){let[v,I]=br(_,p);Te(v,f,I,2.6,Math.round(4+T),1.1,ct.dust,1.2)}}}A.y=f,A.vy=qe((f-A.prevG)/n,-16,16),A.grounded=!0,A.air=0}else A.grounded=A.y-f<.03,A.grounded||(A.air+=n);A.prevG=f;let h=(u[0]+u[1])/2,d=(u[2]+u[3])/2,m=(u[0]+u[2])/2,b=(u[1]+u[3])/2;if(A.grounded)A.pitch=kn(A.pitch,Math.atan2(d-h,2.6),12,n),A.roll=kn(A.roll,Math.atan2(m-b,2),12,n);else{let T=Math.atan2(-A.vy,Math.max(5,Math.abs(i)))*.75;A.pitch=kn(A.pitch,qe(T,-.45,.5),1.6,n),A.roll=kn(A.roll,0,1.5,n)}A.suspV+=(-55*A.susp-7.5*A.suspV)*n,A.susp+=A.suspV*n,A.susp=qe(A.susp,-.3,.2);let g=(i-A.lastVf)/n;A.lastVf=i,A.bodyP=kn(A.bodyP,qe(g*.006,-.08,.08),6,n),A.bodyR=kn(A.bodyR,qe(-A.yawRate*i*.012,-.12,.12),6,n),A.wheelRot+=i*n/Ws;let x=(h-d)/2.6,y=(m-b)/2;Ia.forEach((T,_)=>{let p=A.grounded?qe(u[_]-(f+T.z*x+T.x*y),-.2,.2):-.16;T.off=kn(T.off,p,A.grounded?18:5,n),T.piv.position.y=Ws+T.off,T.piv.rotation.y=T.front?A.steer*.45:0,T.spin.rotation.x=A.wheelRot});let M=Math.hypot(A.vx,A.vz),S=ct.powder||r;if(A.grounded)for(let T of[2,3]){let[_,p]=br(Ca[T][0],Ca[T][1]-.25);Math.abs(s)>2.2||Le.hb&&M>4?(Te(_,u[T],p,1.4,re()<.6?2:1,1,ct.dust,1.1),Math.hypot(_-A.skidX[T-2],p-A.skidZ[T-2])>.32&&(RS(_,p,A.hd),A.skidX[T-2]=_,A.skidZ[T-2]=p)):S&&M>5&&re()<M/22&&Te(_,u[T],p,.8,1,.8,ct.dust,.9),(o&&!ct.ice||l)&&M>2&&re()<.6&&Te(_,u[T],p,1.2+M*.08,2,1.7,"#d3ecf6")}if(A.x>he.x0-2&&A.x<he.x1+2&&A.z>he.z0-2&&A.z<he.z1+2&&M>1){let T=A.vx/M,_=A.vz/M;for(let p of Ra.base){if(p.f>.95)continue;let v=p.x-A.x,I=p.z-A.z;v*v+I*I<2.4&&(re()<.03&&Te(p.x,.4,p.z,1,1,1,ct.wheat[0],.6),p.f=1,p.dx=T,p.dz=_)}}return A.shake=Math.max(0,A.shake-n*2.5),{vf:i,vl:s,sp:M}}var fw=document.getElementById("spd"),Yf=document.getElementById("air"),dw=document.getElementById("drift"),Bm=0,zm=performance.now(),Ta=0,pw=matchMedia("(prefers-reduced-motion: reduce)").matches,km={sp:0,vl:0};function kg(n){let t=Math.min((n-zm)/1e3,.05);zm=n;let e=tl?0:t;Ta+=e,Tr=kn(Tr,Hm,8,t);let i=km;if(tl)Ng?.();else{for(let s=0;s<2;s++)i=uw(e/2);km=i,hw(e,Ta),eb(e,Ta),Eb(e),Jb(e,Ta),ow(e)}jt.update(t,i.sp,i.vl,!tl&&!ot.over&&(Le.gas||ji&&!Le.brake),A.air,ot.over||tl),Hn.position.set(A.x,A.y,A.z),Hn.rotation.set(A.pitch,A.hd,A.roll),Oa.position.y=A.susp,Oa.rotation.set(A.bodyP,0,A.bodyR),Km.forEach((s,r)=>{s.life<s.max&&(s.life+=e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.vx*=.95,s.vz*=.95,s.vy*=.96);let a=s.life/s.max,o=s.life<s.max?s.s*(.55+1.1*Math.min(1,a*3))*(1-a*a):0;Jt.position.set(s.x,s.y,s.z),Jt.rotation.set(a,a*.7,0),Jt.scale.setScalar(o+1e-4),Jt.updateMatrix(),Zs.setMatrixAt(r,Jt.matrix)}),Zs.instanceMatrix.needsUpdate=!0;for(let s=0;s<Ra.base.length;s++){let r=Ra.base[s],a=pw?0:1-r.f,o=r.f*1.35;Jt.position.set(r.x,0,r.z),Jt.rotation.set(Math.sin(Ta*1.6+r.x*.5)*.12*a+r.dz*o,0,Math.cos(Ta*1.3+r.z*.6)*.1*a-r.dx*o),Jt.scale.set(1,r.s,1),Jt.updateMatrix(),Ra.mesh.setMatrixAt(s,Jt.matrix)}Jt.scale.set(1,1,1),Ra.mesh.instanceMatrix.needsUpdate=!0,fw.textContent=Math.round(i.sp*3.6),A.air>.3?(Bm=Math.max(Bm,A.air),Yf.textContent=`Melayang ${A.air.toFixed(1)} dtk`,Yf.hidden=!1):Yf.hidden=!0,dw.hidden=!(A.grounded&&Math.abs(i.vl)>3&&i.sp>6),DS(e),US(),MS(),requestAnimationFrame(kg)}pl();requestAnimationFrame(kg);document.getElementById("loading")?.remove();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
